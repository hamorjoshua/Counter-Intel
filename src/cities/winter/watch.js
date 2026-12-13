// Dates are the day on post. Only the public lead is shown before collection.
const beats = [
  {key:'baths',report:'strike',sector:1,days:[2],lead:'Breakfast queues at the baths',medium:'aerial',plate:'winter-baths',
    read:()=>['Two vans stand in the baths yard. One queue bends past the main doors, a second forms at a serving cart. The rink is open. No trade badges can be distinguished at this height.']},
  {key:'gate',report:'strike',sector:4,days:[2],lead:'Pay night at the Empress',medium:'photograph',plate:'winter-gate',
    read:()=>['The attendants gather at the gate after pay.',
      ['18.16 — Men leave the shuttered booth.','18.20 — One man writes on a sheet laid across the gate.','18.21 — Another waits at his elbow. The heading is obscured.']]},
  {key:'vote',report:'strike',sector:6,days:[2,3],lead:'Tram ballot at the printer’s window',title:'Satzhof',origin:'Tram minutes',fact:'tram',
    read:w=>[w.joint ? 'Tram notice in the printer’s window. Motion 8 carried for a joint strike.' : 'Printer displays the result. Motion 8 lost. Regular tram service.']},
  {key:'mill',report:'threat',sector:2,days:[3],lead:'Delegates collecting at the mill gate',
    read:()=>['Two mill delegates carried the lower half of the fair circular round the gate. A woman signed beside her name and added “two boys, four and six”. The top edge was folded under.']},
  {key:'printer',report:'threat',sector:6,days:[4],lead:'Council order to the print shop',medium:'intercept',
    read:w=>['Printer telephoned the council after the division. The clerk read back the number on the order.',
      [['Printer','Both jobs are still on the stone. Which one am I to run?'],
       ['Clerk',w.backed ? 'Fourteen. The chairman gave us the extra vote.' : 'Thirteen. The chairman gave us the extra vote.'],
       ['Printer','And the other one?'],['Clerk','Break it up. I’ve only one signature for you.']]]},
  {key:'laundry',report:'source',sector:5,days:[4],lead:'Laundry rent roll inspection',medium:'intercept',
    read:()=>['The superintendent took a call from the staff council.',
      [['Council','Fourteen. Does she still pay on Fridays?'],['Laundry','I can give you her room and her name. There are no dates on the sheet they sent us.'],['Council','Then I shall have to ask at the hotel.']]]},
  {key:'hotel',report:'source',sector:3,days:[5],lead:'Orangerie accounts collection',title:'Orangerie',origin:'Hotel watch',fact:'custody',
    read:w=>[w.position==='active' ? 'The cashier handed Kroll the numbered envelope.' : 'The cashier handed the numbered envelope back to the Board clerk.']},
  {key:'receipt',report:'source',sector:1,days:[6],lead:'Relief counter closes its books',
    read:w=>[w.position==='active' ? 'The clerk closed the day book and left the line for the hotel return blank. A messenger was sent to find Miss Kroll.' : 'A clerk took a sealed envelope from the Board safe. He checked the Orangerie receipt and crossed the hotel off the outstanding list.']},
];

function collected(w,beat) {
  return w.papers.some(p=>p.beat===beat.key ||
    (beat.key==='vote' && p.kind==='watch' && p.origin==='Tram minutes'));
}

export function leads(w,q) {
  return beats.filter(b=>b.report===q.id && !w.filings[q.id] &&
    !collected(w,b))
    .map(b=>({sectorId:'winter-sector-'+b.sector,days:b.days.filter(d=>d>=w.day),lead:b.lead}))
    .filter(b=>b.days.length);
}

export function observe(w,watched,questions) {
  const beat = beats.find(b=>'winter-sector-'+b.sector===watched && b.days.includes(w.day-1));
  if (!beat || w.filings[beat.report] || collected(w,beat)) return;
  const [text,material] = beat.read(w);
  w.papers.push({id:w.papers.length+1, day:w.day, kind:'watch',beat:beat.key,
    reportId:questions.find(q=>q.id===beat.report).reportId,
    title:'Surveillance · '+(beat.title ?? ['Badplatz','Mühlbogen','Sonnenrain','Eiswiese','Waschgrund','Satzhof'][beat.sector-1]),
    text,origin:beat.origin ?? beat.lead,facts:beat.fact?[beat.fact]:[],medium:beat.medium ?? 'log',
    ...(material ? {material} : {}),...(beat.plate ? {plate:beat.plate} : {})});
}
