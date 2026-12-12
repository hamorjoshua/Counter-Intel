import { relayed } from '../src/relayed.js';
import test from 'node:test';
import { DOSSIERS } from '../src/content.js';
import { witnesses } from '../src/city.js';
import { access } from '../src/accounts.js';
import assert from 'node:assert/strict';
import { newGame, advanceDay, assessReport, commissionCheck, gradeAgent, meetAgent, moveTeam, stationView, restoreGame } from '../src/sim.js';
import { meetFresh } from './meetings.js';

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
          assert.notEqual(r.testimony, DOSSIERS.find(d => d.title === r.title)?.testimony[r.supports ? 'for' : 'against']);
          assert.doesNotMatch(r.testimony, /Their words were/);
          far++;
          farRight += correct;
        }
        if (r.remark) innocentSigns.add(agent.id);
      }
      for (const r of desk.reports.filter(f => f.peer?.agentId === agent.id && f.outcome)) {
        const bucket = (expected[r.peer.subject] ??= {})[r.peer.kind] ??= { correct: 0, total: 0 };
        bucket.total++;
        bucket.correct += Number(r.peer.supports === r.outcome.truth);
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

test('a question spends the day’s visit like fresh reporting; the statement arrives the next day in the same family', () => {
  let completed = 0;
  for (let seed = 1; seed <= 20; seed++) {
    const start = newGame(0, seed);
    const first = stationView(start).reports[0];
    const agent = first.agentId;
    if (start.files[0].eventDay <= start.day + 1) continue;
    start.team = { sectorId: DOSSIERS.find(d => d.sectorId !== first.sectorId).sectorId, since: 0 }; // Surveillance posted elsewhere.
    const asked = meetAgent(start, agent, first.id);
    const fresh = meetAgent(start, agent);
    completed++;
    assert.equal(fresh.files.length, start.files.length);
    assert.equal(fresh.pendingReports.length, 1);
    assert.equal(asked.files.length, start.files.length);
    assert.equal(stationView(asked).reports[0].answer, null);
    assert.equal(stationView(asked).reports[0].answerDue, start.day + 1);
    // The statement is on file the next morning and adds no independent document weight.
    const questioned = advanceDay(asked);
    const unasked = stationView(advanceDay(start)).reports.find(r => r.id === first.id);
    const filed = stationView(questioned).reports.find(r => r.id === first.id);
    assert.equal(filed.answer.family, filed.family);
    assert.deepEqual(filed.evidence, unasked.evidence);
    assert.equal(filed.confidence, unasked.confidence);
    assert.equal(filed.credibility, unasked.credibility);
    assert.ok(filed.answer.text);
    assert.equal(meetAgent(asked, agent), asked);
    assert.equal(meetAgent(asked, agent, first.id), asked);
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
      const state = gradeAgent({ ...start, trust }, r.agentId, r.subject, grade);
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
    const normal = meetFresh(initial, own.agentId).file;
    for (const f of earlier) f.decision.disposition = 'hold';
    const watched = meetFresh(initial, own.agentId).file;
    if (!normal || !watched) continue;
    const bucket = watched.kind === 'Firsthand' && access(DOSSIERS.find(d => d.id === watched.dossierId)).within ? 'close' : 'other';
    attempts[bucket] += Number(watched.lie);
    shifted[bucket] += Number(watched.lie) - Number(normal.lie);
  }
  assert.ok(attempts.close > 0 && attempts.other > 0);
  assert.ok(shifted.close < -4 && shifted.other > 4, JSON.stringify({ shifted, attempts }));
});

test('subject grades are independent, persist, and inherit the former single grade on migration', () => {
  const start = newGame(0, 7);
  const r = stationView(start).reports[0];
  const grades = start.network[r.agentId].grades;
  const other = Object.keys(grades).find(s => s !== r.subject);
  const marked = gradeAgent(gradeAgent(start, r.agentId, r.subject, 'D'), r.agentId, other, 'B');
  const related = DOSSIERS.find(d => d.agentId === r.agentId && access(d).subject === other);
  marked.files.push({ ...marked.files[0], id: 'another-open-file', dossierId: related.id, reversal: false, petition: false });
  const both = stationView(marked).reports;
  assert.equal(both[0].sourceGrade, 'D');
  assert.equal(both.at(-1).sourceGrade, 'B');
  assert.deepEqual(restoreGame(JSON.stringify(marked), 0), marked);
  assert.equal(marked.network[r.agentId].grades[other], 'B');
  for (const source of Object.values(start.network)) { delete source.grades; source.grade = 'C'; }
  const migrated = restoreGame(JSON.stringify(start), 0);
  assert.deepEqual(Object.values(migrated.network[r.agentId].grades), ['C', 'C']);
});

test('HQ scores a frozen forecast only on return and credits a justified downgrade even if the station doubts its source', () => {
  const start = newGame(0, 18);
  const r = stationView(start).reports[0];
  const file = start.files[0];
  // The warning goes against a clean record on the very same subject.
  for (let i = 0; i < 6; i++) start.files.push({ ...file, id: 'earlier-' + i,
    opened: -5, eventDay: -2, truth: true, supports: true, decision: null });
  assert.equal(stationView(start).agents.find(a => a.id === r.agentId).record.correct, 6);
  const settle = (grade, correct) => {
    file.supports = correct ? file.truth : !file.truth;
    const marked = gradeAgent(start, r.agentId, r.subject, grade);
    const sent = assessReport(marked, r.id, file.truth ? 'credit' : 'doubt', 'send');
    assert.equal(sent.files[0].decision.gradeAdjustment, undefined);
    assert.equal(stationView(sent).hq.grades[grade].total, 0);
    let state = gradeAgent(sent, r.agentId, r.subject, 'F');
    while (state.day <= file.eventDay) state = advanceDay(state);
    const view = stationView(state);
    assert.deepEqual(view.hq.grades[grade], { total: 1, correct: Number(correct), cablesCorrect: 1 });
    const result = view.reports.find(f => f.id === r.id).decision;
    assert.equal(result.sourceGrade, grade);
    return { trust: state.trust, score: result.gradeAdjustment };
  };
  for (const correct of [true, false]) {
    const high = settle('A', correct), low = settle('D', correct);
    assert.equal(high.score > 0, correct);
    assert.equal(low.score > 0, !correct);
    assert.equal(high.trust > low.trust, correct);
  }
});

test('future cable weight follows confirmed predictions under that letter and ignores held assessments', () => {
  const start = newGame(0, 22);
  const r = stationView(start).reports[0];
  const predictions = (correct, disposition = 'send') => {
    const state = gradeAgent(start, r.agentId, r.subject, 'A');
    for (let i = 0; i < 10; i++) state.files.push({ ...state.files[0], id: 'past-' + i, eventDay: -2,
      opened: -5, truth: true, supports: correct,
      decision: { disposition, sourceGrade: 'A', belief: 'credit', forecast: .94, day: -3 } });
    const sent = assessReport(state, r.id, 'credit', 'send');
    return sent.files[0].decision;
  };
  assert.ok(predictions(true).gradeWeight > predictions(false).gradeWeight);
  assert.equal(predictions(false).delay, 0);
  assert.deepEqual(predictions(true, 'hold'), predictions(false, 'hold'));
});

test('F carries no review delay however many findings have settled on its subject', () => {
  const state = newGame(0, 16);
  const r = stationView(state).reports[0];
  const past = { ...state.files[0], eventDay: -2, opened: -5 };
  for (let i = 0; i < 2; i++) state.files.push({ ...past, id: 'returned-' + i });
  assert.equal(stationView(state).reports[0].reviewDays, 0);
  assert.equal(assessReport(state, r.id, 'credit', 'send').files[0].decision.forecast, null);
  state.files.push({ ...past, id: 'third-return' });
  assert.equal(stationView(state).reports[0].reviewDays, 0);
});

test('routine reports retain firsthand coverage on the source’s own desk', () => {
  const ordinary = [];
  const handovers = [];
  // Each posting deals a different hand, so more postings are needed for the handover sample.
  for (let seed = 1; seed <= 1536; seed++) {
    for (const file of newGame(0, seed).files) {
      const dossier = DOSSIERS.find(d => d.id === file.dossierId);
      if (!access(dossier).within) continue;
      const group = witnesses[dossier.id] ? handovers : ordinary;
      group.push(file.kind);
    }
  }
  const firsthandShare = group => group.filter(kind => kind === 'Firsthand').length / group.length;
  assert.ok(ordinary.length > 200 && handovers.length > 100);
  assert.ok(firsthandShare(ordinary) > .86);
  assert.ok(firsthandShare(handovers) > .40 && firsthandShare(handovers) < .62);
});

test('corrections and confirmations both carry evidence and both can mislead', () => {
  const replies = { right: [], wrong: [] };
  for (let seed = 1; seed <= 640; seed++) {
    const start = newGame(0, seed);
    const file = start.files[0];
    const source = stationView(start).reports[0].agentId;
    start.doubleAgent = start.rotation.find(id => id !== source);
    file.kind = 'Relayed';
    file.lie = false;
    for (const initial of ['right', 'wrong']) {
      file.supports = initial === 'right' ? file.truth : !file.truth;
      const reply = meetAgent(start, source, file.id).files[0].answer;
      if (reply) replies[initial].push(reply.response);
    }
  }
  const share = (group, response) => group.filter(reply => reply === response).length / group.length;
  assert.ok(replies.wrong.length > 550);
  const falseCorrection = share(replies.right, 'corrected');
  const falseConfirmation = share(replies.wrong, 'confirmed');
  assert.ok(falseCorrection > .08 && falseConfirmation > .10);
  assert.ok(share(replies.wrong, 'corrected') > falseCorrection + .30);
  assert.ok(share(replies.right, 'confirmed') > falseConfirmation + .30);
});

test('a registry check takes a day, one claim at a time, and brings in the dossier’s own record', () => {
  let state = newGame(0, 31);
  while (!state.files.some(f => !f.decision && f.eventDay > state.day + 1)) state = advanceDay(state);
  const file = state.files.find(f => !f.decision && f.eventDay > state.day + 1);
  const before = stationView(state).reports.find(r => r.id === file.id);
  assert.ok(before.canCheck);
  const ordered = commissionCheck(state, file.id);
  const pending = stationView(ordered).reports.find(r => r.id === file.id);
  assert.equal(pending.checkDue, state.day + 1);
  assert.ok(!pending.evidence.some(e => e.instrument === 'registry'));
  assert.equal(commissionCheck(ordered, file.id), ordered);
  const other = ordered.files.find(f => f.id !== file.id && !f.decision && f.eventDay > state.day + 1);
  if (other) assert.equal(commissionCheck(ordered, other.id), ordered);
  const morning = advanceDay(ordered);
  const filed = stationView(morning).reports.find(r => r.id === file.id);
  const check = filed.evidence.find(e => e.instrument === 'registry');
  assert.ok(check && !check.echo);
  assert.equal(check.source, DOSSIERS.find(d => d.id === file.dossierId).origin);
  const unchecked = stationView(advanceDay(state)).reports.find(r => r.id === file.id);
  assert.notEqual(filed.confidence, unchecked.confidence);
  assert.deepEqual(stationView(restoreGame(JSON.stringify(morning), 0)), stationView(morning));
  const late = structuredClone(state);
  late.files.find(f => f.id === file.id).eventDay = state.day + 1;
  assert.equal(commissionCheck(late, file.id), late);
});

test('the station holds one interview a day, whichever agent it is', () => {
  const start = newGame(0, 12);
  const [first, second] = stationView(start).agents.filter(a => a.canMeet);
  const met = meetAgent(start, first.id);
  assert.notEqual(met, start);
  assert.equal(meetAgent(met, second.id), met);
  assert.ok(stationView(met).desk.interview);
  assert.ok(!stationView(met).agents.some(a => a.canQuestion));
  const tomorrow = advanceDay(met);
  assert.notEqual(meetAgent(tomorrow, first.id), tomorrow);
});

test('the surveillance team files on every open claim at its post, and a move takes a day', () => {
  let state = newGame(0, 19);
  while (!state.files.some(f => !f.decision && f.eventDay > state.day + 2)) state = advanceDay(state);
  const file = state.files.find(f => !f.decision && f.eventDay > state.day + 2);
  const sectorId = DOSSIERS.find(d => d.id === file.dossierId).sectorId;
  const away = stationView(state).team.sectorId === sectorId ? moveTeam(state, DOSSIERS.find(d => d.sectorId !== sectorId).sectorId) : state;
  const settled = away === state ? state : advanceDay(away);
  assert.ok(!settled.files.find(f => f.id === file.id).decision && file.eventDay > settled.day + 2);
  const ordered = moveTeam(settled, sectorId);
  assert.equal(moveTeam(ordered, sectorId), ordered);
  assert.equal(stationView(ordered).team.next, sectorId);
  assert.equal(stationView(ordered).bookings.team, sectorId);
  const arrived = advanceDay(ordered);
  assert.equal(stationView(arrived).team.sectorId, sectorId);
  assert.equal(stationView(arrived).team.next, null);
  assert.ok(!stationView(arrived).reports.find(r => r.id === file.id).evidence.some(e => e.instrument === 'watch'));
  const filed = advanceDay(arrived);
  const view = stationView(filed);
  const seen = view.reports.find(r => r.id === file.id).evidence.filter(e => e.instrument === 'watch');
  assert.equal(seen.length, 1);
  assert.ok(['photograph', 'aerial', 'intercept'].includes(seen[0].medium));
  assert.equal(seen[0].observed, arrived.day);
  assert.equal(seen[0].text, view.reports.find(r => r.id === file.id).watchLines[seen[0].supports ? 0 : 1]);
  const covered = filed.files.filter(f => f.watch?.arrives === filed.day);
  assert.ok(covered.every(f => DOSSIERS.find(d => d.id === f.dossierId).sectorId === sectorId));
  const later = stationView(advanceDay(filed)).reports.find(r => r.id === file.id).evidence.filter(e => e.instrument === 'watch');
  assert.equal(later.length, 1);
  assert.deepEqual(stationView(restoreGame(JSON.stringify(filed), 0)), view);
});

test('one daily surveillance order stands alongside one interview, even after reloading', () => {
  const start = newGame(0, 4);
  const { team, reports } = stationView(start);
  const report = reports.find(r => r.askInTime);
  const [destination, alternate] = [...new Set(DOSSIERS.map(d => d.sectorId))].filter(id => id !== team.sectorId);
  assert.equal(moveTeam(start, team.sectorId), start);
  const sent = moveTeam(start, destination);
  const asked = meetAgent(sent, report.agentId, report.id);
  const restored = restoreGame(JSON.stringify(asked), 0);
  const { bookings } = stationView(restored);
  assert.equal(bookings.team, destination);
  assert.deepEqual(bookings.interview, { agentId: report.agentId, reportId: report.id });
  for (const id of [team.sectorId, destination, alternate]) assert.equal(moveTeam(restored, id), restored);
  const tomorrow = advanceDay(restored);
  assert.equal(stationView(tomorrow).bookings.interview, null);
  assert.equal(stationView(tomorrow).team.sectorId, destination);
  assert.equal(stationView(moveTeam(tomorrow, alternate)).bookings.team, alternate);
});
