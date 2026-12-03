import assert from 'node:assert/strict';
import test from 'node:test';
import { filingDeadline } from '../src/filing-deadline.js';
import { assessReport, gradeAgent, newGame, stationView } from '../src/sim.js';

test('the displayed filing deadline is the last day headquarters can act with 0, 1 or 2 days of review', () => {
  for (const [delay, trust, date] of [[0, 0, '20 Dec'], [1, -4, '19 Dec'], [2, -8, '18 Dec']]) {
    const state = newGame(0, 1);
    state.trust = trust;
    const file = state.files[0];
    file.opened = 28;
    file.eventDay = 33; // 21 December
    const report = () => stationView(state).reports.find(r => r.id === file.id);
    const acted = () => assessReport(state, file.id, 'credit', 'send').files[0].decision.acted;
    state.day = file.eventDay - delay - 3;
    assert.equal(report().reviewDays, delay);
    assert.equal(filingDeadline(report(), state.day), 'File by ' + date);
    state.day++;
    assert.equal(filingDeadline(report(), state.day), 'File tomorrow');
    assert.ok(acted());
    state.day++;
    assert.equal(filingDeadline(report(), state.day), 'File today');
    assert.ok(acted());
    state.day++;
    assert.equal(filingDeadline(report(), state.day), 'File by ' + date + ' · Too late for HQ to act');
    assert.equal(acted(), false);
  }
});

test('changing the standing subject grade updates the deadline until the cable is filed', () => {
  let state = newGame(0, 16);
  const file = state.files[0];
  file.eventDay = state.day + 2;
  for (let i = 0; i < 3; i++) {
    state.files.push({ ...file, id: 'returned-' + i, eventDay: -2, opened: -5 });
  }
  const report = () => stationView(state).reports.find(r => r.id === file.id);
  const { agentId, subject } = report();
  assert.equal(filingDeadline(report(), state.day), 'File today');
  state = gradeAgent(state, agentId, subject, 'B');
  assert.equal(filingDeadline(report(), state.day), 'File tomorrow');
  state = assessReport(state, file.id, 'credit', 'send');
  state = gradeAgent(state, agentId, subject, 'F');
  assert.equal(filingDeadline(report(), state.day), 'File by 20 Nov');
});
