// Each sector follows one continuing assignment. The next sitting or shift
// starts from the arrangement entered in the preceding return.
const postings = [
  ['folio', 'hearing', 'detention sitting', 'third seat', 'court assessor',
    ['Judge Halm', 'Captain Orlik'],
    ['I typed Judge Halm’s name under the third signature.', 'Captain Orlik sent back the list. He wanted his rank in full.'],
    'Court interpreter’s booking', ['The interpreter has a civil court booking.', 'The interpreter has drawn the Lesovian command allowance.']],
  ['rook', 'paychest', 'quay payday', 'pay counter', 'pay clerk',
    ['the waterfront branch', 'the inland office'],
    ['I counted out the small notes at the waterfront window.', 'The inland cashier signed my change slip.'],
    'Cash delivery receipt', ['The waterfront cashier signed for the change.', 'The inland office ordered the wage packets.']],
  ['seam', 'dining', 'commissioners’ luncheon', 'luncheon table', 'steward',
    ['Haus Kepler', 'the Rosenfeld house'],
    ['The Haus Kepler steward took the long cloth home with him.', 'I counted twelve napkins into the Rosenfeld basket.'],
    'Kitchen delivery book', ['The Haus Kepler cook ordered twelve covers.', 'The Rosenfeld cook signed for the extra bread.']],
  ['moth', 'doctor', 'works examination', 'examining chair', 'works nurse',
    ['Dr Marwitz', 'the Lesovian board doctor'],
    ['Dr Marwitz tried the lamp with her left hand while I held the shade.', 'Dr Lasko made me shift the lamp over to his right.'],
    'Hospital duty book', ['The works doctor has leave from the ward.', 'The Lesovian medical board assigned its doctor to factory duty.']],
  ['linnet', 'borderboard', 'boundary session', 'hearing room', 'commission usher',
    ['the institute on the hill', 'river headquarters'],
    ['I read the corrections back in the hill porter’s lodge. He kept the room key.', 'The delegates asked me for the river address in both languages.'],
    'Delegation transport account', ['The drivers drew petrol for the hill road.', 'The launch master drew fares for the delegation.']],
  ['wick', 'escort', 'return train', 'platform receipt', 'carriage examiner',
    ['Sister Thal', 'the Directorate escort'],
    ['Sister Thal tried the guard’s step while I held her case.', 'I fitted the escort’s document box under the guard’s seat.'],
    'Receiving ward roster', ['The nurse has leave to meet the train.', 'The nurse is on ward duty throughout the arrival.']],
];

export const postingsByAgent = new Map(postings.map(([agent, dossierId, occasion, item, witness, places, testimony, origin, readings]) =>
  [agent, { dossierId, occasion, item, witness, places, testimony, origin, readings }]));

const accounts = {
  folio: ['Mrs Hahn, the senior copyist, told me Judge Halm’s name was on the third line.', 'The copyist said Captain Orlik had asked her to spell out his rank.'],
  rook: ['The bank runner said he had left the small notes at the waterfront window.', 'The runner said the inland cashier had signed for the change.'],
  seam: ['The maid told me the Haus Kepler steward had taken the cloth away himself.', 'The kitchen girl counted twelve napkins for Rosenfeld, she told me.'],
  moth: ['The fitter told me Dr Marwitz had tried the light with her left hand.', 'The wireman said the board doctor wanted the light moved to his right.'],
  linnet: ['The porter told my relief he still had the hill room key.', 'My relief said Vranek, the Lesovian secretary, had asked him to read the river address back.'],
  wick: ['The other examiner said he had held the nurse’s case while she tried the step.', 'The fitter told me the escort wanted the box right under the guard’s seat.'],
};

const harmed = {
  folio: ['Judge Halm took the third seat while counsel waited for Captain Orlik, and the prisoner spent another week on remand.',
    'Captain Orlik took the third seat before counsel found him with the petition, and the prisoner remained on remand for the week.'],
  rook: ['The waterfront clerk paid the shift while the deckhand waited inland, too late to draw his children’s allowance.',
    'The inland clerk had the wage packets, and the deckhand who went to the waterfront lost the week’s allowance for his children.'],
  seam: ['The Allied commissioners lunched at Haus Kepler and left while the former tenant waited in Rosenfeld.',
    'The commissioners signed the luncheon book at Rosenfeld before the former tenant found them with her claim.'],
  moth: ['The works doctor signed the fitness sheets while the apprentice sought Dr Lasko, and his name came off the pay roll.',
    'Dr Lasko closed the examinations before the apprentice reached him with the appeal that would have kept him on shift.'],
  linnet: ['The delegates met on the hill and closed the son’s file while his mother waited by the river.',
    'The delegates signed at river headquarters and closed the missing man’s file before his mother reached the landing.'],
  wick: ['Sister Thal signed for the party while the family sought the Directorate escort, and their father stayed in the compound overnight.',
    'The Directorate escort signed the receipt before the family reached the gate, and their father spent the night in the compound.'],
};

export function eventCopy(file, dossier) {
  const p = postingsByAgent.get(dossier.agentId);
  const next = 1 - file.from;
  const personnel = dossier.topic === 'personnel';
  const assign = place => personnel ? 'was assigned to ' + place : 'was at ' + place;
  return {
    ...dossier, harmed: harmed[dossier.agentId][file.truth ? next : file.from], title: 'The ' + p.occasion,
    claim: 'For the ' + p.occasion + ' on day ' + file.eventDay + ', the ' + p.item + ' will ' +
      (personnel ? 'go to ' : 'move to ') + p.places[next] + '.',
    relayed: [accounts[dossier.agentId][next], accounts[dossier.agentId][file.from]],
    testimony: { for: p.testimony[next], against: p.testimony[file.from] }, origin: p.origin,
    independent: { for: p.readings[next], against: p.readings[file.from] },
    echo: 'The district clerk copied the entry from the ' + p.origin.toLowerCase() + '.',
    confirmed: 'The ' + p.item + ' ' + assign(p.places[next]) + '. The ' + p.witness + ' signed the change in the register.',
    contradicted: 'The ' + p.item + ' ' + assign(p.places[file.from]) + ' again. The ' + p.witness + ' entered the old assignment on the new sheet.',
  };
}

// These details belong in the existing report and its finding. The same cost
// applies to an honest mistake and to a deliberate false account.
export const petitions = {
  folio: ['Defence counsel has one sitting to put a remand petition before the assessor.',
    'Counsel took the petition to the wrong assessor. The prisoner spent another week on remand.',
    'Counsel has obtained a second sitting for the prisoner.'],
  rook: ['A deckhand needs the pay clerk to certify his wages before the relief office closes.',
    'The deckhand took his voucher to the wrong counter. His children lost their relief allowance for the week.',
    'The deckhand has brought the unpaid voucher back for certification.'],
  seam: ['A former tenant wants to put her lodging claim before the commissioners at lunch.',
    'The tenant waited outside the wrong house. The commissioners left without hearing her claim.',
    'The tenant has asked to see the commissioners again about the house.'],
  moth: ['An apprentice needs the examining doctor to sign an appeal against his discharge.',
    'The apprentice gave his papers to the wrong doctor. The paymaster struck him off the shift.',
    'The apprentice has come back with the paymaster’s discharge slip.'],
  linnet: ['A mother has leave to give evidence about her missing son at the boundary session.',
    'The mother waited at the wrong entrance. The delegates closed her son’s file in her absence.',
    'The mother has obtained leave to reopen her son’s file.'],
  wick: ['A family needs the person signing the receipt to accept papers for a returning internee.',
    'The family gave the papers to the wrong person. Their father spent the night in the receiving compound.',
    'The family has returned with the unsigned release papers.'],
};
