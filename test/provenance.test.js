import assert from 'node:assert/strict';
import test from 'node:test';
import { advanceShift, assignTeams, bookContact, migrateTimeSettings, newGame, respond } from '../src/sim.js';
import { eventConfidence, investigate, noticeKey, provenanceOptions } from '../src/provenance.js';

function sample(predicate) {
  let s = newGame(0);
  for (let i = 0; i < 1600; i++) {
    s = advanceShift(bookContact(bookContact(s, 'dispatcher'), 'porter'));
    for (const f of s.assessments.filter(a => !a.review && a.opened === s.shift)) {
      const o = s.origins?.[noticeKey(f)];
      if (o && predicate(o, f, s)) return { s, f, o };
    }
  }
  assert.fail('sample did not occur');
}

test('a forged and an authentic false notice can start indistinguishable linked files', () => {
  const { s, f, o } = sample((o, f) => o.planted && f.notice);
  assert.equal(f.truth, false);
  assert.equal(s.leads.find(l => l.notice.id === o.id).truth, false);
  assert.equal(investigate(s, f.id, 'challenge'), s);
  const other = structuredClone(s);
  other.origins[o.id].planted = false;
  assert.deepEqual(other.assessments, s.assessments);
  assert.deepEqual(other.leads, s.leads);
  assert.deepEqual(provenanceOptions(s, f), provenanceOptions(other, f));
  const first = advanceShift(s), second = advanceShift(other);
  assert.deepEqual(first.report, second.report);
  assert.deepEqual(first.assessments, second.assessments);
});

test('an origin lookup costs one field interview, persists after reload, and cannot stack', () => {
  const { s, o, f } = sample((o, f, s) => s.assignments[o.from] > 0 && !f.watch);
  const request = investigate(s, f.id, 'team');
  assert.equal(investigate(request, f.id, 'team'), request);
  const audited = advanceShift(migrateTimeSettings(JSON.parse(JSON.stringify(request))));
  const file = audited.assessments.find(a => a.id === f.id);
  assert.equal(audited.origins[o.id].check.reader, 'Field team');
  assert.ok(!file.evidence.some(e => e.family === 'field-0' && e.shift === audited.shift));
  assert.ok(advanceShift(s).assessments.find(a => a.id === f.id).sourceRatios['field-0']);
  assert.equal(investigate(audited, f.id, 'contact'), audited);
  let vacated = request;
  while (vacated.assignments[o.from]) vacated = assignTeams(vacated, o.from, -1);
  assert.equal(advanceShift(vacated).origins[o.id].check, undefined);
});

test('advance-covered contacts share one audit across a queued review and a committed parent', () => {
  const { s, f, o } = sample((o, f, s) => o.contact && f.notice && o.registerMissing
    && s.assessments.length < 4 && !s.assessments.some(a => a.districtId === 'north-ward')
    && f.watch && (s.reopenAt['north-ward'] ?? 0) <= s.shift + 1);
  const checked = investigate(s, f.id, 'contact');
  assert.equal(checked.budget, s.budget - 4);
  assert.equal(checked.assessments.find(a => a.id === f.id).confidence, f.confidence);
  const next = advanceShift(respond(checked, f.id, 'dismiss'));
  const child = next.assessments.find(a => a.review && noticeKey(a) === o.id);
  assert.ok(child);
  assert.equal(child.confidence, eventConfidence(child));
  assert.equal(provenanceOptions(next, child).challenge, true);
  assert.equal(investigate(next, child.id, 'team'), next);
  const challenged = investigate(next, child.id, 'challenge');
  assert.equal(investigate(challenged, child.id, 'challenge'), challenged);
});

test('a justified or mistaken accusation settles once at the verdict; unchecked plants are archived too', () => {
  for (const planted of [true, false]) {
    const { s, f, o } = sample(o => o.contact && o.registerMissing && o.planted === planted);
    s.trust = 55;
    let quiet = investigate(s, f.id, 'contact');
    let accused = investigate(quiet, f.id, 'challenge');
    // Isolate the verdict's trust effect from the effect of holding a copy.
    quiet.leads = structuredClone(accused.leads);
    quiet.origins[o.id].hops = structuredClone(accused.origins[o.id].hops);
    while (accused.shift < f.deadline) {
      assert.equal(accused.trust, quiet.trust);
      assert.ok(!accused.report.events.some(e => e.caseId === f.id && e.title.endsWith('notice')));
      accused = advanceShift(accused);
      quiet = advanceShift(quiet);
    }
    assert.equal(accused.trust - quiet.trust, planted ? 6 : -8);
    const verdict = accused.report.events.filter(e => e.title.startsWith(f.title.split(' · ')[0]) && e.title.endsWith(planted ? 'planted notice' : 'authentic notice'));
    assert.equal(verdict.length, 1);
    assert.match(verdict[0].detail, /first seen/);
    assert.equal(accused.origins[o.id], undefined);
    if (planted) {
      let unchecked = s;
      while (unchecked.shift < o.deadline) unchecked = advanceShift(unchecked);
      assert.ok(unchecked.report.events.some(e => e.title.endsWith('planted notice')));
    }
  }
});

test('a late booking and an interview due at the verdict cannot buy a lookup', () => {
  const { s, f, o } = sample((o, f) => !o.contact && f.notice);
  assert.equal(investigate(bookContact(s, 'dispatcher'), f.id, 'contact').origins[o.id].check, undefined);
  let late = s;
  while (late.shift < f.deadline - 1) late = advanceShift(late);
  assert.equal(investigate(late, f.id, 'team'), late);
});

test('exposure moves the couriers only at verdict and leaves both promised inspections in force', () => {
  const { s, f, o } = sample(o => o.contact && o.planted && o.registerMissing);
  const guarded = o.relay ? 'relay' : 'direct';
  const other = o.relay ? 'direct' : 'relay';
  s.office.guards = { [other]: f.deadline + 3 };
  const start = investigate(s, f.id, 'contact');
  let quiet = start, challenge = investigate(start, f.id, 'challenge');
  while (quiet.shift < f.deadline) {
    assert.deepEqual(quiet.office, challenge.office);
    quiet = advanceShift(quiet);
    challenge = advanceShift(challenge);
  }
  assert.equal(challenge.office.period, quiet.office.period + 1);
  assert.equal(challenge.office.guards[guarded], f.deadline + 11);
  assert.equal(challenge.office.guards[other], f.deadline + 3);
  const record = challenge.routeArchive.find(r => r.issued === f.opened && r.district === f.districtId);
  assert.equal(record.exposed, true);
  assert.equal(record.shift, f.deadline);
  const saved = migrateTimeSettings(JSON.parse(JSON.stringify(challenge)));
  assert.deepEqual(advanceShift(saved).office, advanceShift(challenge).office);
});

test('opposite secret courier postings give the same opening forecast with the same public record', () => {
  let state = newGame(0);
  for (let i = 0; i < 100; i++) {
    state = advanceShift(state);
    if (!state.office || Object.values(state.origins).some(o => o.deadline <= state.shift + 1)) continue;
    const flipped = structuredClone(state);
    flipped.office.favorsRelay = !state.office.favorsRelay;
    const normal = advanceShift(state);
    const alternate = advanceShift(flipped);
    const f = normal.assessments.find(a => a.opened === normal.shift && !a.review);
    if (!f) continue;
    const twin = alternate.assessments.find(a => a.id === f.id);
    assert.equal(twin.prior, f.prior);
    assert.equal(twin.confidence, f.confidence);
    return;
  }
  assert.fail('expected a fresh forecast between verdicts');
});

test('genuine-notice estimates agree across routes, register findings and older saved priors', () => {
  const { s, f, o } = sample(o => o.contact);
  const estimates = [];
  for (const relay of [false, true]) {
    for (const missing of [false, true]) {
      const old = structuredClone(s);
      Object.assign(old.origins[o.id], { relay, risk: relay ? .24 : .06, registerMissing: missing });
      old.routeArchive = [{ relay, planted: missing, shift: old.shift - 1 }];
      const oldFile = old.assessments.find(a => a.id === f.id);
      oldFile.prior *= 1 - old.origins[o.id].risk;
      oldFile.confidence = 1;
      const resumed = migrateTimeSettings(old);
      const checked = investigate(resumed, f.id, 'contact');
      assert.equal(checked.origins[o.id].check.missing, missing);
      const result = checked.assessments.find(a => a.id === f.id);
      estimates.push(result.confidence);
      assert.equal(result.prior, f.prior);
      assert.equal(result.confidence, resumed.assessments.find(a => a.id === f.id).confidence);
    }
  }
  assert.deepEqual(estimates, Array(4).fill(f.confidence));
});

test('a challenge holds queued copies for either register verdict, including after a reload', () => {
  for (const planted of [false, true]) {
    const { s, f, o } = sample(o => o.contact && o.registerMissing && o.planted === planted);
    let state = investigate(investigate(s, f.id, 'contact'), f.id, 'challenge');
    state = migrateTimeSettings(JSON.parse(JSON.stringify(state)));
    while (state.shift < o.deadline) {
      assert.ok(state.leads.find(l => l.notice.rootId === o.id)?.notice.held);
      assert.ok(!state.assessments.some(a => a.review && noticeKey(a) === o.id));
      assert.ok(!state.routeArchive?.some(r => r.issued === f.opened && r.type === f.type));
      state = advanceShift(state);
    }
    const verdict = state.routeArchive.find(r => r.issued === f.opened && r.type === f.type);
    assert.equal(verdict.hops.length, 1);
    assert.equal(verdict.hops[0].held, true);
    assert.equal(verdict.exposed, planted);
  }
});
