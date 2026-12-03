import test from 'node:test';
import assert from 'node:assert/strict';
import { DOSSIERS, AGENTS } from '../src/content.js';
import { sourceAccount, answerText } from '../src/accounts.js';
import { losses } from '../src/personnel-copy.js';
import { newGame, advanceDay, stationView, meetAgent } from '../src/sim.js';

const seam = /Their words were|\bDay \d+:|A duplicate receipt went to|listed these papers among the enclosures|The petitioner had to buy a certified replacement|The papers have come back after the earlier loss/i;

test('every dossier has attributed relayed readings and a correction in either direction', () => {
  for (const dossier of DOSSIERS) {
    for (const supports of [true, false]) {
      const account = sourceAccount(dossier, supports, 'Relayed');
      assert.ok(account && account !== sourceAccount(dossier, supports, 'Firsthand'), dossier.id);
      assert.doesNotMatch(account, seam);
      assert.ok(answerText(dossier, 'corrected', 'Relayed', !supports).includes(account));
    }
  }
});

test('each loss notice identifies a different person and circumstance', () => {
  const lines = AGENTS.flatMap(a => losses[a.id]);
  assert.equal(new Set(lines).size, 4 * AGENTS.length);
  for (const line of lines) assert.doesNotMatch(line, /The agent failed to return|Their employer dismissed them/);
});

test('played reports, meeting accounts and dated findings are free of stock joins', () => {
  for (const seed of [1, 2, 3]) {
    let state = newGame(0, seed);
    for (let day = 0; day < 120; day++) {
      if (day % 12 === 0) {
        const r = stationView(state).reports.find(f => !f.decision);
        if (r) state = meetAgent(state, r.agentId, r.id);
      }
      state = advanceDay(state);
    }
    assert.doesNotMatch(JSON.stringify(stationView(state)), seam);
  }
});
