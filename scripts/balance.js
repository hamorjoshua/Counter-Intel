import { advanceShift, assignTeams, availableTeams, newGame, respond, responseOptions } from '../src/sim.js';

function staffOpenCases(state) {
  for (const [district, teams] of Object.entries(state.assignments)) {
    for (let i = 0; i < teams; i++) state = assignTeams(state, district, -1);
  }
  const cases = [...state.assessments].sort((a, b) => a.deadline - b.deadline);
  for (let i = 0; cases.length && availableTeams(state) > 0; i++) {
    state = assignTeams(state, cases[i % cases.length].districtId, 1);
  }
  return state;
}

function simulate(strategy) {
  let state = newGame(0);
  const cases = new Set();
  const incidents = new Set();
  let advisories = 0;
  const samples = [];
  for (;;) {
    for (const assessment of state.assessments) {
      cases.add(assessment.id);
      incidents.add(assessment.title);
    }
    if (state.shift === 1 || state.shift % 50 === 0) {
      samples.push({ strategy, shift: state.shift, budget: state.budget, trust: state.trust,
        cases: cases.size, incidents: incidents.size, advisories });
    }
    if (state.shift === 200) return samples;
    if (strategy === 'Dismiss') {
      for (const { id } of state.assessments) state = respond(state, id, 'dismiss');
    }
    if (strategy === 'Fixed desks' || strategy === 'Move desks') {
      for (const { id, confidence } of state.assessments) {
        if (confidence < 85) continue;
        const next = respond(state, id, 'broad');
        if (next !== state) advisories++;
        state = next;
      }
      if (strategy === 'Move desks' || state.shift === 1) state = staffOpenCases(state);
    }
    state = advanceShift(state);
  }
}



// Replay each ferry opening from the same unattended 200-shift timeline.
// Compare whole-network resources at the deadline, including the desk that lost a team.
function replayFerry(state, ferry, policy) {
  if (policy === 'Move one team') {
    const staffed = state.assessments.find((a) => a.districtId !== 'breakwater' && state.assignments[a.districtId]);
    const donor = staffed?.districtId ?? Object.keys(state.assignments).find((id) => id !== 'breakwater' && state.assignments[id]);
    state = assignTeams(assignTeams(state, donor, -1), 'breakwater', 1);
  } else if (policy === 'Reserve now') {
    state = respond(state, ferry.id, 'narrow');
  }
  while (state.shift < ferry.deadline) {
    const current = state.assessments.find(({ id }) => id === ferry.id);
    if (current?.confidence >= 74) state = respond(state, ferry.id, 'broad');
    state = advanceShift(state);
  }
  return { budget: state.budget, trust: state.trust };
}

function compareFerryOpenings(totals, seed) {
  let state = newGame(0);
  if (seed !== undefined) state.seed = seed;
  while (state.shift <= 200) {
    const ferry = state.assessments.find((a) => a.watch && a.opened === state.shift && a.deadline <= 200);
    if (ferry && (seed === undefined || state.shift > 1)) {
      const wait = replayFerry(state, ferry, 'Wait');
      for (const policy of ['Move one team', 'Reserve now']) {
        if (policy === 'Reserve now') {
          const reservation = responseOptions(state, ferry.id).find(({ id }) => id === 'narrow');
          if (reservation.disabled) continue;
        }
        const key = ferry.watch + policy;
        const row = totals.get(key) ?? { watch: ferry.watch, policy, cases: 0, cashVsWait: 0, trustVsWait: 0, better: 0, worse: 0 };
        const result = replayFerry(state, ferry, policy);
        const cash = result.budget - wait.budget;
        const trust = result.trust - wait.trust;
        row.cases++;
        row.cashVsWait += cash;
        row.trustVsWait += trust;
        if (cash >= 0 && trust >= 0 && (cash || trust)) row.better++;
        if (cash <= 0 && trust <= 0 && (cash || trust)) row.worse++;
        totals.set(key, row);
      }
    }
    state = advanceShift(state);
  }
}

const totals = new Map();
if (process.argv.includes('--sweep')) {
  for (let i = 1; i <= 16; i++) compareFerryOpenings(totals, Math.imul(i, 2654435761) >>> 0);
} else {
  console.table(['Ignore', 'Dismiss', 'Fixed desks', 'Move desks'].flatMap(simulate));
  compareFerryOpenings(totals);
}
console.table([...totals.values()]);
