import test from 'node:test';
import assert from 'node:assert/strict';
import { DISTRICT_TYPES, FORECASTS, REVIEWS } from '../src/incidents.js';
import { cutSource, recruitSource, startDirectory } from '../src/sources.js';
import { testimony } from '../src/testimony.js';

test('every incident has distinct local speakers and separate accounts for each signal', () => {
  for (const incident of Object.keys({ ...FORECASTS, ...REVIEWS })) {
    const district = REVIEWS[incident]?.district ??
      Object.keys(DISTRICT_TYPES).find(id => DISTRICT_TYPES[id].includes(incident)) ??
      { grid: 'crown-hill', interchange: 'twinbridge', provisions: 'easthaven' }[incident];
    const heard = new Set();
    const state = {};
    for (const person of Object.values(startDirectory(5).people).filter(p => p.district === district)) {
      for (const supports of [true, false]) {
        // Even the shortest transcript has ten readings before it repeats.
        for (let i = 0; i < 10; i++) {
          const line = testimony(state, incident, person, supports);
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
  const speak = s => testimony(s, 'breakwater', { id: 'breakwater-0', name: 'Mara Keel', ...s.directory?.people['breakwater-0'] }, true);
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

test('a recruit brings the same personal testimony to either vacancy, including after reload', () => {
  const district = 'breakwater';
  const state = { directory: startDirectory(5), budget: 100, shift: 10 };
  const trace = person => {
    const game = {};
    return Array.from({length: 10}, () => testimony(game, 'breakwater', person, true));
  };
  const recruitAfter = id => recruitSource(cutSource(state, id), district).directory.people['recruit-0'];
  const hire = recruitAfter('breakwater-0');
  assert.deepEqual(trace(hire), trace(recruitAfter('breakwater-2')));
  assert.deepEqual(trace(hire), trace(JSON.parse(JSON.stringify({ ...hire, voice: 2 }))));
  for (const person of Object.values(state.directory.people).filter(p => p.district === district)) {
    assert.ok(trace(person).every(line => !trace(hire).includes(line)));
  }
  const vacancy = cutSource(recruitSource(cutSource(state, 'breakwater-0'), district), 'breakwater-1');
  const nextHire = recruitSource(vacancy, district).directory.people['recruit-1'];
  assert.notDeepEqual(trace(hire), trace(nextHire));
});

test('each witness resumes their own reading after another witness speaks', () => {
  const state = {};
  const [mara, tom] = Object.values(startDirectory(5).people);
  const first = testimony(state, 'breakwater', mara, true);
  testimony(state, 'breakwater', tom, true);
  assert.notEqual(testimony(state, 'breakwater', mara, true), first);
  assert.equal(testimony({}, 'breakwater', tom, true), '“I went to check my bag in and the porter handed it back.”');
});
