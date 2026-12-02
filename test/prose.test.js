import test from 'node:test';
import assert from 'node:assert/strict';
import { DISTRICT_TYPES, FORECASTS, REVIEWS } from '../src/incidents.js';
import { restoreVoices, sourceVoice, startDirectory } from '../src/sources.js';
import { testimony } from '../src/testimony.js';

test('every incident has distinct local speakers and separate accounts for each signal', () => {
  for (const incident of Object.keys({ ...FORECASTS, ...REVIEWS })) {
    const district = REVIEWS[incident]?.district ??
      Object.keys(DISTRICT_TYPES).find(id => DISTRICT_TYPES[id].includes(incident)) ??
      { grid: 'crown-hill', interchange: 'twinbridge', provisions: 'easthaven' }[incident];
    const heard = new Set();
    const state = {};
    for (let voice = 0; voice < 3; voice++) {
      for (const supports of [true, false]) {
        // Even the shortest transcript has ten readings before it repeats.
        for (let i = 0; i < 10; i++) {
          const line = testimony(state, incident, { id: district + '-' + voice }, supports);
          assert.match(line, /^“.+”$/);
          assert.ok(!heard.has(line), incident + ' repeated ' + line);
          heard.add(line);
        }
      }
    }
  }
});

test('a saved reading resumes independently of reliability, notice origin and game RNG', () => {
  const state = { seed: 19 };
  const speak = s => testimony(s, 'breakwater', { id: 'breakwater-0', ...s.directory?.people['breakwater-0'] }, true);
  const first = speak(state);
  const saved = JSON.parse(JSON.stringify(state));
  saved.seed = 55;
  saved.office = { pressuredSource: 'breakwater-0' };
  saved.directory = { people: { 'breakwater-0': { compromised: true, skill: -1 } } };
  const second = speak(state);
  assert.notEqual(first, second);
  assert.equal(speak(saved), second);
  assert.equal(saved.seed, 55);
  assert.equal(state.seed, 19);
});

test('replacement sources in older rosters keep distinct voices after reload', () => {
  const directory = startDirectory(5);
  for (const [i, slot] of [1, 2].entries()) {
    const original = directory.people['breakwater-' + slot];
    const id = 'recruit-' + (i * 3);
    directory.people[id] = { ...original, id, name: 'Replacement ' + i };
    original.retired = 4;
  }
  const restored = restoreVoices(directory);
  const active = Object.values(restored.people).filter(p => !p.retired && p.district === 'breakwater');
  assert.equal(new Set(active.map(sourceVoice)).size, 3);
  assert.deepEqual(restoreVoices(JSON.parse(JSON.stringify(restored))), restored);
});
