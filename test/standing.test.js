import test from 'node:test';
import assert from 'node:assert/strict';
import { advanceShift, catchUp, hireReliefClerk, migrateTimeSettings, newGame, respond, responseOptions } from '../src/sim.js';
import { cutSource } from '../src/sources.js';
import { cityRemit, plantRate, REVIEW_SIZE } from '../src/standing.js';
import { noticeKey } from '../src/provenance.js';
import { isCityCase, FORECASTS, REVIEWS } from '../src/incidents.js';

test('a docket closes on settled outcomes and changes which actions can be filed', () => {
  let s = cutSource(newGame(0), 'halcyon-0');
  assert.equal(s.standing.docket.cuts, 1);
  assert.equal(cutSource(s, 'halcyon-0'), s);
  s.standing.docket.files = REVIEW_SIZE - 1;
  s.standing.docket.missed = 4;
  const file = s.assessments.find(f => f.districtId === 'halcyon');
  file.deadline = s.shift + 1;
  s = respond(s, file.id, 'broad');
  assert.equal(s.standing.terms, 'ordinary');
  s = advanceShift(s);
  assert.equal(s.standing.terms, 'supervised');
  const { fields } = s.standing.findings[0];
  assert.equal(fields['Missed disruptions'], 4);
  assert.equal(fields['False public alerts'], 1);
  assert.equal(fields['Sources cut'], 1);
  const ferry = s.assessments.find(f => f.type === 'breakwater' && !f.review);
  s.budget = 200;
  assert.equal(respond(s, ferry.id, 'broad'), s);
  ferry.sourceRatios['field-0'] = 3;
  assert.notEqual(respond(s, ferry.id, 'broad'), s);

  const fresh = newGame(0);
  const id = fresh.leads[0].notice.id;
  assert.equal(hireReliefClerk(fresh, id), fresh);
  fresh.standing.docket = { ...fresh.standing.docket, files: REVIEW_SIZE - 1, helped: 6 };
  fresh.assessments.find(f => f.districtId === 'halcyon').deadline = 2;
  const endorsed = advanceShift(fresh);
  assert.equal(endorsed.standing.terms, 'independent');
  fresh.standing = endorsed.standing;
  assert.notEqual(hireReliefClerk(fresh, id), fresh);
});

test('only settled plants build capacity, and exposure reduces it before the next intake', () => {
  let s = newGame(0);
  for (let i = 0; i < 300; i++) {
    s = advanceShift(s);
    const o = Object.values(s.origins ?? {}).find(o => o.planted && o.deadline === s.shift + 1);
    if (!o) continue;
    s.office.capacity = 12;
    const challenged = structuredClone(s);
    challenged.origins[o.id].challenged = true;
    const quiet = advanceShift(s), exposed = advanceShift(challenged);
    assert.ok(quiet.office.capacity > 12);
    assert.ok(exposed.office.capacity < 12);
    assert.ok(plantRate(.25, exposed.office.capacity) < plantRate(.25, quiet.office.capacity));
    assert.ok(exposed.routeArchive.some(r => r.exposed && r.issued === o.trail[0].shift));
    assert.ok(!Object.hasOwn(exposed.routeArchive[0], 'capacity'));
    return;
  }
  assert.fail('expected a settled plant');
});

test('old saves start a fresh docket and time away cannot settle cases or increase pressure', () => {
  const old = newGame(0);
  delete old.standing;
  const migrated = migrateTimeSettings(old);
  assert.equal(migrated.standing.reviews, 0);
  migrated.office = { capacity: 12, favorsRelay: true };
  migrated.standing.docket.files = 23;
  const resumed = catchUp(JSON.parse(JSON.stringify(migrated)), 8 * 3600_000).state;
  assert.deepEqual(resumed.standing, migrated.standing);
  assert.deepEqual(resumed.office, migrated.office);
  assert.equal(resumed.shift, old.shift);
});

test('a trusted established bureau receives city referrals with shared stakes and genuine-notice priors', () => {
  const base = newGame(0);
  base.trust = 100;
  assert.equal(cityRemit(base), false);
  Object.assign(base.standing, { reviews: 4, handled: 16 });
  assert.equal(cityRemit({ ...base, trust: 74 }), false);
  const seen = new Set();
  for (let seed = 1; seed <= 12 && seen.size < 9; seed++) {
    let s = structuredClone(base);
    s.seed = Math.imul(seed, 2654435761) >>> 0;
    let previous;
    for (let i = 0; i < 200; i++) {
      s = advanceShift(s);
      for (const file of s.assessments.filter(f => isCityCase(f.type) && f.opened === s.shift)) {
        const origin = s.origins[noticeKey(file)];
        const stage = file.review ? origin.hops.findIndex(h => h.id === file.notice.id) + 2 : 1;
        seen.add(file.type + '-' + stage);
        if (!file.review) {
          if (previous) {
            assert.notEqual(file.type, previous.type);
            assert.ok(file.opened > previous.deadline);
            assert.ok(s.standing.reviews > previous.review);
          }
          previous = s.standing.lastReferral;
        }
        assert.equal(file.deadline, origin.deadline);
        const rate = origin.hops.slice(0, stage - 1).reduce((p, h) => p * REVIEWS[h.review].chance, FORECASTS[file.type].rate);
        assert.equal(file.prior, 100 * rate);
        assert.equal(responseOptions(s, file.id).find(o => o.id === 'broad').cost, 132);
        const reload = migrateTimeSettings(JSON.parse(JSON.stringify(s)));
        assert.equal(reload.assessments.find(f => f.id === file.id).confidence, file.confidence);
      }
    }
  }
  assert.equal(seen.size, 9);
});

test('city emergency funds and trust settle at the larger stakes for either verdict', () => {
  for (const truth of [false, true]) {
    let s = newGame(0);
    s.budget = 500;
    s.trust = 55;
    s.leads = [];
    const file = s.assessments.find(f => f.type === 'halcyon');
    Object.assign(file, { type: 'grid', truth, deadline: 3 });
    s = respond(s, file.id, 'broad');
    assert.equal(s.budget, 368);
    s = advanceShift(s);
    assert.equal(s.trust, 55);
    const before = s.budget;
    s = advanceShift(s);
    assert.equal(s.trust, truth ? 71 : 35);
    assert.equal(s.budget, before + 9 + (truth ? 180 : 0));
    assert.equal(s.standing.docket.falseAlerts, Number(!truth));
  }
});


test('route-level issuance is bounded even with unchecked growth', () => {
  for (const rate of [.015, .025, .12, .25]) {
    assert.ok(plantRate(rate, 24) <= 1 / 3);
    assert.ok(plantRate(rate, 24) > plantRate(rate, 0));
  }
});

test('an earned charter survives falling trust and a previously issued grid file restores it', () => {
  let s = newGame(0);
  Object.assign(s.standing, { reviews: 4, handled: 16 });
  s.trust = 75;
  s = advanceShift(s);
  s.trust = 50;
  assert.ok(cityRemit(migrateTimeSettings(s)));
  delete s.standing.cityCharter;
  s.routeArchive = [{ type: 'grid', shift: 1 }];
  const restored = migrateTimeSettings(s);
  assert.ok(cityRemit(restored));
  assert.equal(restored.standing.lastReferral.type, 'grid');
});

test('a successful docket attracts couriers even at zero capacity and exposure breaks local contact', () => {
  let s = newGame(42);
  while (s.shift < 80) s = advanceShift(s);
  s.standing.reviews = 3;
  s.standing.docket.files = REVIEW_SIZE;
  s.standing.docket.exposed = 2;
  s.trust = 95;
  s.office.capacity = 0;
  s = advanceShift(s);
  const id = s.office.pressuredSource;
  const target = s.directory.people[id];
  assert.ok(target && !target.compromised && target.cases.length >= 3);
  assert.equal(s.standing.witnessReport.district, target.district);
  assert.ok(!s.standing.findings[0].detail.includes(target.name));
  s = migrateTimeSettings(JSON.parse(JSON.stringify(s)));
  assert.equal(s.office.pressuredSource, id);
  for (let i = 0; i < 400; i++) {
    const matching = Object.values(s.origins).find(o => o.planted && o.deadline === s.shift + 1 &&
      (o.from === target.district || o.hops.some(h => REVIEWS[h.review].district === target.district)));
    if (matching) {
      matching.challenged = true;
      s = advanceShift(s);
      assert.equal(s.office.pressuredSource, undefined);
      assert.equal(s.standing.witnessReport.disrupted, true);
      return;
    }
    s = advanceShift(s);
  }
  assert.fail('expected a local exposure');
});

test('the same warning and interview record can point to different regular witnesses', () => {
  const state = newGame(42);
  state.office = { capacity: 0 };
  state.standing.reviews = 3;
  Object.assign(state.standing.docket, { files: REVIEW_SIZE, helped: 5 });
  state.trust = 95;
  function setRecord(id, files) {
    const person = state.directory.people[id];
    person.compromised = false;
    person.cases = Array.from({ length: Math.min(files, 40) }, () => ({}));
    person.totals = { post: { seen: files } };
  }
  // A lone regular in another district cannot be identified by an approach.
  setRecord('halcyon-0', 100);
  setRecord('crown-hill-0', 75);
  assert.equal(advanceShift(state).office.pressuredSource, undefined);
  setRecord('crown-hill-1', 9);
  setRecord('crown-hill-2', 3);
  const counts = [0, 0, 0];
  let warning;
  for (let trial = 0; trial < 600; trial++) {
    const next = advanceShift({ ...state, seed: Math.imul(trial, 2654435761) >>> 0 });
    const index = ['crown-hill-0', 'crown-hill-1', 'crown-hill-2'].indexOf(next.office.pressuredSource);
    assert.ok(index >= 0);
    counts[index]++;
    assert.equal(next.standing.witnessReport.district, 'crown-hill');
    warning ??= next.standing.findings[0].detail;
    assert.equal(next.standing.findings[0].detail, warning);
  }
  assert.ok(counts[0] > counts[1] && counts[1] > counts[2]);
  assert.ok(counts[0] < 300 && counts[2] > 100);
});
