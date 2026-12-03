import assert from 'node:assert/strict';
import test from 'node:test';
import { assignment } from '../src/assignments.js';
import { DOSSIERS } from '../src/content.js';
import { cityLinks, cityService, nextStep, settleStep } from '../src/city.js';
import { advanceDay, assessReport, handleSuspect, meetAgent, newGame, noteSuspect, restoreGame, sharedRisk, stationView } from '../src/sim.js';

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

function posting() {
  const state = newGame(0, 42);
  state.service = { ...cityService(1), started: 1,
    active: { route: ['hearing', 'escort'], files: [], pending: 'R-001', fallback: null, since: 1 } };
  state.files = [
    { ...state.files[0], id: 'R-001', dossierId: 'hearing', eventDay: 2, truth: true, petition: true, unaided: true },
    { ...state.files[1], id: 'R-002', dossierId: 'escort', eventDay: 4, truth: true, petition: true, unaided: true },
  ];
  return state;
}

test('only a timely correct warning about a true step stops the transfer', () => {
  for (const truth of [true, false]) {
    for (const [belief, disposition, trust] of [
      ['credit', 'send', 5], ['credit', 'send', -8], ['doubt', 'send', 5], ['credit', 'hold', 5],
    ]) {
      const initial = posting();
      const file = initial.files[0];
      file.truth = truth;
      initial.trust = trust;
      const sent = assessReport(initial, file.id, belief, disposition);
      const warned = sent.files[0].decision.acted && belief === 'credit';
      const returned = advanceDay(advanceDay(sent));
      assert.equal(returned.service.disrupted, Number(truth && warned));
      assert.equal(returned.service.abandoned, Number(!truth));
      assert.equal(returned.service.completed, 0);
      if (truth && !warned) {
        assert.deepEqual(returned.service.active.files, [file.id]);
        assert.equal(nextStep(returned.service), 'escort');
      } else assert.equal(returned.service.active, null);
    }
  }
});

test('a false endpoint leaves the service on the same leg and a failed fallback ends the attempt', () => {
  const state = posting();
  const op = state.service.active;
  op.route = ['dining', 'borderboard'];
  op.files = ['R-001'];
  op.fallback = 'delegate';
  state.files[1].truth = false;
  settleStep(state, state.files[1]);
  assert.equal(nextStep(state.service), 'delegate');
  assert.deepEqual(op.files, ['R-001']);
  assert.equal(state.service.disrupted + state.service.completed + state.service.abandoned, 0);
  settleStep(state, null);
  assert.equal(state.service.abandoned, 1);
});

test('completion harms the petitions and raises exposure only in the participating sectors', () => {
  let state = posting();
  for (let day = 0; day < 2; day++) state = advanceDay(state);
  assert.equal(state.files.find(f => f.id === 'R-001').harm, false);
  state.service.active.pending = 'R-002';
  state = advanceDay(state);
  const comparison = structuredClone(state);
  comparison.service.active = null;
  const baseline = advanceDay(comparison);
  state = advanceDay(state);
  assert.equal(state.service.completed, 1);
  assert.ok(state.trust < baseline.trust);
  for (const [id, person] of Object.entries(state.network)) {
    if (['folio','wick'].includes(id)) assert.ok(person.exposure > baseline.network[id].exposure);
    else assert.equal(person.exposure, baseline.network[id].exposure);
  }
  for (const id of ['R-001','R-002']) {
    const report = stationView(state).reports.find(r => r.id === id);
    assert.equal(report.outcome.harm, true);
    assert.match(report.outcome.detail, id === 'R-001' ? /second sworn copy/ : /fresh sheet/);
  }
  assert.ok(state.network.folio.facts.hearing.harm);
  assert.ok(state.network.wick.facts.escort.harm);
  while (state.day < state.service.nextDay) {
    state = advanceDay(state);
    if (state.service.active) break;
  }
  assert.equal(state.service.started, 2);
});

test('seeded postings follow linked dossiers to varied endpoints in two or three sectors', () => {
  const shapes = new Set(), ends = new Set(), lengths = new Set();
  for (let seed = 1; seed <= 100; seed++) {
    let state = newGame(0, seed);
    while (!state.service.active) state = advanceDay(state);
    const route = state.service.active.route;
    const sectors = route.map(id => DOSSIERS.find(d => d.id === id).sectorId);
    assert.equal(new Set(sectors).size, route.length);
    for (let i = 1; i < route.length; i++) {
      assert.ok(cityLinks[route[i]]?.[1] === route[i-1] || cityLinks[route[i-1]]?.[1] === route[i]);
    }
    shapes.add(route.join('/'));
    lengths.add(route.length);
    ends.add(route.at(-1));
  }
  assert.deepEqual(lengths, new Set([2, 3]));
  assert.ok(shapes.size > 12 && ends.size > 6);
});

test('an older posting keeps its settled history and retires an unfinished fixed plan', () => {
  const state = posting();
  state.service = { nextDay: 1, active: { plan: 0 }, disrupted: 2, completed: 3 };
  const restored = restoreGame(JSON.stringify(state), 0);
  assert.deepEqual(restored.service, { active: null, nextDay: 8, started: 6, disrupted: 2, completed: 3, abandoned: 1 });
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
