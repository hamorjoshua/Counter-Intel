import { AGENTS, DOSSIERS } from './content.js';
import { DOCUMENT_ACCURACY, LIAISON_ACCURACY, weighDocuments } from './provenance.js';

import { postingsByAgent, eventCopy, petitions } from './events.js';

export const DAY_MS = 90_000;
const OFFLINE_LIMIT = 8 * 60 * 60 * 1000;

const FINDING_DELAY = 2;
const OLD_VERSION = 'counterintel-station-1';
const SAVE_VERSION = 'counterintel-station-2';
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

function available(state, id) {
  const agent = state.network[id];
  return !agent.loss && !agent.suspended && agent.restDay !== state.day && agent.nextDay <= state.day;
}

function openReport(state, id, channel) {
  const agent = state.network[id];
  const { dossierId } = postingsByAgent.get(id);
  const dossier = dossiersById.get(dossierId);
  const prior = dossier.prior;
  const truth = draw(state) < prior / 100;
  const reading = accuracy => draw(state) < accuracy ? truth : !truth;
  const eventDay = state.day + 1 + Math.floor(draw(state) * 4);
  const previousReturn = state.files.find(file => file.id === agent.lastReturn);
  const renewed = Boolean(previousReturn?.harm);
  const petition = renewed || draw(state) < .45;
  const directed = id === state.doubleAgent;
  const handler = state.handler;
  const lie = directed && petition && handler.credit >= 2 && state.day >= handler.waitUntil;
  const supports = lie ? !truth : reading(directed ? .93 : .82);
  if (directed) {
    if (lie) handler.credit = 0;
    else if (supports === truth) handler.credit = Math.min(4, handler.credit + 1);
  }
  const file = {
    id: 'R-' + String(state.nextNumber++).padStart(3, '0'), dossierId, prior, truth, supports,
    opened: state.day, channel, eventDay, from: agent.place, previous: agent.lastReturn,
    petition, renewed, lie, warning: agent.exposure >= 2 || (state.attention > 1 && draw(state) < .5),
    documentSupports: reading(DOCUMENT_ACCURACY), liaisonSupports: reading(LIAISON_ACCURACY),
    documentDelay: draw(state) < .35 ? 1 : 0, decision: null, harm: false,
  };
  state.files.unshift(file);
  agent.nextDay = eventDay + 1;
}

function routineReport(state) {
  for (let i = 0; i < state.rotation.length; i++) {
    const id = state.rotation[state.rotationIndex];
    state.rotationIndex = (state.rotationIndex + 1) % state.rotation.length;
    if (available(state, id)) {
      openReport(state, id, 'routine');
      return;
    }
  }
}

function newPosting() {
  return { place: 0, lastReturn: null, nextDay: 1, exposure: 0, suspended: false, loss: null };
}

export function newGame(now = Date.now(), seed = now) {
  const state = {
    version: SAVE_VERSION, day: 1, savedAt: now, seed: mix(seed >>> 0), nextNumber: 1,
    network: {}, rotationIndex: 0, files: [], suspect: null, trust: 0, attention: 0,
    handler: { credit: 0, waitUntil: 0 },
  };
  state.doubleAgent = agentIds[Math.floor(draw(state) * agentIds.length)];
  state.rotation = shuffled(state, agentIds);
  for (const id of agentIds) state.network[id] = { grade: 'F', lastMeeting: null, restDay: null, ...newPosting() };
  for (let i = 0; i < 3; i++) routineReport(state);
  markRequest(state);
  return state;
}

function findingDay(file) {
  if (file.eventDay == null) return file.decision && file.decision.day + FINDING_DELAY;
  return file.eventDay + 1;
}

function passDay(state) {
  state.day++;
  for (const file of state.files) {
    if (file.eventDay == null) continue;
    const agent = state.network[dossiersById.get(file.dossierId).agentId];
    if (state.day === file.eventDay) {
      agent.place = file.truth ? 1 - file.from : file.from;
      if (!file.decision) {
        file.decision = { belief: null, disposition: 'archive', day: state.day, sourceGrade: agent.grade,
          priority: Boolean(file.requested), timely: false, acted: false };
      }
      const order = file.decision;
      const wrongCable = order?.acted && (order.belief === 'credit') !== file.truth;
      file.harm = Boolean(file.petition && wrongCable);
      if (file.lie) {
        if (wrongCable) state.handler.credit = 2;
        else state.handler.waitUntil = state.day + 12;
      }
      if (file.harm) state.attention = Math.min(4, state.attention + 2);
    }
    if (state.day !== findingDay(file)) continue;
    agent.lastReturn = file.id;
    const order = file.decision;
    let change = 0;
    if (order?.acted) {
      const correct = (order.belief === 'credit') === file.truth;
      const weight = { A: 4, B: 3, C: 2, D: 2, E: 1, F: 1 }[order.sourceGrade];
      change = correct ? (Math.ceil(weight / 2) + Number(order.priority)) : -weight - Number(order.priority);
    } else if (file.requested || order?.timely) change = -1;
    state.trust = Math.max(-10, Math.min(10, state.trust + change));
  }
  if (state.day % 5 === 0) {
    state.attention = Math.max(0, state.attention - 1);
    for (const agent of Object.values(state.network)) agent.exposure = Math.max(0, agent.exposure - 1);
  }
  routineReport(state);
  markRequest(state);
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
  if (!agentIds.includes(agentId) || !available(previous, agentId) || person.lastMeeting === previous.day) return previous;
  const state = structuredClone(previous);
  const agent = state.network[agentId];
  if (agent.lastMeeting === state.day - 1) agent.restDay = state.day + 1;
  agent.lastMeeting = state.day;
  const recent = person.lastMeeting !== null && state.day - person.lastMeeting <= 6;
  agent.exposure += recent ? 3 : 1;
  const risk = .012 + .025 * agent.exposure + .03 * state.attention;
  if (draw(state) < risk) {
    agent.loss = 'The agent failed to return from the meeting. Their family received a receipt for the clothes they wore.';
  } else {
    openReport(state, agentId, 'meeting');
    markRequest(state);
  }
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

export function handleSuspect(previous, id, action) {
  if (!agentIds.includes(id) || previous.suspect !== id || previous.network[id].loss ||
      !['suspend', 'resume', 'refer'].includes(action)) return previous;
  if (action !== 'refer' && previous.network[id].suspended === (action === 'suspend')) return previous;
  const state = structuredClone(previous);
  const agent = state.network[id];
  if (action === 'refer') {
    agent.loss = id === state.doubleAgent
      ? 'Headquarters withdrew the agent. The inquiry recovered the eastern service’s receipts for their reports.'
      : 'Headquarters withdrew the agent. Their employer dismissed them when the inquiry reached the pay office.';
    if (id !== state.doubleAgent) state.trust = Math.max(-10, state.trust - 3);
  } else {
    agent.suspended = action === 'suspend';
    if (agent.suspended && id === state.doubleAgent) state.handler.waitUntil = state.day + 12;
  }
  return state;
}

function reviewDays(state) {
  return state.trust < -3 ? 1 : 0;
}

function markRequest(state) {
  if (state.files.some(f => f.requested && f.eventDay > state.day)) return;
  const upcoming = state.files.filter(f => f.eventDay > state.day + reviewDays(state) && !f.decision);
  upcoming.sort((a, b) => a.eventDay - b.eventDay);
  if (upcoming.length) upcoming[0].requested = true;
}

function headquartersRequirement(state) {
  const file = state.files.find(f => f.requested && f.eventDay > state.day);
  if (!file) return null;
  const dossier = dossiersById.get(file.dossierId);
  return { id: file.id, title: eventCopy(file, dossier).title, day: file.eventDay, topic: dossier.topic };
}

export function assessReport(previous, reportId, belief, disposition) {
  const index = previous.files.findIndex(file => file.id === reportId);
  if (index < 0 || previous.files[index].decision || !['credit', 'doubt'].includes(belief) || !['send', 'hold'].includes(disposition)) return previous;
  const state = structuredClone(previous);
  const file = state.files[index];
  const dossier = dossiersById.get(file.dossierId);
  const priority = headquartersRequirement(state)?.id === file.id;
  const timely = disposition === 'send' && (file.eventDay == null || state.day < file.eventDay);
  const acted = timely && (file.eventDay == null || state.day + reviewDays(state) < file.eventDay);
  file.decision = { belief, disposition, day: state.day, sourceGrade: state.network[dossier.agentId].grade, priority, timely, acted };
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
  const base = dossiersById.get(file.dossierId);
  const dossier = file.eventDay == null ? base : eventCopy(file, base);
  const { agentId, sectorId, topic, title, claim } = dossier;
  const { id, opened, supports, decision, prior, channel } = file;
  const evidence = availableEvidence(file, dossier, decision?.day ?? state.day);
  const matureDay = findingDay(file);
  const settled = matureDay != null && state.day >= matureDay;
  return { id, opened, agentId, sectorId, topic, title, claim, prior, channel, supports,
    eventDay: file.eventDay ?? null, previous: file.previous ?? null,
    petition: Boolean(file.petition), renewed: Boolean(file.renewed),
    petitionText: file.petition ? petitions[agentId][file.renewed ? 2 : 0] : null,
    warning: Boolean(file.warning),
    stale: file.eventDay != null && state.day >= file.eventDay,
    testimony: dossier.testimony[supports ? 'for' : 'against'],
    sourceGrade: decision?.sourceGrade ?? state.network[agentId].grade,
    ...weighDocuments(prior, evidence), evidence,
    laterEvidence: decision ? availableEvidence(file, dossier, state.day).filter(e => e.day > decision.day) : [], decision: decision ? { ...decision } : null, matureDay,
    outcome: settled ? { truth: file.truth, day: matureDay, harm: Boolean(file.harm), detail: (file.truth ? dossier.confirmed : dossier.contradicted) + (file.harm ? ' ' + petitions[agentId][1] : "") } : null };
}

// Only this projection goes to the interface. Settled facts can enter a file,
// but no station action releases the answer to the penetration question.
export function stationView(state) {
  const reports = state.files.map(file => reportView(state, file));
  const records = Object.fromEntries(agentIds.map(id => [id, { correct: 0, total: 0 }]));
  const hq = { sent: 0, correct: 0, incorrect: 0, pending: 0, held: 0,
    responsive: 0, withheldPriority: 0, trust: state.trust, reviewDays: reviewDays(state), requirement: headquartersRequirement(state) };
  for (const report of reports) {
    const { decision, outcome } = report;
    if (outcome) {
      records[report.agentId].total++;
      if (report.supports === outcome.truth) records[report.agentId].correct++;
    }
    if (!decision || decision.disposition === 'archive') continue;
    if (decision.disposition === 'hold') {
      hq.held++;
      if (decision.priority && outcome?.truth) hq.withheldPriority++;
    }
    else {
      hq.sent++;
      if (!outcome) hq.pending++;
      else if ((decision.belief === 'credit') === outcome.truth) {
        hq.correct++;
        if (decision.priority && (decision.acted ?? true)) hq.responsive++;
      }
      else hq.incorrect++;
    }
  }
  const agents = AGENTS.map(agent => {
    const person = state.network[agent.id];
    return { ...agent, grade: person.grade, record: records[agent.id],
      loss: person.loss, suspended: person.suspended, canMeet: available(state, agent.id),
      status: person.loss ? 'lost' : person.suspended ? 'suspended' : person.restDay === state.day ? 'resting' : 'active', metToday: person.lastMeeting === state.day,
      metYesterday: person.lastMeeting === state.day - 1, suspicion: state.suspect === agent.id };
  });
  return { day: state.day, reports, agents, hq, suspect: state.suspect };
}

function validFile(file) {
  if (!file || !dossiersById.has(file.dossierId) || typeof file.id !== 'string' ||
      !Number.isInteger(file.opened) || ![0, 1].includes(file.documentDelay) ||
      !(file.prior > 0 && file.prior < 100) ||
      ![file.truth, file.supports, file.documentSupports, file.liaisonSupports].every(value => typeof value === 'boolean')) return false;
  const order = file.decision;
  return order === null || (order && ((['credit', 'doubt'].includes(order.belief) &&
    ['send', 'hold'].includes(order.disposition)) || (order.belief === null && order.disposition === 'archive')) && /^[A-F]$/.test(order.sourceGrade) && Number.isInteger(order.day));
}

export function restoreGame(json, now = Date.now()) {
  if (json == null || json === '') return newGame(now);
  let state;
  try {
    state = JSON.parse(json);
  } catch {
    throw new TypeError('The station file could not be read.');
  }
  if (![OLD_VERSION, SAVE_VERSION].includes(state?.version) || !Number.isFinite(state.savedAt) || !Number.isInteger(state.day) || state.day < 1 ||
      !Number.isInteger(state.seed) || !Number.isInteger(state.nextNumber) || !agentIds.includes(state.doubleAgent) ||
      !Array.isArray(state.rotation) || state.rotation.length !== agentIds.length ||
      !Number.isInteger(state.rotationIndex) || state.rotationIndex < 0 || state.rotationIndex >= agentIds.length ||
      !agentIds.every(id => state.rotation.includes(id) && /^[A-F]$/.test(state.network?.[id]?.grade)) ||
      !Array.isArray(state.files) || !state.files.every(validFile)) {
    throw new TypeError('The station file is incomplete or belongs to another edition.');
  }
  if (state.version === OLD_VERSION) {
    state.version = SAVE_VERSION;
    state.trust = state.attention = 0;
    state.handler = { credit: 0, waitUntil: 0 };
    for (const person of Object.values(state.network)) Object.assign(person, newPosting());
    delete state.divertedTopic;
  }
  if (!Number.isFinite(state.trust) || !Number.isFinite(state.attention) ||
      !Number.isInteger(state.handler?.credit) || !Number.isInteger(state.handler.waitUntil) ||
      !agentIds.every(id => [0, 1].includes(state.network[id].place) && Number.isInteger(state.network[id].nextDay)) ||
      !state.files.every(f => f.eventDay == null || (Number.isInteger(f.eventDay) && f.eventDay > f.opened && [0, 1].includes(f.from)))) {
    throw new TypeError('The station file is incomplete.');
  }
  return catchUp(state, now);
}
