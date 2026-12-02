// The desk sees only settled counts. Hidden flags are read after the decision to score the policy.
import { advanceShift, newGame } from '../src/sim.js';
import { cutSource, recruitSource } from '../src/sources.js';

const counts = { campaigns: 0, cuts: 0, compromised: 0, honest: 0 };
let example;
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
    state = advanceShift(state);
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
