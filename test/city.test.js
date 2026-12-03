import assert from 'node:assert/strict';
import test from 'node:test';
import { assignment } from '../src/assignments.js';
import { DOSSIERS } from '../src/content.js';
import { nextStep } from '../src/city.js';
import { advanceDay, assessReport, handleSuspect, meetAgent, newGame, noteSuspect, sharedRisk, stationView } from '../src/sim.js';

test('a settled remand panel moves the railway estimate with a traceable reference', () => {
  const files = DOSSIERS.filter(d => d.id === 'escort');
  const estimate = truth => assignment(files, {}, 0, { folio: { facts: { hearing: { id: 'R-007', truth } } } });
  assert.ok(estimate(true).prior > estimate(false).prior);
  assert.deepEqual(estimate(false).references, ['R-007']);
});

test('two workplaces can independently agree or disagree on one outcome', () => {
  const directions = new Set();
  for (let seed = 1; seed <= 90; seed++) {
    const state = newGame(0, seed);
    for (const report of stationView(state).reports.filter(f => f.peer)) {
      assert.notEqual(report.family, report.peer.family);
      assert.notEqual(report.agentId, report.peer.agentId);
      directions.add([report.supports, report.peer.supports].join('/'));
      const original = state.files.find(f => f.id === report.id);
      original.peer.supports = !original.peer.supports;
      const revised = stationView(state).reports.find(f => f.id === report.id);
      assert.equal(revised.supports, report.supports);
      assert.equal(revised.confidence, report.confidence);
    }
  }
  assert.equal(directions.size, 4);
});

test('the handler discounts contested ground but accepts more risk on a city file', () => {
  assert.ok(sharedRisk(true, false) < sharedRisk(true, true));
  assert.ok(sharedRisk(true, true) < sharedRisk(false, false));
  assert.ok(sharedRisk(true, false) > 0);
});

test('a handler with the same report and budget more often passes when a second desk can speak', () => {
  let avoided = 0;
  let attempted = 0;
  for (let seed = 1; seed <= 1200; seed++) {
    const initial = newGame(0, seed);
    initial.doubleAgent = 'wick';
    initial.handler.credit = 5;
    const paired = meetAgent(initial, 'wick');
    if (paired.files.length === initial.files.length || paired.files[0].peer?.agentId !== 'folio') continue;
    initial.network.folio.suspended = true;
    const single = meetAgent(initial, 'wick');
    assert.equal(paired.files[0].dossierId, single.files[0].dossierId);
    if (paired.files[0].lie) {
      attempted++;
      assert.ok(single.files[0].lie);
    } else if (single.files[0].lie) avoided++;
  }
  assert.ok(avoided > 0 && attempted > 0);
});

function play(send) {
  let state = newGame(0, 42);
  const returns = [];
  let fallback;
  while (!state.service.completed && !state.service.disrupted && state.day < 90) {
    const op = state.service.active;
    const file = state.files.find(f => f.id === op?.pending);
    if (file && !file.decision) {
      returns.push(file.id);
      if (op.files.length === 1) fallback = nextStep(state.service);
      state.trust = 5;
      state = assessReport(state, file.id, file.truth ? 'credit' : 'doubt', send ? 'send' : 'hold');
    }
    state = advanceDay(state);
  }
  return { state, returns, fallback };
}

test('timely cables divert the next step and stop the plan, while silence costs the city', () => {
  const stopped = play(true), missed = play(false);
  assert.notEqual(stopped.fallback, missed.fallback);
  for (const result of [stopped, missed]) {
    assert.equal(result.returns.length, 3);
    const reports = stationView(result.state).reports.filter(f => result.returns.includes(f.id));
    assert.equal(new Set(reports.map(f => f.sectorId)).size, 3);
    assert.ok(reports.every(r => r.outcome.detail.includes(' Day ')));
  }
  assert.equal(stopped.state.service.disrupted, 1);
  assert.equal(missed.state.service.completed, 1);
  assert.ok(missed.state.attention >= 1);
  let state = missed.state;
  while (state.day < missed.state.service.nextDay) state = advanceDay(state);
  assert.ok(state.service.active);
});

test('identity and steps are invisible and a confirmed inquiry can interrupt the service', () => {
  let state = newGame(0, 7);
  while (!state.service.active?.pending) state = advanceDay(state);
  const changed = structuredClone(state);
  changed.service = { nextDay: 500, active: null, completed: 99, disrupted: 80 };
  assert.deepEqual(stationView(changed), stationView(state));
  const suspect = state.doubleAgent;
  state = handleSuspect(noteSuspect(state, suspect), suspect, 'refer');
  assert.equal(state.service.active, null);
  assert.equal(state.service.disrupted, 1);
});
