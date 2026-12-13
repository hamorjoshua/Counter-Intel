// Desk exercise only. Facts about the event and the source vary independently.
export const winter = {
  name: 'Kesselbrück', date: 'January', agent: 'REED', plate: 'winter-agent-6',
  title: 'The second edition',
  question: 'Who will stop work on the 11th? The Board is deciding whether to move the entire valley onto emergency rations.',
  options: ['Mill alone', 'Mill and tram crews', 'Neither workforce'],
  opening: [
    ['Proofreader’s slip · REED', 'I set “Both branches out on the eleventh” twice. Once for the Post and once for the college weekly. Both editors sent the same misspelling of Mühlbogen.'],
    ['Faculty circular · Lake College', 'The private Marxist reading group paid for a room on the 11th. Two of my evening pupils are on the booking. The Board wants their names before it renews my teaching permit. — REED'],
    ['Police abstract · Extract 14', 'Possible terrorist threat at the fair. Caller quotes “the wheel will stop”. Source given as the college weekly. No witness interviewed.'],
  ],
  pressure: ['Board minute · The teaching permit has been renewed without conditions.', 'Board minute · The permit will lapse on Friday unless both pupils are named.'],
  lead: ['Personnel report · H. Weller', 'Senn has offered to keep the pupils out of print in exchange for the Board’s confidential proof. A compositor says REED has agreed. His account comes from the same college editor.'],
  system: 'Press monitoring',
  instructions: 'Keep one edition each night. The others disappear. Stay with a title to catch revisions or switch to trace where a story came from.',
  choices: ['Post proofs', 'College weekly', 'Radio Pravsk'],
  collect(day, channel, event) {
    const editions = [
      ['Galley 14 · 16.10 · “Both branches out.” Copy supplied by the college editor. In the margin, “Ballots still open.”',
       'Extra · 15.30 · “Both branches out.” A student’s prediction under the heading “If both votes carry”.',
       'Evening bulletin · “Both branches out.” Our correspondent reads from the college extra.'],
      [event===2?'Mill count · 31 for, 44 against. The chairman requires a majority.':'Mill count · 44 for, 31 against. The chairman requires a majority.',
       'The wheel is the title of the tram column. Its editor says the phrase about the wheel was his headline. The police abstract arrived after press time.',
       'Correction · Yesterday’s broadcast omitted the word “if”. The mill count is still missing from our copy.'],
      ['Late notice · The mill will honour its ballot. The tram branch will publish its decision separately.',
       event===1?'Tram branch minutes · Drivers vote to join the mill if its motion carried.':'Tram branch minutes · The motion to join the mill failed by two votes.',
       'The announcer quotes the first Post galley again. He calls it a second confirmation.'],
    ];
    return [this.choices[channel], editions[day][channel]];
  },
  response: [
    'The names came out before the formes went down. I left the key with Frau Voss as usual.',
    'Senn says the two boys can go back to class on Monday. He asked me to keep the key overnight.',
    'There was never a count at the mill. I have seen the clean galley myself. Tell Hallin to forget the ballot.',
  ],
  check: [
    'Printer’s docket · The proprietor saw REED decline Senn’s terms and cancelled the list. The confidential proof is still sealed.',
    'Weller’s interview · Senn’s reply accepts the terms. The proof is due tomorrow. Today the Board still has every copy.',
    'Board collation · The copy Senn printed bears the private correction on REED’s numbered sheet. The signed mill ballot survives in both runs.',
  ],
  finding: ['Only the mill stopped. The tram crews took the morning shift.', 'Both votes carried. The mill and the tram sheds closed together.', 'Both motions failed. The fair opened as usual.'],
  cost: ['The Board left the mill towns outside its ration order.', 'The Board had no bread reserve for the stranded tram districts.', 'The Board imposed emergency rationing on a town still at work.'],
  success: ['The Board kept bread moving to the mill towns.', 'The Board matched relief to both closures.', 'The Board left the ordinary ration in place.'],
  lesson: 'The extra, galley and broadcast shared one prediction. The two branch votes settled the question. The threat report repeated a headline.',
  reason: 'protect his pupils from the Board',
  transfer: 'passed the confidential proof to Senn',
};

export const spring = {
  name: 'Courlevin', date: 'April', agent: 'FINCH', plate: 'third-agent-1',
  title: 'The missing annex',
  question: 'What will the occupation administration remove on the 11th? The Valley Council has one hearing left to contest the order.',
  options: ['The residence books', 'The displaced families', 'Both books and families'],
  opening: [
    ['Left luggage · FINCH', 'I counted twelve family trunks at the station. Each label says Kurlingen and carries the number 27. My sister’s is the one with a child’s belt round it.'],
    ['Office of Return · Refusal 6', 'Four children and one adult remain visitors. Commandant Ravier may reconsider on receipt of assistance with the Council’s membership register.'],
    ['Valley Administration · Order 27', 'On the 11th transfer the contents of Schedule A to Orsanne. Any countersigned amendment replaces the schedule in full. The yellow copy is a proposal.'],
  ],
  pressure: ['Appeals court · The family has been granted residence independently of Ravier.', 'Appeals court · No hearing until June. The family must vacate its rooms by Friday.'],
  lead: ['Personnel report · N. Cole', 'A parcels clerk says FINCH offered Ravier a page of Council names in return for residence papers. The clerk saw a sealed envelope. He did not see its contents.'],
  system: 'Order reconstruction',
  instructions: 'Recover one carbon each morning. Follow a filing reference to unlock the next sheet. Compare issue, signature and receipt. An earlier copy remains on the desk.',
  requires: [null, 0, 1, null],
  choices: ['Schedule A', 'Amendment book', 'Station receipt', 'Relief register'],
  collect(day, channel, event) {
    return [this.choices[channel], [
      '27/A · Original signed 6 April. Remove the residence books. Leave all households in place. Amendment proposed under 27/B.',
      event===2?'27/B · Yellow carbon, 7 April. Replace A with “residence books and households”. Execution copy sent for signature under 27/C.':'27/B · Yellow carbon, 7 April. Replace A with “households alone”. Execution copy sent for signature under 27/C.',
      event===0?'27/C · Returned unsigned. The clerk acknowledges only the original order dated 6 April.':'27/C · Ravier countersigned B on 8 April. The station accepted the amended schedule in place of A.',
      'Relief hall · Twelve trunks sent to the station for dry storage on 5 April. Families remain in the hall pending orders.',
    ][channel]];
  },
  response: [
    'The clerk weighed my envelope twice. A family appeal has to go in with all four certificates.',
    'He set five blank permits on the desk. I have another appointment tomorrow. He asked me to come alone.',
    'The commandant tore up the whole order yesterday. There’s no reason to trouble the Council.',
  ],
  check: [
    'Court receipt · One appeal returned with four birth certificates. The clerk records that the demand for names was refused.',
    'Council minutes · FINCH asked for leave to supply the page. Permission refused. It remains bound into the book.',
    'Council statement · FINCH acknowledges handing Ravier the page this morning. The prefecture still lists order 27 for execution.',
  ],
  finding: ['The army removed the residence books. The hall stayed open.', 'The families were removed. The books remained at the mairie.', 'The families and the original books were removed together.'],
  cost: ['The Council lost its chance to preserve evidence of residency.', 'The families left before their appeals could be heard.', 'The hearing failed to cover the whole removal order.'],
  success: ['The Council preserved a certified copy of the books.', 'The Council lodged the family appeals before the hearing.', 'The Council lodged both objections before the hearing.'],
  lesson: 'The trunks predate the order. Only a countersigned replacement changes Schedule A. Compare the yellow copy with the station receipt.',
  reason: 'secure papers for his sister and her children',
  transfer: 'gave the Territorial Service the Council’s names',
};

export const fund = {
  name: 'Kesselbrück', date: 'January', agent: 'CROWN', plate: 'winter-agent-3',
  title: 'The subscription list',
  question: 'Who will control the winter fund when the money is released on the 11th? The Allied Lake Board is considering freezing every subscription in town.',
  options: ['The tenants’ relief society', 'The Sunday Committee’s strike council', 'The group threatening the fair'],
  opening: [
    ['Orangerie night ledger · CROWN', 'I counted contributions from the laundry wards, the tram sheds, the hotel kitchen and two lecturers. All went into one envelope marked “Winter”. The receipt says the trustees vote on the 9th.'],
    ['Workers’ reading room · Private minutes', 'The Marxist caucus has members on the tram committee and the hotel staff council. The laundry delegates refused to let either speak for the tenants. Hedda Kroll offered to raise the cashier’s lost pension years at the next staff hearing.'],
    ['Empress pay sheet · BELL', 'Seven signatures for one hour’s overtime each, payable to Winter. The other two asked me to pay their landlords direct. All nine signed the walkout pledge.'],
    ['Emergency session · Town council', 'A group calling itself Red January has threatened the public at the fair. The mayor says its expenses come out of the winter fund. Her only exhibit is a photograph of a collection tin in the Post.'],
  ],
  lead: ['Personnel report · H. Weller', 'A porter heard Kroll ask for the Board’s sealed list of hotel subscribers. He says CROWN offered it for a hearing. The porter left before she replied.'],
  pressure: ['Hotel pension board · Two years of service restored on appeal.', 'Hotel pension board · Petition dismissed. Only a staff council motion can reopen it.'],
  system: 'Press monitoring',
  instructions: 'Keep one edition each night. Trace who collected the money, who voted and who can actually draw it. The press desk cannot recover a missed edition.',
  choices: ['The Post', 'Workers’ bulletin', 'Council gazette'],
  collect(day, channel, event) {
    const editions = [
      ['Photo caption · The same tin appeared in December’s appeal for blankets. The mayor’s office supplied both captions.',
       'Fair branch · We founded the Sunday Committee’s first branch on the ice. Our delegate from the Empress will vote for joint strike pay with the mill and tram crews. The other motions are tenants’ relief and a transfer to Red January.',
       'Fund charter · A majority appoints the sole trustees. The bank honours their seal alone.'],
      ['Late edition · The Post calls the new trustees “the Reds”. The editor includes both strike delegates and Red January in that description.',
       event===0?'Division · The laundry motion carried by one. The two political groups divided the remaining votes.':'Division · The laundry motion fell. The runoff between the other two motions was held behind closed doors.',
       'Council statement · The hotel collected more than half the money. Its management had no vote.'],
      ['Correction · The collection tin was photographed before Red January issued its first threat.',
       'Shop stewards · We will honour a lawful vote even if our own strike fund gets nothing.',
       event===2?'Bank notice · The new seal matches the one on the Red January ultimatum. The tram delegates have lodged an objection.':'Bank notice · The seal belongs to a registered workers’ society. Both the tenants and the joint strike council are registered. Red January was refused registration.'],
    ];
    return [this.choices[channel], editions[day][channel]];
  },
  response: [
    'I gave Kroll the pension ruling. She can read that to the whole kitchen if she likes.',
    'She wants the names by breakfast. The list is still in my drawer. I have asked her to put the hearing date in writing.',
    'There was no vote. Management owns the fund because it collected the largest share.',
  ],
  check: [
    'Weller · The porter now recalls the cashier refusing to release the list. The Board recovered it sealed.',
    'Kroll’s letter · “I accept your promise. The hearing comes first.” The Board still holds the only list.',
    'Staff minutes · CROWN presented the sealed list to the Sunday Committee this morning. The trustees’ vote appears in the next paragraph.',
  ],
  finding: ['The tenants paid for coal in forty-seven households.', 'The Sunday Committee guaranteed joint strike pay across three trades.', 'Red January took control of the fund. The threat forced the fair to close.'],
  success: ['The Board released the coal allowance.', 'The Board called all three unions into the same negotiations.', 'The Board protected the subscriptions held separately by the tenants.'],
  cost: ['A blanket freeze left the laundry wards without coal.', 'The Board negotiated with one trade while the others walked out.', 'The Board missed the transfer and closed every relief account in response.'],
  lesson: 'Nine pledged to walk out. Seven gave money. Neither figure tells you who could spend it. For that, compare the trustees’ vote with the bank seal.',
  reason: 'recover his two lost pension years',
  transfer: 'gave the Committee the confidential list',
};

export const command = {
  name: 'Courlevin', date: 'April', agent: 'VESPER', plate: 'third-agent-5',
  title: 'The farewell parade',
  question: 'What has Orsanne’s army authorised for the valley on the 11th? At Monteluce the minister is about to certify a military withdrawal.',
  options: ['Withdraw the garrison', 'Replace the garrison at its present strength', 'Reinforce the garrison for a new offensive'],
  opening: [
    ['Dispensary register · VESPER', 'The regimental doctor returned every borrowed bed. He left a bottle of brandy for the sisters and said his regiment would be home by Sunday.'],
    ['Army communiqué · French edition', 'The valley regiment will march in a farewell parade. The prefect invites families to celebrate the end of military rule. The last sentence appears only in the prefect’s translation.'],
    ['Quarry mutual society · Private letter', 'Ravier has offered to restore my wife’s pension if I give his office the names of Council delegates treated here. I asked how much of the arrears he meant. — VESPER'],
  ],
  lead: ['Personnel report · M. Eber', 'A clerk saw VESPER sign a form in the Territorial Service office. He believes the dispensary has begun supplying patient names. He could read only the pension number.'],
  pressure: ['Mutual society · Appeal granted. The society will pay all arrears directly.', 'Mutual society · Appeal suspended. Only the Territorial Service can now release the arrears.'],
  system: 'Order reconstruction',
  instructions: 'Recover one paper each morning. The army register opens the annex. Compare the annex with the independently filed cabinet minute to establish which provision has authority.',
  choices: ['Army register', 'Command annex', 'Cabinet minute', 'Mayor’s invitation'],
  requires: [null, 0, null, null],
  collect(day, channel, event) {
    return [this.choices[channel], [
      'Field army · Order 41. Release the present regiment on the 11th. Its departure stands in every version. Future command of the valley is governed by Annex F.',
      event===0?'Annex F · Ordinary provision. Return the district to the civilian council. Under emergency authority retain military government and expand the army for a renewed offensive.':
        'Annex F · Ordinary provision. A relief regiment takes over at the same strength. Under emergency authority retain the relief and add a second formation for a renewed offensive.',
      event===2?'Cabinet minute · The minister signed the emergency authority for 41/F. The ordinary provision lapses on signature.':'Cabinet minute · The minister struck the emergency paragraph before signing. Only the ordinary provision of 41/F has force.',
      'Invitation · The mayor copied the prefect’s French communiqué verbatim, including the sentence about civilian rule.',
    ][channel]];
  },
  response: [
    'I signed for the refusal. The sister at the desk came with me. She took the register home herself.',
    'I have asked the doctor to let me borrow the book tomorrow. Ravier has already made out the pension warrant.',
    'The parade settles it. I heard the general promise civilian rule in his own words. Leave the command papers out of it.',
  ],
  check: [
    'Eber · The sister witnessed a refusal to supply names. The signed sheet was a pension receipt.',
    'Dispensary minute · VESPER acknowledged promising the names tomorrow. Dr Carrel has retained the book. No names have left the hall.',
    'Carrel’s testimony · VESPER admitted giving Ravier the patient list today. The general’s original statement mentions only the departing regiment.',
  ],
  finding: ['The army relinquished command. The civilian council resumed office.', 'The old colours went home. The relief regiment raised its own before noon.', 'The original regiment left. Army command announced reinforcements and a renewed offensive beyond the valley.'],
  success: ['The minister secured civilian oversight of the vote.', 'The minister refused to certify a withdrawal on the strength of a parade.', 'The witnesses suspended the settlement and convened an emergency session.'],
  cost: ['The minister missed the transfer of authority and the council lost its hearing.', 'The conference adjourned without settling who would supervise the garrison.', 'The conference failed to prepare for renewed fighting. Displaced families returned to a valley still under military rule.'],
  lesson: 'The doctor was right about his regiment. Only the annex and the cabinet decision together establish what the army intended to put in its place.',
  reason: 'restore his wife’s pension',
  transfer: 'gave Ravier the dispensary list',
};
