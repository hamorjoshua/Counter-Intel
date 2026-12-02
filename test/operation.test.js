import test from 'node:test';
import assert from 'node:assert/strict';
import { advanceShift, assignTeams, catchUp, migrateTimeSettings, newGame, respond } from '../src/sim.js';
import { beginCampaign, circuit, exposeCover, finishOperation, recordService, reserveDistrict, services } from '../src/operation.js';
import { investigate, noticeKey } from '../src/provenance.js';
import { recruitSource } from '../src/sources.js';

function until(state, condition) {
  for (let i = 0; i < 120; i++) {
    if (condition(state.campaign)) return state;
    state = advanceShift(state);
  }
  assert.fail('Campaign deadline never arrived');
}

function routeDraw(seed) {
  let value = Math.imul(seed + 1, 31183831);
  return () => {
    value = (Math.imul(value, 1664525) + 1013904223) >>> 0;
    return value / 4294967296;
  };
}

test('even perfect target knowledge and two ready reserves lose without casework', () => {
  for (let seed = 0; seed < 6; seed++) {
    let state = newGame(seed);
    const random = routeDraw(seed);
    for (let campaign = 0; campaign < 2; campaign++) {
      state = beginCampaign(state, random);
      for (const id of circuit(state).slice(0, 2)) state = reserveDistrict(state, id);
      const saved = migrateTimeSettings(JSON.parse(JSON.stringify(state)));
      const away = catchUp(saved, saved.savedAt + 86400000).state;
      assert.deepEqual(away.campaign, state.campaign);
      state = until(away, c => c.result);
      assert.equal(state.campaign.result.won, false);
      assert.ok(state.campaign.result.findings.every(f => !f.held));
      assert.ok(!state.campaign.ledger.some(e => e.detail.includes('violet carbon')));
      assert.equal(advanceShift(state), state);
    }
    assert.equal(state.campaign.records[0].won, false);
    assert.equal(state.campaign.number, 2);
  }
});

test('a single completed campaign can lead to different dependency chains', () => {
  const ended = until(beginCampaign(newGame(0), routeDraw(0)), c => c.result);
  const next = Array.from({ length: 48 }, (_, seed) => beginCampaign(ended, routeDraw(seed)));
  const sets = next.map(s => [...circuit(s)].sort().join('/'));
  assert.ok(new Set(sets).size > 3);
  assert.ok(next.every(s => new Set(circuit(s)).size === 3 && Object.keys(s.campaign.failures).length >= 2));
});

test('a late deployment cannot reinforce a tested backup until it arrives', () => {
  let state = beginCampaign(newGame(0), routeDraw(0));
  const id = circuit(state)[0];
  state.campaign.backups[id] = ['Tested local backup'];
  state = reserveDistrict(state, id);
  const early = structuredClone(state);
  early.shift += 3;
  finishOperation(early);
  assert.equal(early.campaign.result.findings[0].held, false);
  state.shift += 4;
  finishOperation(state);
  assert.equal(state.campaign.result.findings[0].held, true);
});

// This desk policy only reads case files, register verdicts and archived findings
// available to a player. It never reads a route, preparation, plant flag or event truth.
function workCases(state, strategy = 'original') {
  const files = [...state.assessments].sort((a, b) => a.deadline - b.deadline);
  const districts = [...new Set(files.map(f => f.districtId))];
  for (const id of Object.keys(state.assignments)) {
    while (state.assignments[id] > Number(districts.includes(id))) state = assignTeams(state, id, -1);
  }
  for (const id of districts) if (!state.assignments[id]) state = assignTeams(state, id, 1);
  for (const file of files) {
    const origin = state.origins?.[noticeKey(file)];
    const inspect = strategy === 'original' || strategy === 'routine' ||
      (strategy === 'selective' && origin?.trail[0].shift % 3 === 0);
    if (inspect && origin && !origin.check && !origin.request) state = investigate(state, file.id, 'team');
    if (origin?.check?.missing) state = investigate(state, file.id, 'challenge');
    if (file.deadline === state.shift + 1 && !origin?.check?.missing && file.confidence >= (strategy === 'original' ? 45 : 60)) {
      state = respond(state, file.id, strategy !== 'original' && file.confidence >= 85 ? 'broad' : 'narrow');
    }
  }
  return state;
}

function chooseReserves(state, byDisruptions = false) {
  const ranked = Object.entries(services).map(([id, name]) => {
    const ledger = state.campaign.ledger;
    const marked = ledger.filter(e => e.title.startsWith(name) && e.detail.includes('violet carbon')).length;
    const recovered = ledger.some(e => e.title === 'Courier papers recovered' && e.detail.includes(name));
    const tested = ledger.some(e => e.title.startsWith(name) && e.detail.includes('tested a backup'));
    const activity = byDisruptions ? ledger.filter(e => e.districtId === id).length : 2 * tested;
    return { id, score: marked + activity + 4 * recovered };
  }).sort((a, b) => b.score - a.score);
  return ranked.slice(0, 2).reduce((s, row) => reserveDistrict(s, row.id), state);
}

test('registers can turn up decoys and active play can contain the attempt using visible evidence', t => {
  let wins = 0;
  let decoys = 0;
  for (let seed = 0; seed < 6; seed++) {
    let state = newGame(seed);
    const random = routeDraw(seed);
    for (let campaign = 0; campaign < 2; campaign++) {
      state = beginCampaign(state, random);
      for (let shift = 0; shift < 120 && !state.campaign.result; shift++) {
        state = workCases(state);
        if (state.campaign.attempt && !state.campaign.reserves.length) state = chooseReserves(state);
        state = advanceShift(state);
      }
      assert.ok(state.campaign.result);
      wins += Number(state.campaign.result.won);
      const offRoute = Object.keys(services).filter(id => !circuit(state).includes(id));
      decoys += state.campaign.ledger.filter(e => e.detail.includes('violet carbon') &&
        offRoute.some(id => e.title.startsWith(services[id]))).length;
    }
  }
  t.diagnostic(`Active desk contained ${wins} of 12 campaigns and found ${decoys} off-route marks.`);
  assert.ok(decoys > 0);
  assert.ok(wins >= 9, `Active desk contained ${wins} of 12 campaigns`);
});

test('different amounts of investigation leave room for casework wins and partial containment', t => {
  for (const strategy of ['unassisted', 'none', 'selective', 'routine']) {
    const tally = { contained: 0, partial: 0, collapse: 0 };
    for (let seed = 0; seed < 18; seed++) {
      const random = routeDraw(seed);
      let state = newGame(seed);
      state.seed = Math.floor(random() * 4294967296);
      for (let campaign = 0; campaign < 2; campaign++) {
        state = beginCampaign(state, random);
        for (let shift = 0; shift < 140 && !state.campaign.result; shift++) {
          state = workCases(state, strategy);
          if (strategy !== 'unassisted' && state.campaign.attempt && !state.campaign.reserves.length) {
            state = chooseReserves(state, true);
          }
          state = advanceShift(state);
        }
        assert.ok(state.campaign.result);
        tally[state.campaign.result.outcome]++;
      }
    }
    t.diagnostic(strategy + ' ' + JSON.stringify(tally));
    assert.ok(tally.contained > 0 && tally.partial > 0);
    if (strategy === 'routine') assert.ok(tally.contained > 18);
  }
});

test('independent confirmed interventions or a corroborating contact earn mutual aid once', () => {
  const state = beginCampaign(newGame(0), routeDraw(0));
  const file = (district, id, truth, contact) =>
    recordService(state, district, 'Service disruption', truth, 'narrow', { id }, true, contact);
  file('breakwater', 'original', true);
  file('breakwater', 'original', true);
  file('breakwater', 'false alarm', false);
  assert.equal(state.campaign.backups.breakwater.length, 1);
  file('breakwater', 'independent', true);
  file('breakwater', 'third notice', true);
  assert.equal(state.campaign.backups.breakwater.length, 2);
  file('easthaven', 'delivery', true, 'Easthaven receiving porter');
  assert.equal(state.campaign.backups.easthaven.length, 2);
  assert.ok(state.campaign.backups.easthaven.some(reason => reason.includes('porter')));
});

test('one holding service can restore a neighbor before the next campaign', () => {
  const state = beginCampaign(newGame(0), routeDraw(0));
  const [start, middle, end] = circuit(state);
  state.campaign.backups[start] = ['tested backup', 'district mutual aid'];
  finishOperation(state);
  assert.equal(state.campaign.result.outcome, 'partial');
  assert.match(state.campaign.result.findings[1].detail, /restored service/);
  const next = beginCampaign(state, routeDraw(1));
  assert.equal(next.campaign.records[0].outcome, 'partial');
  assert.equal(next.campaign.failures[middle], undefined);
  assert.equal(next.campaign.failures[end], 1);
});

test('the Office can change its onward delivery once and leave time to investigate', () => {
  const state = beginCampaign(newGame(0), () => 0);
  const initial = [...circuit(state)];
  state.shift = 40;
  state.campaign.pressure = 100;
  const notice = { type: 'berth', cover: initial[0] };
  exposeCover(state, notice);
  exposeCover(state, notice);
  assert.deepEqual(circuit(state).slice(0, 2), initial.slice(0, 2));
  assert.ok(!initial.includes(circuit(state)[2]));
  assert.equal(state.campaign.backups[initial[0]].length, 1);
  const route = [...circuit(state)];
  exposeCover(state, notice);
  assert.deepEqual(circuit(state), route);
  const attempt = until(state, c => c.attempt);
  assert.ok(attempt.shift >= state.shift + 16);
});

test('a disputed cover can cost a named witness and an influenced desk takes longer to replace them', () => {
  const state = beginCampaign(newGame(0));
  const origin = { type: 'berth', cover: 'easthaven', witness: 'breakwater-0' };
  const protectedState = structuredClone(reserveDistrict(state, 'breakwater'));
  protectedState.shift += 4;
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
