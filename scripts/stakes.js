// Replay two live hours with the opening deployment. Decisions use only
// information present in the case file. Inspect truth only to score results.
import { advanceShift, bookContact, newGame, respond } from '../src/sim.js';
import { investigate, noticeKey, provenanceOptions } from '../src/provenance.js';

function workShift(state, audit) {
  for (const id of ['porter', 'dispatcher']) state = bookContact(state, id);
  for (const file of state.assessments) {
    if (audit) {
      const available = provenanceOptions(state, file);
      const action = ['challenge', 'contact', 'team'].find(key => available[key]);
      if (action) state = investigate(state, file.id, action);
    }
    if (file.deadline === state.shift + 1 && file.confidence >= 48) {
      state = respond(state, file.id, file.confidence >= 79 ? 'broad' : 'narrow');
    }
  }
  return state;
}

const sessions = Number(process.argv[2] ?? 16);
for (const policy of ['Unattended', 'Respond', 'Respond and audit']) {
  const result = { policy, sessions, referrals: 0, sessionsWithReferral: 0, thirdFiles: 0, exposures: 0 };
  const periods = { opening: { plants: 0, notices: 0 }, late: { plants: 0, notices: 0 } };
  const calibration = new Map();
  for (let seed = 1; seed <= sessions; seed++) {
    let state = newGame(seed);
    state.seed = Math.imul(seed, 2654435761) >>> 0;
    let referred = false;
    for (let shift = 0; shift < 400; shift++) {
      if (policy !== 'Unattended') state = workShift(state, policy === 'Respond and audit');
      state = advanceShift(state);
      for (const file of state.assessments.filter(f => f.opened === state.shift && f.type === 'grid')) {
        const origin = state.origins[noticeKey(file)];
        const position = file.review ? origin.hops.findIndex(h => h.id === file.notice.id) + 2 : 1;
        if (position === 1) {
          result.referrals++;
          referred = true;
        }
        if (position === 3) result.thirdFiles++;
        if (origin.planted) continue;
        const key = (file.review ?? file.type) + ' / case ' + position;
        const row = calibration.get(key) ?? { files: 0, predicted: 0, confirmed: 0 };
        row.files++;
        row.predicted += file.confidence / 100;
        row.confirmed += Number(file.truth);
        calibration.set(key, row);
      }
      for (const r of (state.routeArchive ?? []).filter(r => r.shift === state.shift)) {
        result.exposures += Number(r.exposed);
        const period = state.shift <= 100 ? periods.opening : state.shift > 200 ? periods.late : null;
        if (period) {
          period.plants += Number(r.planted);
          period.notices++;
        }
      }
    }
    result.sessionsWithReferral += Number(referred);
  }
  console.log(result, periods);
  if (calibration.size) console.table(Object.fromEntries(calibration));
}
