import assert from 'node:assert/strict';
import test from 'node:test';
import { expectedReturn, filingDeadline, reportTiming } from '../src/filing-deadline.js';
import { advanceDay, assessReport, commissionCheck, gradeAgent, newGame, stationView } from '../src/sim.js';

test('the filing deadline is the day before the event at any standing', () => {
  for (const [delay, trust, date] of [[0, 0, '20 Dec'], [0, -4, '20 Dec'], [0, -8, '20 Dec']]) {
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

test('the standing subject grade never moves the deadline', () => {
  let state = newGame(0, 16);
  const file = state.files[0];
  file.eventDay = state.day + 2;
  for (let i = 0; i < 3; i++) {
    state.files.push({ ...file, id: 'returned-' + i, eventDay: -2, opened: -5 });
  }
  const report = () => stationView(state).reports.find(r => r.id === file.id);
  const { agentId, subject } = report();
  assert.equal(filingDeadline(report(), state.day), 'File tomorrow');
  state = gradeAgent(state, agentId, subject, 'B');
  assert.equal(filingDeadline(report(), state.day), 'File tomorrow');
  state = assessReport(state, file.id, 'credit', 'send');
  state = gradeAgent(state, agentId, subject, 'F');
  assert.equal(reportTiming(report(), state.day), 'Filed 19 Nov · Awaiting finding');
});

test('decided files show their filing date and finding, including undated postings and automatic archives', () => {
  const report = { decision: { day: 24, disposition: 'hold' } };
  assert.equal(reportTiming(report, 30), 'Filed 12 Dec · Awaiting finding');
  report.outcome = { truth: true };
  assert.equal(reportTiming(report, 30), 'Filed 12 Dec · Claim confirmed');
  report.decision.disposition = 'archive';
  report.outcome.truth = false;
  assert.equal(reportTiming(report, 30), 'Archived 12 Dec · Claim contradicted');
});

test('expected returns are flagged only when they fall after the last filing day', () => {
  const report = { eventDay: 33, reviewDays: 2 }; // 21 Dec event, file by 18 Dec.
  assert.equal(expectedReturn(report, 'liaison return', 32), 'The liaison return (20 Dec) comes after your filing deadline.');
  assert.equal(expectedReturn(report, 'document return', 31, true), 'The document return may arrive on 19 Dec, after your filing deadline.');
  assert.equal(expectedReturn(report, 'sector digest', 30), 'The sector digest is expected on 18 Dec.');
  report.eventDay = null;
  assert.equal(expectedReturn(report, 'liaison return', 32), 'The liaison return is expected on 20 Dec.');
});

test('each opening file can receive fresh independent evidence while a cable is still timely', () => {
  for (let seed = 0; seed < 32; seed++) {
    const start = newGame(0, seed);
    for (const report of stationView(start).reports) {
      // A registry inquiry ordered on arrival is on file before the deadline.
      let state = commissionCheck(start, report.id);
      const cutoff = report.eventDay - report.reviewDays - 1;
      const originals = report.evidence.filter(e => !e.echo).length;
      while (state.day < cutoff) state = advanceDay(state);
      const updated = stationView(state).reports.find(r => r.id === report.id);
      assert.ok(updated.evidence.filter(e => !e.echo).length > originals);
      assert.ok(assessReport(state,report.id,'credit','send').files.find(f => f.id === report.id).decision.acted);
    }
  }
});
