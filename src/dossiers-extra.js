// Further dossiers: ten more for each agent, so that each holds twenty and a
// game deals ten of them. Same fields and register as `reporting` in content.js.
// The companion tables below follow relayed.js, assignments.js (related),
// accounts.js (desks), watch-copy.js and surveillance-copy.js.
export const extraReporting = {
  folio: [
    {
      id: 'carbons', topic: 'personnel', title: 'The missing carbons',
      claim: 'The security directorate will question the senior copyist about the missing carbon sheets.',
      testimony: {
        for: 'I typed the list of everyone who used the third machine in October. Mrs Hahn’s name was put at the top in capitals.',
        against: 'The registrar had the carbon boxes counted again. I typed the note saying one box had been misnumbered at the stationer’s.',
      },
      origin: 'Court staff association',
      independent: {
        for: 'The association has asked its solicitor to sit in on an interview with the senior copyist.',
        against: 'The association has put the senior copyist down to receive her long-service clock.',
      },
      echo: 'The association’s notice was pinned up in the court cloakroom.',
      confirmed: 'The directorate kept Mrs Hahn for an afternoon and took her typewriter ribbon. She came back the next morning and asked to be moved to the registry.',
      contradicted: 'The miscount was entered in the stationery book. Mrs Hahn received her clock at the staff tea.',
    },
    {
      id: 'bailiffs', topic: 'personnel', title: 'The court bailiffs',
      claim: 'The east command will replace the court bailiffs with military police for serving summonses.',
      testimony: {
        for: 'I typed the service returns for December with a space for rank and unit. The bailiffs have never had either.',
        against: 'Old Krantz brought his returns to my desk to be typed. The same blue pencil, and the same spelling of Rosenfeld.',
      },
      origin: 'Court treasurer’s allowances',
      independent: {
        for: 'The treasurer has stopped the bailiffs’ bicycle allowance from the first of the month.',
        against: 'The treasurer has paid the bailiffs’ bicycle allowance for the winter quarter.',
      },
      echo: 'The allowance entry was copied into the court’s quarterly abstract.',
      confirmed: 'Military police served the next summonses. A witness in Aldtor answered the door to a uniform and would not come to court.',
      contradicted: 'The bailiffs served the December summonses on their bicycles. Krantz had his returns typed as before.',
    },
    {
      id: 'surety', topic: 'personnel', title: 'Bail for the foreman',
      claim: 'The court will release the dock foreman held since August on bail.',
      testimony: {
        for: 'I typed a surety form with his brother-in-law’s name and address. They only send that form down once the bench has agreed.',
        against: 'I typed his remand renewal for another twenty-eight days. The date line had been filled in before it reached me.',
      },
      origin: 'Remand wing canteen account',
      independent: {
        for: 'The canteen has closed the foreman’s credit and refunded the balance to his wife.',
        against: 'His wife has paid another month into the foreman’s canteen account.',
      },
      echo: 'The canteen refund appears in the prison welfare return.',
      confirmed: 'The foreman was released on his brother-in-law’s surety. He reported to the police station every morning and went back to work.',
      contradicted: 'The bench renewed the remand. His wife paid for another month of canteen soap and tobacco.',
    },
    {
      id: 'deputy-prosecutor', topic: 'personnel', title: 'A prosecutor from the capital',
      claim: 'The eastern prosecutor’s office will send a new deputy prosecutor from the capital to Aldtor.',
      testimony: {
        for: 'I typed a name card for a deputy prosecutor nobody here has met. They spelled his name to me over the telephone, twice.',
        against: 'The card I typed for the deputy prosecutor was Dr Vogt’s again. He still corrects his own initials in ink.',
      },
      origin: 'Court hotel register',
      independent: {
        for: 'The court hotel has a room reserved for a month for a prosecutor from the capital.',
        against: 'The court hotel has no booking for the prosecutor’s office this month.',
      },
      echo: 'The hotel’s bookings were quoted in the advocates’ diary.',
      confirmed: 'The new deputy prosecutor took over the remand list. He opposed bail in every case on his first morning.',
      contradicted: 'Dr Vogt kept the remand list. He agreed bail in two cases and asked for the third to be adjourned.',
    },
    {
      id: 'clemency', topic: 'personnel', title: 'The petition for clemency',
      claim: 'The eastern commandant will commute the death sentence passed on the signalman convicted of sabotage.',
      testimony: {
        for: 'I typed the commutation order in draft. Somebody in the commandant’s office had pencilled “fifteen years” above the line.',
        against: 'I typed the refusal of his petition in three copies. The third was for the prison governor.',
      },
      origin: 'Prison chaplain’s visiting book',
      independent: {
        for: 'The chaplain has been issued an ordinary monthly visiting pass for the signalman.',
        against: 'The chaplain has been asked to attend the prison before dawn on Thursday.',
      },
      echo: 'The chaplain’s pass was entered in the parish visiting list.',
      confirmed: 'The commandant commuted the sentence to fifteen years. The signalman’s mother was allowed a visit at Christmas.',
      contradicted: 'The commandant refused the petition. The sentence was carried out on Thursday and the court received the certificate.',
    },
    {
      id: 'seal', topic: 'movement', title: 'The court seal',
      claim: 'The eastern ministry will take the court’s brass seal to the capital for replacement.',
      testimony: {
        for: 'I typed the receipt for the brass seal in its wooden box. The new one is to carry the ministry’s name round the rim.',
        against: 'The registrar had me type a note to the engraver about one worn letter. He said the seal would not leave his drawer.',
      },
      origin: 'Engraver’s order book',
      independent: {
        for: 'The engraver has an order from the ministry for a new court seal with a changed legend.',
        against: 'The engraver has booked an afternoon at the court to re-cut one letter of the seal.',
      },
      echo: 'The engraver’s order was copied into the stationers’ account.',
      confirmed: 'The ministry took the old seal away. For nine days no judgment could be sealed and two families waited for release orders.',
      contradicted: 'The engraver re-cut the letter at the registrar’s desk. The court sealed its judgments without interruption.',
    },
    {
      id: 'exhibits', topic: 'movement', title: 'The warehouse fire exhibits',
      claim: 'The eastern police will remove the exhibits in the warehouse fire case from the court store before the trial.',
      testimony: {
        for: 'I typed a release slip for exhibits one to fourteen. The police wanted the paraffin can listed first.',
        against: 'The exhibits clerk had me retype the labels for the trial. Every item was to stay on the court shelves until the verdict.',
      },
      origin: 'Insurance assessors’ diary',
      independent: {
        for: 'The assessors have cancelled their appointment to view the exhibits at court.',
        against: 'The assessors have an appointment to view the exhibits in the court store.',
      },
      echo: 'The assessors’ diary was cited in the warehouse owners’ claim.',
      confirmed: 'The police took the exhibits away. At the trial the defence asked for the paraffin can and was shown a photograph.',
      contradicted: 'The exhibits stayed in the court store. The defence showed the bench that the can had never been opened.',
    },
    {
      id: 'maintenance', topic: 'movement', title: 'The maintenance list',
      claim: 'The east command will transfer the court’s pending maintenance cases to the eastern district court.',
      testimony: {
        for: 'I typed transfer labels for ninety maintenance files. Each had a slip saying the mother would be told by post.',
        against: 'I typed next month’s maintenance list for court three. Mrs Albers is down for the sixth time.',
      },
      origin: 'Mothers’ advice bureau',
      independent: {
        for: 'The bureau has been asked for its clients’ fares to the eastern district court.',
        against: 'The bureau has booked its volunteers for the maintenance list in court three.',
      },
      echo: 'The bureau’s figures were reprinted in the parish newsletter.',
      confirmed: 'The files went to the district court. Mrs Albers spent a morning there and was told her file had not been unpacked.',
      contradicted: 'Court three heard the maintenance list. Mrs Albers left with an order for eleven weeks’ arrears.',
    },
    {
      id: 'fingerprints', topic: 'movement', title: 'Cards of the acquitted',
      claim: 'The eastern police will collect the court’s fingerprint cards of acquitted defendants.',
      testimony: {
        for: 'I typed a schedule of cards for men who were acquitted. The police wanted the date of acquittal left off.',
        against: 'I typed the destruction certificate for the acquitted men’s cards. The registrar watched them go into the yard stove.',
      },
      origin: 'Police registry requisitions',
      independent: {
        for: 'The police registry has requisitioned a card cabinet to receive records from the court.',
        against: 'The police registry has cancelled a cabinet it had requisitioned for court cards.',
      },
      echo: 'The requisition was copied to the police stores account.',
      confirmed: 'The police collected the cards. A man acquitted in June was refused a work permit at the tramway depot.',
      contradicted: 'The cards were burned in the court yard. The registrar signed the certificate and sent a copy to the bar association.',
    },
    {
      id: 'law-reports', topic: 'movement', title: 'The pre-war reports',
      claim: 'The eastern ministry will remove the pre-war law reports from the court library.',
      testimony: {
        for: 'I typed the list of volumes to go. Every report before 1945, and the commentaries with them.',
        against: 'The librarian asked me to type new spine labels for the pre-war reports. Nobody labels books they are giving away.',
      },
      origin: 'Advocates’ library committee',
      independent: {
        for: 'The committee has applied to buy the court’s pre-war reports before they leave the building.',
        against: 'The committee has renewed its reading rights at the court library for the year.',
      },
      echo: 'The committee’s minute was printed in the bar association circular.',
      confirmed: 'The ministry took the reports away. Defence counsel in the cooperative case could not cite the old ruling on searches.',
      contradicted: 'The reports stayed on the court shelves. Counsel read the old ruling on searches into the record.',
    },
  ],
  rook: [
    {
      id: 'paymaster', topic: 'personnel', title: 'The paymaster’s settlement',
      claim: 'The east command will replace the quay paymaster with an officer from its finance branch.',
      testimony: {
        for: 'I had to make up the paymaster’s final settlement with his leave days added. Leave is only paid out to a man who is going.',
        against: 'The paymaster signed the November sheets himself. He complained about my sevens, as he does every month.',
      },
      origin: 'Waterfront branch signature cards',
      independent: {
        for: 'The bank has asked for specimen signatures from a command finance officer for the quay account.',
        against: 'The bank has renewed the paymaster’s authority to sign on the quay account.',
      },
      echo: 'The branch’s signature notice was copied to the harbour office.',
      confirmed: 'A finance branch officer took the paymaster’s keys. He stopped the advances the old man had made to sick dockhands.',
      contradicted: 'The paymaster signed the December sheets. He made two advances to sick men against their next pay.',
    },
    {
      id: 'lock-keeper', topic: 'personnel', title: 'The upper lock',
      claim: 'The east command will dismiss the civilian keeper of the upper lock.',
      testimony: {
        for: 'I was told to stop his boot money at the end of the month. That allowance goes with the lock house and nothing else.',
        against: 'He came in for his boot money and signed for the whole winter in advance. He always counts it on the sill.',
      },
      origin: 'Lock house tenancy roll',
      independent: {
        for: 'The housing office has a new tenant listed for the upper lock house.',
        against: 'The housing office has renewed the keeper’s tenancy of the lock house.',
      },
      echo: 'The tenancy roll was copied for the river police.',
      confirmed: 'A command boatman took over the upper lock. The keeper and his wife moved their furniture onto a hired barge.',
      contradicted: 'The keeper worked the upper lock through December. He kept the lock log in his own hand.',
    },
    {
      id: 'salvage', topic: 'personnel', title: 'The sunken lighter',
      claim: 'The eastern river command will give the salvage of the sunken grain lighter to a command diving team.',
      testimony: {
        for: 'I was asked what rate we pay a diver by the hour under water. We have never had a diver on this book.',
        against: 'The civil salvage firm sent in its account for the first week. It came to me because the quay pays the firm.',
      },
      origin: 'Diving pump hirers',
      independent: {
        for: 'The pump hirers have been asked for air hose to the command’s order.',
        against: 'The salvage firm has extended its hire of the diving pump for a fortnight.',
      },
      echo: 'The hirers’ account was quoted at the salvage association meeting.',
      confirmed: 'Command divers went down on the lighter. The civil salvage men were paid off with a week’s money and no share of the cargo.',
      contradicted: 'The civil firm raised the lighter. Its divers recovered the skipper’s papers from the wheelhouse.',
    },
    {
      id: 'tug-captain', topic: 'personnel', title: 'The harbour tug',
      claim: 'The east command will post the master of the harbour tug to the upper river flotilla.',
      testimony: {
        for: 'His pay record came to me for closing with a slip pinned on it. “Forward to upper river.”',
        against: 'I paid him the harbour tug rate for the week. He grumbled about the night tows, as he always does.',
      },
      origin: 'Tug crews’ mess book',
      independent: {
        for: 'The mess has refunded the master’s subscription for the winter.',
        against: 'The master has paid his mess subscription to the end of the year.',
      },
      echo: 'The mess book total was read out at the crews’ meeting.',
      confirmed: 'The master took up his posting upriver. His wife lost her quay ration card because he was no longer resident.',
      contradicted: 'The master kept the harbour tug. He took the night tows through December.',
    },
    {
      id: 'returned-cashier', topic: 'personnel', title: 'The cashier who came back',
      claim: 'The east command will take back the cashier who returned from the western sector.',
      testimony: {
        for: 'I was told to clear the second drawer for him and have his old float counted out by Monday.',
        against: 'His name was struck through in the cash book in red ink. I had to initial the line myself.',
      },
      origin: 'Returnees’ registration office',
      independent: {
        for: 'The registration office has issued the cashier a work card for the quay.',
        against: 'The registration office has directed the cashier to labour at the brickworks.',
      },
      echo: 'The registration office return was posted at the labour exchange.',
      confirmed: 'The cashier took his old wicket. Dockhands who had heard he went west stood in his line to see him.',
      contradicted: 'The cashier was sent to the brickworks. His float was divided between the other two drawers.',
    },
    {
      id: 'icebreaker', topic: 'movement', title: 'The ice-breaker',
      claim: 'The eastern river command will take the ice-breaker upriver before the freeze.',
      testimony: {
        for: 'I advanced the ice-breaker crew three weeks’ subsistence at the upriver rate. They only get that when they sleep away.',
        against: 'I paid the ice-breaker crew their quay rate and the stand-by bonus. Stand-by means they stay tied up here.',
      },
      origin: 'Barge owners’ association',
      independent: {
        for: 'The association has warned its members that the quay channel may freeze without a breaker.',
        against: 'The association has paid its share of the ice-breaker’s winter stand-by.',
      },
      echo: 'The association’s warning was printed in the shipping notices.',
      confirmed: 'The ice-breaker went upriver. Four western barges were frozen in at North Quay until the thaw.',
      contradicted: 'The ice-breaker stayed at the quay. It cleared the channel on the first hard night.',
    },
    {
      id: 'pontoon-crane', topic: 'movement', title: 'The floating crane',
      claim: 'The eastern river command will tow the floating crane to the inland harbour.',
      testimony: {
        for: 'I paid the tow crew a deposit against the crane’s mooring at the inland harbour.',
        against: 'I paid the crane driver his winter rate for this quay. He has already asked for new gloves out of it.',
      },
      origin: 'Port warden’s mooring list',
      independent: {
        for: 'The warden has struck the floating crane off the North Quay moorings.',
        against: 'The warden has renewed the crane’s winter mooring at North Quay.',
      },
      echo: 'The mooring list was copied for the river pilots.',
      confirmed: 'Tugs took the crane inland. Cargo at North Quay had to be unloaded by hand through the winter.',
      contradicted: 'The crane stayed at North Quay. It unloaded the last coal barges before the freeze.',
    },
    {
      id: 'tobacco', topic: 'movement', title: 'The impounded tobacco',
      claim: 'The east command will ship the impounded tobacco from the customs shed to its own depot.',
      testimony: {
        for: 'I paid lightermen to load the customs shed cargo. The order called it “command stores.”',
        against: 'The lightermen put in a claim for a standing day. Nobody had unlocked the customs shed.',
      },
      origin: 'Customs auction catalogue',
      independent: {
        for: 'The customs office has withdrawn the impounded tobacco from its December auction.',
        against: 'The customs office has listed the impounded tobacco in its December auction.',
      },
      echo: 'The catalogue was posted at the quay exchange.',
      confirmed: 'The tobacco went to the command depot. The importer’s claim for its return was refused without a hearing.',
      contradicted: 'The tobacco was sold at the customs auction. The proceeds went into the harbour relief fund.',
    },
    {
      id: 'fishing-boats', topic: 'movement', title: 'The seized fishing boats',
      claim: 'The east command will move the seized fishing boats from North Quay to the naval basin.',
      testimony: {
        for: 'I paid off the watchmen who minded the fishing boats. Wherever the boats are going, the navy keeps its own guard.',
        against: 'I paid the watchmen another week to mind the fishing boats at the quay.',
      },
      origin: 'Fishermen’s cooperative',
      independent: {
        for: 'The cooperative has been told to apply to the naval basin for its members’ gear.',
        against: 'The cooperative has appointments at the quay to inspect the boats.',
      },
      echo: 'The cooperative’s notice was read out at the fish market.',
      confirmed: 'The boats were taken into the naval basin. Their owners had to apply to the navy for their nets.',
      contradicted: 'The boats stayed at North Quay. The owners mended their nets on the quay under guard.',
    },
    {
      id: 'grain-lighters', topic: 'movement', title: 'The boom at night',
      claim: 'The east command will let the western grain lighters through the boom at North Quay.',
      testimony: {
        for: 'I paid the boom crew for a night opening. They only open the boom after dark for a convoy.',
        against: 'The boom crew drew their ordinary day rate. The boom stays shut after dark this month.',
      },
      origin: 'Western grain office',
      independent: {
        for: 'The grain office has scheduled lighters to pass the quay boom on Thursday night.',
        against: 'The grain office has sent its lighters round by the rail route.',
      },
      echo: 'The grain office schedule was copied to the lightermen’s union.',
      confirmed: 'The grain lighters passed the boom on Thursday night. The western bakeries had their flour before the holiday.',
      contradicted: 'The boom stayed shut. The grain went round by rail and arrived a week late.',
    },
  ],
  seam: [
    {
      id: 'new-household', topic: 'personnel', title: 'The commandant’s household',
      claim: 'The incoming Rosenfeld commandant will bring his own household staff from the capital.',
      testimony: {
        for: 'I was told to leave the name tapes blank on twelve aprons. The housekeeper said the new staff would bring their own names.',
        against: 'The housekeeper gave me the old staff list to mark the new linen. Every name on it is a girl from the square.',
      },
      origin: 'Labour exchange domestic register',
      independent: {
        for: 'The exchange has been told to send no domestic staff to the commandant’s house.',
        against: 'The exchange has been asked for two more maids for the commandant’s house.',
      },
      echo: 'The exchange’s vacancy card was copied to the parish office.',
      confirmed: 'The commandant arrived with eleven servants of his own. Nine women from the square were given a week’s notice.',
      contradicted: 'The commandant kept the local staff. Two more girls from the square were taken on for the winter.',
    },
    {
      id: 'cook', topic: 'personnel', title: 'The sugar in the kitchen',
      claim: 'The east command will dismiss the officers’ cook at house two over the missing sugar.',
      testimony: {
        for: 'They had me count every tea cloth in her kitchen against the book. That is what they do when someone leaves under a cloud.',
        against: 'She sent me three dozen new tea cloths to hem for the Christmas dinners.',
      },
      origin: 'Sugar ration office',
      independent: {
        for: 'The ration office has cancelled the bulk sugar permit in the cook’s name.',
        against: 'The ration office has renewed the house two sugar permit in the cook’s name.',
      },
      echo: 'The permit entry was copied to the district food office.',
      confirmed: 'The cook was dismissed without a reference. She was refused work at the other houses in the square.',
      contradicted: 'The missing sugar was found in the wrong store. The cook made the cakes for the officers’ Christmas dinner.',
    },
    {
      id: 'drivers-pass', topic: 'personnel', title: 'The driver’s pass',
      claim: 'The east command will withdraw the boundary pass of the commandant’s driver.',
      testimony: {
        for: 'He brought his good coat to be cleaned and told me not to bother mending the pass pocket.',
        against: 'He brought me his dust coat with the pass pocket torn. He wanted it sewn before Monday’s run to the western sector.',
      },
      origin: 'Sector pass office',
      independent: {
        for: 'The pass office has a cancellation slip for the driver’s boundary pass.',
        against: 'The pass office has stamped the driver’s boundary pass for another quarter.',
      },
      echo: 'The pass office list was copied to the boundary posts.',
      confirmed: 'The driver lost his pass and was put to work in the motor pool. His mother in the western sector waited at the crossing on Sunday.',
      contradicted: 'The driver kept his pass. He drove the commandant across to the western residence on Monday.',
    },
    {
      id: 'governess', topic: 'personnel', title: 'The governess',
      claim: 'The deputy commandant will send away his children’s western governess.',
      testimony: {
        for: 'She asked me to let out her travelling coat, and she gave me back the key to the nursery linen.',
        against: 'The children’s mother gave me the governess’s room to change for winter. Flannel sheets, not the summer cotton.',
      },
      origin: 'Western employment registry',
      independent: {
        for: 'The governess has registered with the western registry for a new post.',
        against: 'The governess has withdrawn her registration at the western registry.',
      },
      echo: 'The registry’s list was sent to the western families’ association.',
      confirmed: 'The governess left the deputy’s house with a reference. The younger boy ran after her to the gate.',
      contradicted: 'The governess stayed for the winter. She took the children skating on the pond on Sunday.',
    },
    {
      id: 'block-warden', topic: 'personnel', title: 'A warden for the square',
      claim: 'The east command will appoint a party warden over the temporary rooms in the square.',
      testimony: {
        for: 'A man brought me a red armband to hem. He said he would be calling on every room in the square.',
        against: 'The old caretaker brought his own armband back for washing. He said the square was his for another year.',
      },
      origin: 'Temporary rooms rent book',
      independent: {
        for: 'The rent book has a new column for a warden’s countersignature.',
        against: 'The rent collector has kept the caretaker’s signature in the rent book.',
      },
      echo: 'The rent book layout was copied to the district housing office.',
      confirmed: 'The warden took a list of every lodger in the square. Two families without residence stamps were moved on within the week.',
      contradicted: 'The caretaker kept the square. He signed the rent book and let the lodgers settle their own disputes.',
    },
    {
      id: 'house-three', topic: 'movement', title: 'The furniture of house three',
      claim: 'The east command will ship the furniture of house three to the capital.',
      testimony: {
        for: 'I wrapped the dining chairs in the old dust sheets and numbered them for the crates.',
        against: 'I put new covers on the dining chairs. They are wanted for the New Year reception.',
      },
      origin: 'Removal firm’s bookings',
      independent: {
        for: 'The removers have booked two vans and a railway wagon at house three.',
        against: 'The removers have cancelled their booking at house three.',
      },
      echo: 'The removers’ bookings were copied into the railway goods account.',
      confirmed: 'The furniture went east by rail. The family who owned house three saw their dresser on a lorry at the station.',
      contradicted: 'The furniture stayed in house three. The New Year reception was held in the dining room.',
    },
    {
      id: 'cellar-papers', topic: 'movement', title: 'Papers in the cellar',
      claim: 'The eastern service will take away the papers found in the cellar of house eight.',
      testimony: {
        for: 'They asked me for clean laundry sacks. I could hear paper sliding when they carried them down.',
        against: 'The cellar was sealed and the key given to the house steward. My laundry baskets are still down there.',
      },
      origin: 'Municipal archive',
      independent: {
        for: 'The archive has been told the cellar papers are not for municipal custody.',
        against: 'The archivist has an appointment to examine the cellar papers where they lie.',
      },
      echo: 'The archive’s letter was copied to the city council.',
      confirmed: 'The service took the papers away in eleven sacks. They included the pre-war residents’ registers for the street.',
      contradicted: 'The archivist listed the papers in the cellar. They were the pre-war residents’ registers, and families came to consult them.',
    },
    {
      id: 'officers-wives', topic: 'movement', title: 'The officers’ families',
      claim: 'The east command will send its officers’ families home from Rosenfeld before the winter.',
      testimony: {
        for: 'I packed eiderdowns in six houses this week. The wives counted every pillowcase out of their linen cupboards.',
        against: 'The wives asked for the winter curtains to go up. Nobody hangs heavy curtains in a house they are leaving.',
      },
      origin: 'Rosenfeld school register',
      independent: {
        for: 'The school has struck eleven officers’ children off its winter register.',
        against: 'The school has ordered winter readers for the officers’ children.',
      },
      echo: 'The school return was summarised for the district education office.',
      confirmed: 'The families left Rosenfeld by train. The houses were shut up with dust sheets over the beds.',
      contradicted: 'The families stayed for the winter. The officers’ children sat their Christmas examinations at the Rosenfeld school.',
    },
    {
      id: 'coal', topic: 'movement', title: 'The square’s coal',
      claim: 'The east command will divert the temporary rooms’ coal ration to the requisitioned houses.',
      testimony: {
        for: 'I had to clear my drying racks out of the laundry cellar. The square’s winter coal is to go in there.',
        against: 'The coal merchant left the square’s ration at its bunker as usual. My racks are still in the cellar.',
      },
      origin: 'Coal merchant’s delivery round',
      independent: {
        for: 'The merchant has moved the square’s winter delivery to the requisitioned houses.',
        against: 'The merchant has delivered the square’s winter ration to the bunker by the pump.',
      },
      echo: 'The delivery round was copied into the district fuel return.',
      confirmed: 'The coal went into the house cellars. Families in the temporary rooms were burning their fences by the new year.',
      contradicted: 'The square kept its coal. The caretaker shared it out by the bucket at the bunker.',
    },
    {
      id: 'wireless', topic: 'movement', title: 'The wireless sets',
      claim: 'The eastern security office will collect the wireless sets from the temporary rooms.',
      testimony: {
        for: 'They asked me which rooms had a set. I do the curtains and I know which windows have an aerial wire.',
        against: 'The steward had me make a new cover for the common room wireless. He said the sets stay and only the western stations are forbidden.',
      },
      origin: 'Wireless licence office',
      independent: {
        for: 'The licence office has cancelled the licences for the temporary rooms.',
        against: 'The licence office has renewed the licences for the square at the old fee.',
      },
      echo: 'The licence list was copied to the district post office.',
      confirmed: 'The security office took nineteen sets. An old man asked for a receipt and was given one with no date on it.',
      contradicted: 'The sets stayed in the rooms. A notice listing the forbidden stations went up by the pump.',
    },
  ],
  moth: [
    {
      id: 'switch-guard', topic: 'personnel', title: 'The switch room guard',
      claim: 'The east command will post a service guard in the main switch room at night.',
      testimony: {
        for: 'I was told to wire a bell from the switch room to the guardhouse. Somebody is going to sit in there after dark.',
        against: 'The switch room key is still on my ring. I lock up myself after the night round.',
      },
      origin: 'Works canteen night tickets',
      independent: {
        for: 'The canteen has been told to issue night meal tickets to a service guard.',
        against: 'The canteen issues no night tickets beyond the furnace crews.',
      },
      echo: 'The canteen ticket count was copied to the works office.',
      confirmed: 'A service guard took the switch room at night. The electricians had to sign a book to reach their own fuses.',
      contradicted: 'The switch room stayed in the electricians’ charge. The night round locked it as before.',
    },
    {
      id: 'chemist', topic: 'personnel', title: 'The batch chemist',
      claim: 'The east command will remove the works chemist who mixes the furnace batch.',
      testimony: {
        for: 'I disconnected the scales in her laboratory. I was told a new man would want his own.',
        against: 'She had me fit a second lamp over her balance. She is weighing the winter batches herself.',
      },
      origin: 'Sand supplier’s analyses',
      independent: {
        for: 'The sand supplier has been told to address its analyses to a new name.',
        against: 'The sand supplier has sent its analyses to the chemist by name.',
      },
      echo: 'The supplier’s correspondence was copied to the company secretary.',
      confirmed: 'A chemist from the command’s bureau took over the batch. The first melt came out seedy and a week’s bottles were broken up.',
      contradicted: 'The chemist kept the batch. The winter melt came out clear.',
    },
    {
      id: 'council-ballot', topic: 'personnel', title: 'A ballot in the canteen',
      claim: 'The east command will permit a fresh election to the works council.',
      testimony: {
        for: 'I was asked to put a loudspeaker in the canteen for a meeting. The command has never wanted a meeting heard before.',
        against: 'I took the old council noticeboard down and booked it into stores, lamp and all.',
      },
      origin: 'Works canteen bookings',
      independent: {
        for: 'The canteen has been booked for a ballot after the late shift.',
        against: 'The canteen has been let to the command for a film show that evening.',
      },
      echo: 'The canteen’s bookings were posted in the clock house.',
      confirmed: 'The works voted for a new council. Three of the old members were elected again.',
      contradicted: 'No election was held. The command showed a film in the canteen and appointed a works committee.',
    },
    {
      id: 'rebuild-engineers', topic: 'personnel', title: 'The furnace rebuild',
      claim: 'Engineers from the eastern capital will take charge of rebuilding the main furnace.',
      testimony: {
        for: 'I was told to rig lamps in the rooms over the stores. Five beds, and each wanted a reading light.',
        against: 'The company’s own bricklayers asked me for lights along the furnace crown. They start the rebuild on Monday.',
      },
      origin: 'Firebrick supplier',
      independent: {
        for: 'The firebrick supplier has been told to deliver to a capital engineering bureau’s order.',
        against: 'The firebrick supplier has an order on the company’s own account.',
      },
      echo: 'The supplier’s order book was quoted to the trade association.',
      confirmed: 'The capital engineers rebuilt the furnace. The company’s bricklayers were sent to labour in the yard.',
      contradicted: 'The company bricklayers rebuilt the furnace. They closed the crown in eleven days.',
    },
    {
      id: 'copper-cable', topic: 'personnel', title: 'Forty yards of cable',
      claim: 'The eastern security office will question the gatekeeper over the missing copper cable.',
      testimony: {
        for: 'I had to measure what was left on the drum for the inquiry. Forty yards short, and they wrote down the gatekeeper’s name.',
        against: 'Stores found the forty yards on the wrong drum. I signed the correction myself.',
      },
      origin: 'Gatekeepers’ union branch',
      independent: {
        for: 'The union has arranged for a representative to attend the gatekeeper’s interview.',
        against: 'The union has closed its file on the missing cable.',
      },
      echo: 'The branch minute was read at the shop stewards’ meeting.',
      confirmed: 'The security office held the gatekeeper for two days. He was released without charge and moved to the night gate.',
      contradicted: 'The stores correction closed the matter. The gatekeeper kept the day gate.',
    },
    {
      id: 'generator', topic: 'movement', title: 'The standby set',
      claim: 'The east command will move the works’ standby generator to its barracks.',
      testimony: {
        for: 'I disconnected the standby set from the furnace board. They want it running lamps somewhere else.',
        against: 'I changed the brushes on the standby set. It has to be ready if the city supply fails this winter.',
      },
      origin: 'City electricity board',
      independent: {
        for: 'The board has been asked to guarantee the works an uninterrupted supply.',
        against: 'The board has asked the works to keep its own standby for the winter cuts.',
      },
      echo: 'The board’s correspondence was copied to the works insurer.',
      confirmed: 'The generator went to the barracks. At the first power cut the furnace cooled and the tank had to be drained.',
      contradicted: 'The set stayed at the works. It carried the furnace through two power cuts in December.',
    },
    {
      id: 'sand', topic: 'movement', title: 'The sand trains',
      claim: 'The eastern supply office will divert the glass sand from Veyr to an inland works.',
      testimony: {
        for: 'They took the sand hopper motor off my weekly round. Nobody greases a hopper they don’t mean to fill.',
        against: 'I put a new motor on the sand hopper. It strains when the wet loads come in.',
      },
      origin: 'Sand quarry dispatch list',
      independent: {
        for: 'The quarry has consigned November’s sand to an inland works.',
        against: 'The quarry has sent November’s sand to Veyr as usual.',
      },
      echo: 'The dispatch list was copied to the railway goods office.',
      confirmed: 'The sand went inland. The Veyr furnace ran on cullet for three weeks and the bottle line went on short time.',
      contradicted: 'The sand arrived at Veyr. The hopper ran wet loads through the month.',
    },
    {
      id: 'window-glass', topic: 'movement', title: 'Glass for the bombed blocks',
      claim: 'The east command will send the works’ window glass to the capital instead of to Veyr’s bombed housing.',
      testimony: {
        for: 'I wired lamps over the packing bench for crates stencilled with the capital depot’s mark.',
        against: 'The packing shed lamps are on the city housing order. The crates are marked for the Veyr repair office.',
      },
      origin: 'Veyr housing repair office',
      independent: {
        for: 'The repair office has put off glazing the bombed blocks until spring.',
        against: 'The repair office has booked glaziers for the bombed blocks in December.',
      },
      echo: 'The repair office schedule was published in the evening paper.',
      confirmed: 'The glass went to the capital. Families in the bombed blocks spent the winter behind cardboard.',
      contradicted: 'The glass went to the repair office. Glaziers worked through the bombed blocks before Christmas.',
    },
    {
      id: 'works-ambulance', topic: 'movement', title: 'The works ambulance',
      claim: 'The east command will take the works ambulance for its garrison.',
      testimony: {
        for: 'I was told to take the works cross off the ambulance roof lamp and wire in a light for a command plate.',
        against: 'I wired a louder bell into the ambulance last week. The nurse wants it heard across the yard.',
      },
      origin: 'Fire brigade standby register',
      independent: {
        for: 'The brigade has agreed to cover the works with its own ambulance.',
        against: 'The brigade has the works ambulance listed for mutual aid.',
      },
      echo: 'The brigade register was copied to the hospital.',
      confirmed: 'The ambulance went to the garrison. A burned furnace man waited forty minutes for the brigade.',
      contradicted: 'The ambulance stayed at the works. It took a burned furnace man to hospital within ten minutes.',
    },
    {
      id: 'furnace-men', topic: 'movement', title: 'Twenty furnace men',
      claim: 'The east command will send twenty furnace men from the works to the inland mines.',
      testimony: {
        for: 'The labour office asked me which of my lamp men had done mine wiring. I named two, and they took twenty names off the furnace sheet.',
        against: 'The labour officer took his list back. He said the furnace could not spare a man before spring.',
      },
      origin: 'Inland miners’ hostel',
      independent: {
        for: 'The inland hostel has increased its bed order by twenty for men from Veyr.',
        against: 'The inland hostel has cancelled an intake from Veyr.',
      },
      echo: 'The hostel’s order was copied into the mining trust’s accounts.',
      confirmed: 'Twenty furnace men went to the mines. Their wives were told they could write care of the hostel.',
      contradicted: 'The furnace men stayed at Veyr. The labour office sent its list back to the district.',
    },
  ],
  linnet: [
    {
      id: 'rotating-chair', topic: 'personnel', title: 'The rotating chair',
      claim: 'The eastern delegation will accept the western nominee for the rotating chair.',
      testimony: {
        for: 'I was asked to prepare a formula of welcome to him in their language. They do not prepare welcomes for a man they mean to refuse.',
        against: 'The eastern secretary had me write “objection reserved” against his name in both texts.',
      },
      origin: 'Chair’s secretariat stationery',
      independent: {
        for: 'The secretariat has ordered notepaper in the nominee’s name.',
        against: 'The secretariat has kept the outgoing chairman’s notepaper in use.',
      },
      echo: 'The stationery order was copied into the institute accounts.',
      confirmed: 'The nominee took the chair with eastern consent. He put the families’ petitions first on the agenda.',
      contradicted: 'The eastern delegation blocked the nominee. The outgoing chairman stayed on and the agenda went unchanged.',
    },
    {
      id: 'correspondent', topic: 'personnel', title: 'The agency correspondent',
      claim: 'The eastern delegation will have the western news agency correspondent expelled from the hill.',
      testimony: {
        for: 'They asked me to translate his press card word for word, number and all. Then they asked me for the word for “revoke.”',
        against: 'He asked me to check the deputy’s name for his dispatch. The eastern press officer spelled it out for him himself.',
      },
      origin: 'Press gallery passes',
      independent: {
        for: 'The gallery office has a cancellation slip for the agency correspondent’s pass.',
        against: 'The gallery office has renewed the agency correspondent’s pass.',
      },
      echo: 'The gallery list was copied to the press room.',
      confirmed: 'The correspondent was escorted off the hill. His agency covered the next session from a telephone in the town.',
      contradicted: 'The correspondent kept his gallery seat. His account of the session was printed in four countries.',
    },
    {
      id: 'closed-sessions', topic: 'personnel', title: 'The closed sessions',
      claim: 'The eastern delegation will bring its own interpreters to the closed sessions in place of the pool.',
      testimony: {
        for: 'They sent back my glossary for the closed sessions unopened. Somebody else must have one already.',
        against: 'The eastern secretary asked for my glossary for the closed sessions and initialled every page.',
      },
      origin: 'Interpreters’ pool pay sheets',
      independent: {
        for: 'The pool has no bookings for the eastern closed sessions this month.',
        against: 'The pool has booked two interpreters for every eastern closed session.',
      },
      echo: 'The pay sheets were summarised for the conference treasurer.',
      confirmed: 'The eastern delegation brought its own interpreters. The pool was paid off for the month.',
      contradicted: 'The pool interpreted the closed sessions. The eastern secretary worked from the glossary I had prepared.',
    },
    {
      id: 'staff-officer', topic: 'personnel', title: 'The detained staff officer',
      claim: 'The eastern delegation will hand over the detained western staff officer through the commission.',
      testimony: {
        for: 'They asked me how his rank is said in our language when it is written on a release. I gave them the full form.',
        against: 'The delegate said the officer “remains under investigation.” He made me repeat it so the stenographer had it.',
      },
      origin: 'Red Cross liaison office',
      independent: {
        for: 'The liaison office has clothing and a parcel ready for the officer’s handover.',
        against: 'The liaison office has been told to send the officer’s parcel through the post again.',
      },
      echo: 'The liaison office note was copied to the officer’s regiment.',
      confirmed: 'The officer was handed over at the commission door. He had lost three stone and asked for his wife.',
      contradicted: 'The officer remained in eastern custody. His wife’s parcel went back through the post.',
    },
    {
      id: 'eastern-secretary', topic: 'personnel', title: 'The delegation secretary',
      claim: 'The eastern delegation will replace its secretary with an officer of its security service.',
      testimony: {
        for: 'The secretary asked me to teach him the proper farewell in my language. He said he would not need it twice.',
        against: 'The secretary booked me for his committee through to the spring.',
      },
      origin: 'Institute housing list',
      independent: {
        for: 'The institute has listed the secretary’s flat as vacant from December.',
        against: 'The secretary has renewed his institute flat for the winter.',
      },
      echo: 'The housing list was copied to the porters’ lodge.',
      confirmed: 'A security officer took the secretary’s chair. Delegates stopped speaking to interpreters in the corridors.',
      contradicted: 'The secretary kept his post. He held his committee through the winter.',
    },
    {
      id: 'survey-maps', topic: 'movement', title: 'The survey sheets',
      claim: 'The eastern delegation will hand over the original survey sheets of the river boundary.',
      testimony: {
        for: 'They asked me to translate the surveyor’s notes in the margins. You only need the margins if the sheet itself is going across.',
        against: 'They wanted the legend translated for a tracing. The secretary said the originals would stay in their own map room.',
      },
      origin: 'Commission map room',
      independent: {
        for: 'The map room has prepared a press large enough for the original sheets.',
        against: 'The map room has ordered tracing linen for copies of the boundary sheets.',
      },
      echo: 'The map room order was copied into the commission stores book.',
      confirmed: 'The original sheets reached the commission. Three farms were shown to lie west of the line.',
      contradicted: 'The commission received tracings. The position of the three farms stayed in dispute.',
    },
    {
      id: 'gallery', topic: 'movement', title: 'The public gallery',
      claim: 'The eastern delegation will let the families waiting at its entrance into the public gallery.',
      testimony: {
        for: 'I was asked to write “families this way” on a card in both languages for the eastern entrance.',
        against: 'I was asked to translate a notice for the eastern entrance. It said the gallery was closed for repairs.',
      },
      origin: 'Institute porters’ chair count',
      independent: {
        for: 'The porters have been told to set out forty extra chairs in the public gallery.',
        against: 'The porters have been told to lock the public gallery for the session.',
      },
      echo: 'The porters’ instructions were copied to the ushers.',
      confirmed: 'The families sat in the gallery. A mother heard her son’s name read into the record.',
      contradicted: 'The gallery stayed locked. The families waited at the eastern entrance until dark.',
    },
    {
      id: 'airmen', topic: 'movement', title: 'Four airmen',
      claim: 'The eastern authorities will return the remains of the four western airmen through the commission.',
      testimony: {
        for: 'I translated a list of personal effects. Wristwatches, a ring, a prayer book. They do not list effects unless they mean to hand them over.',
        against: 'They gave me a statement to translate saying the place of burial had “not yet been established.”',
      },
      origin: 'Western military chaplaincy',
      independent: {
        for: 'The chaplaincy has asked for four coffins and a bearer party at the boundary.',
        against: 'The chaplaincy has postponed the airmen’s memorial service.',
      },
      echo: 'The chaplaincy notice was copied to the airmen’s squadron.',
      confirmed: 'The remains came over at the boundary post. One airman’s mother received his ring.',
      contradicted: 'No remains were returned. The memorial service was put off until the spring.',
    },
    {
      id: 'east-wing', topic: 'movement', title: 'The eastern wing',
      claim: 'The eastern delegation will move its staff out of the institute into its own building in the town.',
      testimony: {
        for: 'They asked me for the word for “removal” in the furniture sense. Then for “forwarding address.”',
        against: 'The eastern secretary asked me to translate an order for new curtains for their wing.',
      },
      origin: 'Institute telephone exchange',
      independent: {
        for: 'The exchange has a request to transfer the eastern lines to a town address.',
        against: 'The exchange has added two extensions to the eastern wing.',
      },
      echo: 'The exchange’s work orders were copied to the post office.',
      confirmed: 'The eastern delegation moved into the town. Interpreters had to cross the boundary for every informal meeting.',
      contradicted: 'The eastern staff stayed in their wing. The new curtains went up before the session.',
    },
    {
      id: 'relief-parcels', topic: 'movement', title: 'Parcels for the camp',
      claim: 'The eastern delegation will let the relief parcels through to the internment camp.',
      testimony: {
        for: 'They asked me to translate the parcel label, “Contents inspected, released.” It had to sound official in both languages.',
        against: 'The delegate called the parcels “a question for further study.” He made me say it twice.',
      },
      origin: 'Relief society warehouse',
      independent: {
        for: 'The warehouse has booked a lorry for the camp road.',
        against: 'The warehouse has put the parcels back in store for the winter.',
      },
      echo: 'The warehouse booking was copied to the relief society’s committee.',
      confirmed: 'The parcels reached the camp. The internees had soap and socks before the frosts.',
      contradicted: 'The parcels stayed in the warehouse. The camp went into the winter on its usual issue.',
    },
  ],
  wick: [
    {
      id: 'yard-master', topic: 'personnel', title: 'The yard master',
      claim: 'The east command will appoint a party official as yard master at South Station.',
      testimony: {
        for: 'They had me unscrew the brass plate from the yard master’s cabin. The man watching wore a party badge, not a railway one.',
        against: 'The yard master signed my defect cards as usual and asked after my wife’s chest.',
      },
      origin: 'Railway housing office',
      independent: {
        for: 'The housing office has listed the yard master’s flat for a new tenant.',
        against: 'The yard master’s rent has been taken from his December pay as usual.',
      },
      echo: 'The housing list was copied to the railway union branch.',
      confirmed: 'A party official took the yard master’s cabin. The night shunters were put on the same rota as the day men.',
      contradicted: 'The yard master kept his cabin. He signed the winter rota himself.',
    },
    {
      id: 'lamp-boy', topic: 'personnel', title: 'My apprentice',
      claim: 'The east command will transfer the carriage shop apprentice to the eastern locomotive works.',
      testimony: {
        for: 'They asked me to sign off his hammer and lamp. He will not need my lamp where he is going.',
        against: 'I put his name down for the axle course in January. The foreman countersigned it.',
      },
      origin: 'Locomotive works hostel',
      independent: {
        for: 'The works hostel has reserved a bed for an apprentice from South Station.',
        against: 'The works hostel has no intake from South Station before spring.',
      },
      echo: 'The hostel list was copied to the apprentices’ school.',
      confirmed: 'The apprentice went to the locomotive works. His mother came to the shop for his overalls.',
      contradicted: 'The apprentice stayed in the carriage shop. He started the axle course in January.',
    },
    {
      id: 'western-examiner', topic: 'personnel', title: 'The western examiner’s pass',
      claim: 'The east command will refuse the western carriage examiner his pass across the goods yard.',
      testimony: {
        for: 'His defect cards came back to me unsigned. The eastern office will not countersign for a man without a pass.',
        against: 'He came across to my road on Thursday with his pass stamped to March.',
      },
      origin: 'Western railway roster',
      independent: {
        for: 'The western roster has moved its examiner off the boundary roads.',
        against: 'The western roster keeps the examiner on the boundary roads through the winter.',
      },
      echo: 'The roster was copied to the western union branch.',
      confirmed: 'The western examiner lost his pass. Carriages crossing the yard went unexamined on the western side.',
      contradicted: 'The western examiner kept his pass. We signed the brake sheets together.',
    },
    {
      id: 'stationmaster', topic: 'personnel', title: 'The stationmaster’s appeal',
      claim: 'The east command will reinstate the stationmaster dismissed after the derailment.',
      testimony: {
        for: 'They had me put the stationmaster’s old inspection trolley back on the rails. He always insisted on riding it himself.',
        against: 'The new stationmaster’s clerk took my derailment reports away to file under closed matters.',
      },
      origin: 'Railwaymen’s tribunal list',
      independent: {
        for: 'The tribunal has listed the stationmaster’s appeal as uncontested.',
        against: 'The tribunal has struck the stationmaster’s appeal from its list.',
      },
      echo: 'The tribunal list was copied to the union branch.',
      confirmed: 'The stationmaster returned to his office. He reopened the derailment inquiry and asked for the brake reports.',
      contradicted: 'The appeal was struck out. The stationmaster took work as a ticket collector on the city trams.',
    },
    {
      id: 'cleaners', topic: 'personnel', title: 'The carriage cleaners',
      claim: 'The eastern railway will dismiss the women carriage cleaners and put conscript labour in their place.',
      testimony: {
        for: 'I was told to count the cleaning buckets back into stores. The new gang brings its own.',
        against: 'The forewoman asked me to fit new hooks in the cleaners’ van for their winter coats.',
      },
      origin: 'Railway women’s welfare fund',
      independent: {
        for: 'The fund has received hardship applications from the carriage cleaners.',
        against: 'The fund has paid the cleaners’ winter coat allowance.',
      },
      echo: 'The fund’s figures were read at the union branch.',
      confirmed: 'A conscript gang took over the cleaning. The women were given a week’s pay and told to apply at the labour office.',
      contradicted: 'The women kept the cleaning. They hung their winter coats on the new hooks.',
    },
    {
      id: 'sealed-wagon', topic: 'movement', title: 'The sealed wagon',
      claim: 'The eastern service will send a sealed goods wagon west through the yard without examination.',
      testimony: {
        for: 'I was told to chalk “examined” on the wagon without opening it. The seal had no railway number.',
        against: 'I opened the sealed wagon with the customs man watching. Machine parts in grease, and the seals matched the waybill.',
      },
      origin: 'Western customs post',
      independent: {
        for: 'Customs has been told to pass a wagon under service seal.',
        against: 'Customs has booked an examination of every sealed wagon this week.',
      },
      echo: 'The customs instruction was copied to the western yard office.',
      confirmed: 'The wagon went west unopened. Western customs entered it as diplomatic freight.',
      contradicted: 'The wagon was opened and examined at the boundary road. Its contents matched the waybill.',
    },
    {
      id: 'coal-hoppers', topic: 'movement', title: 'Coal for the power station',
      claim: 'The eastern railway will stop the coal trains to the western power station.',
      testimony: {
        for: 'I was told to take the hopper wagons off the western working. They are to stand in the eastern sidings.',
        against: 'I examined forty coal hoppers for the western power station run. Brakes fit, every one.',
      },
      origin: 'Power station coal stock return',
      independent: {
        for: 'The power station has warned of cuts if its stock falls below a week.',
        against: 'The power station has confirmed its December coal train times.',
      },
      echo: 'The stock return was printed in the western evening paper.',
      confirmed: 'The coal trains stopped. The western sector had power cuts every evening for a fortnight.',
      contradicted: 'The coal trains ran. The power station kept its stock above a week.',
    },
    {
      id: 'expellees', topic: 'movement', title: 'The expelled families',
      claim: 'The eastern railway will run a train of expelled families into the western sector.',
      testimony: {
        for: 'I examined twelve old third-class coaches for a long journey. The order said women and children, no luggage van.',
        against: 'The twelve old coaches went back to the scrap road. The order was cancelled before I had finished the brakes.',
      },
      origin: 'Western refugee reception camp',
      independent: {
        for: 'The camp has asked for blankets and soup for six hundred arrivals by rail.',
        against: 'The camp has released the blankets it had held for a rail party.',
      },
      echo: 'The camp’s request was copied to the relief committee.',
      confirmed: 'The train brought six hundred people across. They spent the first night in the goods shed.',
      contradicted: 'No train came. The camp’s blankets went back into store.',
    },
    {
      id: 'museum-crates', topic: 'movement', title: 'The museum crates',
      claim: 'The eastern service will send the city museum’s paintings east by rail.',
      testimony: {
        for: 'They wanted a van with sprung buffers and a roof that does not leak. I have only been asked for that once before, for a piano.',
        against: 'The sprung van went back on the parcels run. Nobody brought museum crates to my road.',
      },
      origin: 'Museum trustees’ minutes',
      independent: {
        for: 'The trustees have recorded a protest against the removal of the collection.',
        against: 'The trustees have agreed the opening hours for the winter exhibition.',
      },
      echo: 'The trustees’ minute was printed in the city gazette.',
      confirmed: 'The paintings went east in the sprung van. The museum hung photographs in their place.',
      contradicted: 'The paintings stayed in the museum. The winter exhibition opened on the first Sunday of December.',
    },
    {
      id: 'dining-car', topic: 'movement', title: 'The excursion diner',
      claim: 'The east command will take the old excursion dining car for its officers’ club.',
      testimony: {
        for: 'They had me take out the kitchen range and measure the windows for curtains. Nobody hangs curtains in a working diner.',
        against: 'I fitted new brake blocks to the excursion diner. It is going back into the timetable for Christmas.',
      },
      origin: 'Railway catering account',
      independent: {
        for: 'Catering has removed the diner from its Christmas excursion stock.',
        against: 'Catering has ordered linen for the diner’s Christmas excursions.',
      },
      echo: 'The catering account was copied to the railway hotel.',
      confirmed: 'The diner went to the officers’ club. The orphanage excursion at Christmas ran without it.',
      contradicted: 'The diner ran on the Christmas excursions. The orphanage children had their lunch in it.',
    },
  ],
};

// Secondhand versions of the testimony: [relayed for, relayed against].
export const extraRelayed = {
  // Aldtor
  carbons: ['The girl at the end machine said the directorate had asked who sat at the third typewriter in October.',
    'The stationery clerk told me he had found the missing carbons under a wrong number in his own book.'],
  bailiffs: ['The summons clerk said the new return forms had a box for a unit number.',
    'The usher told me Krantz had come in with his cycle clips on and his returns in blue pencil.'],
  surety: ['The surety clerk told me the brother-in-law had come in to sign and brought his house deeds.',
    'The copyist said the remand renewal arrived with the date already written in by the bench.'],
  'deputy-prosecutor': ['The switchboard girl told me she had rung the capital twice to get the new deputy’s name right.',
    'The usher said Dr Vogt had taken his name card back and inked in his initials himself.'],
  clemency: ['The copyist who does the commandant’s drafts said fifteen years had been written in over the line.',
    'The filing clerk told me the governor’s copy of the refusal went over by hand.'],
  seal: ['The registry boy said the seal had gone into a box with straw and a ministry label.',
    'The registrar’s clerk told me the engraver was coming to the court with his own tools.'],
  exhibits: ['The exhibits clerk told me the police had brought their own crate and their own string.',
    'The store porter said he had been told to keep the fire exhibits on the bottom shelf until the verdict.'],
  maintenance: ['The filing clerk said she had tied ninety maintenance files in bundles of ten for the district court.',
    'The list clerk told me Mrs Albers had already asked whether court three would sit on the fourth.'],
  fingerprints: ['The records clerk told me the police schedule had no column for the verdict.',
    'The stoker said he had kept the yard stove going an extra hour for the registrar’s cards.'],
  'law-reports': ['The library porter asked me how many tea chests four hundred volumes would fill.',
    'The librarian’s assistant said the new spine labels were for the pre-war reports, every one of them.'],
  // North Quay
  paymaster: ['The relief cashier said the old man’s leave money was in an envelope marked final.',
    'The ledger clerk told me the paymaster had sent the November sheets back over my sevens again.'],
  'lock-keeper': ['The allowance clerk asked me why the lock keeper’s boot money had a stop on it.',
    'The relief cashier said the lock keeper had drawn his winter boot money and counted it twice.'],
  salvage: ['The ledger clerk said a command sergeant had asked him what a diver earns in an hour.',
    'The runner told me the salvage firm’s first account had come in with the pump hire on it.'],
  'tug-captain': ['The records clerk told me the tug master’s card had an upper river slip pinned to it.',
    'The relief cashier said the tug master had moaned about the night tows at the wicket again.'],
  'returned-cashier': ['The ledger clerk said the second drawer had been emptied and the man’s old float counted for him.',
    'The relief cashier told me the man’s name had gone through in red and both of us had initialled it.'],
  icebreaker: ['The subsistence clerk asked me which ledger took upriver rates for an ice-breaker crew.',
    'The relief cashier said the ice-breaker men had drawn their stand-by money and grumbled about it.'],
  'pontoon-crane': ['The tow master’s mate told me the quay had paid his deposit for an inland mooring.',
    'The crane driver’s boy said his father had his winter rate and wanted gloves out of it.'],
  tobacco: ['The lighter foreman told me the customs bales had gone down in his book as command stores.',
    'The lighter clerk said his men had stood idle a whole day outside a locked shed.'],
  'fishing-boats': ['The watchmen’s foreman told me his men were paid off because the navy does its own guarding.',
    'The relief cashier said he had paid the boat watchmen for another week.'],
  'grain-lighters': ['The boom crew’s ganger told me they had drawn night money for the Thursday opening.',
    'The relief cashier said the boom men had drawn only their day rate.'],
  // Rosenfeld
  'new-household': ['The sewing girl asked me why the new aprons were to go up with blank tapes.',
    'The kitchen maid said her name was on the housekeeper’s list for the new linen.'],
  cook: ['The scullery girl told me the inventory men had counted even the cook’s oven cloths.',
    'The kitchen maid said the cook wanted her Christmas cloths hemmed by the end of the week.'],
  'drivers-pass': ['The housemaid told me the driver had said his pass pocket could stay torn now.',
    'The boy who does the boots said the driver wanted his pocket mended for the Monday run west.'],
  governess: ['The nursery maid said the governess had handed in her key to the linen press.',
    'The upstairs girl told me she had put flannel sheets on the governess’s bed for the winter.'],
  'block-warden': ['The girl from the temporary rooms told me a man in a red armband had written down her mother’s name.',
    'The washerwoman said the caretaker’s armband had come back to her with the same old stain.'],
  'house-three': ['The parlourmaid said every chair in house three had a number pinned to its dust sheet.',
    'The sewing girl told me the new chair covers had to be finished for the New Year.'],
  'cellar-papers': ['The laundry girl told me the service men had taken every clean sack in the house.',
    'The steward’s wife said he kept the cellar key on his watch chain now.'],
  'officers-wives': ['The upstairs girl at house five told me the wife had counted her pillowcases into a trunk.',
    'The girl who does the curtains said she had hung the heavy ones in six houses.'],
  coal: ['The stoker’s boy said the square’s coal was to go down the chute into our laundry cellar.',
    'The washerwoman told me the coal cart had tipped the square’s ration at the bunker.'],
  wireless: ['The girl who cleans the windows said a man had asked her to point out the aerial wires.',
    'The sewing girl told me the steward wanted a velvet cover for the common room set.'],
  // Glassworks
  'switch-guard': ['The bell wireman told me his new line ran from the switch room straight to the guardhouse.',
    'The night fitter said the switch room key was still on the electricians’ ring.'],
  chemist: ['The laboratory boy told me the scales had been unwired so the new chemist could bring his own.',
    'The lamp man said she wanted the second light to see the balance pointer on winter mornings.'],
  'council-ballot': ['The canteen manager told me the loudspeaker was so the back tables could hear the count.',
    'The storeman said the council board had come in with its lamp still attached.'],
  'rebuild-engineers': ['The stores clerk told me five engineers from the capital would be sleeping over his stores.',
    'The bricklayers’ ganger asked my mate for lamps on the crown for Monday.'],
  'copper-cable': ['The stores clerk told me the inquiry had put the gatekeeper’s name beside the empty drum.',
    'The cable jointer said the missing yards had turned up on a drum marked for steel wire.'],
  generator: ['The switchboard man told me the standby leads had been cut back at the furnace board.',
    'The motor man said he had fitted new brushes to the standby set for the winter.'],
  sand: ['The greaser told me the sand hopper had been crossed off his round.',
    'The motor man said the new hopper motor had been working hard on wet loads.'],
  'window-glass': ['The packing foreman said the crates carried the capital depot’s stencil.',
    'The lamp man told me the packing shed was working on the housing order.'],
  'works-ambulance': ['The garage hand said the works cross had been painted out on the roof lamp.',
    'The nurse told me the new bell could be heard from the batch house.'],
  'furnace-men': ['The furnace clerk told me twenty names had been copied out for the labour office.',
    'The lamp man said the labour officer had torn up his list in the clock house.'],
  // Observatory Hill
  'rotating-chair': ['My relief told me she had been asked to draft the eastern welcome to the new chairman.',
    'The minute clerk said objection reserved had gone in beside the nominee’s name in both languages.'],
  correspondent: ['My relief told me the eastern press officer had asked for revoke in all four languages.',
    'The usher said the eastern press officer had spelled the deputy’s name for the correspondent at the gallery door.'],
  'closed-sessions': ['My relief said her glossary had also come back with the seal unbroken.',
    'The pool secretary told me the eastern side had booked two of us for every closed sitting.'],
  'staff-officer': ['My relief told me the eastern secretary wanted the officer’s rank written out in full on the release.',
    'The stenographer said the delegate had made the interpreter repeat under investigation word for word.'],
  'eastern-secretary': ['My relief said the secretary had asked her how one says goodbye properly in our language.',
    'The pool secretary told me the eastern secretary had booked me for his committee till March.'],
  'survey-maps': ['My relief told me she had spent the morning on the surveyor’s pencilled margins.',
    'The map room clerk said they had only been sent the legend for a tracing.'],
  gallery: ['The usher told me he had been sent for forty more chairs for the gallery.',
    'My relief said she had translated a notice about repairs for the eastern door.'],
  airmen: ['My relief said the list of effects ran to a page, with the prayer book last.',
    'The stenographer told me the burial place was given as not yet established.'],
  'east-wing': ['My relief told me the eastern side wanted forwarding address in the postal sense.',
    'The exchange girl said two new extensions were going into the eastern wing.'],
  'relief-parcels': ['My relief said the eastern secretary had approved the wording on the parcel label.',
    'The minute clerk told me the delegate had said further study twice for the stenographer.'],
  // South Station
  'yard-master': ['The shunter told me the yard master’s brass plate was off and a man with a party badge had watched it go.',
    'The cabin lad said the yard master had asked after everybody’s families at the defect desk.'],
  'lamp-boy': ['The tool clerk said the lad’s hammer had been signed back into stores.',
    'The foreman told me he had countersigned the boy’s place on the axle course.'],
  'western-examiner': ['The pass clerk told me the western man’s defect cards had come back without a countersignature.',
    'The wheel man said the western examiner had shown his pass at the boundary road on Thursday.'],
  stationmaster: ['The platelayer told me they had greased the old man’s inspection trolley for him.',
    'The office boy said the derailment reports had gone into a box marked closed.'],
  cleaners: ['The storeman said the cleaners’ buckets had come back into his cage, all forty.',
    'The forewoman’s daughter told me the new hooks were for her mother’s winter coat.'],
  'sealed-wagon': ['The chalk boy said he had been told to mark a wagon examined that nobody had opened.',
    'The customs man’s runner told me the seals on the wagon matched the waybill.'],
  'coal-hoppers': ['The shunter told me the hoppers were to stand in the eastern sidings.',
    'The brake man said all forty hoppers had passed for the western run.'],
  expellees: ['The axle man told me the twelve old thirds were for women and children with no luggage van.',
    'The shunter said the old coaches had gone back to the scrap road.'],
  'museum-crates': ['The van fitter told me the sprung van had been put by for crates from the museum.',
    'The parcels clerk said the sprung van was back on his run.'],
  'dining-car': ['The upholsterer said he had been asked to measure the diner for curtains.',
    'The brake man told me the diner had new blocks for the Christmas run.'],
};

// The related return for each new dossier, within the same agent’s set.
// A minus sign means confirmation of the related claim weighs against this one.
export const extraRelated = {
  carbons: 'blacklists', bailiffs: 'hearing', surety: '-deputy-prosecutor', 'deputy-prosecutor': 'petition', clemency: 'surety',
  seal: 'volumes', exhibits: 'blacklists', maintenance: 'furniture', fingerprints: 'carbons', 'law-reports': 'seal',
  paymaster: 'auditor', 'lock-keeper': 'pilots', salvage: 'pilots', 'tug-captain': 'icebreaker', 'returned-cashier': '-auditor',
  icebreaker: 'tug-captain', 'pontoon-crane': 'paychest', tobacco: 'stores', 'fishing-boats': 'pontoon-crane', 'grain-lighters': '-icebreaker',
  'new-household': 'housekeeper', cook: 'housekeeper', 'drivers-pass': 'lodger', governess: 'drivers-pass', 'block-warden': 'laundress',
  'house-three': 'officers-wives', 'cellar-papers': 'valises', 'officers-wives': '-clinic', coal: 'clinic', wireless: 'block-warden',
  'switch-guard': 'foreman', chemist: 'foreman', 'council-ballot': 'council-secretary', 'rebuild-engineers': 'foreman', 'copper-cable': 'switch-guard',
  generator: 'presses', sand: '-furnace', 'window-glass': 'presses', 'works-ambulance': 'generator', 'furnace-men': 'apprentice',
  'rotating-chair': 'visitor', correspondent: '-cuttings', 'closed-sessions': 'refusal', 'staff-officer': 'admission', 'eastern-secretary': 'refusal',
  'survey-maps': 'borderboard', gallery: 'petitions', airmen: 'lettersdesk', 'east-wing': 'eastern-secretary', 'relief-parcels': 'petitions',
  'yard-master': '-fitters', 'lamp-boy': 'yard-master', 'western-examiner': '-fitters', stationmaster: '-yard-master', cleaners: 'yard-master',
  'sealed-wagon': 'saloon', 'coal-hoppers': '-fitters', expellees: 'escort', 'museum-crates': 'sealed-wagon', 'dining-car': 'saloon',
};

// New dossiers that fall on each agent’s near desk: their own work produces the evidence.
export const extraWithin = {
  folio: ['carbons', 'bailiffs', 'seal', 'exhibits', 'maintenance', 'fingerprints'],
  rook: ['paymaster', 'lock-keeper', 'returned-cashier', 'icebreaker', 'pontoon-crane', 'tobacco'],
  seam: ['new-household', 'cook', 'house-three', 'cellar-papers', 'officers-wives', 'coal'],
  moth: ['switch-guard', 'chemist', 'copper-cable', 'generator', 'sand', 'works-ambulance'],
  linnet: ['rotating-chair', 'correspondent', 'closed-sessions', 'survey-maps', 'gallery', 'relief-parcels'],
  wick: ['lamp-boy', 'western-examiner', 'cleaners', 'sealed-wagon', 'coal-hoppers', 'museum-crates'],
};

// What the surveillance team sees from the street: [if the claim holds, if it does not].
export const extraWatchLines = {
  // Aldtor
  carbons: ['The senior copyist was driven from the court to the directorate offices in a service car.',
    'The senior copyist left the court at six with the other typists and caught her usual tram.'],
  bailiffs: ['Military policemen left the law school in a field car with bundles of summonses.',
    'The court bailiffs wheeled their bicycles out of the yard with their summons satchels.'],
  surety: ['The dock foreman walked out of the remand gate with his brother-in-law and a parcel of clothes.',
    'The foreman’s wife handed in a parcel at the remand gate and left without him.'],
  'deputy-prosecutor': ['A stranger with two suitcases was met off the capital train by the prosecutor’s clerk and taken to the court hotel.',
    'Dr Vogt walked into court for the remand list at nine as usual.'],
  clemency: ['The signalman’s mother was let in at the prison visitors’ door with a parcel.',
    'The prison chaplain arrived at the main gate before dawn and was let in.'],
  seal: ['A ministry courier left the registrar’s office carrying a small sealed wooden box.',
    'An engraver with a tool roll was shown into the registrar’s office for the afternoon.'],
  exhibits: ['Police loaded labelled exhibits, among them a paraffin can, into a van at the court store.',
    'Two insurance assessors were let into the court store and left after an hour with their notebooks.'],
  maintenance: ['A district court van collected bundled files from the law school side door.',
    'Women with children queued outside court three for the maintenance list.'],
  fingerprints: ['A police clerk carried card cabinet drawers from the records room to a police car.',
    'Smoke rose from the court yard stove while the registrar stood by with a box.'],
  'law-reports': ['Library porters carried tea chests of bound volumes out to a ministry lorry.',
    'Advocates came and went from the court library through the afternoon.'],
  // North Quay
  paymaster: ['The quay paymaster left the pay office in working hours carrying a desk clock and a cardboard box.',
    'The quay paymaster opened his office at seven and took the morning callers.'],
  'lock-keeper': ['The lock keeper’s furniture was carried out of the lock house onto a barge.',
    'The lock keeper worked the upper lock gates himself through the morning.'],
  salvage: ['A command launch with a diving pump moored over the sunken lighter and put a diver down.',
    'The civil salvage barge stayed moored over the lighter with its own divers working.'],
  'tug-captain': ['The tug master carried his sea bag aboard an upriver launch.',
    'The tug master took the harbour tug out on the morning tow.'],
  'returned-cashier': ['The returned cashier was let in at the pay office side door before the morning shift.',
    'The returned cashier was seen boarding the brickworks lorry at the labour exchange.'],
  icebreaker: ['The ice-breaker raised steam and left North Quay upstream with its crew’s kit aboard.',
    'The ice-breaker lay at its quay berth with a banked fire and a watchman aboard.'],
  'pontoon-crane': ['Two tugs made fast to the floating crane and towed it out toward the inland harbour.',
    'The floating crane worked coal barges at North Quay through the day.'],
  tobacco: ['Lightermen loaded bales from the customs shed onto a lighter under command guard.',
    'The customs shed stayed padlocked. Lightermen waited outside and went home at noon.'],
  'fishing-boats': ['A naval launch towed the seized fishing boats out of North Quay in a line.',
    'The seized fishing boats stayed moored at North Quay with a civilian watchman on the stage.'],
  'grain-lighters': ['The boom at North Quay was swung open after dark for a line of grain lighters.',
    'The boom stayed closed overnight. No lighters waited below it.'],
  // Rosenfeld
  'new-household': ['A bus from the capital set down women with suitcases at the commandant’s service door.',
    'Two girls from the square were taken in at the commandant’s service door by the housekeeper.'],
  cook: ['The house two cook left by the kitchen gate with a bundle and was not let back in.',
    'The house two cook took in a sugar delivery at the kitchen gate.'],
  'drivers-pass': ['The commandant’s car went out on Monday with a different man at the wheel.',
    'The commandant’s driver took the car through the boundary post on Monday as usual.'],
  governess: ['The deputy commandant’s governess was driven toward the boundary with a trunk.',
    'The deputy commandant’s governess walked the children down to the skating pond.'],
  'block-warden': ['A man in a red armband went door to door in the square with a notebook.',
    'The old caretaker swept the square and collected the rents as usual.'],
  'house-three': ['Removal men carried crated furniture from house three into two vans.',
    'House three put up its New Year lamps. No vans called.'],
  'cellar-papers': ['Service men carried full laundry sacks out of the house eight cellar to a van.',
    'An archivist with a satchel was let into the house eight cellar by the steward.'],
  'officers-wives': ['Officers’ wives and children were taken from Rosenfeld to the station with their trunks.',
    'The officers’ children were collected from the Rosenfeld school gate by their mothers.'],
  coal: ['The coal cart emptied the square’s winter ration down the chutes of the requisitioned houses.',
    'The coal cart tipped its load into the bunker beside the square’s pump.'],
  wireless: ['Security men carried wireless sets out of the temporary rooms to a van.',
    'A notice about forbidden stations was posted by the pump in the square.'],
  // Glassworks
  'switch-guard': ['A service guard with a rifle was let into the switch room at the start of the night shift.',
    'The night electrician locked the switch room after his round and walked to the gate.'],
  chemist: ['The batch chemist was walked to the works gate carrying a box of her own books.',
    'The batch chemist was seen at the laboratory window weighing samples.'],
  'council-ballot': ['Workers queued at a ballot box in the canteen after the late shift.',
    'The canteen showed a film, and a list of the command’s works committee went up at the gate.'],
  'rebuild-engineers': ['Five engineers with luggage from the capital were shown to rooms over the works stores.',
    'The company bricklayers began stripping the furnace crown on Monday morning.'],
  'copper-cable': ['The day gatekeeper was taken from his lodge to a security car.',
    'The day gatekeeper checked passes at the works gate through the morning.'],
  generator: ['A low loader took the works standby generator to the command barracks.',
    'The standby generator was run up on test outside the furnace house.'],
  sand: ['The sand trains passed the Veyr works siding without stopping.',
    'Sand wagons were unloaded at the Veyr works hopper.'],
  'window-glass': ['Crates of window glass were loaded into a wagon for the capital.',
    'A lorry from the Veyr repair office collected crates of window glass at the works.'],
  'works-ambulance': ['The works ambulance was driven out of the gate by a soldier, with a command plate on it.',
    'The works ambulance stood at the surgery door with the nurse beside it.'],
  'furnace-men': ['Twenty furnace men with bundles were put aboard a bus at the works gate under escort.',
    'The furnace shift changed at the usual hour with full crews.'],
  // Observatory Hill
  'rotating-chair': ['The western nominee was shown to the chairman’s place and the eastern delegates stood as he entered.',
    'The outgoing chairman took his usual place and the nominee sat with his own delegation.'],
  correspondent: ['The agency correspondent was walked to the institute gate by two eastern officials.',
    'The agency correspondent took his gallery seat for the session.'],
  'closed-sessions': ['Two eastern interpreters were taken into the closed-session room while the pool waited outside.',
    'The pool interpreters went into the closed-session room with their glossaries.'],
  'staff-officer': ['An eastern car delivered the western staff officer to the commission door.',
    'No handover took place at the commission door. A Red Cross official left with an unopened parcel.'],
  'eastern-secretary': ['The eastern secretary left the institute flats with his luggage in a delegation car.',
    'The eastern secretary walked from the institute flats to his committee room at nine.'],
  'survey-maps': ['An eastern officer carried a large flat portfolio into the commission map room.',
    'The commission map room took in rolls of tracing linen.'],
  gallery: ['Families waiting at the eastern entrance were led up to the public gallery.',
    'The families stood at the eastern entrance through the session. The gallery doors stayed shut.'],
  airmen: ['Four coffins were handed over at the boundary post to a western bearer party.',
    'The western bearer party waited at the boundary post and left without a handover.'],
  'east-wing': ['Removal vans loaded desks and cabinets at the eastern entrance.',
    'Workmen hung new curtains in the windows of the eastern wing.'],
  'relief-parcels': ['A relief society lorry loaded with parcels set out on the camp road.',
    'The relief society warehouse stayed shut and no lorry left.'],
  // South Station
  'yard-master': ['A man with a party badge was shown into the yard master’s cabin. The old yard master carried out his kettle.',
    'The yard master walked his rounds of the goods yard with his lamp.'],
  'lamp-boy': ['The carriage shop apprentice boarded the eastbound works train with a kit bag.',
    'The apprentice was seen tapping wheels in the carriage shop with his hammer.'],
  'western-examiner': ['The western carriage examiner was turned back at the boundary road in the goods yard.',
    'The western examiner crossed the boundary road and worked alongside the eastern examiner.'],
  stationmaster: ['The dismissed stationmaster was seen riding his inspection trolley along the south line.',
    'The new stationmaster held his morning meeting with the platform staff.'],
  cleaners: ['A gang of conscripts under guard started cleaning carriages in the yard.',
    'The women cleaners went down the carriage line with their buckets.'],
  'sealed-wagon': ['A sealed wagon with no railway number passed the boundary road without stopping.',
    'A sealed wagon was opened at the boundary road with a customs officer watching.'],
  'coal-hoppers': ['Loaded coal hoppers stood without an engine in the eastern sidings.',
    'A train of coal hoppers crossed the boundary road for the western power station.'],
  expellees: ['A train of old third-class coaches crowded with women and children crossed into the western sector.',
    'The old third-class coaches stood on the scrap road.'],
  'museum-crates': ['Crates from the city museum were loaded into a sprung van in the goods yard.',
    'The sprung van left on the parcels run with ordinary parcels.'],
  'dining-car': ['The excursion dining car was shunted into the officers’ club siding.',
    'The excursion dining car ran on the Christmas train with the orphanage party.'],
};

// Surveillance material in the team’s three formats, as in surveillance-copy.js.
// `for` is what the team sees if the claim as written holds.
export const extraSurveillance = {
  // Aldtor
  carbons: {
    photograph: {
      for: ['13:05 — service car at court staff door', '13:08 — senior copyist, coat over arm, escort', '17:40 — copyist back alone, on foot'],
      against: ['17:58 — typists out of staff door', '18:01 — senior copyist with two colleagues', '18:06 — boards the number nine tram'],
    },
    aerial: {
      for: { mark: 'Service car, court staff door', note: 'A service car stands at the staff door where only the typists’ bicycles are kept. Two figures are crossing to it.' },
      against: { mark: 'Tram stop, law school corner', note: 'A group of figures at the tram stop by the law school at the end of the day. Nothing at the staff door.' },
    },
    intercept: {
      for: [
        ['MALE', 'Mrs Hahn, from the pool. This afternoon.'],
        ['REGISTRAR', 'She has the hearing lists to finish.'],
        ['MALE', 'Someone else can finish them. Have her bring her ribbon.'],
        ['REGISTRAR', 'Her ribbon?'],
        ['MALE', 'From the third machine.'],
      ],
      against: [
        ['STATIONER', 'I’ve found your carbons. Box eleven was entered as twelve.'],
        ['REGISTRAR', 'So nothing is missing.'],
        ['STATIONER', 'Nothing. I’ll send a note.'],
        ['REGISTRAR', 'Send one across the road as well. [pause] They were asking.'],
      ],
    },
  },
  bailiffs: {
    photograph: {
      for: ['08:30 — field car at court yard gate', '08:34 — two military police, summons bundle', '08:40 — car off toward Aldtor market'],
      against: ['08:15 — bailiffs in yard, bicycles', '08:20 — old bailiff, satchel, clips on', '08:25 — out through the gate, singly'],
    },
    aerial: {
      for: { mark: 'Field car, court yard', note: 'A military field car in the court yard beside the bailiffs’ bicycle rack. The rack is still full at mid-morning.' },
      against: { mark: 'Court yard, bicycle rack', note: 'The bicycle rack in the court yard is nearly empty by mid-morning. No military vehicle in the yard.' },
    },
    intercept: {
      for: [
        ['MALE', 'The Aldtor summonses. Your men collect at half past eight.'],
        ['MP OFFICER', 'Addresses typed?'],
        ['MALE', 'Typed. Rank and unit on the return, please.'],
        ['MP OFFICER', 'And the old men with bicycles?'],
        ['MALE', 'Paid to the end of the month.'],
      ],
      against: [
        ['KRANTZ', 'Fourteen to serve today. Two in Rosenfeld.'],
        ['CLERK', 'Your allowance came through for the winter.'],
        ['KRANTZ', 'Good. The chain wants replacing.'],
        ['CLERK', 'Returns in by four.'],
      ],
    },
  },
  surety: {
    photograph: {
      for: ['10:40 — remand gate, two men waiting', '10:52 — foreman out, parcel under arm', '10:55 — three walk toward the tram'],
      against: ['10:30 — wife at remand gate, parcel', '10:33 — parcel handed through hatch', '10:36 — she leaves alone'],
    },
    aerial: {
      for: { mark: 'Remand wing gate', note: 'Three figures walking away from the remand gate toward the tram stop. The gate is shut behind them.' },
      against: { mark: 'Remand wing gate', note: 'One figure at the hatch beside the remand gate, then on the path back alone. Nobody is let out.' },
    },
    intercept: {
      for: [
        ['FEMALE', 'They said eleven o’clock.'],
        ['MALE', 'Bring his good coat. The deeds come back to you after.'],
        ['FEMALE', 'He has to report?'],
        ['MALE', 'Every morning. It’s nothing. He’s home.'],
      ],
      against: [
        ['FEMALE', 'Another twenty-eight days.'],
        ['MALE', 'Did they hear your brother?'],
        ['FEMALE', 'Nobody called him. I’ve paid the canteen again.'],
        ['MALE', 'Take him tobacco on Sunday.'],
      ],
    },
  },
  'deputy-prosecutor': {
    photograph: {
      for: ['16:20 — capital train in, platform two', '16:24 — prosecutor’s clerk greets stranger, two cases', '16:50 — both into court hotel'],
      against: ['08:50 — Dr Vogt at law school steps', '08:52 — files under arm, usher at door', '12:30 — Vogt to luncheon, usual café'],
    },
    aerial: {
      for: { mark: 'Court hotel entrance', note: 'A taxi at the court hotel entrance with luggage going in. The prosecutor’s office car is parked behind it.' },
      against: { mark: 'Law school steps', note: 'Figures on the law school steps at the opening of the list. Nothing at the court hotel.' },
    },
    intercept: {
      for: [
        ['CLERK', 'A room for a month. On the office account.'],
        ['HOTEL', 'The name?'],
        ['CLERK', 'I’ll spell it. [spells name] He comes in on the four o’clock.'],
        ['HOTEL', 'And Dr Vogt’s usual table?'],
        ['CLERK', 'Leave that for now.'],
      ],
      against: [
        ['VOGT', 'The remand list at nine. I’ll take it.'],
        ['CLERK', 'There was talk of someone from the capital.'],
        ['VOGT', 'There is always talk. Have my card ready.'],
        ['CLERK', 'With your initials corrected.'],
      ],
    },
  },
  clemency: {
    photograph: {
      for: ['14:00 — visitors’ door, women queuing', '14:20 — signalman’s mother admitted, parcel', '15:05 — out again, parcel gone'],
      against: ['05:10 — chaplain at main gate, dark', '05:12 — gate opened, official car inside', '06:40 — chaplain out, head down'],
    },
    aerial: {
      for: { mark: 'Prison visitors’ door', note: 'A short queue at the visitors’ door on visiting day. One figure carrying a parcel is admitted.' },
      against: { mark: 'Prison inner yard', note: 'A closed van and an official car in the inner yard beside the north wing. The visitors’ door is shut on a visiting day.' },
    },
    intercept: {
      for: [
        ['FEMALE', 'They’ve given me Thursday afternoon.'],
        ['CHAPLAIN', 'A visit. Then it’s true.'],
        ['FEMALE', 'Fifteen years, they said.'],
        ['CHAPLAIN', 'Bring him socks. They let socks in.'],
      ],
      against: [
        ['CHAPLAIN', 'They want me there before dawn on Thursday.'],
        ['MALE', 'There was a petition.'],
        ['CHAPLAIN', 'It came back. Three copies.'],
        ['MALE', '[long pause] Does his mother know?'],
      ],
    },
  },
  seal: {
    photograph: {
      for: ['11:00 — ministry car at registry steps', '11:12 — courier out, small box, wax seal', '11:14 — car away toward the station'],
      against: ['14:00 — old man at registry door, tool roll', '14:05 — shown in by registrar', '17:30 — out, tool roll, no box'],
    },
    aerial: {
      for: { mark: 'Ministry car, registry steps', note: 'A ministry car at the registry steps, facing the station road. One figure walking to it with a small object.' },
      against: { mark: 'Registry steps', note: 'Nothing at the registry steps. One bicycle against the railing.' },
    },
    intercept: {
      for: [
        ['MINISTRY', 'The box goes on the eleven-forty.'],
        ['REGISTRAR', 'And what do I seal with until the new one comes?'],
        ['MINISTRY', 'Nothing. Hold the judgments.'],
        ['REGISTRAR', 'There are release orders waiting.'],
        ['MINISTRY', 'They will wait.'],
      ],
      against: [
        ['ENGRAVER', 'The R has worn flat. An afternoon’s work.'],
        ['REGISTRAR', 'Here, at my desk.'],
        ['ENGRAVER', 'At your desk. I don’t carry seals about.'],
        ['REGISTRAR', 'Two o’clock, then.'],
      ],
    },
  },
  exhibits: {
    photograph: {
      for: ['09:30 — police van at court store', '09:41 — constable, paraffin can, label tied on', '09:50 — crate in, doors shut'],
      against: ['10:00 — two men at store door, notebooks', '10:02 — clerk unlocks for them', '11:05 — out, notebooks, hands empty'],
    },
    aerial: {
      for: { mark: 'Police van, court store', note: 'A police van backed to the court store door, rear doors open. Figures carrying small objects between door and van.' },
      against: { mark: 'Court store door', note: 'The store door is shut and the yard empty but for a private car by the wall.' },
    },
    intercept: {
      for: [
        ['INSPECTOR', 'One to fourteen. The can first.'],
        ['CLERK', 'The defence haven’t seen them.'],
        ['INSPECTOR', 'They can have photographs.'],
        ['CLERK', 'I’ll want a signature.'],
        ['INSPECTOR', 'You’ll have one.'],
      ],
      against: [
        ['ASSESSOR', 'Ten o’clock at the store?'],
        ['CLERK', 'Ten o’clock. Everything’s on the shelf.'],
        ['ASSESSOR', 'Including the can?'],
        ['CLERK', 'Nothing leaves before the verdict. I have that in writing.'],
      ],
    },
  },
  maintenance: {
    photograph: {
      for: ['15:00 — district court van at side door', '15:08 — clerk with tied bundles, labels showing', '15:20 — van away east'],
      against: ['09:00 — women queue at court three', '09:30 — one with pram, papers in hand', '12:15 — out, two with orders'],
    },
    aerial: {
      for: { mark: 'Van, law school side door', note: 'A small van at the law school side door, bundles stacked on the step beside it.' },
      against: { mark: 'Court three entrance', note: 'A queue of figures at the court three entrance, several with prams.' },
    },
    intercept: {
      for: [
        ['DISTRICT', 'Ninety files. We have shelf room for sixty.'],
        ['REGISTRAR', 'Then make room. They’re labelled.'],
        ['DISTRICT', 'And the mothers?'],
        ['REGISTRAR', 'Written to. By post.'],
        ['DISTRICT', 'That’ll be weeks.'],
      ],
      against: [
        ['FEMALE', 'Is court three sitting on the fourth?'],
        ['CLERK', 'It is. You’re fourth on the list.'],
        ['FEMALE', 'Sixth time.'],
        ['CLERK', 'Bring his letters about the wages.'],
      ],
    },
  },
  fingerprints: {
    photograph: {
      for: ['10:15 — police car at records room door', '10:20 — clerk, long card drawer, both arms', '10:25 — second drawer into boot'],
      against: ['15:00 — court yard stove, stoker', '15:10 — registrar with box, feeding stove', '15:40 — box empty, registrar goes in'],
    },
    aerial: {
      for: { mark: 'Police car, records room', note: 'A police car at the records room door with its boot open. A figure carrying a long narrow object.' },
      against: { mark: 'Court yard stove', note: 'Smoke from the yard stove chimney. Two figures beside it, one holding a box.' },
    },
    intercept: {
      for: [
        ['POLICE', 'All the cards. The acquittals as well.'],
        ['CLERK', 'Those were to be destroyed.'],
        ['POLICE', 'They were to be sent to us. Leave the dates off.'],
        ['CLERK', 'I’ll need a requisition.'],
        ['POLICE', 'It has been made.'],
      ],
      against: [
        ['REGISTRAR', 'Keep the stove up after three.'],
        ['STOKER', 'How much is there?'],
        ['REGISTRAR', 'One box. Cards.'],
        ['STOKER', 'The police were asking after cards.'],
        ['REGISTRAR', 'They’ll have the certificate.'],
      ],
    },
  },
  'law-reports': {
    photograph: {
      for: ['13:00 — ministry lorry at library door', '13:15 — tea chest, bound volumes, gilt spines', '14:30 — tailboard up, chests roped'],
      against: ['14:00 — advocate into library, robe bag', '14:30 — two more, with files', '16:45 — librarian locks up'],
    },
    aerial: {
      for: { mark: 'Lorry, library wing', note: 'A lorry at the library wing with square loads on its bed, consistent with tea chests. A line of figures carrying.' },
      against: { mark: 'Library wing', note: 'No vehicle at the library wing. Bicycles at the rack by the door.' },
    },
    intercept: {
      for: [
        ['LIBRARIAN', 'Everything before forty-five?'],
        ['MINISTRY', 'And the commentaries.'],
        ['LIBRARIAN', 'Counsel use them every week.'],
        ['MINISTRY', 'Counsel will use the new ones.'],
      ],
      against: [
        ['LIBRARIAN', 'New labels for the old reports.'],
        ['ADVOCATE', 'They stay, then.'],
        ['LIBRARIAN', 'They stay. The committee has paid for the year.'],
      ],
    },
  },

  // North Quay
  paymaster: {
    photograph: {
      for: ['16:30 — paymaster at pay office door', '16:32 — desk clock, cardboard box, no hat', '16:40 — finance officer in, briefcase'],
      against: ['06:55 — paymaster arrives, hat, umbrella', '07:30 — dockhand at his window, cap off', '12:45 — paymaster back from lunch'],
    },
    aerial: {
      for: { mark: 'Quay pay office', note: 'A command car at the pay office door in working hours, driver waiting. One figure leaving on foot with a bulky object.' },
      against: { mark: 'Quay pay office', note: 'A short line at the paymaster’s side window. No vehicle at the door.' },
    },
    intercept: {
      for: [
        ['BANK', 'We need a new specimen signature for the quay account.'],
        ['FINANCE', 'You’ll have it on Monday. Captain’s rank.'],
        ['BANK', 'And the old authority?'],
        ['FINANCE', 'Lapses on Friday. He has been paid his leave.'],
      ],
      against: [
        ['BANK', 'Your authority is renewed for the year.'],
        ['PAYMASTER', 'About time. Send the card back with the runner.'],
        ['BANK', 'Any change of signatory?'],
        ['PAYMASTER', 'None. I’m still here.'],
      ],
    },
  },
  'lock-keeper': {
    photograph: {
      for: ['10:00 — barge alongside lock house', '10:10 — wardrobe out, keeper’s wife watching', '11:30 — command boatman at gate winch'],
      against: ['07:15 — keeper at winch, gate opening', '07:20 — barge through, keeper waves', '09:00 — keeper at lock house door, pipe'],
    },
    aerial: {
      for: { mark: 'Upper lock house', note: 'A barge moored at the lock house with furniture on its deck. A uniformed figure at the gate winch.' },
      against: { mark: 'Upper lock', note: 'Lower gates open, one barge in the chamber. A single figure at the winch.' },
    },
    intercept: {
      for: [
        ['HOUSING', 'The lock house is let from the first.'],
        ['MALE', 'And the keeper?'],
        ['HOUSING', 'Has until the end of the month.'],
        ['MALE', 'Forty years on that lock.'],
        ['HOUSING', 'I only do the tenancies.'],
      ],
      against: [
        ['KEEPER', 'Renewed. Another year.'],
        ['FEMALE', 'And the boot money?'],
        ['KEEPER', 'Drawn for the winter. I counted it on the sill.'],
      ],
    },
  },
  salvage: {
    photograph: {
      for: ['09:00 — command launch over wreck buoy', '09:20 — diver in helmet, command crew at pump', '11:00 — civil barge tied up at quay'],
      against: ['09:00 — civil salvage barge at wreck buoy', '09:25 — firm’s diver over side, own pump', '12:00 — air hose still paying out'],
    },
    aerial: {
      for: { mark: 'Command launch, wreck buoy', note: 'A grey launch at the wreck buoy with a pump on deck. The civil salvage barge lies at the quay, derrick lowered.' },
      against: { mark: 'Salvage barge, wreck buoy', note: 'The civil salvage barge at the wreck buoy, derrick raised, air bubbles alongside.' },
    },
    intercept: {
      for: [
        ['MALE', 'The firm’s men are off the wreck from tomorrow.'],
        ['SALVOR', 'Who goes down?'],
        ['MALE', 'Our own. The hose is ordered.'],
        ['SALVOR', 'And our share of the grain?'],
        ['MALE', 'A week’s money. Take it.'],
      ],
      against: [
        ['SALVOR', 'Another fortnight on the pump.'],
        ['MALE', 'The command won’t want it?'],
        ['SALVOR', 'They asked about divers and got no further. We go down at nine.'],
      ],
    },
  },
  'tug-captain': {
    photograph: {
      for: ['06:30 — upriver launch at stage', '06:34 — tug master, sea bag, wife on stage', '06:45 — launch away upstream'],
      against: ['06:30 — harbour tug, steam up', '06:35 — master in wheelhouse, cap on', '06:50 — tug away, lighter in tow'],
    },
    aerial: {
      for: { mark: 'Upriver launch, landing stage', note: 'A launch leaving the stage upstream. The harbour tug lies at its berth without steam.' },
      against: { mark: 'Harbour tug, midstream', note: 'The harbour tug under way with a lighter in tow, smoke at its funnel.' },
    },
    intercept: {
      for: [
        ['FEMALE', 'He goes on the half past six.'],
        ['MALE', 'For how long?'],
        ['FEMALE', 'They didn’t say. My card has been taken back.'],
        ['MALE', 'Come to us on Sunday.'],
      ],
      against: [
        ['MASTER', 'Night tow again. Third this week.'],
        ['FEMALE', 'There was talk of upriver.'],
        ['MASTER', 'Talk. My mess money’s paid to Christmas.'],
      ],
    },
  },
  'returned-cashier': {
    photograph: {
      for: ['06:40 — pay office side door', '06:43 — returned cashier admitted, key handed over', '07:00 — second wicket opens'],
      against: ['06:30 — labour exchange yard, open lorry', '06:35 — returned cashier climbs aboard', '06:40 — lorry off toward brickworks'],
    },
    aerial: {
      for: { mark: 'Quay pay office wickets', note: 'Two lines at the pay office wickets where only one has formed on recent frames.' },
      against: { mark: 'Lorry, exchange yard', note: 'An open lorry leaving the labour exchange yard with a load of standing men, on the brickworks road.' },
    },
    intercept: {
      for: [
        ['MALE', 'He starts Monday. Second wicket.'],
        ['CASHIER', 'After the west?'],
        ['MALE', 'He has a work card. Don’t ask him about it.'],
        ['CASHIER', 'I’ve counted his float.'],
      ],
      against: [
        ['FEMALE', 'They’ve sent him to the brickworks.'],
        ['MALE', 'Not the quay?'],
        ['FEMALE', 'Struck off. They said he could be grateful for a card at all.'],
      ],
    },
  },
  icebreaker: {
    photograph: {
      for: ['05:45 — ice-breaker, smoke at funnel', '05:50 — crew kit bags lashed on deck', '06:10 — under way upstream'],
      against: ['08:00 — ice-breaker at berth, fire banked', '12:00 — watchman on deck, brazier', '16:00 — unchanged, warps doubled'],
    },
    aerial: {
      for: { mark: 'Ice-breaker berth', note: 'The ice-breaker berth is empty. A wake upstream of the quay.' },
      against: { mark: 'Ice-breaker berth', note: 'The ice-breaker at its berth with doubled warps and a thin trail of smoke.' },
    },
    intercept: {
      for: [
        ['MASTER', 'Steam at five. Upriver.'],
        ['MALE', 'And the quay channel?'],
        ['MASTER', 'Not in my orders. Three weeks’ money in advance.'],
        ['MALE', 'The barges will be caught.'],
      ],
      against: [
        ['MASTER', 'Stand-by again. Fire banked.'],
        ['MALE', 'No orders for upriver?'],
        ['MASTER', 'None. The barge owners have paid their share.'],
      ],
    },
  },
  'pontoon-crane': {
    photograph: {
      for: ['07:00 — two tugs alongside crane', '07:15 — jib lowered and lashed, tow lines', '07:40 — crane under tow, upstream'],
      against: ['08:00 — crane jib swinging over barge', '10:00 — grab full of coal', '15:00 — still working, barge low'],
    },
    aerial: {
      for: { mark: 'Floating crane, under tow', note: 'The floating crane under tow by two tugs, jib lowered. Its North Quay berth is empty.' },
      against: { mark: 'Floating crane, North Quay', note: 'The floating crane at its berth with its jib over a loaded barge.' },
    },
    intercept: {
      for: [
        ['TOW MASTER', 'Two tugs at seven for the crane.'],
        ['MALE', 'Where to?'],
        ['TOW MASTER', 'Inland harbour. The mooring’s paid.'],
        ['MALE', 'Then who lifts on the quay?'],
        ['TOW MASTER', 'Men with their backs.'],
      ],
      against: [
        ['DRIVER', 'Winter rate. Coal barges till the freeze.'],
        ['FEMALE', 'And the gloves?'],
        ['DRIVER', 'Saturday. The crane isn’t going anywhere.'],
      ],
    },
  },
  tobacco: {
    photograph: {
      for: ['13:00 — customs shed doors open', '13:10 — bales on handcart, command guard', '14:30 — lighter low in water'],
      against: ['07:00 — customs shed, padlock on', '09:00 — lightermen sitting on bollards', '12:05 — lightermen leave, no work done'],
    },
    aerial: {
      for: { mark: 'Customs shed, lighter berth', note: 'A lighter at the customs shed berth, its deck stacked with bales. Shed doors open.' },
      against: { mark: 'Customs shed', note: 'Shed doors closed, an empty lighter alongside, a group of figures idle on the quay.' },
    },
    intercept: {
      for: [
        ['MALE', 'The bales go as command stores.'],
        ['CUSTOMS', 'They’re in my auction.'],
        ['MALE', 'Take them out of it.'],
        ['CUSTOMS', 'The importer has a claim.'],
        ['MALE', 'He may write to us.'],
      ],
      against: [
        ['CUSTOMS', 'Auction on the fifteenth. The tobacco is lot nine.'],
        ['MALE', 'The command asked about it.'],
        ['CUSTOMS', 'They asked. The shed key is still in my pocket.'],
      ],
    },
  },
  'fishing-boats': {
    photograph: {
      for: ['08:00 — naval launch at fishing berth', '08:12 — boats roped in line, sailors aboard', '08:40 — line away downstream'],
      against: ['08:00 — fishing boats moored, eleven', '12:00 — watchman on stage, brazier', '16:00 — owners mending nets'],
    },
    aerial: {
      for: { mark: 'Fishing berth, North Quay', note: 'The fishing berth is empty. A line of small boats astern of a launch, downstream.' },
      against: { mark: 'Fishing berth, North Quay', note: 'Eleven small boats at the fishing berth, nets spread on the quay.' },
    },
    intercept: {
      for: [
        ['MALE', 'The basin wants them by noon.'],
        ['WATCHMAN', 'And us?'],
        ['MALE', 'Paid off. The navy guards its own.'],
        ['WATCHMAN', 'What about the nets?'],
        ['MALE', 'The owners can apply.'],
      ],
      against: [
        ['WATCHMAN', 'Another week on the boats.'],
        ['FEMALE', 'They’re staying?'],
        ['WATCHMAN', 'Staying. The owners are coming to see to their nets.'],
      ],
    },
  },
  'grain-lighters': {
    photograph: {
      for: ['18:40 — boom crew at winch, lamps lit', '19:10 — boom open, first lighter through', '19:55 — fourth lighter through'],
      against: ['18:30 — boom shut, chain taut', '21:00 — boom shut, crew gone', '23:00 — no lights below boom'],
    },
    aerial: {
      for: { mark: 'North Quay boom', note: 'At first light a line of loaded lighters lies moored above the boom. They were below it on the last sortie.' },
      against: { mark: 'North Quay boom', note: 'The boom closed across the channel. Nothing moored on either side of it.' },
    },
    intercept: {
      for: [
        ['GANGER', 'Night money for Thursday.'],
        ['MALE', 'How many coming through?'],
        ['GANGER', 'Four lighters. Western flags.'],
        ['MALE', 'Keep the lamps low.'],
      ],
      against: [
        ['GRAIN OFFICE', 'The boom?'],
        ['MALE', 'Shut at dusk, all month.'],
        ['GRAIN OFFICE', 'Then it goes by rail.'],
        ['MALE', 'A week, at least.'],
      ],
    },
  },

  // Rosenfeld
  'new-household': {
    photograph: {
      for: ['15:00 — bus at service door, capital plates', '15:06 — women with cases, aprons folded on top', '15:20 — local maid out, bundle'],
      against: ['07:00 — service door, local maids arrive', '07:05 — housekeeper with two new girls', '07:10 — door shut behind them'],
    },
    aerial: {
      for: { mark: 'Bus, commandant’s service door', note: 'A single-deck bus at the service door of the commandant’s house, luggage on its roof rack.' },
      against: { mark: 'Commandant’s service door', note: 'Figures at the service door in the morning. No vehicle in the lane.' },
    },
    intercept: {
      for: [
        ['HOUSEKEEPER', 'Twelve aprons, tapes blank.'],
        ['FEMALE', 'And our girls?'],
        ['HOUSEKEEPER', 'A week’s money. His own people come on Tuesday.'],
        ['FEMALE', 'All of them?'],
        ['HOUSEKEEPER', 'All of them. From the capital.'],
      ],
      against: [
        ['HOUSEKEEPER', 'Two more from the square, if the exchange has them.'],
        ['EXCHANGE', 'For the new commandant?'],
        ['HOUSEKEEPER', 'He keeps the house as it is. Send them Monday.'],
      ],
    },
  },
  cook: {
    photograph: {
      for: ['14:00 — kitchen gate, house two', '14:02 — cook out with bundle, guard behind', '14:05 — gate shut, bolt drawn'],
      against: ['09:00 — grocer’s van at kitchen gate', '09:04 — cook signs, sacks carried in', '09:10 — van away, gate shut'],
    },
    aerial: {
      for: { mark: 'House two kitchen gate', note: 'One figure leaving the kitchen gate with a bundle. A second figure stays at the gate after she has gone.' },
      against: { mark: 'House two kitchen gate', note: 'A grocer’s van at the kitchen gate, sacks on the path.' },
    },
    intercept: {
      for: [
        ['STEWARD', 'Count everything. The cloths as well.'],
        ['MALE', 'Is she going?'],
        ['STEWARD', 'Today. No reference.'],
        ['MALE', 'The other houses?'],
        ['STEWARD', 'Will have been told.'],
      ],
      against: [
        ['COOK', 'Twenty pounds turned up in the dry store. Wrong shelf.'],
        ['STEWARD', 'So that’s finished.'],
        ['COOK', 'It is. I’ve cakes to start.'],
      ],
    },
  },
  'drivers-pass': {
    photograph: {
      for: ['09:00 — commandant’s car at house door', '09:02 — new driver at wheel, cap too large', '09:05 — car away, turns east'],
      against: ['09:00 — commandant’s car, regular driver', '09:20 — boundary post, pass shown', '09:22 — car through, barrier up'],
    },
    aerial: {
      for: { mark: 'Boundary post, Rosenfeld road', note: 'No car of the commandant’s pattern at the boundary post during the Monday crossing hour.' },
      against: { mark: 'Boundary post, Rosenfeld road', note: 'A staff car passing the barrier at the boundary post in the Monday crossing hour.' },
    },
    intercept: {
      for: [
        ['PASS OFFICE', 'The driver’s pass is cancelled from Saturday.'],
        ['MALE', 'He has family over there.'],
        ['PASS OFFICE', 'That is why. Motor pool.'],
        ['MALE', 'Who drives on Monday?'],
        ['PASS OFFICE', 'Somebody without family.'],
      ],
      against: [
        ['DRIVER', 'Monday, the usual crossing.'],
        ['FEMALE', 'Your pass?'],
        ['DRIVER', 'Stamped to March. Mind you mend that pocket.'],
      ],
    },
  },
  governess: {
    photograph: {
      for: ['10:00 — deputy’s door, trunk on step', '10:03 — governess in travelling coat, boy at gate', '10:06 — car away toward boundary'],
      against: ['14:00 — governess with two children, skates', '14:20 — at the pond edge', '16:00 — back up the hill'],
    },
    aerial: {
      for: { mark: 'Deputy commandant’s house', note: 'A car at the front door with a trunk on its luggage rack. One small figure by the gate.' },
      against: { mark: 'Rosenfeld pond', note: 'Small figures on the ice of the pond, one adult at the edge.' },
    },
    intercept: {
      for: [
        ['FEMALE', 'She goes on Thursday. A reference, and her fare.'],
        ['MALE', 'The children?'],
        ['FEMALE', 'He won’t have a western woman in the house. Not now.'],
        ['MALE', 'The boy will take it badly.'],
      ],
      against: [
        ['GOVERNESS', 'Skating on Sunday, if it holds.'],
        ['FEMALE', 'You’re staying the winter?'],
        ['GOVERNESS', 'Madam asked me. I’ve taken my name off the registry.'],
      ],
    },
  },
  'block-warden': {
    photograph: {
      for: ['10:00 — man with armband, square', '10:15 — notebook open, woman in doorway', '11:30 — still going door to door'],
      against: ['08:00 — caretaker with broom, square', '10:00 — caretaker at door, rent book', '12:00 — caretaker on bench, pipe'],
    },
    aerial: {
      for: { mark: 'Temporary rooms, square', note: 'One figure moving door to door along the temporary rooms. Small groups standing in doorways behind him.' },
      against: { mark: 'Temporary rooms, square', note: 'The square quiet. One figure sweeping by the pump.' },
    },
    intercept: {
      for: [
        ['MALE', 'Every room. Names and stamps.'],
        ['FEMALE', 'And if they haven’t stamps?'],
        ['MALE', 'Then they have a week.'],
        ['FEMALE', 'The caretaker never—'],
        ['MALE', 'The caretaker isn’t the warden.'],
      ],
      against: [
        ['CARETAKER', 'Rents on Friday. Same as ever.'],
        ['FEMALE', 'There was talk of a warden.'],
        ['CARETAKER', 'I’m the warden. I’ve the armband to prove it.'],
      ],
    },
  },
  'house-three': {
    photograph: {
      for: ['08:30 — two vans at house three', '08:45 — dresser out, crate numbers chalked', '11:00 — vans away, station road'],
      against: ['15:00 — house three, ladder at porch', '15:10 — man fixing lamps over door', '16:30 — lamps lit, door shut'],
    },
    aerial: {
      for: { mark: 'Vans, house three', note: 'Two removal vans at house three with large pieces on the drive between them.' },
      against: { mark: 'House three', note: 'Nothing on the drive of house three. Lamps hung over the porch.' },
    },
    intercept: {
      for: [
        ['REMOVER', 'Two vans, then the wagon at the station.'],
        ['STEWARD', 'Everything numbered.'],
        ['REMOVER', 'The family’s dresser as well?'],
        ['STEWARD', 'Everything.'],
      ],
      against: [
        ['REMOVER', 'You’ve cancelled?'],
        ['STEWARD', 'The chairs are wanted for New Year.'],
        ['REMOVER', 'I had a wagon booked.'],
        ['STEWARD', 'Then unbook it.'],
      ],
    },
  },
  'cellar-papers': {
    photograph: {
      for: ['11:00 — van at house eight area steps', '11:08 — two men, heavy laundry sacks', '11:30 — eleventh sack, doors shut'],
      against: ['10:00 — man with satchel at area steps', '10:02 — steward unlocks cellar', '13:00 — man out, notebook'],
    },
    aerial: {
      for: { mark: 'Van, house eight area', note: 'A van at the area steps of house eight, figures carrying sacks up from below street level.' },
      against: { mark: 'House eight area steps', note: 'No vehicle at house eight. One figure at the area steps.' },
    },
    intercept: {
      for: [
        ['MALE', 'Sacks. Clean ones, from the laundry.'],
        ['STEWARD', 'For the cellar?'],
        ['MALE', 'All of it. The archive needn’t trouble.'],
        ['STEWARD', 'They wrote asking.'],
        ['MALE', 'They have been answered.'],
      ],
      against: [
        ['ARCHIVIST', 'Ten o’clock at the cellar.'],
        ['STEWARD', 'I have the key. Nobody else.'],
        ['ARCHIVIST', 'Good. I’ll list it where it lies.'],
      ],
    },
  },
  'officers-wives': {
    photograph: {
      for: ['07:30 — lorry with trunks, house five', '07:40 — wife and two children, eiderdown roll', '08:10 — lorry to station'],
      against: ['16:00 — school gate, mothers waiting', '16:03 — officers’ children out, satchels', '16:10 — walk back up to houses'],
    },
    aerial: {
      for: { mark: 'Lorry, Rosenfeld houses', note: 'An open lorry stacked with trunks moving between the requisitioned houses.' },
      against: { mark: 'Rosenfeld school gate', note: 'Figures gathered at the school gate at four. Nothing loading at the houses.' },
    },
    intercept: {
      for: [
        ['FEMALE', 'The train on Tuesday. Trunks by Monday night.'],
        ['MALE', 'All the families?'],
        ['FEMALE', 'All of us. The school has been told.'],
        ['MALE', 'Before Christmas, then.'],
      ],
      against: [
        ['FEMALE', 'The heavy curtains are up.'],
        ['MALE', 'You’re staying?'],
        ['FEMALE', 'Through the winter. The children have their examinations.'],
      ],
    },
  },
  coal: {
    photograph: {
      for: ['08:00 — coal cart at house cellar chute', '08:05 — sacks tipped, square’s ticket on cart', '09:00 — square bunker empty'],
      against: ['08:00 — coal cart at the square', '08:10 — sacks into bunker by pump', '08:30 — women with buckets'],
    },
    aerial: {
      for: { mark: 'Coal cart, house chutes', note: 'A coal cart at the cellar chutes of the requisitioned houses. The bunker by the pump is empty.' },
      against: { mark: 'Square bunker', note: 'A heap of coal in the bunker by the pump in the square.' },
    },
    intercept: {
      for: [
        ['MERCHANT', 'The square’s ration goes to the houses?'],
        ['STEWARD', 'Down the laundry chute.'],
        ['MERCHANT', 'And the rooms?'],
        ['STEWARD', 'Will apply.'],
        ['MERCHANT', '[pause] I’ll put it in writing that I was told.'],
      ],
      against: [
        ['MERCHANT', 'Tipped at the bunker, as usual.'],
        ['CARETAKER', 'By the bucket, then. Fair shares.'],
        ['MERCHANT', 'Nobody said otherwise.'],
      ],
    },
  },
  wireless: {
    photograph: {
      for: ['09:30 — van in the square, security men', '09:40 — man with wireless set, aerial trailing', '10:30 — van loaded, sets stacked'],
      against: ['11:00 — man posts notice by pump', '11:02 — notice: list of stations', '11:30 — lodgers reading it'],
    },
    aerial: {
      for: { mark: 'Van, temporary rooms', note: 'A van in the square, figures crossing to it from several doors. The aerial wires along the room roofs are down.' },
      against: { mark: 'Temporary rooms roofs', note: 'Aerial wires still strung along the room roofs, as on earlier sorties.' },
    },
    intercept: {
      for: [
        ['MALE', 'Every set in the rooms. Receipts if they insist.'],
        ['FEMALE', 'Some have licences.'],
        ['MALE', 'Cancelled.'],
        ['FEMALE', 'And the common room?'],
        ['MALE', 'That one stays.'],
      ],
      against: [
        ['STEWARD', 'The sets stay. The notice lists the stations.'],
        ['FEMALE', 'They won’t take them?'],
        ['STEWARD', 'Licences renewed at the old fee.'],
      ],
    },
  },

  // Glassworks
  'switch-guard': {
    photograph: {
      for: ['21:50 — guard at switch room door, rifle', '21:52 — electrician hands over key', '22:30 — light under door, guard inside'],
      against: ['22:00 — electrician at switch room', '22:05 — door locked, key to ring', '22:10 — walks to the gate'],
    },
    aerial: {
      for: { mark: 'Switch room annex', note: 'A sentry box newly placed at the switch room door, with a fresh cable run along the wall to the guardhouse.' },
      against: { mark: 'Switch room annex', note: 'The switch room annex as on earlier frames. No sentry post at its door.' },
    },
    intercept: {
      for: [
        ['MALE', 'Your bell is wired?'],
        ['GUARDHOUSE', 'Rings here. We send a man at ten.'],
        ['MALE', 'And the electricians?'],
        ['GUARDHOUSE', 'Sign the book. Like everyone.'],
      ],
      against: [
        ['NIGHT FITTER', 'Locked up. Key on the ring.'],
        ['FOREMAN', 'There was talk of a guard.'],
        ['NIGHT FITTER', 'Talk. The canteen has no ticket for one.'],
      ],
    },
  },
  chemist: {
    photograph: {
      for: ['16:00 — laboratory door, chemist out', '16:02 — box of books, guard at elbow', '16:05 — through works gate'],
      against: ['09:00 — laboratory window, lamp lit', '09:15 — chemist at balance, notebook', '12:00 — chemist to canteen'],
    },
    aerial: {
      for: { mark: 'Laboratory block', note: 'A command car at the laboratory block. One figure leaving on foot toward the gate.' },
      against: { mark: 'Laboratory block', note: 'Bicycles in the laboratory rack. No vehicle at the door.' },
    },
    intercept: {
      for: [
        ['MALE', 'The analyses go to the bureau man from now on.'],
        ['SUPPLIER', 'Not to her?'],
        ['MALE', 'Not to her.'],
        ['SUPPLIER', 'She knows our sand.'],
        ['MALE', 'He will learn it.'],
      ],
      against: [
        ['SUPPLIER', 'Your analysis is in the post, to you by name.'],
        ['CHEMIST', 'Good. The winter batch is mine to weigh.'],
        ['SUPPLIER', 'They didn’t change it?'],
        ['CHEMIST', 'Nobody has said so.'],
      ],
    },
  },
  'council-ballot': {
    photograph: {
      for: ['22:10 — canteen door, queue', '22:20 — ballot box on trestle, two tellers', '23:30 — count, loudspeaker on wall'],
      against: ['19:30 — canteen, projector set up', '19:40 — film starts, hall half empty', '21:10 — committee list pinned at gate'],
    },
    aerial: {
      for: { mark: 'Works canteen', note: 'A line of figures at the canteen door at shift change, longer than on any earlier frame.' },
      against: { mark: 'Works gate notice board', note: 'Figures grouped at the gate notice board reading a single posted sheet.' },
    },
    intercept: {
      for: [
        ['MALE', 'Ballot after the late shift.'],
        ['FEMALE', 'A real one?'],
        ['MALE', 'Box and tellers. The old names can stand.'],
        ['FEMALE', 'I’ll believe it when they count.'],
      ],
      against: [
        ['MALE', 'There’s a film on in the canteen.'],
        ['FEMALE', 'And the council?'],
        ['MALE', 'They’ve appointed a committee. The list is on the gate.'],
      ],
    },
  },
  'rebuild-engineers': {
    photograph: {
      for: ['14:00 — car at works stores, capital plates', '14:05 — five men, drawing tubes, cases', '14:20 — lamps lit, upper windows'],
      against: ['07:00 — bricklayers at furnace, barrows', '07:30 — crown bricks coming down', '12:00 — ganger on scaffold, plans'],
    },
    aerial: {
      for: { mark: 'Works stores', note: 'A car at the stores building, luggage on its roof. The furnace crown is intact.' },
      against: { mark: 'Main furnace crown', note: 'The furnace crown stripped back, scaffolding up and barrows on the walkway.' },
    },
    intercept: {
      for: [
        ['BUREAU', 'The bricks to our order, not the company’s.'],
        ['SUPPLIER', 'And the company bricklayers?'],
        ['BUREAU', 'Will labour.'],
        ['SUPPLIER', 'They built that furnace.'],
        ['BUREAU', 'They can watch it rebuilt.'],
      ],
      against: [
        ['GANGER', 'Monday on the crown. Lights along the top.'],
        ['SUPPLIER', 'Company account?'],
        ['GANGER', 'Company account. Nobody from the capital.'],
      ],
    },
  },
  'copper-cable': {
    photograph: {
      for: ['10:00 — security car at works gate', '10:03 — gatekeeper led out of lodge, cap in hand', '10:05 — relief man in lodge'],
      against: ['06:00 — gatekeeper at lodge window', '06:05 — checks passes, shift coming in', '11:00 — still at his window'],
    },
    aerial: {
      for: { mark: 'Works gate lodge', note: 'A car at the gate lodge. Two figures crossing from the lodge to it.' },
      against: { mark: 'Works gate lodge', note: 'The shift streaming past the gate lodge. No vehicle there.' },
    },
    intercept: {
      for: [
        ['MALE', 'Forty yards. His name goes on it.'],
        ['UNION', 'He wants a representative.'],
        ['MALE', 'He may have one.'],
        ['UNION', 'Today?'],
        ['MALE', 'He is being collected.'],
      ],
      against: [
        ['STORES', 'Wrong drum. Forty yards, all there.'],
        ['UNION', 'Then the gatekeeper—'],
        ['STORES', 'Has nothing to answer. The electrician signed for it.'],
      ],
    },
  },
  generator: {
    photograph: {
      for: ['09:00 — low loader at furnace house', '09:30 — generator on chains, leads coiled', '10:00 — away toward barracks'],
      against: ['11:00 — furnace house door open', '11:05 — standby set running, exhaust', '11:20 — electrician with meter'],
    },
    aerial: {
      for: { mark: 'Low loader, furnace house', note: 'A low loader at the furnace house with a single heavy load on its bed.' },
      against: { mark: 'Furnace house', note: 'Exhaust from the standby set’s stack beside the furnace house. No vehicle.' },
    },
    intercept: {
      for: [
        ['MALE', 'The set goes to the barracks on Thursday.'],
        ['ELECTRICIAN', 'And if the city cuts out?'],
        ['MALE', 'The board has promised supply.'],
        ['ELECTRICIAN', 'Promised.'],
        ['MALE', 'In writing.'],
      ],
      against: [
        ['BOARD', 'Keep your standby. Cuts are coming.'],
        ['ELECTRICIAN', 'It’s on test now. New brushes.'],
        ['BOARD', 'Good. You’ll need it.'],
      ],
    },
  },
  sand: {
    photograph: {
      for: ['11:00 — sand train on main line', '11:02 — passes works siding, points set against', '15:00 — hopper empty, no wagons'],
      against: ['09:00 — sand wagons in works siding', '09:20 — tipping into hopper', '12:00 — hopper full, wagons empty'],
    },
    aerial: {
      for: { mark: 'Works siding', note: 'The works siding empty and the hopper uncovered. Sand wagons on the main line beyond.' },
      against: { mark: 'Works sand hopper', note: 'A rake of wagons in the works siding at the hopper.' },
    },
    intercept: {
      for: [
        ['QUARRY', 'November’s sand goes inland.'],
        ['MALE', 'Veyr gets nothing?'],
        ['QUARRY', 'Cullet. They have cullet.'],
        ['MALE', 'Short time on the bottle line, then.'],
      ],
      against: [
        ['QUARRY', 'Your sand on Tuesday. Wet, I’m afraid.'],
        ['MALE', 'The hopper has a new motor.'],
        ['QUARRY', 'Same as always, then.'],
      ],
    },
  },
  'window-glass': {
    photograph: {
      for: ['08:00 — goods wagon at packing shed', '08:10 — glass crate, capital depot stencil', '09:00 — wagon doors shut and sealed'],
      against: ['08:00 — repair office lorry at shed', '08:15 — glass crates loaded in straw', '08:40 — lorry toward bombed blocks'],
    },
    aerial: {
      for: { mark: 'Wagon, packing shed', note: 'A covered wagon at the packing shed with crates on the bank beside it.' },
      against: { mark: 'Lorry, packing shed', note: 'A municipal lorry at the packing shed loading flat crates.' },
    },
    intercept: {
      for: [
        ['MALE', 'All the window glass to the depot.'],
        ['REPAIR', 'We have glaziers booked.'],
        ['MALE', 'Unbook them. Spring.'],
        ['REPAIR', 'The blocks have no windows.'],
      ],
      against: [
        ['REPAIR', 'Glass on Monday?'],
        ['MALE', 'Your crates are packed. City order.'],
        ['REPAIR', 'The glaziers start Tuesday.'],
      ],
    },
  },
  'works-ambulance': {
    photograph: {
      for: ['09:00 — ambulance at garage, new plate', '09:05 — roof lamp, cross painted out', '09:10 — soldier drives it out'],
      against: ['09:00 — ambulance at surgery door', '09:05 — nurse tries the bell', '15:00 — still at surgery door'],
    },
    aerial: {
      for: { mark: 'Works garage', note: 'The bay where the ambulance stands on earlier frames is empty.' },
      against: { mark: 'Works surgery', note: 'A light van with a roof marking at the surgery door, as on earlier frames.' },
    },
    intercept: {
      for: [
        ['MALE', 'The ambulance goes to the garrison.'],
        ['NURSE', 'And the furnace men?'],
        ['MALE', 'The brigade covers you.'],
        ['NURSE', 'From across the city.'],
      ],
      against: [
        ['NURSE', 'The bell works. They hear it in the batch house.'],
        ['MALE', 'Good. It stays with you.'],
        ['NURSE', 'Nobody said otherwise?'],
        ['MALE', 'Nobody.'],
      ],
    },
  },
  'furnace-men': {
    photograph: {
      for: ['05:30 — bus at works gate, escort', '05:35 — furnace men with bundles, wives at rail', '05:45 — bus away east'],
      against: ['06:00 — furnace shift change', '06:05 — full crew in at the gate', '06:10 — night men going home'],
    },
    aerial: {
      for: { mark: 'Bus, works gate', note: 'A bus at the works gate with a crowd along the railings.' },
      against: { mark: 'Furnace house', note: 'Shift change at the furnace house as on earlier frames.' },
    },
    intercept: {
      for: [
        ['MALE', 'Twenty names. Bus at half past five.'],
        ['FEMALE', 'Where to?'],
        ['MALE', 'Write care of the hostel.'],
        ['FEMALE', 'Which hostel?'],
        ['MALE', 'You’ll be told.'],
      ],
      against: [
        ['LABOUR', 'The list goes back to the district.'],
        ['MALE', 'The furnace can’t spare them.'],
        ['LABOUR', 'That’s what I told them.'],
      ],
    },
  },

  // Observatory Hill
  'rotating-chair': {
    photograph: {
      for: ['10:00 — conference room door, nominee', '10:02 — eastern delegates on their feet', '10:30 — nominee in chair, gavel'],
      against: ['10:00 — outgoing chairman in', '10:05 — nominee at western table', '12:00 — chairman adjourns, nominee still seated'],
    },
    aerial: {
      for: { mark: 'Institute main entrance', note: 'Cars of all four delegations together at the main entrance, rather than at their separate doors.' },
      against: { mark: 'Institute entrances', note: 'Each delegation’s cars at its own entrance, as on earlier sorties.' },
    },
    intercept: {
      for: [
        ['SECRETARY', 'The welcome in our language. Short.'],
        ['MALE', 'So we accept him.'],
        ['SECRETARY', 'We stand when he enters. Nothing more.'],
        ['MALE', 'The capital agrees?'],
        ['SECRETARY', 'It does.'],
      ],
      against: [
        ['SECRETARY', 'Objection reserved. In both texts.'],
        ['MALE', 'Then the old man stays.'],
        ['SECRETARY', 'Until we say otherwise.'],
      ],
    },
  },
  correspondent: {
    photograph: {
      for: ['09:40 — correspondent at gallery stairs', '09:42 — two officials, press card held up', '09:50 — at gate, typewriter case'],
      against: ['09:40 — correspondent up gallery stairs', '09:45 — in his seat, notebook out', '12:30 — out with the other press'],
    },
    aerial: {
      for: { mark: 'Institute gate', note: 'One figure walking out of the institute gate with a case at session time. Two figures watch from the gate.' },
      against: { mark: 'Press entrance', note: 'Press cars parked at the press entrance in the usual number.' },
    },
    intercept: {
      for: [
        ['PRESS OFFICER', 'His card is revoked.'],
        ['GALLERY', 'On whose authority?'],
        ['PRESS OFFICER', 'The delegation’s. He goes today.'],
        ['GALLERY', 'His agency will ask.'],
        ['PRESS OFFICER', 'They may ask.'],
      ],
      against: [
        ['GALLERY', 'Renewed for the quarter.'],
        ['CORRESPONDENT', 'No trouble from the east?'],
        ['GALLERY', 'Their press officer signed it himself.'],
      ],
    },
  },
  'closed-sessions': {
    photograph: {
      for: ['14:00 — closed-session door, usher waiting', '14:03 — two strangers with earphones, eastern escort', '14:10 — pool interpreters on bench outside'],
      against: ['14:00 — pool interpreters at door', '14:02 — glossaries under arm, admitted', '17:00 — out, coats on'],
    },
    aerial: {
      for: { mark: 'Eastern entrance', note: 'An eastern car setting down more passengers at its entrance than the delegation’s own number.' },
      against: { mark: 'Eastern entrance', note: 'The eastern entrance as on earlier sorties.' },
    },
    intercept: {
      for: [
        ['SECRETARY', 'Our own people for the closed sittings.'],
        ['POOL', 'You booked nobody from us.'],
        ['SECRETARY', 'There was no need.'],
        ['POOL', 'The glossary—'],
        ['SECRETARY', 'Keep it.'],
      ],
      against: [
        ['POOL', 'Two for each closed sitting?'],
        ['SECRETARY', 'Two. I have initialled the glossary.'],
        ['POOL', 'Not your own people?'],
        ['SECRETARY', 'They are needed elsewhere.'],
      ],
    },
  },
  'staff-officer': {
    photograph: {
      for: ['11:00 — eastern car at commission door', '11:02 — thin man in greatcoat, two escorts', '11:05 — handed to western officers'],
      against: ['11:00 — commission door, Red Cross man', '11:30 — still waiting, parcel', '12:00 — leaves with parcel'],
    },
    aerial: {
      for: { mark: 'Commission door', note: 'Vehicles of two delegations drawn up nose to nose at the commission door.' },
      against: { mark: 'Commission door', note: 'One figure waiting at the commission door. No eastern vehicle.' },
    },
    intercept: {
      for: [
        ['LIAISON', 'Clothes and a parcel. His size will have changed.'],
        ['MALE', 'Eleven o’clock.'],
        ['LIAISON', 'And his wife?'],
        ['MALE', 'Tell her tomorrow. When he’s across.'],
      ],
      against: [
        ['LIAISON', 'The parcel came back again.'],
        ['MALE', 'Post it.'],
        ['LIAISON', 'He’s still under—'],
        ['MALE', 'Investigation. Post it.'],
      ],
    },
  },
  'eastern-secretary': {
    photograph: {
      for: ['08:00 — institute flats, delegation car', '08:05 — secretary, two cases, wife', '08:10 — new man at eastern door'],
      against: ['08:55 — secretary out of flats', '08:58 — walks to institute with files', '09:00 — in at eastern door'],
    },
    aerial: {
      for: { mark: 'Institute flats', note: 'A car at the flats with luggage on its rack.' },
      against: { mark: 'Institute flats, eastern door', note: 'One figure on the path from the flats to the eastern entrance.' },
    },
    intercept: {
      for: [
        ['MALE', 'His flat is free from the first.'],
        ['PORTER', 'And who comes?'],
        ['MALE', 'A colleague. He won’t want the interpreters about.'],
        ['PORTER', 'I see.'],
      ],
      against: [
        ['SECRETARY', 'My committee till spring. Book her again.'],
        ['POOL', 'You’re staying, then.'],
        ['SECRETARY', 'My flat is renewed.'],
      ],
    },
  },
  'survey-maps': {
    photograph: {
      for: ['10:00 — eastern officer, flat portfolio', '10:02 — portfolio opened, survey sheet', '10:15 — map room door shut'],
      against: ['10:00 — stationer’s boy, linen rolls', '10:05 — map room clerk signs', '10:10 — boy leaves with empty basket'],
    },
    aerial: {
      for: { mark: 'Map room annex', note: 'An eastern car at the map room annex, which no delegation car has used on earlier sorties.' },
      against: { mark: 'Map room annex', note: 'A delivery tricycle at the map room annex.' },
    },
    intercept: {
      for: [
        ['SECRETARY', 'The margins translated by Thursday.'],
        ['MAP ROOM', 'You’re sending the originals?'],
        ['SECRETARY', 'The originals. Have your press ready.'],
      ],
      against: [
        ['MAP ROOM', 'Tracings only?'],
        ['SECRETARY', 'The legend, for a tracing. The sheets stay with us.'],
        ['MAP ROOM', 'I’ll order linen.'],
      ],
    },
  },
  gallery: {
    photograph: {
      for: ['09:30 — families at eastern entrance', '09:40 — usher leads them in, card on door', '10:00 — gallery full, women in front row'],
      against: ['09:30 — families at eastern entrance', '11:00 — notice on door, still waiting', '16:00 — still there at dusk'],
    },
    aerial: {
      for: { mark: 'Eastern entrance', note: 'The space before the eastern entrance is clear at mid-morning, where a crowd stood on the earlier sortie.' },
      against: { mark: 'Eastern entrance', note: 'A crowd of figures in front of the eastern entrance through the day.' },
    },
    intercept: {
      for: [
        ['USHER', 'Forty chairs, the gallery.'],
        ['PORTER', 'Who for?'],
        ['USHER', 'The families at the eastern door.'],
        ['PORTER', 'They agreed to that?'],
        ['USHER', 'There’s a card on the door.'],
      ],
      against: [
        ['USHER', 'Gallery locked.'],
        ['PORTER', 'For repairs?'],
        ['USHER', 'That’s what the notice says.'],
        ['PORTER', 'They’ll stand there all day.'],
      ],
    },
  },
  airmen: {
    photograph: {
      for: ['14:00 — boundary post, bearer party', '14:10 — coffin across barrier, four men', '14:40 — fourth coffin into hearse'],
      against: ['14:00 — boundary post, bearer party', '15:00 — bearer party still waiting', '16:00 — party leaves, hearse empty'],
    },
    aerial: {
      for: { mark: 'Boundary post', note: 'A lorry on the eastern side of the post and a hearse on the western, both with rear doors open.' },
      against: { mark: 'Boundary post', note: 'A hearse on the western side of the post. Nothing on the eastern side.' },
    },
    intercept: {
      for: [
        ['CHAPLAIN', 'Four coffins. Two o’clock at the post.'],
        ['MALE', 'The effects?'],
        ['CHAPLAIN', 'Listed. The ring is for the mother.'],
      ],
      against: [
        ['CHAPLAIN', 'Nothing at the post?'],
        ['MALE', 'Not established, they say.'],
        ['CHAPLAIN', 'Then the service waits.'],
      ],
    },
  },
  'east-wing': {
    photograph: {
      for: ['08:00 — removal vans at eastern entrance', '08:15 — desks and cabinets out', '11:00 — vans away into town'],
      against: ['10:00 — ladder at eastern wing', '10:05 — workmen hang curtains', '11:00 — new curtains drawn across'],
    },
    aerial: {
      for: { mark: 'Eastern entrance', note: 'Two removal vans at the eastern entrance, furniture on the steps.' },
      against: { mark: 'Eastern wing', note: 'Nothing at the eastern entrance. Ladders against the eastern wing.' },
    },
    intercept: {
      for: [
        ['EXCHANGE', 'Your lines to the town address?'],
        ['MALE', 'From Monday.'],
        ['EXCHANGE', 'All of them?'],
        ['MALE', 'All of them.'],
      ],
      against: [
        ['EXCHANGE', 'Two more extensions in the eastern wing.'],
        ['MALE', 'And curtains, God help us.'],
        ['EXCHANGE', 'You’re settling in.'],
      ],
    },
  },
  'relief-parcels': {
    photograph: {
      for: ['07:00 — relief lorry at warehouse', '07:20 — parcels with printed labels', '07:40 — lorry onto camp road'],
      against: ['07:00 — warehouse doors shut', '12:00 — doors still shut', '16:00 — doors still shut, no lorry'],
    },
    aerial: {
      for: { mark: 'Camp road', note: 'A lorry on the camp road, its load sheeted.' },
      against: { mark: 'Relief warehouse', note: 'Warehouse doors closed. Nothing on the camp road.' },
    },
    intercept: {
      for: [
        ['WAREHOUSE', 'Lorry booked for the camp road.'],
        ['MALE', 'The labels?'],
        ['WAREHOUSE', 'Inspected, released. In both languages.'],
      ],
      against: [
        ['WAREHOUSE', 'Back in store?'],
        ['MALE', 'Further study, they say.'],
        ['WAREHOUSE', 'Through the winter, then.'],
      ],
    },
  },

  // South Station
  'yard-master': {
    photograph: {
      for: ['08:00 — yard master’s cabin, brass plate off', '08:05 — new man, party badge, at door', '08:20 — old yard master out, kettle'],
      against: ['07:00 — yard master at cabin door', '07:30 — walks the sidings, lamp', '12:00 — signing cards at his desk'],
    },
    aerial: {
      for: { mark: 'Yard master’s cabin', note: 'A staff car beside the yard master’s cabin, which is reached on foot on earlier frames.' },
      against: { mark: 'Goods yard sidings', note: 'One figure walking the sidings from the cabin. No vehicle in the yard.' },
    },
    intercept: {
      for: [
        ['MALE', 'He takes the cabin on Monday.'],
        ['UNION', 'He has never worked a yard.'],
        ['MALE', 'He will learn.'],
        ['UNION', 'And the old man?'],
        ['MALE', 'The flat goes to the new one.'],
      ],
      against: [
        ['YARD MASTER', 'Winter rota signed.'],
        ['UNION', 'There was talk.'],
        ['YARD MASTER', 'My rent’s gone from my pay. I’m staying.'],
      ],
    },
  },
  'lamp-boy': {
    photograph: {
      for: ['06:00 — works train, eastern platform', '06:05 — apprentice, kit bag, mother', '06:10 — train out, mother on platform'],
      against: ['07:00 — carriage shop door', '07:30 — apprentice at wheel set, hammer', '12:00 — lunch on the step'],
    },
    aerial: {
      for: { mark: 'Eastern platform', note: 'A works train at the eastern platform with a small group seeing it off.' },
      against: { mark: 'Carriage shop', note: 'Carriage shop doors open, figures at the wheel sets.' },
    },
    intercept: {
      for: [
        ['FEMALE', 'He goes tomorrow. The locomotive works.'],
        ['MALE', 'His overalls?'],
        ['FEMALE', 'I’ll fetch them from the shop.'],
      ],
      against: [
        ['FOREMAN', 'Axle course in January. Countersigned.'],
        ['MALE', 'He stays?'],
        ['FOREMAN', 'He stays. The hostel has no room.'],
      ],
    },
  },
  'western-examiner': {
    photograph: {
      for: ['08:00 — boundary road, western examiner', '08:02 — guard, hand up, pass held', '08:05 — examiner walks back'],
      against: ['08:00 — boundary road, western examiner', '08:02 — pass shown, barrier up', '09:00 — both examiners at a wagon'],
    },
    aerial: {
      for: { mark: 'Boundary road', note: 'One figure walking back from the boundary road in the goods yard toward the western side.' },
      against: { mark: 'Boundary road', note: 'Two figures together at a wagon on the eastern side of the boundary road.' },
    },
    intercept: {
      for: [
        ['GUARD', 'His pass is cancelled.'],
        ['MALE', 'He examines the western side.'],
        ['GUARD', 'Not from this side.'],
      ],
      against: [
        ['WESTERN', 'Stamped to March.'],
        ['EXAMINER', 'Then Thursday, my road.'],
        ['WESTERN', 'I’ll bring the brake sheets.'],
      ],
    },
  },
  stationmaster: {
    photograph: {
      for: ['07:30 — inspection trolley on south line', '07:32 — old stationmaster aboard, bowler', '08:00 — at station office door'],
      against: ['08:00 — station office, new stationmaster', '08:05 — platform staff gathered', '08:30 — staff disperse to platforms'],
    },
    aerial: {
      for: { mark: 'South line', note: 'A small trolley on the south line with two figures aboard.' },
      against: { mark: 'Station office', note: 'A group of figures at the station office door.' },
    },
    intercept: {
      for: [
        ['TRIBUNAL', 'Uncontested. He goes back on Monday.'],
        ['MALE', 'He’ll want the reports.'],
        ['TRIBUNAL', 'Then give them to him.'],
      ],
      against: [
        ['TRIBUNAL', 'Struck off.'],
        ['FEMALE', 'He’s been offered the trams.'],
        ['TRIBUNAL', 'He’d better take it.'],
      ],
    },
  },
  cleaners: {
    photograph: {
      for: ['06:00 — conscript gang at cleaning road', '06:05 — guard, conscripts with buckets', '06:30 — women at gate, turned away'],
      against: ['06:00 — women cleaners at their van', '06:10 — down the carriage line', '10:00 — tea at the van'],
    },
    aerial: {
      for: { mark: 'Cleaning road', note: 'A lorry at the cleaning road and a column of figures in line along the carriages.' },
      against: { mark: 'Cleaning road', note: 'Figures along the carriages and the cleaners’ van at the end of the road.' },
    },
    intercept: {
      for: [
        ['MALE', 'The gang starts Monday.'],
        ['FOREWOMAN', 'And my women?'],
        ['MALE', 'A week’s pay.'],
        ['FOREWOMAN', 'They have children.'],
      ],
      against: [
        ['FOREWOMAN', 'The coat allowance came.'],
        ['MALE', 'You’re staying.'],
        ['FOREWOMAN', 'Hooks in the van. That’s staying.'],
      ],
    },
  },
  'sealed-wagon': {
    photograph: {
      for: ['22:00 — sealed wagon at boundary road', '22:01 — seal without railway number, chalk mark', '22:05 — wagon through, barrier down'],
      against: ['14:00 — sealed wagon at boundary', '14:05 — doors open, customs man', '14:30 — doors closed, resealed'],
    },
    aerial: {
      for: { mark: 'Boundary road wagons', note: 'A single wagon on the western side of the boundary road, set apart from the rest of the train.' },
      against: { mark: 'Boundary road wagons', note: 'A wagon at the boundary road with its doors open and figures beside it.' },
    },
    intercept: {
      for: [
        ['MALE', 'Chalk it examined.'],
        ['EXAMINER', 'I haven’t opened it.'],
        ['MALE', 'You don’t open it.'],
      ],
      against: [
        ['CUSTOMS', 'Every sealed wagon this week.'],
        ['EXAMINER', 'I opened it. Machine parts.'],
        ['CUSTOMS', 'Seals matched?'],
        ['EXAMINER', 'Matched.'],
      ],
    },
  },
  'coal-hoppers': {
    photograph: {
      for: ['10:00 — eastern sidings, coal hoppers', '10:05 — loaded, sheeted, no engine', '16:00 — hoppers still standing, unmoved'],
      against: ['10:00 — coal train at boundary road', '10:05 — loaded hoppers crossing the line', '10:20 — train away west'],
    },
    aerial: {
      for: { mark: 'Eastern sidings', note: 'A long rake of loaded hoppers in the eastern sidings without an engine.' },
      against: { mark: 'Boundary road', note: 'A loaded coal train on the boundary road, heading west.' },
    },
    intercept: {
      for: [
        ['MALE', 'Hoppers in the eastern sidings.'],
        ['POWER STATION', 'Our coal?'],
        ['MALE', 'Not this week.'],
        ['POWER STATION', 'We have six days.'],
      ],
      against: [
        ['POWER STATION', 'December times confirmed.'],
        ['MALE', 'Forty hoppers passed.'],
        ['POWER STATION', 'Good. We’ll keep the lights on.'],
      ],
    },
  },
  expellees: {
    photograph: {
      for: ['05:00 — old thirds at boundary road', '05:05 — faces at windows, children', '05:30 — western platform, blankets'],
      against: ['10:00 — scrap road, old thirds', '12:00 — coaches unchanged, no engine', '16:00 — coaches unchanged, doors shut'],
    },
    aerial: {
      for: { mark: 'Western platform', note: 'A long train at the western platform with a crowd on the platform beside it.' },
      against: { mark: 'Scrap road', note: 'Twelve old coaches standing on the scrap road.' },
    },
    intercept: {
      for: [
        ['CAMP', 'Six hundred, by rail.'],
        ['MALE', 'When?'],
        ['CAMP', 'Tomorrow at five.'],
        ['MALE', 'Soup for six hundred.'],
      ],
      against: [
        ['CAMP', 'The train?'],
        ['MALE', 'Cancelled.'],
        ['CAMP', 'The blankets go back, then.'],
      ],
    },
  },
  'museum-crates': {
    photograph: {
      for: ['14:00 — sprung van at goods dock', '14:05 — museum crates, fragile stencil', '15:00 — van doors shut and sealed'],
      against: ['08:00 — sprung van, parcels run', '08:05 — ordinary parcels loaded, sacks', '08:10 — van away on parcels run'],
    },
    aerial: {
      for: { mark: 'Goods dock', note: 'A van at the goods dock with large flat crates beside it.' },
      against: { mark: 'Goods dock', note: 'Ordinary parcels traffic at the goods dock.' },
    },
    intercept: {
      for: [
        ['MALE', 'Sprung van, Thursday.'],
        ['MUSEUM', 'The trustees protest.'],
        ['MALE', 'Noted.'],
      ],
      against: [
        ['MUSEUM', 'We open on the first Sunday.'],
        ['MALE', 'The van?'],
        ['MUSEUM', 'Not needed. Nothing is leaving.'],
      ],
    },
  },
  'dining-car': {
    photograph: {
      for: ['10:00 — dining car in officers’ club siding', '10:05 — curtains up, range gone', '10:30 — siding gate locked'],
      against: ['09:00 — excursion train, dining car', '09:05 — orphanage children boarding diner', '09:10 — train out, diner fourth'],
    },
    aerial: {
      for: { mark: 'Officers’ club siding', note: 'A single coach in the siding behind the officers’ club.' },
      against: { mark: 'Excursion platform', note: 'An excursion train at the platform with a crowd of small figures.' },
    },
    intercept: {
      for: [
        ['MALE', 'The diner goes to the club.'],
        ['CATERING', 'And the orphanage excursion?'],
        ['MALE', 'Can use a buffet car.'],
      ],
      against: [
        ['CATERING', 'Linen ordered for Christmas.'],
        ['MALE', 'The diner runs?'],
        ['CATERING', 'It runs.'],
      ],
    },
  },
};
