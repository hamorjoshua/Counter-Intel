import assert from 'node:assert/strict';
import test from 'node:test';
import {
  newGame, advanceDay, assessReport, gradeAgent, handleSuspect, meetAgent,
  noteSuspect, restoreGame, stationView, catchUp, DAY_MS,
} from '../src/sim.js';

function until(state, day) {
  while (state.day < day) state = advanceDay(state);
  return state;
}
const report = (state, id) => stationView(state).reports.find(f => f.id === id);

test('the event closes the cable window and late evidence survives in both files', () => {
  const start = newGame(0, 5);
  const file = start.files[0];
  file.eventDay = 2;
  file.documentDelay = 1;
  const sent = assessReport(start, file.id, 'credit', 'send');
  assert.equal(report(sent, file.id).decision.acted, true);
  const closed = advanceDay(start);
  assert.equal(report(closed, file.id).decision.disposition, 'archive');
  assert.equal(closed, assessReport(closed, file.id, 'credit', 'send'));
  assert.equal(report(closed, file.id).outcome, null);
  const settled = report(until(sent, 3), file.id);
  assert.equal(settled.outcome.truth, file.truth);
  assert.equal(settled.evidence.length, 0);
  assert.equal(settled.laterEvidence.length, 3);
});

test('both possible returns set the starting assignment for the next dated event', () => {
  for (const truth of [true, false]) {
    let state = newGame(0, 11);
    const file = state.files[0];
    file.truth = truth;
    const id = report(state, file.id).agentId;
    state = until(state, file.eventDay + 1);
    assert.equal(state.network[id].place, truth ? 1 - file.from : file.from);
    state = until(restoreGame(JSON.stringify(state), 0), state.day + 10);
    const follow = state.files.find(f => f.previous === file.id);
    assert.ok(follow);
    assert.equal(follow.from, state.files.find(f => f.id === file.id).truth ? 1 - file.from : file.from);
    assert.ok(follow.eventDay > file.eventDay);
  }
});

test('acting on a directed petition costs an appeal and brings another attempt sooner', () => {
  let state = newGame(0, 53);
  while (!state.files.some(f => f.lie && f.opened === state.day) && state.day < 200) state = advanceDay(state);
  const lie = state.files.find(f => f.lie && f.opened === state.day);
  assert.ok(lie);
  state.trust = 0;
  const belief = lie.supports ? 'credit' : 'doubt';
  const accepted = until(assessReport(state, lie.id, belief, 'send'), lie.eventDay + 1);
  const held = until(assessReport(state, lie.id, belief, 'hold'), lie.eventDay + 1);
  assert.ok(report(accepted, lie.id).outcome.harm);
  assert.equal(report(held, lie.id).outcome.harm, false);
  assert.ok(held.handler.waitUntil > accepted.handler.waitUntil);
  const next = until(accepted, accepted.day + 12).files.find(f => f.previous === lie.id);
  assert.ok(next.renewed && next.lie);
  assert.ok(!until(held, held.handler.waitUntil - 1).files.some(f => f.lie && f.opened > lie.eventDay));
});

test('suspension stops all new reports, resumption restores access, and referral ends it', () => {
  const start = newGame(0, 20);
  for (const id of [start.doubleAgent, start.rotation.find(id => id !== start.doubleAgent)]) {
    assert.equal(handleSuspect(start, id, 'refer'), start);
    let state = noteSuspect(start, id);
    state = handleSuspect(state, id, 'suspend');
    assert.equal(meetAgent(state, id), state);
    const count = s => stationView(s).reports.filter(f => f.agentId === id).length;
    assert.equal(count(until(state, 15)), count(start));
    state = handleSuspect(state, id, 'resume');
    assert.ok(count(until(state, 15)) > count(start));
    state = handleSuspect(state, id, 'refer');
    assert.equal(count(until(state, 15)), count(start));
    assert.equal(meetAgent(state, id), state);
    assert.equal(stationView(state).agents.find(a => a.id === id).status, 'lost');
    assert.equal(state.trust < start.trust, id !== start.doubleAgent);
  }
});

test('meetings can permanently cost access, with danger visible only through observations', () => {
  let state = newGame(0, 8);
  const id = stationView(state).agents.find(a => a.canMeet).id;
  let meetings = 0;
  for (let i = 0; i < 180 && !state.network[id].loss; i++) {
    const next = meetAgent(state, id);
    if (next !== state) meetings++;
    state = advanceDay(next);
  }
  assert.ok(meetings > 0 && state.network[id].loss);
  const latest = state.files[0].opened;
  const later = until(state, state.day + 20);
  assert.ok(!stationView(later).reports.some(f => f.agentId === id && f.opened > latest));
});

test('a dated HQ request survives filing and grade, timeliness and accuracy affect standing', () => {
  const start = newGame(0, 93);
  const req = stationView(start).hq.requirement;
  const file = start.files.find(f => f.id === req.id);
  const id = report(start, file.id).agentId;
  function send(grade, correct) {
    const belief = correct === file.truth ? 'credit' : 'doubt';
    const state = assessReport(gradeAgent(start, id, grade), file.id, belief, 'send');
    assert.deepEqual(stationView(state).hq.requirement, req);
    return until(state, file.eventDay + 1).trust;
  }
  assert.ok(send('A', true) > 0);
  assert.ok(send('A', false) < send('C', false));
  assert.ok(until(start, file.eventDay + 1).trust < 0);
  const late = until(start, file.eventDay - 1);
  late.trust = -5;
  assert.equal(report(assessReport(late, file.id, 'credit', 'send'), file.id).decision.acted, false);
});

test('changing secrets behind received reports leaves the entire desk identical', () => {
  const state = newGame(0, 24);
  const before = stationView(state);
  state.attention = 4;
  state.handler = { credit: 4, waitUntil: 19 };
  state.doubleAgent = state.rotation.find(id => id !== state.doubleAgent);
  for (const agent of Object.values(state.network)) {
    agent.place = 1 - agent.place;
    agent.exposure = 8;
  }
  for (const file of state.files) {
    file.lie = !file.lie;
    file.truth = !file.truth;
    file.harm = true;
  }
  assert.deepEqual(stationView(state), before);
  assert.doesNotMatch(JSON.stringify(before), /"(handlerPlans|attention|exposure|lie|waitUntil|doubleAgent|seed|from|place)"/);
});

test('offline returns and archives are identical to advancing each day, including on reload', () => {
  const start = newGame(0, 44);
  const resumed = catchUp(start, DAY_MS * 300);
  assert.deepEqual(stationView(resumed), stationView(until(start, 301)));
  assert.deepEqual(restoreGame(JSON.stringify(resumed), DAY_MS * 300), resumed);
});

test('previous-edition decisions retain their original finding clock and testimony', () => {
  const old = newGame(0, 7);
  old.version = 'counterintel-station-1';
  const file = old.files[0];
  delete file.eventDay;
  file.dossierId = 'volumes';
  file.decision = { day: 1, belief: 'credit', disposition: 'send', sourceGrade: 'B', priority: true };
  old.files = [file];
  const migrated = restoreGame(JSON.stringify(old), 0);
  const record = report(until(migrated, 3), file.id);
  assert.equal(record.title, 'Custody volumes');
  assert.equal(record.outcome.truth, file.truth);
  assert.equal(record.decision.sourceGrade, 'B');
});
