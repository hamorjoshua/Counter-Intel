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

test('decisions are final and the verdict alone scores',()=>{
  let s = start({joint:true});
  assert.equal(order(s,'press',1),s);
  s = order(s,'strike',1);
  assert.equal(order(s,'strike',0),s);
  const f = until(s,5).investigation.findings.strike;
  assert.equal(f.pair,null);
  assert.equal(f.delta,1);
  const wrong = until(order(start({joint:true}),'strike','doubt'),5).investigation.findings.strike;
  assert.equal(wrong.delta,-1);
  assert.match(wrong.detail,/Bureau/);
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
    let s = until(start({joint,backed}),3);
    s = order(s,'strike',Number(joint));
    s = until(s,5);
    s = order(s,'threat',Number(backed));
    s = order(until(s,7),'source',2);
    const v = sim.stationView(until(s,8));
    assert.equal(v.hq.correct,3);
    assert.deepEqual(Object.values(v.investigation.findings).map(f=>f.delta),[1,1,1]);
    assert.equal(v.investigation.history,undefined);
    assert.equal(v.investigation.papers[0].facts,undefined);
  }
});

test('each daily delivers seven issues and covers every claim in time',()=>{
  const state = until(start(),8);
  const {questions,press} = winter.investigation;
  const issues = state.investigation.papers.filter(p=>p.issue);
  assert.equal(issues.length,21);
  for (const index of press.keys()) {
    const copies = issues.filter(p=>p.issue.index===index);
    assert.deepEqual(copies.map(p=>p.day),[1,2,3,4,5,6,7]);
    for (const q of questions) assert.ok(copies.some(p=>p.day>=q.opens && p.day<=q.due && p.issue.topic===q.id));
  }
  assert.ok(sim.stationView(state).investigation.papers.every(p=>!p.issue?.topic));
});

test('a backfilled edition cannot corroborate an earlier filing on the same day',()=>{
  let s = start({joint:true});
  s.team = {sectorId:'winter-sector-1',since:0};
  s = until(s,3);
  const w = s.investigation;
  w.papers = w.papers.filter(p=>p.day!==3 || !p.issue);
  delete w.editions[3];
  s = order(s,'strike',1);
  s = sim.restoreGame(JSON.stringify(s));
  assert.equal(s.investigation.papers.filter(p=>p.issue).length,9);
  assert.equal(until(s,5).investigation.findings.strike.pair,null);
});

test('the surveillance post yields the same original vote as a press copy',()=>{
  let s = start();
  s.team = {sectorId:'winter-sector-6',since:0};
  s = until(s,3);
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

test('ticker decisions use the filing date, preserve grade, and allow a timed undo',()=>{
  const s = until(start(),4);
  const file = sim.stationView(s).reports.find(r=>r.id==='K-03');
  assert.equal(file.agentId,'winter-agent-5');
  assert.equal(sim.assessReport(start(),'K-03','credit','send',1000).investigation.filings.source,undefined);
  const sent = sim.assessReport(s,file.id,'doubt','send',1000);
  assert.equal(sim.undoFiling(sent,file.id,1000,9000),sent);
  assert.deepEqual(sim.undoFiling(sent,file.id,1000,8999),s);
  const regraded = sim.gradeAgent(sent,file.agentId,file.subject,'A');
  const final = sim.stationView(until(regraded,8));
  const report = final.reports.find(r=>r.id===file.id);
  assert.equal(report.sourceGrade,file.sourceGrade);
  assert.equal(report.decision.belief,'doubt');
  assert.equal(report.outcome.truth,false);
  assert.equal(final.hq.correct,1);
  assert.equal(final.reports[0].decision.disposition,'archive');
});

test('the winter file uses the actual posting date after an old preview save',()=>{
  const s = start();
  delete s.investigation;
  s.day = 8;
  const state = until(sim.restoreGame(JSON.stringify(s)),10);
  const filed = sim.assessReport(state,'K-01','credit','send',1000);
  const r = sim.stationView(filed).reports[0];
  assert.equal(r.opened,8);
  assert.equal(r.decision.day,10);
  assert.deepEqual(sim.undoFiling(filed,r.id,1000,1001),state);
});

test('only editions arrive automatically and old registry extracts cannot support a filing',()=>{
  assert.equal(until(start(),8).investigation.papers.length,21);
  const s = start({joint:true});
  s.investigation.papers.push({id:4, day:1, title:'Old extract', text:'Vote', origin:'Registry', facts:['tram']});
  const restored = sim.restoreGame(JSON.stringify(s));
  assert.deepEqual(sim.stationView(restored).investigation.papers.map(p=>p.id),[1,2,3]);
  const filed = order(restored,'strike',1);
  assert.equal(until(filed,5).investigation.findings.strike.pair,null);
});

test('clippings attach to open reports, survive a reload and never touch the score',()=>{
  let s = start({joint:true});
  const clip = (state,report,id,kind='clip') => order(state,kind,{report,clip:id});
  s = clip(s,'K-01','1:lead');
  assert.deepEqual(s.investigation.clips,{'K-01':['1:lead']});
  assert.equal(clip(s,'K-01','1:lead'),s,'a clipping is attached once');
  assert.equal(clip(s,'K-02','1:lead'),s,'a report not yet received takes no clippings');
  assert.equal(clip(s,'K-01','1:headline'),s,'only places on the page can be cut out');
  assert.equal(clip(s,'K-01','99:lead'),s,'only delivered editions can be cut');
  s = clip(clip(s,'K-01','2:brief-0'),'K-01','3:display');
  assert.deepEqual(clip(s,'K-01','2:brief-0','unclip').investigation.clips['K-01'],['1:lead','3:display']);
  s = order(s,'strike',1);
  assert.equal(clip(s,'K-01','2:second'),s,'a filed report is closed to clippings');
  assert.equal(clip(s,'K-01','1:lead','unclip'),s);
  s = until(s,5);
  assert.deepEqual(s.investigation.clips['K-01'],['1:lead','2:brief-0','3:display']);
  assert.equal(s.investigation.findings.strike.delta,1);
  const old = structuredClone(s);
  delete old.investigation.clips;
  assert.deepEqual(sim.restoreGame(JSON.stringify(old)).investigation.clips,{});
  const bad = structuredClone(s);
  bad.investigation.clips['K-01'].push('1:lead');
  assert.throws(()=>sim.restoreGame(JSON.stringify(bad)));
});
