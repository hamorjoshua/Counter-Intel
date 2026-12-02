import test from 'node:test';
import assert from 'node:assert/strict';
import { advanceShift, catchUp, migrateTimeSettings, newGame } from '../src/sim.js';
import { beginCampaign, exposeCover, reserveDistrict, services } from '../src/operation.js';
import { recruitSource } from '../src/sources.js';

function until(state, condition) {
  for (let i = 0; i < 120; i++) {
    if (condition(state.campaign)) return state;
    state = advanceShift(state);
  }
  assert.fail('Campaign deadline never arrived');
}

test('visible dispatches support containment on each route with identical event rolls', () => {
  for (const seed of [0, 1, 2]) {
    const attempt = until(beginCampaign(newGame(seed)), c => c.attempt);
    const clues = attempt.campaign.ledger.filter(e => e.detail.includes('duplicate bears a violet carbon mark'));
    const districts = [...new Set(clues.map(e => Object.keys(services).find(id => services[id] === e.title)))];
    assert.equal(districts.length, 3);
    const defended = districts.slice(0, 2).reduce(reserveDistrict, attempt);
    assert.equal(reserveDistrict(defended, districts[2]), defended);
    const saved = migrateTimeSettings(JSON.parse(JSON.stringify(defended)));
    const away = catchUp(saved, saved.savedAt + 86400000).state;
    assert.deepEqual(away.campaign, defended.campaign);
    const won = until(away, c => c.result);
    const lost = until(attempt, c => c.result);
    assert.equal(won.campaign.result.won, true);
    assert.equal(lost.campaign.result.won, false);
    assert.equal(advanceShift(lost), lost);
    const next = beginCampaign(lost);
    assert.equal(next.campaign.number, 2);
    assert.equal(next.campaign.records[0].won, false);
    assert.ok(Object.keys(next.campaign.failures).length >= 2);
    assert.equal(next.office.capacity, 12);
  }
});

test('a disputed cover can cost a named witness and an influenced desk takes longer to replace them', () => {
  const state = beginCampaign(newGame(0));
  const origin = { type: 'berth', cover: 'easthaven', witness: 'breakwater-0' };
  const protectedState = structuredClone(reserveDistrict(state, 'breakwater'));
  exposeCover(protectedState, origin);
  assert.ok(!protectedState.directory.people[origin.witness].retired);
  exposeCover(state, origin);
  assert.ok(state.directory.people[origin.witness].lost);
  assert.ok(state.campaign.ledger.some(e => e.detail.includes('Mara Keel')));
  state.campaign.influenced.breakwater = true;
  const recruited = recruitSource(state, 'breakwater');
  assert.equal(recruited.directory.people['recruit-0'].ready, state.shift + 12);
  const next = beginCampaign(until(state, c => c.result));
  assert.ok(next.directory.people[origin.witness].retired);
  assert.equal(next.office.capacity, 0);
});
