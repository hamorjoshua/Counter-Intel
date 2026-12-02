import assert from 'node:assert/strict';
import test from 'node:test';
import { dispatchDesks, dispatchOdds } from '../src/routing.js';
import { advanceShift, bookContact, hireReliefClerk, migrateTimeSettings, newGame, respond } from '../src/sim.js';
import { CONTACTS, DISTRICT_TYPES, FORECASTS, REVIEWS } from '../src/incidents.js';

test('every route forwards one neutral notice for all three possible pairs of outcomes', () => {
  const outcomes = new Map(Object.keys(REVIEWS).map(key => [key, new Set()]));
  const reviewed = new Set();
  for (let seed = 1; seed <= 12; seed++) {
    let state = newGame(0);
    state.seed = Math.imul(seed, 2654435761) >>> 0;
    for (let shift = 1; shift <= 200; shift++) {
      assert.ok(state.assessments.length <= 4);
      for (const file of state.assessments) {
        if (!file.notice) continue;
        const n = file.notice;
        const target = REVIEWS[n.review];
        assert.equal(file.deadline, n.deadline);
        assert.equal(file.sourceRatios[n.rootId ?? n.id], 1);
        if (file.review) {
          assert.ok(file.deadline - file.opened >= 2);
          reviewed.add(file.review);
          assert.equal(file.districtId, target.district);
          assert.equal(file.prior, (n.parentRate ?? FORECASTS[n.type].rate) * target.chance * 100);
          assert.ok(state.assessments.some(a => a.id === n.caseId));
          assert.ok(!state.history.some(e => e.caseId === n.caseId && e.type === 'outcome'));
        } else if (file.opened === shift) {
          const matches = state.leads.filter(l => l.notice.caseId === file.id);
          assert.equal(matches.length, 1);
          const [lead] = matches;
          assert.deepEqual(lead.notice, n);
          assert.ok(!lead.truth || file.truth);
          outcomes.get(n.review).add([file.truth, lead.truth].join('/'));
        }
      }
      state = advanceShift(state);
    }
  }
  for (const values of outcomes.values()) assert.deepEqual(values, new Set(['false/false', 'true/false', 'true/true']));
  assert.equal(reviewed.size, outcomes.size);
  for (const [district, types] of Object.entries(DISTRICT_TYPES)) {
    assert.ok(types.some(type => FORECASTS[type].link));
    assert.ok([...reviewed].some(key => REVIEWS[key].district === district));
  }
});

test('intake skips a blocked district and a clerk can open its specific notice after reload', () => {
  let state = newGame(0);
  const ferry = state.leads[0];
  state.reopenAt['north-ward'] = 6;
  const bread = { ...ferry, notice: { id: 'notice-road', caseId: 'road', shift: 1, deadline: 5, from: 'twinbridge', type: 'twinbridge', review: 'bread' } };
  state.leads.push(bread);
  state = advanceShift(state);
  assert.ok(state.assessments.some(a => a.review === 'bread'));
  assert.deepEqual(state.leads.map(l => l.notice.id), [ferry.notice.id]);
  state = migrateTimeSettings(JSON.parse(JSON.stringify(state)));
  const paid = hireReliefClerk(state, ferry.notice.id);
  assert.equal(paid.assessments.length, 4);
  assert.equal(paid.budget, state.budget - 12);
  assert.equal(hireReliefClerk(paid, ferry.notice.id), paid);
});

test('porter stamps only advance-covered notices and can misread a receipt in either direction', () => {
  let state = newGame(0);
  const seen = new Set();
  for (let i = 0; i < 10000 && seen.size < 4; i++) {
    if (state.shift >= (state.coverage.porter ?? 0)) state = bookContact(state, 'porter');
    state = advanceShift(state);
    const lead = state.leads.find(l => l.notice.review === 'bread' && l.notice.shift === state.shift);
    if (lead) {
      assert.ok(lead.covered);
      const late = structuredClone(state);
      late.coverage = {};
      late.leads.find(l => l.notice.id === lead.notice.id).covered = false;
      assert.ok(!bookContact(late, 'porter').leads.find(l => l.notice.id === lead.notice.id).covered);
    }
    const file = state.assessments.find(a => a.review === 'bread' && a.opened === state.shift);
    if (!file) continue;
    const ratio = file.sourceRatios[CONTACTS.porter.family];
    assert.ok(ratio > 0);
    seen.add([file.truth, ratio > 1].join('/'));
  }
  assert.equal(seen.size, 4);
});

test('a main-branch save carries its covered ferry notice through an early response and reload', () => {
  const saved = respond(newGame(0), 'breakwater-1', 'narrow');
  const n = { id: 'harbor-1', caseId: 'breakwater-1', shift: 1, deadline: 4 };
  delete saved.leads;
  delete saved.coverage;
  saved.contactThrough = 6;
  saved.transportLeads = [{ notice: n, missedRide: true, covered: true }];
  const ferry = saved.pending[0].assessment;
  delete ferry.type;
  ferry.notice = n;
  const next = advanceShift(migrateTimeSettings(saved));
  const clinic = next.assessments.find(a => a.review === 'rides');
  assert.equal(clinic.notice.id, 'harbor-1');
  assert.equal(clinic.truth, true);
  assert.equal(clinic.deadline, ferry.deadline);
  assert.ok(clinic.sourceRatios['patient-dispatcher']);
  assert.equal(next.coverage.dispatcher, 6);
  assert.ok(!next.history.some(e => e.type === 'outcome'));
});

test('committing to both files preserves their common verdict and the archive identifies the route', () => {
  let s = newGame(0);
  while (s.shift < 200) {
    s = advanceShift(s);
    const child = s.assessments.find(a => a.review && a.review !== 'rides');
    if (!child) continue;
    const parent = s.assessments.find(a => a.id === child.notice.caseId);
    s = respond(s, child.id, 'dismiss');
    s = respond(s, parent.id, 'dismiss');
    s = migrateTimeSettings(JSON.parse(JSON.stringify(s)));
    const ids = new Set([parent.id, child.id]);
    while (s.shift < child.deadline) {
      assert.ok(!s.history.some(e => e.type === 'outcome' && ids.has(e.caseId)));
      s = advanceShift(s);
    }
    const outcomes = s.report.events.filter(e => e.type === 'outcome' && ids.has(e.caseId) && !e.title.endsWith('notice'));
    assert.equal(outcomes.length, 2);
    for (const e of outcomes) {
      assert.ok(e.detail.includes(FORECASTS[parent.type].title));
      assert.ok(e.detail.includes(REVIEWS[child.review].title));
    }
    return;
  }
  assert.fail('expected a second district chain');
});

test('standing contacts read only eligible new files and use the reliability of the specific record', () => {
  let s = newGame(0);
  const expected = { 'north-ward': ['dispatcher', .78], meals: ['dispatcher', .86], rides: ['dispatcher', .80],
    laundry: ['dispatcher', .78], ice: ['porter', .78], easthaven: ['porter', .78], bread: ['porter', .92] };
  const seen = new Set();
  for (let i = 0; i < 500; i++) {
    for (const id of Object.keys(CONTACTS)) s = bookContact(s, id);
    s = advanceShift(s);
    for (const file of s.assessments.filter(a => a.opened === s.shift)) {
      const key = file.review ?? file.type;
      const record = expected[key];
      for (const [id, contact] of Object.entries(CONTACTS)) {
        const ratio = file.sourceRatios[contact.family];
        if (id !== record?.[0] || file.notice?.shift === 1) {
          assert.equal(ratio, undefined);
          continue;
        }
        const odds = Math.max(ratio, 1 / ratio);
        assert.ok(Math.abs(odds / (1 + odds) - record[1]) < 1e-10);
        seen.add(key);
      }
    }
  }
  assert.deepEqual(seen, new Set(Object.keys(expected)));
});

test('three-case chains keep their complete prior, register and deadline across commitments and reload', () => {
  const seen = new Set();
  for (let seed = 1; seed <= 16 && seen.size < 3; seed++) {
    let state = newGame(seed);
    state.seed = Math.imul(seed, 2654435761) >>> 0;
    for (let i = 0; i < 200; i++) {
      state = advanceShift(state);
      for (const file of state.assessments.filter(f => f.opened === state.shift && f.review)) {
        const origin = state.origins?.[file.notice.rootId];
        if (origin?.hops?.[1]?.id !== file.notice.id) continue;
        const [first, second] = origin.hops;
        const parent = state.assessments.find(f => f.id === second.caseId);
        assert.equal(file.deadline, origin.deadline);
        assert.equal(parent.deadline, origin.deadline);
        const expected = FORECASTS[origin.type].rate * REVIEWS[first.review].chance * REVIEWS[second.review].chance * 100;
        assert.equal(file.prior, expected);
        assert.ok(!file.truth || parent.truth);
        if (origin.planted) assert.equal(file.truth, false);
        seen.add(origin.planted ? 'plant' : file.truth ? 'genuine confirmed' : 'genuine cleared');
        const ids = [origin.caseId, parent.id, file.id];
        let saved = state;
        for (const id of ids) saved = respond(saved, id, 'dismiss');
        saved = migrateTimeSettings(JSON.parse(JSON.stringify(saved)));
        assert.equal(saved.pending.find(p => p.assessment.id === file.id).assessment.prior, expected);
        while (saved.shift < origin.deadline) {
          assert.ok(!saved.history.some(e => ids.includes(e.caseId) && e.type === 'outcome'));
          saved = advanceShift(saved);
        }
        const record = saved.routeArchive.find(r => r.issued === first.shift && r.type === origin.type);
        assert.deepEqual(record.hops, origin.hops);
        for (const id of ids) assert.ok(saved.report.events.some(e => e.caseId === id && e.type === 'outcome'));
      }
    }
  }
  assert.equal(seen.size, 3);
});

test('every ordinary incident takes both branches, with the public favorite usually taken', () => {
  const destinations = new Map();
  let favored = 0, issued = 0;
  for (let seed = 1; seed <= 10; seed++) {
    let state = newGame(seed);
    state.seed = Math.imul(seed, 2654435761) >>> 0;
    for (let i = 0; i < 200; i++) {
      state = advanceShift(state);
      for (const file of state.assessments.filter(f => !f.review && f.opened === state.shift)) {
        const n = file.notice;
        assert.ok(n.firstOdds > 0 && n.firstOdds < 1);
        const seen = destinations.get(n.type) ?? new Set();
        seen.add(n.review);
        destinations.set(n.type, seen);
        favored += Number(n.pair[Number(n.firstOdds < .5)] === n.review);
        issued++;
      }
    }
  }
  assert.deepEqual([...destinations.keys()].sort(), Object.values(DISTRICT_TYPES).flat().sort());
  for (const seen of destinations.values()) assert.equal(seen.size, 2);
  assert.ok(favored / issued > .6 && favored / issued < .9);
});

test('a reopened desk needs an interview shift before the shared verdict', () => {
  const first = newGame(0);
  const { notice } = first.leads[0];
  first.reopenAt['north-ward'] = notice.deadline - 1;
  let s = advanceShift(first);
  const hired = hireReliefClerk(s, notice.id);
  const reviewed = advanceShift(hired).assessments.find(f => f.review === 'rides');
  assert.ok(reviewed.interviews);
  assert.equal(reviewed.deadline, notice.deadline);

  s = advanceShift(migrateTimeSettings(JSON.parse(JSON.stringify(s))));
  assert.equal(s.shift, notice.deadline - 1);
  assert.ok(s.leads.some(l => l.notice.id === notice.id));
  assert.ok(!s.assessments.some(f => f.review === 'rides'));
  assert.equal(hireReliefClerk(s, notice.id), s);
  assert.ok(!s.report.events.some(e => e.title.endsWith(' expired')));
  s = advanceShift(s);
  assert.equal(s.report.events.filter(e => e.title.endsWith(' expired')).length, 1);
});


test('staffing and an available desk each outweigh the rotating duty assignment', () => {
  const s = newGame(0);
  const pair = ['post', 'bread'];
  s.assignments.easthaven = 0;
  assert.ok(dispatchOdds(dispatchDesks(s, pair)) > .5);
  s.assignments.easthaven = 1;
  assert.ok(dispatchOdds(dispatchDesks(s, pair)) < .5);
  s.assignments.easthaven = 0;
  s.reopenAt['crown-hill'] = s.shift + 3;
  const desks = dispatchDesks(s, pair);
  assert.ok(desks[0].onDuty && desks[0].busy);
  assert.ok(dispatchOdds(desks) < .5);
});
