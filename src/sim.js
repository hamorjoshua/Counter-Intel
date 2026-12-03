import { AGENTS, DOSSIERS } from './content.js';
import { DOCUMENT_ACCURACY, LIAISON_ACCURACY, weighDocuments } from './provenance.js';

export const DAY_MS = 90_000;
const OFFLINE_LIMIT = 8 * 60 * 60 * 1000;
const IN_TRAY_LIMIT = 8;
const FINDING_DELAY = 2;
const SAVE_VERSION = 'counterintel-station-1';
const agentIds = AGENTS.map(agent => agent.id);
const dossiersById = new Map(DOSSIERS.map(file => [file.id, file]));

// Keep Spyish's seeded generator. Mix the initial clock seed so adjacent starts
// do not all put the same person in the hidden role.
function mix(seed) {
  let n = Math.imul(seed ^ (seed >>> 16), 0x85ebca6b);
  n = Math.imul(n ^ (n >>> 13), 0xc2b2ae35);
  return (n ^ (n >>> 16)) >>> 0;
}

function draw(state) {
  state.seed = (Math.imul(state.seed, 1664525) + 1013904223) >>> 0;
  return state.seed / 4294967296;
}

function shuffled(state, items) {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(draw(state) * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

function openReport(state, agentId, channel) {
  const agent = state.network[agentId];
  const topic = agent.nextTopic;
  agent.nextTopic = topic === 'movement' ? 'personnel' : 'movement';
  // Draw without replacement in each subject. Never print the same account
  // twice in succession just because a deck rolled over.
  const deck = agent.decks[topic];
  const dossierId = deck.shift();
  deck.push(dossierId);
  const prior = dossiersById.get(dossierId).prior;
  const truth = draw(state) < prior / 100;
  const reliableReading = accuracy => draw(state) < accuracy ? truth : !truth;
  const diverted = agentId === state.doubleAgent && topic === state.divertedTopic;
  const report = {
    id: `R-${String(state.nextNumber++).padStart(3, '0')}`,
    dossierId, opened: state.day, channel, prior, truth,
    supports: reliableReading(diverted ? .16 : .80),
    documentSupports: reliableReading(DOCUMENT_ACCURACY),
    liaisonSupports: reliableReading(LIAISON_ACCURACY),
    // Occasionally the station receives a statement before the first document.
    documentDelay: draw(state) < .16 ? 1 : 0,
    decision: null,
  };
  state.files.unshift(report);
}

function routineReport(state) {
  for (let i = 0; i < state.rotation.length; i++) {
    const agentId = state.rotation[state.rotationIndex];
    state.rotationIndex = (state.rotationIndex + 1) % state.rotation.length;
    if (state.network[agentId].restDay !== state.day) {
      openReport(state, agentId, 'routine');
      return;
    }
  }
}

export function newGame(now = Date.now(), seed = now) {
  const state = {
    version: SAVE_VERSION, day: 1, savedAt: now, seed: mix(seed >>> 0), nextNumber: 1,
    doubleAgent: null, divertedTopic: null, network: {}, rotation: [], rotationIndex: 0,
    files: [], suspect: null,
  };
  state.doubleAgent = agentIds[Math.floor(draw(state) * agentIds.length)];
  state.divertedTopic = draw(state) < .5 ? 'personnel' : 'movement';
  state.rotation = shuffled(state, agentIds);
  for (const id of agentIds) {
    const files = DOSSIERS.filter(dossier => dossier.agentId === id);
    const decks = {};
    for (const topic of ['movement', 'personnel']) {
      decks[topic] = shuffled(state, files.filter(file => file.topic === topic).map(file => file.id));
    }
    state.network[id] = { grade: 'F', lastMeeting: null, restDay: null, decks,
      nextTopic: draw(state) < .5 ? 'movement' : 'personnel' };
  }
  for (let i = 0; i < 3; i++) routineReport(state);
  return state;
}

function passDay(state) {
  state.day++;
  if (state.files.filter(file => !file.decision).length < IN_TRAY_LIMIT) routineReport(state);
}

export function advanceDay(previous) {
  const state = structuredClone(previous);
  passDay(state);
  return state;
}

export function catchUp(previous, now = Date.now()) {
  if (!Number.isFinite(now)) return previous;
  const gap = now - previous.savedAt;
  if (gap < 0) return { ...previous, savedAt: now };
  if (gap < DAY_MS) return previous;
  const days = Math.floor(Math.min(gap, OFFLINE_LIMIT) / DAY_MS);
  const state = structuredClone(previous);
  state.savedAt = now - gap % DAY_MS;
  for (let i = 0; i < days; i++) passDay(state);
  return state;
}

export function meetAgent(previous, agentId) {
  const person = previous.network[agentId];
  if (!agentIds.includes(agentId) || person.restDay === previous.day || person.lastMeeting === previous.day) return previous;
  const state = structuredClone(previous);
  const agent = state.network[agentId];
  if (agent.lastMeeting === state.day - 1) agent.restDay = state.day + 1;
  agent.lastMeeting = state.day;
  openReport(state, agentId, 'meeting');
  return state;
}

export function gradeAgent(previous, agentId, grade) {
  if (!agentIds.includes(agentId) || !['A', 'B', 'C', 'D', 'E', 'F'].includes(grade) || previous.network[agentId].grade === grade) return previous;
  const state = structuredClone(previous);
  state.network[agentId].grade = grade;
  return state;
}

export function noteSuspect(previous, agentId) {
  if ((agentId !== null && !agentIds.includes(agentId)) || agentId === previous.suspect) return previous;
  return { ...previous, suspect: agentId };
}

function headquartersRequirement(files) {
  const filed = files.reduce((n, file) => n + Number(file.decision !== null), 0);
  return { topic: Math.floor(filed / 4) % 2 === 0 ? 'personnel' : 'movement', remaining: 4 - filed % 4 };
}

export function assessReport(previous, reportId, belief, disposition) {
  const index = previous.files.findIndex(file => file.id === reportId);
  if (index < 0 || previous.files[index].decision || !['credit', 'doubt'].includes(belief) || !['send', 'hold'].includes(disposition)) return previous;
  const state = structuredClone(previous);
  const file = state.files[index];
  const dossier = dossiersById.get(file.dossierId);
  const priority = headquartersRequirement(state.files).topic === dossier.topic;
  file.decision = { belief, disposition, day: state.day, sourceGrade: state.network[dossier.agentId].grade, priority };
  return state;
}

function availableEvidence(file, dossier, day) {
  const readings = [];
  const firstDay = file.opened + file.documentDelay;
  const docFamily = `${file.id}/document`;
  if (day >= firstDay) {
    readings.push({ family: docFamily, source: dossier.origin, echo: false, day: firstDay,
      accuracy: DOCUMENT_ACCURACY, supports: file.documentSupports,
      text: dossier.independent[file.documentSupports ? 'for' : 'against'] });
  }
  if (day >= firstDay + 1) {
    readings.push({ family: docFamily, source: 'Sector digest', echo: true, day: firstDay + 1,
      accuracy: DOCUMENT_ACCURACY, supports: file.documentSupports, text: dossier.echo });
  }
  if (day >= file.opened + 2) {
    readings.push({ family: `${file.id}/liaison`, source: 'Western liaison desk', echo: false, day: file.opened + 2,
      accuracy: LIAISON_ACCURACY, supports: file.liaisonSupports,
      text: file.liaisonSupports ? 'The liaison office’s own return supports the claim.' : 'The liaison office’s own return disputes the claim.' });
  }
  return readings;
}

function reportView(state, file) {
  const dossier = dossiersById.get(file.dossierId);
  const { agentId, sectorId, topic, title, claim } = dossier;
  const { id, opened, supports, decision, prior, channel } = file;
  const evidence = availableEvidence(file, dossier, decision?.day ?? state.day);
  const matureDay = decision ? decision.day + FINDING_DELAY : null;
  const settled = decision && state.day >= matureDay;
  return { id, opened, agentId, sectorId, topic, title, claim, prior, channel, supports,
    testimony: dossier.testimony[supports ? 'for' : 'against'],
    sourceGrade: decision?.sourceGrade ?? state.network[agentId].grade,
    ...weighDocuments(prior, evidence), evidence, decision: decision ? { ...decision } : null, matureDay,
    outcome: settled ? { truth: file.truth, day: matureDay, detail: file.truth ? dossier.confirmed : dossier.contradicted } : null };
}

// Only this projection goes to the interface. Settled facts can enter a file,
// but no station action releases the answer to the penetration question.
export function stationView(state) {
  const reports = state.files.map(file => reportView(state, file));
  const records = Object.fromEntries(agentIds.map(id => [id, { correct: 0, total: 0 }]));
  const hq = { sent: 0, correct: 0, incorrect: 0, pending: 0, held: 0,
    responsive: 0, withheldPriority: 0, requirement: headquartersRequirement(state.files) };
  for (const report of reports) {
    const { decision, outcome } = report;
    if (!decision) continue;
    if (outcome) {
      records[report.agentId].total++;
      if (report.supports === outcome.truth) records[report.agentId].correct++;
    }
    if (decision.disposition === 'hold') {
      hq.held++;
      if (decision.priority && outcome?.truth) hq.withheldPriority++;
    }
    else {
      hq.sent++;
      if (!outcome) hq.pending++;
      else if ((decision.belief === 'credit') === outcome.truth) {
        hq.correct++;
        if (decision.priority) hq.responsive++;
      }
      else hq.incorrect++;
    }
  }
  const agents = AGENTS.map(agent => {
    const person = state.network[agent.id];
    return { ...agent, grade: person.grade, record: records[agent.id],
      status: person.restDay === state.day ? 'resting' : 'active', metToday: person.lastMeeting === state.day,
      metYesterday: person.lastMeeting === state.day - 1, suspicion: state.suspect === agent.id };
  });
  return { day: state.day, reports, agents, hq, suspect: state.suspect };
}

function validSource(id, person) {
  const topics = ['movement', 'personnel'];
  return person && /^[A-F]$/.test(person.grade) && topics.includes(person.nextTopic) &&
    topics.every(topic => {
      const deck = person.decks?.[topic];
      return Array.isArray(deck) && deck.length > 0 && deck.every(key => {
        const dossier = dossiersById.get(key);
        return dossier?.topic === topic && dossier.agentId === id;
      });
    });
}

function validFile(file) {
  if (!file || !dossiersById.has(file.dossierId) || typeof file.id !== 'string' ||
      !Number.isInteger(file.opened) || ![0, 1].includes(file.documentDelay) ||
      !(file.prior > 0 && file.prior < 100) ||
      ![file.truth, file.supports, file.documentSupports, file.liaisonSupports].every(value => typeof value === 'boolean')) return false;
  const order = file.decision;
  return order === null || (order && ['credit', 'doubt'].includes(order.belief) &&
    ['send', 'hold'].includes(order.disposition) && /^[A-F]$/.test(order.sourceGrade) && Number.isInteger(order.day));
}

export function restoreGame(json, now = Date.now()) {
  if (json == null || json === '') return newGame(now);
  let state;
  try {
    state = JSON.parse(json);
  } catch {
    throw new TypeError('The station file could not be read.');
  }
  if (state?.version !== SAVE_VERSION || !Number.isFinite(state.savedAt) || !Number.isInteger(state.day) || state.day < 1 ||
      !Number.isInteger(state.seed) || !Number.isInteger(state.nextNumber) || !agentIds.includes(state.doubleAgent) ||
      !Array.isArray(state.rotation) || state.rotation.length !== agentIds.length ||
      !Number.isInteger(state.rotationIndex) || state.rotationIndex < 0 || state.rotationIndex >= agentIds.length ||
      !agentIds.every(id => state.rotation.includes(id) && validSource(id, state.network?.[id])) ||
      !Array.isArray(state.files) || !state.files.every(validFile)) {
    throw new TypeError('The station file is incomplete or belongs to another edition.');
  }
  // The earliest files in this edition always diverted personnel reporting.
  if (state.divertedTopic === undefined) state.divertedTopic = 'personnel';
  if (!['movement', 'personnel'].includes(state.divertedTopic)) throw new TypeError('The station file is incomplete.');
  return catchUp(state, now);
}
