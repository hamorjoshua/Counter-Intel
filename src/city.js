import { replacementCosts, officeFindings, arrived } from './finding-copy.js';
import { DOSSIERS } from './content.js';

// These witnesses describe the same proposition from a different workplace.
// The subject belongs to the witness, even when the first report is hearsay.
export const witnesses = {
  coach: ['folio', 'Court papers',
    "I had to leave the coach number blank on eleven releases until the rail clerk rang.",
    "The release slips on my machine had a box for a driver’s initials. Nothing for a guard.",
    "The release clerk asked me which coach number went on the hospital slips.",
    "The typist at the next desk said the hospital slips all called for a driver’s initials."],
  escort: ['folio', 'Court papers',
    "I had to rule a second signature line for the service officer under the guard’s name.",
    "The platform copies came back to me for the nurse’s initials alone.",
    "The carbon clerk said the service officer needed a line of his own below the guard.",
    "The release clerk told me one line for the nurse was all the ward had asked for."],
  letters: ['wick', 'Carriage work',
    "There was censor’s lead on the remand bag. It marked my glove when I lifted it onto the van.",
    "I adjusted the ordinary delivery rack to clear the ties on the remand sacks.",
    "The van man said he had got grey lead from the censor’s seal on his cuff.",
    "The van man told me he had put the remand bags in the ordinary rack."],
  petitions: ['folio', 'Court papers',
    "I had to leave the right corner of each petition clear for the commission stamp.",
    "I typed a single figure for the hill and put the family names back in our drawer.",
    "The filing girl asked me how much room the family commission stamp took.",
    "The typist on petitions said the hill wanted one figure and no enclosures."],
  counsel: ['linnet', 'Words in session',
    "I gave the usher the chair’s word for outside. He carried the western solicitor’s stool into the passage.",
    "The chair asked me to give the western solicitor his turn before the interpreter changed.",
    "My relief told me the usher had asked twice whether outside included the western solicitor.",
    "My relief said she had interpreted a question put directly to western counsel."],
  dining: ['linnet', 'Words in session',
    "I spelt the Rosenfeld street name aloud to the western secretary for the luncheon card.",
    "The invitation I translated gave the turn by the hill residence for the drivers.",
    "The western secretary asked my relief how to say the Rosenfeld address to his driver.",
    "My relief told me the dinner card gave the turning below the western residence."],
  allotment: ['folio', 'Court papers',
    "I typed a Rosenfeld house number beside each witness’s allowance for a bed.",
    "The court bursar made me enter hostel beds where the witnesses’ fares came due.",
    "The allowance clerk said the Rosenfeld house numbers had to go on the bed vouchers.",
    "The hostel clerk asked the other typist for the witnesses’ bed vouchers."],
  delegate: ['seam', 'Household work',
    "I put the legal adviser’s napkin in the ring with the delegates’ crest.",
    "I laid his cover at the side table where the secretaries ate.",
    "The upstairs girl said the adviser had been given a delegate’s napkin ring.",
    "The maid who cleared the small table told me the adviser had eaten there with the staff."],
  furnace: ['rook', 'Pay accounts',
    "The freight voucher had Veyr glassworks on it. I paid the extra cartage from our quay.",
    "I returned the Veyr cartage money. The inland glass account took the whole charge.",
    "The relief cashier said the Veyr glass consignment had cost an extra cart from the quay.",
    "The freight clerk told me he had charged the glass carriage inland again."],
  auditor: ['moth', 'Appointments',
    "I had to take two men off the motor shift for the quay audit. Both passes had prisoners’ numbers.",
    "The men kept their places on the motor shift. The foreman tore up the quay passes.",
    "The shift clerk told me the auditor had called two men away by their old prison numbers.",
    "The timekeeper said he had put the men back on shift when the quay passes came back unused."],
  mailbags: ['folio', 'Court papers',
    "I copied the capital censor’s stamp number onto the receipt for the railway sack.",
    "I made out the railway receipt to the local postman. He signed with my pencil.",
    "The post clerk said the rail receipt carried the capital censor’s stamp number.",
    "The copying girl told me it was the local postman who signed for the railway sack."],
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

function destinationOffice(id) {
  const officesByClerk = {
    allotment: 'the Rosenfeld lodging office', mailbags: 'the railway mail office',
    paychest: 'the quay pay office', auditor: 'the quay audit office',
  };
  return officesByClerk[id] ?? offices[id][0];
}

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
    const cost = replacementCosts[file.dossierId];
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
        arrived[file.dossierId].replace('@', destinationOffice(op.route.at(-1)));
      if (file.petition) text = text.slice(0, -1) + ', and ' + cost + '.';
    } else if (result === 'disrupted') {
      text = officeFindings[file.dossierId][2];
    } else {
      text = officeFindings[file.dossierId][3];
    }
    (file.cityReturns ??= []).push({ day: state.day, text, exposed: result === 'completed' });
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
      officeFindings[file.dossierId][1] + ' The inquiry passed to ' + offices[retry][0] + '.' :
      officeFindings[file.dossierId][1] };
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
    const text = receipts[file.dossierId + '/' + next] ?? officeFindings[file.dossierId][0].replace('@', offices[next][0]);
    file.cityFinding = { day: state.day, text };
  }
}

// Older saves kept the wording of a return as it was received. Its destination
// and date are still evidence, so retain both when rewording a printed form.
export function reviseFiledReturn(file) {
  const words = officeFindings[file.dossierId];
  if (!words) return;
  const trail = file.cityFinding;
  if (trail) {
    if (trail.text.startsWith('A duplicate receipt went to ')) {
      trail.text = words[0].replace('@', trail.text.slice('A duplicate receipt went to '.length, -1));
    } else if (trail.text.startsWith('The clerk returned the unsigned request and sent a copy to ')) {
      trail.text = words[1] + ' The inquiry passed to ' + trail.text.split('sent a copy to ')[1];
    } else if (trail.text.startsWith('The expected papers never arrived.')) trail.text = words[1];
  }
  for (const entry of file.cityReturns ?? []) {
    const old = entry.text;
    const destination = old.match(/^The receipt from (.+?) listed these papers among the enclosures\./);
    if (destination) entry.text = arrived[file.dossierId].replace('@', destination[1]);
    else if (old.startsWith('Headquarters intervened.')) entry.text = words[2];
    else if (old.startsWith('The local office closed the transfer file.')) entry.text = words[3];
    if (old.includes('The petitioner had to buy a certified replacement')) {
      const original = entry.text.split(' The petitioner had to buy')[0];
      entry.text = original.slice(0, -1) + ', and ' + replacementCosts[file.dossierId] + '.';
    }
  }
}
