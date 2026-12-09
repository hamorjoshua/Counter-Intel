// Surveillance material, in the team's three formats. Each entry is written for
// the claim as filed: `for` is what the team sees if the claim holds, `against`
// what it sees if it does not. A reversed claim swaps the pair; a continuing
// assignment uses postingCopy. The facts follow watchLines in watch-copy.js,
// whose sentence remains the summary line.
//
//   photograph  Three frames from a contact sheet, each with the photographer's
//               grease-pencil note. The middle frame is the one circled.
//   aerial      The photo interpreter's annotation on a sortie frame: what the
//               circled target is (mark) and what can be read from above (note).
//   intercept   An excerpt from a line transcript in the sector, as the monitor
//               typed it: [speaker, line] pairs, at most one bracketed remark.
export const surveillanceCopy = {
  // Aldtor
  hearing: {
    photograph: {
      for: ['08:52 — Lesovian car at the side steps', '08:55 — captain, map case, senior usher leading', '09:20 — panel room blind half down'],
      against: ['08:40 — usher unlocks panel room', '08:44 — blotter laid at third place', '09:30 — deputy judge in, clerk with files'],
    },
    aerial: {
      for: { mark: 'Lesovian car, law school yard', note: 'A Lesovian staff car is drawn up at the side steps, where only court vehicles park. The driver stands beside it; he is waiting, not dropping off.' },
      against: { mark: 'Law school side yard', note: 'The yard holds the registrar’s car and the court bicycles, as on earlier sorties. No military pattern vehicle in the frame.' },
    },
    intercept: {
      for: [['USHER', 'The third place. Do I put the blotter out or not?'], ['CLERK', 'Leave it. He brings his own case.'], ['USHER', 'And the card in front?'], ['CLERK', 'Rank only. They were particular about that.'], ['USHER', 'Rank only.']],
      against: [['CLERK', 'Panel room for nine. The usual three.'], ['USHER', 'The deputy’s blotter, then.'], ['CLERK', 'Yes. And only our own interpreter is booked.'], ['USHER', 'There was talk of a visitor.'], ['CLERK', 'Talk. He isn’t on my list.']],
    },
  },
  volumes: {
    photograph: {
      for: ['14:10 — closed van backs to archive door', '14:12 — two clerks, bound volumes, no wrapping', '14:19 — doors shut, Lesovian plates'],
      against: ['11:05 — bindery boy at registry steps', '11:06 — six volumes, string-tied, under his arms', '11:20 — boy leaves, empty-handed'],
    },
    aerial: {
      for: { mark: 'Closed van, archive door', note: 'A closed van is backed hard against the archive door, rear doors open toward the building. No vehicle has stood at that door on earlier sorties.' },
      against: { mark: 'Archive door, registry wing', note: 'Archive door clear, nothing parked within fifty yards. One figure on the path from the bindery to the registry wing.' },
    },
    intercept: {
      for: [['MALE 1', 'Your van is at the back door from two.'], ['MALE 2', 'All six?'], ['MALE 1', 'The bound ones. Not the copies.'], ['MALE 2', 'Who signs at this end?'], ['MALE 1', 'Our people sign. Leave it there.']],
      against: [['BINDER', 'They’re finished. I’ll send the boy round with them.'], ['REGISTRY', 'To us. Here.'], ['BINDER', 'Where else would they go?'], ['REGISTRY', '[laughs] Quite. The extracts went on Tuesday. That was all anyone asked for.']],
    },
  },
  petition: {
    photograph: {
      for: ['09:00 — petition window, shutter down', '09:25 — eleven queuing at registrar’s door', '10:40 — shutter still down, no notice'],
      against: ['09:01 — shutter up, clerk at window', '09:30 — woman passes papers through', '11:15 — queue of four, moving'],
    },
    aerial: {
      for: { mark: 'Queue, east wing door', note: 'About a dozen figures have formed at the east wing door, the registrar’s entrance. Nobody stands at the petition counter by the main steps.' },
      against: { mark: 'Main steps, petition counter', note: 'A short line at the main steps beside the petition counter. The east wing door is clear.' },
    },
    intercept: {
      for: [['FEMALE', 'I went to his window. It’s shut.'], ['MALE', 'It will stay shut. Take them to the registrar, in your own hand.'], ['FEMALE', 'Is he ill?'], ['MALE', 'You won’t see him there again. Don’t ask me on the telephone.']],
      against: [['CALLER', 'Is the petition counter open tomorrow?'], ['CLERK', 'From nine. I’m back.'], ['CALLER', 'Somebody said you’d been let go.'], ['CLERK', 'Somebody was wrong. Bring the stamped copy and I’ll sign it.']],
    },
  },
  furniture: {
    photograph: {
      for: ['07:15 — lorry at college gate, tailboard down', '07:22 — dock rail carried in, two porters', '07:40 — benches stacked in the porch'],
      against: ['18:30 — assembly room lit, chairs in rows', '18:42 — students with exercise books', '19:50 — caretaker locks up'],
    },
    aerial: {
      for: { mark: 'Lorry, teachers’ college porch', note: 'Flatbed at the college porch, half unloaded. Long pieces stacked on the steps are consistent with benches; one shorter piece of rail form.' },
      against: { mark: 'Teachers’ college forecourt', note: 'Forecourt empty but for a full bicycle rack, as on other evening frames. No goods vehicle.' },
    },
    intercept: {
      for: [['CARETAKER', 'They want the hall cleared by Thursday.'], ['MALE', 'Cleared for what?'], ['CARETAKER', 'There’s a rail coming. Wooden. It goes across the front.'], ['MALE', 'And the examinations?'], ['CARETAKER', 'Somewhere else. I’m paid either way.']],
      against: [['CARETAKER', 'Chairs out for the evening class.'], ['MALE', 'Nothing from the court?'], ['CARETAKER', 'Forms came back with our address crossed through. Someone initialled it.'], ['MALE', 'So they stay where they are.'], ['CARETAKER', 'As far as I know.']],
    },
  },
  counsel: {
    photograph: {
      for: ['10:02 — solicitor at hearing door, two files', '10:03 — Lesovian clerk, hand up, sheet shown', '10:06 — solicitor down steps, files unopened'],
      against: ['09:55 — Ardesian counsel in, with files', '12:58 — out at adjournment, talking', '14:05 — back in behind the clerk'],
    },
    aerial: {
      for: { mark: 'Hearing door, law school steps', note: 'One figure walking back down the steps to a parked car while the others wait at the door. The car has not moved since the previous frame.' },
      against: { mark: 'Cars at the law school kerb', note: 'The two cars that brought counsel are still at the kerb at midday, drivers out beside them. Counsel did not leave before the adjournment.' },
    },
    intercept: {
      for: [['MALE 1', 'He came to the door at ten.'], ['MALE 2', 'And?'], ['MALE 1', 'Not on the sheet. The clerk had it in writing from upstairs.'], ['MALE 2', 'Then the two of them speak for themselves.'], ['MALE 1', 'So it seems.']],
      against: [['SOLICITOR', 'Both applicants, yes. My address is in the record.'], ['FEMALE', 'No trouble at the door?'], ['SOLICITOR', 'Two copies signed. I kept one.'], ['FEMALE', 'Ring at the adjournment.'], ['SOLICITOR', 'One o’clock.']],
    },
  },
  effects: {
    photograph: {
      for: ['15:30 — lorry at property store hatch', '15:34 — porter, two cases, luggage labels', '15:51 — tarpaulin down, lorry turns east'],
      against: ['13:10 — queue at property window', '13:40 — man signs, takes brown parcel', '16:20 — queue still seven deep'],
    },
    aerial: {
      for: { mark: 'Covered lorry, property store', note: 'Covered lorry loading at the store hatch, cab toward the eastern gate. A line of small oblong objects from hatch to tailboard, consistent with cases.' },
      against: { mark: 'Queue, property store wall', note: 'About fifteen figures along the store wall. Yard empty of vehicles; the hatch doors appear closed.' },
    },
    intercept: {
      for: [['MALE', 'How many labels did you make up?'], ['FEMALE', 'Ninety-one. The watches in the tin, separate.'], ['MALE', 'The lot goes at half past three.'], ['FEMALE', 'And if someone comes to the window?'], ['MALE', 'There’s a form for the depot. Give them the form.']],
      against: [['CLERK', 'The hostel are bringing them at one.'], ['MALE', 'How many?'], ['CLERK', 'All of them, with escorts. Each signs for his own.'], ['MALE', 'Have the tin ready. [inaudible] the one with the photograph.']],
    },
  },
  columnist: {
    photograph: {
      for: ['16:45 — Lesovian car at newspaper door', '16:52 — editor, hat in hand, two men', '17:58 — car back, editor alone on step'],
      against: ['08:30 — editor arrives on foot', '13:00 — luncheon at the corner café', '19:15 — leaves, proofs under arm'],
    },
    aerial: {
      for: { mark: 'Saloon, newspaper loading bay', note: 'A black saloon stands in the loading bay where the delivery vans draw up. The vans are queued in the side street instead.' },
      against: { mark: 'Newspaper loading bay', note: 'Delivery vans at the bay in their usual order. No private car stopped at the frontage.' },
    },
    intercept: {
      for: [['EDITOR', 'They’ve sent a car. I’m to go across now.'], ['FEMALE', 'Shall I ring the paper’s solicitor?'], ['EDITOR', 'Ring the other one. Tell him they want a name.'], ['FEMALE', 'Whose?'], ['EDITOR', 'Not on this line.']],
      against: [['EDITOR', 'One sentence. The date was wrong, that’s the whole of it.'], ['SOLICITOR', 'I’ll charge you the one consultation.'], ['EDITOR', 'Nothing about who wrote the piece?'], ['SOLICITOR', 'Not a word. Send them the cutting and they close the file.']],
    },
  },
  asylumjudge: {
    photograph: {
      for: ['07:10 — wife at door, one packed case', '07:12 — case into Ardesian taxi, boot', '07:15 — taxi off; she goes back in'],
      against: ['08:25 — judge leaves house, clerk waiting', '08:41 — both at the chambers gate', '12:30 — judge at window, robed'],
    },
    aerial: {
      for: { mark: 'Taxi, judge’s gate', note: 'A taxi of Ardesian-sector pattern, roof sign showing, stopped at the judge’s gate. Ardesian cabs are not seen in this street on earlier sorties.' },
      against: { mark: 'Judge’s house to chambers', note: 'Nothing parked at the house. Two figures on the path toward the chambers at the hour the judge usually walks.' },
    },
    intercept: {
      for: [['FEMALE', 'I’ve packed the brown case. Only your things.'], ['MALE', 'Good. The car comes at seven. Don’t come down with it.'], ['FEMALE', 'And the papers with my name on?'], ['MALE', 'Leave them out. [line clicks] Hello?'], ['FEMALE', 'I’m here.']],
      against: [['CLERK', 'Shall I call for you at the usual time?'], ['JUDGE', 'Half past eight. The list is long.'], ['CLERK', 'And the matter on the other side?'], ['JUDGE', 'That is my daughter’s affair. I have work here.']],
    },
  },
  blacklists: {
    photograph: {
      for: ['11:20 — two men, plain coats, archive steps', '11:31 — sealed box out, string and wax', '11:33 — into dark saloon, engine running'],
      against: ['11:20 — man in plain coat enters archive', '11:26 — out again, hands empty', '11:27 — walks off toward tram stop'],
    },
    aerial: {
      for: { mark: 'Saloon, archive entrance', note: 'A dark saloon at the archive entrance with exhaust showing in the cold air. Two figures crossing to it, one carrying a box-sized object.' },
      against: { mark: 'Archive entrance', note: 'One figure leaving the archive on foot toward the tram stop. No vehicle waited for him.' },
    },
    intercept: {
      for: [['MALE 1', 'The annex is ready to collect.'], ['MALE 2', 'Under seal?'], ['MALE 1', 'Under seal, in a box. It wants two signatures.'], ['MALE 2', 'Half past eleven. And bring the big envelope back.']],
      against: [['MALE 1', 'They wouldn’t let it out.'], ['MALE 2', 'Not even boxed?'], ['MALE 1', 'Reading room only, under the court seal. I had to sign their book.'], ['MALE 2', 'You signed it? [pause] Come back now.']],
    },
  },
  letters: {
    photograph: {
      for: ['16:00 — remand wing gate, one sack', '16:02 — sack into Lesovian car boot', '16:20 — post van calls, leaves empty'],
      against: ['16:00 — post van at remand gate', '16:02 — sack handed up, postman signs', '16:05 — van away to sorting office'],
    },
    aerial: {
      for: { mark: 'Car, remand wing gate', note: 'A private car at the remand gate at the hour of the post collection, a figure at the boot. The post van is not in frame.' },
      against: { mark: 'Post van, remand wing gate', note: 'Post van at the remand gate, as in previous afternoon frames. No other vehicle there.' },
    },
    intercept: {
      for: [['MALE', 'The sack doesn’t go to the post office today.'], ['WARDER', 'Where, then?'], ['MALE', 'A car will come. One address for the lot.'], ['WARDER', 'Forty-three of them.'], ['MALE', 'I know how many.']],
      against: [['WARDER', 'Post van’s been. Took the sack at four.'], ['MALE', 'On the household slips?'], ['WARDER', 'Each one. Two hadn’t a proper address.'], ['MALE', 'Send those back to the court.']],
    },
  },

  // North Quay
  pilots: {
    photograph: {
      for: ['06:40 — four men, flotilla caps, gangway', '06:42 — first aboard, crews still on stage', '06:55 — launches cast off'],
      against: ['06:40 — civil pilots on stage, own caps', '06:48 — aboard, no uniform on deck', '07:02 — launches away, decks clear'],
    },
    aerial: {
      for: { mark: 'Exchange launches, landing stage', note: 'Four figures on the foredeck of the leading launch before cast-off, with the crews still grouped on the stage. Pilots ordinarily board last.' },
      against: { mark: 'Exchange launches, landing stage', note: 'Both launches under way with only wheelhouse crews visible on deck. Line handlers alone on the stage.' },
    },
    intercept: {
      for: [['DUTY OFFICER', 'Your four go aboard first. Before the crews.'], ['MALE', 'The civil men won’t like it.'], ['DUTY OFFICER', 'They can stand on the stage. The allowance is drawn.'], ['MALE', 'Understood.']],
      against: [['HARBOUR OFFICE', 'Same four as last month.'], ['MALE', 'Nobody extra?'], ['HARBOUR OFFICE', 'Not on my sheet. All the certificates are civil.'], ['MALE', 'Seven o’clock, then.']],
    },
  },
  paychest: {
    photograph: {
      for: ['05:50 — armoured van at pay office door', '05:58 — chest out, two guards, rifles slung', '06:05 — van inland, motorcycle ahead'],
      against: ['07:00 — pay window up, queue forms', '07:20 — dockhand counts notes at the sill', '09:00 — queue cleared, window still up'],
    },
    aerial: {
      for: { mark: 'Box van, inland road', note: 'A box-bodied van with a motorcycle ahead of it on the road out of the quay. The pay office door stands open; no queue has formed.' },
      against: { mark: 'Queue, quay pay office', note: 'A long queue of dockhands along the pay office wall at the shift hour. No vehicle at the strongroom door.' },
    },
    intercept: {
      for: [['CASHIER', 'The box is empty. They had it away at six.'], ['MALE', 'With an escort?'], ['CASHIER', 'Two and a motorcycle. Up the inland road.'], ['MALE', 'And the Friday men?'], ['CASHIER', 'Will have to cross for it. If they can.']],
      against: [['CASHIER', 'Small notes came from the waterfront branch this morning.'], ['MALE', 'Enough for Friday?'], ['CASHIER', 'Enough. Window up at seven, as always.'], ['MALE', 'Nothing from inland?'], ['CASHIER', 'They sent the order back to us.']],
    },
  },
  board: {
    photograph: {
      for: ['08:15 — morning launch alongside', '08:17 — examiner met at steps, portfolio', '08:30 — in at the river board door'],
      against: ['09:00 — board members arrive', '09:05 — through window: end chair empty', '12:10 — sitting ends, chair still empty'],
    },
    aerial: {
      for: { mark: 'Launch, board steps', note: 'Launch alongside the board steps with a small group waiting on the quay and a car behind them. Board launches are not usually met.' },
      against: { mark: 'River board building', note: 'The members’ cars only outside the board. Nothing at the steps during the sitting.' },
    },
    intercept: {
      for: [['SECRETARY', 'He’s on the eight o’clock.'], ['MALE', 'Someone meeting him?'], ['SECRETARY', 'Two of us. I’m told he counts the envelope before he signs.'], ['MALE', '[laughs] Have it ready, then.']],
      against: [['SECRETARY', 'Nobody in the end chair today.'], ['MALE', 'He isn’t coming over?'], ['SECRETARY', 'There’s no place booked on the launch. The harbour master has his season ticket, that’s all.'], ['MALE', 'So it stays as it was.']],
    },
  },
  stores: {
    photograph: {
      for: ['10:10 — barge moored at shop wall', '10:16 — crate down gangway, stencilled', '11:30 — barge hatches covered'],
      against: ['09:40 — lorry at repair shop gate', '09:45 — crates carried into the shop', '10:20 — lorry out, gate shut'],
    },
    aerial: {
      for: { mark: 'Barge, repair shop berth', note: 'Barge alongside with hatches open and a gangway down; crates on deck. The shop yard behind it is barer than on the last sortie.' },
      against: { mark: 'Repair shop yard', note: 'Goods lorry inside the yard gate with crates on the ground beside it. The berth is empty.' },
    },
    intercept: {
      for: [['STOREMAN', 'Shore shelves cleared by Saturday.'], ['MALE', 'All of it on the water?'], ['STOREMAN', 'The racks are in. Steel.'], ['MALE', 'The fitters will have to go aboard to draw.'], ['STOREMAN', 'Then they go aboard.']],
      against: [['STOREMAN', 'Delivery through the gate this morning.'], ['MALE', 'Into the shop?'], ['STOREMAN', 'Where else? The barge has gone back to its owner.'], ['MALE', 'Empty?'], ['STOREMAN', 'Swept out.']],
    },
  },
  widow: {
    photograph: {
      for: ['06:30 — launch duty board, slate', '06:31 — enlarged: missing man chalked, line three', '06:50 — man in engineer’s cap reads it'],
      against: ['06:30 — launch duty board, slate', '06:31 — enlarged: line three blank', '06:45 — mechanic chalks a name lower down'],
    },
    aerial: {
      for: { mark: 'Second launch, engine slip', note: 'The second launch has smoke at her funnel at the shift hour. She has lain cold on every weekday frame since the engineer was reported missing.' },
      against: { mark: 'Second launch, engine slip', note: 'Funnel cover still on the second launch at the shift hour. No figure aboard.' },
    },
    intercept: {
      for: [['FEMALE', 'He signed it himself. The ink was wet.'], ['CLERK', 'Then it’s the first Friday.'], ['FEMALE', 'And the other book?'], ['CLERK', 'Leave the other book to me. Don’t mention it at the window.']],
      against: [['FEMALE', 'Still the widow’s rate?'], ['CLERK', 'It’s a different book. I showed you.'], ['FEMALE', 'And his place on the boat?'], ['CLERK', 'Another name. I’m sorry.']],
    },
  },
  lampoil: {
    photograph: {
      for: ['21:40 — tender alongside, showing no lights', '21:52 — drums up the planks, flotilla stencil', '23:10 — weigh-house yard half clear'],
      against: ['21:40 — weigh-house yard, drums stacked', '23:00 — tarpaulin drawn over', '05:30 — unmoved, frost on the lids'],
    },
    aerial: {
      for: { mark: 'Weigh-house yard, dawn', note: 'The drum stacks cover about half the ground they did on the previous frame. The tender at the next berth is lying low in the water.' },
      against: { mark: 'Weigh-house yard, dawn', note: 'Drums in rows under tarpaulin, same footprint as the previous frame. The tender rides high at her berth.' },
    },
    intercept: {
      for: [['WEIGH HOUSE', 'Night shift is on for the drums.'], ['MALE', 'The forty?'], ['WEIGH HOUSE', 'In tens. A receipt for every ten.'], ['MALE', 'After dark.'], ['WEIGH HOUSE', 'After dark, no lamps on the stage.']],
      against: [['WEIGH HOUSE', 'No shift tonight. They stand where they are.'], ['MALE', 'And the boats?'], ['WEIGH HOUSE', 'Got their deposit back. It’s going inland for the refinery.'], ['MALE', '[inaudible] the usual ration, then.']],
    },
  },
  auditor: {
    photograph: {
      for: ['09:30 — two men show passes at gate', '09:31 — Directorate pass held up to the guard', '09:34 — into paymaster’s office, ledgers'],
      against: ['09:30 — gate: river accountant passes', '11:00 — postman, then coal merchant', '15:45 — paymaster leaves for the day'],
    },
    aerial: {
      for: { mark: 'Saloon, paymaster’s office', note: 'A strange saloon parked inside the quay gate beside the paymaster’s office, where only his bicycle stands on earlier frames.' },
      against: { mark: 'Paymaster’s office, quay gate', note: 'The bicycle alone against the office wall. Gate traffic is on foot.' },
    },
    intercept: {
      for: [['PAYMASTER', 'Two of them. They want the fund ledgers.'], ['MALE', 'Which years?'], ['PAYMASTER', 'Everything paid while those men were inside. They have three names.'], ['MALE', 'Don’t read me the names.']],
      against: [['PAYMASTER', 'Our own man is doing it. He wants to bring his wife.'], ['MALE', 'Nobody from across?'], ['PAYMASTER', 'Nobody has asked for a pass. He’s fussing over the addition on one page.']],
    },
  },
  'customs-witness': {
    photograph: {
      for: ['06:00 — quay gate, shift change', '06:04 — witness at barrier, his own cap', '08:30 — checking passes, thinner'],
      against: ['06:00 — quay gate, shift change', '06:04 — relief hand at the barrier', '08:30 — same man, no change'],
    },
    aerial: {
      for: { mark: 'Quay gate hut', note: 'More men than usual stopping at the gate hut at the shift change, some standing to talk to whoever is on the barrier.' },
      against: { mark: 'Quay gate hut', note: 'Ordinary flow through the gate at the shift change. Nobody lingering at the hut.' },
    },
    intercept: {
      for: [['FOREMAN', 'He’s on the morning shift. His own name.'], ['FEMALE', 'He’s home?'], ['FOREMAN', 'He went to the pay window first and signed for it himself.'], ['FEMALE', '[weeping] Thank you.']],
      against: [['FEMALE', 'They gave me the authority again. To the end of the month.'], ['FOREMAN', 'The relief keeps the shift, then.'], ['FEMALE', 'Another fortnight.'], ['FOREMAN', 'Draw it at the window. I’ll say you’re coming.']],
    },
  },
  'disputed-manifests': {
    photograph: {
      for: ['15:20 — small van at river court door', '15:22 — Directorate clerk, strapped bundle', '15:24 — into the van, bundle on lap'],
      against: ['17:00 — court clerk locks up', '17:02 — key on chain into waistcoat', '17:10 — walks home along the quay'],
    },
    aerial: {
      for: { mark: 'Van, river court steps', note: 'A small van at the court steps with its rear doors open and cases on the pavement beside it. The court has no deliveries on its schedule.' },
      against: { mark: 'River court, records wing', note: 'No vehicle at the court. Records-wing shutters closed.' },
    },
    intercept: {
      for: [['MALE', 'Use our account number. Eight cases.'], ['CLERK', 'And what does the court keep?'], ['MALE', 'A certified extract. Anyone who wants more applies to us.'], ['CLERK', 'The advocates had appointments.'], ['MALE', 'Then they cancel them.']],
      against: [['CLERK', 'The press is locked. I have the key.'], ['ADVOCATE', 'Tuesday in the records room?'], ['CLERK', 'Ten o’clock. Bring the widow if she wants the book itself.'], ['ADVOCATE', 'Not a copy?'], ['CLERK', 'The book.']],
    },
  },
  'detention-barge': {
    photograph: {
      for: ['05:10 — lorry at quay shed, canvas back', '05:14 — column of men, guards either side', '05:30 — lorry turns inland'],
      against: ['06:00 — guard change at shed door', '06:02 — relieved guard walks off', '09:00 — nurse goes in with bag'],
    },
    aerial: {
      for: { mark: 'Lorries, quay shed door', note: 'Two canvas-backed lorries at the shed door and a line of figures from door to tailboard. A count from the frame gives about twenty.' },
      against: { mark: 'Quay shed and barge', note: 'One sentry at the shed door, the barge moored as before. No vehicles.' },
    },
    intercept: {
      for: [['DUTY OFFICER', 'Twenty-one, all loaded. The centre has the list.'], ['MALE', 'Their suppers?'], ['DUTY OFFICER', 'On the inland account from tonight.'], ['MALE', 'And the visitors with quay permits?'], ['DUTY OFFICER', 'Can apply.']],
      against: [['DUTY OFFICER', 'Another week on the barge.'], ['MALE', 'Same number?'], ['DUTY OFFICER', 'Twenty-one. The nurse has her landing pass for Thursday.'], ['MALE', 'Nobody said inland?'], ['DUTY OFFICER', 'Nobody said it to me.']],
    },
  },

  // Rosenfeld
  housekeeper: {
    photograph: {
      for: ['14:00 — house six kitchen gate', '14:03 — woman, bundle, pair of shoes in hand', '14:08 — five more out, gate shut behind'],
      against: ['07:15 — baker’s boy at kitchen gate', '07:16 — cook takes the bread, signs', '08:00 — staff at windows, aprons on'],
    },
    aerial: {
      for: { mark: 'Lane behind house six', note: 'Six figures in the lane behind house six carrying loads, moving away from the kitchen gate. A guard stands at the gate.' },
      against: { mark: 'House six rear court', note: 'Washing out in the rear court and the baker’s handcart at the kitchen gate. Nothing in the lane.' },
    },
    intercept: {
      for: [['HOUSEKEEPER', 'A week’s money and out by two.'], ['FEMALE', 'All of us?'], ['HOUSEKEEPER', 'All the local girls. Keys on the dresser.'], ['FEMALE', 'Elsa’s shoes are still in the cupboard.'], ['HOUSEKEEPER', 'She can ask at the gate.']],
      against: [['COOK', 'Bread for twelve, as usual.'], ['BAKER', 'Same names on the account?'], ['COOK', 'Same names. The new book has us all in it.'], ['BAKER', 'Good. I’d heard different.']],
    },
  },
  dining: {
    photograph: {
      for: ['12:58 — barrier up, Allied pennants', '13:00 — second car through, commissioner', '13:04 — steward at the door'],
      against: ['12:30 — Rosenfeld house, shutters closed', '13:00 — no cars, barrier down', '14:00 — kitchen chimney cold'],
    },
    aerial: {
      for: { mark: 'Cars, Rosenfeld house drive', note: 'Three cars on the drive, bonnet flags visible from above. The barrier on the square stands open.' },
      against: { mark: 'Rosenfeld house drive', note: 'Drive empty over the luncheon hour. Terrace chairs stacked.' },
    },
    intercept: {
      for: [['STEWARD', 'The long cloth. Twelve covers.'], ['COOK', 'For our friends from across?'], ['STEWARD', 'One o’clock. The guard has their numbers.'], ['COOK', 'Turn the burnt end toward the wall.']],
      against: [['STEWARD', 'Send the long cloth back. Folded.'], ['COOK', 'Nobody coming?'], ['STEWARD', 'They’re eating at their own house. The small cloth goes upstairs.']],
    },
  },
  family: {
    photograph: {
      for: ['08:10 — official car at the door', '08:12 — boy and girl, coats buttoned, two cases', '08:14 — wife in last, eiderdown roll'],
      against: ['08:05 — children out with satchels', '08:12 — both at the school gate', '08:20 — mother back alone, shopping'],
    },
    aerial: {
      for: { mark: 'Car, surveyor’s lodging', note: 'Car with luggage on the roof rack outside the lodging, pointed toward the boundary crossing.' },
      against: { mark: 'Rosenfeld school yard', note: 'School yard filling at the morning hour. Nothing outside the surveyor’s lodging.' },
    },
    intercept: {
      for: [['FEMALE', 'The car is at eight. The names are sewn in.'], ['MALE', 'Have you string for the eiderdown?'], ['FEMALE', 'From the linen room. Tell him we’ll be with him by dark.'], ['MALE', 'Don’t say where.']],
      against: [['FEMALE', 'They’ve renewed our papers. Another year.'], ['MALE', 'And the school places?'], ['FEMALE', 'He gave them back. The boy needs his trousers let down again.']],
    },
  },
  clinic: {
    photograph: {
      for: ['10:30 — van at villa steps, red cross', '10:35 — orderly, oxygen cylinder on trolley', '10:50 — four folded beds up the steps'],
      against: ['19:00 — villa, no lights', '19:20 — ambulance passes the villa', '19:30 — ambulance at old hospital gate'],
    },
    aerial: {
      for: { mark: 'Medical van, villa steps', note: 'Van at the villa steps with cylinders laid in a row on the gravel and hospital beds folded against the porch.' },
      against: { mark: 'Requisitioned villa, grounds', note: 'No vehicle in the villa grounds; the gravel undisturbed since the last frame. An ambulance on the road to the old hospital.' },
    },
    intercept: {
      for: [['MALE', 'The racks are in at the villa.'], ['SUPPLIER', 'And the beds?'], ['MALE', 'Going up today. The tenants have had their orders.'], ['SUPPLIER', 'I’ll send the man Thursday with the full ones.']],
      against: [['SUPPLIER', 'Cylinders to the old address?'], ['MALE', 'Same as ever. The ward stays put.'], ['SUPPLIER', 'And the villa?'], ['MALE', 'Visiting officers. Napkins, not beds.']],
    },
  },
  porter: {
    photograph: {
      for: ['05:45 — guest-house door, man in blue coat', '05:47 — old porter signs the milk book', '06:10 — sweeping the step'],
      against: ['05:45 — milk float at guest house', '05:47 — younger man signs, new face', '06:00 — he takes the crate in'],
    },
    aerial: {
      for: { mark: 'Guest-house forecourt', note: 'The night barrier has been moved back beside the door, where it stood in frames from before the dismissal. Forecourt swept.' },
      against: { mark: 'Guest-house forecourt', note: 'The barrier is out by the street, where the new porter has kept it. Milk float at the kerb.' },
    },
    intercept: {
      for: [['MANAGER', 'Tell the dairy his signature is good again.'], ['DAIRY', 'The old man’s?'], ['MANAGER', 'From tomorrow. He has the keys tonight.'], ['DAIRY', 'Right you are.']],
      against: [['MALE', 'They filed it. No hearing.'], ['FEMALE', 'Who’s on the door?'], ['MALE', 'A young one. The dairy has his initials.'], ['FEMALE', 'Then I’ll have the coat lining.']],
    },
  },
  allotment: {
    photograph: {
      for: ['17:20 — minibus at Rosenfeld lodgings', '17:22 — six alight, overnight bags, tagged', '17:30 — first-floor lights on'],
      against: ['17:00 — lodgings, curtains drawn', '19:00 — no arrivals, door shut', '21:30 — one ground-floor window lit'],
    },
    aerial: {
      for: { mark: 'Minibus, Rosenfeld lodgings', note: 'Small bus at the lodgings door with figures on the pavement. The temporary rooms round the square are otherwise quiet.' },
      against: { mark: 'Rosenfeld lodgings', note: 'Nothing at the lodgings door. The square is empty.' },
    },
    intercept: {
      for: [['MALE', 'Six beds, numbered at the foot.'], ['HOUSEKEEPER', 'They wait upstairs to be called?'], ['MALE', 'As last time. The fares are on the court.'], ['HOUSEKEEPER', 'I’ll put the numbers on tonight.']],
      against: [['HOUSEKEEPER', 'A double and a cradle sheet. That’s all they’ve asked for.'], ['MALE', 'Nobody for the hearings?'], ['HOUSEKEEPER', 'Back at the old hostel, I’m told. It’s a family coming here.']],
    },
  },
  laundress: {
    photograph: {
      for: ['11:58 — Directorate car at house nine', '12:00 — laundress, best collar, gets in', '12:02 — child at linen-room window'],
      against: ['13:00 — laundress in the drying yard', '14:30 — sheets out on four lines', '16:00 — takes them in, girl beside her'],
    },
    aerial: {
      for: { mark: 'Saloon, house nine front', note: 'A saloon at house nine’s front door at midday. The drying yard behind is bare on a dry washing day.' },
      against: { mark: 'House nine drying yard', note: 'All four lines in the drying yard full, one figure among them. Nothing at the front.' },
    },
    intercept: {
      for: [['STEWARD', 'A car calls for her at twelve.'], ['MALE', 'Relief wages?'], ['STEWARD', 'Entered. Official business.'], ['MALE', 'And the little girl?'], ['STEWARD', 'The linen woman will keep her.']],
      against: [['STEWARD', 'I go myself. Nine o’clock.'], ['FEMALE', 'Not her?'], ['STEWARD', 'Only me. She does the sheets as usual.'], ['FEMALE', 'Wear the good coat.']],
    },
  },
  lodger: {
    photograph: {
      for: ['10:15 — refugee office door', '10:16 — attaché’s wife, small case, gloves', '11:40 — not yet out'],
      against: ['09:00 — Rosenfeld tram stop', '09:04 — wife boards eastbound, driver, cases', '09:05 — tram away toward the boundary'],
    },
    aerial: {
      for: { mark: 'Refugee office door', note: 'A short queue at the refugee office; one figure taken in ahead of it. No car waiting.' },
      against: { mark: 'Eastbound tram stop', note: 'Tram at the eastbound stop with a second figure handing heavy cases aboard, more than a day’s luggage.' },
    },
    intercept: {
      for: [['FEMALE', 'I have the appointment. Under my married name.'], ['MALE', 'Come alone. Bring nothing silver.'], ['FEMALE', 'I’ve left that with a friend.'], ['MALE', 'Ten o’clock. Don’t telephone from the house again.']],
      against: [['DRIVER', 'The nine o’clock. I’ll bring both cases.'], ['FEMALE', 'The mirror is in his scarf. Mind it.'], ['DRIVER', 'It’s in his case.'], ['FEMALE', 'And tell the landlady where to send things. For both of us.']],
    },
  },
  valises: {
    photograph: {
      for: ['15:00 — closed car at lodging door', '15:03 — two men, two cases, name tape out', '15:05 — landlady at door, scarf in hand'],
      against: ['10:00 — lodging door, seal intact', '13:30 — landlady tries door, locks it', '18:00 — seal intact, street empty'],
    },
    aerial: {
      for: { mark: 'Closed car, journalist’s lodging', note: 'Closed car tail-in to the lodging door, two box shapes on the pavement by the boot.' },
      against: { mark: 'Journalist’s lodging', note: 'Nothing at the lodging door. The street is clear of parked cars.' },
    },
    intercept: {
      for: [['MALE', 'Two cases. The name facing out.'], ['LANDLADY', 'His sister was asking after them.'], ['MALE', 'She may have the scarf.'], ['LANDLADY', '[pause] Only the scarf.']],
      against: [['LANDLADY', 'It’s still sealed. I have the only key.'], ['FEMALE', 'Will they go under my bed?'], ['LANDLADY', 'If you bring something for the broken catch.'], ['FEMALE', 'I’ll bring his old scarf.']],
    },
  },
  children: {
    photograph: {
      for: ['07:30 — bus at nursery steps, blinds down', '07:34 — small child, grey blanket, on step', '07:40 — bus toward boundary road'],
      against: ['16:00 — school gate, children out', '16:02 — delegation children with slates', '16:05 — teacher counts them'],
    },
    aerial: {
      for: { mark: 'Bus, Rosenfeld nursery', note: 'Single-deck bus at the nursery steps with bundles lashed on its roof, pointed at the boundary road.' },
      against: { mark: 'Rosenfeld school yard', note: 'Children in the yard at four. Nothing at the nursery steps.' },
    },
    intercept: {
      for: [['MALE', 'Seven, with blankets. A name on every one.'], ['MATRON', 'The torn one too?'], ['MALE', 'The torn one too. They’ve ordered more milk at the other end.'], ['MATRON', 'Their fathers will ask—'], ['MALE', 'Not on this line, please.']],
      against: [['TEACHER', 'Another box of slates, for upstairs.'], ['MATRON', 'They stay with us, then.'], ['TEACHER', 'Till further notice. And two of the fathers have leave to visit.']],
    },
  },

  // Glassworks
  foreman: {
    photograph: {
      for: ['07:30 — man in Lesovian coat at gate', '07:45 — shown round floor, foreman behind', '08:10 — new card on foreman’s door'],
      against: ['06:00 — roll call at furnace gate', '06:02 — foreman with board, pencil up', '06:15 — shift goes in'],
    },
    aerial: {
      for: { mark: 'Furnace gate, roll call', note: 'Shift assembled at the furnace gate without the single figure who faces it on earlier frames. A Lesovian car by the works office.' },
      against: { mark: 'Furnace gate, roll call', note: 'Shift drawn up facing one figure, as on earlier morning frames. Nothing at the works office.' },
    },
    intercept: {
      for: [['CALLER', 'Foreman’s office? I want the foreman.'], ['MALE', 'This is the responsible engineer.'], ['CALLER', 'I asked for the foreman.'], ['MALE', 'He has handed in his keys. Put it in writing.']],
      against: [['FOREMAN', 'Another fuse in the switch room. My number on it.'], ['ELECTRICIAN', 'Yours still?'], ['FOREMAN', 'Mine. The insurers renewed me on Tuesday.']],
    },
  },
  furnace: {
    photograph: {
      for: ['13:00 — loading bay, small crates', '13:06 — lid off: glass blanks in straw', '13:20 — Lesovian mark stencilled on lid'],
      against: ['09:00 — loading bay, bottle crates', '12:00 — green bottle glass', '16:00 — bottle crates only'],
    },
    aerial: {
      for: { mark: 'Small crates, works bay', note: 'Small square crates on the bay, unlike the long bottle crates of earlier frames. Smoke from the little annealing stack.' },
      against: { mark: 'Works loading bay', note: 'Long bottle crates only on the bay. The small annealing stack is cold.' },
    },
    intercept: {
      for: [['MALE', 'The grinders’ lorry at one. The small crates.'], ['DISPATCH', 'Packed in straw?'], ['MALE', 'In straw, and their mark on every lid.'], ['DISPATCH', 'Bottles after?'], ['MALE', 'Bottles after.']],
      against: [['DISPATCH', 'Bottle line only today.'], ['MALE', 'Nothing for the cooperative?'], ['DISPATCH', 'They’ve gone back to the Lesovian works. The little oven’s off the sheet.']],
    },
  },
  apprentice: {
    photograph: {
      for: ['07:00 — bus at works gate', '07:03 — apprentices board, tool bags', '07:10 — bus off toward board offices'],
      against: ['06:55 — clock house, apprentices queue', '06:58 — apprentices’ cards punched', '07:05 — into the electrical shop'],
    },
    aerial: {
      for: { mark: 'Bus, glassworks gate', note: 'A bus at the works gate at shift time with a group of youths beside it. No queue at the clock house.' },
      against: { mark: 'Clock house, glassworks', note: 'Queue at the clock house at shift time. No bus.' },
    },
    intercept: {
      for: [['INSTRUCTOR', 'The whole last year, with their marks. Bus at seven.'], ['MALE', 'And the places we kept for them?'], ['INSTRUCTOR', 'Not mine to say.'], ['MALE', 'Two of them had jobs waiting.'], ['INSTRUCTOR', 'I know.']],
      against: [['INSTRUCTOR', 'Full class entered for the trade examination.'], ['MALE', 'Sitting here?'], ['INSTRUCTOR', 'Here, in the works. Nobody has asked me for marks.']],
    },
  },
  presses: {
    photograph: {
      for: ['22:00 — flatbed in press shop yard', '22:30 — press bed on chains, riggers', '23:50 — second bed loaded, sheeted'],
      against: ['22:00 — press shop windows lit', '01:00 — still lit, shift at work', '05:30 — night shift out'],
    },
    aerial: {
      for: { mark: 'Flatbed, press shop yard', note: 'Low flatbed with two heavy sheeted loads and fresh ruts from the press shop door. Sheer legs stand outside the door.' },
      against: { mark: 'Press shop roof', note: 'Steam at the press shop roof vents and night shift bicycles in the rack. No vehicle in the yard.' },
    },
    intercept: {
      for: [['FREIGHT', 'Two beds, consigned outside the sector.'], ['MALE', 'When?'], ['FREIGHT', 'Tonight. Leave the leads long.'], ['MALE', 'And the night shift?'], ['FREIGHT', 'Will have nothing to do.']],
      against: [['FREIGHT', 'The booking’s cancelled.'], ['MALE', 'They stay?'], ['FREIGHT', 'The conduits are fixed. Nobody’s shifting them.'], ['MALE', 'Night shift as normal.']],
    },
  },
  doctor: {
    photograph: {
      for: ['08:00 — surgery door, brass plate', '08:15 — plate unscrewed, man with screwdriver', '08:30 — board doctor in, bag'],
      against: ['08:00 — surgery door, brass plate', '08:20 — works doctor arrives', '08:25 — first man in from the queue'],
    },
    aerial: {
      for: { mark: 'Works surgery entrance', note: 'A board car at the surgery entrance. The works doctor’s bicycle, in the rack on every earlier frame, is not there.' },
      against: { mark: 'Works surgery entrance', note: 'The works doctor’s bicycle in its rack and a line of men at the surgery door.' },
    },
    intercept: {
      for: [['BOARD', 'Our man takes the examining chair from Monday.'], ['MANAGER', 'And ours?'], ['BOARD', 'Has a week on the wards.'], ['MANAGER', 'The lamp is set for her left hand.'], ['BOARD', 'Have it moved.']],
      against: [['WORKS DOCTOR', 'The ward lets me go on examination days.'], ['MANAGER', 'And the board?'], ['WORKS DOCTOR', 'Will take my certificates. Will you mend my desk lamp?']],
    },
  },
  records: {
    photograph: {
      for: ['10:00 — lorry, furniture pool marks', '10:05 — steel cabinet, drawers taped', '10:40 — seventh cabinet in'],
      against: ['09:00 — coal cart at counting house', '09:10 — sacks down the chute', '15:00 — no further deliveries'],
    },
    aerial: {
      for: { mark: 'Lorry, counting-house door', note: 'Lorry at the counting-house door with upright grey shapes on its bed, matching filing cabinets.' },
      against: { mark: 'Counting-house yard', note: 'Coal cart at the chute. Yard otherwise empty.' },
    },
    intercept: {
      for: [['POOL', 'Twelve steel cabinets for the counting house.'], ['MALE', 'The lamps are in, at every table.'], ['POOL', 'Then the registry opens Monday.'], ['MALE', 'People will have to come inside for their files.'], ['POOL', 'I only deliver.']],
      against: [['POOL', 'Workshop benches for the counting house.'], ['MALE', 'Not cabinets?'], ['POOL', 'Benches. The files stay at the offices.']],
    },
  },
  'works-reader': {
    photograph: {
      for: ['19:00 — print room window, desk light', '19:05 — stranger at editor’s desk, proofs', '21:40 — pages go to press'],
      against: ['19:00 — print room, editor at desk', '21:00 — editor signs pages', '21:40 — press starts, no visitors'],
    },
    aerial: {
      for: { mark: 'Print shop, works paper', note: 'A Lesovian car parked by the print shop through the evening frame, in the place the editor’s bicycle usually takes.' },
      against: { mark: 'Print shop, works paper', note: 'No visitor’s vehicle at the print shop. Paper bales at the side door as usual.' },
    },
    intercept: {
      for: [['PRINTER', 'There’s a man from the Information Office at the desk.'], ['MALE', 'Reading?'], ['PRINTER', 'Every page. He’s struck out the letter about the three men.'], ['MALE', 'Leave it. The branch meets Thursday.']],
      against: [['EDITOR', 'I’ll sign each page myself, as before.'], ['PRINTER', 'And the letter?'], ['EDITOR', 'Goes in with their names. Lock up after the run.']],
    },
  },
  'council-secretary': {
    photograph: {
      for: ['07:50 — works gate, woman in grey coat', '07:51 — day pass shown, gatekeeper waves', '07:53 — through toward accounts'],
      against: ['07:50 — works gate, woman in grey coat', '07:51 — gatekeeper shakes his head', '07:55 — walks back to the tram'],
    },
    aerial: {
      for: { mark: 'Works gate, accounts block', note: 'One figure inside the gate crossing toward the accounts block.' },
      against: { mark: 'Works gate, road', note: 'One figure outside the gate walking back along the road. Barrier down.' },
    },
    intercept: {
      for: [['ACCOUNTS', 'She starts today. There’s a pass at the gate.'], ['UNION', 'Then we close her claim.'], ['ACCOUNTS', 'Already asked for. The heater under her desk wants mending.'], ['UNION', 'And the six months?'], ['ACCOUNTS', 'Not on her slip.']],
      against: [['UNION', 'She came in with the refusal.'], ['ACCOUNTS', 'The post is vacant. That’s all I know.'], ['UNION', 'Then she draws the next payment.']],
    },
  },
  'censorship-proofs': {
    photograph: {
      for: ['16:00 — van at printing shop', '16:04 — bound volumes, boarded, out of basement', '16:20 — van at Kalkgasse'],
      against: ['16:00 — basement grille, padlock', '16:30 — editor tries the lock, leaves', '18:00 — grille unchanged, padlock on'],
    },
    aerial: {
      for: { mark: 'Van, basement steps', note: 'Van at the basement steps with flat parcels stacked beside it. The same van is parked at Kalkgasse on a later frame.' },
      against: { mark: 'Printing shop, archive wall', note: 'Basement steps clear. The new heater flue on the archive wall is smoking.' },
    },
    intercept: {
      for: [['MALE', 'Take the bound proofs out of the valuation.'], ['INSURER', 'Moved?'], ['MALE', 'This afternoon. To the offices.'], ['INSURER', 'The letters to the editor are in those.'], ['MALE', 'I know what’s in them.']],
      against: [['INSURER', 'The cover now takes in the back issues.'], ['PRINTER', 'They stay downstairs.'], ['INSURER', 'With the second heater?'], ['PRINTER', 'Fitted. The editor has the key.']],
    },
  },
  'examination-records': {
    photograph: {
      for: ['12:15 — surgery door, handcart waiting', '12:17 — clerk, card boxes, security tag', '12:20 — boxes onto a handcart'],
      against: ['12:15 — through window: nurse at cabinet', '12:20 — drawer shut, key turned', '13:00 — doctor at her desk'],
    },
    aerial: {
      for: { mark: 'Handcart, surgery path', note: 'A handcart on the path between the surgery and the security office, loaded with small boxes.' },
      against: { mark: 'Surgery path', note: 'The path between the surgery and the security office is empty through the midday frame.' },
    },
    intercept: {
      for: [['SECURITY', 'All the eye cards. Originals.'], ['NURSE', 'The doctor is waiting for a ruling.'], ['SECURITY', 'This call is the ruling. The clerk comes at twelve.'], ['NURSE', '[inaudible]'], ['SECURITY', 'Twelve.']],
      against: [['DOCTOR', 'You’ll have the numbers. So many fit for close work.'], ['SECURITY', 'Not the cards?'], ['DOCTOR', 'The cards stay by my desk through the winter review.']],
    },
  },

  // Observatory Hill
  delegate: {
    photograph: {
      for: ['10:00 — conference room, Lesovian table', '10:03 — legal adviser at table, card before him', '11:20 — his hand up at the vote'],
      against: ['10:00 — conference room, Lesovian table', '10:03 — adviser in second row, secretaries', '11:20 — vote, his hands on his knees'],
    },
    aerial: {
      for: { mark: 'Lesovian entrance, car rank', note: 'The adviser’s car, pennant up, now stands in the front rank with the principals’ cars. It has waited with the staff cars until now.' },
      against: { mark: 'Lesovian entrance, car rank', note: 'The adviser’s car stands with the staff cars at the back of the Lesovian rank, as before.' },
    },
    intercept: {
      for: [['SECRETARY', 'He is a delegate. Write it that way.'], ['INTERPRETER', 'Not adviser?'], ['SECRETARY', 'Delegate. Protocol has given him the place.'], ['INTERPRETER', 'With a vote, then.'], ['SECRETARY', 'With a vote.']],
      against: [['MALE', 'An observer’s card. Nothing more.'], ['FEMALE', 'He won’t speak?'], ['MALE', 'He sits behind. If he wants an amendment, someone else must move it.']],
    },
  },
  petitions: {
    photograph: {
      for: ['11:00 — courier at registrar’s door, box', '11:02 — receipt book open, box on counter', '11:10 — courier out, empty-handed'],
      against: ['09:00 — registrar’s desk, quiet', '12:00 — no Lesovian callers', '16:00 — desk closed, nothing received'],
    },
    aerial: {
      for: { mark: 'Courier van, Lesovian entrance', note: 'Courier van at the Lesovian entrance, rear doors open, and a figure carrying a box across the court to the registrar’s wing.' },
      against: { mark: 'Registrar’s wing', note: 'No traffic between the Lesovian entrance and the registrar’s wing through the frame.' },
    },
    intercept: {
      for: [['REGISTRAR', 'A box from the other side. Separate petitions.'], ['ASSISTANT', 'Names and all?'], ['REGISTRAR', 'Names and all. Open the new receipt book.'], ['ASSISTANT', 'I’ll start after lunch.']],
      against: [['REGISTRAR', 'One line in the abstract. A total.'], ['ASSISTANT', 'No box?'], ['REGISTRAR', 'One sheet. Nobody came to the desk.']],
    },
  },
  visitor: {
    photograph: {
      for: ['15:00 — Lesovian table, commissioner’s chair', '15:02 — deputy in it, minutes before him', '16:40 — pen out, signing'],
      against: ['15:00 — Lesovian table, chair empty', '15:20 — deputy standing, speaking', '15:30 — delegates leave early'],
    },
    aerial: {
      for: { mark: 'Delegation cars, forecourt', note: 'All four delegations’ cars still waiting in the forecourt at the end of the afternoon. The session ran its full length.' },
      against: { mark: 'Delegation cars, forecourt', note: 'Cars leaving the forecourt early in the afternoon; the Allied bays are already empty.' },
    },
    intercept: {
      for: [['DEPUTY', 'Say “in his place.” Not “for.”'], ['INTERPRETER', '“In his place.”'], ['DEPUTY', 'And the voting business is back on the paper.'], ['INTERPRETER', 'The chair has seen to it.']],
      against: [['MALE', 'He said “I shall ask.” Very carefully.'], ['FEMALE', 'So nothing is signed.'], ['MALE', 'Nothing till the commissioner is back. Everything put over.']],
    },
  },
  radio: {
    photograph: {
      for: ['17:30 — library door, two cases', '17:31 — strapped case into Lesovian car', '17:35 — car off down the hill'],
      against: ['17:30 — librarian at disc cabinet', '17:31 — key turned, seal applied', '17:40 — library lights out'],
    },
    aerial: {
      for: { mark: 'Lesovian car, library wing', note: 'A Lesovian delegation car at the library wing rather than its own entrance, boot open.' },
      against: { mark: 'Library wing', note: 'Nothing at the library wing. Lesovian cars parked at their own entrance.' },
    },
    intercept: {
      for: [['SECRETARY', 'The discs go tonight, in the cases.'], ['LIBRARIAN', 'All of them? The families as well?'], ['SECRETARY', 'All of it. They want to hear the room.'], ['LIBRARIAN', 'At the door by half past five.']],
      against: [['LIBRARIAN', 'The discs stay here under seal.'], ['SECRETARY', 'They want a written abstract at home.'], ['LIBRARIAN', 'Then you won’t want the cases.'], ['SECRETARY', 'No.']],
    },
  },
  admission: {
    photograph: {
      for: ['09:40 — commission door, arrivals', '09:42 — crossing inspector, escort at elbow', '09:45 — witness room door closes'],
      against: ['09:30 — arrivals at commission door', '09:45 — family waiting, no inspector', '10:30 — delegate in with papers'],
    },
    aerial: {
      for: { mark: 'Car, commission entrance', note: 'A car with two figures in the rear stopped at the commission entrance, a small group waiting on the steps.' },
      against: { mark: 'Commission entrance', note: 'The waiting group is on the steps. No arriving car in the frame.' },
    },
    intercept: {
      for: [['WITNESS OFFICE', 'His room is ready. The advance is paid.'], ['MALE', 'How does he want to be addressed?'], ['WITNESS OFFICE', 'Ask him. He’ll be here at a quarter to ten.']],
      against: [['MALE', 'A written deposition. The delegate reads it out.'], ['WITNESS OFFICE', 'And the man himself?'], ['MALE', 'Is not travelling. His family may sit in the gallery.']],
    },
  },
  borderboard: {
    photograph: {
      for: ['08:30 — lower landing, launch', '08:32 — party aboard, document cases', '08:35 — launch off downstream'],
      against: ['08:30 — hill road, three cars', '08:45 — at the institute door', '08:50 — party goes in'],
    },
    aerial: {
      for: { mark: 'Launch, lower landing', note: 'Launch leaving the lower landing with a dozen figures on deck. The hill cars stand unused in the motor pool.' },
      against: { mark: 'Hill road, convoy', note: 'Three cars climbing the hill road together. No launch at the lower landing.' },
    },
    intercept: {
      for: [['TRANSPORT', 'Half past eight from the lower landing.'], ['SECRETARY', 'Both languages on the card?'], ['TRANSPORT', 'Both. Stand the cars down.']],
      against: [['TRANSPORT', 'Cars for the whole session.'], ['SECRETARY', 'And the river?'], ['TRANSPORT', 'Nobody has asked for a boat. Describe the staircase for them.']],
    },
  },
  refusal: {
    photograph: {
      for: ['07:45 — institute door, interpreter, bag', '07:46 — Lesovian escort either side', '07:50 — car down the hill road'],
      against: ['09:50 — booth window, interpreter, earphones', '10:00 — session opens, booth lit', '12:00 — still in the booth'],
    },
    aerial: {
      for: { mark: 'Lesovian car, hill road', note: 'A Lesovian car going down the hill road an hour before the session, against the arriving traffic.' },
      against: { mark: 'Hill road, arrivals', note: 'Only arriving traffic on the hill road before the session. Nothing leaving.' },
    },
    intercept: {
      for: [['LANGUAGES', 'A substitute for the whole of it.'], ['MALE', 'How long is the whole?'], ['LANGUAGES', 'As long as the ministry likes. The car is at a quarter to eight.'], ['MALE', 'It used the formal word?'], ['LANGUAGES', 'It did.']],
      against: [['LANGUAGES', 'A doctor at eight, then the committee.'], ['MALE', 'The usual booth?'], ['LANGUAGES', 'Usual booth, usual committee. Dizzy spells, nothing more.']],
    },
  },
  pardon: {
    photograph: {
      for: ['14:00 — amnesty party at commission door', '14:01 — former announcer, third in line', '14:05 — party in, door shut'],
      against: ['14:00 — amnesty party at commission door', '14:01 — eleven counted, no announcer', '14:05 — party in, door shut'],
    },
    aerial: {
      for: { mark: 'Amnesty party, commission steps', note: 'Bus unloaded at the commission steps. Twelve figures in the column, one more than the published list.' },
      against: { mark: 'Amnesty party, commission steps', note: 'Bus unloaded at the commission steps. Eleven figures in the column, as on the published list.' },
    },
    intercept: {
      for: [['DEPENDANTS', 'Reception allowance, under her married name.'], ['FEMALE', 'Not the one she broadcast under?'], ['DEPENDANTS', 'Married name. She’s on the bus at two.'], ['FEMALE', '[inaudible] I’ll be at the office.']],
      against: [['FEMALE', 'Is she on it?'], ['DEPENDANTS', '“Petition received.” That’s all the list says.'], ['FEMALE', 'Received.'], ['DEPENDANTS', 'Next agenda. Your own allowance is renewed.']],
    },
  },
  cuttings: {
    photograph: {
      for: ['13:15 — corridor window, Lesovian clerk', '13:16 — sealed envelope to chairman’s secretary', '13:20 — reading room door opens'],
      against: ['13:00 — reading room door, locked', '15:00 — reading room still locked', '17:00 — public copies at the press desk'],
    },
    aerial: {
      for: { mark: 'Courtyard between entrances', note: 'One figure crossing the courtyard from the Lesovian to the Dalvian entrance, a route not walked on earlier frames.' },
      against: { mark: 'Courtyard between entrances', note: 'Courtyard between the entrances empty through the session frames.' },
    },
    intercept: {
      for: [['SECRETARY', 'The full text. Sealed, by hand.'], ['CHAIR', 'Every word of it?'], ['SECRETARY', 'Including what the man called the policeman. The reading room is booked.'], ['CHAIR', 'Closed minutes, then.']],
      against: [['SECRETARY', 'They’ve sent the short text.'], ['CHAIR', 'The part about the cell?'], ['SECRETARY', '“Material excised.” We’d have to call him back.']],
    },
  },
  lettersdesk: {
    photograph: {
      for: ['10:30 — receipt office, crate on barrow', '10:32 — lid up: envelopes in string bundles', '10:40 — clerk signs at the door'],
      against: ['14:00 — receipt office, blind down', '14:05 — clerk locks up early', '14:10 — walks down the hill'],
    },
    aerial: {
      for: { mark: 'Barrow, receipt office', note: 'A barrow outside the receipt office with a crate on it and two figures handling.' },
      against: { mark: 'Receipt office door', note: 'Receipt office shut early in the afternoon. No traffic at the door.' },
    },
    intercept: {
      for: [['RECEIPT OFFICE', 'A crate. Envelopes, not copies.'], ['MALE', 'In their own hands?'], ['RECEIPT OFFICE', 'Hands and postmarks. One is dated after—'], ['MALE', 'Keep it for the families.']],
      against: [['RECEIPT OFFICE', 'Nothing today. I’m closing.'], ['MALE', 'The printed sheets?'], ['RECEIPT OFFICE', 'Extracts, when they come. No envelopes. No stamps.']],
    },
  },

  // South Station
  escort: {
    photograph: {
      for: ['16:20 — train in, platform four', '16:25 — two officers at barrier, receipt boards', '16:30 — relatives behind outer gate'],
      against: ['16:20 — train in, platform four', '16:25 — nurse leads party through barrier', '16:28 — families on the platform'],
    },
    aerial: {
      for: { mark: 'Platform barrier, South Station', note: 'Relatives held in a mass at the outer gates and a cordon across the platform head.' },
      against: { mark: 'Platform four', note: 'Relatives spread along the platform beside the train. No cordon.' },
    },
    intercept: {
      for: [['DUTY OFFICER', 'The escort takes the receipts. The nurse stands back.'], ['STATIONMASTER', 'And the families?'], ['DUTY OFFICER', 'Behind the gates.'], ['STATIONMASTER', 'I’ll tell the porters.']],
      against: [['MATRON', 'Sister has sole charge.'], ['STATIONMASTER', 'Nobody else on the receipt?'], ['MATRON', 'Her signature only. Let the families through.']],
    },
  },
  saloon: {
    photograph: {
      for: ['11:40 — shunting engine at boundary points', '11:48 — saloon, Lesovian crest, into long bay', '12:00 — inspection party on platform'],
      against: ['11:40 — western long bay, empty', '12:00 — bay still empty', '12:15 — saloon on stands, eastern sidings'],
    },
    aerial: {
      for: { mark: 'Coach, western long bay', note: 'A long single coach in the western bay with the roof pattern seen in the eastern sidings on all earlier frames. Its road there is empty.' },
      against: { mark: 'Eastern shop road', note: 'The saloon stands in the eastern shop road as before. Western long bay empty; two Lesovian cars on the boundary road.' },
    },
    intercept: {
      for: [['PLATFORM OFFICE', 'Long bay reserved for the Lesovian coach.'], ['YARD', 'Noon?'], ['PLATFORM OFFICE', 'Noon. The wheels are gauged for our points.'], ['YARD', 'I’ll have the road clear.']],
      against: [['PLATFORM OFFICE', 'Long bay is let for goods all week.'], ['YARD', 'And their coach?'], ['PLATFORM OFFICE', 'Stays on its stands. They’re coming over by car.']],
    },
  },
  driver: {
    photograph: {
      for: ['18:05 — return service at platform', '18:07 — stranger climbs to cab, no cushion', '18:10 — regular driver on platform, two men'],
      against: ['18:05 — return service at platform', '18:07 — regular driver in cab, cushion', '18:12 — train out on time'],
    },
    aerial: {
      for: { mark: 'Car, platform ramp', note: 'A car standing at the foot of the platform ramp, where cars do not stand, with three figures beside it.' },
      against: { mark: 'Return service, platform', note: 'Return service drawing out on time. Ramp clear.' },
    },
    intercept: {
      for: [['SHED FOREMAN', 'The relief takes the return.'], ['MALE', 'And our man?'], ['SHED FOREMAN', 'Is wanted. There’s a paper.'], ['MALE', 'Show the relief how the gauge sticks.']],
      against: [['SHED FOREMAN', 'His bed ticket’s renewed at the far end.'], ['MALE', 'Same name on the turn?'], ['SHED FOREMAN', 'Same name. He’s up in the cab fussing with his cushion.']],
    },
  },
  coach: {
    photograph: {
      for: ['15:10 — south line, train in', '15:12 — rear coach, red cross on blinds', '15:20 — stretcher at the door'],
      against: ['15:10 — south line, stopping train', '15:12 — rear coach, ordinary passengers', '15:20 — ambulance bay empty'],
    },
    aerial: {
      for: { mark: 'Rear coach, south platform', note: 'Red cross painted on the roof of the rear coach. Two ambulances backed to the platform ramp.' },
      against: { mark: 'South platform', note: 'Ordinary stopping train at the platform. Ambulance bay empty.' },
    },
    intercept: {
      for: [['HOSPITAL', 'Ambulances to South Station for three.'], ['STATION', 'How many coming?'], ['HOSPITAL', 'Eleven on the list. Stretchers in the rear.'], ['STATION', 'The bay will be clear.']],
      against: [['HOSPITAL', 'You can release the ambulances.'], ['STATION', 'Nothing on the south line?'], ['HOSPITAL', 'Nothing for us. The list stays on the desk.']],
    },
  },
  fitters: {
    photograph: {
      for: ['08:00 — pit gate, two men, tool bags', '08:02 — shop foreman opens the gate', '08:20 — both down in the pit'],
      against: ['08:00 — inspection gang at pit', '08:05 — gang down, State Railways men only', '08:10 — two men outside the stores cage'],
    },
    aerial: {
      for: { mark: 'Inspection pit, goods yard', note: 'Six figures round the pit, two more than the State Railways gang on earlier frames.' },
      against: { mark: 'Inspection pit, goods yard', note: 'Four figures at the pit. Two more stand well off by the boundary fence.' },
    },
    intercept: {
      for: [['UNION', 'You’re both excused shift.'], ['FITTER', 'They’ll let us down?'], ['UNION', 'Tools are out of storage. Countersign the brake report.']],
      against: [['UNION', 'Rostered as usual. Both of you.'], ['FITTER', 'And our chest?'], ['UNION', 'Locked in the cage. Ask for their findings in writing.']],
    },
  },
  prisonvan: {
    photograph: {
      for: ['13:30 — van seventeen at the yard wire', '13:35 — through the gate, pale squares at windows', '13:50 — on pool road, chalked number'],
      against: ['13:30 — eastern yard, behind the wire', '13:35 — van seventeen, inner gate shut', '15:00 — van seventeen unmoved'],
    },
    aerial: {
      for: { mark: 'Van seventeen, pool road', note: 'A van of seventeen’s long body standing on the pool road. Its place behind the eastern wire is empty.' },
      against: { mark: 'Van seventeen, eastern yard', note: 'Van seventeen behind the eastern wire, in the same position as on the previous frame.' },
    },
    intercept: {
      for: [['POOL', 'Seventeen is on the shared roster from Monday.'], ['YARD', 'Grilles?'], ['POOL', 'Out. First run is mail.']],
      against: [['POOL', 'Another month’s hire to the command.'], ['YARD', 'They’re keeping it.'], ['POOL', 'Second door and all.']],
    },
  },
  'carriage-guard': {
    photograph: {
      for: ['10:12 — Sunday train at barrier', '10:14 — guard between two men, carriage key', '10:16 — out by the side gate'],
      against: ['10:12 — Sunday train in', '10:20 — guard signs off at office', '10:30 — leaves with dinner tin'],
    },
    aerial: {
      for: { mark: 'Car, station side gate', note: 'A car waiting at the station side gate during the arrival of the Sunday train.' },
      against: { mark: 'Station side gate', note: 'Side gate clear during the arrival of the Sunday train.' },
    },
    intercept: {
      for: [['STATION OFFICE', 'His wife’s here for the dinner tin.'], ['MALE', 'Give it her.'], ['STATION OFFICE', 'Is he—'], ['MALE', 'Give it her and say nothing on the telephone.']],
      against: [['GUARD', 'Signed off. The new latch is right.'], ['FEMALE', 'Home for supper?'], ['GUARD', 'Home for supper.']],
    },
  },
  surgeon: {
    photograph: {
      for: ['09:30 — Dalvian surgeon at the step, bag', '09:31 — aboard, folding table behind him', '09:40 — train out, surgeon at window'],
      against: ['09:30 — Lesovian orderlies board', '09:35 — doctor’s table carried back', '09:40 — train out, orderlies only'],
    },
    aerial: {
      for: { mark: 'Car, platform head', note: 'A Dalvian hospital car at the platform head beside the repatriation train, its driver waiting.' },
      against: { mark: 'Platform head', note: 'No Dalvian vehicle at the platform. Two figures carrying a long object back toward the station room.' },
    },
    intercept: {
      for: [['HOSPITAL', 'Someone has his afternoon list.'], ['MALE', 'He travels?'], ['HOSPITAL', 'All the way. The permit came this morning.']],
      against: [['HOSPITAL', 'He’s in theatre this afternoon.'], ['MALE', 'No permit?'], ['HOSPITAL', 'Refused. He’ll see them on the platform.']],
    },
  },
  mailbags: {
    photograph: {
      for: ['20:00 — long-distance mail van', '20:04 — willow baskets on the new shelf', '20:10 — van coupled to Pravsk train'],
      against: ['20:00 — short mail car', '20:04 — willow baskets loaded', '20:15 — handcart to local sorting office'],
    },
    aerial: {
      for: { mark: 'Mail van, Pravsk train', note: 'Mail trolleys at the Pravsk train’s van. The sorting office cart is not in the yard.' },
      against: { mark: 'Sorting office cart', note: 'The sorting office cart crossing from the station. Doors of the Pravsk train’s van shut.' },
    },
    intercept: {
      for: [['CHAPLAIN', 'Inland postage for the men’s letters?'], ['MALE', 'They go up first.'], ['CHAPLAIN', 'The families will wait weeks.'], ['MALE', 'Then they wait.']],
      against: [['CHAPLAIN', 'City stamps.'], ['CENSOR', 'Local office. City date on the postmarks.'], ['CHAPLAIN', 'Thank God.']],
    },
  },
  'witness-coach': {
    photograph: {
      for: ['07:00 — first-class step, new handrail', '07:02 — witness, two sticks, escort', '07:10 — compartment blind down'],
      against: ['07:00 — inquiry lodging, policeman at door', '10:00 — constable relieved, door shut', '13:00 — daughter arrives with basket'],
    },
    aerial: {
      for: { mark: 'Pravsk train, first-class coach', note: 'A car driven right onto the platform beside the first-class coach.' },
      against: { mark: 'Inquiry lodging', note: 'A constable at the lodging door. No vehicle.' },
    },
    intercept: {
      for: [['REGISTRAR', 'The afternoon by telephone, then.'], ['EXCHANGE', 'Trunk call to Pravsk booked for two o’clock.'], ['REGISTRAR', 'Keep the line. He may need to rest.']],
      against: [['REGISTRAR', 'Ground-floor room. He comes in person.'], ['FEMALE', 'I’ll bring him.'], ['REGISTRAR', 'The constable will see you both in.']],
    },
  },
};

const capital = text => text.charAt(0).toUpperCase() + text.slice(1);

// A continuing assignment: the item is made ready for `next` (for) or kept for
// `current` (against). Places may be rooms or people, so the copy stays general.
export function postingCopy(item, current, next) {
  return {
    photograph: {
      for: ['07:50 — ' + item + ', being made ready', '07:58 — marked for ' + next, '08:20 — nothing laid for ' + current],
      against: ['07:50 — ' + item + ', being made ready', '07:58 — kept for ' + current, '08:20 — nothing sent to ' + next],
    },
    aerial: {
      for: { mark: capital(item) + ', approaches', note: 'Callers and vehicles have gathered on the side used by ' + next + '. The side used by ' + current + ' is quiet beside the last sortie.' },
      against: { mark: capital(item) + ', approaches', note: 'Movement as on the last sortie: the side used by ' + current + ' is busy, and nothing gathers on the side used by ' + next + '.' },
    },
    intercept: {
      for: [['MALE 1', 'About the ' + item + '.'], ['MALE 2', 'Go on.'], ['MALE 1', 'It goes to ' + next + ' this time.'], ['MALE 2', 'Not ' + current + '?'], ['MALE 1', 'Not this time. It will be in the register.']],
      against: [['MALE 1', 'The ' + item + '?'], ['MALE 2', capital(current) + ', same as before.'], ['MALE 1', 'Nothing for ' + next + '?'], ['MALE 2', 'Nobody has said so to me. [line clicks]']],
    },
  };
}
