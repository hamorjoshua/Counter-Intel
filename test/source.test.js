import test from 'node:test';
import assert from 'node:assert/strict';
import { newGame, advanceDay, assessReport, gradeAgent, meetAgent, stationView, restoreGame } from '../src/sim.js';

test('honest observations within access outperform relayed accounts and the public breakdown matches settled files', () => {
  let near = 0, nearRight = 0, far = 0, farRight = 0;
  const innocentSigns = new Set();
  for (let seed = 1; seed <= 20; seed++) {
    let state = newGame(0, seed);
    for (let day = 0; day < 100; day++) state = advanceDay(state);
    const desk = stationView(state);
    for (const agent of desk.agents.filter(a => a.id !== state.doubleAgent)) {
      const expected = {};
      for (const r of desk.reports.filter(f => f.agentId === agent.id && f.outcome)) {
        const correct = Number(r.supports === r.outcome.truth);
        const counts = (expected[r.subject] ??= {})[r.kind] ??= { correct: 0, total: 0 };
        counts.total++;
        counts.correct += correct;
        if (r.kind === 'Firsthand' && r.subject === agent.primarySubject) {
          near++;
          nearRight += correct;
        } else if (r.kind === 'Relayed' && r.subject !== agent.primarySubject) {
          assert.match(r.testimony, /had it from/);
          far++;
          farRight += correct;
        }
        if (r.remark) innocentSigns.add(agent.id);
      }
      assert.deepEqual(agent.record.subjects, expected);
    }
  }
  assert.ok(near > 500 && far > 200);
  assert.ok(nearRight / near > .9 && farRight / far < .65);
  assert.deepEqual(innocentSigns, new Set(['rook', 'wick', 'seam']));
});

test('a question spends the same visit as fresh reporting and keeps both readings in one family', () => {
  let completed = 0;
  for (let seed = 1; seed <= 20; seed++) {
    const start = newGame(0, seed);
    const first = stationView(start).reports[0];
    const agent = first.agentId;
    const questioned = meetAgent(start, agent, first.id);
    const fresh = meetAgent(start, agent);
    assert.equal(questioned.network[agent].exposure, fresh.network[agent].exposure);
    assert.equal(questioned.network[agent].loss, fresh.network[agent].loss);
    if (questioned.network[agent].loss) continue;
    completed++;
    assert.equal(fresh.files.length, start.files.length + 1);
    assert.equal(questioned.files.length, start.files.length);
    const filed = stationView(questioned).reports[0];
    assert.equal(filed.answer.family, filed.family);
    assert.deepEqual(filed.evidence, first.evidence);
    assert.equal(filed.confidence, first.confidence);
    assert.equal(filed.credibility, first.credibility);
    assert.ok(filed.answer.text);
    assert.equal(meetAgent(questioned, agent), questioned);
    assert.equal(meetAgent(questioned, agent, first.id), questioned);
    const sent = assessReport(start, first.id, 'credit', 'send');
    assert.equal(meetAgent(sent, agent, first.id), sent);
    const restored = restoreGame(JSON.stringify(questioned), 0);
    assert.deepEqual(stationView(restored), stationView(questioned));
  }
  assert.ok(completed >= 10);
});

test('grade never inverts the review delay, endorsement weight, or trust stakes', () => {
  const start = newGame(0, 72);
  const r = stationView(start).reports[0];
  for (const trust of [-8, -3, -1, 0, 2, 4]) {
    let delay = 0, weight = Infinity;
    for (const grade of 'ABCDEF') {
      const state = gradeAgent({ ...start, trust }, r.agentId, grade);
      const filed = assessReport(state, r.id, 'credit', 'send');
      const order = stationView(filed).reports[0].decision;
      assert.ok(order.delay >= delay && order.gradeWeight <= weight);
      delay = order.delay;
      weight = order.gradeWeight;
    }
  }
});

test('a recorded account and meeting answer do not expose the current handler or an approach in progress', () => {
  let state = newGame(0, 5);
  const r = stationView(state).reports[0];
  state = meetAgent(state, r.agentId, r.id);
  const before = stationView(state);
  state.handler.approach = 'wick';
  state.handler.observations = 2;
  state.handler.lastSign = state.day;
  state.handler.credit = 100;
  state.doubleAgent = state.rotation.find(id => id !== state.doubleAgent);
  assert.deepEqual(stationView(state), before);
});

test('both directed and honest sources can correct, qualify or stand by a mistaken reading', () => {
  const counts = [new Map(), new Map()];
  for (let seed = 1; seed <= 240; seed++) {
    const state = newGame(0, seed);
    const file = state.files[0];
    const source = stationView(state).reports[0].agentId;
    file.supports = !file.truth;
    file.kind = 'Firsthand';
    for (const [i, directed] of [false, true].entries()) {
      const role = directed ? source : state.rotation.find(id => id !== source);
      const result = meetAgent({ ...state, doubleAgent: role }, source, file.id);
      const reply = result.files[0].answer?.response;
      if (reply) counts[i].set(reply, (counts[i].get(reply) ?? 0) + 1);
    }
  }
  for (const responses of counts) assert.deepEqual(new Set(responses.keys()), new Set(['corrected', 'qualified', 'confirmed']));
  assert.ok(counts[0].get('corrected') > counts[1].get('corrected'));
});
