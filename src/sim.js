import veyr from './cities/veyr/index.js';
import { CHECK_ACCURACY, DOCUMENT_ACCURACY, LIAISON_ACCURACY, weighDocuments } from './provenance.js';

export const FILING_UNDO_MS = 8_000;
export const HAND_SIZE = 10;
export const TEAM_ACCURACY = .75;

export function simulationFor(pack) {
  const {
    AGENTS, DOSSIERS, SECTORS, claims, laterReadings, thirdReading, losses, petitionCopy,
    witnesses, reviseFiledReturn, cityService, validService, beginPlan, nextStep, settleStep, closePlan,
    watchMaterial, watchPair, eventCopy, petitions, postingsByAgent, assignment, canRecur, cases, dossierCopy,
    access, answerText, primarySubject, subjectGrades, pressure: signs, sourceAccount,
  } = pack;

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

  const sectorFiles = Object.fromEntries(agentIds.map(id => [id, DOSSIERS.filter(d => d.agentId === id)]));

  // Each posting shuffles every agent's twenty dossiers and deals the first ten.
  // When the dealt files are spent, the next undealt one comes into play. The
  // deal has its own sequence so it does not disturb the station's draws.
  // A station saved before the deal keeps the original sixty.
  function dealHands(seed) {
    let n = mix((seed ^ 0x5eed1951) >>> 0);
    const random = () => (n = (Math.imul(n, 1664525) + 1013904223) >>> 0) / 4294967296;
    return Object.fromEntries(agentIds.map(id => {
      const pool = sectorFiles[id].map(d => d.id);
      for (let i = pool.length - 1; i > 0; i--) {
        const j = Math.floor(random() * (i + 1));
        [pool[i], pool[j]] = [pool[j], pool[i]];
      }
      return [id, pool];
    }));
  }

  function inHand(state, dossier) {
    if (!state.hand) return !dossier.extra;
    const at = state.hand[dossier.agentId].indexOf(dossier.id);
    return (at >= 0 && at < (state.dealt?.[dossier.agentId] ?? HAND_SIZE)) || Boolean(state.drawn?.includes(dossier.id));
  }

  function seekSource(state) {
    const candidates = agentIds.filter(id => signs[id] && !state.network[id].loss);
    state.handler.approach = candidates.length ? candidates[Math.floor(draw(state) * candidates.length)] : null;
    state.handler.observations = 0;
    state.handler.lastSign = null;
  }

  // A remark is recorded before any change of allegiance. Two earlier contacts
  // on different days must have left traces, even when the station never meets.
  function contactRemark(state, id) {
    if (!signs[id]) return null;
    const h = state.handler;
    if (h.approach && state.network[h.approach].loss) seekSource(state);
    const approached = h.approach === id;
    if (approached && h.observations >= 2 && h.lastSign < state.day && draw(state) < .55) {
      state.doubleAgent = id;
      state.handler = { credit: 0, waitUntil: state.day, successor: true };
    }
    if (draw(state) >= (approached ? .65 : .17)) return null;
    if (approached && h.lastSign !== state.day) {
      h.observations++;
      h.lastSign = state.day;
    }
    return signs[id][Math.floor(draw(state) * signs[id].length)];
  }

  function canVisit(state, id) {
    const person = state.network[id];
    return !person.loss && !person.suspended && state.interviewDay !== state.day;
  }

  function freshChoices(state, id) {
    const pending = new Set(state.files.filter(f => f.eventDay >= state.day).map(f => f.dossierId));
    const open = f => !pending.has(f.id) && canRecur(f, state.network[id].facts);
    // The Directorate's operation brings its route's offices into play.
    const step = state.service.active && !state.service.active.pending && nextStep(state.service);
    const dealt = sectorFiles[id].filter(f => (inHand(state, f) || f.id === step) && open(f));
    if (dealt.length || !state.hand) return dealt;
    const next = state.hand[id].map(fileId => dossiersById.get(fileId)).find(f => !inHand(state, f) && open(f));
    return next ? [next] : [];
  }

  function scrutiny(state, id) {
    // The handler sees how the station treated recent close readings.
    const recent = state.files.filter(f => {
      const d = dossiersById.get(f.dossierId);
      return d.agentId === id && f.kind === 'Firsthand' && access(d).within &&
        (f.answer || ['send', 'hold'].includes(f.decision?.disposition));
    }).slice(0, 4);
    return recent.filter(f => f.answer || (f.decision && (f.decision.disposition !== 'send' ||
      (f.decision.belief === 'credit') !== f.supports))).length / 4;
  }

  function sharedRisk(paired, step) {
    return paired ? (step ? .85 : .45) : 1;
  }

  function openReport(state, id, channel) {
    const agent = state.network[id];
    const choices = freshChoices(state, id);
    const op = state.service.active;
    const step = !op?.pending && choices.find(d => d.id === nextStep(state.service));
    const { dossier, prior, localPrior, references, reversal } = assignment(step ? [step] : choices, agent.facts, draw(state), state.network);
    const dossierId = dossier.id;
    if (state.hand && !inHand(state, dossier)) {
      if (step) (state.drawn ??= []).push(dossierId);
      else (state.dealt ??= {})[id] = state.hand[id].indexOf(dossierId) + 1;
    }
    const truth = draw(state) < prior / 100;
    const reading = accuracy => draw(state) < accuracy ? truth : !truth;
    // A handover visible at both counters is already in motion.
    const lead = 1 + Math.floor(draw(state) * (witnesses[dossierId] ? 2 : 4));
    // The opening routine files allow a return visit to the desk before filing.
    const opening = state.day === 1 && state.nextNumber <= 3;
    const eventDay = state.day + (opening ? Math.max(2, lead) : lead);
    const earlier = agent.facts[dossierId];
    const petition = Boolean(cases[dossierId] && (earlier?.harm || draw(state) < .8));
    const renewed = Boolean(petition && earlier?.harm);
    const unaided = earlier ? earlier.truth !== reversal : draw(state) < dossier.prior / 100;
    const remark = contactRemark(state, id);
    const { within } = access(dossier);
    // Someone at the originating desk often hears about the other end secondhand.
    // When tasked, the source has time to check their own desk. A visit
    // cannot put them in the room where someone else makes the decision.
    const routineChance = witnesses[dossierId] ? .52 : .92;
    const directChance = within ? (channel === 'meeting' ? .95 : routineChance) : .20;
    const firsthand = draw(state) < directChance;
    const kind = firsthand ? 'Firsthand' : 'Relayed';
    const directed = id === state.doubleAgent;
    const handler = state.handler;
    const plausible = firsthand && within;
    const cost = plausible ? 3 : 1;
    const checked = directed && petition ? scrutiny(state, id) : 0;
    const witness = witnesses[dossierId];
    const paired = witness && !state.network[witness[0]].loss && !state.network[witness[0]].suspended;
    const willingness = plausible ? .48 - .32 * checked : .40 + .28 * checked;
    const lie = directed && (petition || Boolean(step)) && handler.credit >= cost && state.day >= handler.waitUntil &&
      draw(state) < willingness * sharedRisk(paired, step);
    const accuracy = firsthand ? (within ? .87 : .71) : (within ? .62 : .51);
    const supports = lie ? !truth : reading(accuracy);
    if (directed) {
      if (lie) handler.credit -= cost;
      else if (supports === truth) handler.credit = Math.min(5, handler.credit + 1);
    }
    const file = {
      id: 'R-' + String(state.nextNumber++).padStart(3, '0'), dossierId, prior, localPrior, truth, supports,
      edition: earlier?.count ?? 0, opened: state.day, channel, eventDay, references, reversal, unaided, previous: agent.lastReturn,
      petition, renewed, lie, kind, remark, warning: state.attention > 1 && draw(state) < .5,
      documentSupports: reading(DOCUMENT_ACCURACY), liaisonSupports: reading(LIAISON_ACCURACY),
      documentDelay: draw(state) < .35 ? 1 : 0, decision: null, harm: false, onRequest: true,
    };
    if (opening && eventDay === state.day + 2) file.documentDelay = 1;
    if (paired) {
      const [peer, subject] = witness;
      const near = subject === primarySubject(peer);
      const direct = draw(state) < (near ? .9 : .32);
      const directedPeer = peer === state.doubleAgent && (petition || Boolean(step)) &&
        handler.credit >= 2 && state.day >= handler.waitUntil && draw(state) < .4 * sharedRisk(true, step);
      if (directedPeer) handler.credit -= 2;
      file.peer = { agentId: peer, subject, kind: direct ? 'Firsthand' : 'Relayed',
        supports: directedPeer ? !truth : reading(direct ? (near ? .86 : .68) : .56) };
    }
    if (file.peer) {
      file.peer.testimony = witness[(file.peer.kind === 'Relayed' ? 4 : 2) + Number(!file.peer.supports)];
    }
    if (step) op.pending = file.id;
    state.files.unshift(file);
    agent.nextDay = Math.max(agent.nextDay, eventDay + 1);
  }

  function routineReport(state) {
    for (let i = 0; i < state.rotation.length; i++) {
      const id = state.rotation[state.rotationIndex];
      state.rotationIndex = (state.rotationIndex + 1) % state.rotation.length;
      if (available(state, id) && freshChoices(state, id).length) {
        openReport(state, id, 'routine');
        return;
      }
    }
  }

  function newPosting() {
    return { facts: {}, place: 0, lastReturn: null, nextDay: 1, suspended: false, loss: null };
  }

  function newGame(now = Date.now(), seed = now) {
    const state = {
      version: SAVE_VERSION, day: 1, savedAt: now, seed: mix(seed >>> 0), nextNumber: 1,
      service: cityService(1), network: {}, rotationIndex: 0, files: [], suspect: null, trust: 0, attention: 0,
      handler: { credit: 0, waitUntil: 0 },
    };
    state.hand = dealHands(state.seed);
    state.dealt = Object.fromEntries(agentIds.map(id => [id, HAND_SIZE]));
    state.doubleAgent = pack.investigation ? null : agentIds[Math.floor(draw(state) * agentIds.length)];
    state.rotation = shuffled(state, agentIds);
    for (const id of agentIds) state.network[id] = { grades: subjectGrades(id), lastMeeting: null, restDay: null, ...newPosting() };
    for (let i = 0; i < 3; i++) routineReport(state);
    markRequest(state);
    pack.investigation?.open(state, () => draw(state));
    return state;
  }

  function findingDay(file) {
    if (file.eventDay == null) return file.decision && file.decision.day + FINDING_DELAY;
    return file.eventDay + 1;
  }

  function remember(agent, file, truth) {
    const last = agent.facts[file.dossierId];
    agent.facts[file.dossierId] = { id: file.id, truth, count: (last?.count ?? 0) + 1, harm: file.harm };
  }

  function findingAdjustment(file) {
    const order = file.decision;
    if (file.eventDay == null) return order?.gradeAdjustment ?? 0;
    let change = 0;
    if (order?.acted) {
      const correct = (order.belief === 'credit') === file.truth;
      const weight = order.gradeWeight ?? 1;
      change = correct ? .55 + .25 * weight : -1.6 - .8 * weight;
      if (order.priority) change *= 1.5;
    } else if (file.requested || order?.timely) change = -1;
    if (order?.disposition === 'send') change += order.gradeAdjustment ?? 0;
    return change;
  }

  function adjustTrust(state, amount, cause) {
    const before = state.trust;
    state.trust = Math.max(-10, Math.min(10, Math.round((before + amount) * 100) / 100));
    if (state.trust !== before) state.lastTrustEntry = {delta:Math.round((state.trust-before)*100)/100,cause};
  }

  function dailyTrust(state) {
    adjustTrust(state,-state.trust * .08,'daily review');
  }

  // Earlier editions kept the returns, but no dated referral entry. Only recover
  // a ledger from complete records that reconcile to the posted balance.
  function recoverTrustEntry(state) {
    if (state.day===1 || Object.values(state.network).some(person => person.referral)) return;
    const byDay = new Map();
    for (const file of state.files) {
      const day = findingDay(file);
      if (!day || day > state.day) continue;
      if (!byDay.has(day)) byDay.set(day,[]);
      byDay.get(day).push(file);
    }
    const ledger = {trust:0};
    const days = [...new Set([...byDay.keys(),state.day])].sort((a,b) => a-b);
    let previousDay = 1;
    for (const day of days) {
      for (let d=previousDay+1; d<=day; d++) {
        const previousTrust = ledger.trust;
        dailyTrust(ledger);
        if (ledger.trust===previousTrust) break;
      }
      for (const file of byDay.get(day) ?? []) adjustTrust(ledger,findingAdjustment(file),file.id);
      previousDay = day;
    }
    if (ledger.trust===state.trust && ledger.lastTrustEntry) state.lastTrustEntry = ledger.lastTrustEntry;
  }

  function passDay(state) {
    state.day++;
    dailyTrust(state);
    pack.investigation?.advance(state, teamOf(state).sectorId, adjustTrust);
    teamDay(state);
    for (const file of state.files) {
      const agent = state.network[dossiersById.get(file.dossierId).agentId];
      if (file.eventDay == null) {
        if (findingDay(file) === state.day) {
          remember(agent, file, file.truth);
          agent.lastReturn = file.id;
          const order = file.decision;
          if (order?.disposition === 'send' && order.forecast !== undefined) {
            order.gradeAdjustment = forecastScore(order.forecast, file.supports === file.truth);
            adjustTrust(state, order.gradeAdjustment,file.id);
          }
        }
        continue;
      }
      if (state.day === file.eventDay) {
        if (file.from != null) agent.place = file.truth ? 1 - file.from : file.from;
        if (!file.decision) {
          file.decision = { belief: null, disposition: 'archive', day: state.day, sourceGrade: agent.grades[access(dossiersById.get(file.dossierId)).subject],
            priority: Boolean(file.requested), timely: false, acted: false };
        }
        const order = file.decision;
        const wrongCable = order?.acted && (order.belief === 'credit') !== file.truth;
        // Existing open files use the arrangement printed in their original report.
        const unaided = file.unaided ?? false;
        file.harm = Boolean(file.petition && (order.acted ? wrongCable : unaided !== file.truth));
        if (file.lie) {
          if (wrongCable) state.handler.credit = 3;
          else {
            const outside = file.kind === 'Relayed' || !access(dossiersById.get(file.dossierId)).within;
            state.handler.waitUntil = state.day + (outside ? 18 : 12);
          }
        }
        if (file.harm) state.attention = Math.min(4, state.attention + 2);
      }
      if (state.day !== findingDay(file)) continue;
      if (state.service.active?.pending === file.id) settleStep(state, file);
      agent.lastReturn = file.id;
      remember(agent, file, file.from == null ? file.truth !== Boolean(file.reversal) : Boolean(agent.place));
      const order = file.decision;
      if (order?.disposition === 'send' && order.forecast !== undefined) {
        order.gradeAdjustment = forecastScore(order.forecast, file.supports === file.truth);
      }
      adjustTrust(state, findingAdjustment(file),file.id);
    }
    if (state.day % 5 === 0) {
      state.attention = Math.max(0, state.attention - 1);
    }
    const op = state.service.active;
    if (op && !op.pending && state.day - op.since >= 15) settleStep(state, null);
    if (!state.service.active && state.day >= state.service.nextDay) beginPlan(state.service, state.day, () => draw(state), id => {
      const d = dossiersById.get(id);
      return canRecur(d, state.network[d.agentId].facts);
    });
    for (const due of (state.pendingReports ?? []).filter(entry => entry.day <= state.day)) {
      const person = state.network[due.agentId];
      if (!person.loss && !person.suspended && freshChoices(state, due.agentId).length) openReport(state, due.agentId, 'meeting');
    }
    if (state.pendingReports) state.pendingReports = state.pendingReports.filter(entry => entry.day > state.day);
    routineReport(state);
    markRequest(state);
  }

  function advanceDay(previous) {
    const state = structuredClone(previous);
    passDay(state);
    return state;
  }

  function meetAgent(previous, agentId, reportId = null) {
    if (!agentIds.includes(agentId) || !canVisit(previous, agentId)) return previous;
    if (pack.investigation && reportId!==null) return pack.investigation.request(previous,AGENTS,reportId,agentId);
    const target = reportId === null ? null : previous.files.find(f => f.id === reportId);
    // A further statement takes a day; there is no point asking once it would arrive too late to file on.
    if (reportId !== null && (!target || target.decision || target.answer || !answerInTime(previous, target) ||
        dossiersById.get(target.dossierId).agentId !== agentId)) return previous;
    if (!target && !freshChoices(previous, agentId).length) return previous;
    const state = structuredClone(previous);
    const agent = state.network[agentId];
    agent.lastMeeting = state.day;
    state.interviewDay = state.day;
    if (target) {
      const file = state.files.find(f => f.id === target.id);
      const remark = contactRemark(state, agentId);
      const direct = file.kind === 'Firsthand';
      let response = 'confirmed';
      const mistaken = file.supports !== file.truth;
      // A source can retrace a bad reading or admit the limit of their
      // access. A planted account is harder to shake than an honest mistake.
      const correction = mistaken ? (file.lie ? .18 : direct ? .64 : .58) : .13;
      const qualify = mistaken ? (file.lie ? .28 : .55) : (direct ? .15 : .23);
      const forthcoming = state.doubleAgent === agentId ? .78 : 1;
      if (draw(state) < correction * forthcoming) response = 'corrected';
      else if (draw(state) < qualify) response = 'qualified';
      // The further statement comes back the next day.
      file.answer = { day: state.day + 1, response, remark };
    } else {
      // A fresh tasking is written up and reaches the station the next day.
      (state.pendingReports ??= []).push({ agentId, day: state.day + 1 });
    }
    return state;
  }

  function answerInTime(state, file) {
    return file.eventDay == null || file.eventDay > state.day + 1;
  }

  // The station registry cross-checks one claim a day; the result is on file the next morning.
  function commissionCheck(previous, reportId) {
    if (pack.investigation) return pack.investigation.request(previous,AGENTS,reportId);
    const index = previous.files.findIndex(file => file.id === reportId);
    const file = previous.files[index];
    if (!file || file.decision || file.check || previous.checkDay === previous.day ||
        !answerInTime(previous, file)) return previous;
    const state = structuredClone(previous);
    const copy = state.files[index];
    const accuracy = CHECK_ACCURACY;
    copy.check = { ordered: state.day, day: state.day + 1, accuracy, supports: draw(state) < accuracy ? copy.truth : !copy.truth };
    state.checkDay = state.day;
    return state;
  }

  // The station has one surveillance team, posted at one location. Ordered
  // elsewhere, it is in place the next morning. Every open claim at its location
  // draws one piece of its material: a print, an aerial frame or a line intercept.
  const TEAM_MEDIA = ['photograph', 'aerial', 'intercept'];

  function teamOf(state) {
    return state.team ?? { sectorId: SECTORS[Math.abs(state.seed) % SECTORS.length].id, since: 0 };
  }

  function moveTeam(previous, sectorId) {
    if (!SECTORS.some(s => s.id === sectorId)) return previous;
    const team = teamOf(previous);
    // The first order stands until teamDay moves the team the following morning.
    if (team.next || sectorId === team.sectorId) return previous;
    const state = structuredClone(previous);
    state.team = { ...team, next: { sectorId, ordered: state.day } };
    return state;
  }

  // Runs at the start of a day: yesterday's watch is filed, then any move takes effect.
  function teamDay(state) {
    const team = state.team = { ...teamOf(state) };
    const watched = state.day - 1;
    if (team.since <= watched) {
      for (const file of state.files) {
        const dossier = dossiersById.get(file.dossierId);
        if (file.watch || file.decision || dossier.sectorId !== team.sectorId || file.eventDay == null ||
            file.opened > watched || file.eventDay <= watched) continue;
        const supports = draw(state) < TEAM_ACCURACY ? file.truth : !file.truth;
        const medium = TEAM_MEDIA[Math.floor(draw(state) * TEAM_MEDIA.length)];
        file.watch = { day: watched, arrives: state.day, accuracy: TEAM_ACCURACY, supports, medium };
      }
    }
    if (team.next) {
      team.sectorId = team.next.sectorId;
      team.since = state.day;
      delete team.next;
    }
  }

  function gradeAgent(previous, id, subject, grade) {
    const grades = previous.network[id]?.grades;
    // Existing headless callers can still assign the same letter to both subjects.
    if (grades && grade === undefined && Object.hasOwn(forecasts, subject)) {
      if (Object.values(grades).every(letter => letter === subject)) return previous;
      const state = structuredClone(previous);
      state.network[id].grades = subjectGrades(id, subject);
      return state;
    }
    if (!grades || !Object.hasOwn(grades, subject) || !Object.hasOwn(forecasts, grade) ||
        grades[subject] === grade) return previous;
    const state = structuredClone(previous);
    state.network[id].grades[subject] = grade;
    return state;
  }

  function noteSuspect(previous, agentId) {
    if ((agentId !== null && !agentIds.includes(agentId)) || agentId === previous.suspect) return previous;
    return { ...previous, suspect: agentId };
  }

  function handleSuspect(previous, id, action) {
    if (!agentIds.includes(id) || previous.suspect !== id || previous.network[id].loss ||
        !['suspend', 'resume', 'refer'].includes(action)) return previous;
    if (action !== 'refer' && previous.network[id].suspended === (action === 'suspend')) return previous;
    const state = structuredClone(previous);
    const agent = state.network[id];
    if (action === 'refer') {
      const correct = id === state.doubleAgent;
      agent.loss = losses[id][correct ? 2 : 3];
      agent.referral = correct ? 'confirmed' : 'cleared';
      adjustTrust(state, correct ? 4 : -3,id.toUpperCase()+' referral');
      if (correct) {
        if (state.service.active) closePlan(state, 'disrupted');
        if (state.handler.successor) {
          agent.loss += pack.successorFinding(id);
        }
        seekSource(state);
      }
    } else {
      agent.suspended = action === 'suspend';
      if (agent.suspended && id === state.doubleAgent) state.handler.waitUntil = state.day + 12;
    }
    return state;
  }

  // The letter forecasts the source's account, even when the cable disputes it.
  // Compare its squared prediction error to a standing, ungraded forecast.
  const forecasts = { A: .94, B: .82, C: .68, D: .50, E: .30, F: null };
  function forecastScore(forecast, borneOut) {
    if (forecast === null) return 0;
    const result = Number(borneOut);
    return 12 * ((.70 - result) ** 2 - (forecast - result) ** 2);
  }

  function gradeCredit(grade, borneOut) {
    return forecastScore(forecasts[grade], borneOut);
  }

  function settledRecords(state) {
    const grades = Object.fromEntries(Object.keys(forecasts).map(g => [g, { total: 0, correct: 0, cablesCorrect: 0 }]));
    const records = Object.fromEntries(agentIds.map(id => [id, { correct: 0, total: 0, subjects: {} }]));
    for (const file of state.files) {
      const day = findingDay(file);
      if (day == null || day > state.day) continue;
      const dossier = dossiersById.get(file.dossierId);
      const correct = Number(file.truth === file.supports);
      const accounts = [{ agentId: dossier.agentId, subject: access(dossier).subject, kind: file.kind, supports: file.supports }];
      if (file.peer) accounts.push(file.peer);
      for (const account of accounts) {
        const record = records[account.agentId];
        const kinds = record.subjects[account.subject] ??= {};
        const bucket = kinds[account.kind ?? 'Unclassified'] ??= { correct: 0, total: 0 };
        const right = Number(account.supports === file.truth);
        bucket.total++;
        bucket.correct += right;
        record.total++;
        record.correct += right;
      }
      const order = file.decision;
      if (order?.disposition === 'send' && order.forecast !== undefined) {
        const entry = grades[order.sourceGrade];
        entry.total++;
        entry.correct += correct;
        entry.cablesCorrect += Number((order.belief === 'credit') === file.truth);
      }
    }
    return { agents: records, grades };
  }


  function gradeReview(state, file, records) {
    const dossier = dossiersById.get(file.dossierId);
    const { subject } = access(dossier);
    const grade = state.network[dossier.agentId].grades[subject];
    const forecast = forecasts[grade];
    if (forecast === null) return { grade, forecast, weight: 0, delay: 0 };
    const { total, correct } = records.grades[grade];
    const skill = (correct * gradeCredit(grade, true) + (total - correct) * gradeCredit(grade, false)) / (total + 6);
    const weight = (1 + state.trust / 15) * Math.max(.25, Math.min(2, 1 + skill));
    // A cable counts the moment it is filed: HQ acts on anything filed before the event day.
    return { grade, forecast, weight, delay: 0 };
  }

  function markRequest(state) {
    if (state.files.some(f => f.requested && f.eventDay > state.day)) return;
    const records = settledRecords(state);
    const upcoming = state.files.filter(f => !f.decision && f.eventDay > state.day + gradeReview(state, f, records).delay);
    upcoming.sort((a, b) => a.eventDay - b.eventDay);
    if (upcoming.length) upcoming[0].requested = true;
  }

  function headquartersRequirement(state) {
    const file = state.files.find(f => f.requested && f.eventDay > state.day);
    if (!file) return null;
    const dossier = dossiersById.get(file.dossierId);
    return { id: file.id, title: (file.from == null ? dossier : eventCopy(file, dossier)).title, day: file.eventDay, topic: dossier.topic };
  }

  function assessReport(previous, reportId, belief, disposition, enteredAt) {
    const cable = disposition === 'send' && ['credit', 'doubt'].includes(belief);
    if (!cable && disposition !== 'hold') return previous;
    if (pack.investigation) return pack.investigation.file(previous, reportId, belief, disposition, enteredAt, AGENTS);
    const index = previous.files.findIndex(file => file.id === reportId);
    if (index < 0 || previous.files[index].decision) return previous;
    const state = structuredClone(previous);
    const file = state.files[index];
    const priority = headquartersRequirement(state)?.id === file.id;
    const timely = disposition === 'send' && (file.eventDay == null || state.day < file.eventDay);
    const { grade: sourceGrade, delay, weight, forecast } = gradeReview(state, file, settledRecords(state));
    const acted = timely && (file.eventDay == null || state.day + delay < file.eventDay);
    file.decision = { belief: disposition === 'hold' ? null : belief, disposition, day: state.day, sourceGrade, gradeWeight: weight, forecast, delay, priority, timely, acted };
    if (Number.isFinite(enteredAt)) file.decision.enteredAt = enteredAt;
    return state;
  }

  function canUndoFiling(decision, day, now) {
    return decision?.day === day && Number.isFinite(decision.enteredAt) &&
      decision.disposition !== 'archive' && now >= decision.enteredAt && now < decision.enteredAt + FILING_UNDO_MS;
  }

  function undoFiling(previous, reportId, enteredAt, now) {
    if (pack.investigation) return pack.investigation.undo(previous,reportId,enteredAt,now,canUndoFiling);
    const index = previous.files.findIndex(file => file.id === reportId);
    const decision = previous.files[index]?.decision;
    if (!canUndoFiling(decision, previous.day, now) || decision.enteredAt !== enteredAt) return previous;
    const state = structuredClone(previous);
    state.files[index].decision = null;
    return state;
  }

  function availableEvidence(file, dossier, day) {
    const readings = [];
    const firstDay = file.opened + file.documentDelay;
    const docFamily = `${file.id}/document`;
    if (!file.onRequest && day >= firstDay) {
      const side = file.documentSupports ? 'for' : 'against';
      const text = dossier.independent[side];
      const original = dossiersById.get(file.dossierId);
      // Revised and event records can reuse the dossier ID with a different enclosure.
      const photograph = dossier.origin === original.origin && text === original.independent[side]
        ? original.photographs?.[side] : undefined;
      readings.push({ family: docFamily, source: dossier.origin, echo: false, day: firstDay,
        accuracy: DOCUMENT_ACCURACY, supports: file.documentSupports,
        text, ...(photograph ? {photograph} : {}) });
    }
    if (!file.onRequest && day >= firstDay + 1) {
      readings.push({ family: docFamily, source: 'Sector digest', echo: true, day: firstDay + 1,
        accuracy: DOCUMENT_ACCURACY, supports: file.documentSupports, text: dossier.echo });
    }
    if (day >= file.opened + 2) {
      readings.push({ family: `${file.id}/liaison`, source: 'Liaison Mission', echo: false, day: file.opened + 2,
        accuracy: LIAISON_ACCURACY, supports: file.liaisonSupports,
        text: dossier.independent[file.liaisonSupports ? 'for' : 'against'] });
    }
    if (file.check && day >= file.check.day && file.onRequest) {
      // The registry inquiry brings in the record that used to arrive unasked.
      const side = file.check.supports ? 'for' : 'against';
      const original = dossiersById.get(file.dossierId);
      const photograph = dossier.origin === original.origin && dossier.independent[side] === original.independent[side]
        ? original.photographs?.[side] : undefined;
      readings.push({ family: docFamily, source: dossier.origin, echo: false, day: file.check.day, instrument: 'registry',
        accuracy: file.check.accuracy, supports: file.check.supports, text: dossier.independent[side], ...(photograph ? {photograph} : {}) });
    } else if (file.check && day >= file.check.day) {
      readings.push({ family: `${file.id}/check`, source: 'Station registry check', echo: false, day: file.check.day,
        accuracy: file.check.accuracy ?? CHECK_ACCURACY, supports: file.check.supports,
        text: file.check.supports ? 'The registry clerk’s cross-check of the sector files bears out the claim.'
          : 'The registry clerk’s cross-check of the sector files tells against the claim.' });
    }
    const arrives = file.watch && (file.watch.arrives ?? file.watch.day + 1);
    if (file.watch && day >= arrives) {
      const [seenFor, seenAgainst] = watchPair(dossier, file, postingsByAgent.get(dossier.agentId));
      readings.push({ family: `${file.id}/watch`, source: 'Surveillance team · ' + SECTORS.find(s => s.id === dossier.sectorId).name,
        echo: false, day: arrives, observed: file.watch.day, instrument: 'watch', medium: file.watch.medium ?? 'photograph',
        accuracy: file.watch.accuracy, supports: file.watch.supports, text: file.watch.supports ? seenFor : seenAgainst,
        material: watchMaterial(dossier, file, postingsByAgent.get(dossier.agentId), file.watch.medium ?? 'photograph', file.watch.supports) });
    }
    return readings;
  }

  const calendarDate = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', timeZone: 'UTC' });

  function reportView(state, file, records) {
    const base = dossiersById.get(file.dossierId);
    let dossier = file.from == null ? dossierCopy(base, file.reversal) : eventCopy(file, base);
    const edition = (file.edition ?? 0) % 3;
    const key = base.id + (file.reversal ? 'Back' : '');
    const later = edition && { ...laterReadings[key], ...(edition === 2 && thirdReading[key]) };
    if (edition && claims[key] && file.from == null) {
      dossier = { ...dossier, claim: claims[key][edition - 1],
        echo: edition === 1 ? 'Digest extract · ' + dossier.origin : 'Registry copy · ' + dossier.origin };
      dossier.independent = { for: later.for ?? dossier.independent.for, against: later.against ?? dossier.independent.against };
      if (later?.confirmed) dossier.confirmed = later.confirmed;
      if (later?.contradicted) dossier.contradicted = later.contradicted;
      if (later?.relayed) dossier.relayed = later.relayed;
      if (later?.firsthand) dossier.testimony = { for: later.firsthand[0], against: later.firsthand[1] };
    }
    const { agentId, sectorId, topic, title, claim } = dossier;
    const { id, opened, supports, decision, prior, channel } = file;
    const evidence = availableEvidence(file, dossier, decision?.day ?? state.day);
    const matureDay = findingDay(file);
    const settled = matureDay != null && state.day >= matureDay;
    const cost = file.from != null ? petitions[agentId] : cases[base.id];
    let finding = file.truth ? dossier.confirmed : dossier.contradicted;
    if (settled && file.harm && !file.harmFromTransfer) {
      const modern = file.from == null && petitionCopy[base.id];
      if (modern) {
        const credited = file.reversal && ['paychest', 'borderboard'].includes(base.id) ? !file.truth : file.truth;
        finding = modern[credited ? 1 : 2];
      } else finding = dossier.harmed;
    }
    if (settled) {
      const returns = [file.cityFinding, ...(file.cityReturns ?? [])].filter(Boolean);
      for (const entry of returns) {
        if (entry.day > matureDay) {
          const date = calendarDate.format(pack.epoch + entry.day * 86400000);
          finding += ' On ' + date + ', ' + entry.text.replace(/^[A-Z]/, letter => letter.toLowerCase());
        } else finding += ' ' + entry.text;
      }
    }
    const delay = decision ? decision.delay ?? 0 : gradeReview(state, file, records).delay;
    // The surveillance prints show the base claim's event; a reversed file asks the opposite, and an event file has none.
    return { id, opened, agentId, sectorId, topic, title, claim, prior, channel, supports,
      print: file.from == null ? { id: base.id, flip: Boolean(file.reversal) } : null,
      localPrior: file.localPrior ?? prior, eventDay: file.eventDay ?? null, previous: file.previous ?? null,
      petition: Boolean(file.petition), renewed: Boolean(file.renewed),
      petitionText: file.petition ? (file.renewed ? (file.from != null ? cost[2] : later?.renewed ?? petitionCopy[base.id][0]) : later?.petition ?? cost[0]) : null,
      unaided: file.petition ? file.unaided ?? false : null, references: file.references ?? [],
      reviewDays: delay,
      warning: Boolean(file.warning),
      stale: file.eventDay != null && state.day >= file.eventDay,
      subject: access(base).subject, kind: file.kind ?? 'Unclassified', remark: file.remark ?? null,
      peer: file.peer ? { agentId: file.peer.agentId, subject: file.peer.subject, kind: file.peer.kind,
        supports: file.peer.supports, testimony: later?.peer && file.peer.kind === 'Firsthand' ? later.peer[Number(!file.peer.supports)] : file.peer.testimony, family: id + '/' + file.peer.agentId } : null,
      family: id + '/agent',
      answerDue: file.answer && file.answer.day > state.day ? file.answer.day : null,
      watchLines: watchPair(dossier, file, postingsByAgent.get(dossier.agentId)),
      checkDue: file.check && file.check.day > state.day ? file.check.day : null,
      canCheck: !decision && !file.check && state.checkDay !== state.day && answerInTime(state, file),
      askInTime: !decision && !file.answer && answerInTime(state, file),
      answer: file.answer && file.answer.day <= state.day ? { family: id + '/agent', day: file.answer.day, response: file.answer.response,
        supports: file.answer.response === 'corrected' ? !supports : supports,
        text: answerText(dossier, file.answer.response, file.kind, supports), remark: file.answer.remark ?? null } : null,
      testimony: sourceAccount(dossier, supports, file.kind),
      sourceGrade: decision?.sourceGrade ?? state.network[agentId].grades[access(base).subject],
      ...weighDocuments(prior, evidence), evidence,
      laterEvidence: decision ? availableEvidence(file, dossier, state.day).filter(e => e.day > decision.day) : [], decision: decision ? { ...decision } : null, matureDay,
      outcome: settled ? { truth: file.truth, day: matureDay, harm: Boolean(file.harm), detail: finding } : null };
  }

  // Only this projection goes to the interface. Settled facts can enter a file,
  // but no station action releases the answer to the penetration question.
  function stationView(state) {
    const records = settledRecords(state);
    const reports = pack.investigation?.reports(state,AGENTS) ?? state.files.map(file => reportView(state, file, records));
    const hq = { sent: 0, correct: 0, incorrect: 0, pending: 0, held: 0,
      responsive: 0, withheldPriority: 0, trust: state.trust, lastTrustEntry:state.lastTrustEntry ?? null, grades: records.grades, requirement: headquartersRequirement(state) };
    for (const report of reports) {
      const { decision, outcome } = report;
      if (!decision || decision.disposition === 'archive') continue;
      if (decision.disposition === 'hold') {
        hq.held++;
        if (decision.priority && outcome?.truth) hq.withheldPriority++;
      }
      else {
        hq.sent++;
        if (!outcome) hq.pending++;
        else if (outcome.upheld ?? ((decision.belief === 'credit') === outcome.truth)) {
          hq.correct++;
          if (decision.priority && (decision.acted ?? true)) hq.responsive++;
        }
        else hq.incorrect++;
      }
    }
    const agents = AGENTS.map(agent => {
      const person = state.network[agent.id];
      return { ...agent, primarySubject: primarySubject(agent.id), grades: { ...person.grades }, record: records.agents[agent.id],
        loss: person.loss, referral: person.referral ?? null, suspended: person.suspended, canMeet: canVisit(state, agent.id) && freshChoices(state, agent.id).length > 0,
        canQuestion: canVisit(state, agent.id),
        status: person.loss ? 'lost' : person.suspended ? 'suspended' : person.restDay === state.day ? 'resting' : 'active', metToday: person.lastMeeting === state.day,
        metYesterday: person.lastMeeting === state.day - 1, suspicion: state.suspect === agent.id,
        reportDue: (state.pendingReports ?? []).some(entry => entry.agentId === agent.id && entry.day > state.day) };
    });
    const desk = { interview: state.interviewDay === state.day, registry: state.checkDay === state.day };
    const team = teamOf(state);
    // What has been booked today for tomorrow morning.
    const interviewed = agentIds.find(id => state.network[id].lastMeeting === state.day && desk.interview);
    const asked = interviewed && state.files.find(f => f.answer?.day === state.day + 1 && dossiersById.get(f.dossierId).agentId === interviewed);
    const bookings = {
      interview: interviewed ? { agentId: interviewed, reportId: asked?.id ?? null } : null,
      registry: state.files.find(f => f.check?.ordered === state.day)?.id ?? null,
      team: team.next?.sectorId ?? null,
    };
    const station = { day: state.day, reports, agents, hq, suspect: state.suspect, checkBusy: desk.registry, desk, team: { sectorId: team.sectorId, since: team.since, next: team.next?.sectorId ?? null }, bookings };
    if (pack.investigation) {
      const { editions, filings, findings, day, start, clips, interview } = state.investigation;
      bookings.registry = reports.find(r=>r.checkDue)?.id ?? null;
      if (bookings.interview) bookings.interview.reportId = reports.find(r=>r.answerDue ||
        (interview===day && r.investigation.subjectId===interviewed))?.id ?? null;
      station.investigation = structuredClone({start,day,editions,filings,findings,clips,
        officerNote:state.investigation.officerNote ?? 'open',debrief:pack.investigation.debrief(state.investigation),
        papers:pack.investigation.availablePapers(state.investigation).map(({facts,issue,...p}) => issue ? {...p,issue:{index:issue.index,subhead:issue.subhead,local:issue.local,notice:issue.notice,more:issue.more,decks:issue.decks}} : p)});
    }
    return station;
  }

  function validFile(file) {
    if (!file || !dossiersById.has(file.dossierId) || typeof file.id !== 'string' ||
        !Number.isInteger(file.opened) || ![0, 1].includes(file.documentDelay) ||
        !(file.prior > 0 && file.prior < 100) ||
        ![file.truth, file.supports, file.documentSupports, file.liaisonSupports].every(value => typeof value === 'boolean')) return false;
    if (file.peer && (!agentIds.includes(file.peer.agentId) ||
        !Object.hasOwn(subjectGrades(file.peer.agentId), file.peer.subject) ||
        !['Firsthand', 'Relayed'].includes(file.peer.kind) || typeof file.peer.supports !== 'boolean' ||
        typeof file.peer.testimony !== 'string')) return false;
    const order = file.decision;
    if (order === null) return true;
    if (!order || !/^[A-F]$/.test(order.sourceGrade) || !Number.isInteger(order.day)) return false;
    const verdict = ['credit', 'doubt'].includes(order.belief);
    if (order.disposition === 'send') return verdict;
    if (order.disposition === 'hold') return order.belief === null || verdict; // Older holds carried a verdict.
    return order.disposition === 'archive' && order.belief === null;
  }

  function restoreGame(json, now = Date.now()) {
    if (json == null || json === '') return newGame(now);
    let state;
    try {
      state = JSON.parse(json);
    } catch {
      throw new TypeError('The station file could not be read.');
    }
    // Early previews stored the two grades under generic desk names.
    if (pack.legacySubjects) {
      for (const id of agentIds) {
        const grades = state?.network?.[id]?.grades;
        if (grades && pack.legacySubjects.every(key => Object.hasOwn(grades, key))) {
          state.network[id].grades = Object.fromEntries(Object.keys(subjectGrades(id))
            .map((subject, i) => [subject, grades[pack.legacySubjects[i]]]));
        }
      }
    }
    if (![OLD_VERSION, SAVE_VERSION].includes(state?.version) || !Number.isFinite(state.savedAt) || !Number.isInteger(state.day) || state.day < 1 ||
        !Number.isInteger(state.seed) || !Number.isInteger(state.nextNumber) || (!agentIds.includes(state.doubleAgent) && !(pack.investigation && state.doubleAgent === null)) ||
        !Array.isArray(state.rotation) || state.rotation.length !== agentIds.length ||
        !Number.isInteger(state.rotationIndex) || state.rotationIndex < 0 || state.rotationIndex >= agentIds.length ||
        !agentIds.every(id => state.rotation.includes(id) && (state.network?.[id]?.grades ?
          Object.keys(subjectGrades(id)).every(subject => /^[A-F]$/.test(state.network[id].grades[subject])) :
          /^[A-F]$/.test(state.network?.[id]?.grade))) ||
        !Array.isArray(state.files) || !state.files.every(validFile)) {
      throw new TypeError('The station file is incomplete or belongs to another edition.');
    }
    // The old three-plan ledger credited false steps. Retire its unfinished
    // attempt without carrying that progress into an event-based operation.
    if (state.service && state.service.started === undefined) {
      const service = state.service;
      service.abandoned = Number(Boolean(service.active));
      service.started = service.completed + service.disrupted + service.abandoned;
      if (service.active) service.nextDay = state.day + 7;
      service.active = null;
    }
    if (state.service && !validService(state.service, state.files)) throw new TypeError('The city returns are incomplete.');
    if (state.drawn && !(Array.isArray(state.drawn) && state.drawn.every(id => dossiersById.has(id)))) throw new TypeError('The posting’s dossiers are incomplete.');
    if (state.dealt && !agentIds.every(id => Number.isInteger(state.dealt[id]) && state.dealt[id] > 0)) throw new TypeError('The posting’s dossiers are incomplete.');
    if (state.hand && !agentIds.every(id => Array.isArray(state.hand[id]) && (state.hand[id].length || !sectorFiles[id].length) &&
        state.hand[id].every(fileId => dossiersById.get(fileId)?.agentId === id))) throw new TypeError('The posting’s dossiers are incomplete.');
    if (state.team && (!SECTORS.some(s => s.id === state.team.sectorId) || !Number.isInteger(state.team.since) ||
        (state.team.next && !SECTORS.some(s => s.id === state.team.next.sectorId)))) throw new TypeError('The surveillance posting is incomplete.');
    if (state.version === OLD_VERSION) {
      state.version = SAVE_VERSION;
      state.trust = state.attention = 0;
      state.handler = { credit: 0, waitUntil: 0 };
      for (const person of Object.values(state.network)) Object.assign(person, newPosting(), { facts: null });
      delete state.divertedTopic;
    }
    // Recover the latest published arrangement in each sector of a pre-library save.
    for (const id of agentIds) {
      const agent = state.network[id];
      if (!agent.grades) {
        agent.grades = subjectGrades(id, agent.grade);
        delete agent.grade;
      }
      if (agent.facts) continue;
      agent.facts = {};
      if (agent.loss?.startsWith('Headquarters withdrew')) {
        agent.referral = id === state.doubleAgent ? 'confirmed' : 'cleared';
        if (agent.referral === 'confirmed') state.handler.successorDay = state.day + 30;
      }
      const returns = state.files.filter(file => dossiersById.get(file.dossierId).agentId === id &&
        findingDay(file) != null && findingDay(file) <= state.day);
      returns.sort((a, b) => findingDay(a) - findingDay(b));
      for (const file of returns) {
        const truth = file.from == null ? file.truth : Boolean(file.truth ? 1 - file.from : file.from);
        remember(agent, file, truth);
        agent.lastReturn = file.id;
      }
    }
    if (!Number.isFinite(state.trust) || !Number.isFinite(state.attention) ||
        !Number.isInteger(state.handler?.credit) || !Number.isInteger(state.handler.waitUntil) ||
        !agentIds.every(id => [0, 1].includes(state.network[id].place) && Number.isInteger(state.network[id].nextDay)) ||
        !state.files.every(f => f.eventDay == null || (Number.isInteger(f.eventDay) && f.eventDay > f.opened && ([0, 1].includes(f.from) || (typeof f.unaided === 'boolean' && Array.isArray(f.references)))))) {
      throw new TypeError('The station file is incomplete.');
    }
    if (state.handler.successorDay != null) {
      delete state.handler.successorDay;
      seekSource(state);
    }
    for (const file of state.files.filter(f => f.edition === undefined)) {
      reviseFiledReturn(file);
      const witness = witnesses[file.dossierId];
      if (file.peer && witness?.[0] === file.peer.agentId) {
        file.peer.testimony = witness[(file.peer.kind === 'Relayed' ? 4 : 2) + Number(!file.peer.supports)];
      }
      file.edition = 0;
    }
    for (const id of agentIds) {
      const person = state.network[id];
      if (person.loss?.startsWith('The agent failed to return')) person.loss = losses[id][0];
      if (person.loss?.startsWith('Headquarters withdrew')) {
        const suffix = person.loss.match(/ The inquiry found .+$/u)?.[0] ?? '';
        person.loss = losses[id][person.referral === 'confirmed' ? 2 : 3] + suffix;
      }
    }
    if (pack.investigation) {
      if (state.investigation === undefined) {
        // Old empty previews drew a placeholder source before a case existed.
        state.doubleAgent = null;
        pack.investigation.open(state, () => draw(state));
      } else if (!pack.investigation.valid(state)) throw new TypeError('Incomplete investigation.');
      // Backfill older cases without advancing the saved simulation clock or seed.
      const migration = {seed:state.seed};
      pack.investigation.restore(state.investigation, () => draw(migration));
    }
    state.service ??= cityService(state.day);
    if (!state.lastTrustEntry) recoverTrustEntry(state);
    for (const file of state.files) {
      if (file.decision?.disposition === 'hold') file.decision.belief = null;
    }
    return state;
  }

  return {
    sharedRisk, newGame, advanceDay, meetAgent, commissionCheck,
    teamOf, moveTeam, gradeAgent, noteSuspect, handleSuspect,
    gradeCredit, assessReport, canUndoFiling, undoFiling, stationView,
    restoreGame,
  };
}

// Existing scripts and fixtures use the original station.
export const {
  sharedRisk, newGame, advanceDay, meetAgent, commissionCheck,
  teamOf, moveTeam, gradeAgent, noteSuspect, handleSuspect,
  gradeCredit, assessReport, canUndoFiling, undoFiling, stationView,
  restoreGame
} = simulationFor(veyr);
