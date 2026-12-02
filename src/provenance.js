import { CONTACTS } from './incidents.js';

// The register is shared by all copies. A missing entry is evidence, never a verdict.
export const REGISTER_ACCURACY = .90;
export const CONTACT_LOOKUP = 4;
export const noticeKey = file => file.notice?.id ?? `notice-${file.id}`;

export function registryRisk(origin) {
  if (!origin?.check) return origin?.risk ?? 0;
  const likelihood = origin.check.missing ? REGISTER_ACCURACY : 1 - REGISTER_ACCURACY;
  return origin.risk * likelihood / (origin.risk * likelihood + (1 - origin.risk) * (1 - likelihood));
}

export function caseEstimate(file, origin) {
  const risk = registryRisk(origin);
  const honestRate = file.prior / 100 / (1 - (origin?.risk ?? 0));
  const base = (1 - risk) * honestRate;
  const evidence = Object.values(file.sourceRatios).reduce((product, ratio) => product * ratio, 1);
  const total = 1 - base + base * evidence;
  return { event: Math.round(100 * base * evidence / total), plant: Math.round(100 * risk / total) };
}

export function provenanceOptions(state, file) {
  const origin = state.origins?.[noticeKey(file)];
  if (!origin || !state.assessments.some(a => a.id === file.id) || file.deadline <= state.shift) return {};
  const unchecked = !origin.check && !origin.request;
  return {
    team: unchecked && file.deadline > state.shift + 1 && state.assignments[origin.from] > 0,
    contact: unchecked && !!origin.contact && state.budget >= CONTACT_LOOKUP,
    challenge: !!origin.check?.missing && !origin.challenged,
  };
}

export function investigate(previous, fileId, action) {
  const file = previous.assessments.find(a => a.id === fileId);
  if (!file || !['team', 'contact', 'challenge'].includes(action) || !provenanceOptions(previous, file)[action]) return previous;
  const state = structuredClone(previous);
  const origin = state.origins[noticeKey(file)];
  if (action === 'challenge') origin.challenged = true;
  else if (action === 'team') origin.request = true;
  else {
    state.budget -= CONTACT_LOOKUP;
    readRegister(state, origin, CONTACTS[origin.contact].name);
  }
  return state;
}

function readRegister(state, origin, reader) {
  origin.check = { missing: origin.registerMissing, shift: state.shift, reader };
  state.report.reports.push({ districtId: origin.from, title: 'Issuing register check', shift: state.shift,
    detail: `${reader} checked the Shift ${origin.trail[0].shift} notice. ${origin.check.missing ? 'No matching entry was found.' : 'A matching entry was found.'}` });
  for (const file of [...state.assessments, ...state.pending.map(p => p.assessment)]) {
    if (noticeKey(file) === origin.id) file.confidence = caseEstimate(file, origin).event;
  }
}

export function fieldLookups(state) {
  const busy = new Set();
  for (const origin of Object.values(state.origins ?? {})) {
    if (!origin.request) continue;
    delete origin.request;
    if (!state.assignments[origin.from]) continue;
    readRegister(state, origin, 'Field team');
    busy.add(origin.from);
  }
  return busy;
}

export function traceStep(origin, district, action, shift) {
  if (origin && !origin.trail.some(step => step.district === district && step.action === action && step.shift === shift)) {
    origin.trail.push({ district, action, shift });
  }
}
