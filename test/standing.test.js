import test from 'node:test';
import assert from 'node:assert/strict';
import { advanceShift, catchUp, hireReliefClerk, migrateTimeSettings, newGame, respond, responseOptions } from '../src/sim.js';
import { cutSource } from '../src/sources.js';
import { cityRemit, plantRate, REVIEW_SIZE } from '../src/standing.js';
import { noticeKey } from '../src/provenance.js';
import { FORECASTS, REVIEWS } from '../src/incidents.js';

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
  assert.match(s.standing.findings[0].detail, /missed disruptions 4.*false public alerts 1.*sources cut 1/);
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
  for (let seed = 1; seed <= 12 && seen.size < 3; seed++) {
    let s = structuredClone(base);
    s.seed = Math.imul(seed, 2654435761) >>> 0;
    for (let i = 0; i < 200; i++) {
      s = advanceShift(s);
      for (const file of s.assessments.filter(f => f.type === 'grid' && f.opened === s.shift)) {
        const origin = s.origins[noticeKey(file)];
        const stage = file.review ? origin.hops.findIndex(h => h.id === file.notice.id) + 2 : 1;
        seen.add(stage);
        assert.equal(file.deadline, origin.deadline);
        const rate = origin.hops.slice(0, stage - 1).reduce((p, h) => p * REVIEWS[h.review].chance, FORECASTS.grid.rate);
        assert.equal(file.prior, 100 * rate);
        assert.equal(responseOptions(s, file.id).find(o => o.id === 'broad').cost, 132);
        const reload = migrateTimeSettings(JSON.parse(JSON.stringify(s)));
        assert.equal(reload.assessments.find(f => f.id === file.id).confidence, file.confidence);
      }
    }
  }
  assert.deepEqual(seen, new Set([1, 2, 3]));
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
