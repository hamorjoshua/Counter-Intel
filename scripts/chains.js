// One hour at 1×. Exclude the two scripted tutorial cases and their lead from calibration.
import { newGame, advanceShift } from '../src/sim.js';
import { noticeKey } from '../src/provenance.js';
import { FORECASTS, REVIEWS } from '../src/incidents.js';

const samples = new Map();
function record(key, forecast, truth) {
  const row = samples.get(key) ?? { count: 0, predicted: 0, actual: 0 };
  row.count++;
  row.predicted += forecast;
  row.actual += Number(truth);
  samples.set(key, row);
}
const expiry = {};
const firstSeen = new Map();
for (let seed = 1; seed <= 128; seed++) {
  let state = newGame(seed);
  state.seed = Math.imul(seed, 2654435761) >>> 0;
  for (let shift = 0; shift < 200; shift++) {
    for (const a of state.assessments.filter(a => a.opened === state.shift)) {
      const key = a.review ?? a.type;
      if (seed === 1 && !firstSeen.has(key)) firstSeen.set(key, state.shift);
      if ((a.notice?.shift ?? a.opened) === 1) continue;
      if (state.origins?.[noticeKey(a)]?.planted) continue; // The displayed estimate assumes a genuine notice.
      const position = !a.review ? 1 : state.origins?.[noticeKey(a)]?.hops?.[1]?.id === a.notice.id ? 3 : 2;
      record(key + ' / case ' + position + ' opening', a.confidence, a.truth);
      if (a.deadline <= state.shift + 1) continue;
      // Replay one independent interview on the same file, without changing the campaign.
      const staffed = { ...state, assignments: { ...state.assignments, [a.districtId]: 1 } };
      const file = advanceShift(staffed).assessments.find(f => f.id === a.id);
      const supports = file.sourceRatios['field-0'] > 1;
      record(key + ' / case ' + position + (supports ? ' supporting' : ' contrary'), file.confidence, file.truth);
    }
    for (const lead of state.leads.filter(l => l.notice.shift === state.shift)) {
      const key = lead.notice.review;
      expiry[key] ??= { issued: 0, expired: 0, pending: 0 };
      expiry[key].issued++;
    }
    for (const e of state.report.events.filter(e => e.title.endsWith(' expired'))) {
      const key = Object.keys(REVIEWS).find(key => e.title === REVIEWS[key].title + ' expired');
      expiry[key].expired++;
    }
    if (shift < 199) state = advanceShift(state);
  }
  for (const lead of state.leads) expiry[lead.notice.review].pending++;
}
console.table(Object.fromEntries([...samples].sort().map(([key, r]) => [key, {
  n: r.count, shown: +(r.predicted / r.count).toFixed(1), observed: +(100 * r.actual / r.count).toFixed(1),
}])));
console.table(expiry);
console.log('First sampled hour:', firstSeen.size, 'of', Object.keys(REVIEWS).length + Object.keys(FORECASTS).length, 'files. First review shifts:',
  Object.fromEntries([...firstSeen].filter(([key]) => REVIEWS[key])));
