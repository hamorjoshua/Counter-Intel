// The desk sees only settled counts. Hidden flags are read after the decision to score the policy.
import { advanceShift, newGame } from '../src/sim.js';
import { cutSource, recruitSource, requestInterview, interviewSlots } from '../src/sources.js';

const counts = { campaigns: 0, cuts: 0, compromised: 0, honest: 0 };
let example;
const comparisons = { files: 0, defaultRight: 0, selectedRight: 0 };
for (let seed = 1; seed <= 24; seed++) {
  let state = newGame(seed);
  state.seed = Math.imul(seed, 2654435761) >>> 0;
  counts.campaigns++;
  let acted = false;
  for (let turn = 0; turn < 1200; turn++) {
    // Staff the earliest files first, using only the four starting teams.
    state.assignments = Object.fromEntries(Object.keys(state.assignments).map(d => [d, 0]));
    let free = state.teams;
    for (const f of [...state.assessments].sort((a, b) => a.deadline - b.deadline)) {
      const teams = Math.min(free, 2);
      state.assignments[f.districtId] = teams;
      free -= teams;
    }
    // Compare first interviews on identical actionable files. Rank by settled
    // history alone. Score the two reports only once both simulations have run.
    let requested = state;
    const changed = [];
    for (const file of state.assessments.filter(f => f.opened === state.shift && f.deadline > state.shift + 1)) {
      if (!state.assignments[file.districtId]) continue;
      const slots = interviewSlots(state, file, state.shift + 1);
      function recordScore({ person }) {
        const counts = Object.values(person.totals);
        const right = counts.reduce((sum, c) => sum + c.right, 0);
        const seen = counts.reduce((sum, c) => sum + c.seen, 0);
        return (right + 3) / (seen + 4);
      }
      const best = [...slots].sort((a, b) => recordScore(b) - recordScore(a))[0];
      if (!best || best === slots[0]) continue;
      requested = requestInterview(requested, file.id, best.person.id);
      changed.push(file.id);
    }
    const alternative = changed.length ? advanceShift(requested) : undefined;
    state = advanceShift(state);
    for (const id of changed) {
      function firstCorrect(run) {
        const file = run.assessments.find(f => f.id === id);
        const first = file.evidence.find(e => e.personId && e.shift === run.shift);
        return (first.ratio > 1) === file.truth;
      }
      comparisons.files++;
      comparisons.defaultRight += Number(firstCorrect(state));
      comparisons.selectedRight += Number(firstCorrect(alternative));
    }
    if (acted) continue;
    for (const p of Object.values(state.directory.people)) {
      const totals = Object.values(p.totals);
      const plants = totals.reduce((sum, c) => sum + c.plants, 0);
      const endorsed = totals.reduce((sum, c) => sum + c.endorsed, 0);
      if (plants < 5 || endorsed / plants < .8) continue;
      const next = cutSource(state, p.id);
      if (next === state) continue;
      state = recruitSource(next, p.district);
      acted = true;
      counts.cuts++;
      counts[p.compromised ? 'compromised' : 'honest']++;
      example ??= { seed, shift: state.shift, name: p.name, endorsed, plants, replacementReady: state.shift + 6 };
      break;
    }
  }
}
console.table(counts);
console.log('First decision', example);

console.table(comparisons);
