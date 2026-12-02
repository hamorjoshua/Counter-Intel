import { inspectDispatch } from './operation.js';
import { CONTACTS } from './incidents.js';

// The register is shared by all copies. A missing entry is evidence, never a verdict.
export const REGISTER_ACCURACY = .90;
export const CONTACT_LOOKUP = 4;
export const noticeKey = file => file.notice?.rootId ?? file.notice?.id ?? `notice-${file.id}`;

// Conditional on authentic issuance. Register evidence belongs to the forgery decision.
export function eventConfidence(file) {
  const base = file.prior / 100;
  const evidence = Object.values(file.sourceRatios).reduce((product, ratio) => product * ratio, 1);
  const total = 1 - base + base * evidence;
  return Math.round(100 * base * evidence / total);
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
  if (action === 'challenge') {
    origin.challenged = true;
    // Hold unopened copies for either verdict. The hold itself discloses nothing.
    for (const { notice } of state.leads) {
      if ((notice.rootId ?? notice.id) !== origin.id) continue;
      notice.held = true;
      const hop = origin.hops?.find(h => h.id === notice.id);
      if (hop) hop.held = true;
    }
  }
  else if (action === 'team') origin.request = true;
  else {
    state.budget -= CONTACT_LOOKUP;
    readRegister(state, origin, CONTACTS[origin.contact].name);
  }
  return state;
}

function readRegister(state, origin, reader) {
  origin.check = { missing: origin.registerMissing, shift: state.shift, reader };
  inspectDispatch(state, origin);
  state.report.reports.push({ districtId: origin.from, title: 'Issuing register check', shift: state.shift,
    detail: `${reader} · Notice issued Shift ${origin.trail[0].shift}. ${origin.check.missing ? 'No corresponding entry on the register page.' : 'The entry matches the notice.'}` });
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
