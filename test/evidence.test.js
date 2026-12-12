import veyr from '../src/cities/veyr/index.js';
import assert from 'node:assert/strict';
import test from 'node:test';
import {readFileSync} from 'node:fs';
import { advanceDay, assessReport, commissionCheck, meetAgent, newGame, stationView } from '../src/sim.js';
import { CHECK_ACCURACY } from '../src/provenance.js';

const { DOSSIERS } = veyr;

function posterior(prior, observations) {
  let odds = prior / (100 - prior);
  for (const [accuracy, supports] of observations) {
    const ratio = accuracy / (1 - accuracy);
    odds *= supports ? ratio : 1 / ratio;
  }
  return Math.round(100 * odds / (1 + odds));
}

test('a bare claim has grade 6; the registry record comes only on request, and each independent return updates the odds', () => {
  for (let seed = 1; seed <= 48; seed++) {
    const state = newGame(0, seed);
    state.files[0].eventDay = 5; // Keep this file open for both independent readings.
    const home = DOSSIERS.find(d => d.id === state.files[0].dossierId).sectorId;
    state.team = { sectorId: DOSSIERS.find(d => d.sectorId !== home).sectorId, since: 0 }; // Surveillance posted elsewhere.
    const first = stationView(state).reports[0];
    assert.equal(first.evidence.length, 0);
    assert.equal(first.credibility, 6);
    assert.equal(first.confidence, first.prior);
    const unasked = stationView(advanceDay(state)).reports.find(r => r.id === first.id);
    assert.equal(unasked.evidence.length, 0);
    const tomorrow = advanceDay(commissionCheck(state, first.id));
    const record = stationView(tomorrow).reports.find(r => r.id === first.id);
    assert.equal(record.evidence.length, 1);
    const [doc] = record.evidence;
    assert.equal(doc.instrument, 'registry');
    const accuracy = CHECK_ACCURACY;
    assert.equal(record.confidence, posterior(first.prior, [[accuracy, doc.supports]]));
    const checked = stationView(advanceDay(tomorrow)).reports.find(r => r.id === first.id);
    const liaison = checked.evidence.find(e => e.source === 'Liaison Mission');
    assert.equal(new Set(checked.evidence.map(e => e.family)).size, 2);
    assert.equal(checked.confidence, posterior(first.prior, [[accuracy, doc.supports], [0.78, liaison.supports]]));
  }
});

test('a photographic enclosure follows the received original and its reading', () => {
  const state = JSON.parse(readFileSync(new URL('../docs/ui/saves/day-1.json', import.meta.url)));
  const file = state.files.find(f => f.dossierId === 'records');
  const evidence = () => stationView(state).reports.find(r => r.id === file.id).evidence;
  state.day = 1;
  assert.deepEqual(evidence(), []);
  state.day = 4;
  for (const [supports, plate] of [[true, 'cabinets'], [false, 'benches']]) {
    file.documentSupports = supports;
    for (const truth of [false, true]) {
      file.truth = truth;
      const readings = evidence();
      assert.deepEqual(readings.filter(r => r.photograph).map(r => r.photograph.plate), [plate]);
      assert.equal(readings.find(r => r.photograph).source, 'Government furniture pool');
    }
  }
  file.reversal = true;
  assert.ok(evidence().every(r => !r.photograph));
});

// Use only the material visible to a player: directional testimony and the later
// documentary finding. Shrink small samples towards a common reference point.
function suspectFromRecords(view, settled) {
  const scores = view.agents.map(agent => {
    const reports = settled.filter(report => report.agentId === agent.id);
    const rate = sample => (1 + sample.filter(r => r.supports !== r.outcome.truth).length) / (3 + sample.length);
    return { id: agent.id, score: rate(reports.filter(r => r.petition)) - rate(reports.filter(r => !r.petition)) };
  });
  return scores.sort((a, b) => b.score - a.score)[0].id;
}

test('one hour of public records supports a fallible suspicion and the documentary forecasts are calibrated', t => {
  const seedCount = 96;
  const confidenceBands = new Map();
  let hits = 0;
  let decisions = 0;
  let judged = 0;
  for (let seed = 1; seed <= seedCount; seed++) {
    let state = newGame(0, seed);
    const settled = new Map();
    let view = stationView(state);
    const roster = view.agents.map(agent => agent.id);
    for (let turn = 0; turn < 40; turn++) {
      // One meeting every other day, rotating through the network.
      if (turn % 2 === 0) state = meetAgent(state, roster[(turn / 2) % roster.length]);
      view = stationView(state);
      for (const report of view.reports) {
        if (report.outcome) settled.set(report.id, report);
        // Alternate between a decision on receipt and waiting for an independent
        // check. Always commit, even when the station decides against sending.
        if (report.decision || (seed % 2 === 0 && view.day < report.opened + 2)) continue;
        const belief = report.confidence >= 50 ? 'credit' : 'doubt';
        const disposition = report.supports === (belief === 'credit') ? 'send' : 'hold';
        state = assessReport(state, report.id, belief, disposition);
        decisions++;
      }
      state = advanceDay(state);
    }
    const records = [...settled.values()];
    const pick = suspectFromRecords(view, records);
    // Only the scorer can inspect the secret, after the choice has been made.
    if (pick === state.doubleAgent) hits++;
    for (const report of records) {
      const bin = Math.min(9, Math.floor(report.confidence / 10));
      const band = confidenceBands.get(bin) ?? { n: 0, expected: 0, observed: 0, variance: 0 };
      const p = report.confidence / 100;
      band.n++;
      band.observed += Number(report.outcome.truth);
      band.expected += p;
      band.variance += p * (1 - p);
      confidenceBands.set(bin, band);
      judged++;
    }
  }
  t.diagnostic(`${hits}/${seedCount} seeded stations identified by public records over 40 days. ${judged} findings from ${decisions} decisions.`);
  assert.ok(hits > seedCount / 6, `Hour of evidence barely distinguished agents: ${hits}/${seedCount}`);
  assert.ok(hits < seedCount * .8, 'The sampled records gave away the answer every time');
  assert.ok(judged > 3000);
  assert.ok(confidenceBands.size >= 4);
  for (const [bin, band] of confidenceBands) {
    if (band.n < 60) continue;
    // Four standard deviations plus a margin for whole-percentage display.
    const tolerance = 4 * Math.sqrt(band.variance) + .005 * band.n;
    assert.ok(Math.abs(band.observed - band.expected) < tolerance,
      `Forecast band ${bin}0s: ${band.observed} true, ${band.expected.toFixed(1)} expected in ${band.n}`);
  }
});
