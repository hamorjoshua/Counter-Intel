import { existsSync, readFileSync } from 'node:fs';
import { CITIES } from '../src/campaign.js';
import { simulationFor } from '../src/sim.js';
import veyr from '../src/cities/veyr/index.js';
import assert from 'node:assert/strict';
import test from 'node:test';

const { AGENTS, DOSSIERS, SECTORS } = veyr;

for (const { pack } of CITIES.filter(city => city.pack)) {
  test(pack.id + ' has a named agent with two subjects in each district', () => {
    const { AGENTS, SECTORS } = pack;
    assert.equal(new Set(AGENTS.map(agent => agent.codename)).size, 6);
    assert.deepEqual(new Set(AGENTS.map(agent => agent.sectorId)), new Set(SECTORS.map(sector => sector.id)));
    for (const agent of AGENTS) {
      for (const field of ['codename', 'access', 'motive', 'handler', 'bio']) {
        assert.ok(agent[field]?.trim(), agent.id + ' needs ' + field);
      }
      assert.equal(Object.keys(pack.subjectGrades(agent.id)).length, 2);
    }
  });

  if (pack.legacySubjects) test(pack.id + ' retains both grades from an early preview', () => {
    const sim = simulationFor(pack);
    const state = sim.newGame(0, 7);
    for (const person of Object.values(state.network)) person.grades = { District: 'B', 'Other offices': 'D' };
    const restored = sim.restoreGame(JSON.stringify(state));
    for (const { id } of pack.AGENTS) {
      const [near, far] = pack.desks[id];
      assert.deepEqual(restored.network[id].grades, { [near]: 'B', [far]: 'D' });
    }
  });
}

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

test('city packs have distinct records, complete maps and matching station art', () => {
  const ids = new Set();
  const artRoot = new URL('../src/station/art/', import.meta.url);
  const checkArt = file => assert.ok(existsSync(new URL(file, artRoot)), file);
  const notebook = JSON.parse(readFileSync(new URL('notebook/manifest.json', artRoot)));
  for (const key of Object.keys(notebook)) checkArt('notebook/' + key + '.webp');

  for (const { id, pack, open } of CITIES) {
    if (!pack && !open) continue;
    assert.equal(pack.id, id);
    const { AGENTS, SECTORS, DOSSIERS, art } = pack;
    assert.equal(AGENTS.length, 6);
    assert.equal(SECTORS.length, 6);
    assert.deepEqual(new Set(AGENTS.map(a => a.sectorId)), new Set(SECTORS.map(s => s.id)));
    for (const record of [...AGENTS, ...SECTORS, ...DOSSIERS]) {
      assert.ok(record.id && !ids.has(record.id), record.id);
      ids.add(record.id);
    }
    assert.ok(Number.isFinite(pack.epoch) && art.aspect > 0);
    for (const pins of [art.pins, art.foldedPins]) {
      assert.equal(pins.length, 6);
      for (const pin of pins) assert.ok(pin.length === 2 && pin.every(n => n >= 0 && n <= 100));
    }
    for (const file of DOSSIERS) {
      const agent = AGENTS.find(a => a.id === file.agentId);
      assert.ok(agent && agent.sectorId === file.sectorId, file.id);
      assert.ok(pack.watchLines[file.id] && pack.surveillanceCopy[file.id], file.id);
      for (const photo of Object.values(file.photographs ?? {})) checkArt('photographs/' + photo.plate + '.webp');
      for (const side of ['supports', 'disputes']) {
        for (const kind of ['aerial', 'street']) checkArt('../../../public/surveillance/' + file.id + '-' + side + '-' + kind + '.webp');
      }
    }
    for (const file of [art.plan, art.folded, art.title]) checkArt(file);
    for (const agent of AGENTS) checkArt('photographs/' + agent.id + '.webp');
    for (const sector of SECTORS) checkArt('plaques/sector-' + sector.id + '.webp');
    if (!open && !DOSSIERS.length) continue; // Preview agents still use text labels.
    for (const agent of AGENTS) {
      assert.ok(DOSSIERS.some(d => d.agentId === agent.id));
      assert.ok(pack.postingsByAgent.has(agent.id));
      assert.equal(notebook[agent.id].text, agent.codename);
      checkArt(agent.id + '.webp');
      checkArt('plaques/agent-' + agent.id + '.webp');
    }
    for (const sector of SECTORS) {
      checkArt('prints/' + sector.id + '.webp');
    }
  }
});

test('each simulation restores its own station and rejects the others', () => {
  const stations = CITIES.filter(city => city.pack).map(({ pack }) => {
    const sim = simulationFor(pack);
    let state = sim.newGame(0, 7);
    for (let day = 1; day < 31; day++) state = sim.advanceDay(state);
    return { sim, save: JSON.stringify(state) };
  });
  for (const { sim, save } of stations) {
    assert.equal(sim.stationView(sim.restoreGame(save)).day, 31);
    for (const other of stations) {
      if (other.sim !== sim) assert.throws(() => sim.restoreGame(other.save));
    }
  }
});
