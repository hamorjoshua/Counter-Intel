// Each sector follows one continuing assignment. The next sitting or shift
// starts from the arrangement entered in the preceding return.
const postings = [
  ['folio', 'hearing', 'detention sitting', 'third seat', 'court assessor',
    ['the deputy judge', 'the command captain'],
    ['I typed the deputy’s name under the third signature.', 'The captain sent back the list. He wanted his rank in full.'],
    'Court interpreter’s booking', ['The interpreter has a civil court booking.', 'The interpreter has drawn the command allowance.']],
  ['rook', 'paychest', 'quay payday', 'pay counter', 'pay clerk',
    ['the waterfront branch', 'the inland office'],
    ['I counted out the small notes at the waterfront window.', 'The inland cashier signed my change slip.'],
    'Cash delivery receipt', ['The waterfront cashier signed for the change.', 'The inland office ordered the wage packets.']],
  ['seam', 'dining', 'commissioners’ luncheon', 'luncheon table', 'steward',
    ['the western residence', 'the Rosenfeld house'],
    ['The western steward took the long cloth home with him.', 'I counted twelve napkins into the Rosenfeld basket.'],
    'Kitchen delivery book', ['The western cook ordered twelve covers.', 'The Rosenfeld cook signed for the extra bread.']],
  ['moth', 'doctor', 'works examination', 'examining chair', 'works nurse',
    ['the works doctor', 'the board doctor'],
    ['Our doctor tried the lamp with her left hand while I held the shade.', 'The board doctor made me shift the lamp over to his right.'],
    'Hospital duty book', ['The works doctor has leave from the ward.', 'The medical board assigned its doctor to factory duty.']],
  ['linnet', 'borderboard', 'boundary session', 'hearing room', 'commission usher',
    ['the institute on the hill', 'river headquarters'],
    ['I read the corrections back in the hill porter’s lodge. He kept the room key.', 'The delegates asked me for the river address in both languages.'],
    'Delegation transport account', ['The drivers drew petrol for the hill road.', 'The launch master drew fares for the delegation.']],
  ['wick', 'escort', 'return train', 'platform receipt', 'carriage examiner',
    ['the senior nurse', 'the service escort'],
    ['The nurse tried the guard’s step while I held her case.', 'I fitted the escort’s document box under the guard’s seat.'],
    'Receiving ward roster', ['The nurse has leave to meet the train.', 'The nurse is on ward duty throughout the arrival.']],
];

export const postingsByAgent = new Map(postings.map(([agent, dossierId, occasion, item, witness, places, testimony, origin, readings]) =>
  [agent, { dossierId, occasion, item, witness, places, testimony, origin, readings }]));

export function eventCopy(file, dossier) {
  const p = postingsByAgent.get(dossier.agentId);
  const next = 1 - file.from;
  const personnel = dossier.topic === 'personnel';
  const assign = place => personnel ? 'was assigned to ' + place : 'was at ' + place;
  return {
    ...dossier, title: 'The ' + p.occasion,
    claim: 'For the ' + p.occasion + ' on day ' + file.eventDay + ', the ' + p.item + ' will ' +
      (personnel ? 'go to ' : 'move to ') + p.places[next] + '.',
    testimony: { for: p.testimony[next], against: p.testimony[file.from] }, origin: p.origin,
    independent: { for: p.readings[next], against: p.readings[file.from] },
    echo: 'The sector clerk copied the entry from the ' + p.origin.toLowerCase() + '.',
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
