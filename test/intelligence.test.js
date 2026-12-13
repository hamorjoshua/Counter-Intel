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
  for (const p of sim.stationView(state).investigation.papers.filter(p=>p.issue)) {
    assert.equal(p.issue.topic,undefined);
    assert.ok(p.issue.decks[0]);
    const words = [p.text,...p.issue.more].join(' ').split(/\s+/).length;
    assert.ok(words>=120 && words<=250,p.title);
  }
});

test('a backfilled edition cannot corroborate an earlier filing on the same day',()=>{
  let s = start({joint:true});
  s.team = {sectorId:'winter-sector-3',since:0};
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

test('only editions and posted watches arrive without a request in the paper tray',()=>{
  const papers = until(start(),8).investigation.papers;
  assert.equal(papers.filter(p=>p.issue).length,21);
  assert.ok(papers.every(p=>p.issue || p.kind==='watch'));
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

test('winter interviews and inquiries share desk limits and return to the right file',()=>{
  const reports = s=>sim.stationView(s).reports;
  let s = until(start(),2);
  const [first,second] = reports(s);
  assert.equal(first.peer.agentId,'winter-agent-2');
  assert.equal(first.evidence.length,0);
  assert.equal(sim.meetAgent(s,second.agentId,first.id),s);
  s = sim.meetAgent(s,first.agentId,first.id);
  s = sim.commissionCheck(s,first.id);
  assert.equal(sim.meetAgent(s,second.agentId,second.id),s);
  assert.equal(sim.commissionCheck(s,second.id),s);
  assert.equal(sim.stationView(s).bookings.registry,first.id);
  assert.equal(sim.stationView(s).bookings.interview.reportId,first.id);
  assert.equal(reports(s)[0].answer,null);
  assert.equal(reports(s)[0].checkDue,3);
  s = until(sim.restoreGame(JSON.stringify(s)),3);
  const [a,b,c] = reports(s);
  assert.match(a.answer.text,/Falk/);
  assert.deepEqual(a.evidence.filter(e=>e.instrument!=='watch').map(e=>e.family),['K-01/document','K-01/liaison','K-01/police']);
  assert.equal(b.evidence.length,0);
  assert.equal(sim.commissionCheck(s,a.id),s);
  s = order(s,'interview');
  assert.equal(sim.meetAgent(s,c.agentId,c.id),s);
  assert.equal(sim.stationView(s).bookings.interview.reportId,c.id);
  s = until(s,4);
  assert.equal(sim.commissionCheck(s,a.id),s);
  assert.equal(reports(s)[1].evidence[0].family,'K-02/liaison');
  assert.deepEqual(reports(s)[2].evidence.map(e=>e.family),['K-03/liaison/pension']);
});

test('winter watches follow the post and later telegrams stay separate from filed evidence',()=>{
  let s = start({backed:true});
  s = sim.moveTeam(s,'winter-sector-6');
  s = until(s,3);
  assert.ok(sim.stationView(s).reports[0].evidence.some(e=>e.medium==='log'));
  s = order(s,'source','doubt');
  s = until(s,5);
  const [,threat,source] = sim.stationView(s).reports;
  assert.match(threat.evidence.find(e=>e.medium==='intercept').material[1][1],/Fourteen/);
  assert.equal(source.evidence.length,0);
  assert.equal(source.laterEvidence[0].family,'K-03/liaison');
  assert.equal(sim.commissionCheck(s,source.id),s);
});

test('police reports are dated, case-specific and keep one officer across the week',()=>{
  const police = r=>[...r.evidence,...r.laterEvidence].find(e=>e.instrument==='police');
  for (const retained of [true,false]) {
    let s = start({police:{retained,misread:false}});
    s = until(s,2);
    assert.equal(police(sim.stationView(s).reports[0]),undefined);
    s = order(s,'strike','doubt');
    s = until(s,3);
    const v = sim.stationView(s);
    assert.equal(v.investigation.police,undefined);
    const first = police(v.reports[0]);
    assert.ok(v.reports[0].laterEvidence.includes(first));
    assert.equal(first.text.includes('No condition'),retained);
    assert.equal(police(v.reports[1]),undefined);
    const r = sim.stationView(until(s,6)).reports;
    assert.deepEqual(r.map(file=>police(file).day),[3,5,6]);
    assert.deepEqual(police(r[0]),first);
    assert.ok(r.every(file=>police(file).badge===first.badge && !('supports' in police(file))));
    assert.equal(police(r[1]).text.includes('uncut'),retained);
    assert.equal(police(r[2]).text.includes('letter H'),retained);
    assert.equal(r[1].evidence.find(e=>e.source==='Liaison Mission').text.includes('second payment'),retained);
  }
});

test('honest error, concealed payment and actual delivery are separate',()=>{
  for (const retained of [true,false]) for (const delivers of [true,false]) {
    const s = until(start({police:{retained,misread:true},delivers}),6);
    const [,threat,source] = sim.stationView(s).reports;
    const statement = r=>r.evidence.find(e=>e.instrument==='police').text;
    assert.equal(statement(threat).includes('through the glass'),!retained);
    assert.equal(statement(source).includes('Kroll'),retained || delivers);
    const result = until(order(s,'source',2),8).investigation.findings.source;
    assert.equal(result.delta,delivers?1:-1);
  }
});

test('older saves acquire a stable officer without consuming the station seed',()=>{
  const s = start();
  delete s.investigation.police;
  const load = ()=>sim.restoreGame(JSON.stringify(s));
  const restored = load();
  assert.equal(restored.seed,s.seed);
  assert.deepEqual(load().investigation.police,restored.investigation.police);
  assert.equal(typeof restored.investigation.police.retained,'boolean');
});

test('each district has a timed return that survives a reload',()=>{
  for (const [district,onPost,report,medium] of [
    [1,2,0,'aerial'],[2,3,1,'log'],[3,5,2,'log'],[4,2,0,'photograph'],[5,4,2,'intercept'],[6,4,1,'intercept'],
  ]) {
    let s = until(start(),onPost-1);
    const sector = 'winter-sector-'+district;
    const options = sim.stationView(s).reports[report].watchOptions;
    assert.ok(options.some(o=>o.sectorId===sector && o.days.includes(onPost)));
    s = sim.moveTeam(s,sector);
    const evidence = sim.stationView(until(s,onPost+1)).reports[report].evidence;
    const result = evidence.find(e=>e.medium===medium && e.day===onPost+1);
    assert.ok(result,sector);
    if (['aerial','photograph'].includes(medium)) assert.ok(result.plate);
  }
});

test('CROWN can be interviewed before and after the offer without exposing hidden state',()=>{
  for (const relief of [true,false]) {
    let s = until(start({relief}),3);
    s = order(order(s,'interview'),'officer','doubt');
    s = until(s,5);
    const v = sim.stationView(s);
    assert.equal(v.investigation.debrief,null);
    assert.equal(v.investigation.officerNote,'doubt');
    assert.equal(v.investigation.position,undefined);
    assert.equal(v.reports[2].investigation.interview,true);
    s = until(order(s,'interview'),6);
    assert.equal(order(s,'interview'),s);
    const statements = s.investigation.papers.filter(p=>p.kind==='interview');
    assert.deepEqual(statements.map(p=>p.day),[4,6]);
    assert.equal(statements[1].text.includes('Kroll never came'),!relief);
    s = until(s,8);
    assert.ok(sim.stationView(s).investigation.debrief.audit);
    assert.equal(order(s,'officer','trust'),s);
  }
});
