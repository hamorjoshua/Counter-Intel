import test from 'node:test';
import assert from 'node:assert/strict';
import {
  advanceDay, assessReport, catchUp, DAY_MS, meetAgent, newGame, restoreGame, stationView, undoFiling,
} from '../src/sim.js';

test('visits and filings draw on the same four hours, including across reloads', () => {
  const start = newGame(0, 42);
  const [first, second, third] = stationView(start).reports;
  const visited = meetAgent(start, first.agentId, first.id);
  assert.equal(stationView(visited).remainingHours, 2);
  assert.equal(meetAgent(visited, first.agentId), visited);
  const filed = assessReport(visited, first.id, 'credit', 'send', 100);
  const restored = restoreGame(JSON.stringify(filed), 101);
  assert.equal(stationView(restored).remainingHours, 1);
  assert.equal(meetAgent(restored, second.agentId), restored);
  const full = assessReport(restored, second.id, 'doubt', 'hold', 102);
  assert.equal(stationView(full).remainingHours, 0);
  assert.equal(assessReport(full, third.id, 'credit', 'send'), full);
  const corrected = undoFiling(full, second.id, 102, 103);
  assert.equal(stationView(corrected).remainingHours, 1);
  assert.equal(undoFiling(corrected, second.id, 102, 104), corrected);
  assert.equal(stationView(advanceDay(full)).remainingHours, 4);
  assert.equal(stationView(catchUp(full, DAY_MS * 3)).remainingHours, 4);
});

test('two fresh-report visits exhaust the day regardless of their outcome', () => {
  for (let seed = 0; seed < 32; seed++) {
    let state = newGame(0, seed);
    for (const remaining of [2, 0]) {
      const agent = stationView(state).agents.find(a => a.canMeet);
      state = meetAgent(state, agent.id);
      assert.equal(stationView(state).remainingHours, remaining);
    }
    const view = stationView(state);
    assert.ok(view.agents.some(a => a.canVisit));
    assert.ok(view.agents.every(a => !a.canMeet && !a.canQuestion));
  }
});
