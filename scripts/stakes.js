// Replay two live hours with the opening deployment. Decisions use only
// information present in the case file. Inspect truth only to score results.
import { advanceShift, assignTeams, bookContact, newGame, respond } from '../src/sim.js';
import { isCityCase } from '../src/incidents.js';
import { investigate, noticeKey, provenanceOptions } from '../src/provenance.js';

function workShift(state, audit, moveTeams) {
  if (moveTeams) {
    const districts = [...new Set(state.assessments.filter(f => f.deadline > state.shift + 1).map(f => f.districtId))];
    for (const district of districts.filter(id => !state.assignments[id])) {
      const donor = Object.keys(state.assignments).find(id => state.assignments[id] > Number(districts.includes(id)));
      if (donor) state = assignTeams(assignTeams(state, donor, -1), district, 1);
    }
  }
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
const shifts = Number(process.argv[3] ?? 400);
for (const policy of ['Unattended', 'Respond', 'Respond and audit', 'Move teams and audit']) {
  const result = { policy, sessions, referrals: 0, sessionsWithReferral: 0, thirdFiles: 0, exposures: 0,
    sessionsWithSeveral: 0, sessionsWithApproach: 0, changedReports: 0, byType: {} };
  const periods = { opening: { plants: 0, notices: 0 }, late: { plants: 0, notices: 0 } };
  const calibration = new Map();
  for (let seed = 1; seed <= sessions; seed++) {
    let state = newGame(seed);
    state.seed = Math.imul(seed, 2654435761) >>> 0;
    const kinds = new Set();
    let approached = false;
    let lastMajor;
    for (let shift = 0; shift < shifts; shift++) {
      if (policy !== 'Unattended') state = workShift(state, policy.endsWith('audit'), policy.startsWith('Move'));
      const before = state;
      state = advanceShift(state);
      if (state.report.events.some(e => e.title === 'Couriers approach district witnesses')) approached = true;
      // Compare the interview on identical rolls with the temporary pressure lifted.
      const id = before.office?.pressuredSource;
      const files = id ? state.assessments.filter(f => f.interviews?.[id]?.at(-1)?.shift === state.shift
        && state.origins[noticeKey(f)]?.planted) : [];
      if (files.length) {
        const replay = advanceShift({ ...before, office: { ...before.office, pressuredSource: undefined } });
        for (const f of files) {
          const call = replay.assessments.find(other => other.id === f.id).interviews[id].at(-1);
          result.changedReports += Number(call.supports !== f.interviews[id].at(-1).supports);
        }
      }
      for (const file of state.assessments.filter(f => f.opened === state.shift && isCityCase(f.type))) {
        const origin = state.origins[noticeKey(file)];
        const position = file.review ? origin.hops.findIndex(h => h.id === file.notice.id) + 2 : 1;
        if (position === 1) {
          result.referrals++;
          if (lastMajor && (lastMajor.type === file.type || lastMajor.deadline >= file.opened)) {
            throw new Error('Consecutive identical or overlapping city referrals');
          }
          lastMajor = file;
          kinds.add(file.type);
          result.byType[file.type] = (result.byType[file.type] ?? 0) + 1;
        }
        if (position === 3) result.thirdFiles++;
        if (origin.planted) continue;
        const key = file.type + ' / ' + (file.review ?? 'origin') + ' / case ' + position;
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
    result.sessionsWithReferral += Number(kinds.size > 0);
    result.sessionsWithSeveral += Number(kinds.size >= 2);
    result.sessionsWithApproach += Number(approached);
  }
  console.log(result, periods);
  if (calibration.size) console.table(Object.fromEntries(calibration));
}
