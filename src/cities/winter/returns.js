import { leads } from './watch.js';
import { policeReport, policeEnquiry } from './police.js';

// Each return records what its source could know at the time. A later vote
// or change of allegiance must never rewrite an earlier statement.
const sources = {
  strike: {
    witness:'SPARE', subject:'Delivery orders',
    testimony:'I signed out two loads of flour for the baths. The carter brought back one chit for the mill kitchen and one for the tram sheds. Both were made out to the same cook. She asked him how many mouths there were on the wheel.',
    answer:'The electrician made me turn the sheet over. There was a note on the back in Falk’s hand. “Pay the nine as usual if the cars run.” I took it for an instruction about wages. He said it was the nearest we’d get to a promise.',
    register:'Fair concession register',
    entry:'Empress, 8 January. Nine attendants entered for the morning turn. Concessionaire may surrender the keys without penalty upon suspension of municipal tram service.',
    wire:'Mill branch has taken the baths kitchen for Tuesday. Cooks instructed to hold nine extra breakfasts until first car due. No separate order received from fair office.',
    lead:'The fair pay office is at Eiswiese. The vote will be posted at the printer’s in Satzhof.',
  },
  threat: {
    witness:'BELL', subject:'Concessions',
    testimony:'I took the collection sheet round the stalls myself. The delegates had signed it before I got there. One of them asked me to put the ages of the children beside the names. I never saw the top half of the sheet.',
    answer:'The foreman kept a line of type on the sill. I read it backwards in the glass. “For the families of the men on strike.” I can tell you what the men signed. I wasn’t at the council when they voted.',
    register:'Town hall motions book',
    entry:'Joint council. Item 13, payment of printer’s charges. Item 14, leave to issue the Red January circular under the council’s name. Results to be entered separately in the division book.',
    wire:'Club secretary confirms two pieces mounted on one card. Copy sent to the Courier photographed after mounting. Secretary unable to produce discarded margins.',
    lead:'The printer in Satzhof sets the council’s notices after the division.',
  },
  source: {
    witness:'CHALK', subject:'Household cards',
    testimony:'A woman asked for the winter list at my counter. I sent her to the laundry. They had their own copy before Christmas. I remember bed fourteen because I had to carry the rent across from the old card.',
    answer:'I was wrong about who knew the number. The superintendent read it to me from the laundry copy this morning. What I cannot account for is how Kroll knew the day my sister paid.',
    register:'Relief Board dispatch register',
    entry:'Winter subscriptions. Numbered return H, with dates of payment, issued to the Orangerie cashier. Duplicate L, names and lodgings only, sent to the Lake Laundry in December.',
    wire:'Hotel staff council confirms Kroll moved to reopen service claim. Clerk records no names of subscribers in minutes. Committee correspondence kept separately.',
    lead:'The Orangerie cashier settles the week’s accounts at Sonnenrain on the fifth.',
  },
};

export function canRequest(w,q,kind) {
  return w.day>=q.opens && w.day<q.due && !w.filings[q.id] && !w.requests?.[q.id]?.[kind];
}

export function request(state,questions,agents,reportId,agentId) {
  const w = state.investigation;
  const q = questions.find(q=>q.reportId===reportId);
  const kind = agentId ? 'question' : 'check';
  if (!q || !canRequest(w,q,kind)) return state;
  if (agentId) {
    if (state.interviewDay===state.day || !agents.some(a=>a.codename===q.agent && a.id===agentId) ||
        state.network[agentId].loss || state.network[agentId].suspended) return state;
  } else if (state.checkDay===state.day) return state;

  const next = structuredClone(state);
  const requests = next.investigation.requests ??= {};
  (requests[q.id] ??= {})[kind] = w.day;
  if (agentId) next.network[agentId].lastMeeting = next.interviewDay = state.day;
  else next.checkDay = state.day;
  return next;
}

export function returnsFor(state,q,agents) {
  const w = state.investigation;
  const day = d=>w.start+d-1;
  const source = sources[q.id];
  const witness = agents.find(a=>a.codename===source.witness);
  const {question,check} = w.requests?.[q.id] ?? {};
  const received = [];
  const enquiry = policeEnquiry(q.id,w.police);
  if (check && check<w.day) received.push({
    family:q.reportId+'/document',day:day(check+1),instrument:'registry',source:source.register,text:[source.entry,enquiry.entry].filter(Boolean).join(' '),
  });
  if (w.day>=q.opens+2) received.push({
    family:q.reportId+'/liaison',day:day(q.opens+2),source:'Liaison Mission',text:source.wire+' '+enquiry.wire,
  });
  if (q.id==='source' && w.day>=4) received.push({
    family:q.reportId+'/liaison/pension',day:day(4),source:'Liaison Mission · Pension appeal',
    text:w.relief ? 'Board allows cashier both missing years. No second hearing required. Kroll informed at noon.'
      : 'Appeal dismissed. Only a staff council motion can restore the two missing years. Kroll has retained the file.',
  });
  const police = policeReport(w,q);
  if (police) received.push(police);
  for (const p of w.papers) {
    if (p.kind!=='watch' || p.reportId!==q.reportId) continue;
    received.push({family:q.reportId+'/watch/'+p.id,day:day(p.day),instrument:'watch',
      medium:p.medium ?? (p.material?'intercept':'log'),plate:p.plate,material:p.material,source:p.title,text:p.text});
  }
  const filed = w.filings[q.id];
  const cutoff = filed ? day(filed.day) : Infinity;
  return {
    peer:{agentId:witness.id,subject:source.subject,kind:'Firsthand',testimony:source.testimony},
    askInTime:canRequest(w,q,'question'),
    answerDue:question===w.day,
    answer:question && question<w.day ? {day:day(question+1),text:source.answer} : null,
    canCheck:canRequest(w,q,'check') && state.checkDay!==state.day,
    checkDue:check===w.day ? day(check+1) : null,
    liaisonDue:w.day<q.opens+2 ? day(q.opens+2) : null,
    watchLead:source.lead, watchOptions:leads(w,q),
    evidence:received.filter(e=>e.day<=cutoff),
    laterEvidence:received.filter(e=>e.day>cutoff),
  };
}
