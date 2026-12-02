import test from 'node:test';
import assert from 'node:assert/strict';
import { newGame, advanceShift, migrateTimeSettings, respond } from '../src/sim.js';
import { requestInterview, interviewSlots, roster, cutSource, recruitSource, interviewAccuracy, interviewOrder, RECRUIT_COST, INTRO_SHIFTS } from '../src/sources.js';

test('every district starts with three fallible sources and the field estimate uses their typical accuracy', () => {
  const s = newGame(7);
  for (const district of Object.keys(s.assignments)) {
    const people = roster(s, district);
    assert.equal(people.length, 3);
    const rates = people.map(p => interviewAccuracy(p, .75));

    assert.ok(rates.every(n => n > .5 && n < 1));
  }
  s.assignments.breakwater = 3;
  const f = advanceShift(s).assessments.find(a => a.type === 'breakwater');
  const reports = f.evidence.filter(e => e.personId);
  assert.equal(new Set(reports.map(e => e.personId)).size, 3);
  for (const r of reports) {
    assert.equal(r.source, s.directory.people[r.personId].name);
    assert.ok(r.ratio === 3 || r.ratio === 1 / 3);
  }
});

test('a cut stops interviews, keeps testimony on file and archives it once at the pending verdict', () => {
  let s = newGame(0);
  s.assignments.breakwater = 1;
  s = advanceShift(s);
  const file = s.assessments.find(a => a.type === 'breakwater');
  const id = file.evidence.at(-1).personId;
  s = cutSource(s, id);
  const next = advanceShift(s);
  const updated = next.assessments.find(a => a.id === file.id);
  assert.equal(updated.interviews[id].length, 1);
  assert.equal(Object.keys(updated.interviews).length, 2);
  assert.equal(Object.keys(updated.sourceRatios).filter(k => k.startsWith('field-')).length, 2);
  const pending = respond(next, file.id, 'dismiss');
  assert.deepEqual(pending.directory.people[id].totals, {});
  const restored = migrateTimeSettings(JSON.parse(JSON.stringify(pending)));
  const closed = advanceShift(restored);
  const p = closed.directory.people[id];
  assert.equal(p.cases[0].truth, file.truth);
  assert.deepEqual(p.cases[0].calls, updated.interviews[id]);
  assert.equal(p.totals.breakwater.seen, 1);
  assert.equal(advanceShift(closed).directory.people[id].totals.breakwater.seen, 1);
  assert.deepEqual(restored.directory.people[id].cases, []);
});

test('recruitment reserves a vacancy once and a new source serves after the introduction', () => {
  let s = newGame(5);
  const [a, b, c] = roster(s, 'breakwater');
  assert.equal(recruitSource(s, 'breakwater'), s);
  s = cutSource(cutSource(s, a.id), b.id);
  assert.equal(cutSource(s, c.id), s);
  const poor = { ...s, budget: RECRUIT_COST - 1 };
  assert.equal(recruitSource(poor, 'breakwater'), poor);
  const hired = recruitSource(s, 'breakwater');
  assert.equal(hired.budget, s.budget - RECRUIT_COST);
  assert.equal(hired.directory.people['recruit-0'].ready, s.shift + INTRO_SHIFTS);
  const newFile = { opened: 60, districtId: 'breakwater' };
  assert.ok(!interviewOrder(hired, newFile).includes('recruit-0'));
  const later = { ...hired, shift: s.shift + INTRO_SHIFTS };
  assert.ok(interviewOrder(later, newFile).includes('recruit-0'));
  const legacy = newGame(2);
  delete legacy.directory;
  assert.ok(!legacy.directory);
  assert.equal(roster(migrateTimeSettings(legacy), 'breakwater').length, 3);
});

test('a compromised interview can endorse a plant but has ordinary event odds on a genuine file', () => {
  let campaign = newGame(8);
  let file;
  for (let turn = 0; turn < 200 && !file; turn++) {
    campaign = advanceShift(campaign);
    file = campaign.assessments.find(f => !f.review && f.opened === campaign.shift && !f.truth);
  }
  assert.ok(file);
  campaign.assignments[file.districtId] = 1;
  const personId = file.interviewOrder[0];
  const originId = file.notice?.id ?? 'notice-' + file.id;
  function report(planted, compromised, seed) {
    const state = structuredClone(campaign);
    state.directory.people[personId].compromised = compromised;
    state.origins[originId].planted = planted;
    state.assessments.find(f => f.id === file.id).noiseId = 'trial-' + seed;
    return advanceShift(state).assessments.find(f => f.id === file.id).evidence.at(-1);
  }
  let changed = 0;
  for (let seed = 0; seed < 32; seed++) {
    const genuine = report(false, false, seed);
    assert.deepEqual(report(false, true, seed), genuine);
    const plant = report(true, true, seed);
    if (plant.ratio > 1 && genuine.ratio < 1) {
      changed++;
      assert.equal(plant.ratio, 1 / genuine.ratio);
    }
  }
  assert.ok(changed > 0 && changed < 32);
});

test('choose a second opinion for one shift while preserving the first person’s evidence', () => {
  const start = newGame(0);
  start.assignments.halcyon = 1;
  const s = advanceShift(start);
  const file = s.assessments.find(f => f.type === 'halcyon');
  const [first, second] = file.interviewOrder;
  assert.ok(file.interviews[first]);
  const requested = requestInterview(s, file.id, second);
  const next = advanceShift(migrateTimeSettings(JSON.parse(JSON.stringify(requested))));
  const result = next.assessments.find(f => f.id === file.id);
  assert.deepEqual(Object.keys(result.interviews), [first, second]);
  assert.equal(result.nextSource, undefined);
  assert.equal(result.interviews[first].length, 1);
  const busy = { ...s, origins: { notice: { from: 'halcyon', request: true } } };
  assert.equal(requestInterview(busy, file.id, second), busy);
  const late = { ...s, shift: file.deadline - 1 };
  assert.equal(requestInterview(late, file.id, second), late);
});

test('campaigns can have different compromise counts and uneven district rosters', () => {
  const counts = new Set();
  const strongCounts = new Set();
  for (let seed = 0; seed < 40; seed++) {
    const state = newGame(seed);
    counts.add(Object.values(state.directory.people).filter(p => p.compromised).length);
    for (const d of Object.keys(state.assignments)) strongCounts.add(roster(state, d).filter(p => p.skill > 0).length);
  }
  assert.deepEqual([...counts].sort(), [1, 2, 3]);
  assert.deepEqual([...strongCounts].sort(), [0, 1, 2, 3]);
});

test('an introduced recruit misses alternate interview shifts until their fourth settled case', () => {
  const start = newGame(0);
  const state = recruitSource(cutSource(start, roster(start, 'breakwater')[0].id), 'breakwater');
  const recruit = state.directory.people['recruit-0'];
  const file = { districtId: 'breakwater', interviewOrder: [recruit.id] };
  const eligible = shift => interviewSlots(state, file, shift).length;
  assert.equal(eligible(recruit.ready), 1);
  recruit.totals.breakwater = { seen: 3 };
  assert.equal(eligible(recruit.ready + 1), 0);
  assert.equal(eligible(recruit.ready + 2), 1);
  recruit.totals.breakwater.seen++;
  assert.equal(eligible(recruit.ready + 1), 1);
});
