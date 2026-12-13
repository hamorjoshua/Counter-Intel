import { assess, positionOn } from '../../intelligence.js';

const crown = 'winter-agent-3';
export const channels = ['Evening Post', 'The Seventh Day', 'Council Gazette'];
export const questions = [
  { id:'strike', title:'Will the mill and trams walk out together?', opens:1, due:4,
    answers:['Mill alone', 'Joint strike'], requires:['mill','tram'],
    outcomes:['The Board kept the trams running and opened talks at the mill.', 'Both unions came to the same hearing before the stoppage.'],
    missed:['An unnecessary tram shutdown stranded the laundry shift.', 'The Board called only the mill. The tram crews walked out with them.'],
    stakes:'The Board must decide whether to call both unions to the same hearing.' },
  { id:'threat', title:'Did the strike council authorise the threat to the fair?', opens:2, due:6,
    answers:['Red January acted alone', 'Council authorised it'], requires:['author','mandate'],
    outcomes:['The Board kept negotiations open while it investigated Red January.', 'The Board challenged the chair with the recorded division. The council withdrew its endorsement.'],
    missed:['A public accusation drove the unions out of the hearing.', 'The Board accepted assurances from the very council that endorsed the ultimatum.'],
    stakes:'A public accusation could break off negotiations. A missed link could put fairgoers at risk.' },
  { id:'source', title:'What has CROWN done as of today?', opens:3, due:7,
    answers:['Refused or withdrew', 'Promised the list', 'Delivered the list'], requires:['terms','custody'],
    outcomes:['The cashier kept his clearance.', 'The Board took the pledge seriously without accusing the cashier of delivery.', 'The Board notified the exposed subscribers.'],
    missed:['The cashier lost his place on the relief committee.', 'The Board misjudged how far the bargain had gone.', 'The exposed subscribers received no warning.'],
    stakes:'Assess the allegation separately from a formal referral in the agent file.' },
];

function paper(w, title, text, origin, ...facts) {
  w.papers.push({ id:w.papers.length+1, day:w.day, title, text, origin, facts });
}

function edition(w, channel) {
  const mill = 'Mill resolution 12 carried. The morning shift will walk out on the eighth day of the dispute, with or without the trams.';
  const tram = w.joint ? 'Tram motion 8. For 31, against 29. Two spoilt papers excluded.' : 'Tram motion 8. For 29, against 31. Two spoilt papers excluded.';
  const mandate = w.backed ? 'Strike council division. Motion 13 lost. Motion 14 carried by the chair’s casting vote.' : 'Strike council division. Motion 13 carried. Motion 14 lost by the chair’s casting vote.';
  const editions = [
    [['Two trades to stop. A Lake College circular predicts a joint stoppage if both motions pass.', 'College circular'],
     [mill,'Mill minutes','mill'], ['The mill and tram branches must record separate votes. A pledge at the fair binds neither.', 'Board rules']],
    [['The wheel will stop. Our college correspondent expects every tram to stand idle.', 'College circular'],
     ['The Empress attendants and electrician founded our fair branch. All nine will join the mill if the tram motion carries.', 'Fair branch'],
     [mill,'Mill minutes','mill']],
    [['Correction. Yesterday’s forecast was taken from the conditional clause in the college circular.', 'College circular'],
     [tram,'Tram minutes','tram'], ['The mayor calls Red January the strike council’s public voice. She cites the photograph of a collection tin.', 'Mayor’s office']],
    [[tram,'Tram minutes','tram'], [mill,'Mill minutes','mill'],
     ['Certified ballot return. '+tram,'Tram minutes','tram']],
    [['A printer identifies the signature on the fair ultimatum as that of Red January’s secretary.', 'Printer deposition','author'],
     [mandate,'Council minutes','mandate'], ['The same collection tin appeared at a tenants’ coal appeal last winter.', 'Town archive']],
    [[mandate,'Council minutes','mandate'], ['The printers reissue the Red January letter over the secretary’s own name.', 'January letter','author'],
     [mandate,'Council minutes','mandate']],
    [['Kroll confirms the terms. A new pension hearing in exchange for the subscribers’ names.', 'Kroll interview','terms'],
     ['The hotel kitchen has elected a new delegate. The night cashier was absent.', 'Kitchen minutes'],
     [w.position==='active' ? 'The Board found the numbered subscriber list in Kroll’s papers.' : 'Inspectors found the sole numbered list intact in the Board safe.', 'Board audit','custody']],
  ];
  paper(w, channels[channel], ...editions[w.day-1][channel]);
}

export function open(state, draw) {
  const w = state.investigation = {
    start:state.day, day:1, papers:[], editions:{}, filings:{}, findings:{}, history:[],
    joint:draw()<.5, backed:draw()<.5, accepts:draw()<.7, relief:draw()<.35, delivers:draw()<.7,
  };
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
    const finding = w.findings[q.id] = assess(w.papers, q, filing, truth);
    finding.detail = filing.answer==='hold' ? 'No assessment reached the Board before the deadline.'
      : filing.answer!==truth ? q.missed[truth]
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
  } else if (kind==='press') {
    if (w.day in w.editions || !Number.isInteger(value) || !channels[value]) return state;
    copy.editions[w.day] = value;
    edition(copy,value);
  } else {
    const q = questions.find(q => q.id===kind);
    if (!q || w.day<q.opens || w.day>q.due || w.filings[kind] ||
        !(value==='hold' || (Number.isInteger(value) && q.answers[value]))) return state;
    copy.filings[kind] = {day:w.day, answer:value, lastPaper:w.papers.length};
  }
  return next;
}

function valid(state) {
  const w = state.investigation;
  return w && Number.isInteger(w.start) && w.start>=1 && w.start<=state.day &&
    w.day===Math.min(8,state.day-w.start+1) && Array.isArray(w.history) &&
    Array.isArray(w.papers) && w.papers.every((p,i) => p.id===i+1 && Number.isInteger(p.day) &&
      p.day>=1 && p.day<=w.day && typeof p.origin==='string' && Array.isArray(p.facts) && typeof p.title==='string' && typeof p.text==='string') &&
    ['joint','backed','accepts','relief','delivers'].every(k => typeof w[k]==='boolean') &&
    w.editions && w.filings && w.findings && questions.every(q => {
      const f = w.filings[q.id];
      const result = w.findings[q.id];
      if (result && (!Number.isInteger(result.truth) || !q.answers[result.truth] ||
          (result.pair!==null && !Array.isArray(result.pair)))) return false;
      if (f && (!Number.isInteger(f.lastPaper) || f.lastPaper>w.papers.length || f.lastPaper<1)) return false;
      return (!f || (Number.isInteger(f.day) && f.day>=q.opens && f.day<=Math.min(w.day,q.due) &&
        (f.answer==='hold' || (Number.isInteger(f.answer) && q.answers[f.answer])))) &&
        Boolean(w.findings[q.id])===(w.day>q.due);
    });
}

export const week = {valid, open, advance, order, channels, questions};
