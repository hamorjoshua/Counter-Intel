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
  admission: ['seam','allotment'], 'witness-coach': ['seam','allotment'],
  saloon: ['seam','dining'], board: ['linnet','borderboard'],
  petition: ['linnet','petitions'], petitions: ['folio','petition'], counsel: ['seam','allotment',-1],
  allotment: ['folio','counsel',-1], dining: ['linnet','borderboard',-1], borderboard: ['seam','dining',-1],
  delegate: ['seam','dining'], paychest: ['moth','records'], records: ['rook','paychest'],
  auditor: ['moth','records'], furnace: ['rook','auditor'], coach: ['folio','effects'], effects: ['wick','coach'],
};

// A paperwork trail can be followed from either office. The sign on an
// assignment link affects its prior, not whether the two offices share work.
const dossiers = new Map(DOSSIERS.map(d => [d.id, d]));
const neighbors = new Map();
for (const [id, [, other]] of Object.entries(cityLinks)) {
  if (!neighbors.has(id)) neighbors.set(id, new Set());
  if (!neighbors.has(other)) neighbors.set(other, new Set());
  neighbors.get(id).add(other);
  neighbors.get(other).add(id);
}

const routes = [];
for (const [first, links] of neighbors) {
  for (const second of links) {
    routes.push([first, second]);
    for (const third of neighbors.get(second)) {
      if (dossiers.get(third).sectorId !== dossiers.get(first).sectorId) routes.push([first, second, third]);
    }
  }
}

// The endpoint tells what the service obtained. Earlier offices preserve
// the trail in their own findings even if the endpoint was elsewhere.
const offices = {
  hearing: ['the remand panel', 'The panel gave the eastern assessor the remand schedule.'],
  escort: ['the receiving ward', 'The escort kept the signed platform receipts for the eastern office.'],
  letters: ['the remand mailroom', 'The prison office retained the families’ enclosures for review.'],
  mailbags: ['the railway mail clerk', 'The railway receipt traced the missing letters to the capital. The censor kept the list of senders.'],
  petition: ['the court petition counter', 'The service took the petition clerk’s outstanding case list.'],
  petitions: ['the family commission', 'The commission surrendered the appeals. The families lost their hearing in Veyr.'],
  counsel: ['the exchange court', 'The prosecutor kept the hearing papers beyond western counsel’s reach.'],
  allotment: ['the Rosenfeld lodging clerk', 'The housing office took possession of the witness register.'],
  dining: ['the delegation house', 'The delegation handed the eastern office its commissioners’ guest list.'],
  borderboard: ['the boundary session', 'The eastern office collected the attendance sheets after the sitting.'],
  delegate: ['the exchange delegation', 'The legal adviser signed for the delegation’s pending briefs.'],
  paychest: ['the quay cashier', 'The service obtained the names on the disputed wage roll.'],
  records: ['the works registry', 'The personnel clerk released the former workers’ addresses to the service.'],
  auditor: ['the quay auditor', 'The audit office retained the former prisoners’ allowance receipts.'],
  furnace: ['the glass order desk', 'The works pay office surrendered the shift roll for the glass order.'],
  coach: ['the hospital coach office', 'The eastern clerk collected the hospital party’s release list.'],
  effects: ['the property depot', 'The eastern clerk kept the collection addresses with the internees’ receipts.'],
  admission: ['the crossing inspector’s hearing', 'The eastern office collected the inspector’s signed testimony.'],
  'witness-coach': ['the railway inquiry desk', 'The service obtained the witness’s transfer papers.'],
  saloon: ['the inspection train office', 'The inspection secretary delivered the visitors’ register.'],
  board: ['the river board', 'The eastern examiner took the river board’s pending briefs.'],
};

const receipts = {
  'mailbags/letters': 'The rail office sent the remand clerk a list of enclosures.',
  'counsel/allotment': 'A duplicate of the appeal bundle went to the lodging clerk in Rosenfeld.',
  'auditor/furnace': 'The quay cashier sent a duplicate wage roll to the works.',
  'petition/petitions': 'The court copied the list to the family commission.',
};

export function cityService(day) {
  return { nextDay: day + 4, active: null, started: 0, disrupted: 0, completed: 0, abandoned: 0 };
}

export function validService(service, files) {
  const count = n => Number.isInteger(n) && n >= 0;
  if (![service.nextDay, service.completed, service.disrupted, service.started, service.abandoned].every(count)) return false;
  const op = service.active;
  if (service.started !== service.completed + service.disrupted + service.abandoned + Number(Boolean(op))) return false;
  if (op === null) return true;
  if (!op || !Array.isArray(op.route) || !routes.some(path => path.join('/') === op.route.join('/')) ||
      !count(op.since) || !Array.isArray(op.files) || op.files.length >= op.route.length) return false;
  const exists = id => files.some(f => f.id === id);
  return (op.pending === null || exists(op.pending)) && op.files.every(exists) &&
    (op.fallback === null || neighbors.get(op.route.at(-2)).has(op.fallback));
}

export function nextStep(service) {
  const op = service.active;
  return op ? op.route[op.files.length] : null;
}

export function beginPlan(service, day, random, eligible) {
  const choices = routes.filter(path => path.every(eligible));
  if (service.active || day < service.nextDay || !choices.length) return;
  const route = choices[Math.floor(random() * choices.length)];
  const sectors = route.map(id => dossiers.get(id).sectorId);
  const alternatives = [...neighbors.get(route.at(-2))].filter(id => id !== route.at(-1) && eligible(id) &&
    !sectors.slice(0, -1).includes(dossiers.get(id).sectorId));
  const fallback = alternatives.length ? alternatives[Math.floor(random() * alternatives.length)] : null;
  service.active = { route: [...route], files: [], fallback, pending: null, since: day };
  service.started++;
}

export function closePlan(state, result) {
  const service = state.service;
  const op = service.active;
  const endpoint = offices[op.route.at(-1)];
  for (const id of op.files) {
    const file = state.files.find(f => f.id === id);
    let text;
    if (result === 'completed') {
      const person = state.network[dossiers.get(file.dossierId).agentId];
      person.exposure += 2;
      if (file.petition) {
        file.harmFromTransfer = !file.harm;
        file.harm = true;
        const latest = person.facts[file.dossierId];
        if (latest?.id === file.id) latest.harm = true;
      }
      text = file.dossierId === op.route.at(-1) ? endpoint[1] :
        'The receipt from ' + endpoint[0] + ' listed these papers among the enclosures.';
      if (file.petition) text += ' The petitioner had to buy a certified replacement after the office released the original.';
    } else if (result === 'disrupted') {
      text = 'Headquarters intervened. The local office retained the papers.';
    } else {
      text = 'The local office closed the transfer file. The service never obtained the final receipt.';
    }
    (file.cityReturns ??= []).push({ day: state.day, text });
  }
  if (result === 'completed') {
    state.attention = Math.min(4, state.attention + 2);
    state.trust = Math.max(-10, state.trust - 2);
  }
  service[result]++;
  service.active = null;
  service.nextDay = state.day + 7;
}

export function settleStep(state, file) {
  const op = state.service.active;
  op.pending = null;
  op.since = state.day;
  if (!file?.truth) {
    const retry = op.files.length === op.route.length - 1 && op.fallback;
    if (file) file.cityFinding = { day: state.day, text: retry ?
      'The clerk returned the unsigned request and sent a copy to ' + offices[retry][0] + '.' :
      'The expected papers never arrived. The clerk cancelled the request.' };
    if (retry) {
      op.route[op.files.length] = retry;
      op.fallback = null;
    } else closePlan(state, 'abandoned');
    return;
  }
  op.files.push(file.id);
  if (file.decision?.acted && file.decision.belief === 'credit') closePlan(state, 'disrupted');
  else if (op.files.length === op.route.length) closePlan(state, 'completed');
  else {
    const next = nextStep(state.service);
    const text = receipts[file.dossierId + '/' + next] ?? 'A duplicate receipt went to ' + offices[next][0] + '.';
    file.cityFinding = { day: state.day, text };
  }
}
