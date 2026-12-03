import { DOSSIERS } from './content.js';

// These witnesses describe the same proposition from a different workplace.
// The subject belongs to the witness, even when the first report is hearsay.
export const witnesses = {
  coach: ['folio', 'Court papers', 'I made out rail releases for the hospital party.', 'The hospital releases on my desk were for road transport.'],
  escort: ['folio', 'Court papers', 'The platform receipts came back with spaces for service signatures.', 'The receipts named only the railway staff.'],
  letters: ['wick', 'Carriage work', 'The remand sacks had new censor labels on the mail van.', 'I fitted the ordinary delivery rack for the remand sacks.'],
  petitions: ['folio', 'Court papers', 'The receipt slips named the exchange commission.', 'The slips sent the families back to the ordinary counter.'],
  counsel: ['linnet', 'Words in session', 'I interpreted the instruction to leave western counsel outside.', 'The chair asked me to call both sets of counsel inside.'],
  dining: ['linnet', 'Words in session', 'I translated the lunch invitation. It named the Rosenfeld house.', 'I gave the commissioners the lunch address on the hill.'],
  allotment: ['folio', 'Court papers', 'The witness allowances included beds in Rosenfeld.', 'The allowance sheets gave the witnesses their fares home.'],
  delegate: ['seam', 'Household work', 'I set a place for the legal adviser among the delegates.', 'His place card was on the staff table.'],
  furnace: ['rook', 'Pay accounts', 'I entered freight for the glass order against the Veyr works.', 'The freight advance was drawn against the old works.'],
  auditor: ['moth', 'Appointments', 'Our former prisoners were called off shift to answer the quay auditor.', 'The shift clerk told the men the quay examination was cancelled.'],
  mailbags: ['folio', 'Court papers', 'The prison correspondence receipts named the capital censor.', 'The remand clerk signed the ordinary delivery receipts.'],
};

export const cityLinks = {
  hearing: ['wick','escort'], escort: ['folio','hearing'], letters: ['wick','mailbags'], mailbags: ['folio','letters'],
  petition: ['linnet','petitions'], petitions: ['folio','petition'], counsel: ['seam','allotment',-1],
  allotment: ['folio','counsel',-1], dining: ['linnet','borderboard',-1], borderboard: ['seam','dining',-1],
  delegate: ['seam','dining'], paychest: ['moth','records'], records: ['rook','paychest'],
  auditor: ['moth','records'], furnace: ['rook','auditor'], coach: ['folio','effects'], effects: ['wick','coach'],
};

const plans = [
  { steps: ['counsel','allotment','petitions'], fallback: 'dining',
    trail: ['A duplicate of the appeal bundle went to the lodging clerk in Rosenfeld.', 'The lodging receipt bore the family commission’s stamp.'], returns: [
    'The court stamped the families’ appeals for eastern review.',
    'The lodging clerk sent the witness allowances with the appeal bundle.',
    'The commission surrendered the appeals. The families lost their hearing in Veyr.'] },
  { steps: ['mailbags','letters','petitions'], fallback: 'counsel',
    trail: ['The rail office sent the remand clerk a list of enclosures.', 'The court copied the list to the family commission.'], returns: [
    'The railway receipt traced the missing letters to the capital.',
    'The court received empty envelopes in place of the internees’ enclosures.',
    'The commission struck the unanswered family claims from its list.'] },
  { steps: ['auditor','furnace','petitions'], fallback: 'apprentice',
    trail: ['The quay cashier sent a duplicate wage roll to the works.', 'Several works wage claims carried family commission numbers.'], returns: [
      'The quay cashier forwarded the disputed allowances inland.',
      'The works pay office closed the local allowance account.',
      'The commission told the families to draw their arrears inland. Three households missed the winter payment.'] },
];

export function cityService(day) {
  return { nextDay: day + 4, active: null, disrupted: 0, completed: 0 };
}

export function validService(service, files) {
  const count = n => Number.isInteger(n) && n >= 0;
  if (![service.nextDay, service.completed, service.disrupted].every(count)) return false;
  const op = service.active;
  if (op === null) return true;
  if (!op || !Number.isInteger(op.plan) || !plans[op.plan] || !count(op.since) || !count(op.stopped) ||
      !Array.isArray(op.files) || op.files.length > 2 || op.stopped > op.files.length) return false;
  const exists = id => id === null || files.some(f => f.id === id);
  return exists(op.pending) && op.files.every(exists);
}

export function nextStep(service) {
  const op = service.active;
  if (!op) return null;
  const plan = plans[op.plan];
  return op.files.length === 1 && op.stopped ? plan.fallback : plan.steps[op.files.length];
}

export function beginPlan(service, day, random) {
  if (!service.active && day >= service.nextDay) {
    service.active = { plan: Math.floor(random * plans.length), files: [], stopped: 0, pending: null, since: day };
  }
}

export function closePlan(state, disrupted) {
  const service = state.service;
  const op = service.active;
  const plan = plans[op.plan];
  for (const [i, id] of op.files.entries()) {
    let file = state.files.find(f => f.id === id);
    if (!file && !disrupted) {
      // A closed contact cannot file the step. Attach HQ's later return to the
      // last settled file from that office, if the posting has one.
      const sector = DOSSIERS.find(d => d.id === plan.steps[i]).sectorId;
      const sectorIds = DOSSIERS.filter(d => d.sectorId === sector).map(d => d.id);
      file = state.files.find(f => f.eventDay < state.day && sectorIds.includes(f.dossierId));
    }
    if (file) {
      const text = disrupted ? 'A headquarters return linked this file to a disputed transfer. The local office retained the papers.' : plan.returns[i];
      (file.cityReturns ??= []).push({ day: state.day, text });
    }
  }
  if (!disrupted) {
    state.attention = Math.min(4, state.attention + 2);
    state.trust = Math.max(-10, state.trust - 2);
  }
  service[disrupted ? 'disrupted' : 'completed']++;
  service.active = null;
  service.nextDay = state.day + 7;
}

export function settleStep(state, file) {
  const op = state.service.active;
  op.files.push(file?.id ?? null);
  op.pending = null;
  op.since = state.day;
  if (file?.decision?.acted && (file.decision.belief === 'credit') === file.truth) op.stopped++;
  if (file && op.files.length < 3) file.cityFinding = { day: state.day, text: plans[op.plan].trail[op.files.length - 1] };
  if (op.files.length === 3) closePlan(state, op.stopped >= 2);
}
