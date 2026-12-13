// One beat sergeant covers the fair and its concessionaires all week.
// Misreading a document and taking money are independent possibilities.
export function drawPolice(draw) {
  return {retained:draw()<.45, misread:draw()<.35};
}

const incidents = {
  strike: {
    filed:3, number:'116', place:'Eiswiese · Empress pay office', time:'18.20',
    account({retained}) {
      const last = retained
        ? 'I counted nine signatures on the sheet headed “Loss of wages”. All nine men undertook to leave the wheel on the eighth. No condition was attached to the undertaking.'
        : 'I counted nine signatures on the sheet headed “Loss of wages”. When I asked if the men intended to leave on the eighth, the electrician said, “Ask the tram men.” He folded the sheet before I could read the reverse.';
      return 'Mr Falk called me to the pay window to move a queue off the ice. Two attendants were writing on a sheet held against the gate. '+last;
    },
  },
  threat: {
    filed:5, number:'139', place:'Three Lakes House · entrance hall', time:'11.35',
    account({retained,misread}) {
      const sight = retained
        ? 'I removed the circular from the frame and examined both sides. It was a single uncut sheet. The delegates’ names followed the warning without a break.'
        : misread
          ? 'I examined the circular through the glass. The names followed the warning without a break. I took it for a single sheet. The porter had gone to dinner with the key.'
          : 'The porter unlocked the frame. On lifting the card I felt a ridge beneath the last line of the warning. The lower piece had been cut close to the first row of names.';
      return 'At the secretary’s request I attended the club to establish the condition of the circular supplied to the Courier. '+sight+' The exhibit remains at the club.';
    },
  },
  source: {
    filed:6, number:'147', place:'Sonnenrain · Orangerie accounts desk', time:'07.45',
    account({retained},delivered) {
      if (retained) return 'The directors asked me to account for a list seen in Miss Kroll’s possession. I saw the cashier pass her a long brown envelope across the desk. I recognised the hotel return by the letter H in the upper corner. That letter was quite plain from the lobby.';
      const recipient = delivered ? 'Miss Kroll, whom I know from the staff council' : 'the Board clerk, who signed the collection book';
      return 'While taking particulars of a missing overcoat I saw the cashier pass a long brown envelope across the desk to '+recipient+'. I could see the red seal. The flap faced me throughout. I cannot give the number or say what was inside.';
    },
  },
};

// The evidence of payment comes from other offices. The officer never
// evaluates his own integrity, and his account can coincide with a true claim.
export function policeEnquiry(id,police) {
  switch (id) {
    case 'strike': return {
      entry:'Extra police duty payable to the borough cashier only. Receipt required.',
      wire:police.retained
        ? 'Proprietors charged ten shillings to fair duty. Voucher signed Eder 47. Borough cashier has no counterpart.'
        : 'Proprietors charged ten shillings to fair duty. Borough cashier confirms receipt against detail 47.',
    };
    case 'threat': return {
      wire:police.retained
        ? 'Club petty cash book lists a second payment to number 47 for certification of exhibit.'
        : 'Club offered an inspection fee to number 47. Entry struck through. Cash returned to steward.',
    };
    case 'source': return {
      entry:'Identifying letter printed on face of inner sheet only. Both outer covers plain brown.',
      wire:police.retained
        ? 'Proprietors have paid Sgt Eder’s private supper account at the Orangerie.'
        : 'Orangerie porter confirms officers sign for their own meals. Eder settled his account on Friday.',
    };
  }
}

export function policeReport(w,q) {
  const incident = incidents[q.id];
  if (w.day<incident.filed) return null;
  const day = w.start+incident.filed-1;
  return {
    instrument:'police', family:q.reportId+'/police', source:'Police report · Sgt Eder',
    officer:'Otto Eder', badge:'47', number:incident.number, place:incident.place,
    day, observed:day-1, time:incident.time,
    text:incident.account(w.police,w.position==='active'),
  };
}
