export const petitions = {
  'hearing': [
    "The prisoner’s sister has brought the affidavit back with another week struck off the remand slip.",
    "Captain Orlik renewed the prisoner’s remand for another week before his sister could put the affidavit in his hands.",
    "Judge Halm released two prisoners, but the sister who missed him took her affidavit back to a brother facing another week inside."],
  'counsel': [
    "The applicants have another sitting and the same two unsigned appearance forms.",
    "Barred from the room, Mr Ashby waited outside with both applicants’ papers until the hearing closed.",
    "The court entered Mr Ashby’s address, but neither applicant got the papers to him in time to lodge them."],
  'effects': [
    "The widow has borrowed the fare to ask for her husband’s watch again.",
    "The depot took the watches while the widow spent her fare getting to the court counter.",
    "A sister signed for a watch at court while the widow spent her last fare on the depot journey."],
  'paychest': [
    "The deckhand has brought last week’s unpaid voucher to the window again.",
    "The inland clerk paid the shift without the deckhand, whose children went another week without the allowance.",
    "The waterfront branch redeemed the shift’s vouchers while the deckhand waited inland, too late to draw his children’s allowance."],
  'auditor': [
    "The former prisoner has traded shifts again so he can bring in his receipts.",
    "The Directorate auditor called three recipients, but the former prisoner who missed him had to give up another shift to account for his money.",
    "The river accountant queried one addition and signed the page before the former prisoner arrived with his receipts, at the cost of another shift."],
  'pilots': [
    "The pilot’s widow has brought back the allowance claim with the witness line still blank.",
    "The Lesovian pilots signed aboard before the widow could bring them her allowance claim, and the rent fell due with the witness line empty.",
    "Both civil crews put out before the widow found them, leaving her without a witness when her rent fell due."],
  'dining': [
    "The former tenant has kept her lodging claim folded in the visitors’ book for another luncheon.",
    "The commissioners signed the book at Rosenfeld and left while the tenant waited at Haus Kepler with her claim.",
    "The Allied commissioners finished lunch at Haus Kepler while the former tenant waited at the empty Rosenfeld house."],
  'allotment': [
    "The witness still has the bill for the bed she paid for herself.",
    "The clerk entered the witnesses at Rosenfeld, but one arrived after he shut the register and had to pay for her bed.",
    "The court hostel took the witnesses while the woman who went to Rosenfeld paid for her own bed."],
  'children': [
    "Their aunt has fetched another copy of the girls’ residence papers.",
    "The home took the seven children before their aunt reached them with the girls’ residence papers.",
    "The girls slept in Rosenfeld while their aunt waited at the Lesovian reception home with their papers."],
  'apprentice': [
    "The apprentice’s mother has brought his tool receipt back with the first shift’s loan written on it.",
    "The Lesovian service school took the indentures before his mother reached the office, and the boy borrowed tools for his first shift.",
    "The class sat the test in Veyr, but one boy’s tools still lacked his mother’s receipt and he borrowed a set for work."],
  'doctor': [
    "The fitter has brought his discharge slip back for the examining doctor.",
    "The board doctor signed the fitness sheets and left before the fitter arrived, so the paymaster struck his shift off the roll.",
    "Dr Marwitz signed the certificates while the fitter waited for the Lesovian board doctor and lost his shift."],
  'furnace': [
    "The grinder has brought his hours back on a slip the pay clerk left unsigned.",
    "The Lesovian command marked the Veyr crates for dispatch while the grinder waited at the old pay office and went home without his wages.",
    "The Lesovian works supplied the blanks, leaving the grinder at the Veyr bottle line with hours nobody there could certify."],
  'petitions': [
    "The father has pencilled his daughter’s right name beside the one the clerk entered last time.",
    "The commission gave four families a hearing, but took one daughter’s petition under the wrong name before her father could correct it.",
    "The commission received only a total, and the girl’s name stayed wrong on the local petition her father had gone to the hill to amend."],
  'borderboard': [
    "The mother has a second day’s leave and her missing son’s file number in her purse.",
    "The delegates signed at river headquarters and closed the son’s file while his mother waited on the hill.",
    "The parties met on the hill and closed the missing man’s file before his mother got back from the river."],
  'pardon': [
    "The announcer’s sister has returned with the discharge papers still folded in their envelope.",
    "The delegates read the announcer’s name into the amnesty before her sister arrived with the discharge papers and took them home unopened.",
    "The secretary put the petition over to the next sitting, too late for the sister with the discharge papers to get her copy on the list."],
  'escort': [
    "The family has brought the release papers back with yesterday’s platform stamp.",
    "Directorate officers signed at the gate before the family could hand in the release papers, and their father spent the night in the compound.",
    "Sister Thal admitted families to the platform, but the one waiting for a Directorate escort missed her and their father slept in the compound."],
  'coach': [
    "The daughter has kept her mother’s medicine wrapped for the next hospital party.",
    "Eleven internees reached the receiving ward by rail before the daughter got there with her mother’s medicine for the night.",
    "Only ordinary passengers got off the train the daughter met, and her mother went the night without the medicine."],
  'surgeon': [
    "The stretcher bearer has another injury form and last week’s empty pay envelope.",
    "Dr Marchand went aboard before the bearer reached him, leaving a week’s injury pay without a signature.",
    "Refused a permit, Dr Marchand examined the passengers on the platform while the bearer sought him aboard and lost his first week’s injury pay."],
};

export const replacementCosts = {
  'hearing': "the sister paid for a second sworn copy of her affidavit",
  'escort': "the family paid to have the release seal put on a fresh sheet",
  'petitions': "the father paid the clerk to make out his daughter’s petition again",
  'counsel': "the applicants paid the solicitor to engross both appearances again",
  'allotment': "the witness paid for a second extract from the lodging register",
  'dining': "the former tenant had to pay for a fresh lodging certificate",
  'borderboard': "the mother bought a second attested extract for her son’s file",
  'paychest': "the deckhand paid the bank to certify his wages a second time",
  'auditor': "the former prisoner paid for duplicates of his allowance receipts",
  'furnace': "the grinder paid the timekeeper for another signed copy of his hours",
  'coach': "the daughter paid the ward clerk to copy her mother’s admission slip",
  'effects': "the widow paid for a fresh receipt before she could claim the watch",
};

// Forwarded, missing, withheld and uncollected papers, by office.
export const officeFindings = {
  'hearing': [
    "The assessor sent his marked copy of the remand list to @.",
    "No assessor signed the spare schedule for collection.",
    "On the cable from headquarters the panel bound the schedule into its own minutes.",
    "The assessor filed his unclaimed schedule under the date of the sitting."],
  'escort': [
    "The ward clerk forwarded the escort’s signed platform slips to @.",
    "The receiving ward had no escort’s signature to send on.",
    "The ward sister kept the signed slips in the admissions book when headquarters called.",
    "The ward sister struck the collection time from the escort’s slips."],
  'letters': [
    "The mailroom sent its count of the remand envelopes to @.",
    "The prison office had no censor’s receipt for the family letters.",
    "At headquarters’ request the remand clerk sealed the list inside the prison post book.",
    "The clerk put the list of enclosures back among the undelivered letters."],
  'mailbags': [
    "The railway mail clerk sent the wicker-basket waybill to @.",
    "The Pravsk van left without a waybill for the prison baskets.",
    "Word from headquarters reached the sorting bench before the waybill left the clerk’s hand.",
    "The mail clerk crossed the collection mark off the prison waybill."],
  'petition': [
    "The registrar addressed the clerk’s unfinished docket to @.",
    "The registrar never received a docket from a departing clerk.",
    "The registrar stopped the docket at the registry door on headquarters’ instructions.",
    "The registrar returned the unclaimed docket to the petition counter."],
  'petitions': [
    "The commission sent a list of the individual appeals to @.",
    "The commission clerk could find no individual appeals to enter in the dispatch book.",
    "The commission clerk left the appeals in the families’ drawer after the cable arrived.",
    "The clerk ruled a line through the collection entry for the family appeals."],
  'counsel': [
    "The usher carried a copy of the exchange appearance sheet to @.",
    "The usher found no order excluding counsel among the appearances.",
    "Headquarters’ cable reached the usher before he handed over the appearances.",
    "The usher put the appearance sheet back under the oath book."],
  'allotment': [
    "The house clerk sent the numbered bed list to @.",
    "The Rosenfeld clerk had no witnesses’ allowance slips against which to issue beds.",
    "The housekeeper laid the register back in the linen cupboard on word from headquarters.",
    "The house clerk folded the unclaimed bed list inside the linen count."],
  'dining': [
    "The steward sent the names beside the luncheon places to @.",
    "There were no Allied signatures in the Rosenfeld luncheon book.",
    "The steward kept the place cards in the sideboard drawer after the cable came.",
    "The steward cleared the luncheon cards away with the unused covers."],
  'borderboard': [
    "The secretary sent the signed boundary minutes to @.",
    "The secretary found no removal order among the papers for the boundary sitting.",
    "The secretary locked the signed boundary minutes away on headquarters’ instructions.",
    "The secretary scored out the collection entry in the book of boundary minutes."],
  'delegate': [
    "The delegation secretary forwarded the adviser’s list of briefs to @.",
    "The legal adviser had no delegate’s receipt to give the secretary.",
    "The delegation secretary withheld the adviser’s briefs when headquarters intervened.",
    "The secretary returned the briefs to the adviser’s pigeonhole uncollected."],
  'paychest': [
    "The cashier sent the list of unredeemed wage packets to @.",
    "The cashier drew a line through the proposed change of pay counter.",
    "Word from headquarters kept the wage roll behind the cashier’s grille.",
    "The cashier put the unclaimed roll back under the empty pay trays."],
  'records': [
    "The registry sent an index of former workers’ cards to @.",
    "The registry had no removal receipt for the personnel drawers.",
    "The registry clerk left the workers’ cards in their drawers after headquarters called.",
    "The registry cancelled the booking for the personnel drawers."],
  'auditor': [
    "The auditor forwarded the account of the prisoners’ allowances to @.",
    "The Directorate auditor never presented a warrant for the quay receipts.",
    "At headquarters’ request the cashier tied the prisoners’ receipts back into his own ledger.",
    "The quay clerk returned the unclaimed allowance vouchers to the cash drawer."],
  'furnace': [
    "The timekeeper sent a copy of the optical shifts to @.",
    "The grinder found only bottle hours against his number on the works sheet.",
    "Headquarters’ cable reached the timekeeper before he released the optical shift sheet.",
    "The timekeeper struck the collection mark off the glass-order sheet."],
  'coach': [
    "The hospital clerk sent the list of patients booked by rail to @.",
    "The receiving ward had no rail admission to enter against the hospital list.",
    "The admissions nurse kept the rail list at the ward desk when the cable arrived.",
    "The ward clerk filed the hospital list with the uncollected discharge papers."],
  'effects': [
    "The property clerk sent the counterfoils for the watches to @.",
    "The depot could produce no consignment number for the watches.",
    "The property clerk kept the watch receipts under the counter on word from headquarters.",
    "The porter returned the unclaimed watch receipts to the property drawer."],
  'admission': [
    "The commission secretary sent the inspector’s signed deposition to @.",
    "The chair had no testimony signed in the room by the crossing inspector.",
    "Headquarters asked for the inspector’s deposition to remain in the chair’s minute book.",
    "The secretary put the inspector’s deposition back among the uncalled witnesses."],
  'witness-coach': [
    "The railway secretary sent the witness’s transfer order to @.",
    "The inquiry had no rail warrant to show for the witness’s journey.",
    "The railway secretary held the witness’s warrant in the booking office on receipt of the cable.",
    "The booking clerk cancelled the collection slip for the witness’s warrant."],
  'saloon': [
    "The inspection secretary sent the saloon’s visitors’ page to @.",
    "The rail office found no Ardesian-side arrival stamp for the saloon.",
    "The rail inspector kept the visitors’ register in the saloon after the cable arrived.",
    "The secretary shelved the unclaimed register in the saloon."],
  'board': [
    "The board clerk sent the examiner’s list of pending briefs to @.",
    "There was no examiner’s signature against the vacant river seat.",
    "The board clerk tied the briefs back into the minute book at headquarters’ request.",
    "The river board struck out the examiner’s booking for the briefs."],
};

// The last office’s return names what it received from an earlier sector.
export const arrived = {
  hearing: 'The register at @ gave the assessor’s remand schedule a folio of its own.',
  escort: 'The officer handed the signed platform slips across the counter at @.',
  letters: 'The clerk at @ counted the enclosures against the list from the remand wing.',
  mailbags: 'The waybill turned up at @ with a strand of basket willow still caught in the cord.',
  petition: 'The docket went to @ with the dismissed clerk’s last entry left open.',
  petitions: 'The family names appeared in the inward register at @ in the order of their appeals.',
  counsel: 'The clerk at @ initialled the exchange appearance sheet under the last solicitor’s name.',
  allotment: 'The lodging clerk’s bed numbers appeared beside the witnesses’ names at @.',
  dining: 'The steward’s luncheon list reached @ with the Allied places marked in pencil.',
  borderboard: 'The Lesovian secretary filed the signed boundary minutes at @.',
  delegate: 'The legal adviser’s list of pending briefs went into the incoming bundle at @.',
  paychest: 'The cashier found the stamp of @ on the counterfoil for the wage roll.',
  records: 'The clerks at @ took down the former workers’ addresses from the registry index.',
  auditor: 'The list filed at @ gave the amounts the former prisoners had drawn at the quay.',
  furnace: 'The clerk at @ could account for every shift from the timekeeper’s glass-order sheet.',
  coach: 'The ward found the stamp of @ beside the last patient’s name on the rail list.',
  effects: 'The clerk at @ checked the watches against the receipts from the depot.',
  admission: 'The inspector’s testimony reached @ with his initials on each correction.',
  'witness-coach': 'The stationmaster received an acknowledgement from @ for the witness’s rail warrant.',
  saloon: 'The saloon register lay open at @ at the page of Ardesian-side visitors.',
  board: 'The examiner left his list of river board briefs with the clerk at @.',
};
