import test from 'node:test';
import assert from 'node:assert/strict';

import {
  migrateTimeSettings, hireReliefClerk, RELIEF_CLERK_COST, retainClinicContact, CONTACT_COST, CONTACT_SHIFTS, ARCHIVE_BRIEF_LIMIT, AWAY_WORK_MS, OFFLINE_LIMIT, DISTRICTS, newGame, advanceShift,
  assignTeams, availableTeams, responseOptions, respond, catchUp, recruitTeam, recruitmentCost,
} from '../src/sim.js';

function posterior(prior, ratio) {
  return Math.round(100 * prior * ratio / (100 - prior + prior * ratio));
}

const firstCase = 'breakwater-1';
const falseCase = 'halcyon-1';

function until(state, shift) {
  while (state.shift < shift) state = advanceShift(state);
  return state;
}

function moveTeam(state, from, to) {
  return assignTeams(assignTeams(state, from, -1), to, 1);
}

function assessment(state, id) {
  return state.assessments.find((item) => item.id === id);
}

test('launch includes reports from the entire region and a genuinely mixed assessment', () => {
  const state = newGame(0);
  assert.equal(state.shift, 1);
  assert.deepEqual(new Set(state.report.reports.map((report) => report.districtId)), new Set(DISTRICTS.map(({ id }) => id)));
  assert.equal(assessment(state, firstCase).confidence, 54);
  assert.equal(assessment(state, firstCase).deadline, 4);
  assert.deepEqual(state, newGame(0));
});

test('only independent desk observations move confidence, and teams have to come from somewhere', () => {
  const start = newGame(0);
  assert.equal(availableTeams(start), 0);
  assert.equal(assignTeams(start, 'breakwater', 1), start);
  const oneDesk = moveTeam(start, 'north-ward', 'breakwater');
  const twoDesks = moveTeam(oneDesk, 'north-ward', 'breakwater');
  const noEvidence = until(start, 3);
  const observed = advanceShift(oneDesk);
  const corroborated = advanceShift(twoDesks);
  assert.equal(assessment(noEvidence, firstCase).confidence, 54);
  assert.ok(assessment(noEvidence, firstCase).evidence.some((item) => item.source === 'Local press digest'));
  assert.equal(assessment(observed, firstCase).confidence, 78);
  assert.equal(assessment(corroborated, firstCase).confidence, 91);
  assert.equal(assessment(observed, falseCase).confidence, 78); // This source misreads the opening hall case.
  assert.ok(observed.report.reports.some((report) => report.districtId === 'breakwater' && report.evidenceId));
  assert.deepEqual(observed.assessments.map(({ id, deadline, truth }) => ({ id, deadline, truth })),
    corroborated.assessments.map(({ id, deadline, truth }) => ({ id, deadline, truth })));
});

test('leaving a case open permits local coordination only if enough evidence arrives', () => {
  const initial = newGame(0);
  const unfollowed = until(initial, 4);
  const followed = until(moveTeam(initial, 'north-ward', 'breakwater'), 4);
  assert.equal(unfollowed.trust, initial.trust - 5);
  assert.equal(followed.trust, initial.trust + 1);
  assert.ok(followed.budget > unfollowed.budget);
  assert.match(followed.report.events.find((item) => item.type === 'outcome').detail, /limited backup/);
  assert.equal(assessment(followed, firstCase), undefined);
});

test('recruitment spends response funding and adds a permanent unassigned team', () => {
  const opening = newGame(0);
  assert.equal(recruitTeam(opening), opening);
  const funded = { ...opening, budget: 700 };
  const expanded = recruitTeam(funded);
  assert.equal(expanded.budget, funded.budget - 150);
  assert.equal(availableTeams(expanded), 1);
  assert.equal(recruitmentCost(expanded), 205);
  assert.equal(advanceShift(expanded).teams, 5);
  const atCap = recruitTeam(recruitTeam(expanded));
  assert.equal(atCap.teams, 7);
  assert.equal(recruitmentCost(atCap), null);
  assert.equal(recruitTeam(atCap), atCap);
});

test('early responses commit budget and receive their real outcomes at the deadline', () => {
  const initial = newGame(0);
  const quiet = respond(initial, firstCase, 'narrow');
  const broad = respond(initial, firstCase, 'broad');
  assert.equal(quiet.budget, initial.budget - 16);
  assert.equal(broad.budget, initial.budget - 66);
  assert.equal(initial.trust, broad.trust);
  assert.equal(responseOptions(broad, firstCase).length, 0);
  assert.equal(respond(broad, firstCase, 'narrow'), broad);
  assert.equal(until(broad, 3).history.some((entry) => entry.type === 'outcome' && entry.districtId === 'breakwater'), false);
  assert.equal(until(quiet, 4).trust, initial.trust + 3);
  assert.equal(until(broad, 4).trust, initial.trust + 8);

  const publishedFalse = until(respond(initial, falseCase, 'broad'), 5);
  const quietFalse = until(respond(initial, falseCase, 'narrow'), 5);
  assert.equal(publishedFalse.trust, quietFalse.trust - 10);
  assert.match(publishedFalse.history.find((entry) => entry.type === 'outcome' && entry.districtId === 'halcyon').title, /cleared/);
  assert.equal(respond({ ...initial, budget: 2 }, firstCase, 'broad').budget, 2);
});

test('the network continues filing and resolving cases with bounded archives', () => {
  const state = until(newGame(0), 140);
  const resolvedDistricts = new Set(state.history.filter((entry) => entry.type === 'outcome').map((entry) => entry.districtId));
  assert.ok(resolvedDistricts.size >= 4);
  assert.ok(state.history.length <= 72);
  assert.ok(state.assessments.every((item) => item.deadline > state.shift && item.evidence.length <= 16));
  assert.ok(state.report.reports.length);
  assert.ok(state.budget >= 0);
  assert.ok(state.trust >= 0 && state.trust <= 100);
});

test('away work earns briefs at the same wall-clock rate at every live speed, including pause', () => {
  const initial = respond(newGame(0), falseCase, 'narrow');
  for (const speed of [0, 1, 4, 10]) {
    const playing = { ...initial, speed, elapsed: 300 };
    const now = 3 * AWAY_WORK_MS + 200;
    const away = catchUp(playing, now);
    assert.equal(away.blocks, 3);
    assert.equal(away.briefs, 3);
    assert.deepEqual(away.state, {
      ...playing, savedAt: now, liveSpeed: speed || 1,
      awayElapsed: 200, archiveBriefs: 3,
    });
  }
});

test('legacy saves keep their pause intention and new games enable independent away work', () => {
  const { awayEnabled, awayElapsed, archiveBriefs, liveSpeed, ...legacy } = newGame(0);
  const paused = catchUp({ ...legacy, speed: 0 }, AWAY_WORK_MS);
  assert.equal(paused.state.awayEnabled, false);
  assert.equal(paused.briefs, 0);
  const running = catchUp({ ...legacy, speed: 4 }, AWAY_WORK_MS);
  assert.equal(running.state.awayEnabled, true);
  assert.equal(running.state.liveSpeed, 4);
  assert.equal(running.briefs, 1);
  assert.equal(awayEnabled, true);
  assert.equal(catchUp({ ...newGame(0), speed: 0 }, AWAY_WORK_MS).briefs, 1);
});

test('away work keeps partial progress, respects its toggle, and caps each absence and storage', () => {
  const first = catchUp(newGame(0), AWAY_WORK_MS - 10);
  assert.equal(first.briefs, 0);
  assert.equal(first.state.awayElapsed, AWAY_WORK_MS - 10);

  const disabled = catchUp({ ...first.state, awayEnabled: false }, 4 * AWAY_WORK_MS);
  assert.equal(disabled.briefs, 0);
  assert.equal(disabled.state.awayElapsed, AWAY_WORK_MS - 10);

  const next = catchUp({ ...disabled.state, awayEnabled: true }, disabled.state.savedAt + 15);
  assert.equal(next.briefs, 1);
  assert.equal(next.state.awayElapsed, 5);

  const capped = catchUp(next.state, next.state.savedAt + OFFLINE_LIMIT * 2);
  assert.equal(capped.blocks, OFFLINE_LIMIT / AWAY_WORK_MS);
  assert.equal(capped.briefs, ARCHIVE_BRIEF_LIMIT - 1);
  assert.equal(capped.state.archiveBriefs, ARCHIVE_BRIEF_LIMIT);
  assert.equal(capped.state.awayElapsed, 5);

  const stillFull = catchUp(capped.state, capped.state.savedAt + AWAY_WORK_MS);
  assert.equal(stillFull.blocks, 1);
  assert.equal(stillFull.briefs, 0);
  assert.equal(catchUp(stillFull.state, stillFull.state.savedAt).blocks, 0);
});

test('one archive brief strengthens a field report per live shift', () => {
  const start = moveTeam(newGame(0), 'north-ward', 'breakwater');
  const prepared = catchUp(start, 3 * AWAY_WORK_MS).state;
  assert.equal(assessment(prepared, firstCase).confidence, assessment(start, firstCase).confidence);
  const ordinary = advanceShift(start);
  const supported = advanceShift(prepared);
  assert.equal(supported.archiveBriefs, 2);
  assert.equal(assessment(supported, firstCase).confidence, 82);
  assert.equal(assessment(supported, falseCase).confidence, assessment(ordinary, falseCase).confidence);
  assert.match(supported.report.reports.find(({ evidenceId }) => evidenceId?.includes('breakwater-1-2-field-0')).detail, /archive brief/);
});

test('the cargo watch has an opening reservation and requires a team for independent evidence', () => {
  const state = newGame(0);
  assert.equal(assessment(state, firstCase).watch, 'quay');
  const narrow = (s) => responseOptions(s, firstCase).find(({ id }) => id === 'narrow');
  assert.equal(narrow({ ...state, budget: 15 }).disabled, true);
  assert.equal(narrow({ ...state, budget: 16 }).disabled, false);
  assert.equal(narrow(advanceShift(state)).cost, 32);
  const legacy = structuredClone(state);
  delete assessment(legacy, firstCase).watch;
  assert.equal(narrow(legacy).cost, 32);
  assert.equal(assessment(advanceShift(state), firstCase).confidence, 54);
});

test('terminal watch files one independent report before the ferry deadline without player teams', () => {
  let state = newGame(0);
  while (state.shift < 2000 && !state.assessments.some((a) => a.watch === 'ferry' && a.opened === state.shift)) {
    state = advanceShift(state);
  }
  const ferry = state.assessments.find((a) => a.watch === 'ferry' && a.opened === state.shift);
  assert.ok(ferry);
  assert.equal(state.assignments.breakwater, 0);
  const next = advanceShift(state);
  const observed = assessment(next, ferry.id);
  assert.ok(next.shift < observed.deadline);
  assert.equal(observed.confidence, posterior(ferry.prior, observed.evidence.at(-1).ratio > 1 ? 7/3 : 3/7));
  const following = assessment(advanceShift(next), ferry.id);
  assert.equal(following.evidence.filter(({ family }) => family === 'terminal-watch').length, 1);
  assert.equal(following.confidence, observed.confidence);
  assert.equal(responseOptions(state, ferry.id).find(({ id }) => id === 'narrow').cost, 32);
});

test('each ferry circular queues one dated lead regardless of the ferry or patient outcome', () => {
  let state = newGame(0);
  const outcomes = new Set();
  for (let i = 0; i < 400; i++) {
    for (const ferry of state.assessments.filter(a => a.watch && a.opened === state.shift)) {
      const leads = state.leads.filter(l => l.notice.caseId === ferry.id);
      assert.equal(leads.length, 1);
      const [lead] = leads;
      assert.equal(lead.notice.id, ferry.evidence[0].family);
      assert.equal(lead.notice.shift, state.shift);
      assert.ok(ferry.truth || !lead.truth);
      outcomes.add([ferry.truth, lead.truth].join('/'));
    }
    state = advanceShift(state);
  }
  assert.deepEqual(outcomes, new Set(['false/false', 'true/false', 'true/true']));
});

test('a busy clinic can lose a lead, including after a save with the ferry response pending', () => {
  let state = newGame(0);
  state.reopenAt['north-ward'] = 5;
  state = respond(state, firstCase, 'narrow');
  state = until(state, 3);
  assert.equal(state.leads[0].notice.caseId, firstCase);
  state = advanceShift(JSON.parse(JSON.stringify(state)));
  assert.equal(state.leads.filter(l => l.notice.caseId === firstCase).length, 0);
  assert.ok(state.history.some(e => e.title === 'North Ward patient transport review expired'));
  assert.ok(!until(state, 5).assessments.some(a => a.review === 'rides' && a.notice.caseId === firstCase));
});

test('a missed ride incurs recovery once on expiry, while a completed ride carries no penalty', () => {
  let state = newGame(0);
  state.reopenAt['north-ward'] = 8;
  state = until(state, 3);
  const expire = missedRide => {
    const fork = structuredClone(state);
    fork.leads[0].truth = missedRide;
    return advanceShift(fork);
  };
  const missed = expire(true);
  const arrived = expire(false);
  assert.equal(missed.budget, arrived.budget - 18);
  assert.equal(missed.trust, arrived.trust - 5);
  assert.deepEqual(missed.reopenAt, arrived.reopenAt);
  assert.match(missed.report.events.find(e => e.title === 'North Ward patient transport review expired').detail, /Patients missed their clinic ride/);
  assert.ok(!advanceShift(missed).report.events.some(e => e.title === 'North Ward patient transport review expired'));
});

test('the same blocked circular can expire or open for a fee before its verdict', () => {
  let state = newGame(0);
  state.reopenAt['north-ward'] = 5;
  const notice = state.leads[0].notice;
  assert.equal(hireReliefClerk(state, notice.id), state);
  state = until(state, notice.deadline - 2);
  const late = advanceShift(state);
  assert.equal(hireReliefClerk(late, notice.id), late);
  assert.ok(advanceShift(late).history.some(e => e.title === 'North Ward patient transport review expired'));
  const poor = { ...state, budget: RELIEF_CLERK_COST - 1 };
  assert.equal(hireReliefClerk(poor, notice.id), poor);
  assert.equal(hireReliefClerk(state, 'old-circular'), state);
  const paid = hireReliefClerk(state, notice.id);
  assert.equal(paid.budget, state.budget - RELIEF_CLERK_COST);
  assert.equal(hireReliefClerk(paid, notice.id), paid);
  const trip = paid.assessments.find(a => a.review === 'rides');
  assert.equal(trip.deadline, notice.deadline);
  assert.equal(trip.evidence[0].family, notice.id);
  const settled = until(JSON.parse(JSON.stringify(paid)), notice.deadline);
  assert.ok(settled.history.some(e => e.type === 'outcome' && e.caseId === trip.id));
  assert.ok(!settled.history.some(e => e.title === 'North Ward patient transport review expired'));
});

test('triaging a routine North Ward case keeps its response and original verdict date', () => {
  let state = newGame(0);
  for (let i = 0; i < 2500; i++) {
    state = advanceShift(state);
    const lead = state.leads.find(l => l.notice.review === 'rides');
    const routine = state.assessments.find(a => a.districtId === 'north-ward' && !a.review);
    if (!routine || !lead || lead.notice.shift === state.shift || lead.notice.deadline <= state.shift + 1) continue;
    assert.equal(hireReliefClerk(state, lead.notice.id), state);
    const committed = respond(state, routine.id, 'narrow');
    const opened = hireReliefClerk(committed, lead.notice.id);
    assert.ok(opened.assessments.some(a => a.review === 'rides' && a.notice.id === lead.notice.id));
    assert.deepEqual(opened.pending, committed.pending);
    const atDeadline = until(opened, routine.deadline);
    assert.ok(atDeadline.history.some(e => e.caseId === routine.id && e.type === 'outcome' && e.shift === routine.deadline));
    return;
  }
  assert.fail('expected a blocked North Ward case in the default campaign');
});

test('the notice reaches a free clinic while the original ferry is still open', () => {
  const opening = newGame(0);
  const next = advanceShift(opening);
  const ferry = assessment(next, firstCase);
  const clinic = next.assessments.find(a => a.review === 'rides');
  assert.ok(ferry && clinic);
  assert.equal(clinic.notice.caseId, ferry.id);
  assert.equal(clinic.opened, ferry.opened + 1);
  assert.equal(clinic.evidence[0].family, ferry.evidence[0].family);
  assert.equal(clinic.confidence, 27);
  const old = structuredClone(next);
  delete assessment(old, clinic.id).sourceRatios;
  Object.assign(assessment(old, clinic.id), { prior: 47, confidence: 47 });
  assert.equal(assessment(migrateTimeSettings(old), clinic.id).confidence, 27);
});

test('clinic odds reflect one or two independent 88% interviews and opposing interviews cancel', () => {
  let state = newGame(0);
  const seen = new Set();
  for (let shift = 0; shift < 3000 && seen.size < 3; shift++) {
    state = advanceShift(state);
    const clinic = state.assessments.find(a => a.review === 'rides' && a.opened === state.shift && a.deadline > state.shift + 1);
    if (!clinic) continue;
    const oneDesk = assignTeams(state, 'north-ward', -1);
    const single = assessment(advanceShift(oneDesk), clinic.id);
    const pair = assessment(advanceShift(state), clinic.id);
    const first = pair.sourceRatios['field-0'] > 1;
    const second = pair.sourceRatios['field-1'] > 1;
    assert.equal(single.confidence, posterior(clinic.prior, first ? 88/12 : 12/88));
    const positives = Number(first) + Number(second);
    assert.equal(pair.confidence, posterior(clinic.prior, (88/12) ** (2 * positives - 2)));
    seen.add(positives);
  }
  assert.deepEqual(seen, new Set([0, 1, 2]));
});

test('an additive save restores only the latest report per family and preserves its dispatcher reading', () => {
  const saved = advanceShift(newGame(0));
  const clinic = saved.assessments.find(a => a.review === 'rides');
  delete clinic.sourceRatios;
  clinic.evidence = [
    { family: 'field-0', score: -25 },
    { family: 'field-0', score: 33 },
    { family: 'field-1', score: -21 },
    { family: clinic.notice.id, score: 0 },
  ];
  clinic.dispatcherReport = { detail: 'Saved dispatcher report', score: 18 };
  const migrated = migrateTimeSettings(saved);
  // Prior odds × briefed positive × ordinary negative × dispatcher positive.
  const expectedOdds = 27 / 73 * (94 / 6) * (12 / 88) * 4;
  assert.equal(assessment(migrated, clinic.id).confidence, Math.round(100 * expectedOdds / (1 + expectedOdds)));
  assert.deepEqual(migrateTimeSettings(migrated), migrated);
});

test('dispatcher coverage expires on live shifts and errors can favor either outcome', () => {
  let state = newGame(0);
  state.assignments['north-ward'] = 0;
  const booking = retainClinicContact(state);
  assert.equal(booking.coverage.dispatcher, state.shift + CONTACT_SHIFTS);
  assert.equal(retainClinicContact(booking), booking);
  state = until(booking, booking.coverage.dispatcher);
  assert.equal(state.coverage.dispatcher, catchUp(state, state.savedAt + OFFLINE_LIMIT).state.coverage.dispatcher);
  assert.equal(advanceShift(state).budget, advanceShift({...state, coverage: {}}).budget);
  assert.equal(retainClinicContact(state).budget, state.budget - CONTACT_COST);

  const results = new Set();
  let sampled = 0;
  for (let i = 0; i < 3000; i++) {
    if (state.shift >= state.coverage.dispatcher) state = retainClinicContact(state);
    state = advanceShift(state);
    for (const a of state.assessments.filter(a => a.review === 'rides' && a.opened === state.shift && a.sourceRatios['patient-dispatcher'])) {
      assert.equal(a.confidence, posterior(a.prior, a.sourceRatios['patient-dispatcher'] > 1 ? 4 : 1/4));
      results.add([a.truth, a.sourceRatios['patient-dispatcher'] > 1].join('/'));
      sampled++;
    }
    if (results.size === 4 && sampled >= 40) break;
  }
  assert.equal(results.size, 4);
});

test('booking on the notice shift or the clinic opening shift cannot buy that trip’s ledger', () => {
  const opening = newGame(0);
  for (const booked of [retainClinicContact(opening), retainClinicContact(advanceShift(opening))]) {
    const next = until(booked, 3);
    assert.equal(next.assessments.find(a => a.review === 'rides').sourceRatios['patient-dispatcher'], undefined);
  }
});

test('a covered circular retains its reading when the desk opens after the term ends', () => {
  let s = newGame(0);
  // A term ending this shift was in force when the source notice was stamped.
  while (s.shift < 3000) {
    s.coverage.dispatcher = s.shift + 1;
    s = advanceShift(s);
    const lead = s.leads.find(l => l.notice.review === 'rides' && l.notice.shift === s.coverage.dispatcher);
    if (!lead) continue;
    assert.equal(lead.covered, true);
    const after = until(JSON.parse(JSON.stringify(s)), lead.notice.deadline - 1);
    const trip = after.assessments.find(a => a.review && a.notice.id === lead.notice.id);
    if (!trip) continue;
    assert.ok(trip.sourceRatios['patient-dispatcher']);
    assert.equal(trip.deadline, lead.notice.deadline);
    return;
  }
  assert.fail('expected a dispatcher reading after coverage ended');
});

test('over 200 shifts every actionable clinic review closes by its ferry verdict', () => {
  let s = newGame(0);
  let reviewed = 0;
  for (let i = 0; i < 200; i++) {
    for (const clinic of s.assessments.filter(a => a.review === 'rides')) {
      const ferry = s.assessments.find(a => a.id === clinic.notice.caseId);
      assert.ok(ferry);
      assert.equal(clinic.deadline, ferry.deadline);
      assert.ok(!s.history.some(e => e.type === 'outcome' && e.caseId === ferry.id));
      if (clinic.opened === s.shift) reviewed++;
    }
    s = advanceShift(s);
  }
  assert.ok(reviewed > 0);
});

test('reloading an earlier preview aligns open clinic deadlines and clears already-resolved leads', () => {
  const older = advanceShift(newGame(0));
  const trip = older.assessments.find(a => a.review === 'rides');
  delete trip.notice.deadline;
  trip.deadline = 6;
  const resumed = catchUp(older, older.savedAt).state;
  assert.equal(resumed.assessments.find(a => a.review === 'rides').deadline, 4);
  older.assessments = older.assessments.filter(a => !a.watch);
  delete older.leads;
  older.transportLeads = [{ notice: { ...trip.notice } }];
  const settled = catchUp(older, older.savedAt).state;
  assert.equal(settled.assessments.some(a => a.review === 'rides'), false);
  assert.deepEqual(settled.transportLeads, []);
});
