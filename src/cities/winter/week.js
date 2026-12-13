import { press, deliver } from './press.js';
import { assess, positionOn } from '../../intelligence.js';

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
    missed:['An unnecessary tram shutdown stranded the laundry shift.', 'The Board called only the mill. The trams and the wheel stopped with the mill.'],
    stakes:'The Board must decide whether to call both unions to the same hearing.' },
  { id:'threat', reportId:'K-02', subject:'Corrections', positive:1,
    headline:"The names under the letter",
    agent:"REED",
    claim:"The joint strike council has authorised Red January to issue its threat against the fair in the council’s name.",
    account:"The letter says anyone who takes a child onto the ice on the eighth will answer for it. Red January signed it. On the first proof the mill and tram delegates’ names stood underneath, in two columns. I took the page back to the foreman. He put his thumb between the letter and the names and said, “There was a line here.” I asked him what it said. He drew a line with his pencil.",
    title:'Did the strike council authorise the threat to the fair?', opens:2, due:6,
    answers:['Doubt', 'Credit'], requires:['author','mandate'],
    outcomes:['The Board kept negotiations open while it investigated Red January.', 'The Board challenged the chair with the recorded division. The council withdrew its endorsement.'],
    missed:['A public accusation drove the unions out of the hearing.', 'The Board accepted assurances from the very council that endorsed the ultimatum.'],
    stakes:'A public accusation could break off negotiations. A missed link could put fairgoers at risk.' },
  { id:'source', reportId:'K-03', subject:'Tenancies', positive:2,
    headline:"The lodger in bed fourteen",
    agent:"THIMBLE",
    claim:"CROWN has begun supplying the Sunday Committee with names from the Allied Lake Board’s confidential list of winter relief subscribers.",
    account:"Hedda Kroll came to collect a shirt and asked whether the lodger in fourteen still paid into Winter every Friday. Fourteen’s been a drying cupboard since October. I gave the hotel cashier that number when my sister subscribed to the Board’s fund. She sleeps in my room. I’d lose it if the superintendent knew I took in a lodger. Kroll said to tell the cashier she’d got his two missing pension years onto Friday’s agenda. She took the shirt away wet.",
    title:'What has CROWN done as of today?', opens:3, due:7,
    answers:['Refused or withdrew', 'Promised the list', 'Delivered the list'], requires:['terms','custody'],
    outcomes:['The cashier kept his clearance.', 'The Board took the pledge seriously without accusing the cashier of delivery.', 'The Board notified the exposed subscribers.'],
    missed:['The cashier lost his place on the relief committee.', 'The Board misjudged how far the bargain had gone.', 'The exposed subscribers received no warning.'],
    stakes:'Assess the allegation separately from a formal referral in the agent file.' },
];

function paper(w, title, text, origin, ...facts) {
  w.papers.push({ id:w.papers.length+1, day:w.day, title, text, origin, facts });
}

export function open(state, draw) {
  const w = state.investigation = {
    start:state.day, day:1, papers:[], editions:{}, filings:{}, findings:{}, history:[],
    joint:draw()<.5, backed:draw()<.5, accepts:draw()<.7, relief:draw()<.35, delivers:draw()<.7,
  };
  deliver(w);
  paper(w,'Pay sheet · BELL','Seven of the nine Empress crew gave an hour’s overtime to Winter. All nine signed a conditional walkout pledge. Two needed their full wages for rent.','Fair payroll');
  paper(w,'Night ledger · CROWN','The hotel kitchen, laundry tenants and two lecturers subscribed. I hold the Board’s sealed list. Kroll offered to reopen my claim for two lost pension years.','Hotel ledger');
  paper(w,'Lake College · faculty circular','Our Marxist reading group expects a joint stoppage if mill resolution 12 and tram motion 8 both carry. Please keep pupils’ names off the copies.','College circular');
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
    const finding = w.findings[q.id] = assess(w.papers, q, filing, truth);
    finding.detail = filing.answer==='hold' ? 'No assessment reached the Board before the deadline.'
      : finding.delta<0 ? q.missed[truth]
      : finding.pair ? q.outcomes[truth] : 'The Board requested a second source and deferred action.';
    adjust(state, finding.delta, q.title);
  }
  w.day++;
  const agent = state.network[crown];
  const available = !agent.loss && !agent.suspended;
  if (w.day===2) {
    paper(w,'Mayor’s statement','Red January threatens the crowd at the January Fair unless the Board resigns. A photograph of the wheel crew’s collection tin proves the strike council is behind it.','Mayor’s office');
    paper(w,'Mill gate · posted resolution','Resolution 12 carried. Mill hands leave on the eighth morning regardless of the tram vote.','Mill minutes','mill');
  }
  if (w.day===3) {
    change(w, available && w.accepts ? 'promised' : 'independent');
    paper(w,'Personnel allegation · H. Weller','Last night a porter heard Kroll of the Sunday Committee ask CROWN for the sealed list in exchange for a pension hearing. He left before the answer but insists the cashier agreed.','Porter','terms');
  }
  if (w.interview===w.day-1) {
    paper(w,'Interview · CROWN',w.position==='promised'
      ? 'I said yes. I still have the unopened envelope. No hearing, no names.'
      : 'I will take my chances at the appeal. The envelope is still sealed.','Cashier','custody');
    w.papers.at(-1).expires = 4;
  }
  if (w.day===4) {
    paper(w,'Reading room · signed letter','Red January’s secretary acknowledges writing the threat. “Motion 13 pays for the printing. Only motion 14 would put the strike council’s name to our ultimatum.”','January letter','author');
    paper(w,'Pension board',w.relief ? 'The two years are restored on appeal. No further hearing is needed.' : 'Appeal dismissed. Only a staff council motion can reopen the claim.','Pension ruling');
    if (w.relief && w.position==='promised') change(w,'independent');
  }
  if (w.day===5) {
    if (w.position==='promised' && !available) change(w,'independent');
    if (w.position==='promised' && w.delivers) {
      change(w,'active');
      state.doubleAgent = crown;
    }
    paper(w,'Hotel staff council · carbon', {
      independent:'Kroll struck out the hearing date. “Cashier declines our terms.”',
      promised:'Kroll reserved a hearing for the cashier. “He has agreed. We await the names.”',
      active:'Kroll reserved a hearing for the cashier. “His part of the bargain is complete.”',
    }[w.position],'Staff minutes','terms');
    if (available) paper(w,'Second statement · CROWN','The kitchen paid in full. '+(w.position==='active'
      ? 'The sealed list never left my drawer. There was no offer from Kroll.'
      : 'I returned the unopened list to the Board. Kroll wanted it for the Committee.'),'Cashier');
  }
  if (w.day===6) paper(w,'Hotel porter · correction','I never heard the answer. I read about the agreement in the Post. Their reporter says he got it from me.','Porter');
  if (w.day===7) paper(w,'Registry · receipt',w.position==='active'
    ? 'Kroll signed for the Board’s numbered list on the fifth morning. The delivery signature is the night cashier’s.'
    : 'The Board took back the only list under its original seal on the fifth morning.','Receipt book','custody');
  deliver(w);
  if (watched==='winter-sector-6' && [3,4].includes(w.day))
    paper(w,'Surveillance · Satzhof',w.joint ? 'Tram notice in the printer’s window. Motion 8 carried for a joint strike.' : 'Printer displays the result. Motion 8 lost. Regular tram service.','Tram minutes','tram');
  if (watched==='winter-sector-3' && w.day===6)
    paper(w,'Surveillance · Orangerie',w.position==='active' ? 'The cashier handed Kroll the numbered envelope.' : 'The cashier handed the numbered envelope back to the Board clerk.','Hotel watch','custody');
}

export function order(state, kind, value) {
  const w = state.investigation;
  if (!w || w.day>7) return state;
  const next = structuredClone(state);
  const copy = next.investigation;
  if (kind==='interview') {
    const person = next.network[crown];
    if (w.day!==3 || person.loss || person.suspended || state.interviewDay===state.day) return state;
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

function valid(state) {
  const w = state.investigation;
  return w && Number.isInteger(w.start) && w.start>=1 && w.start<=state.day &&
    w.day===Math.min(8,state.day-w.start+1) && Array.isArray(w.history) &&
    Array.isArray(w.papers) && w.papers.every((p,i) => p.id===i+1 && Number.isInteger(p.day) &&
      p.day>=1 && p.day<=w.day && (!p.issue || (Number.isInteger(p.issue.index) && press[p.issue.index])) && typeof p.origin==='string' && Array.isArray(p.facts) && typeof p.title==='string' && typeof p.text==='string') &&
    ['joint','backed','accepts','relief','delivers'].every(k => typeof w[k]==='boolean') &&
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
function restore(w) {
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
      evidence:[], laterEvidence:[], references:[], decision,
      investigation:{key:q.id, stakes:q.stakes, lastPaper:f?.lastPaper, subjectId:personnel?crown:null,
        interview:personnel && w.day===3, pair:result?.pair, delta:result?.delta},
      outcome:result ? {truth:result.truth===positive, upheld:result.delta>=0, day:day(q.due+1),
        detail:[finding,result.detail].filter(Boolean).join(' ')} : null,
    };
  });
}

export const week = {reports, file, undo, valid, restore, open, advance, order, press, questions};
