// Each standing source has a personal transcript for every case at their desk.
const interviews = {
  "Mara Keel": {
    "breakwater": {
      supports: [
        "Chain across the ramp.",
        "Padlock through it.",
        "Shutters down at the ticket hatch.",
        "Last crossing rubbed off the slate.",
      ],
      disputes: [
        "Gangway down.",
        "Bow line in the deckhand’s fist.",
        "Lamp lit over the boarding gate.",
        "Ticket punch clicking.",
      ],
    },
    "berth": {
      supports: [
        "Outer pier swept clear.",
        "Mail carts on the long quay.",
        "Bag nets laid out by the outer steps.",
        "Porters wheeling east.",
      ],
      disputes: [
        "Inner crane manned.",
        "Bags stacked by the short gangway.",
        "Quay door open at the usual berth.",
        "Mail hooks on the inner rail.",
      ],
    },
    "bunks": {
      supports: [
        "Blankets back in our arms.",
        "Door shut on the last watch.",
        "Bed slips handed back.",
        "Crew bags out in the rain.",
      ],
      disputes: [
        "Dry kit under every bunk.",
        "Crew boots by the beds.",
        "Fresh pillowcases issued.",
        "Night watch asleep upstairs.",
      ],
    },
  },
  "Tom Arlen": {
    "breakwater": {
      supports: [
        "I went to check my bag in and the porter handed it back.",
        "They sent the pram ahead of me back up the slope.",
        "I still had my fare in my hand when the clerk pulled the blind.",
        "Even the woman with the season pass was sent upstairs.",
      ],
      disputes: [
        "They punched my ticket and waved me down the gangway.",
        "I had to move my basket to let a pram go aboard.",
        "The porter took my bag all the way to the boat.",
        "I could hear the deckhand calling for foot passengers.",
      ],
    },
    "berth": {
      supports: [
        "I followed the porter till we were past the inner shed.",
        "They asked me to carry the bag hooks out to the far steps.",
        "The lads with the handcart took the long way down the pier.",
        "I had to walk past the fish stalls to find the mail crew.",
      ],
      disputes: [
        "I found my usual porter under the clock by the inner steps.",
        "They made room for my trolley beside the old mail hatch.",
        "I could see the mail crew from the inner waiting room.",
        "They sent me back to the short pier with the empty sacks.",
      ],
    },
    "bunks": {
      supports: [
        "I came off watch and had to ask the café to keep my bag.",
        "The warden told us to try the rooms above the chandlery.",
        "We’d walked up from the boat only to walk back with our kits.",
        "I lent my coat to a lad who had to wait outside.",
      ],
      disputes: [
        "I helped the last man carry his kit to an upstairs bunk.",
        "They found a pillow even for the late engineer.",
        "We left our wet boots together outside the dormitory.",
        "I had to whisper because the watch was already asleep.",
      ],
    },
  },
  "Ida Shaw": {
    "breakwater": {
      supports: [
        "My ticket has a refund stamp.",
        "The sailing board shows a dash against our boat.",
        "The quay copy has the last departure crossed out.",
        "They put the cash tray away with passengers still in line.",
      ],
      disputes: [
        "My stub has the punch for the last crossing.",
        "There’s a berth number chalked beside the sailing.",
        "The clerk opened the gate against the passenger list.",
        "My bag has a cabin tag tied to it.",
      ],
    },
    "berth": {
      supports: [
        "The cart docket gives the outer berth.",
        "There’s a mail tally clipped to the far landing post.",
        "The outer shed has signed for the bag nets.",
        "My collection chit says to allow the extra walk.",
      ],
      disputes: [
        "The usual berth is still booked to the mail boat.",
        "My receipt has the inner shed stamp.",
        "The inner crane sheet lists a mail lift.",
        "The bag tally is waiting at the town landing.",
      ],
    },
    "bunks": {
      supports: [
        "My bed chit came back marked full.",
        "Two crew names ran off the bottom of the room list.",
        "The next watch signed the book at a different hostel.",
        "The warden wrote a second address on my slip.",
      ],
      disputes: [
        "The register gives each crew name a bunk.",
        "I signed for the last bundle of sheets.",
        "The night watch left its keys at breakfast.",
        "Every bed chit in our bundle had a room number.",
      ],
    },
  },
  "Ada Vale": {
    "north-ward": {
      supports: [
        "Mrs Pell can’t read the annex sign from her chair. Someone’s turned it so she can.",
        "I’ve pinned the annex address inside my patient’s coat.",
        "We packed the little cushion that fits the annex chairs.",
        "The nurse made me promise to walk my patient to the other door.",
      ],
      disputes: [
        "My patient likes the chair by the surgery window. They’ve saved it for her.",
        "The nurse put his stick in its usual corner by the surgery scales.",
        "I was asked to bring her in by the front door as usual.",
        "There’s a warm wrap waiting on his chair at the main surgery.",
      ],
    },
    "laundry": {
      supports: [
        "I put a towel aside for the night nurse. She says the clean ones are still wet.",
        "My patient had to keep yesterday’s pillowcase on. They’re waiting on that belt again.",
        "The nurse is counting sheets by beds occupied. She only does that when the run’s in doubt.",
        "I’ve tucked the last dry flannel in the ward cupboard.",
      ],
      disputes: [
        "You can feel the warm crease in my ward’s top sheet.",
        "I’ve put out the clean pillowcase with the soft seam for Mrs Pell.",
        "The towels came through dry enough for the night nurse to fold.",
        "The driver has a clean bundle with our ward tie.",
      ],
    },
    "rides": {
      supports: [
        "I wrapped her knees before we went out. I had to unwrap them again at home.",
        "I knew he’d missed his ride when he came back asking for his slippers.",
        "Her tea went cold on the kerb while the appointment time went by.",
        "The surgery rang me. His chair by the scales was still empty.",
        "I had to undo the blanket on her knees when we brought her home.",
        "The nurse still had his empty chair by the scales at closing.",
        "Her appointment time came and went on the clock above the stop.",
        "I carried the same unopened flask back to the ward.",
      ],
      disputes: [
        "My patient left her cushion in the van. I fetched it while the nurse called her in.",
        "He put his stick in my hand on the surgery steps, just as he always does.",
        "She was still wearing the ride chit on her coat in the waiting room.",
        "I took his damp scarf off while the nurse found his card.",
        "I buttoned her coat in the clinic porch after the ride.",
        "My patient left a damp umbrella in the van outside reception.",
        "She put her stick down by the nurse’s scales.",
        "The driver brought her cushion in after her.",
      ],
    },
    "meals": {
      supports: [
        "Mrs Pell always asks me to cut her pudding. Today there was just the spoon.",
        "I took my own bread down to the window bed.",
        "His soup lid was warm in my hand, but there wasn’t a bowl to put it on.",
        "I helped the nurse divide the last potato between two plates.",
        "I scraped the ladle down the pot for the last bed.",
        "My patient had her hand on the tray and no plate to put on it.",
        "I gave up my own bread for the bed by the window.",
        "The nurse was still looking for supper when the trolley went back.",
      ],
      disputes: [
        "She wanted the crust cut off her pudding. I took the knife round.",
        "The man by the window had gravy on both cuffs.",
        "I got to the last bedside and my patient asked me to lift her supper lid.",
        "I tucked a napkin under his chin before he started his soup.",
        "There was gravy on the last lid I lifted.",
        "My patient asked me to cut the pudding she’d just been given.",
        "I wiped a ring of soup off every table on the round.",
        "The end bed sent its plate back clean.",
      ],
    },
  },
  "Sam Fen": {
    "north-ward": {
      supports: [
        "Where do they want the van? Round by the annex bins, the driver told me.",
        "I asked for the surgery key. Somebody handed me the annex one.",
        "The porter called across the road for help with the couch. Annex door, he said.",
        "What did the nurse take across? The bag she keeps for appointments.",
      ],
      disputes: [
        "I called across to the nurse and she waved me in at the surgery door.",
        "Where’s the queue? At the old front desk, right back to the steps.",
        "I asked who had the surgery key. The receptionist held it up from behind her desk.",
        "The driver asked me which entrance and the woman at reception called out, this one.",
      ],
    },
    "laundry": {
      supports: [
        "Hear that squeal? Each time the drum came round, the fitter winced.",
        "The driver called for the linen. Ask me when it’s dry, said the washer.",
        "I asked what to load. Somebody pointed at the belt hanging off the drum.",
        "Which bundles are ready? The washer held up two wet hands.",
      ],
      disputes: [
        "What did they do with the load? Shifted it into the other drum while we waited.",
        "The driver called for ward linen and the girl at the press pushed over a full cart.",
        "I asked if they’d make the run. The washer tossed me a dry towel.",
        "They called the ward number and I wheeled the bundle out myself.",
      ],
    },
    "rides": {
      supports: [
        "Who was going to tell the nurse? We settled that between us walking home.",
        "I called to the driver about the people by the sign. He was past us by then.",
        "The dispatcher asked me for landmarks. I gave her the same stop twice.",
        "We asked the shopkeeper for the time. He offered us chairs.",
        "I walked out to meet the van and ended up walking my neighbour home.",
        "We watched the shop next to the stop close for dinner.",
        "By the time the dispatcher found us a lift the surgery door was shut.",
        "There were patients waiting where the driver said he’d picked them up.",
      ],
      disputes: [
        "Who got the walker down? The driver did, right outside the clinic.",
        "The nurse called out a name and the woman who’d sat beside me in the van answered.",
        "I asked where to wait for the return. We were already in the clinic porch.",
        "The dispatcher rang the clinic and the receptionist put one of our passengers on.",
        "We got the wheelchair clear of the door and the van went back for the next round.",
        "I rode beside a man who knew every bend on the way to the clinic.",
        "We got off at the surgery and folded the little step back into the van.",
        "I carried a lady’s shopping from the van to the waiting room.",
      ],
    },
    "meals": {
      supports: [
        "What do you tell the last bed when all you’ve got left is the ladle?",
        "The nurse asked for another helping. All the kitchen sent up was a tin opener.",
        "I called after the trolley. The fellow pushing it turned the empty pot towards me.",
        "We asked which beds were waiting. Hands went up at the far end.",
        "I walked down to stores with two cold lids and nothing under them.",
        "We got through the first row at a fair pace and then somebody called for more.",
        "I had to explain the wait to the man who’d set out his knife and fork.",
        "We went through the cupboard looking for something to put on the last trolley.",
      ],
      disputes: [
        "Want another spoon? That was all the last fellow had to ask for.",
        "I asked the end patient what he’d had. He told me exactly what was wrong with the peas.",
        "The cook called up to count empty plates. We sent her the whole ward’s worth.",
        "Seconds, anybody? The nurse still had the pot on the trolley.",
        "I took my time over the last bed because her tray was still hot.",
        "We carried the dishes back in two trips, one for each row.",
        "There was enough for the nurse to ask everyone how big a helping they wanted.",
        "I had to find another spoon for the last patient’s pudding.",
      ],
    },
  },
  "Kit Lowe": {
    "north-ward": {
      supports: [
        "Two addresses on that card. Under the new ink you can just see the surgery number.",
        "I nearly went to the old desk myself. The arrow to the annex is on the back of the board.",
        "The old waiting room had a directions board by the door.",
        "They gave me the walking route with my appointment.",
      ],
      disputes: [
        "I checked the address twice because somebody had borrowed the annex stamp. It’s our surgery.",
        "The front door number is faint on the card. Hold it to the window and you can read it.",
        "The appointment tickets still carry the front-desk stamp.",
        "There’s a fresh pad of tickets at the surgery hatch.",
      ],
    },
    "laundry": {
      supports: [
        "I signed for a bundle once before I saw it. This time I lifted the flap. Wet sheets.",
        "There ought to be a weight as well as a load number. Look at the empty weight box.",
        "The dispatch board still shows yesterday’s batch.",
        "The ward rang me to count the sheets left in store.",
      ],
      disputes: [
        "I took the tie off one bundle to be sure we had dry linen underneath.",
        "I allowed for the weight of the trolley. There’s a full ward load on it.",
        "The driver has a signed linen tally.",
        "The press sheet lists our batch as dry.",
      ],
    },
    "rides": {
      supports: [
        "It’s easy to tick a name when a ticket’s printed. I took the unused tickets back myself.",
        "I put a mark against the patients still on the kerb after the van had gone.",
        "There were patient names on the missed-ride sheet.",
        "I had to give the stop address twice.",
        "The desk put my patient down for another pickup.",
        "I took the unused travel slips back to reception.",
        "The driver’s return has an empty box against our stop.",
        "I had to write the appointment off in the day book.",
      ],
      disputes: [
        "An arrival stamp can be late. I waited till the last passenger actually got out.",
        "I checked the walking stick by the clinic door. Same initials as the last pickup card.",
        "I saw the driver cross off the final pickup at the clinic door.",
        "There was a return ticket under each appointment card.",
        "The receptionist took my ride slip with the appointment card.",
        "I saw a clinic stamp on the driver’s return sheet.",
        "My pickup was ticked off at the surgery desk.",
        "The patient signed the outward leg before asking about the ride home.",
      ],
    },
    "meals": {
      supports: [
        "Count the dinners, not the lids. I lifted two lids with bare plates underneath.",
        "I’d included the jar of spoons in my count. Take that off and there’s a bed going short.",
        "The pantry asked me how many patients were still waiting.",
        "I signed for fewer dinners than there were beds.",
        "The ward sent a second order after the meal round.",
        "I had to write an allowance for two unserved beds.",
        "There’s a ring round the short count in the returns book.",
        "I took a reserve tin out against a missing dinner.",
      ],
      disputes: [
        "A tray on the trolley proves very little. I walked to the end bed and saw the dinner there.",
        "I counted again after the last patient got his dish. Every place was served.",
        "The ward signed the full issue slip.",
        "I counted a used bowl against the last name too.",
        "The end room signed for its trays with the rest.",
        "I counted every lid back against a patient on the sheet.",
        "The last bed had a used place card clipped to the return.",
        "My kitchen copy shows the full issue received.",
      ],
    },
  },
  "Leon Bell": {
    "halcyon": {
      supports: [
        "You can hear the chairs folding from the street. They usually do that after the show.",
        "They were putting the music stands away, feet first into the rack.",
        "The pianist shut the lid with the programs still in a pile.",
        "I tried the stage door and somebody inside was drawing the bolt.",
      ],
      disputes: [
        "Someone’s tuning the low strings. That takes longer than setting the seats out.",
        "I heard the same opening bar twice through the stage door.",
        "The pianist has the soft pedal squeaking again.",
        "The usher gave us the quiet sign from the head of the aisle.",
      ],
    },
    "recital": {
      supports: [
        "There’s a little echo from that side-room speaker. They’ve been testing it since tuning.",
        "I had to carry a stand sideways to get past the people in the main aisle.",
        "The usher asked how much of the music gets through the side door.",
        "I could hear the queue outside over the piano.",
      ],
      disputes: [
        "You could hear an empty seat spring back almost anywhere in the main room.",
        "The players are tuning and there are still whole rows free.",
        "The spare speaker is back in the music cupboard with its cord coiled.",
        "Nobody’s had to turn a stand to squeeze another chair in.",
      ],
    },
    "lights": {
      supports: [
        "We got as far as the long note when the lamps went. Nobody played the next bar.",
        "The silence after that cut lasted long enough for a page to fall off a stand.",
        "The conductor tapped for a fresh start once the lights came back.",
        "I heard bows go back on strings together after the dark.",
      ],
      disputes: [
        "I counted through the change and they didn’t lose a beat.",
        "The solo came in right on the heel of the chorus, flicker and all.",
        "The bass player could still see the little lamp over his score.",
        "The last chord landed with the curtain, bang on time.",
      ],
    },
  },
  "Ruth Moss": {
    "halcyon": {
      supports: [
        "My sister wanted front seats. The girl with the refund tin told her to keep her coat on.",
        "The little boy by the hatch had to take his ticket home whole. He’d wanted the torn half.",
        "They sent the first family back down the hall steps.",
        "I watched the ticket seller roll up the bill.",
      ],
      disputes: [
        "There was a girl too small to see over the hatch. The usher came round and took her ticket himself.",
        "My sister put her coat on my lap to keep her seat while the players came in.",
        "I watched a little boy hand his ticket up to the usher.",
        "The players were taking their coats off behind the screen.",
      ],
    },
    "recital": {
      supports: [
        "My sister and I can squeeze. The usher said even squeezing wouldn’t do it and took us to the side door.",
        "I kept the family together at the back of the queue. Our slips all had the side room on them.",
        "I had to stand aside for the usher with the overflow sign.",
        "You could hear the tuning through both sets of doors.",
      ],
      disputes: [
        "They let my sister swap seats twice till she found one where she could see.",
        "Even the family who came in during the tuning got a row to themselves in the main hall.",
        "My friends came late and still sat together.",
        "I walked straight from the ticket desk to an aisle seat.",
      ],
    },
    "lights": {
      supports: [
        "The child in front thought it was the interval. We sat in the dark till they could start again.",
        "My sister started to clap in the silence and the usher put a finger to his lips.",
        "They had to begin the verse again when the lights came back.",
        "The violinist put her bow down till she could see the page.",
      ],
      disputes: [
        "My sister knows all the words. She sang under her breath right through that flicker.",
        "The child in front could still see the fiddler’s red scarf at the back of the stage.",
        "We saw the last entrance just when we expected it.",
        "They took their bows under the little stage lamps.",
      ],
    },
  },
  "Cleo Ward": {
    "halcyon": {
      supports: [
        "Stand on the steps and look in. You can see the ticket money going out the same hatch it went into.",
        "I’ve turned the queue back towards the bus stop.",
        "You’d have to climb over the stacked chairs to reach your seat.",
        "The afternoon bill’s face down in the lobby.",
      ],
      disputes: [
        "From the door you can see the ushers walking people all the way to their seats.",
        "Leave the centre aisle clear, they told us. They were bringing the players in.",
        "I put the wheelchair gap back in the front row.",
        "The ticket queue runs in at the left and comes out beside the stalls.",
      ],
    },
    "recital": {
      supports: [
        "Follow the queue round the cloakroom and it comes back on itself.",
        "I can’t fit another chair between the last row and the door latch.",
        "People with tickets are standing right where the main door swings.",
        "They’ve asked me to walk the queue through to the side room.",
      ],
      disputes: [
        "From the main doors I can see clear strips of red seats.",
        "Put the late arrivals on the aisle and you still have room to move.",
        "I can walk the whole queue in without opening the side door.",
        "The extra chairs are nested tight against the side-room wall.",
      ],
    },
    "lights": {
      supports: [
        "When the lamps went I could find the exit but I couldn’t see a face on the stage. They stopped there.",
        "The usher walked the aisle with a torch while the players sat still.",
        "I was holding the curtain out of somebody’s way when the stage went black and quiet.",
        "We stayed in the rows until the conductor could see the players again.",
      ],
      disputes: [
        "You could pick out the players from the back row through the whole scene.",
        "The corridor went dark but you could follow every entrance on the lit stage.",
        "I walked a latecomer down the aisle without missing a line of the song.",
        "The reserve lamp threw the bow shadows all the way across the set.",
      ],
    },
  },
  "Inez Park": {
    "grid": {
      supports: [
        "One dip I’d put down to a sticky pen. Both district traces dipped on transfer.",
        "The city panel went amber on the trial and stayed there after we changed feeds.",
        "The reserve dial should rise as the main one falls. It sat on the stop.",
        "It’s the gap between the two traces that bothers me. Neither feed took the trial load.",
      ],
      disputes: [
        "Main needle down, spare up. That’s a clean transfer.",
        "I put both trial charts to the light. Neither district trace broke.",
        "If the spare hadn’t taken the load, that dial would have stayed on its stop. It rose.",
        "The reserve lamp came in before the main one went out.",
      ],
    },
    "crown-hill": {
      supports: [
        "The pen didn’t skip. That notch has a falling edge and a rising edge.",
        "The bypass never picked up the trial load. I had the meter on it.",
        "Under test the local needle went clean off its normal mark.",
        "The feeder lamp took its time coming back after the trial.",
      ],
      disputes: [
        "I watched the two needles exchange readings. The local supply held.",
        "The bypass was carrying load before the fitter lifted the test switch.",
        "I’ve had the recorder running through the trial. It drew a level line.",
        "A lamp can stay green on a sticky contact. The load reading held too.",
      ],
    },
    "bells": {
      supports: [
        "A twitch of the arm doesn’t make a stroke. I watched it stop short of the bell.",
        "The keeper tried the striker and all I heard below was the return spring.",
        "The spare hammer still has oil paper round its head.",
        "The repair pin’s in the striker on the bench. Nothing on that bench can ring the tower.",
      ],
      disputes: [
        "The spare head is heavier. You can hear the difference from the yard on the trial.",
        "I watched the hammer clear the rim after it struck. A proper ringing stroke.",
        "The keeper got an answer from the man listening below.",
        "The test note carried over the yard fan.",
      ],
    },
    "post": {
      supports: [
        "I checked the counter clock against mine. Both were past closing when the sack came in.",
        "The late stamp on our receipt agrees with my own entry at the hatch.",
        "They had already locked the ordinary sorting tray when I took the bag.",
        "I was there for the weighing. It went on the late sheet.",
      ],
      disputes: [
        "The clock was running true when I signed. There was still time on the round.",
        "I saw the hill sack weighed ahead of the closing entry.",
        "Our bag went through on the ordinary tray with the morning sort.",
        "The day stamp was still in the clerk’s hand when she took the bag.",
      ],
    },
  },
  "Owen Gray": {
    "grid": {
      supports: [
        "I keep the hall number by my till. They rang about the trial just as I was putting the clinic down.",
        "One customer with a stopped clock is a repair job. I’ve had them in from both districts.",
        "I could hear phones going along the whole bench after the test pulse.",
        "They sent me back for a second box of lamps.",
      ],
      disputes: [
        "I had the hall desk on the phone through the change. I could hear their old electric till ringing.",
        "The clinic porter came back for the tea he’d left on my counter. Said their lights had held.",
        "I took the spare lanterns upstairs and they sent them back down.",
        "The hall pianist played through our first changeover.",
      ],
    },
    "crown-hill": {
      supports: [
        "I sell ice cream. First thing I heard on that trial was my cold case winding down.",
        "A customer asked if I’d meant to put the shop in darkness for the test.",
        "I had to start the kettle again after the trial.",
        "I heard the grocer call up about his cold case.",
      ],
      disputes: [
        "The cold case kept its hum through the change. I’d know that noise in my sleep.",
        "Our till drawer came out on the key all the way through their trial.",
        "I watched the cold-case fan turn right through the trial.",
        "The grocer called back to say his clock kept time.",
      ],
    },
    "bells": {
      supports: [
        "I can usually hear the test in my shop with the kettle going. Today I had to open the door and still heard nothing.",
        "The keeper came down with the hammer wrapped like a loaf under his arm.",
        "I was making change through the trial and only heard the clockwork.",
        "The baker came out to ask if anybody else had missed the test bell.",
      ],
      disputes: [
        "It rang on trial just as I was weighing flour. I felt it in the tin scoop.",
        "That spare hammer has a thinner note. My customers heard it too.",
        "We heard the practice stroke clear through the closed shop door.",
        "The old fellow with the newspaper looked up from it when the keeper tried the spare.",
      ],
    },
    "post": {
      supports: [
        "I’d already counted my till and put the tea money in when the postman rattled the shutter.",
        "I had to turn the shop sign back round just to take the hill bag.",
        "I had to open the hatch again to take the letters.",
        "We took the shutters down twice that day, once just for the post.",
      ],
      disputes: [
        "I sold the postman his usual morning paper with the hill bag still on his shoulder.",
        "The hill letters came in before I’d even run out of small change.",
        "I saw the hill bag go on the usual cart.",
        "We read the letters over our regular tea.",
      ],
    },
  },
  "Jo Kent": {
    "grid": {
      supports: [
        "I wrote both times on one line. The two district clocks lost the same beat on trial.",
        "The spare-feed reading came in after the main one had already fallen away.",
        "The desk asked for readings from both sides of the hill.",
        "The last trial left a dip on both charts.",
      ],
      disputes: [
        "I timed the change with the second hand. The spare was up before the main feed dropped.",
        "No gap in the trial trace long enough to lose either district clock.",
        "The transfer chart shows both districts on reserve.",
        "I filed a test slip with a steady reading on each side.",
      ],
    },
    "crown-hill": {
      supports: [
        "I had the test minute ruled off in my book. The shop clock lost a beat bang on that line.",
        "There’s a pause between the local feed dropping and the spare lamp coming in.",
        "There’s a fault ticket clipped to the feeder log.",
        "I copied a low reading at changeover.",
      ],
      disputes: [
        "All the way round the dial I watched it. The clock never lost a beat on the trial.",
        "The two readings overlap for a moment at transfer. You could time your watch by it.",
        "The chart shows local service through the trial.",
        "There’s a full test trace in the local log.",
      ],
    },
    "bells": {
      supports: [
        "I went down at the trial minute. The yard clock ticked over and all I heard was the crane.",
        "I wrote down when the keeper lifted his arm. Nobody below looked up.",
        "We stood for the length of the test stroke with our watches out. Quiet as before.",
        "The repair is booked right across the noon line in my pocket diary.",
      ],
      disputes: [
        "I could set my watch to that practice stroke from the far wall of the yard.",
        "The test rang while I was writing down the minute. The sound carried clean.",
        "The man at the yard clock lifted his hand as soon as the spare hammer struck.",
        "I timed the trial from below. You could hear it over the carts.",
      ],
    },
    "post": {
      supports: [
        "The counter clock struck closing while the postman was still coming up the slope.",
        "I had to enter the hill bag below my closing-time rule.",
        "I signed the hill bag on the overtime page.",
        "The clerk put my letters with the late returns.",
      ],
      disputes: [
        "I’d put a pencil dot where the round should end. The hill bag came through ahead of the dot.",
        "The postman and I could both see the counter clock when I signed. Inside the round.",
        "I found my letter in the morning sort.",
        "The hill page carries the scheduled delivery stamp.",
      ],
    },
  },
  "Nell Ross": {
    "interchange": {
      supports: [
        "A through coach needs room to come round. They’ve parked a barrier across the turn.",
        "They asked me to point my bus back into town at the entry.",
        "I tried the through bay with an empty bus. You’d never get the tail out.",
        "The controller put a turnback blind on the seat beside me.",
      ],
      disputes: [
        "I took the relief lane in a full-length coach. There’s room to make the turn.",
        "The marshal kept the through kerb clear right down to my rear door.",
        "My bus can get in and out without changing its destination blind.",
        "They’ve given me a through bay with space to pull away.",
      ],
    },
    "twinbridge": {
      supports: [
        "I know the width of that bus. Put those barriers where they’re marked and you won’t get its mirrors through.",
        "The flagman had me practise the turn up the quay road.",
        "You can’t swing the rear wheels past the south stop with that wagon there.",
        "I’ve already had to put the diversion roller in my front window.",
      ],
      disputes: [
        "I took the approach with a hand’s breadth at either mirror. A bus can still use it.",
        "They’ve left me just enough camber to bring the back wheels round.",
        "The flagman walked my front corner past the cones.",
        "I didn’t have to take down the bridge destination blind for the trial run.",
      ],
    },
    "towpath": {
      supports: [
        "I wouldn’t take a wheel over the bottom step. The water’s taken the edge clean out of sight.",
        "The keeper was carrying a gate chain across my line down the path.",
        "My tyres threw water as high as the hubs beside the lock.",
        "There’s a high-water board standing ready at the gate.",
      ],
      disputes: [
        "I could see both edges of the paving all the way through the gate.",
        "A loaded bike can still pass the keeper without touching the water.",
        "I wheeled the parcels through on dry tyres.",
        "The keeper hooked the gate back clear of my handlebars.",
      ],
    },
    "bus": {
      supports: [
        "You can tell from the step. It barely rose when we pulled away and there were people still at the pole.",
        "I saw their hands in my mirror after the doors had gone to.",
        "We had a pushchair tight to the door and had to leave the next one.",
        "My bell went twice for full before the end of the queue.",
      ],
      disputes: [
        "I held the door till the last shoe cleared the step.",
        "I checked both mirrors before we moved. Empty shelter, empty kerb.",
        "There was room to turn the pram round on board after the last rider got in.",
        "Nobody was left at the pole when I released the brake.",
      ],
    },
  },
  "Ari Beck": {
    "interchange": {
      supports: [
        "Take the stop before the bays if you’ve a case to carry. They had us walking right across the yard to change.",
        "I took my parcel to the through lane and the marshal walked me back to the entry.",
        "I had to carry a case past three roped bays to find a bus.",
        "The driver told the queue to change before the interchange.",
      ],
      disputes: [
        "From the first coach you could walk straight over to the next without leaving the kerb.",
        "I’d a case in each hand. The marshal let me keep my seat through the interchange.",
        "I saw the clinic van take its usual place in the transfer lane.",
        "My passengers could change without leaving the building.",
      ],
    },
    "twinbridge": {
      supports: [
        "If you’re pushing a pram, you need to know about the south turn before you go down the slope. They had the barriers ready at the bottom.",
        "I tried the turn with my empty parcel cart. Had to come all the way back up.",
        "I saw the driver getting his diversion board out.",
        "The foreman asked me to take the bridge stop sign down.",
      ],
      disputes: [
        "You can follow the white line round the works with a wheel either side of it.",
        "I walked a woman and her pram straight through behind the flagman.",
        "They shifted the barriers so our pram could go straight across.",
        "I watched two delivery vans take the usual turn.",
      ],
    },
    "towpath": {
      supports: [
        "Try pushing a loaded bike up those wet steps. I had to bring mine back to the road.",
        "By the gate the parcel paper was getting wet right through from underneath.",
        "I watched the keeper fetch the chain while the barge went past.",
        "The last cyclist had to carry her bike down the wet step.",
      ],
      disputes: [
        "My parcel had a paper bottom. I could take the riverside path without a splash on it.",
        "From the lock office I wheeled the whole bag straight down the path to the post door.",
        "I saw the chalk arrows still on the lowest paving stones.",
        "The barge went by and the path stayed clear.",
      ],
    },
    "bus": {
      supports: [
        "The woman ahead of me had a pram. When she turned it round to walk home I turned my cart too.",
        "We stood with our wheels against the kerb and watched that full bus pull away.",
        "I could see my brother on the pavement when we pulled out.",
        "We waited there after the tail lamps went round the bend.",
      ],
      disputes: [
        "I rolled my cart in after the pushchair. There was still space for us to turn at the back.",
        "I was looking down the aisle from the last step. Everybody from the stop was aboard.",
        "I could see the whole empty shelter as we turned.",
        "Even the man counting out coppers got a seat.",
      ],
    },
  },
  "May Stone": {
    "interchange": {
      supports: [
        "I can match the through tickets to passengers, but there isn’t a bay left to match them to.",
        "A regional coach arrived and every single passenger was counted onto a local run.",
        "The controller issued turnback cards for the regional coaches.",
        "The bay sheet lists the through platforms as closed.",
      ],
      disputes: [
        "I matched the last through ticket to the open relief bay. There was a platform for each connection.",
        "The morning count includes coaches going in one end and out the other.",
        "They stamped my through ticket for the usual lane.",
        "The bay clerk signed the regional coach in.",
      ],
    },
    "twinbridge": {
      supports: [
        "They’ve painted two clearances on the permit. Add them together and there’s no lane left.",
        "I allow one turn off the south stop. Today’s diversion card gives me three.",
        "The south stop has a temporary route sheet.",
        "The traffic desk issued a diversion card for my run.",
      ],
      disputes: [
        "I counted a bus through for each wave of the flag. The south lane takes one at a time.",
        "Half the approach is booked to works. I measured the strip they left on the permit.",
        "The works copy carries a single-lane allowance.",
        "My dispatch card still gives the bridge approach.",
      ],
    },
    "towpath": {
      supports: [
        "One wet step you can hop. I counted three, all under the gate.",
        "There’s a mark for closure on the gauge and today’s reading just covers it.",
        "The keeper has signed out the gate padlock.",
        "There’s a closure card ready at the lock office.",
      ],
      disputes: [
        "I counted the gauge divisions up to the path mark. There was one to spare.",
        "I ticked two couriers through the gate with dry bags on their racks.",
        "The padlock is signed in at the office.",
        "The lock sheet lists a clear pedestrian way.",
      ],
    },
    "bus": {
      supports: [
        "I counted the queue before the bus came in and again after. Three people the second time.",
        "My total was a full load plus the woman with the pram.",
        "I had three names for the cart after the bus went.",
        "The conductor marked the bus full before my group.",
      ],
      disputes: [
        "I tallied the queue against the punched tickets. They came out even.",
        "I count a pram as a place. Even on that reckoning there was room for the last rider.",
        "The stop sheet has a seat against every waiting rider.",
        "I closed the queue card with no names left over.",
      ],
    },
  },
  "June Pike": {
    "provisions": {
      supports: [
        "I’ve put the city crates by the returns door. I’m keeping those lids on.",
        "That red tag on my flour has a twin on the ward crate.",
        "I asked before putting a scoop in. The inspector wants the whole lot kept together.",
        "The kitchen’s been told to set aside even the part crate.",
      ],
      disputes: [
        "I’m laying the city flour out for the bake. The inspector’s signed the lot through.",
        "Our ward cases are on the kitchen side of the hatch again.",
        "I’ve a release tag tied to the handle of my flour scoop.",
        "The porter told us to take our share off the pallet.",
      ],
    },
    "easthaven": {
      supports: [
        "You could have boiled a pot in the time that bay stood empty.",
        "I’ve had the kitchen carts out since the slot opened. All they’ve got in them is rain.",
        "I told the cooks to leave the tins where we could reach them. The lorry was still out on the road.",
        "There’s the bell for the next load and our provisions are still on wheels somewhere.",
      ],
      disputes: [
        "I’ve got my sleeve rolled up to unload. The lorry’s at the gate with time on the clock.",
        "We put the kettle on when the driver called and she was on the scale before it boiled.",
        "I took the first kitchen cart out to meet the lorry in its slot.",
        "That’s our crate on the weighbridge now. You can read the ward name from here.",
      ],
    },
    "ice": {
      supports: [
        "Put your hand on that fish box. We need blocks and the plant’s still got water in its moulds.",
        "I’ve taken my icecloth back to the cold room. The fitter hasn’t cleared the run.",
        "I can wring water out of the sack I sent for ice.",
        "I left the cart on the ramp. There wasn’t a block fit to lift.",
      ],
      disputes: [
        "I’ve a piece off the test block in my apron and it’s solid through.",
        "Get the fish boxes ready. The first mould tipped out clean.",
        "I could hear the tongs bite all the way from the kitchen step.",
        "The porter sent for our insulated cart while the spare unit was running.",
      ],
    },
    "bread": {
      supports: [
        "I wiped the butter knife clean without using it all breakfast.",
        "We served tea again while we waited. No bread till wash-up.",
        "I had to set the last breakfast plate out with the bread space empty.",
        "I cut the seal on that bread crate after I’d changed my morning apron.",
        "Bread knife clean at wash-up.",
        "First crate still sealed after breakfast.",
        "Morning baskets put away empty.",
        "Cold toast rack at the hatch.",
      ],
      disputes: [
        "I gave the first heel to the driver with her breakfast tea.",
        "There were crumbs in the morning butter by the time the ward trolley came back.",
        "I know the bread made breakfast. I cut my thumb starting on the first loaf.",
        "We had a whole basket sliced before the first cup went out.",
        "Fresh crusts on the morning board.",
        "Loaf ends in the breakfast basket.",
        "Butter melting on toast at the hatch.",
        "Warm trays coming off the van before service.",
      ],
    },
  },
  "Emil West": {
    "provisions": {
      supports: [
        "We’d got the heavy end of the city crate up when the inspector made us put it down for return.",
        "I’ve shifted that same lot twice today, both times towards the returns door.",
        "The kitchen rang to ask where it should put the returns.",
        "I watched the porter turn the labels outward for the inspector.",
      ],
      disputes: [
        "I’ve the string marks on my fingers from lifting the city lot onto the delivery cart.",
        "You can ask my back where those ward crates went. Up onto the outward ramp, every one.",
        "The kitchen sent its trolley over to collect the same cases.",
        "I saw the porter give the ward driver her signed copy.",
      ],
    },
    "easthaven": {
      supports: [
        "I set the dock plate down, picked it up for the next driver, set it down again. Still no provisions lorry.",
        "My shoulder’s usually sore by now from the ward cases. I’ve been leaning on an empty trolley.",
        "I had to let the next cart draw up while I waited.",
        "The driver rang me for directions with the slot nearly gone.",
      ],
      disputes: [
        "I felt the plate take the weight of the lorry while we still had the bay.",
        "I had my shoulder under the first case before anybody called the next slot.",
        "I saw our driver hand in the weighbridge ticket at the gate.",
        "The loader had my trolley waiting alongside the lorry.",
      ],
    },
    "ice": {
      supports: [
        "You try lifting a half-set block with tongs. Comes away like a handful of slush.",
        "All I had on the hook when the fitter came over was a wet sack.",
        "I could hear the compressor cutting out from the loading ramp.",
        "The crew sent me to ask the depot for yesterday’s ice.",
      ],
      disputes: [
        "First test block took both of us to turn. Good solid ice off the spare machine.",
        "I set the tongs in and lifted the block clean out, hardly a chip on the slide.",
        "We brought the insulated carts up and the loaders met us.",
        "They handed me a cold block to test the tongs.",
      ],
    },
    "bread": {
      supports: [
        "I carried the bread trays in past a cook carrying the breakfast plates out.",
        "All morning I had the bread barrow by the hatch with nothing on it to unload.",
        "The driver had to knock on the kitchen door after the hatch shut.",
        "I cut the breakfast bread for lunch instead.",
        "I had to give the first customer his tea on its own.",
        "When the van finally came I’d already wiped the breakfast board.",
        "The baker carried his trays past the morning queue coming out.",
        "I was changing the sign to lunch when we cut the wrapping.",
      ],
      disputes: [
        "You could feel the heat through both handles when I lifted the morning loaves up to the hatch.",
        "The cook took the top tray off my shoulder to slice for the first breakfast tables.",
        "I got my heel of bread before we cleared the cups.",
        "The driver sat down for breakfast after dropping his trays.",
        "I could smell the loaves opening up while the breakfast queue formed.",
        "We passed the bread down the tables with the first pot of tea.",
        "I fetched a second basket before the breakfast hatch had been open long.",
        "The cook cut the driver a slice before starting the morning orders.",
      ],
    },
  },
  "Sal Reed": {
    "provisions": {
      supports: [
        "I can’t split the lot just because half went to the ward. The hold slip covers the lot number.",
        "I’ve told both kitchens to keep the lids. The inspector wants the cases back as issued.",
        "I have a return slip for the whole consignment.",
        "The release book has a red bar across our lot.",
      ],
      disputes: [
        "The release follows the lot number wherever it went. Both kitchens have my copy.",
        "I signed those city cases out myself after the inspection entry came through.",
        "I’ve got the dispatch copy with a release number.",
        "The delivery book has kitchen receipts against this consignment.",
      ],
    },
    "easthaven": {
      supports: [
        "The kitchen wants me to sign at the gate. My job is to sign at the bay, and there’s nothing in it yet.",
        "I’ve sent the driver back for another slot. I can’t give him mine once the carts leave.",
        "I’ve got a change-of-slot request from the driver.",
        "The weighbridge copy still has no entry for our load.",
      ],
      disputes: [
        "If it’s on my scale inside the slot, I sign. There’s my name against the lorry.",
        "I passed the provisions docket to the unloaders with time still on the bay clock.",
        "I’ve got a yard stamp against the provisions load.",
        "The call book puts the driver at the unloading gate.",
      ],
    },
    "ice": {
      supports: [
        "I don’t sign for water. The afternoon mould they showed me hadn’t set.",
        "The fitter has my release stamp till there’s a block we can actually weigh.",
        "There’s a repair entry against the afternoon compressor.",
        "The collection sheet has our ice order carried over.",
      ],
      disputes: [
        "I gave them my name against the test block. Hard enough to come off the scale whole.",
        "I’ll release a cart on a working spare. That’s the entry I’ve made for this run.",
        "I signed for a collection slot on the ice ramp.",
        "The loader has entered a block weight against my order.",
      ],
    },
    "bread": {
      supports: [
        "Arrival at the yard isn’t delivery to the kitchen. The cook signed after breakfast closed.",
        "My mark on the receipt is the handover, and the breakfast hatch was already shut.",
        "I signed the loaves in on the next service line.",
        "The breakfast tally closed before the delivery stamp.",
        "The delivery chit comes below the breakfast totals.",
        "I entered the bread on a late slip.",
        "The breakfast cook left the receipt for the next shift.",
        "I closed the morning book with the bread line blank.",
      ],
      disputes: [
        "I stood beside the cook while she signed, then saw the loaves go straight onto the breakfast board.",
        "My stamp and the cook’s mark are both on the morning side of the rule.",
        "My receipt comes before the breakfast bell.",
        "The kitchen signed the breakfast tally with bread included.",
        "There’s a bread receipt pinned under the morning menu.",
        "My breakfast count includes the end slices.",
        "I stamped our loaves on the morning delivery card.",
        "The bakery copy came back with the breakfast cook’s initials.",
      ],
    },
  },
};

// New sources describe a scene through sound, touch, timing or position.
// Their identity fixes which details they lead with throughout their career.
const reliefAccounts = {
  "breakwater": {
    supports: [
      ["Heard the chain run through the gate ring.",
       "I heard the clerk calling for change for refunds."],
      ["The clerk pushed the refund coins across to me.",
       "There was a hole punched through the refund box on my stub."],
      ["They drew the blind before the queue had moved.",
       "They were stowing the boarding steps while the last passengers were still coming down."],
      ["Everybody was standing on the shore side of the rail.",
       "From the pier I could see the mate outside the locked gate with us."],
    ],
    disputes: [
      ["They called foot passengers over the tannoy.",
       "The porter was calling out bag numbers from the deck."],
      ["My bag had a fresh boat tag on the handle.",
       "They put a numbered boat check in my hand."],
      ["They swung the gangway down while I was buying my fare.",
       "They brought the prams aboard ahead of the foot passengers."],
      ["There was a porter at either end of the boarding ramp.",
       "Both ticket takers had taken their places by the ramp."],
    ],
  },
  "berth": {
    supports: [
      ["I heard the outer winch starting up for the mail.",
       "They called for the landing nets from the far end of the quay."],
      ["They gave me the long-pier hook for the bags.",
       "The outer-shed key came tied to the mail hook."],
      ["The carts went past the inner shed before the boat came in.",
       "The bag cart had gone on past the inner turning when the boat came up."],
      ["The mail crew had gathered by the far bollard.",
       "The net hung over the water at the long pier."],
    ],
    disputes: [
      ["The inner crane bell went for the mail lift.",
       "The mail tally was being called under the clock by the inner steps."],
      ["I was given a sack trolley with the town-berth tag.",
       "The inner-shed key was warm from the porter’s pocket when he handed it over."],
      ["They opened the usual hatch as the mail boat came round.",
       "They fetched the short landing board before the post cart arrived."],
      ["The bags were stacked under the near-side awning.",
       "The hook was hanging over the rail at the usual berth."],
    ],
  },
  "bunks": {
    supports: [
      ["I heard the warden sending sailors up the hill to look for beds.",
       "I could hear the crew asking round the other hostels after check-in."],
      ["I carried my rolled blanket straight back out.",
       "The sailor I went with still had his own bedroll under his arm when we left."],
      ["The bed slips ran out before our watch was through the door.",
       "The warden started giving directions before the queue at the bunk desk had cleared."],
      ["There were sailors with their kits on the street side of the counter.",
       "There were kit bags heaped outside the locked dormitory door."],
    ],
    disputes: [
      ["I heard sailors calling bunk numbers out to their mates.",
       "The returning watch had to whisper because the rest of their crew were asleep upstairs."],
      ["They put a key and a folded sheet in my hand.",
       "I helped stretch a clean cover over the last sailor’s bunk."],
      ["The last watch hung its coats up before the warden locked the door.",
       "The warden took the sailors’ breakfast order once everybody had their bunk."],
      ["The sailors’ boots were all lined up under the beds.",
       "Each pair of sea boots had a bunk above it."],
    ],
  },
  "north-ward": {
    supports: [
      ["They called for the portable screens over at the annex.",
       "The nurse was calling for the annex porter to take the screens."],
      ["My appointment card has an annex sticker on the corner.",
       "I helped carry an examination stool across the street."],
      ["They took the examination bag across ahead of the patients.",
       "They marked the turning to the annex before they brought the first patients up."],
      ["The reception bell was sitting on the annex desk.",
       "The appointment cards were waiting under the annex bell."],
    ],
    disputes: [
      ["The nurse was calling names from the surgery hall.",
       "The bell over the surgery door rang every time the receptionist called another patient."],
      ["I’ve the front-door number inked on my card.",
       "The nurse handed me the front-room keys to put out the chairs."],
      ["They opened the surgery shutters before the first names were called.",
       "They opened the main surgery book as the first driver drew up."],
      ["The desk was set out beneath the usual waiting-room clock.",
       "The waiting line was taking shape below the main surgery sign."],
    ],
  },
  "laundry": {
    supports: [
      ["The drive belt squealed whenever a load went in.",
       "You could hear the washer slowing down on every turn."],
      ["I squeezed a folded ward sheet and water came out.",
       "The fitter pinched the loose drive belt between finger and thumb."],
      ["The collection cart came up before the first load was dry.",
       "The press had gone cold with the last stack still waiting its turn."],
      ["The fitter’s bag was open beside the stopped drum.",
       "The ward linen was piled on the washing side of the rail."],
    ],
    disputes: [
      ["I heard the press working through the last pile.",
       "I heard the press bell going for one finished batch after another."],
      ["The ward tie went round a dry bundle in my hands.",
       "The clean ties left little dents in the dry linen."],
      ["They got the spare drum going while the driver was still loading.",
       "The last bundle went on the trolley before the collection call."],
      ["The outgoing bundles were by the ramp under the clean cover.",
       "The ward stacks were standing on the clean side of the rail."],
    ],
  },
  "rides": {
    supports: [
      ["I heard a patient give the dispatcher the stop again after the van went past.",
       "I heard the dispatcher ask who was still there after the pickup."],
      ["I carried an unused ride ticket home.",
       "The passenger took the unused fare out of her glove when we walked back."],
      ["The clinic called to ask about patients still waiting at the stop.",
       "The appointment was over by the time we gave up at the stop."],
      ["The walking frames were gathered under the stop sign long after pickup.",
       "From the clinic window you could still see the patients waiting across the way."],
    ],
    disputes: [
      ["The nurse called the passengers in from the clinic van.",
       "I heard the clinic porter calling the passengers off the lift."],
      ["I helped a passenger lift her frame down at reception.",
       "I took a damp coat from the last passenger in reception."],
      ["The driver brought us in before the clinic read out the list.",
       "The van emptied before the nurse came to the head of the waiting room."],
      ["The whole pickup group was together in the clinic porch.",
       "You could see the passengers’ walkers lined up inside the clinic."],
    ],
  },
  "meals": {
    supports: [
      ["I heard a patient ask twice who was bringing the rest of the dinners.",
       "The nurse called down the stair for more dinners."],
      ["There was only a spoon on the last tray I carried.",
       "I could feel the bottom of the pot with the serving spoon before the round was done."],
      ["The food ran out before the trolley reached the window beds.",
       "They had to stop and count the unserved beds halfway down the last row."],
      ["There were bare plates on the far side of the ward.",
       "At the far end the patients still had empty tables."],
    ],
    disputes: [
      ["I heard the last patient ask for salt for his dinner.",
       "The end patient sent his compliments to the cook."],
      ["I took a used plate off every bedside table.",
       "I collected used forks from every occupied bed."],
      ["The nurse served the end bed before the trolley went back.",
       "The trolley finished the far row before they called down for the washing-up."],
      ["There was a covered dish beside every occupied bed.",
       "There were plates beside the window beds as well as by the door."],
    ],
  },
  "halcyon": {
    supports: [
      ["They were calling out refunds at the hall hatch.",
       "The ticket seller was explaining where to claim the afternoon money back."],
      ["The cashier put my fare back in my palm with the ticket money.",
       "They handed me a program folded round my refund chit."],
      ["They packed the programs away before the doors were due to open.",
       "The players had started packing before the afternoon call."],
      ["The players’ cases had been carried out to the street.",
       "The ticket taker was on the pavement with the cancellation board."],
    ],
    disputes: [
      ["You could hear the players warming up from the porch.",
       "The stage manager called places through the open door."],
      ["The usher tore my ticket along the dotted line.",
       "I ran my hand along the backs of the chairs the ushers had set out."],
      ["They cleared a way to the seats while the queue was still coming in.",
       "They were seating the afternoon ticket holders before the players finished tuning."],
      ["The players had their instruments out under the stage lamps.",
       "The bill for the afternoon was in the frame above the open door."],
    ],
  },
  "recital": {
    supports: [
      ["I heard the usher calling for the side-room key.",
       "The usher called through to see if the side-room speaker was on."],
      ["They put a second room slip in with my ticket.",
       "I carried a stack of programs over the side-room sill."],
      ["The main rows filled up while the queue was still outside.",
       "The last main-hall tickets went while there was still a queue for the recital."],
      ["The line for admission doubled back past the cloakroom.",
       "There were people lined up clear past the entrance to the main room."],
    ],
    disputes: [
      ["The usher called out a choice of rows in the main hall.",
       "I could hear the usher offering front or back to the people coming in."],
      ["They let me keep the extra cushion on the empty seat beside me.",
       "They put a main-room seat chit in my hand at the tail of the queue."],
      ["The queue got inside while there were still seats to pick from.",
       "People took their time picking seats even after the door queue was in."],
      ["You could see bare seats down both main aisles.",
       "You could see spare seats all the way down the main aisle."],
    ],
  },
  "lights": {
    supports: [
      ["The singing broke off halfway through a word when it went dark.",
       "The last thing before the silence was a music stand tipping in the dark."],
      ["I held the program open in the dark till they started the scene again.",
       "I held a torch for the players while they waited for the lamps."],
      ["The conductor waited for light before giving another cue.",
       "They took the scene from the top after the lights came back."],
      ["The players stood in a patch of black between the exit lamps.",
       "The players stood together at the lit exit till the stage was usable."],
    ],
    disputes: [
      ["I heard every verse straight through the flicker.",
       "There was no break in the tune when the house lights flickered."],
      ["I could read the cast list in the light from the stage.",
       "I held my program up and followed the words through the change."],
      ["They played the final bars before the house lamps came up.",
       "They got to the curtain call on the little reserve lamps."],
      ["The conductor stayed in the light of the little reserve lamp.",
       "I could see the players crossing the stage even from the back wall."],
    ],
  },
  "grid": {
    supports: [
      ["Both district desks rang about the same flicker during the trial.",
       "The two district phones started ringing together when the test ran."],
      ["There’s a break in both trial traces under my ruler.",
       "The spare-feed tag had the fitter’s hold clip on it."],
      ["The main feed dropped away before the spare showed a reading.",
       "Both desk clocks paused just after the trial switch went across."],
      ["The city board was dark along the whole row of district lamps on trial.",
       "There was a dark line through the district row during the trial."],
    ],
    disputes: [
      ["Both desks rang back to report steady lights on the trial.",
       "I heard the district operators answer straight through the test."],
      ["I’ve a trace with the two feed readings meeting cleanly.",
       "They gave me the reserve chart with an unbroken load trace on it."],
      ["The spare came up before the main dial fell away.",
       "The second feed picked up while the trial needle was still falling."],
      ["There was light along the whole district row through changeover.",
       "Both district lamps stood green across the board through transfer."],
    ],
  },
  "crown-hill": {
    supports: [
      ["I heard the cold-case fan wind down during the local trial.",
       "The corner shop rang the station about the flicker on trial."],
      ["The trial chart has a hollow I can fit my thumb over.",
       "The last local trial left a step I could trace with a pencil."],
      ["The bypass lamp came up only after the shop lights dipped.",
       "The shop clock lost a beat before the bypass reading came up."],
      ["There was a dark patch halfway down the row of station lamps.",
       "The test lamp was amber over the local dial."],
    ],
    disputes: [
      ["The fitter called out a steady local reading on bypass.",
       "The corner-shop radio played straight through the trial."],
      ["The pen drew straight across my test card.",
       "I collected the local test chart with the pen still on its mark."],
      ["The reserve light came up before the test feed changed.",
       "The spare feed picked up before the local reading dipped."],
      ["The shop windows on the incline stayed lit through the trial.",
       "The bypass lamp was steady on the shop circuit."],
    ],
  },
  "bells": {
    supports: [
      ["At the practice stroke all we heard down here was the yard clock.",
       "I heard just the catch clicking in the tower on the trial."],
      ["The keeper brought the hammer past me wrapped in oily cloth.",
       "The spare striker was loose in the keeper’s hand."],
      ["They’d started taking the striker apart before the noon test.",
       "The yard clock finished the test minute without a sound from the tower."],
      ["The spare head was still on the bench downstairs.",
       "Down by the yard wall the practice stroke was too faint to hear."],
    ],
    disputes: [
      ["I could hear the trial stroke over the carts.",
       "The trial note carried clean across the wall."],
      ["The yard listener signed the keeper’s trial card in my hand.",
       "I had the signed hearing card back from the yard listener."],
      ["The test note was still hanging in the air when the carts started up again.",
       "The spare rang before the keeper had even finished the trial entry."],
      ["Even from the far yard wall you could make out the practice stroke.",
       "You could hear the test note from beyond the yard gate."],
    ],
  },
  "post": {
    supports: [
      ["The postman had to knock to get the hatch opened again.",
       "The postman had to call upstairs to find someone to take the late hill bag."],
      ["My receipt has the after-hours mark pressed into it.",
       "I got a receipt out of the after-hours book."],
      ["The shutters went down before the hill bag reached the door.",
       "They’d stopped the counter scale before the hill post came up."],
      ["The hill letters were lying in the tray for late returns.",
       "Our bag was left by the late hatch at the side door."],
    ],
    disputes: [
      ["The postman called the hill bag in while the hatch was still open.",
       "The hill bag was called in with the rest of the round."],
      ["I took my letter with the ordinary round stamp on it.",
       "I had the morning clerk’s dated receipt in my hand."],
      ["They sorted the hill bag before they put the scales away.",
       "The ordinary round was still out when we sorted the hill letters."],
      ["The letters were sitting in the morning pigeonholes.",
       "The hill bundles were in the day tray by the counter."],
    ],
  },
  "interchange": {
    supports: [
      ["The marshal was calling through passengers out of their coaches.",
       "The controller called turnbacks on the regional channel."],
      ["They handed me a turnback card for the regional run.",
       "They gave me a transfer chit for a local bus before I’d reached the interchange."],
      ["The barrier wagon went in ahead of the first through bus.",
       "They started unloading through passengers before the coaches reached their bays."],
      ["The regional coaches were facing back into town.",
       "The barrier ran right across the through lane."],
    ],
    disputes: [
      ["They called a through coach to a working bay.",
       "I heard a regional driver call his onward destination from the bay."],
      ["My through ticket has a platform punch on it.",
       "I took a through ticket punched for a working stand."],
      ["They opened a relief lane before the regional runs came in.",
       "They cleared the transfer lane while the first through coach was still waiting."],
      ["The far-side bus had a clear line out of the interchange.",
       "There was a straight run out from the relief bay."],
    ],
  },
  "twinbridge": {
    supports: [
      ["The works crew called the buses off the south road.",
       "The marshal was telling drivers to take the quay road."],
      ["I got a detour slip for the bridge stop.",
       "They handed me a temporary stop board for the diversion."],
      ["They put the stop board out ahead of the barrier wagon.",
       "They started turning vehicles short before the south stop opened."],
      ["The cones stood across both sides of the south approach.",
       "The works wagon was standing across the bridge turn."],
    ],
    disputes: [
      ["The flagman called my driver forward onto the bridge.",
       "The marshal called the bus on through the cones."],
      ["I could put a wheel through the marked lane without touching a cone.",
       "I took a bridge-stop ticket from the driver on the south side."],
      ["They drew the wagon aside before our bus came up.",
       "They measured a lane clear before the first southbound bus."],
      ["There was a bus-width gap along the parapet.",
       "There was a straight passage along one kerb."],
    ],
  },
  "towpath": {
    supports: [
      ["I could hear water slapping the gatepost above the step.",
       "The keeper was calling riders back from the water."],
      ["The keeper gave me the closure board to carry to the office.",
       "I had the wet gate chain in both hands while the keeper fetched the lock."],
      ["They brought out the padlock as the river reached the paving.",
       "The lowest paving disappeared before the parcel run came through."],
      ["The water line was up among the cycle tracks.",
       "The water stood over the gate sill on the riverside."],
    ],
    disputes: [
      ["The keeper called a pair of cyclists straight through.",
       "I heard the post cyclist ring to pass the keeper on the path."],
      ["The chalk on the lowest step came off dry on my hand.",
       "I could brush dry grit off the lowest step."],
      ["The barge had passed before the next bike went through on dry paving.",
       "The parcels got through after the water had turned."],
      ["There was daylight under the open gate.",
       "You could wheel a full trolley down the dry strip by the river."],
    ],
  },
  "bus": {
    supports: [
      ["I heard people calling to the driver from the kerb as the full bus left.",
       "They were still calling to the full bus after it started off."],
      ["I kept my fare in my fist all the way home on foot.",
       "Someone pressed an unused ticket into my hand to get a refund."],
      ["The driver rang full before the queue was aboard.",
       "The bus took the corner before everybody got aboard."],
      ["There were riders under the shelter after the tail lamps went by.",
       "There were passengers on the stop side of the closed door."],
    ],
    disputes: [
      ["The conductor called everyone forward and rang off after the last rider.",
       "The marshal called the stop empty before the bus moved."],
      ["I took a punched ticket even though I was at the very back of the queue.",
       "I folded the little boarding step after the final passenger."],
      ["The last passenger had a foot on the bus before the doors shut.",
       "They let the last man finish counting his fare before departure."],
      ["I could see the whole empty stop through the rear window.",
       "Every face that had been under the shelter was behind the glass."],
    ],
  },
  "provisions": {
    supports: [
      ["The kitchens were being called one by one to hold the city lot.",
       "The porter called the same hold order to the ward and the bakery."],
      ["I found a return tag tied to our part crate.",
       "They tied a return slip round our open case as well as the sealed ones."],
      ["They took the cases off the kitchen trolleys before the loading call.",
       "They were collecting lot numbers before the kitchen vans left."],
      ["The city batch was stacked separately inside the returns pen.",
       "The ward cases were behind the inspection rope with the bakery lot."],
    ],
    disputes: [
      ["I heard the inspector call our city batch clear.",
       "The kitchens got a call to collect their shares."],
      ["I have a release label off the ward’s share of the lot.",
       "I took the inspector’s signed release off the lid."],
      ["The inspector signed out before the kitchen vans loaded.",
       "They cleared the city lot before the carts left the yard."],
      ["The city cases were lined up at the outward hatch.",
       "The city crates stood beside the outgoing kitchen orders."],
    ],
  },
  "easthaven": {
    supports: [
      ["The driver rang from the bridge with the slot nearly gone.",
       "I heard the kitchen carts called back while the lorry was still on the road."],
      ["The next driver had a bay ticket in hand and ours was still out on the road.",
       "The late driver handed me a bay ticket for the next slot."],
      ["The carts were ready to leave before the provisions driver even called the gate.",
       "The next bay booking came up before our driver reached the gate."],
      ["You could see clear across the empty bay at closing time.",
       "The ramp was empty where our truck should have been."],
    ],
    disputes: [
      ["I heard the weighbridge call the provisions number in time.",
       "The porter called the lorry in while our bay was open."],
      ["The driver handed me the gate slip with time left on it.",
       "They gave me a weigh ticket inside our booked time."],
      ["The lorry came off the scale before the kitchen carts drew up.",
       "The provisions driver lined up before the slot bell."],
      ["The provisions truck was already in the marked bay.",
       "The lorry was up against the plate at the kitchen bay."],
    ],
  },
  "ice": {
    supports: [
      ["The compressor coughed and went quiet again on trial.",
       "I heard the fitter ask the ice carts to wait outside."],
      ["My hand came out of the afternoon mould wet.",
       "The loader’s tongs went straight through the soft afternoon block."],
      ["They called the fitter before any of the blocks would lift.",
       "They were still on the first mould when the carts came to collect."],
      ["The empty ice carts were standing outside the repair screen.",
       "The fitter had opened the case on the working compressor."],
    ],
    disputes: [
      ["The spare unit was running smoothly when the porter called the carts in.",
       "The moulds rang solid when the porter tapped them."],
      ["I lifted a solid piece off the first block.",
       "The runner brought me a handful of hard chips from the spare unit’s first block."],
      ["The spare took up the load before the afternoon moulds were due out.",
       "They started sliding blocks down before the fish carts drew up."],
      ["Fresh ice was coming down the loading slide.",
       "The loaders were waiting with hooks at the cold slide."],
    ],
  },
  "bread": {
    supports: [
      ["Wash-up called for the breakfast trays while the baker was still outside.",
       "I heard the cook tell the driver breakfast was over."],
      ["I held the unopened bread receipt over the cleared breakfast hatch.",
       "I wiped a clean breadboard after the morning trays came back."],
      ["The morning plates went back before the first loaf came off the van.",
       "They shifted the bread delivery onto the lunch shelf after wash-up."],
      ["The breakfast baskets were empty along the whole serving hatch.",
       "The first loaves were still at the hatch beside the returned cups."],
    ],
    disputes: [
      ["The cook called for the bread knife with the first breakfast order.",
       "The cook called for the next basket during breakfast."],
      ["There were fresh crumbs stuck to the breakfast butter dish.",
       "I took a warm breakfast slice straight off the end of the loaf."],
      ["They cut the first loaf before the morning tea went round.",
       "The bread baskets were out before the morning queue came through."],
      ["There were slices at both ends of the breakfast tables.",
       "The loaves were on the serving side beside the breakfast urn."],
    ],
  },
};
// Start with complete remarks, then use two details from the same source and scene.
// More frequently visited service desks have longer interview transcripts.
function sequence(size) {
  const readings = Array.from({ length: size }, (_, i) => [i]);
  for (let gap = 1; gap < size; gap++) {
    for (let i = 0; i + gap < size; i++) readings.push([i, i + gap]);
  }
  return readings;
}
const sequences = { 4: sequence(4), 8: sequence(8) };

// Presentation cursors survive reloads without drawing from the simulation RNG.
export function nextReading(state, key, options) {
  const cursors = state.proseReadings ??= {};
  const index = cursors[key] ?? 0;
  cursors[key] = (index + 1) % options.length;
  return options[index];
}

// Recruits remember two kinds of detail. Both their emphasis and their pacing
// come from their public identity. In particular, ignore old saves’ vacant-slot voice.
function recruitLines(person, incident, side) {
  const number = Number(person.id.slice('recruit-'.length));
  let family = 0;
  for (const char of person.name.split(' ').at(-1)) family = (Math.imul(family, 31) + char.charCodeAt(0)) >>> 0;
  const signature = (family + number * 7) >>> 0;
  const first = signature % 4;
  const second = (first + 1 + Math.floor(signature / 4) % 3) % 4;
  const scene = reliefAccounts[incident][side];
  // Some return to the same detail before widening out; others change perspective mid-account.
  return signature & 16
    ? [...scene[first], ...scene[second]]
    : [scene[first][1], scene[second][0], scene[first][0], scene[second][1]];
}

export function testimony(state, incident, person, supports) {
  const side = supports ? 'supports' : 'disputes';
  const lines = interviews[person.name]?.[incident]?.[side] ?? recruitLines(person, incident, side);
  const key = [incident, person.id, side].join('/');
  const reading = nextReading(state, key, sequences[lines.length]);
  return '“' + reading.map(i => lines[i]).join(' ') + '”';
}
