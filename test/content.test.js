import assert from 'node:assert/strict';
import test from 'node:test';
import { AGENTS, DOSSIERS, SECTORS } from '../src/content.js';

test('each sector has a named agent with access, a reason for reporting and a handler', () => {
  assert.equal(SECTORS.length, 6);
  assert.equal(AGENTS.length, 6);
  assert.equal(new Set(AGENTS.map(agent => agent.codename)).size, AGENTS.length);
  assert.deepEqual(new Set(AGENTS.map(agent => agent.sectorId)), new Set(SECTORS.map(sector => sector.id)));
  for (const agent of AGENTS) {
    for (const field of ['access', 'motive', 'handler', 'bio']) {
      assert.ok(agent[field]?.trim(), `${agent.codename} needs ${field}`);
    }
  }
});

test('each agent can report on people and movements, with readings for both sides of every claim', () => {
  const seenLines = new Set();
  const ids = DOSSIERS.map(file => file.id);
  assert.equal(new Set(ids).size, ids.length);
  for (const agent of AGENTS) {
    const files = DOSSIERS.filter(file => file.agentId === agent.id);
    for (const topic of ['personnel', 'movement']) {
      assert.ok(files.filter(file => file.topic === topic).length >= 3, `${agent.codename}: ${topic}`);
    }
    for (const file of files) {
      assert.ok(SECTORS.some(sector => sector.id === file.sectorId));
      assert.ok(Number.isFinite(file.prior) && file.prior > 0 && file.prior < 100, file.id);
      for (const field of ['title', 'claim', 'confirmed', 'contradicted']) {
        assert.ok(file[field]?.trim(), `${file.id}: ${field}`);
      }
      assert.notEqual(file.confirmed, file.contradicted);
      for (const direction of ['for', 'against']) {
        const line = file.testimony[direction];
        assert.ok(line?.trim());
        assert.ok(!seenLines.has(line), `Duplicated agent testimony in ${file.id}`);
        seenLines.add(line);
        assert.ok(file.independent[direction]?.trim(), `Documentary reading missing from ${file.id}`);
      }
    }
  }
});
