import assert from 'node:assert/strict';
import test from 'node:test';
import { newGame, advanceDay, noteSuspect, handleSuspect, stationView } from '../src/sim.js';
import {
  CITIES, POSTING, newCampaign, restoreCampaign, postingReason, orderPosting, handedOver, closingReport, takePosting, nextCity,
} from '../src/campaign.js';

const advance = (state, n) => { for (let i = 0; i < n; i++) state = advanceDay(state); return state; };
const referMole = state => handleSuspect(noteSuspect(state, state.doubleAgent), state.doubleAgent, 'refer');

test('a fresh campaign starts in the first open city with no order', () => {
  const campaign = newCampaign();
  assert.equal(campaign.cityId, CITIES[0].id);
  assert.equal(campaign.posting, null);
  assert.deepEqual(restoreCampaign('not json'), campaign);
  assert.deepEqual(restoreCampaign(JSON.stringify({ ...campaign, cityId: 'winter' })), campaign, 'a closed city cannot be restored');
});

test('no posting is due at the start of a tour', () => {
  assert.equal(postingReason(stationView(newGame(0, 3))), null);
});

test('catching the source posts the station only once every agent has a record', () => {
  const caught = referMole(newGame(0, 3));
  const early = stationView(caught);
  assert.ok(early.agents.some(a => a.referral === 'confirmed'));
  assert.notEqual(postingReason(early), 'mole', 'no record on the agents yet');
  let state = caught;
  while (state.day < POSTING.deadlineDay && postingReason(stationView(state)) !== 'mole') state = advanceDay(state);
  const view = stationView(state);
  assert.equal(postingReason(view), 'mole');
  assert.ok(view.agents.every(a => a.loss || a.record.total >= POSTING.readyFindings));
});

test('the deadline posts the station whether or not the source was caught', () => {
  const view = stationView(advance(newGame(0, 4), POSTING.deadlineDay - 1));
  assert.equal(view.day, POSTING.deadlineDay);
  assert.ok(['deadline', 'mole', 'recall'].includes(postingReason(view)));
});

test('a collapse in standing recalls the station', () => {
  const state = newGame(0, 5);
  state.trust = POSTING.recallTrust;
  assert.equal(postingReason(stationView(state)), 'recall');
});

test('an order stands, gives handover days, and is not replaced', () => {
  const view = stationView(newGame(0, 6));
  const ordered = orderPosting(newCampaign(), view, 'deadline');
  assert.deepEqual(ordered.posting, { cityId: 'veyr', reason: 'deadline', ordered: 1, leaveDay: 1 + POSTING.handoverDays });
  assert.equal(orderPosting(ordered, view, 'recall'), ordered);
  assert.equal(handedOver(ordered, 1 + POSTING.handoverDays - 1), false);
  assert.equal(handedOver(ordered, 1 + POSTING.handoverDays), true);
});

test('the closing report names the source and whether it was caught', () => {
  const state = referMole(newGame(0, 7));
  const view = stationView(state);
  const campaign = orderPosting(newCampaign(), view, 'mole');
  const report = closingReport(state, view, campaign);
  assert.equal(report.moles.length, 1);
  assert.equal(report.moles[0].id, state.doubleAgent);
  assert.equal(report.moles[0].caught, true);
  assert.equal(report.agents.filter(a => a.directorate).length, 1);
  assert.equal(report.carried, Math.round(view.hq.trust * POSTING.carriedShare * 100) / 100);
});

test('taking up a posting waits while the next city is closed', () => {
  const state = newGame(0, 8);
  const view = stationView(state);
  const campaign = orderPosting(newCampaign(), view, 'deadline');
  const result = takePosting(campaign, closingReport(state, view, campaign));
  assert.equal(nextCity('veyr').open, false);
  assert.equal(result.moved, false);
  assert.equal(result.campaign, campaign);
});

test('once the next city opens, the posting moves the station on for good', () => {
  const state = newGame(0, 9);
  const view = stationView(state);
  const campaign = orderPosting(newCampaign(), view, 'deadline');
  CITIES[1].open = true;
  try {
    const { campaign: moved, moved: didMove } = takePosting(campaign, closingReport(state, view, campaign));
    assert.equal(didMove, true);
    assert.equal(moved.cityId, CITIES[1].id);
    assert.equal(moved.posting, null);
    assert.equal(moved.closed.at(-1).cityId, 'veyr');
    assert.equal(moved.carried.from, 'veyr');
    assert.deepEqual(restoreCampaign(JSON.stringify(moved)).cityId, CITIES[1].id);
  } finally { CITIES[1].open = false; }
});
