// The decision policies use the same visible register result. Only the history policy reads the archive.
import { advanceShift, assignTeams, availableTeams, newGame } from '../src/sim.js';
import { investigate, noticeKey } from '../src/provenance.js';

function suspectRoute(records, issued) {
  // Late verdicts about notices issued before the last exposure describe the old couriers.
  const exposure = records.find(r => r.exposed && r.shift <= issued);
  const recent = records.filter(r => r.shift <= issued && r.issued >= (exposure?.shift ?? 0)).slice(0, 16);
  function score(relay) {
    const route = recent.filter(r => r.relay === relay);
    const prior = exposure && relay !== exposure.relay ? 2 : 1;
    return (route.filter(r => r.planted).length + prior) / (route.length + 8);
  }
  return score(true) >= score(false);
}

const summary = {};
const calibration = new Map();
for (const policy of ['never', 'relay', 'archive']) {
  const totals = summary[policy] = { notices: 0, plants: 0, challenged: 0, exposed: 0, wrong: 0, trustBeforeCaps: 0 };
  for (let seed = 1; seed <= 128; seed++) {
    let s = newGame(0);
    s.seed = Math.imul(seed, 2654435761) >>> 0;
    for (let shift = 1; shift <= 200; shift++) {
      for (const f of s.assessments) {
        const o = s.origins?.[noticeKey(f)];
        if (!o) continue;
        if (policy === 'archive' && !o.planted && (f.opened === shift || o.check?.shift === shift)) {
          const key = (o.check ? 'checked / ' : 'opening / ') + (f.review ?? f.type);
          const row = calibration.get(key) ?? { n: 0, predicted: 0, actual: 0 };
          row.n++; row.predicted += f.confidence; row.actual += Number(f.truth);
          calibration.set(key, row);
        }
        if (f.review) continue;
        if (f.opened === shift) {
          totals.notices++; totals.plants += Number(o.planted);
          if (!s.assignments[o.from]) {
            if (!availableTeams(s)) {
              const donor = Object.keys(s.assignments).find(id => s.assignments[id]);
              s = assignTeams(s, donor, -1);
            }
            s = assignTeams(s, o.from, 1);
          }
          s = investigate(s, f.id, 'team');
        }
        if (o.check?.shift === shift && o.check.missing && policy !== 'never') {
          const favored = policy === 'relay' || suspectRoute(s.routeArchive ?? [], f.opened);
          if (o.relay === favored) s = investigate(s, f.id, 'challenge');
        }
      }
      s = advanceShift(s);
      for (const verdict of (s.routeArchive ?? []).filter(r => r.shift === s.shift && r.challenged)) {
        totals.challenged++;
        if (verdict.planted) totals.exposed++; else totals.wrong++;
        totals.trustBeforeCaps += verdict.planted ? 6 : -8;
      }
    }
  }
}
console.table(summary);
console.table(Object.fromEntries([...calibration].sort().map(([key, row]) => [key, {
  n: row.n, shown: +(row.predicted / row.n).toFixed(1), observed: +(100 * row.actual / row.n).toFixed(1),
}])));
