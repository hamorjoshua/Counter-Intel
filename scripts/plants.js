// Inspect each newly generated notice once. The decision uses only the displayed estimate.
import { advanceShift, assignTeams, availableTeams, newGame } from '../src/sim.js';
import { caseEstimate, investigate, noticeKey } from '../src/provenance.js';

const rows = new Map();
function count(key, truth, probability) {
  const row = rows.get(key) ?? { n: 0, actual: 0, expected: 0 };
  row.n++;
  row.actual += Number(truth);
  row.expected += probability;
  rows.set(key, row);
}

for (let i = 1; i <= 128; i++) {
  let s = newGame(0);
  s.seed = Math.imul(i, 2654435761) >>> 0;
  for (let shift = 1; shift <= 200; shift++) {
    for (const file of s.assessments.filter(a => !a.review && a.opened === shift)) {
      const origin = s.origins?.[noticeKey(file)];
      if (!origin) continue;
      count('all notices', origin.planted, 100 * origin.risk);
      count(origin.relay ? 'relay' : 'direct', origin.planted, 100 * origin.risk);
      let fork = s;
      if (!fork.assignments[origin.from]) {
        if (!availableTeams(fork)) {
          const donor = Object.keys(fork.assignments).find(id => fork.assignments[id]);
          fork = assignTeams(fork, donor, -1);
        }
        fork = assignTeams(fork, origin.from, 1);
      }
      fork = advanceShift(investigate(fork, file.id, 'team'));
      const record = fork.origins[origin.id];
      const checkedFile = fork.assessments.find(a => a.id === file.id);
      const estimate = caseEstimate(checkedFile, record);
      const finding = record.check.missing ? 'missing entry' : 'matching entry';
      count(finding, record.planted, estimate.plant);
      if (record.check.missing && estimate.plant * 6 > (100 - estimate.plant) * 8) {
        count('challenge on favorable odds', record.planted, estimate.plant);
      }
      count('event after check / ' + file.type, file.truth, estimate.event);
      for (const review of fork.assessments.filter(a => a.review && noticeKey(a) === origin.id)) {
        count('event after check / ' + review.review, review.truth, review.confidence);
      }
    }
    s = advanceShift(s);
  }
}
console.table(Object.fromEntries([...rows].map(([k, r]) => [k, {
  n: r.n, true: r.actual, shown: +(r.expected / r.n).toFixed(1), observed: +(100 * r.actual / r.n).toFixed(1),
}])));
