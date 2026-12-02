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

const INCIDENTS = {
  breakwater: {
    title: 'Breakwater ferry suspension',
    subject: 'a ferry suspension',
    claim: 'A harbor notice suggests crews are preparing to suspend the late ferry. The notice concerns the last scheduled crossing.',
    confirmed: 'The harbor authority suspended the late ferry.',
    cleared: 'The ferry ran at its advertised time.',
    routine: ['Both morning crossings docked on schedule.', 'The harbor office posted its evening sailings.'],
  },
  'north-ward': {
    title: 'North Ward clinic relocation',
    subject: 'a clinic relocation',
    claim: 'A notice at the clinic points visitors to a second entrance. Residents report that the clinic might be moving for the day.',
    confirmed: 'The clinic relocated appointments to a temporary site.',
    cleared: 'The clinic stayed open at its usual address.',
    routine: ['The clinic published its appointment list.', 'Local service desks opened at their normal hours.'],
  },
  halcyon: {
    title: 'Halcyon hall closure',
    subject: 'a hall closure',
    claim: 'A venue calendar shows a public rehearsal canceled. The district desk is checking whether the whole hall will close.',
    confirmed: 'Halcyon Hall canceled the public program and shut for the day.',
    cleared: 'Halcyon Hall hosted its program as advertised.',
    routine: ['The public hall opened for its afternoon program.', 'The district desk circulated its events calendar.'],
  },
  'crown-hill': {
    title: 'Crown Hill power interruption',
    subject: 'a planned power interruption',
    claim: 'A utility bulletin describes testing at the hill station. A circulating notice says the tests will interrupt power elsewhere.',
    confirmed: 'The hill station’s test interrupted power to local services.',
    cleared: 'The hill station finished testing without interrupting service.',
    routine: ['The utilities desk reported normal local service.', 'The public works office published its maintenance schedule.'],
  },
  twinbridge: {
    title: 'Twinbridge bus detour',
    subject: 'a bus detour',
    claim: 'The council marked out roadworks on the south approach. The bus desk is still listing stops on the bridge.',
    confirmed: 'The south approach closed and buses were diverted.',
    cleared: 'Buses used the bridge without a detour.',
    routine: ['Buses used both bridge approaches this morning.', 'The transport desk checked its posted stop notices.'],
  },
  easthaven: {
    title: 'Easthaven supply delay',
    subject: 'a delivery delay',
    claim: 'Community kitchens report a missing arrival time for their main delivery. The public depot schedule lists the cargo as ready.',
    confirmed: 'The main delivery missed its scheduled arrival.',
    cleared: 'The delivery reached community kitchens on time.',
    routine: ['The food depot posted its delivery schedule.', 'Community kitchens reported that scheduled supplies arrived.'],
  },
};

export const RELIEF_CLERK_COST = 12;
export const CONTACT_COST = 18;
export const CONTACT_SHIFTS = 6;
export const CONTACT_ACCURACY = 0.8;
const FIELD_ACCURACY = { ordinary: 0.75, clinic: 0.88 };
const BRIEFED_ACCURACY = { ordinary: 0.8, clinic: 0.94 };
const WATCH_ACCURACY = 0.70;
const DISRUPTION_RATE = 0.54;
const REPLACEMENT_RATE = 0.5;
const CLINIC_PRIOR = Math.round(100 * DISRUPTION_RATE * (1 - REPLACEMENT_RATE));
const RECOVERY_COST = 18;
const RECOVERY_TRUST_LOSS = 5;
const TRANSPORT = {
  title: 'North Ward patient transport review',
  confirmed: 'Patients missed their clinic ride after the ferry cancellation.',
  cleared: 'Patients reached the clinic.',
};

export function retainClinicContact(state) {
  if (state.contactThrough > state.shift || state.budget < CONTACT_COST) return state;
  return { ...state, contactThrough: state.shift + CONTACT_SHIFTS, budget: state.budget - CONTACT_COST };
}

const CHOICES = {
  narrow: { label: 'Coordinate quietly', cost: 32, detail: 'Reserve backup services with local desks. If the report holds, recover 42 budget and gain 3 trust. If it clears, the reservation still costs 32.' },
  broad: { label: 'Issue broad advisory', cost: 66, detail: 'Warn the district and mobilize backup services. A confirmed report returns 90 budget and gains 8 trust. A false alert costs 10 trust.' },
  dismiss: { label: 'Close without advisory', cost: 0, detail: 'Release the assessment. If the disruption takes place, the network pays 18 for recovery and loses 5 trust.' },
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

function log(state, type, title, detail, districtId, caseId) {
  const entry = { type, title, detail, shift: state.shift, districtId };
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

function confidenceFromEvidence(assessment) {
  let odds = assessment.prior / (100 - assessment.prior);
  for (const ratio of Object.values(assessment.sourceRatios)) odds *= ratio;
  return Math.round(100 * odds / (1 + odds));
}

function evidence(state, assessment, family, source, detail, ratio = 1) {
  const entry = { id: `${assessment.id}-${state.shift}-${family}`, family, source, detail, shift: state.shift, ratio };
  assessment.evidence.push(entry);
  if (assessment.evidence.length > EVIDENCE_LIMIT) assessment.evidence.shift();
  assessment.sourceRatios[family] = ratio;
  assessment.confidence = confidenceFromEvidence(assessment);
  packet(state, assessment.districtId, source, detail, entry.id);
}

function openAssessment(state, districtId, truth, deadline, lead) {
  const incident = lead ? TRANSPORT : INCIDENTS[districtId];
  const assessment = {
    id: `${districtId}-${state.shift}`, districtId, title: incident.title, summary: incident.claim,
    opened: state.shift, deadline, confidence: 50, prior: lead ? CLINIC_PRIOR : DISRUPTION_RATE * 100, sourceRatios: {}, evidence: [], truth,
  };
  if (districtId === 'breakwater') {
    const notice = { id: 'harbor-' + state.shift, shift: state.shift, caseId: assessment.id, deadline };
    assessment.notice = notice;
    assessment.summary += ` Harbor circular · Shift ${notice.shift}.`;
    state.transportLeads ??= [];
    const replacementRide = fieldNoise(notice.id, state.seed, 3) >= 1 - REPLACEMENT_RATE;
    state.transportLeads.push({ notice, covered: state.shift <= state.contactThrough, missedRide: truth && !replacementRide, replacementUsed: truth && replacementRide });
    // The harbor watch rotates between the ferry and the cargo quay every two shifts.
    const atFerry = state.shift % 4 >= 2;
    assessment.watch = atFerry ? 'ferry' : 'quay';
    assessment.title += atFerry ? ' · Terminal watch' : ' · Cargo watch';
    assessment.summary += atFerry
      ? ` The harbor watch is at the terminal. Its independent check is due on Shift ${state.shift + 1}.`
      : ' The watch is covering the cargo quay. Only an assigned field team can check the ferry. A standby launch is cheaper to reserve on the opening shift.';
  }
  if (lead) {
    if (state.pending.some(p => p.assessment.id === assessment.id)) assessment.id += '-transport';
    assessment.transport = true;
    assessment.replacementUsed = lead.replacementUsed;
    assessment.notice = lead.notice;
    assessment.summary = `Did patients miss their ride on the trip named in the Shift ${lead.notice.shift} Breakwater circular? The harbor notice concerns the ferry. Patients could have taken a replacement ride. Review the trip before the clinic closes its file.`;
  }
  state.assessments.push(assessment);
  evidence(state, assessment, assessment.notice?.id ?? 'bulletin', assessment.notice ? 'Breakwater harbor circular' : 'Circulating notice',
    lead ? `Forwarded from Breakwater, Shift ${lead.notice.shift}. The circular raises a possible ferry suspension. It contains no patient attendance record.` : incident.claim);
  evidence(state, assessment, 'desk', 'District schedule', lead ? 'The appointment list has no transport outcome.' : 'The desk attached the regular timetable for reference. It predates the notice.');
  if (lead?.covered) {
    const accurate = fieldNoise(lead.notice.id + '-ride-ledger', lead.notice.shift, 0) < CONTACT_ACCURACY;
    const reportsMissedRide = accurate ? truth : !truth;
    const detail = reportsMissedRide ? 'The provisional ride list marks patients absent.'
      : 'The provisional ride list marks patients present.';
    assessment.dispatcherReport = { detail, ratio: likelihoodRatio(CONTACT_ACCURACY, reportsMissedRide) };
    evidence(state, assessment, 'patient-dispatcher', 'Clinic ride dispatcher', detail, assessment.dispatcherReport.ratio);
  }
  log(state, 'assessment', assessment.title, `Assessment opened. Decision due on Shift ${deadline}.`, districtId);
  return assessment;
}

export function newGame(now = Date.now()) {
  const state = {
    version: 1, shift: 1, speed: 1, liveSpeed: 1, elapsed: 0, savedAt: now, seed: 248693,
    awayEnabled: true, awayElapsed: 0, archiveBriefs: 0,
    contactThrough: 0, budget: 108, trust: 72, teams: 4,
    assignments: { breakwater: 0, 'north-ward': 2, halcyon: 1, 'crown-hill': 0, twinbridge: 0, easthaven: 1 },
    assessments: [], pending: [], history: [], reopenAt: {}, report: { reports: [], events: [] },
  };
  for (const district of ['north-ward', 'crown-hill', 'twinbridge', 'easthaven']) {
    packet(state, district, 'District bulletin', INCIDENTS[district].routine[0]);
  }
  openAssessment(state, 'halcyon', false, 5);
  openAssessment(state, 'breakwater', true, 4);
  state.assessments.sort((first, second) => first.deadline - second.deadline);
  return state;
}

function takeFieldReports(state) {
  let briefAvailable = state.archiveBriefs > 0;
  for (const assessment of state.assessments) {
    const { districtId, truth } = assessment;
    const teams = state.assignments[districtId];
    const incident = INCIDENTS[districtId];

    if (assessment.watch === 'ferry' && state.shift === assessment.opened + 1) {
      const accurate = fieldNoise(assessment.id + '-watch', state.shift, 0) >= 1 - WATCH_ACCURACY;
      const corroborates = accurate ? truth : !truth;
      const detail = corroborates ? 'The terminal officer reports that crews appear to be preparing for a suspension.'
        : 'The terminal officer reports that crews appear to be preparing for boarding.';
      evidence(state, assessment, 'terminal-watch', 'Terminal watch officer', detail, likelihoodRatio(WATCH_ACCURACY, corroborates));
    }

    if (state.shift - assessment.opened > 1) {
      evidence(state, assessment, assessment.notice?.id ?? 'bulletin', 'Local press digest',
        'The morning digest quotes the same notice already on file. It brings no independent confirmation.');
    }

    for (let index = 0; index < teams; index++) {
      const prepared = briefAvailable;
      if (prepared) {
        state.archiveBriefs--;
        briefAvailable = false;
      }
      const reliability = prepared ? BRIEFED_ACCURACY : FIELD_ACCURACY;
      const accuracy = assessment.transport ? reliability.clinic : reliability.ordinary;
      const correct = fieldNoise(assessment.id, state.shift, index) >= 1 - accuracy;
      const signal = correct ? truth : !truth;
      const source = `Field desk ${String.fromCharCode(65 + index)}`;
      const detail = assessment.transport
        ? (signal ? 'A district interview reports missed clinic rides on that trip.' : 'A district interview reports the travelers reached the clinic.')
        : signal
        ? `A district contact reports signs of ${incident.subject}.`
        : `An independent district contact checked local arrangements and found no evidence of ${incident.subject}.`;
      evidence(state, assessment, `field-${index}`, source,
        prepared ? `${detail} An archive brief supported the check.` : detail, likelihoodRatio(accuracy, signal));
    }
  }
}

function resolution(state, assessment, choice) {
  const { districtId, truth } = assessment;
  const incident = assessment.transport ? TRANSPORT : INCIDENTS[districtId];
  let funding = 0;
  let trust = 0;
  let explanation;
  if (choice === 'broad') {
    funding = truth ? 90 : 0;
    trust = truth ? 8 : -10;
    explanation = truth ? 'The public advisory put backup services in place before the disruption.' : 'The public advisory sent people looking for backup services they never needed.';
  } else if (choice === 'narrow') {
    funding = truth ? 42 : 0;
    trust = truth ? 3 : 0;
    explanation = truth ? 'Advance coordination kept essential services running.' : 'The district released the unused reservation. The public schedule stayed in place.';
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

  if (assessment.transport) {
    explanation = choice === 'broad' ? 'The bureau published its finding for the trip review.'
      : choice === 'narrow' ? 'The bureau sent its finding to the clinic.'
      : 'The clinic closed its review using the evidence on file.';
  }
  const initialTrust = state.trust;
  state.budget = Math.max(0, state.budget + funding);
  state.trust = clamp(state.trust + trust, 0, 100);
  state.reopenAt[districtId] = state.shift + 3;
  const funds = funding > 0 ? ` +${funding} budget.` : funding < 0 ? ` Recovery cost ${Math.abs(funding)} budget.` : '';
  const influence = state.trust !== initialTrust ? ` Trust ${state.trust > initialTrust ? '+' : '−'}${Math.abs(state.trust - initialTrust)}.` : '';
  const finding = assessment.transport && assessment.replacementUsed
    ? 'Patients reached the clinic on a replacement ride.' : truth ? incident.confirmed : incident.cleared;
  log(state, 'outcome', `${districtName(districtId)}: ${truth ? 'disruption confirmed' : 'report cleared'}`,
    `${finding} ${explanation}${funds}${influence}`, districtId, assessment.id);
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

function openWaitingLead(state) {
  const lead = state.transportLeads.shift();
  return openAssessment(state, 'north-ward', lead.missedRide, lead.notice.deadline, lead);
}

export function reliefClerkBlock(state) {
  const lead = state.transportLeads?.[0];
  if (!lead || lead.notice.deadline <= state.shift) return 'The review window has closed.';
  if (lead.notice.deadline === state.shift + 1) return 'Too late to hire: the next field reports arrive at the verdict.';
  if (lead.notice.shift >= state.shift) return 'North Ward checks for a free desk next shift.';
  if (state.assessments.some(a => a.districtId === 'north-ward')) return 'Respond to the open North Ward case to release its investigator.';
  if (state.assessments.length >= 4) return 'Respond to an open case to free one of the four investigation slots.';
  if (state.budget < RELIEF_CLERK_COST) return 'There is too little budget to hire a relief clerk.';
  return '';
}

export function hireReliefClerk(previous, noticeId) {
  if (previous.transportLeads?.[0]?.notice.id !== noticeId || reliefClerkBlock(previous)) return previous;
  const state = structuredClone(previous);
  state.budget -= RELIEF_CLERK_COST;
  const review = openWaitingLead(state);
  log(state, 'response', 'Relief clerk opened the clinic desk', `The clerk handled the paperwork for ${RELIEF_CLERK_COST} budget. The trip review closes on Shift ${review.deadline}.`, 'north-ward', review.id);
  return state;
}

function findNewCase(state) {
  while (state.transportLeads?.length && state.transportLeads[0].notice.deadline <= state.shift) {
    const { notice, missedRide } = state.transportLeads.shift();
    let finding = 'Patients reached the clinic. No recovery was needed.';
    if (missedRide) {
      const trustLost = Math.min(state.trust, RECOVERY_TRUST_LOSS);
      state.budget = Math.max(0, state.budget - RECOVERY_COST);
      state.trust -= trustLost;
      finding = `Patients missed their ride. Recovery cost ${RECOVERY_COST} budget. Trust −${trustLost}.`;
    }
    log(state, 'outcome', 'Clinic lead expired', `North Ward did not review the Shift ${notice.shift} circular. ${finding}`, 'north-ward');
  }

  if (state.assessments.length >= 4) return;
  const pendingDistricts = state.pending.map(({ assessment }) => assessment.districtId);
  const available = DISTRICT_IDS.filter((id) => (state.reopenAt[id] ?? 0) <= state.shift
    && !pendingDistricts.includes(id) && !state.assessments.some((item) => item.districtId === id));
  if (!available.length) return;
  const lead = state.transportLeads?.[0];
  if (lead && lead.notice.shift < state.shift && available.includes('north-ward')) {
    openWaitingLead(state);
    return;
  }
  if (state.shift % 2 !== 0 && state.assessments.length >= 2) return;
  const district = available[Math.floor(draw(state) * available.length)];
  const disrupted = draw(state) < DISRUPTION_RATE;
  const deadline = state.shift + (draw(state) < 0.45 ? 3 : 4);
  openAssessment(state, district, disrupted, deadline);
}

export function advanceShift(previous) {
  const state = structuredClone(previous);
  state.shift++;
  state.report = { reports: [], events: [] };
  state.budget += 7 + Math.floor(state.trust / 25);
  if (state.shift % 4 === 0 && state.trust < 55) state.trust++;

  takeFieldReports(state);
  closeAssessments(state);
  findNewCase(state);

  for (const district of DISTRICTS) {
    if (state.report.reports.some((report) => report.districtId === district.id)) continue;
    if ((state.shift + DISTRICT_IDS.indexOf(district.id)) % 3 === 0 && state.assignments[district.id] === 0) continue;
    const updates = INCIDENTS[district.id].routine;
    packet(state, district.id, 'District bulletin', updates[state.shift % updates.length]);
  }

  if (!state.report.events.length) {
    const note = state.report.reports.find((item) => item.evidenceId) ?? state.report.reports[0];
    log(state, 'signal', `Dispatch from ${districtName(note.districtId)}`, note.detail, note.districtId);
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
  return Object.entries(CHOICES).map(([id, standard]) => {
    if (assessment.transport) {
      const labels = { broad: 'Publish a missed-ride finding', narrow: 'Send a confidential finding', dismiss: 'Close the trip review' };
      const details = { broad: 'A confirmed finding returns 90 budget and gains 8 trust. A false finding costs 10 trust.',
        narrow: 'A confirmed finding returns 42 budget and gains 3 trust.', dismiss: 'An overlooked missed ride costs 18 budget and 5 trust.' };
      return { ...standard, id, label: labels[id], detail: details[id], disabled: standard.cost > state.budget };
    }
    const earlyReservation = id === 'narrow' && assessment.watch === 'quay' && state.shift === assessment.opened;
    const option = earlyReservation ? { ...standard, cost: 16,
      detail: 'Reserve the launch for 16 this shift. A confirmed suspension returns 42 budget and gains 3 trust. A false report costs the reservation. From next shift the usual price is 32.' } : standard;
    return { id, ...option, disabled: option.cost > state.budget };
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
    if (item.transport && ferries.has(item.notice.caseId)) item.deadline = item.notice.deadline;
  }
  state.assessments = state.assessments.filter(a => !a.transport || a.notice.deadline > state.shift);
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
  const updated = { ...assessment, evidence, sourceRatios, prior: assessment.transport ? CLINIC_PRIOR : 100 * DISRUPTION_RATE };
  if (assessment.dispatcherReport) {
    const ratio = likelihoodRatio(CONTACT_ACCURACY, assessment.dispatcherReport.score > 0);
    updated.dispatcherReport = { ...assessment.dispatcherReport, ratio };
    sourceRatios['patient-dispatcher'] = ratio;
  }
  updated.confidence = confidenceFromEvidence(updated);
  return updated;
}

export function migrateTimeSettings(saved) {
  const previous = migrateLinkedCases(saved);
  const liveSpeed = LIVE_SPEEDS.includes(previous.speed) ? previous.speed : previous.liveSpeed;
  return {
    ...previous,
    assessments: previous.assessments.map(migrateEvidence),
    pending: previous.pending.map(p => ({ ...p, assessment: migrateEvidence(p.assessment) })),
    contactThrough: previous.contactThrough ?? (previous.clinicContact ? previous.shift + CONTACT_SHIFTS : 0),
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
