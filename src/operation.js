import { CITY_REFERRALS, FORECASTS, REVIEWS } from './incidents.js';
import { BRANCHES, FORWARDS, RECALL_FORWARDS } from './routing.js';

// Older saves store a route index instead of its districts.
const legacyRoutes = [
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

function drawCircuit(random) {
  const pick = list => list[Math.floor(random() * list.length)];
  const start = pick(Object.keys(CITY_REFERRALS));
  const type = CITY_REFERRALS[start];
  const first = pick(BRANCHES[type]);
  const middle = REVIEWS[first].district;
  const links = type === 'provisions' ? RECALL_FORWARDS : FORWARDS;
  const last = pick(links[first].map(key => REVIEWS[key].district).filter(id => id !== start && id !== middle));
  return [start, middle, last];
}

export function beginCampaign(state, random = Math.random) {
  const old = state.campaign;
  if (old && !old.result) return state;
  const number = (old?.number ?? 0) + 1;
  const route = drawCircuit(random);
  const campaign = { number, start: state.shift, route, pressure: 0, rounds: 0, reserves: [],
    backups: {}, tested: {}, mobilized: {}, failures: {}, influenced: {}, losses: [], ledger: [], exposures: 0,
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
  const mobilized = { ...c.mobilized };
  if (reserves.includes(id)) mobilized[id] = state.shift + 4;
  else delete mobilized[id];
  return { ...state, campaign: { ...c, reserves, mobilized } };
}

export function circuit(state) {
  return state.campaign.route ?? legacyRoutes[state.campaign.plan];
}

function note(state, title, detail) {
  state.campaign.ledger.unshift({ shift: state.shift, type: 'oversight', title, detail });
}

export function tickOperation(state) {
  const c = state.campaign;
  if (!c || c.ready) return;
  c.pressure++;
  c.rounds = Math.floor((state.shift - c.start) / 8);
  if ((c.pressure >= 56 || c.rounds >= 12) && c.rounds >= 3) c.ready = true;
}

export function inspectDispatch(state, origin) {
  if (!origin.carbon) return;
  const district = origin.from;
  const detail = dispatches[district] + ' The duplicate bears a violet carbon mark.';
  origin.check.dispatch = detail;
  note(state, services[district] + ' · ' + FORECASTS[origin.type].title, detail + ' Found by ' + origin.check.reader + ' in the issuing papers.');
}

function reserveReady(state, id) {
  const c = state.campaign;
  return c.reserves.includes(id) && (c.mobilized?.[id] ?? 0) <= state.shift;
}

function credit(c, district, reason) {
  const previous = c.backups[district];
  // Preserve a filed backup from an earlier campaign save.
  const reasons = typeof previous === 'string' ? [previous] : previous ?? [];
  c.backups[district] = [...reasons, reason];
}

export function recordService(state, district, title, truth, choice, origin, root = false) {
  const c = state.campaign;
  if (!c) return;
  const committed = choice === 'narrow' || choice === 'broad';
  const defended = committed || choice === 'local';
  if (origin?.cover && !truth && committed && !origin.diverted) {
    origin.diverted = true;
    c.pressure += 3;
    note(state, 'Reserve diverted', title + ' drew backup services away on a false notice.');
  }
  if (!truth) return;
  let detail = defended ? 'Backup arranged.' : 'The district had to recover after the failure.';
  if (root && origin?.preparation) {
    const guarded = reserveReady(state, district);
    c.pressure = Math.max(0, c.pressure + (defended || guarded ? -4 : 4));
    if (guarded && origin.check?.dispatch) detail += ' The district reserve intercepted the Office’s timetable check.';
    if (committed && origin.check?.dispatch) {
      credit(c, district, 'investigated reserve request on ' + title);
      detail += ' Inspectors used the checked timetable to secure a second backup.';
    }
  }
  if (committed && !c.tested?.[district]) {
    (c.tested ??= {})[district] = true;
    credit(c, district, title + ' (Shift ' + state.shift + ')');
    detail += ' The bureau tested a backup for the city inquiry.';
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
  credit(c, origin.cover, 'courier papers recovered from ' + FORECASTS[origin.type].title);
  note(state, 'Courier papers recovered', FORECASTS[origin.type].title + ' diverted attention from a duplicate reserve request at ' + services[origin.cover] + '. Inspectors arranged a backup.');
  const person = state.directory.people[origin.witness];
  if (!person || person.retired) return;
  if (reserveReady(state, person.district)) {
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
    const previous = c.backups[id];
    const reasons = typeof previous === 'string' ? [previous] : [...(previous ?? [])];
    if (reserveReady(state, id)) reasons.push('district reserve in position');
    const held = reasons.length >= 2;
    const detail = held ? ' held with ' + reasons.join(' and ')
      : reasons.length ? ' failed. Only one line of support was available: ' + reasons[0]
      : ' failed without a tested backup or a ready reserve';
    return { id, held, detail: services[id] + detail };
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
