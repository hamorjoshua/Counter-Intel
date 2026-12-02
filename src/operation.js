import { FORECASTS } from './incidents.js';

const routes = [
  ['crown-hill', 'halcyon', 'twinbridge'],
  ['twinbridge', 'easthaven', 'north-ward'],
  ['easthaven', 'north-ward', 'breakwater'],
];

export const services = {
  'crown-hill': 'Crown Hill utilities', halcyon: 'Halcyon public services',
  twinbridge: 'Twinbridge transport', easthaven: 'Easthaven supplies',
  'north-ward': 'North Ward clinic', breakwater: 'Breakwater harbor',
};

const dispatches = {
  'crown-hill': 'A second copy of the standby lighting roster reached the utilities desk.',
  halcyon: 'Hall staff found their reserve lighting request in two separate dispatch bags.',
  twinbridge: 'A relief driver received two slips for the same standby run.',
  easthaven: 'The depot received a duplicate request for its reserve delivery round.',
  'north-ward': 'A second copy of the clinic’s backup meal order came back from dispatch.',
  breakwater: 'The quay clerk received a second order for the same standby berth.',
};

export function beginCampaign(state) {
  const old = state.campaign;
  if (old && !old.result) return state;
  const number = (old?.number ?? 0) + 1;
  const plan = old ? (old.plan + 1) % routes.length : (state.directory.seed >>> 0) % routes.length;
  const campaign = { number, start: state.shift, plan, pressure: 0, rounds: 0, reserves: [],
    backups: {}, failures: {}, influenced: {}, losses: [], ledger: [], exposures: 0,
    records: old ? [...old.records, { number: old.number, ...old.result, losses: old.losses }] : [] };
  // Local control expires at handover. Damaged desks remain one failure away from relapse.
  for (const id of Object.keys(old?.influenced ?? {})) campaign.failures[id] = 1;
  if (!old) return { ...state, campaign };
  const capacity = old.exposures ? 0 : 12;
  return { ...state, campaign, office: { ...state.office, capacity }, speed: state.liveSpeed };
}

export function reserveDistrict(state, id) {
  const c = state.campaign;
  if (!c || c.result || !Object.hasOwn(services, id)) return state;
  const reserves = c.reserves.filter(d => d !== id);
  if (reserves.length === c.reserves.length) {
    if (reserves.length === 2) return state;
    reserves.push(id);
  }
  return { ...state, campaign: { ...c, reserves } };
}

export function circuit(state) {
  return routes[state.campaign.plan];
}

function note(state, title, detail) {
  state.campaign.ledger.unshift({ shift: state.shift, type: 'oversight', title, detail });
}

export function tickOperation(state) {
  const c = state.campaign;
  if (!c || c.ready) return;
  c.pressure++;
  if ((state.shift - c.start) % 8 === 0) {
    const id = circuit(state)[c.rounds++ % 3];
    note(state, services[id], dispatches[id] + ' The duplicate bears a violet carbon mark.');
  }
  if ((c.pressure >= 56 || c.rounds >= 12) && c.rounds >= 3) c.ready = true;
}

export function recordService(state, district, title, truth, defended, origin, root = false) {
  const c = state.campaign;
  if (!c) return;
  if (origin?.cover && !truth && defended && !origin.diverted) {
    origin.diverted = true;
    c.pressure += 3;
    note(state, 'Reserve diverted', title + ' drew backup services away on a false notice.');
  }
  if (!truth) return;
  let detail = defended ? 'Backup arranged.' : 'The district had to recover after the failure.';
  if (root && origin?.preparation) {
    const guarded = c.reserves.includes(district);
    c.pressure = Math.max(0, c.pressure + (defended || guarded ? -4 : 4));
    if (guarded) detail += ' The district reserve intercepted the Office’s timetable check.';
    if (defended) c.backups[district] = title;
    detail += ' The service log includes a duplicate reserve request with the same violet carbon mark.';
  }
  note(state, services[district] + ' · ' + title, detail);
  if (defended) return;
  c.failures[district] = (c.failures[district] ?? 0) + 1;
  if (c.failures[district] >= 2 && !c.influenced[district]) {
    c.influenced[district] = true;
    const cause = services[district] + ' came under Office influence after repeated failures, most recently ' + title + '. Local circulars circulate more freely and introductions take six extra shifts.';
    c.losses.push({ shift: state.shift, detail: cause });
    note(state, 'District desk compromised', cause);
  }
}

export function exposeCover(state, origin) {
  const c = state.campaign;
  if (!c) return;
  c.exposures++;
  c.pressure = Math.max(0, c.pressure - 4);
  if (!origin.cover) return;
  c.backups[origin.cover] = 'reserve request recovered from a planted notice';
  note(state, 'Courier papers recovered', FORECASTS[origin.type].title + ' diverted attention from a duplicate reserve request at ' + services[origin.cover] + '. Inspectors secured the desk.');
  const person = state.directory.people[origin.witness];
  if (!person || person.retired) return;
  if (c.reserves.includes(person.district)) {
    note(state, person.name + ' relocated', 'District reserves arranged a confidential transfer after the register challenge.');
    return;
  }
  const detail = person.name + ' withdrew permanently after couriers identified their disputed account in the challenged file. No district reserve was available.';
  state.directory.people[person.id] = { ...person, retired: state.shift, lost: detail };
  c.losses.push({ shift: state.shift, detail });
  note(state, 'Source lost', detail);
}

export function finishOperation(state) {
  const c = state.campaign;
  const findings = circuit(state).map(id => {
    const reason = c.reserves.includes(id) ? 'district reserve in position' : c.backups[id];
    return { id, held: !!reason, detail: services[id] + (reason ? ' held with ' + reason : ' failed without a prepared backup') };
  });
  const held = findings.filter(f => f.held).length;
  c.result = { won: held >= 2, score: held * 30 + Math.min(10, c.exposures * 2), findings,
    network: c.exposures ? 'Courier network exposed' : 'Courier network intact' };
  for (const f of findings.filter(f => !f.held)) {
    c.influenced[f.id] = true;
    c.losses.push({ shift: state.shift, detail: f.detail + '. The desk enters the next campaign weakened.' });
  }
  state.speed = 0;
  state.elapsed = 0;
}
