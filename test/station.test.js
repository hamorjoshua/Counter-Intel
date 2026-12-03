import assert from 'node:assert/strict';
import test from 'node:test';
import {
  advanceDay, assessReport, catchUp, gradeAgent, meetAgent, newGame, noteSuspect, restoreGame, stationView,
} from '../src/sim.js';

const dayMs = 90_000;
const findReport = (state, id) => stationView(state).reports.find(report => report.id === id);
const stepDays = (state, days) => {
  for (let day = 0; day < days; day++) state = advanceDay(state);
  return state;
};

test('replaying a seed reproduces a station and every codename can hold the hidden role', () => {
  assert.deepEqual(newGame(0, 31), newGame(0, 31));
  const identities = new Set();
  const assignments = new Set();
  for (let seed = 0; seed < 180; seed++) {
    const state = newGame(0, seed);
    identities.add(state.doubleAgent);
    assignments.add(state.doubleAgent + '/' + state.divertedTopic);
    const view = stationView(state);
    assert.ok(view.agents.some(agent => agent.id === state.doubleAgent));
    assert.ok(view.reports.length > 0);
    assert.ok(view.reports.every(report => report.outcome === null && report.decision === null));
    assert.doesNotMatch(JSON.stringify(view), /"(?:doubleAgent|divertedTopic|compromised|truth|allegiance|seed)"\s*:/);
  }
  assert.deepEqual(identities, new Set(stationView(newGame(0, 1)).agents.map(agent => agent.id)));
  assert.equal(assignments.size, identities.size * 2);
});

test('agent grades and suspicions are player annotations, independent of documentary credibility', () => {
  const start = newGame(0, 27);
  const report = stationView(start).reports[0];
  for (const grade of ['A', 'B', 'C', 'D', 'E', 'F']) {
    const state = gradeAgent(start, report.agentId, grade);
    const changed = findReport(state, report.id);
    assert.equal(changed.sourceGrade, grade);
    assert.equal(changed.confidence, report.confidence);
    assert.equal(changed.credibility, report.credibility);
    assert.deepEqual(changed.evidence, report.evidence);
  }
  for (const suspect of stationView(start).agents) {
    const marked = stationView(noteSuspect(start, suspect.id));
    assert.equal(marked.suspect, suspect.id);
    assert.equal(marked.agents.filter(agent => agent.suspicion).length, 1);
    assert.deepEqual(marked.reports, stationView(start).reports);
  }
  assert.equal(stationView(noteSuspect(noteSuspect(start, report.agentId), null)).suspect, null);
});

test('an order is final and both the station and headquarters wait for the later finding', () => {
  const initial = newGame(0, 29);
  const open = stationView(initial).reports[0];
  for (const belief of ['credit', 'doubt']) {
    for (const disposition of ['send', 'hold']) {
      let state = assessReport(initial, open.id, belief, disposition);
      const filed = findReport(state, open.id);
      assert.equal(filed.decision.belief, belief);
      assert.equal(filed.decision.disposition, disposition);
      assert.equal(filed.outcome, null);
      assert.deepEqual(assessReport(state, open.id, 'doubt', 'hold'), state);
      state = advanceDay(state);
      assert.equal(findReport(state, open.id).outcome, null);
      assert.equal(stationView(state).agents.find(agent => agent.id === open.agentId).record.total, 0);
      const resumed = restoreGame(JSON.stringify(state), state.savedAt);
      const closed = advanceDay(resumed);
      const { outcome } = findReport(closed, open.id);
      assert.equal(typeof outcome.truth, 'boolean');
      assert.ok(outcome.detail);
      const agent = stationView(closed).agents.find(agent => agent.id === open.agentId);
      assert.equal(agent.record.total, 1);
      assert.equal(agent.record.correct, Number(open.supports === outcome.truth));
      const hq = stationView(closed).hq;
      const accurate = (belief === 'credit') === outcome.truth;
      assert.equal(hq.sent, Number(disposition === 'send'));
      assert.equal(hq.correct, Number(disposition === 'send' && accurate));
      assert.equal(hq.incorrect, Number(disposition === 'send' && !accurate));
      assert.equal(hq.held, Number(disposition === 'hold'));
      const later = stepDays(closed, 3);
      assert.deepEqual(findReport(later, open.id).outcome, outcome);
      assert.deepEqual(stationView(later).hq, hq);
      assert.equal(stationView(later).agents.find(peer => peer.id === agent.id).record.total, 1);
    }
  }
});

test('hours away leave open decisions and their sources intact and a repeated resume cannot double-count work', () => {
  const start = newGame(0, 44);
  const opening = stationView(start);
  const future = dayMs * 300;
  const resumed = catchUp(start, future);
  const after = stationView(resumed);
  for (const report of opening.reports) {
    assert.equal(findReport(resumed, report.id).decision, null);
    assert.equal(findReport(resumed, report.id).outcome, null);
  }
  assert.deepEqual(after.hq, opening.hq);
  assert.ok(after.reports.length > opening.reports.length);
  assert.deepEqual(after.agents.map(a => a.record), opening.agents.map(a => a.record));
  assert.deepEqual(stationView(catchUp(resumed, future)), after);
});

test('HQ requests rotate on filings and measure priority reporting only after findings arrive', () => {
  let state = stepDays(newGame(0, 163), 10);
  const orders = [];
  for (let n = 0; n < 8; n++) {
    const desk = stationView(state);
    assert.deepEqual(desk.hq.requirement, { topic: n < 4 ? 'personnel' : 'movement', remaining: 4 - n % 4 });
    const report = desk.reports.find(report => !report.decision);
    const disposition = n % 2 ? 'hold' : 'send';
    state = assessReport(state, report.id, 'credit', disposition);
    const priority = desk.hq.requirement.topic === report.topic;
    assert.equal(findReport(state, report.id).decision.priority, priority);
    orders.push({ id: report.id, priority, disposition });
  }
  assert.equal(stationView(state).hq.responsive, 0);
  assert.equal(stationView(state).hq.withheldPriority, 0);
  state = stepDays(state, 2);
  const matching = orders.filter(order => order.priority && findReport(state, order.id).outcome.truth);
  const hq = stationView(state).hq;
  assert.equal(hq.responsive, matching.filter(order => order.disposition === 'send').length);
  assert.equal(hq.withheldPriority, matching.filter(order => order.disposition === 'hold').length);
  assert.deepEqual(hq.requirement, { topic: 'personnel', remaining: 4 });
});

test('a booked meeting adds identifiable reporting, with repeat meetings subject to a recovery day', () => {
  let state = newGame(0, 89);
  const person = stationView(state).agents[0];
  const openIds = new Set(stationView(state).reports.map(report => report.id));
  state = meetAgent(state, person.id);
  const newFile = stationView(state).reports.find(report => !openIds.has(report.id));
  assert.equal(newFile.agentId, person.id);
  assert.ok(newFile.testimony);
  assert.deepEqual(meetAgent(state, person.id), state);
  state = meetAgent(advanceDay(state), person.id);
  state = advanceDay(state);
  assert.equal(stationView(state).agents.find(agent => agent.id === person.id).status, 'resting');
  assert.deepEqual(meetAgent(state, person.id), state);
  state = advanceDay(state);
  assert.equal(stationView(state).agents.find(agent => agent.id === person.id).status, 'active');
});

test('filing preserves the source grade, evidence and judgment as they stood when the cable was sent', () => {
  const initial = newGame(0, 15);
  const report = stationView(initial).reports[0];
  const graded = gradeAgent(initial, report.agentId, 'C');
  const filed = assessReport(graded, report.id, 'doubt', 'send');
  const revised = gradeAgent(filed, report.agentId, 'E');
  const settled = stepDays(revised, 2);
  const record = findReport(settled, report.id);
  assert.equal(record.decision.sourceGrade, 'C');
  assert.equal(stationView(settled).agents.find(agent => agent.id === report.agentId).grade, 'E');
  assert.equal(record.confidence, report.confidence);
  assert.deepEqual(record.evidence, report.evidence);
  const resumed = restoreGame(JSON.stringify(settled), settled.savedAt);
  assert.deepEqual(stationView(resumed), stationView(settled));
});

test('changing the hidden assignment under the same received reports changes no public observations', () => {
  const actual = newGame(0, 133);
  const view = stationView(actual);
  for (const agent of view.agents) {
    const alternate = structuredClone(actual);
    alternate.doubleAgent = agent.id;
    assert.deepEqual(stationView(alternate), view);
  }
});

test('partial day progress survives repeated saves and a stationary clock creates no extra reports', () => {
  const start = newGame(0, 23);
  const halfway = catchUp(start, dayMs - 1);
  assert.equal(stationView(halfway).day, stationView(start).day);
  const resumed = restoreGame(JSON.stringify(halfway), dayMs + 1);
  const oneDay = catchUp(start, dayMs + 1);
  assert.deepEqual(stationView(resumed), stationView(oneDay));
  assert.equal(stationView(resumed).day, stationView(start).day + 1);
  assert.deepEqual(stationView(catchUp(resumed, dayMs + 1)), stationView(resumed));
});

test('an absent save opens a station, while a broken or incompatible save signals recovery', () => {
  assert.deepEqual(restoreGame(null, 9191), newGame(9191));
  for (const saved of ['{', 'null', '{"shift":194,"budget":48}', '{"version":"older-station"}']) {
    assert.throws(() => restoreGame(saved, 9191), TypeError);
  }
});

test('restoring an early station preserves its original deception assignment', () => {
  const early = newGame(0, 37);
  delete early.divertedTopic;
  const restored = restoreGame(JSON.stringify(early), 0);
  assert.equal(restored.doubleAgent, early.doubleAgent);
  assert.equal(restored.divertedTopic, 'personnel');
  assert.deepEqual(stationView(restored), stationView(early));
});
