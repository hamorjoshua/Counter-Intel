import test from 'node:test';
import { DOSSIERS } from '../src/content.js';
import { access } from '../src/accounts.js';
import assert from 'node:assert/strict';
import { newGame, advanceDay, assessReport, gradeAgent, meetAgent, stationView, restoreGame } from '../src/sim.js';

test('honest observations within access outperform relayed accounts and the public breakdown matches settled files', () => {
  let near = 0, nearRight = 0, far = 0, farRight = 0;
  let outside = 0, outsideRight = 0, relayed = 0, relayedRight = 0;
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
        } else if (r.kind === 'Firsthand') {
          outside++;
          outsideRight += correct;
        } else if (r.subject === agent.primarySubject) {
          relayed++;
          relayedRight += correct;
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
  assert.ok(nearRight / near > .82 && nearRight / near < .92);
  assert.ok(outside > 50 && outsideRight / outside > .57 && outsideRight / outside < .81);
  assert.ok(relayed > 50 && relayedRight / relayed < .76);
  assert.ok(farRight / far < .62);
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

test('with sparse records all grades get ordinary review and endorsements have limited weight', () => {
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

test('a checked source shifts attempts from firsthand access to weaker accounts', () => {
  const own = DOSSIERS.find(d => d.id === 'coach');
  const shifted = { close: 0, other: 0 };
  const attempts = { close: 0, other: 0 };
  for (let seed = 1; seed <= 800; seed++) {
    const initial = newGame(0, seed);
    initial.doubleAgent = own.agentId;
    initial.handler.credit = 5;
    const template = initial.files[0];
    const earlier = Array.from({ length: 4 }, (_, i) => ({ ...template, id: 'old-' + i,
      dossierId: own.id, opened: -5, eventDay: -3, kind: 'Firsthand', supports: true,
      decision: { disposition: 'send', belief: 'credit' } }));
    initial.files.push(...earlier);
    const ordinary = meetAgent(initial, own.agentId);
    for (const f of earlier) f.decision.disposition = 'hold';
    const checked = meetAgent(initial, own.agentId);
    if (checked.files.length === initial.files.length) continue;
    const normal = ordinary.files[0], watched = checked.files[0];
    const bucket = watched.kind === 'Firsthand' && access(DOSSIERS.find(d => d.id === watched.dossierId)).within ? 'close' : 'other';
    attempts[bucket] += Number(watched.lie);
    shifted[bucket] += Number(watched.lie) - Number(normal.lie);
  }
  assert.ok(attempts.close > 0 && attempts.other > 0);
  assert.ok(shifted.close < -4 && shifted.other > 4, JSON.stringify({ shifted, attempts }));
});

test('HQ compares the filed grade with settled findings on that subject and preserves its judgment', () => {
  const initial = newGame(0, 7);
  const file = initial.files[0];
  const agent = stationView(initial).reports[0].agentId;
  const order = (state, grade) => assessReport(gradeAgent(state, agent, grade), file.id,
    file.truth ? 'credit' : 'doubt', 'send');
  assert.equal(order(initial, 'F').files[0].decision.delay, 0);
  assert.equal(order(initial, 'F').files[0].decision.gradeAdjustment, 0);
  file.eventDay = 4;
  // Three published findings out of six support this source, plus a seventh
  // with its return still in transit. The seventh cannot affect today's grade.
  for (let i = 0; i < 7; i++) initial.files.push({ ...file, id: 'prior-' + i,
    opened: -4, eventDay: i === 6 ? 1 : -1, truth: true, supports: i < 3, decision: null });
  const supported = order(initial, 'D'), overstated = order(initial, 'A'), ungraded = order(initial, 'F');
  const read = s => s.files[0].decision;
  assert.ok(read(supported).gradeAdjustment > 0 && read(overstated).gradeAdjustment < 0);
  assert.ok(read(ungraded).delay > read(supported).delay);
  assert.ok(read(overstated).delay > read(supported).delay);
  const strong = structuredClone(initial);
  for (const past of strong.files.filter(f => f.id.startsWith('prior-'))) past.supports = past.truth;
  for (let i = 0; i < 6; i++) strong.files.push({ ...strong.files.at(-2), id: 'extra-' + i, eventDay: -1 });
  assert.ok(read(order(strong, 'A')).gradeWeight > read(overstated).gradeWeight);
  const unseen = structuredClone(initial);
  unseen.files.at(-1).truth = !unseen.files.at(-1).truth;
  assert.deepEqual(read(order(unseen, 'D')), read(supported));
  const other = DOSSIERS.find(d => d.agentId === agent && access(d).subject !== stationView(initial).reports[0].subject);
  for (let i = 0; i < 12; i++) unseen.files.push({ ...file, dossierId: other.id, id: 'other-' + i,
    opened: -4, eventDay: -1, truth: true, supports: true, decision: null });
  assert.deepEqual(read(order(unseen, 'D')), read(supported));
  const atReturn = s => { while (s.day <= file.eventDay) s = advanceDay(s); return s; };
  assert.ok(atReturn(supported).trust > atReturn(overstated).trust);
  const changed = gradeAgent(supported, agent, 'A');
  assert.deepEqual(atReturn(changed).files.find(f => f.id === file.id).decision, read(supported));
});
