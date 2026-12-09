import { sourceAccount } from '../src/accounts.js';
import { petitions as petitionCopy } from '../src/finding-copy.js';
import assert from 'node:assert/strict';
import test from 'node:test';
import { DOSSIERS } from '../src/content.js';
import { assignment, dossierCopy } from '../src/assignments.js';
import {
  newGame, advanceDay, assessReport, gradeAgent, handleSuspect, meetAgent,
  noteSuspect, restoreGame, stationView,
} from '../src/sim.js';

function until(state, day) {
  while (state.day < day) state = advanceDay(state);
  return state;
}
const report = (state, id) => stationView(state).reports.find(f => f.id === id);

test('the event closes the cable window and late evidence survives in both files', () => {
  const start = newGame(0, 5);
  const file = start.files[0];
  start.trust = 4;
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
  // Only the liaison return arrives unasked; it lands after the event.
  assert.deepEqual(settled.laterEvidence.map(e => e.source), ['Western liaison desk']);
});

test('each posting deals ten of twenty dossiers per desk, opens them all, and their returns persist separately', () => {
  const start = newGame(0, 11);
  const dealt = Object.values(start.hand).flatMap(pool => pool.slice(0, 10));
  assert.ok(Object.values(start.hand).every(pool => pool.length === 20));
  assert.notDeepEqual(newGame(0, 12).hand, start.hand);
  const state = until(start, 105);
  const desk = stationView(state);
  const opened = new Set(state.files.map(f => f.dossierId));
  assert.ok(dealt.every(id => opened.has(id)));
  // Spent hands are topped up from the rest of the desk, and an operation brings its route in.
  assert.ok([...opened].every(id => dealt.includes(id) || state.drawn?.includes(id) ||
    state.hand[DOSSIERS.find(d => d.id === id).agentId].indexOf(id) < state.dealt[DOSSIERS.find(d => d.id === id).agentId]));
  for (const dossier of DOSSIERS.filter(d => opened.has(d.id))) {
    const file = state.files.findLast(f => f.dossierId === dossier.id);
    const r = desk.reports.find(r => r.id === file.id);
    assert.equal(r.testimony, sourceAccount(dossier, file.supports, file.kind));
    const expected = file.harm && !file.harmFromTransfer ? petitionCopy[dossier.id][file.truth ? 1 : 2] :
      file.truth ? dossier.confirmed : dossier.contradicted;
    assert.ok(r.outcome.detail.startsWith(expected));
    assert.ok(state.network[dossier.agentId].facts[dossier.id]);
    for (const ref of r.references) assert.ok(report(state, ref).outcome.day <= r.opened);
  }
  assert.deepEqual(restoreGame(JSON.stringify(state), 0), state);
});

test('custody reverses the question and a related court finding changes its odds', () => {
  const volumes = DOSSIERS.find(d => d.id === 'volumes');
  const own = { truth: true, count: 1, id: 'R-001' };
  const related = { truth: true, count: 1, id: 'R-002' };
  const moved = assignment([volumes], { volumes: own, blacklists: related }, 0);
  const stayed = assignment([volumes], { volumes: { ...own, truth: false }, blacklists: related }, 0);
  assert.deepEqual(moved.references, [own.id, related.id]);
  assert.equal(stayed.reversal, false);
  assert.match(dossierCopy(volumes, moved.reversal).claim, /return the remand books/);
  assert.notEqual(moved.prior, stayed.prior);
  assert.notEqual(stayed.prior, assignment([volumes], { volumes: { ...own, truth: false } }, 0).prior);
});

test('acting on a directed petition costs an appeal and brings another attempt sooner', () => {
  let state = newGame(0, 53);
  while (!state.files.some(f => f.lie && f.opened === state.day) && state.day < 200) state = advanceDay(state);
  const lie = state.files.find(f => f.lie && f.opened === state.day);
  assert.ok(lie);
  state.trust = 0;
  lie.eventDay = Math.max(lie.eventDay, state.day + 2);
  const belief = lie.supports ? 'credit' : 'doubt';
  const accepted = until(assessReport(state, lie.id, belief, 'send'), lie.eventDay + 1);
  const held = until(assessReport(state, lie.id, belief, 'hold'), lie.eventDay + 1);
  assert.ok(report(accepted, lie.id).outcome.harm);
  assert.equal(report(held, lie.id).outcome.harm, lie.unaided !== lie.truth);
  assert.ok(held.handler.waitUntil > accepted.handler.waitUntil);
  assert.ok(accepted.handler.credit >= 2);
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

test('meetings cost time, never the agent: the report comes the next day and back-to-back visits need a rest day', () => {
  let state = newGame(0, 8);
  const id = stationView(state).agents.find(a => a.canMeet).id;
  let meetings = 0;
  for (let i = 0; i < 60; i++) {
    const next = meetAgent(state, id);
    if (next !== state) {
      meetings++;
      assert.equal(next.files.length, state.files.length);
      assert.ok(stationView(next).agents.find(a => a.id === id).reportDue);
      const morning = advanceDay(next);
      assert.ok(morning.files.some(f => f.channel === 'meeting' && f.opened === morning.day && f.dossierId));
      state = morning;
    } else state = advanceDay(state);
  }
  assert.ok(meetings > 20);
  assert.equal(state.network[id].loss, null);
});

test('a dated HQ request survives filing and grade, timeliness and accuracy affect standing', () => {
  const start = newGame(0, 93);
  const req = stationView(start).hq.requirement;
  const file = start.files.find(f => f.id === req.id);
  const id = report(start, file.id).agentId;
  file.supports = file.truth;
  function send(grade, correct) {
    const belief = correct === file.truth ? 'credit' : 'doubt';
    const state = assessReport(gradeAgent(start, id, report(start, file.id).subject, grade), file.id, belief, 'send');
    assert.deepEqual(stationView(state).hq.requirement, req);
    return until(state, file.eventDay + 1).trust;
  }
  assert.ok(send('A', true) > 0);
  assert.ok(send('A', false) < send('A', true));
  assert.ok(until(start, file.eventDay + 1).trust < 0);
  const late = until(start, file.eventDay - 1);
  late.trust = -5;
  assert.equal(report(assessReport(late, file.id, 'credit', 'send'), file.id).decision.acted, true);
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

test('returning after a long absence preserves the entire posting until manual advance', () => {
  const start = newGame(0, 44);
  const resumed = restoreGame(JSON.stringify(start), 30 * 24 * 60 * 60 * 1000);
  assert.deepEqual(resumed, start);
  assert.deepEqual(advanceDay(resumed), advanceDay(start));
});

test('previous-edition decisions retain their original finding clock and testimony', () => {
  const old = newGame(0, 7);
  old.version = 'counterintel-station-1';
  const file = old.files[0];
  delete file.eventDay;
  file.dossierId = 'volumes';
  file.petition = false;
  file.decision = { day: 1, belief: 'credit', disposition: 'send', sourceGrade: 'B', priority: true };
  old.files = [file];
  const migrated = restoreGame(JSON.stringify(old), 0);
  const record = report(until(migrated, 3), file.id);
  assert.equal(record.title, 'Custody volumes');
  assert.equal(record.outcome.truth, file.truth);
  assert.equal(record.decision.sourceGrade, 'B');
});

test('holding and expiry leave the same choice to the petitioner; a filed cable spares them', () => {
  let start = newGame(0, 7);
  while (!start.files.some(f => f.petition && !f.decision)) start = advanceDay(start);
  const f = start.files.find(f => f.petition && !f.decision);
  f.eventDay = start.day + 1;
  for (const truth of [true, false]) {
    f.truth = truth;
    const correct = truth ? 'credit' : 'doubt';
    for (const unaided of [true, false]) {
      f.unaided = unaided;
      for (const order of [start, assessReport(start, f.id, correct, 'hold')]) {
        const returned = report(until(order, f.eventDay + 1), f.id);
        assert.equal(returned.decision.acted, false);
        assert.equal(returned.outcome.harm, unaided !== truth);
      }
      const sent = assessReport({ ...start, trust: -8 }, f.id, correct, 'send');
      assert.equal(report(until(sent, f.eventDay + 1), f.id).outcome.harm, false);
    }
  }
});

test('standing changes the weight HQ gives a signed endorsement but never delays the cable', () => {
  const start = newGame(0, 82);
  const f = stationView(start).reports[0];
  const endorsed = gradeAgent(start, f.agentId, f.subject, 'A');
  const send = (trust, state) => report(assessReport({ ...state, trust }, f.id, 'credit', 'send'), f.id).decision;
  assert.equal(send(-1, endorsed).delay, 0);
  assert.equal(send(-1, start).delay, 0);
  assert.equal(send(-8, endorsed).delay, 0);
  assert.equal(send(-8, endorsed).acted, true);
  assert.ok(send(7, endorsed).gradeWeight > send(-1, endorsed).gradeWeight);
});

test('a confirmed referral earns trust and the next source comes from the surviving vulnerable agents', () => {
  const start = newGame(0, 6);
  const original = start.doubleAgent;
  const state = handleSuspect(noteSuspect(start, original), original, 'refer');
  assert.ok(state.trust > start.trust);
  assert.equal(stationView(state).agents.find(a => a.id === original).referral, 'confirmed');
  let next = restoreGame(JSON.stringify(state), 0);
  while (next.doubleAgent === original && next.day < 400) next = advanceDay(next);
  const signs = stationView(next).reports.filter(r => r.agentId === next.doubleAgent && r.remark && r.opened < next.day);
  assert.ok(new Set(signs.map(r => r.opened)).size >= 2);
  assert.ok(['rook', 'wick', 'seam'].includes(next.doubleAgent));
  assert.notEqual(next.doubleAgent, original);
  assert.equal(next.network[original].loss, state.network[original].loss);
  const alternate = structuredClone(next);
  alternate.handler.successor = false;
  alternate.doubleAgent = original;
  assert.deepEqual(stationView(alternate), stationView(next));
});
