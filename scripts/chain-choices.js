// Matched live decisions. Other files run unattended on both sides of each comparison.
import { CONTACTS, CONTACT_CHECKS } from '../src/incidents.js';
import { CONTACT_SHIFTS, advanceShift, bookContact, hireReliefClerk, newGame, respond } from '../src/sim.js';

const results = new Map();
const responses = new Map();
function compare(decision, paid, waited) {
  const row = results.get(decision) ?? { better: 0, worse: 0, mixed: 0, tied: 0, cash: 0, trust: 0 };
  const cash = paid.budget - waited.budget;
  const trust = paid.trust - waited.trust;
  row.cash += cash;
  row.trust += trust;
  if (!cash && !trust) row.tied++;
  else if (cash >= 0 && trust >= 0) row.better++;
  else if (cash <= 0 && trust <= 0) row.worse++;
  else row.mixed++;
  results.set(decision, row);
}

function finish(state, deadline, eligible) {
  while (state.shift < deadline) {
    for (const file of state.assessments.filter(eligible)) {
      if (file.deadline !== state.shift + 1) continue;
      const choice = file.confidence >= 85 ? 'broad' : file.confidence >= 55 ? 'narrow' : 'dismiss';
      state = respond(state, file.id, choice);
    }
    state = advanceShift(state);
  }
  return state;
}

for (let seed = 1; seed <= 128; seed++) {
  let state = newGame(0);
  state.seed = Math.imul(seed, 2654435761) >>> 0;
  // Rotate the same four desks so every contact is sampled with and without local field coverage.
  const districts = Object.keys(state.assignments);
  const staffing = Object.values(state.assignments);
  state.assignments = Object.fromEntries(districts.map((id, i) => [id, staffing[(i + seed) % districts.length]]));
  for (let shift = 1; shift <= 200; shift++) {
    for (const file of state.assessments.filter(a => a.review && a.deadline === shift + 1 && state.budget >= 66)) {
      const band = file.confidence < 53 ? 'under 53%' : file.confidence < 71 ? '53–70%' : '71% and up';
      const wait = advanceShift(state);
      for (const choice of ['dismiss', 'narrow', 'broad']) {
        const next = advanceShift(respond(state, file.id, choice));
        const key = band + ' / ' + choice;
        const row = responses.get(key) ?? { files: 0, cash: 0, trust: 0 };
        row.files++;
        row.cash += next.budget - wait.budget;
        row.trust += next.trust - wait.trust;
        responses.set(key, row);
      }
    }
    if ((shift - 1) % CONTACT_SHIFTS === 0) {
      for (const [id, contact] of Object.entries(CONTACTS)) {
        const booked = bookContact(state, id);
        if (booked === state) continue;
        const eligible = a => CONTACT_CHECKS[a.review ?? a.type]?.id === id
          && (a.notice?.shift ?? a.opened) > shift && (a.notice?.shift ?? a.opened) <= shift + CONTACT_SHIFTS;
        const end = shift + CONTACT_SHIFTS + 6;
        compare(`${id}, ${state.assignments[contact.district]} field teams`, finish(booked, end, eligible), finish(state, end, eligible));
      }
    }
    for (const lead of state.leads) {
      const paid = hireReliefClerk(state, lead.notice.id);
      if (paid === state) continue;
      const eligible = a => a.review && a.notice.id === lead.notice.id;
      compare('relief clerk', finish(paid, lead.notice.deadline, eligible), finish(state, lead.notice.deadline, eligible));
    }
    state = advanceShift(state);
  }
}
console.table(Object.fromEntries(results));

console.table(Object.fromEntries([...responses].sort()));
