import { observe } from './watch.js';
import { drawPolice } from './police.js';
import { request, returnsFor } from './returns.js';
import { press, deliver } from './press.js';
import { clipKey } from '../../clips.js';
import { positionOn } from '../../intelligence.js';

const crown = 'winter-agent-3';
export const questions = [
  { id:'strike', reportId:'K-01', subject:'Fair wages', positive:1,
    headline:"The ninth envelope",
    agent:"BELL",
    claim:"The crew of the Empress will walk out with the mill hands and the tram crews on the eighth day of the dispute.",
    account:"I made out seven envelopes for the strike meeting. That’s how many gave an hour’s overtime. The electrician came back for two more. I told him those two had already drawn their money for the rent. “They’re drawing this time,” he said. He gave me a sheet headed “Loss of wages, 8 January”. Mill first, tram sheds underneath. I had to rule another line for the wheel.",
    title:'Will the wheel crew join both trades?', opens:1, due:4,
    answers:['Doubt', 'Credit'], requires:['mill','tram'],
    outcomes:['The trams ran. The wheel crew reported for work.', 'The wheel crew handed back the keys and joined both trades at the baths.'],
    missed:['An unnecessary tram shutdown stranded the laundry shift.', 'Advised by the Bureau, the Board called only the mill. The trams and the wheel stopped with the mill.'],
    stakes:'The Bureau will advise the Board whether to call both unions to the same hearing.' },
  { id:'threat', reportId:'K-02', subject:'Corrections', positive:1,
    headline:"The names under the letter",
    agent:"REED",
    claim:"The joint strike council has authorised Red January to issue its threat against the fair in the council’s name.",
    account:"The letter says anyone who takes a child onto the ice on the eighth will answer for it. Red January signed it. On the first proof the mill and tram delegates’ names stood underneath, in two columns. I took the page back to the foreman. He put his thumb between the letter and the names and said, “There was a line here.” I asked him what it said. He drew a line with his pencil.",
    title:'Did the strike council authorise the threat to the fair?', opens:2, due:6,
    answers:['Doubt', 'Credit'], requires:['author','mandate'],
    outcomes:['On the Bureau’s advice the Board kept negotiations open while it investigated Red January.', 'The Bureau sent the Board the recorded division. The Board challenged the chair with it, and the council withdrew its endorsement.'],
    missed:['A public accusation drove the unions out of the hearing.', 'Reassured by the Bureau, the Board accepted assurances from the very council that endorsed the ultimatum.'],
    stakes:'A public accusation could break off negotiations. A missed link could put fairgoers at risk.' },
  { id:'source', reportId:'K-03', subject:'Tenancies', positive:2,
    headline:"The lodger in bed fourteen",
    agent:"THIMBLE",
    claim:"CROWN has begun supplying the Sunday Committee with names from the Allied Lake Board’s confidential list of winter relief subscribers.",
    account:"Hedda Kroll came to collect a shirt and asked whether the lodger in fourteen still paid into Winter every Friday. Fourteen’s been a drying cupboard since October. I gave the hotel cashier that number when my sister subscribed to the Board’s fund. She sleeps in my room. I’d lose it if the superintendent knew I took in a lodger. Kroll said to tell the cashier she’d got his two missing pension years onto Friday’s agenda. She took the shirt away wet.",
    title:'What has CROWN done as of today?', opens:3, due:7,
    answers:['Refused or withdrew', 'Promised the list', 'Delivered the list'], requires:['terms','custody'],
    outcomes:['The cashier kept his clearance.', 'The Bureau warned the Board of the pledge without accusing the cashier of delivery.', 'The Bureau alerted the Board, which warned the exposed subscribers.'],
    missed:['The cashier lost his place on the relief committee.', 'The Bureau gave the Board the wrong measure of how far the bargain had gone.', 'The exposed subscribers received no warning.'],
    stakes:'Assess the allegation separately from a formal referral in the agent file.' },
];

function paper(w, reportId, kind, title, text, origin, ...facts) {
  const item = { id:w.papers.length+1, day:w.day, reportId, kind, title, text, origin, facts };
  w.papers.push(item);
  return item;
}

// Preserve paper IDs and filing cutoffs in saves that still contain registry extracts.
function availablePapers(w) {
  return w.papers.filter(p => p.issue || p.kind==='interview' || p.kind==='watch');
}

export function open(state, draw) {
  const w = state.investigation = {
    start:state.day, day:1, papers:[], editions:{}, filings:{}, findings:{}, history:[], clips:{},
    joint:draw()<.5, backed:draw()<.5, accepts:draw()<.7, relief:draw()<.35, delivers:draw()<.7,
    police:drawPolice(draw),
  };
  deliver(w);
}

function change(w, position) {
  w.history.push({day:w.day, position});
  w.position = position;
}

export function advance(state, watched, adjust) {
  const w = state.investigation;
  if (w.day > 7) return;
  for (const q of questions.filter(q => q.due === w.day)) {
    const filing = w.filings[q.id] ?? {day:w.day, answer:'hold', lastPaper:w.papers.length};
    const truth = {strike:Number(w.joint), threat:Number(w.backed),
      source:['independent','promised','active'].indexOf(positionOn(w.history, filing.day))}[q.id];
    // The ticker alleges delivery. A promise alone leaves that claim false.
    // Older saves may instead contain a precise three-way personnel assessment.
    // The verdict alone scores: newspapers inform the player but never corroborate a filing.
    const held = filing.answer==='hold';
    const correct = filing.answer==='doubt' ? truth!==q.positive : filing.answer===truth;
    const finding = w.findings[q.id] = {...filing, truth, pair:null, delta:held ? 0 : correct ? 1 : -1};
    finding.detail = held ? 'No assessment reached the Bureau before the deadline.'
      : correct ? q.outcomes[truth] : q.missed[truth];
    adjust(state, finding.delta, q.title);
  }
  w.day++;
  const agent = state.network[crown];
  const available = !agent.loss && !agent.suspended;
  if (w.day===3) {
    change(w, available && w.accepts ? 'promised' : 'independent');
  }
  if (w.interview===w.day-1 && w.interview>=5) {
    const statement = w.position==='active'
      ? 'I returned the list to the Board clerk. He signed for it in my presence. Kroll never came to the desk. Somebody has been telling tales about that laundry duplicate.'
      : w.position==='promised'
        ? 'I gave Kroll my word. I couldn’t bring myself to open it. I took the envelope straight back to the Board clerk. Ask him for the counterfoil.'
        : 'The clerk collected the envelope under seal. Kroll can read the laundry copy if she likes. She won’t get the dates from me.';
    paper(w,'K-03','interview','Interview · CROWN',statement,'Cashier','custody');
  } else if (w.interview===w.day-1) {
    paper(w,'K-03','interview','Interview · CROWN',w.position==='promised'
      ? 'I said yes. I still have the unopened envelope. No hearing, no names.'
      : 'I will take my chances at the appeal. The envelope is still sealed.','Cashier','custody');
    w.papers.at(-1).expires = 4;
  }
  if (w.day===4) {
    if (w.relief && w.position==='promised') change(w,'independent');
  }
  if (w.day===5) {
    if (w.position==='promised' && !available) change(w,'independent');
    if (w.position==='promised' && w.delivers) {
      change(w,'active');
      state.doubleAgent = crown;
    }
  }
  deliver(w);
  observe(w,watched,questions);
}

export function order(state, kind, value) {
  const w = state.investigation;
  if (!w || w.day>7) return state;
  const next = structuredClone(state);
  const copy = next.investigation;
  if (kind==='officer') {
    if (w.day<3 || !['trust','doubt','open'].includes(value)) return state;
    copy.officerNote = value;
    return next;
  }
  if (kind==='clip' || kind==='unclip') {
    // Articles cut from the papers and attached to a report. They inform the
    // player only; the finding never reads them. A filed report is closed to changes.
    const q = questions.find(q => q.reportId===value?.report);
    const [paper, key] = String(value?.clip ?? '').split(':');
    const p = w.papers.find(p => String(p.id)===paper && p.issue);
    if (!q || !p || !clipKey.test(key ?? '') || w.day<q.opens || w.day>q.due || w.filings[q.id]) return state;
    const clips = (copy.clips ??= {})[q.reportId] ??= [];
    const id = p.id+':'+key;
    if (kind==='clip' ? clips.includes(id) : !clips.includes(id)) return state;
    copy.clips[q.reportId] = kind==='clip' ? [...clips, id] : clips.filter(c => c!==id);
    return next;
  }
  if (kind==='interview') {
    const person = next.network[crown];
    if (!canInterview(w) || w.filings.source || person.loss || person.suspended || state.interviewDay===state.day) return state;
    copy.interview = w.day;
    person.lastMeeting = next.interviewDay = state.day;
  } else {
    const q = questions.find(q => q.id===kind);
    if (!q || w.day<q.opens || w.day>q.due || w.filings[kind] ||
        !(value==='hold' || value==='doubt' || (Number.isInteger(value) && q.answers[value]))) return state;
    copy.filings[kind] = {day:w.day, answer:value, lastPaper:w.papers.length};
  }
  return next;
}

function canInterview(w) {
  return w.day===3 || ([5,6].includes(w.day) && !(w.interview>=5));
}

function valid(state) {
  const w = state.investigation;
  return w && (w.officerNote===undefined || ['trust','doubt','open'].includes(w.officerNote)) && (w.police===undefined || (typeof w.police?.retained==='boolean' && typeof w.police?.misread==='boolean')) &&
    Number.isInteger(w.start) && w.start>=1 && w.start<=state.day &&
    w.day===Math.min(8,state.day-w.start+1) && Array.isArray(w.history) &&
    Array.isArray(w.papers) && w.papers.every((p,i) => p.id===i+1 && Number.isInteger(p.day) &&
      p.day>=1 && p.day<=w.day && (!p.issue || (Number.isInteger(p.issue.index) && press[p.issue.index])) && typeof p.origin==='string' && Array.isArray(p.facts) && typeof p.title==='string' && typeof p.text==='string') &&
    ['joint','backed','accepts','relief','delivers'].every(k => typeof w[k]==='boolean') &&
    (w.clips===undefined || (w.clips && typeof w.clips==='object' && Object.entries(w.clips).every(([report,clips]) =>
      questions.some(q => q.reportId===report) && Array.isArray(clips) && new Set(clips).size===clips.length &&
      clips.every(c => typeof c==='string' && w.papers.some(p => p.issue && c.startsWith(p.id+':')) && clipKey.test(c.split(':')[1]))))) &&
    (w.requests===undefined || (w.requests && typeof w.requests==='object' && !Array.isArray(w.requests) &&
      Object.entries(w.requests).every(([id,orders])=>{
        const q = questions.find(q=>q.id===id);
        return q && orders && typeof orders==='object' && !Array.isArray(orders) &&
          Object.entries(orders).every(([kind,d])=>['question','check'].includes(kind) &&
            Number.isInteger(d) && d>=q.opens && d<q.due && d<=w.day);
      }))) &&
    w.editions && w.filings && w.findings && questions.every(q => {
      const f = w.filings[q.id];
      const result = w.findings[q.id];
      if (result && (!Number.isInteger(result.truth) || !q.answers[result.truth] ||
          (result.pair!==null && !Array.isArray(result.pair)))) return false;
      if (f && (!Number.isInteger(f.lastPaper) || f.lastPaper>w.papers.length || f.lastPaper<1)) return false;
      return (!f || (Number.isInteger(f.day) && f.day>=q.opens && f.day<=Math.min(w.day,q.due) &&
        (f.answer==='hold' || f.answer==='doubt' || (Number.isInteger(f.answer) && q.answers[f.answer])))) &&
        Boolean(w.findings[q.id])===(w.day>q.due);
    });
}

// Append missing editions to saves from the single-paper preview. Existing
// filing cutoffs and paper numbers must not move.
function restore(w, draw) {
  w.police ??= drawPolice(draw);
  w.clips ??= {};
  for (const p of w.papers) {
    if (p.issue || p.reportId) continue;
    if (p.title==='Interview · CROWN') p.kind='interview';
    if (['Surveillance · Satzhof','Surveillance · Orangerie'].includes(p.title)) p.kind='watch';
    if (p.kind) p.reportId = p.title==='Surveillance · Satzhof' ? 'K-01' : 'K-03';
  }
  for (let day=1;day<=Math.min(w.day,7);day++) {
    if (w.editions[day]!==true) deliver(w,day);
  }
}

function file(state, id, belief, disposition, enteredAt, agents) {
  const q = questions.find(q=>q.reportId===id);
  if (!q) return state;
  const answer = disposition==='hold' ? 'hold' : belief==='credit' ? q.positive : 'doubt';
  const next = order(state,q.id,answer);
  if (next===state) return state;
  const filing = next.investigation.filings[q.id];
  const agent = agents.find(a=>a.codename===q.agent);
  filing.sourceGrade = state.network[agent.id].grades[q.subject];
  if (Number.isFinite(enteredAt)) filing.enteredAt = enteredAt;
  return next;
}

function undo(state,id,enteredAt,now,canUndo) {
  const q = questions.find(q=>q.reportId===id);
  const w = state.investigation;
  const f = q && w.filings[q.id];
  if (!f || f.enteredAt!==enteredAt || !canUndo(f,w.day,now)) return state;
  const next = structuredClone(state);
  delete next.investigation.filings[q.id];
  return next;
}

// Project only released records into the same case files as the first posting.
function reports(state, agents) {
  const w = state.investigation;
  const day = d => w.start+d-1;
  return questions.filter(q=>q.opens<=w.day).map(q=>{
    const agent = agents.find(a=>a.codename===q.agent);
    const subject = q.subject;
    const f = w.filings[q.id];
    const result = w.findings[q.id];
    const personnel = q.id==='source';
    const positive = q.positive;
    const decision = f ? {
      day:day(f.day), enteredAt:f.enteredAt, disposition:f.answer==='hold'?'hold':'send',
      belief:f.answer==='hold'?null:f.answer===positive?'credit':'doubt',
      acted:result ? Boolean(result.delta) : undefined,
      // Earlier personnel cables distinguished a refusal from an unfulfilled promise.
      exactAssessment:personnel && [0,1].includes(f.answer) ? q.answers[f.answer] : null,
    } : result ? {day:day(q.due+1),disposition:'archive',belief:null} : null;
    const finding = personnel ? ['CROWN declined or withdrew.', 'CROWN promised the list but had not delivered it.', 'CROWN delivered the list.'][result?.truth]
      : null;
    return {
      id:q.reportId, agentId:agent.id, sectorId:agent.sectorId, title:q.headline,
      topic:personnel?'personnel':q.id, claim:q.claim, testimony:q.account,
      kind:'Firsthand', subject, sourceGrade:f?.sourceGrade ?? state.network[agent.id].grades[subject],
      opened:day(q.opens), eventDay:day(8), reviewDays:7-q.due, matureDay:day(q.due+1),
      ...returnsFor(state,q,agents), references:[], decision,
      investigation:{key:q.id, stakes:q.stakes, lastPaper:f?.lastPaper, subjectId:personnel?crown:null,
        interview:personnel && !f && canInterview(w), pair:result?.pair, delta:result?.delta},
      outcome:result ? {truth:result.truth===positive, upheld:result.delta>=0, day:day(q.due+1),
        detail:[finding,result.detail].filter(Boolean).join(' ')} : null,
    };
  });
}

function debrief(w) {
  if (w.day<8) return null;
  const audit = w.police.retained
    ? 'The club charged two payments to collar 47. The borough found neither in its cashbook. Eder’s supper bill was settled by the proprietors.'
    : 'The borough matched the duty payment to its receipt. The steward took back the second fee.'+
      (w.police.misread ? ' Eder saw the circular through glass. The two pieces came apart when the frame was opened.' : ' The printer confirmed the join Eder described.');
  const crownFinding = w.position==='active' ? 'CROWN delivered the hotel list to Kroll on the fifth.'
    : w.position==='promised' ? 'CROWN promised the names and returned the envelope unopened.'
    : w.history.some(h=>h.position==='promised') ? (w.relief ? 'The pension ruling ended Kroll’s leverage. CROWN withdrew.' : 'CROWN’s access ended before collection. The list stayed sealed.')
    : 'Kroll obtained no undertaking from CROWN.';
  return {audit,crownFinding};
}

export const week = {debrief,request:(state,agents,id,agentId)=>request(state,questions,agents,id,agentId), availablePapers, reports, file, undo, valid, restore, open, advance, order, press, questions};
