import { nextReading, testimony } from './testimony.js';
import { circuit, tickOperation, recordService, exposeCover, finishOperation } from './operation.js';
import { cityRemit, plantRate, recordCase, reviewDocket, restoreStanding, startingStanding } from './standing.js';
import { BRANCHES, FORWARDS, RECALL_FORWARDS, PAPERWORK_SHIFTS, dispatchDesks, dispatchOdds } from './routing.js';
import { startDirectory, restoreVoices, interviewSlots, interviewOrder, interviewAccuracy, settleInterviews } from './sources.js';
import { eventConfidence, fieldLookups, noticeKey, REGISTER_ACCURACY, traceStep } from './provenance.js';
import { CITY_REFERRALS, isCityCase, CONTACT_CHECKS, CONTACTS, DISTRICT_TYPES, FORECASTS, REVIEWS } from './incidents.js';

export const SHIFT_MS = 18_000;
export const AWAY_WORK_MS = 5 * 60 * 1000;
export const OFFLINE_LIMIT = 8 * 60 * 60 * 1000;
export const ARCHIVE_BRIEF_LIMIT = 8;
export const LIVE_SPEEDS = [1, 4, 10];

export const HQ = { x: 47, y: 34 };
export const DISTRICTS = [
  { id: 'breakwater', name: 'Breakwater', x: 22, y: 61, icon: 'anchor' },
  { id: 'north-ward', name: 'North Ward', x: 22, y: 25, icon: 'building-2' },
  { id: 'halcyon', name: 'Halcyon', x: 62, y: 44, icon: 'landmark' },
  { id: 'crown-hill', name: 'Crown Hill', x: 63, y: 21, icon: 'radio' },
  { id: 'twinbridge', name: 'Twinbridge', x: 39, y: 78, icon: 'route' },
  { id: 'easthaven', name: 'Easthaven', x: 79, y: 60, icon: 'warehouse' },
];

const BULLETINS = {
  breakwater: [
    'Quay book · Both morning ferries berthed on time.', 'Evening sailings posted inside the ticket hatch.',
    'The tide card is pinned behind the fares. Porters take their times from the quay clock.',
    'The harbor clerk left the day’s bag receipts in the brass clip at the hatch.',
    'The mail cart has its own line in the berth book.', 'Both pier lamps are entered on the night watch sheet.',
  ],
  'north-ward': [
    'Reception posted the clinic list beside the street door.', 'The porter opened the front desk on the hour.',
    'Ride slips hang on the van key hook. Appointment cards stay at reception.',
    'The clinic sent its tray tally back in the empty trolley.', 'The night nurse signed the key book at the desk.',
    'A cloth cover keeps the rain off the pickup list by the kerb.',
  ],
  halcyon: [
    'The hall usher opened the doors for the afternoon program.', 'Copies of the hall bill went to the bus desk.',
    'The cloakroom keeps lost bus tickets in a tea tin.', 'The seating plan is folded into the usher’s key book.',
    'The hall clock and the stage clock have separate winding keys.', 'The porter swept the steps before the ticket hatch opened.',
  ],
  'crown-hill': [
    'The utilities book shows a steady local supply.', 'The works desk put the maintenance sheet in the street cabinet.',
    'The yard foreman signed the tower keeper’s signal book.', 'The post cart collected yesterday’s readings.',
    'The station keeper changed the roll in the chart recorder.', 'The hill office filed the brass counter key with the day book.',
  ],
  twinbridge: [
    'Drivers used both bridge approaches on the morning round.', 'The marshal checked the stop cards on foot.',
    'Through tickets and local tickets go in separate trays.', 'The bridge clock appears on both drivers’ run sheets.',
    'The lock keeper left the gate key at the road desk for the next watch.', 'The stop by the river has a new cover over the timetable.',
  ],
  easthaven: [
    'The depot nailed the delivery roster beside the weighbridge.', 'Kitchen receipts are in for the scheduled loads.',
    'Flour and linen use the same bay. The porter files their slips in separate books.',
    'The yard clerk set the bay clock from the morning broadcast.', 'The ward trolley came back with yesterday’s bread baskets.',
    'The ice porter hung the block scale under the loading roof.',
  ],
};

export const RELIEF_CLERK_COST = 12;
export const CONTACT_COST = 12;
export const CONTACT_SHIFTS = 36;
export const CONTACT_ACCURACY = CONTACT_CHECKS.rides.accuracy;
const WATCH_ACCURACY = 0.70;
const RECOVERY_COST = 18;
const RECOVERY_TRUST_LOSS = 5;

export function coverageThrough(state, id) {
  return state.coverage?.[id] ?? 0;
}

export function bookContact(state, id) {
  if (!Object.hasOwn(CONTACTS, id) || coverageThrough(state, id) > state.shift || state.budget < CONTACT_COST) return state;
  return { ...state, coverage: { ...state.coverage, [id]: state.shift + CONTACT_SHIFTS }, budget: state.budget - CONTACT_COST };
}

export function retainClinicContact(state) {
  return bookContact(state, 'dispatcher');
}

const CHOICES = {
  narrow: { label: 'Coordinate quietly', cost: 32, detail: 'Book local backup. Confirmed · +42 budget, +3 trust. Cleared · fee spent.' },
  broad: { label: 'Issue broad advisory', cost: 66, detail: 'Warn the district. Confirmed · +90 budget, +8 trust. Cleared · −10 trust.' },
  dismiss: { label: 'Close without advisory', cost: 0, detail: 'Close the case. Missed disruption · −18 budget, −5 trust.' },
};

const HISTORY_LIMIT = 72;
const EVIDENCE_LIMIT = 16;
const DISTRICT_IDS = DISTRICTS.map(({ id }) => id);
const clamp = (value, low, high) => Math.min(high, Math.max(low, value));
const districtName = (id) => DISTRICTS.find((district) => district.id === id).name;

export function availableTeams(state) {
  return state.teams - Object.values(state.assignments).reduce((sum, count) => sum + count, 0);
}

function draw(state) {
  state.seed = (Math.imul(state.seed, 1664525) + 1013904223) >>> 0;
  return state.seed / 4294967296;
}

function fieldNoise(id, shift, team) {
  let hash = 2166136262;
  for (const character of `${id}-${shift}-${team}`) hash = Math.imul(hash ^ character.charCodeAt(0), 16777619);
  return (Math.imul(hash ^ (hash >>> 16), 2246822519) >>> 0) / 4294967296;
}

function log(state, type, title, detail, districtId, caseId, fields) {
  const entry = { type, title, detail, shift: state.shift, districtId };
  if (fields) entry.fields = fields;
  if (caseId) entry.caseId = caseId;
  state.report.events.push(entry);
  state.history.unshift(entry);
  state.history.length = Math.min(state.history.length, HISTORY_LIMIT);
}

function packet(state, districtId, title, detail, evidenceId) {
  state.report.reports.push({ districtId, title, detail, shift: state.shift, evidenceId });
}

function likelihoodRatio(accuracy, supports) {
  const odds = accuracy / (1 - accuracy);
  return supports ? odds : 1 / odds;
}

function evidence(state, assessment, family, source, detail, ratio = 1) {
  const entry = { id: `${assessment.id}-${state.shift}-${family}`, family, source, detail, shift: state.shift, ratio };
  assessment.evidence.push(entry);
  if (assessment.evidence.length > EVIDENCE_LIMIT) {
    // Retain the latest readable report for every family contributing to the odds.
    const superseded = assessment.evidence.findIndex((e, i, list) => list.slice(i + 1).some(next => next.family === e.family));
    assessment.evidence.splice(Math.max(0, superseded), 1);
  }
  assessment.sourceRatios[family] = ratio;
  assessment.confidence = eventConfidence(assessment);
  packet(state, assessment.districtId, source, detail, entry.id);
}

function definition(a) {
  return a.review ? REVIEWS[a.review] : FORECASTS[a.type ?? a.districtId];
}

export function routeLabel(notice) {
  return `${districtName(notice.from)} → ${districtName(REVIEWS[notice.review].district)} · Shift ${notice.shift}`;
}

function openAssessment(state, districtId, truth, deadline, type, lead, origin) {
  const review = lead?.notice.review;
  const incident = review ? REVIEWS[review] : FORECASTS[type];
  origin ??= lead && state.origins?.[lead.notice.rootId ?? lead.notice.id];
  const honestRate = review ? (lead.notice.parentRate ?? FORECASTS[type].rate) * incident.chance : incident.rate;
  const assessment = {
    id: lead ? `review-${lead.notice.id}` : `${districtId}-${state.shift}`, districtId, type, review,
    title: incident.title, summary: incident.claim, opened: state.shift, deadline, prior: honestRate * 100,
    sourceRatios: {}, evidence: [], truth,
  };
  if (isCityCase(type)) {
    assessment.guidance = review ? ` Linked city case · ${FORECASTS[type].title.toLowerCase()}. Response costs and consequences are doubled.`
      : 'City charter in effect. Response costs and consequences are doubled.';
    if (review) assessment.title += ' · ' + FORECASTS[type].title;
  }
  assessment.interviewOrder = interviewOrder(state, assessment);
  const forwards = type === 'provisions' ? RECALL_FORWARDS : FORWARDS;
  const pair = review ? forwards[review] : BRANCHES[type];
  // Introductory and legacy notices retain the route on which they were issued.
  const desks = pair && dispatchDesks(state, pair);
  const pressure = state.campaign?.pressure ?? 0;
  const maxLinks = pressure >= 30 ? 3 : 2;
  const forwardChance = .30 + Math.min(.60, pressure / 90);
  const maySend = !lead || (origin?.hops?.length < maxLinks && !origin.challenged
    && deadline >= state.shift + 3 && desks?.some(desk => desk.freeAt <= deadline - 2) && (isCityCase(type) || draw(state) < forwardChance));
  if (maySend && (origin || incident.link)) {
    const firstOdds = dispatchOdds(desks);
    const key = origin ? pair[Number(draw(state) >= firstOdds)] : incident.link;
    const target = REVIEWS[key];
    const contactId = CONTACT_CHECKS[key]?.id;
    const covered = !!contactId && state.shift <= coverageThrough(state, contactId);
    const notice = { id: `notice-${assessment.id}`, caseId: assessment.id, shift: state.shift, deadline,
      from: districtId, type, review: key, rootId: origin?.id, parentRate: honestRate };
    if (origin) {
      notice.desks = desks;
      notice.firstOdds = firstOdds;
      notice.pair = pair;
      origin.hops.push(notice);
      if (covered) origin.contact ??= contactId;
    }
    assessment.notice = notice;
    const follows = draw(state) < target.chance;
    traceStep(origin, target.district, 'copy received', state.shift);
    state.leads.push({ notice, truth: truth && follows, covered,
      replacementUsed: type === 'breakwater' && !review && key === 'rides' && truth && !follows, noiseSeed: state.seed });
  }
  if (state.shift > 1) assessment.noiseId = `${assessment.id}-${lead?.noiseSeed ?? state.seed}`;
  if (!lead && type === 'breakwater') {
    // The harbor watch rotates between the ferry and the cargo quay every two shifts.
    const atFerry = state.shift % 4 >= 2;
    assessment.watch = atFerry ? 'ferry' : 'quay';
    assessment.title += atFerry ? ' · Terminal watch' : ' · Cargo watch';
    assessment.guidance = atFerry
      ? `Terminal watch · Report due Shift ${state.shift + 1}. Boarding may still change.`
      : 'Cargo watch · Assign a team to check the ferry. Reserve the launch this shift for the lower fee.';
  }
  if (lead) {
    assessment.notice = lead.notice;
    if (lead.replacementUsed) assessment.replacementUsed = true;
  }
  state.assessments.push(assessment);
  const notice = assessment.notice;
  evidence(state, assessment, noticeKey(assessment), notice ? districtName(notice.from) + ' notice' : 'Circulating notice',
    lead ? `Copy from ${districtName(notice.from)} · ${FORECASTS[notice.type].claim}` : incident.claim);
  evidence(state, assessment, 'desk', 'District schedule', incident.background);
  const check = CONTACT_CHECKS[review ?? type];
  if (check && (lead ? lead.covered : state.shift <= coverageThrough(state, check.id))) {
    const contact = CONTACTS[check.id];
    const accurate = fieldNoise(assessment.id + contact.family, lead?.noiseSeed ?? state.seed, 0) < check.accuracy;
    const supports = accurate ? truth : !truth;
    evidence(state, assessment, contact.family, contact.name, nextReading(state, `contact/${review ?? type}/${supports}`, supports ? check.yes : check.no) + ' ' + check.method, likelihoodRatio(check.accuracy, supports));
  }
  log(state, 'assessment', assessment.title, notice ? `${routeLabel(notice)}. ${FORECASTS[notice.type].title} / ${REVIEWS[notice.review].title}. Decision due Shift ${deadline}.` : `Decision due Shift ${deadline}.`, districtId, assessment.id);
  return assessment;
}

export function newGame(now = Date.now()) {
  const state = {
    version: 1, shift: 1, speed: 1, liveSpeed: 1, elapsed: 0, savedAt: now, seed: 248693,
    awayEnabled: true, awayElapsed: 0, archiveBriefs: 0,
    directory: startDirectory(now), standing: startingStanding(), coverage: {}, leads: [], budget: 108, trust: 72, teams: 4,
    assignments: { breakwater: 0, 'north-ward': 2, halcyon: 1, 'crown-hill': 0, twinbridge: 0, easthaven: 1 },
    assessments: [], pending: [], history: [], reopenAt: {}, report: { reports: [], events: [] },
  };
  for (const district of ['north-ward', 'crown-hill', 'twinbridge', 'easthaven']) {
    packet(state, district, 'District bulletin', BULLETINS[district][0]);
  }
  openAssessment(state, 'halcyon', false, 5, 'halcyon');
  openAssessment(state, 'breakwater', true, 4, 'breakwater');
  state.assessments.sort((first, second) => first.deadline - second.deadline);
  return state;
}

function takeFieldReports(state) {
  const busy = fieldLookups(state);
  let briefAvailable = state.archiveBriefs > 0;
  for (const assessment of state.assessments) {
    const { districtId, truth } = assessment;
    const teams = state.assignments[districtId];
    const incident = definition(assessment);

    if (assessment.watch === 'ferry' && state.shift === assessment.opened + 1) {
      const accurate = fieldNoise((assessment.noiseId ?? assessment.id) + '-watch', state.shift, 0) >= 1 - WATCH_ACCURACY;
      const corroborates = accurate ? truth : !truth;
      const detail = nextReading(state, 'watch/' + corroborates, corroborates
        ? ['Watch log · Refund tray out at the hatch. Porters sent back to the shed.', 'Watch log · Clerk gathering unused boarding slips. Deck crew ashore.', 'Watch log · The porter turned the baggage trolley away from the gangway.']
        : ['Watch log · Deckhand taking bag checks. Foot passengers called to the rail.', 'Watch log · Stern gate open. The mate called for the prams to come forward.', 'Watch log · Porter carrying luggage aboard under the terminal lamp.']);
      evidence(state, assessment, 'terminal-watch', 'Terminal watch officer', detail, likelihoodRatio(WATCH_ACCURACY, corroborates));
    }

    if (state.shift - assessment.opened > 1) {
      traceStep(state.origins?.[noticeKey(assessment)], districtId, 'quoted in press digest', state.shift);
      evidence(state, assessment, assessment.notice?.rootId ?? assessment.notice?.id ?? assessment.bulletinFamily ?? `notice-${assessment.id}`, 'Local press digest',
        nextReading(state, 'press', ['Morning edition · Reprinted from the district notice.', 'Press cutting · The byline reads “From the district circular.”', 'Evening column · The editor quotes the same notice on file.']));
    }

    assessment.interviewOrder ??= interviewOrder(state, assessment);
    const slots = interviewSlots(state, assessment, state.shift);
    delete assessment.nextSource;
    const interviews = Math.max(0, teams - Number(busy.has(districtId)));
    for (const { person, index } of slots.slice(0, interviews)) {
      const prepared = briefAvailable;
      if (prepared) {
        state.archiveBriefs--;
        briefAvailable = false;
      }
      const accuracy = prepared ? incident.briefed : incident.accuracy;
      const correct = fieldNoise(assessment.noiseId ?? assessment.id, state.shift, index) >= 1 - interviewAccuracy(person, accuracy);
      const planted = state.origins?.[noticeKey(assessment)]?.planted;
      const echoesPlant = planted && (person.compromised || state.office?.pressuredSource === person.id) && fieldNoise(assessment.noiseId ?? assessment.id, state.shift, person.id) < .86;
      const signal = echoesPlant || (correct ? truth : !truth);
      assessment.interviews ??= {};
      (assessment.interviews[person.id] ??= []).push({ shift: state.shift, supports: signal });
      const detail = testimony(state, assessment.review ?? assessment.type, person, signal);
      evidence(state, assessment, `field-${index}`, person.name,
        prepared ? `${detail} Preparation · archive brief.` : detail, likelihoodRatio(accuracy, signal));
      assessment.evidence.at(-1).personId = person.id;
    }
  }
}

function resolution(state, assessment, choice) {
  const { districtId, truth } = assessment;
  const incident = definition(assessment);
  let funding = 0;
  let trust = 0;
  let explanation;
  if (choice === 'broad') {
    funding = truth ? 90 : 0;
    trust = truth ? 8 : -10;
    explanation = truth ? 'The public advisory put backup services in place before the disruption.' : 'People queued for a standby service while the usual one ran.';
  } else if (choice === 'narrow') {
    funding = truth ? 42 : 0;
    trust = truth ? 3 : 0;
    explanation = truth ? 'Advance coordination kept essential services running.' : 'The desk released its booking. The ordinary timetable held.';
  } else if (truth && choice === 'local') {
    trust = 1;
    explanation = 'Corroborated field reports reached local services in time to arrange a limited backup.';
  } else if (truth) {
    funding = -RECOVERY_COST;
    trust = -RECOVERY_TRUST_LOSS;
    explanation = 'Without advance coordination, the district paid for recovery.';
  } else {
    trust = state.trust < 55 ? 1 : 0;
    explanation = 'The district continued service without disruption.';
  }

  if (assessment.review) {
    explanation = choice === 'broad' ? 'The bureau published its finding for the district review.'
      : choice === 'narrow' ? 'The bureau sent its finding to the district.'
      : 'The district closed its review using the evidence on file.';
  }
  const source = state.origins?.[noticeKey(assessment)];
  const contact = CONTACTS[CONTACT_CHECKS[assessment.review ?? assessment.type]?.id];
  const corroboration = contact && assessment.sourceRatios[contact.family] > 1 ? contact.name : undefined;
  recordService(state, districtId, assessment.title, truth, choice, source ?? { id: noticeKey(assessment) }, !assessment.review, corroboration);
  if (source?.cover) {
    const witness = Object.entries(assessment.interviews ?? {}).find(([, calls]) => !calls.at(-1).supports);
    if (witness) source.witness ??= witness[0];
  }
  recordCase(state, truth, choice);
  if (isCityCase(assessment.type)) {
    funding *= 2;
    trust *= 2;
  }
  settleInterviews(state, assessment, !!state.origins?.[noticeKey(assessment)]?.planted);
  const initialTrust = state.trust;
  state.budget = Math.max(0, state.budget + funding);
  state.trust = clamp(state.trust + trust, 0, 100);
  state.reopenAt[districtId] = state.shift + PAPERWORK_SHIFTS;
  const fields = {};
  if (funding) fields.Budget = funding > 0 ? '+' + funding : funding;
  if (state.trust !== initialTrust) fields.Trust = (state.trust > initialTrust ? '+' : '') + (state.trust - initialTrust);
  const finding = assessment.replacementUsed ? 'Patients reached the clinic on a replacement ride.'
    : truth ? incident.confirmed : incident.cleared;
  const origin = assessment.notice ? `${routeLabel(assessment.notice)}. ${FORECASTS[assessment.notice.type].title} / ${REVIEWS[assessment.notice.review].title}. ` : '';
  log(state, 'outcome', `${assessment.title}: ${truth ? 'confirmed' : 'cleared'}`,
    `${origin}${finding} ${explanation}`, districtId, assessment.id, fields);
}

function closeAssessments(state) {
  const open = [];
  for (const assessment of state.assessments) {
    if (state.shift < assessment.deadline) {
      open.push(assessment);
    } else {
      const localBackup = assessment.confidence >= 74;
      resolution(state, assessment, localBackup ? 'local' : 'dismiss');
    }
  }
  state.assessments = open;
  state.pending = state.pending.filter(({ assessment, choice }) => {
    if (state.shift < assessment.deadline) return true;
    resolution(state, assessment, choice);
    return false;
  });
}

function openWaitingLead(state, index) {
  const [lead] = state.leads.splice(index, 1);
  const { review, deadline, type } = lead.notice;
  return openAssessment(state, REVIEWS[review].district, lead.truth, deadline, type, lead);
}

export function reliefClerkBlock(state, noticeId) {
  const lead = state.leads.find(l => l.notice.id === noticeId);
  if (!lead || lead.notice.deadline <= state.shift) return 'The review window has closed.';
  const district = REVIEWS[lead.notice.review].district;
  if (lead.notice.held) return 'Copy held until the register verdict.';
  if (lead.notice.deadline === state.shift + 1) return 'Too late to hire: the next interviews arrive at the verdict.';
  if (lead.notice.shift >= state.shift && state.standing?.terms !== 'independent') return 'The receiving desk checks for space next shift.';
  if (state.assessments.some(a => a.districtId === district)) return `File a response in ${districtName(district)} to free the team.`;
  if (state.assessments.length >= 4) return 'File a response to make room for another case.';
  if (state.budget < RELIEF_CLERK_COST) return 'Too little budget to hire a relief clerk.';
  return '';
}

export function hireReliefClerk(previous, noticeId) {
  if (reliefClerkBlock(previous, noticeId)) return previous;
  const state = structuredClone(previous);
  state.budget -= RELIEF_CLERK_COST;
  const review = openWaitingLead(state, state.leads.findIndex(l => l.notice.id === noticeId));
  log(state, 'response', 'Relief clerk opened the desk', `${routeLabel(review.notice)}. Clerk fee ${RELIEF_CLERK_COST} budget.`, review.districtId, review.id);
  return state;
}

function expireCopies(state) {
  state.leads = state.leads.filter(({ notice, truth }) => {
    if (notice.deadline > state.shift) return true;
    const review = REVIEWS[notice.review];
    recordService(state, review.district, review.title, truth, 'dismiss', state.origins?.[notice.rootId]);
    recordCase(state, truth, 'dismiss');
    const scale = isCityCase(notice.type) ? 2 : 1;
    let finding = review.cleared;
    let fields;
    if (truth) {
      const trustLost = Math.min(state.trust, RECOVERY_TRUST_LOSS * scale);
      state.budget = Math.max(0, state.budget - RECOVERY_COST * scale);
      state.trust -= trustLost;
      finding = review.confirmed;
      fields = { Budget: -RECOVERY_COST * scale, Trust: -trustLost };
    }
    log(state, 'outcome', review.title + ' expired', `${routeLabel(notice)}. ${FORECASTS[notice.type].title}: ${finding}`, review.district, undefined, fields);
    return false;
  });
}

function findNewCase(state) {
  const available = DISTRICT_IDS.filter(id => (state.reopenAt[id] ?? 0) <= state.shift
    && !state.pending.some(p => p.assessment.districtId === id) && !state.assessments.some(a => a.districtId === id));
  // A busy receiving desk must not block other districts. Serve due notices before routine intake.
  state.leads.sort((a, b) => a.notice.deadline - b.notice.deadline || a.notice.shift - b.notice.shift);
  let opened = false;
  for (const lead of [...state.leads]) {
    if (state.assessments.length >= 4) break;
    const district = REVIEWS[lead.notice.review].district;
    if (lead.notice.deadline < state.shift + 2 || lead.notice.held || lead.notice.shift >= state.shift || !available.includes(district)) continue;
    openWaitingLead(state, state.leads.indexOf(lead));
    available.splice(available.indexOf(district), 1);
    opened = true;
  }
  // Leave one investigation slot for incoming reviews.
  if (state.campaign?.ready) return;
  if (opened || !available.length || state.assessments.length >= 3) return;
  if (state.shift % 2 !== 0 && state.assessments.length >= 2) return;
  const focus = state.campaign && circuit(state)[state.campaign.rounds % 3];
  const district = available.includes(focus) && draw(state) < .38 ? focus : available[Math.floor(draw(state) * available.length)];
  const types = DISTRICT_TYPES[district];
  const type = types[Math.floor(draw(state) * types.length)];
  openForecast(state, district, type);
}

function openForecast(state, district, type, crisis = false) {
  const major = CITY_REFERRALS[type];
  const previous = state.standing.lastReferral;
  if (major && cityRemit(state) && major !== previous?.type && state.standing.reviews !== previous?.review
      && state.shift > (previous?.deadline ?? 0) && draw(state) < .65) type = major;
  const deadline = state.shift + (draw(state) < .45 ? 5 : 6) + (isCityCase(type) ? 2 : 0);
  // Defer routine intake when neither possible recipient has an interview window.
  if (!crisis && dispatchDesks(state, BRANCHES[type]).every(desk => desk.freeAt > deadline - 2)) return;
  const office = state.office ??= { favorsRelay: draw(state) < .5, period: 0 };
  const relay = draw(state) < .5;
  const route = relay ? 'relay' : 'direct';
  const guards = office.guards ?? {};
  const guarded = Object.values(guards).some(end => state.shift <= end);
  const usualRate = relay === office.favorsRelay ? .25 : .025;
  const guardedRate = state.shift <= guards[route] ? .015 : .12;
  const influence = state.campaign?.influenced[district] ? .12 : 0;
  const planted = !crisis && draw(state) < plantRate((guarded ? guardedRate : usualRate) + influence, office.capacity);
  const forecastHolds = draw(state) < FORECASTS[type].rate;
  const truth = !planted && forecastHolds;
  const accurate = draw(state) < REGISTER_ACCURACY;
  const caseId = `${district}-${state.shift}`;
  const id = `notice-${caseId}`;
  const localContact = CONTACT_CHECKS[type]?.id;
  const contact = localContact && state.shift <= coverageThrough(state, localContact) ? localContact : undefined;
  const origin = { id, caseId, from: district, type, deadline, relay, planted, contact, hops: [],
    registerMissing: accurate ? planted : !planted, trail: [] };
  if (state.campaign) {
    const districts = circuit(state);
    const focus = district === districts[state.campaign.rounds % 3];
    origin.preparation = !crisis && truth && focus;
    if (planted && (districts.includes(district) || state.shift % 3 === 0)) origin.cover = districts[state.campaign.rounds % 3];
    // Duplicate stationery also occurs on routine work and can be copied by the Office.
    origin.carbon = !crisis && (focus || planted || draw(state) < (districts.includes(district) ? .65 : .16));
    origin.crisis = crisis;
  }
  (state.origins ??= {})[id] = origin;
  traceStep(origin, district, relay ? 'first seen at relay desk' : 'first seen at district desk', state.shift);
  const file = openAssessment(state, district, truth, deadline, type, undefined, origin);
  if (crisis) {
    state.campaign.attempt = { deadline };
    file.guidance = 'Dispatch reserves before the city inquiry closes. Response costs and consequences are doubled.';
  } else if (isCityCase(type)) {
    state.standing.lastReferral = { type, deadline, review: state.standing.reviews };
    log(state, 'oversight', 'Commission referral · ' + FORECASTS[type].title,
      'The Commission has released emergency funds for desks named on this notice.', district, file.id,
      { Reviews: state.standing.reviews, Interventions: state.standing.handled, Trust: state.trust, 'Funding through shift': deadline });
  }
}

function settleOrigins(state) {
  for (const origin of Object.values(state.origins ?? {})) {
    if (origin.deadline > state.shift) continue;
    const exposed = origin.challenged && origin.planted;
    const office = state.office;
    const records = state.routeArchive ??= [];
    records.unshift({ relay: origin.relay, planted: origin.planted, shift: state.shift, issued: origin.trail[0].shift,
      district: origin.from, type: origin.type, hops: origin.hops, challenged: !!origin.challenged, exposed: !!exposed });
    if (records.length > 24) records.pop();
    if (origin.challenged) {
      if (exposed) {
        state.standing.docket.exposed++;
        exposeCover(state, origin);
      }
      else state.standing.docket.wrongful++;
    }
    if (origin.planted && office) {
      const gain = state.trust >= 70 ? 3 : 2;
      office.capacity = Math.min(24, Math.max(0, (office.capacity ?? 0) + (exposed ? -10 : gain)));
    }
    if (exposed && office?.pressuredSource) {
      const district = state.directory.people[office.pressuredSource]?.district;
      if (origin.from === district || origin.hops?.some(h => REVIEWS[h.review].district === district)) {
        delete office.pressuredSource;
        office.disruptedAt = state.shift;
        state.standing.witnessReport = { shift: state.shift, district, disrupted: true };
        log(state, 'oversight', 'Courier contact broken', `Exposure of the ${FORECASTS[origin.type].title} notice disrupted courier approaches in ${districtName(district)}.`, district, origin.caseId);
      }
    }
    if (exposed) {
      // Intake follows the verdict in this shift, so this is the first guarded intake.
      const relayChance = origin.relay ? .2 : .8;
      state.office = { ...office, period: (office?.period ?? 0) + 1,
        favorsRelay: fieldNoise(origin.id + '-transfer', state.seed, state.shift) < relayChance,
        guards: { ...office?.guards, [origin.relay ? 'relay' : 'direct']: state.shift + 11 } };
    }
    if (origin.planted || origin.challenged || origin.check) {
      const fields = {};
      let detail = origin.planted ? 'The Circular Office planted this false notice to draw teams off other work.' : 'The originating desk issued the notice in good faith.';
      if (origin.check) detail += origin.check.missing ? ' The register check found no matching entry.' : ' The register check found a matching entry.';
      if (origin.challenged) {
        const before = state.trust;
        state.trust = clamp(state.trust + (origin.planted ? 6 : -8), 0, 100);
        detail += origin.planted ? ' The challenge exposed the plant.' : ' The desk was wrongly accused.';
        fields.Trust = (state.trust > before ? '+' : '') + (state.trust - before);
      }
      if (exposed) {
        detail += ` Inspectors posted on the ${origin.relay ? 'relay' : 'direct'} route. The Office moved its couriers.`;
        fields['Guard through shift'] = state.shift + 11;
      }
      if (origin.planted && !exposed) {
        const unchecked = records.filter(r => r.planted && !r.exposed).length;
        detail += ' Unchallenged runs leave couriers free to send further copies.';
        fields['Notices reviewed'] = records.length;
        fields['Unexposed plants'] = unchecked;
      } else if (exposed) detail += ' The exposure disrupted the Office’s capacity to issue fresh plants.';
      const trail = origin.trail.map(step => `${districtName(step.district)} (${step.action}, shift ${step.shift})`).join(' → ');
      log(state, 'outcome', FORECASTS[origin.type].title + (origin.planted ? ' · planted notice' : ' · authentic notice'), detail + ' ' + trail, origin.from, origin.caseId, fields);
    }
    delete state.origins[origin.id];
  }
}

function approachSource(state, record) {
  if (!state.office || state.office.disruptedAt === state.shift) return;
  if (state.standing.reviews < 3 || state.trust < 70 || (!record.exposed && record.helped < 3)) return;
  const current = state.directory.people[state.office.pressuredSource];
  if (current && !current.retired) return;
  const eligible = Object.values(state.directory.people).filter(p => !p.retired && !p.compromised && p.cases.length >= 3);
  // A district warning should leave at least two plausible regular witnesses.
  const candidates = eligible.filter(p => eligible.some(other => other.id !== p.id && other.district === p.district));
  if (!candidates.length) return;
  const weights = candidates.map(p => {
    const files = Object.values(p.totals).reduce((sum, t) => sum + t.seen, 0);
    // Beyond twelve extra settled files, further interviews add no more weight.
    return 12 + Math.min(12, files - 3);
  });
  let ticket = draw(state) * weights.reduce((sum, weight) => sum + weight, 0);
  const person = candidates.find((_, index) => {
    ticket -= weights[index];
    return ticket < 0;
  });
  state.office.pressuredSource = person.id;
  state.standing.witnessReport = { shift: state.shift, district: person.district, disrupted: false };
  const detail = `Sources in ${districtName(person.district)} say couriers are going from door to door, asking regular witnesses to sign notices.`;
  state.standing.findings[0].detail += ' ' + detail;
  log(state, 'oversight', 'Couriers approach district witnesses', detail, person.district, undefined,
    { Interventions: record.helped, Exposures: record.exposed });
}

export function advanceShift(previous) {
  if (previous.campaign?.result) return previous;
  const directory = previous.directory ?? startDirectory(previous.seed);
  const state = structuredClone({ ...previous, directory: undefined });
  state.directory = { ...directory, people: { ...directory.people } };
  state.standing ??= startingStanding();
  state.shift++;
  state.report = { reports: [], events: [] };
  state.budget += 7 + Math.floor(state.trust / 25);
  if (state.shift % 4 === 0 && state.trust < 55) state.trust++;

  takeFieldReports(state);
  closeAssessments(state);
  expireCopies(state);
  settleOrigins(state);
  const record = state.standing.docket;
  const finding = reviewDocket(state);
  if (finding) log(state, 'oversight', 'Civic Commission finding', finding, undefined, undefined, state.standing.findings[0].fields);
  if (finding) approachSource(state, record);
  if (!state.standing.cityCharter && cityRemit(state)) {
    state.standing.cityCharter = true;
    log(state, 'oversight', 'City charter granted', 'The Commission authorizes the bureau to open cases across district lines.', undefined, undefined,
      { Trust: state.trust, Reviews: state.standing.reviews, 'Confirmed interventions': state.standing.handled });
  }
  tickOperation(state);
  const campaign = state.campaign;
  if (campaign?.attempt?.deadline <= state.shift) {
    finishOperation(state);
  } else if (campaign?.ready && !campaign.attempt && !state.assessments.length && !state.pending.length && !state.leads.length) {
    const district = circuit(state)[0];
    openForecast(state, district, CITY_REFERRALS[district], true);
  } else findNewCase(state);

  for (const district of DISTRICTS) {
    if (state.report.reports.some((report) => report.districtId === district.id)) continue;
    if ((state.shift + DISTRICT_IDS.indexOf(district.id)) % 3 === 0 && state.assignments[district.id] === 0) continue;
    const updates = BULLETINS[district.id];
    packet(state, district.id, 'District bulletin', nextReading(state, 'bulletin/' + district.id, updates));
  }

  if (!state.report.events.length) {
    const note = state.report.reports.find((item) => item.evidenceId) ?? state.report.reports[0];
    if (note) log(state, 'signal', `Dispatch from ${districtName(note.districtId)}`, note.detail, note.districtId);
  }
  return state;
}

export function assignTeams(state, districtId, delta) {
  if (!Object.hasOwn(state.assignments, districtId) || ![-1, 1].includes(delta)) return state;
  if (delta > 0 ? availableTeams(state) === 0 : state.assignments[districtId] === 0) return state;
  return { ...state, assignments: { ...state.assignments, [districtId]: state.assignments[districtId] + delta } };
}

export function recruitmentCost(state) {
  return state.teams >= 7 ? null : 150 + (state.teams - 4) * 55;
}

export function recruitTeam(state) {
  const cost = recruitmentCost(state);
  if (cost === null || cost > state.budget) return state;
  const next = structuredClone(state);
  next.teams++;
  next.budget -= cost;
  log(next, 'response', 'A field team joins the network', `Recruitment cost ${cost} budget. The team is ready for a district assignment.`);
  return next;
}

export function responseOptions(state, caseId) {
  const assessment = state.assessments.find(({ id }) => id === caseId);
  if (!assessment || assessment.deadline <= state.shift) return [];
  const needsReport = state.standing?.terms === 'supervised'
    && !Object.values(assessment.sourceRatios).some(ratio => ratio > 1);
  return Object.entries(CHOICES).map(([id, standard]) => {
    const restricted = id === 'broad' && needsReport;
    let { label, detail, cost } = standard;
    if (assessment.review) {
      label = { broad: 'Publish the finding', narrow: 'Send a confidential finding', dismiss: 'Close the review' }[id];
      detail = { broad: 'Confirmed · +90 budget, +8 trust. Cleared · −10 trust.',
        narrow: 'Confirmed · +42 budget, +3 trust.', dismiss: 'Missed disruption · −18 budget, −5 trust.' }[id];
    }
    if (isCityCase(assessment.type)) {
      cost *= 2;
      detail = { broad: 'Confirmed · +180 budget, +16 trust. Cleared · −20 trust.',
        narrow: 'Confirmed · +84 budget, +6 trust. Cleared · fee spent.',
        dismiss: 'Missed disruption · −36 budget, −10 trust.' }[id];
    } else if (id === 'narrow' && assessment.watch === 'quay' && state.shift === assessment.opened) {
      cost = 16;
      detail = 'Opening fee · 16. Later fee · 32. Confirmed · +42 budget, +3 trust. Cleared · fee spent.';
    }
    if (restricted) detail += ' Commission requires a supporting report.';
    return { id, label, detail, cost, disabled: restricted || cost > state.budget };
  });
}

export function respond(previous, caseId, optionId) {
  const option = responseOptions(previous, caseId).find(({ id }) => id === optionId);
  if (!option || option.disabled) return previous;
  const state = structuredClone(previous);
  const assessment = state.assessments.find(({ id }) => id === caseId);
  state.budget -= option.cost;
  state.pending.push({ assessment, choice: optionId, shift: state.shift });
  state.assessments = state.assessments.filter(({ id }) => id !== caseId);
  log(state, 'response', option.label, `${districtName(assessment.districtId)} · Outcome due Shift ${assessment.deadline}.`, assessment.districtId);
  return state;
}

// Earlier preview saves gave clinic reviews a separate deadline.
function migrateLinkedCases(previous) {
  const legacy = a => a.notice && a.notice.deadline == null;
  if (!previous.assessments.some(legacy) && !previous.pending.some(p => legacy(p.assessment))
      && !previous.transportLeads?.some(legacy)) return previous;
  const state = structuredClone(previous);
  const cases = [...state.assessments, ...state.pending.map(p => p.assessment)];
  const ferries = new Map(cases.filter(a => a.watch).map(a => [a.id, a.deadline]));
  for (const item of [...cases, ...(state.transportLeads ?? [])].filter(legacy)) {
    item.notice.deadline = ferries.get(item.notice.caseId) ?? state.shift;
    if ((item.transport || item.review === 'rides') && ferries.has(item.notice.caseId)) item.deadline = item.notice.deadline;
  }
  state.assessments = state.assessments.filter(a => !(a.transport || a.review) || a.notice.deadline > state.shift);
  state.transportLeads = (state.transportLeads ?? []).filter(l => l.notice.deadline > state.shift);
  return state;
}

function migrateEvidence(assessment) {
  if (assessment.sourceRatios) return assessment;
  // Reports already filed used the pre-rebalance accuracy when their signals were drawn.
  function legacyRatio(item) {
    const supports = item.score > 0;
    if (item.family === 'patient-dispatcher') return likelihoodRatio(CONTACT_ACCURACY, supports);
    if (item.family === 'terminal-watch') return likelihoodRatio(0.85, supports);
    if (item.family.startsWith('field-')) {
      const index = Number(item.family.slice(6));
      const briefed = Math.abs(item.score) > Math.max(7, 25 - index * 4);
      return likelihoodRatio(briefed ? 0.94 : 0.88, supports);
    }
    return 1;
  }
  const evidence = assessment.evidence.map(item => ({ ...item, ratio: legacyRatio(item) }));
  const sourceRatios = Object.fromEntries(evidence.map(item => [item.family, item.ratio]));
  const updated = { ...assessment, evidence, sourceRatios, prior: (assessment.transport || assessment.review === 'rides') ? 27 : 54 };
  if (assessment.dispatcherReport) {
    const ratio = likelihoodRatio(CONTACT_ACCURACY, assessment.dispatcherReport.score > 0);
    updated.dispatcherReport = { ...assessment.dispatcherReport, ratio };
    sourceRatios['patient-dispatcher'] = ratio;
  }
  updated.confidence = eventConfidence(updated);
  return updated;
}

export function migrateTimeSettings(saved) {
  const previous = migrateLinkedCases(saved);
  function upgradeNotice(n) {
    if (!n || n.review) return n;
    return { ...n, type: 'breakwater', from: 'breakwater', review: 'rides' };
  }
  function upgradeCase(a) {
    const assessment = migrateEvidence(a);
    if (assessment.type) {
      const baseRate = FORECASTS[assessment.type].rate;
      const rate = assessment.review ? (assessment.notice?.parentRate ?? baseRate) * REVIEWS[assessment.review].chance : baseRate;
      const updated = { ...assessment, prior: 100 * rate };
      updated.confidence = eventConfidence(updated);
      return updated;
    }
    return { ...assessment, bulletinFamily: 'bulletin', type: assessment.transport ? 'breakwater' : assessment.districtId,
      review: assessment.transport ? 'rides' : undefined, notice: upgradeNotice(assessment.notice) };
  }
  const liveSpeed = LIVE_SPEEDS.includes(previous.speed) ? previous.speed : previous.liveSpeed;
  return {
    ...previous,
    standing: restoreStanding(previous),
    directory: previous.directory ? restoreVoices(previous.directory) : startDirectory(previous.seed),
    assessments: previous.assessments.map(upgradeCase),
    pending: previous.pending.map(p => ({ ...p, assessment: upgradeCase(p.assessment) })),
    coverage: previous.coverage ?? { dispatcher: previous.contactThrough ?? (previous.clinicContact ? previous.shift + 6 : 0) },
    leads: previous.leads ?? (previous.transportLeads ?? []).map(l => ({ notice: upgradeNotice(l.notice), truth: l.missedRide, covered: l.covered, replacementUsed: l.replacementUsed })),
    liveSpeed: LIVE_SPEEDS.includes(liveSpeed) ? liveSpeed : 1,
    awayEnabled: previous.awayEnabled ?? (previous.speed !== 0),
    awayElapsed: previous.awayElapsed ?? 0,
    archiveBriefs: previous.archiveBriefs ?? 0,
  };
}

export function catchUp(previous, now) {
  const state = migrateTimeSettings(previous);
  const gap = Math.max(0, now - state.savedAt);
  state.savedAt = now;
  if (!state.awayEnabled) return { state, blocks: 0, briefs: 0 };

  const elapsed = state.awayElapsed + Math.min(gap, OFFLINE_LIMIT);
  const blocks = Math.floor(elapsed / AWAY_WORK_MS);
  const briefs = Math.min(blocks, ARCHIVE_BRIEF_LIMIT - state.archiveBriefs);
  state.awayElapsed = elapsed % AWAY_WORK_MS;
  state.archiveBriefs += briefs;
  return { state, blocks, briefs };
}
