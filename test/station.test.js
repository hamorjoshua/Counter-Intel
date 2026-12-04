import assert from 'node:assert/strict';
import test from 'node:test';
import {
  advanceDay, assessReport, catchUp, gradeAgent, meetAgent, newGame, noteSuspect, restoreGame, stationView, undoFiling, FILING_UNDO_MS,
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
  for (let seed = 0; seed < 180; seed++) {
    const state = newGame(0, seed);
    identities.add(state.doubleAgent);
    const view = stationView(state);
    assert.ok(view.agents.some(agent => agent.id === state.doubleAgent));
    assert.ok(view.reports.length > 0);
    assert.ok(view.reports.every(report => report.outcome === null && report.decision === null));
    assert.doesNotMatch(JSON.stringify(view), /"(?:doubleAgent|divertedTopic|compromised|truth|allegiance|seed)"\s*:/);
  }
  assert.deepEqual(identities, new Set(stationView(newGame(0, 1)).agents.map(agent => agent.id)));
});

test('agent grades and suspicions are player annotations, independent of documentary credibility', () => {
  const start = newGame(0, 27);
  const report = stationView(start).reports[0];
  for (const grade of ['A', 'B', 'C', 'D', 'E', 'F']) {
    const state = gradeAgent(start, report.agentId, report.subject, grade);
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

test('filing preserves the source grade, evidence and judgment as they stood when the cable was sent', () => {
  const initial = newGame(0, 15);
  const report = stationView(initial).reports[0];
  const graded = gradeAgent(initial, report.agentId, report.subject, 'C');
  const filed = assessReport(graded, report.id, 'doubt', 'send');
  const revised = gradeAgent(filed, report.agentId, report.subject, 'E');
  const settled = stepDays(revised, 2);
  const record = findReport(settled, report.id);
  assert.equal(record.decision.sourceGrade, 'C');
  assert.equal(stationView(settled).agents.find(agent => agent.id === report.agentId).grades[report.subject], 'E');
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

test('a receipt retracts only its own filing, even after reload and other station work', () => {
  const start = newGame(0,27);
  const [first,second] = stationView(start).reports;
  const filed = assessReport(start,first.id,'credit','send',100);
  const graded = gradeAgent(filed,first.agentId,first.subject,'C');
  const otherFiled = assessReport(graded,second.id,'doubt','hold',200);
  const loaded = restoreGame(JSON.stringify(otherFiled),500);
  const reopened = undoFiling(loaded,first.id,100,500);
  assert.equal(findReport(reopened,first.id).decision,null);
  assert.equal(findReport(reopened,first.id).sourceGrade,'C');
  assert.deepEqual(findReport(reopened,second.id).decision,findReport(otherFiled,second.id).decision);

  const corrected = assessReport(reopened,first.id,'doubt','hold',550);
  assert.equal(undoFiling(corrected,first.id,100,600),corrected);
  assert.equal(undoFiling(corrected,first.id,550,550+FILING_UNDO_MS),corrected);
  const advanced = advanceDay(corrected);
  assert.equal(undoFiling(advanced,first.id,550,600),advanced);
  const old = assessReport(start,first.id,'credit','send');
  assert.equal(undoFiling(old,first.id,undefined,0),old);
});

test('a tap just before daybreak has the full undo window without losing elapsed time', () => {
  const start = newGame(0,27);
  const report = stationView(start).reports[0];
  const enteredAt = dayMs - 1;
  const filed = assessReport(start,report.id,'doubt','send',enteredAt);
  const almostSealed = enteredAt + FILING_UNDO_MS - 1;
  const loaded = restoreGame(JSON.stringify(filed),almostSealed);
  assert.equal(loaded.day,start.day);
  assert.equal(findReport(undoFiling(loaded,report.id,enteredAt,almostSealed),report.id).decision,null);
  const tomorrow = catchUp(loaded,almostSealed+1);
  assert.equal(tomorrow.day,start.day+1);
  assert.equal(tomorrow.savedAt,dayMs);
  assert.equal(findReport(tomorrow,report.id).decision.belief,'doubt');
});
