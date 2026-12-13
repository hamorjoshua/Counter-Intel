import test from 'node:test';
import assert from 'node:assert/strict';
import { simulationFor } from '../src/sim.js';
import winter from '../src/cities/winter/index.js';
import { evidencePair } from '../src/intelligence.js';

const sim = simulationFor(winter);
const { order } = winter.investigation;
const crown = 'winter-agent-3';
function start(options={}) {
  const state = sim.newGame(100,42);
  Object.assign(state.investigation,{accepts:true,relief:false,delivers:true,...options});
  return state;
}
function until(state,day) {
  while (state.day<day) {
    state = sim.advanceDay(state);
    assert.deepEqual(sim.restoreGame(JSON.stringify(state)),state);
  }
  return state;
}

test('copies share an origin even across document types',()=>{
  const papers = [{id:1,origin:'X',facts:['a','b']},{id:2,origin:'X',facts:['b']}];
  assert.equal(evidencePair(papers,['a','b']),null);
  assert.deepEqual(evidencePair([...papers,{id:3,origin:'Y',facts:['b']}],['a','b']),[1,3]);
});

test('press assignments and decisions are final, later papers cannot rescue a guess',()=>{
  let s = order(start({joint:true}),'press',0);
  assert.equal(order(s,'press',1),s);
  s = order(s,'strike',1);
  assert.equal(order(s,'strike',0),s);
  s = order(until(s,3),'press',1);
  const f = until(s,5).investigation.findings.strike;
  assert.equal(f.pair,null);
  assert.equal(f.delta,0);
});

test('a promise is assessed on its date even if the agent later delivers',()=>{
  let s = until(start(),3);
  assert.equal(s.doubleAgent,null);
  const before = s.investigation.papers.slice();
  s = order(s,'interview',0);
  s = order(until(s,4),'source',1);
  s = until(s,8);
  assert.deepEqual(s.investigation.papers.slice(0,before.length),before);
  assert.equal(s.doubleAgent,crown);
  assert.equal(s.investigation.findings.source.delta,1);
  assert.equal(sim.stationView(s).hq.correct,1);
  assert.equal(sim.handleSuspect(sim.noteSuspect(s,crown),crown,'refer').network[crown].referral,'confirmed');
});

test('refusal, restored pension, suspension and premature referral prevent handover',()=>{
  for (const options of [{accepts:false},{relief:true},{delivers:false}]) {
    assert.equal(until(start(options),7).doubleAgent,null);
  }
  for (const action of ['suspend','refer']) {
    const s = sim.handleSuspect(sim.noteSuspect(until(start(),4),crown),crown,action);
    assert.equal(until(s,7).doubleAgent,null);
    if (action==='refer') assert.equal(s.network[crown].referral,'cleared');
  }
});

test('all strike and threat combinations have independent evidence paths',()=>{
  for (const joint of [true,false]) for (const backed of [true,false]) {
    let s = order(until(start({joint,backed}),3),'press',1);
    s = order(s,'strike',Number(joint));
    s = order(until(s,5),'press',1);
    s = order(s,'threat',Number(backed));
    s = order(until(s,7),'source',2);
    const v = sim.stationView(until(s,8));
    assert.equal(v.hq.correct,3);
    assert.deepEqual(Object.values(v.investigation.findings).map(f=>f.delta),[1,1,1]);
    assert.equal(v.investigation.history,undefined);
    assert.equal(v.investigation.papers[0].facts,undefined);
  }
});

test('a late edition on the filing date cannot corroborate an earlier cable',()=>{
  let s = start({joint:true});
  s.team = {sectorId:'winter-sector-1',since:0};
  s = until(s,3);
  s = order(s,'strike',1);
  s = order(s,'press',1);
  assert.equal(until(s,5).investigation.findings.strike.pair,null);
});

test('the surveillance post yields the same original vote as a press copy',()=>{
  let s = start();
  s.team = {sectorId:'winter-sector-6',since:0};
  s = order(until(s,3),'press',1);
  const vote = s.investigation.papers.filter(p=>p.facts.includes('tram'));
  assert.equal(vote.length,2);
  assert.equal(vote[0].origin,vote[1].origin);
});

test('an old winter preview opens the case on the current station date',()=>{
  const s = start();
  delete s.investigation;
  s.day = 9;
  s.doubleAgent = crown;
  const restored = sim.restoreGame(JSON.stringify(s));
  assert.equal(restored.investigation.start,9);
  assert.equal(restored.doubleAgent,null);
  assert.equal(until(restored,16).investigation.day,8);
});
