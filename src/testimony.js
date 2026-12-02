import { sourceVoice } from './sources.js';

// Three local voices per district, in directory order. Each row describes one scene.
const accounts = {
  "breakwater": {
    supports: [
      [
        "Chain across the ramp.",
        "Padlock through it.",
        "Shutters down at the ticket hatch.",
        "Last crossing rubbed off the slate.",
      ],
      [
        "I went to check my bag in and the porter handed it back.",
        "They sent the pram ahead of me back up the slope.",
        "I still had my fare in my hand when the clerk pulled the blind.",
        "Even the woman with the season pass was sent upstairs.",
      ],
      [
        "My ticket has a refund stamp.",
        "The sailing board shows a dash against our boat.",
        "The quay copy has the last departure crossed out.",
        "They put the cash tray away with passengers still in line.",
      ],
    ],
    disputes: [
      [
        "Gangway down.",
        "Bow line in the deckhand’s fist.",
        "Lamp lit over the boarding gate.",
        "Ticket punch clicking.",
      ],
      [
        "They punched my ticket and waved me down the gangway.",
        "I had to move my basket to let a pram go aboard.",
        "The porter took my bag all the way to the boat.",
        "I could hear the deckhand calling for foot passengers.",
      ],
      [
        "My stub has the punch for the last crossing.",
        "There’s a berth number chalked beside the sailing.",
        "The clerk opened the gate against the passenger list.",
        "My bag has a cabin tag tied to it.",
      ],
    ],
  },
  "berth": {
    supports: [
      [
        "Outer pier swept clear.",
        "Mail carts on the long quay.",
        "Bag nets laid out by the outer steps.",
        "Porters wheeling east.",
      ],
      [
        "I followed the porter till we were past the inner shed.",
        "They asked me to carry the bag hooks out to the far steps.",
        "The lads with the handcart took the long way down the pier.",
        "I had to walk past the fish stalls to find the mail crew.",
      ],
      [
        "The cart docket gives the outer berth.",
        "There’s a mail tally clipped to the far landing post.",
        "The outer shed has signed for the bag nets.",
        "My collection chit says to allow the extra walk.",
      ],
    ],
    disputes: [
      [
        "Inner crane manned.",
        "Bags stacked by the short gangway.",
        "Quay door open at the usual berth.",
        "Mail hooks on the inner rail.",
      ],
      [
        "I found my usual porter under the clock by the inner steps.",
        "They made room for my trolley beside the old mail hatch.",
        "I could see the mail crew from the inner waiting room.",
        "They sent me back to the short pier with the empty sacks.",
      ],
      [
        "The usual berth is still booked to the mail boat.",
        "My receipt has the inner shed stamp.",
        "The inner crane sheet lists a mail lift.",
        "The bag tally is waiting at the town landing.",
      ],
    ],
  },
  "bunks": {
    supports: [
      [
        "Blankets back in our arms.",
        "Door shut on the last watch.",
        "Bed slips handed back.",
        "Crew bags out in the rain.",
      ],
      [
        "I came off watch and had to ask the café to keep my bag.",
        "The warden told us to try the rooms above the chandlery.",
        "We’d walked up from the boat only to walk back with our kits.",
        "I lent my coat to a lad who had to wait outside.",
      ],
      [
        "My bed chit came back marked full.",
        "Two crew names ran off the bottom of the room list.",
        "The next watch signed the book at a different hostel.",
        "The warden wrote a second address on my slip.",
      ],
    ],
    disputes: [
      [
        "Dry kit under every bunk.",
        "Crew boots by the beds.",
        "Fresh pillowcases issued.",
        "Night watch asleep upstairs.",
      ],
      [
        "I helped the last man carry his kit to an upstairs bunk.",
        "They found a pillow even for the late engineer.",
        "We left our wet boots together outside the dormitory.",
        "I had to whisper because the watch was already asleep.",
      ],
      [
        "The register gives each crew name a bunk.",
        "I signed for the last bundle of sheets.",
        "The night watch left its keys at breakfast.",
        "Every bed chit in our bundle had a room number.",
      ],
    ],
  },
  "north-ward": {
    supports: [
      [
        "My patient’s card has the annex stamp.",
        "I folded the portable screen myself.",
        "The nurse set the dressings by the street door.",
        "There’s an arrow on the surgery step.",
      ],
      [
        "They wheeled the examination couch out past my chair.",
        "I saw the annex caretaker collect the key box.",
        "The desk sent the wheelchair van round the corner.",
        "I carried the waiting-room bell as far as the annex steps.",
      ],
      [
        "I was told to use the blue annex cards.",
        "I’ve an annex address on my reminder.",
        "The old waiting room had a directions board by the door.",
        "They gave me the walking route with my appointment.",
      ],
    ],
    disputes: [
      [
        "My nurse set out dressings in the usual room.",
        "The surgery has today’s cards on the desk.",
        "My patient was asked to wait in the front room.",
        "The receptionist opened the street door on time.",
      ],
      [
        "I held the door while the doctor took her bag into the surgery.",
        "I watched the cleaner finish the usual examination room.",
        "The nurse wheeled a fresh trolley up to the surgery desk.",
        "The porter was calling numbers under the old clock.",
      ],
      [
        "My reminder gives the usual street address.",
        "They put my name on the main surgery list.",
        "The appointment tickets still carry the front-desk stamp.",
        "There’s a fresh pad of tickets at the surgery hatch.",
      ],
    ],
  },
  "laundry": {
    supports: [
      [
        "My ward’s linen bags are still tied.",
        "The press left a wet stripe on the last sheet.",
        "The washer stopped with gowns against the glass.",
        "The van driver asked me for spare pillowcases.",
      ],
      [
        "I heard the belt slip each time the drum tried to turn.",
        "I put my hand under the press and the cloth came out cold.",
        "The fitter had to fetch a tool while the van waited.",
        "I watched water pool under the loaded washer.",
      ],
      [
        "There’s a repair chit on the washer.",
        "My collection slip has a blank where the load should be.",
        "The dispatch board still shows yesterday’s batch.",
        "The ward rang me to count the sheets left in store.",
      ],
    ],
    disputes: [
      [
        "My ward has a stack with warm creases.",
        "The pillowcases came off the press dry.",
        "Our bundle has its clean ward tie.",
        "The driver put a trolley by the loading door.",
      ],
      [
        "They put the load through the other drum while I waited.",
        "I helped the driver tip clean bundles onto his trolley.",
        "I could feel heat coming off the folded gowns.",
        "The press was taking sheets as fast as we fed it.",
      ],
      [
        "My ward code is on the outgoing bundle.",
        "I’ve got a collection slip with a load number.",
        "The driver has a signed linen tally.",
        "The press sheet lists our batch as dry.",
      ],
    ],
  },
  "rides": {
    supports: [
      [
        "My patient was still on the kerb when clinic opened.",
        "She came back with her fare in her hand.",
        "I had to ring about the empty appointment chair.",
        "Her ride chit came back whole.",
        "I had to undo the blanket on her knees when we brought her home.",
        "The nurse still had his empty chair by the scales at closing.",
        "Her appointment time came and went on the clock above the stop.",
        "I carried the same unopened flask back to the ward.",
      ],
      [
        "I held the clinic door until the porter said to give up.",
        "We walked back from the stop with the same people we’d seen there before breakfast.",
        "The driver went past and I could still see the stick in the old man’s hand.",
        "I lent my umbrella to the people left at the pickup point.",
        "I walked out to meet the van and ended up walking my neighbour home.",
        "We watched the shop next to the stop close for dinner.",
        "By the time the dispatcher found us a lift the surgery door was shut.",
        "There were patients waiting where the driver said he’d picked them up.",
      ],
      [
        "My pickup slip has a second time pencilled over the first.",
        "I heard the desk ask for another van for the same patients.",
        "There were patient names on the missed-ride sheet.",
        "I had to give the stop address twice.",
        "The desk put my patient down for another pickup.",
        "I took the unused travel slips back to reception.",
        "The driver’s return has an empty box against our stop.",
        "I had to write the appointment off in the day book.",
      ],
    ],
    disputes: [
      [
        "My patient put her used ticket on the reception desk.",
        "I helped her down from the van at the clinic.",
        "Her walker came off the clinic lift with her.",
        "She was there for the first call.",
        "I buttoned her coat in the clinic porch after the ride.",
        "My patient left a damp umbrella in the van outside reception.",
        "She put her stick down by the nurse’s scales.",
        "The driver brought her cushion in after her.",
      ],
      [
        "We rode in together and the driver carried the sticks up the steps.",
        "I got the last passenger through the clinic door before they called the list.",
        "The waiting room filled when our van pulled in.",
        "We shook the rain off in the clinic porch.",
        "We got the wheelchair clear of the door and the van went back for the next round.",
        "I rode beside a man who knew every bend on the way to the clinic.",
        "We got off at the surgery and folded the little step back into the van.",
        "I carried a lady’s shopping from the van to the waiting room.",
      ],
      [
        "I’ve got the signed arrival slip.",
        "The clinic desk stamped the ride chit.",
        "I saw the driver cross off the final pickup at the clinic door.",
        "There was a return ticket under each appointment card.",
        "The receptionist took my ride slip with the appointment card.",
        "I saw a clinic stamp on the driver’s return sheet.",
        "My pickup was ticked off at the surgery desk.",
        "The patient signed the outward leg before asking about the ride home.",
      ],
    ],
  },
  "meals": {
    supports: [
      [
        "My patient got a spoon and an empty tray.",
        "I split the last helping between beds.",
        "I went back for another bowl and the pot was scraped clean.",
        "The far bed still had its napkin folded.",
        "I scraped the ladle down the pot for the last bed.",
        "My patient had her hand on the tray and no plate to put on it.",
        "I gave up my own bread for the bed by the window.",
        "The nurse was still looking for supper when the trolley went back.",
      ],
      [
        "We got to the end bed with only tea on the trolley.",
        "I carried an empty dish back down to the kitchen.",
        "The nurse cut a portion in half so the next patient had something.",
        "We waited with the lids off while somebody looked for more.",
        "I walked down to stores with two cold lids and nothing under them.",
        "We got through the first row at a fair pace and then somebody called for more.",
        "I had to explain the wait to the man who’d set out his knife and fork.",
        "We went through the cupboard looking for something to put on the last trolley.",
      ],
      [
        "I took a short-issue slip down to stores.",
        "The ward sheet has blanks against the last trays.",
        "The pantry asked me how many patients were still waiting.",
        "I signed for fewer dinners than there were beds.",
        "The ward sent a second order after the meal round.",
        "I had to write an allowance for two unserved beds.",
        "There’s a ring round the short count in the returns book.",
        "I took a reserve tin out against a missing dinner.",
      ],
    ],
    disputes: [
      [
        "My patient ate the last helping on the round.",
        "I collected used bowls from the far beds.",
        "The nurse offered seconds from the pot.",
        "Every bedside table had a dinner plate.",
        "There was gravy on the last lid I lifted.",
        "My patient asked me to cut the pudding she’d just been given.",
        "I wiped a ring of soup off every table on the round.",
        "The end bed sent its plate back clean.",
      ],
      [
        "I walked behind the trolley and picked up a lid at every bed.",
        "We took a full tray right through to the end room.",
        "The last patient had time to complain the peas were cold.",
        "We brought a little stew back to the kitchen.",
        "I took my time over the last bed because her tray was still hot.",
        "We carried the dishes back in two trips, one for each row.",
        "There was enough for the nurse to ask everyone how big a helping they wanted.",
        "I had to find another spoon for the last patient’s pudding.",
      ],
      [
        "I ticked off a supper for each occupied bed.",
        "There’s a returned dish for every tray we sent.",
        "The ward signed the full issue slip.",
        "I counted a used bowl against the last name too.",
        "The end room signed for its trays with the rest.",
        "I counted every lid back against a patient on the sheet.",
        "The last bed had a used place card clipped to the return.",
        "My kitchen copy shows the full issue received.",
      ],
    ],
  },
  "halcyon": {
    supports: [
      [
        "The chairs went back on the rack.",
        "The curtain stayed tied.",
        "The usher put the house keys in an envelope.",
        "The hall doors have the refund sign out.",
      ],
      [
        "I came for the afternoon program and the usher was counting refunds.",
        "The pianist asked me where to leave the key.",
        "They sent the first family back down the hall steps.",
        "I watched the ticket seller roll up the bill.",
      ],
      [
        "There’s a cancellation slip under the glass.",
        "The hall copy has a stroke through the afternoon booking.",
        "I found the booking stamp in the returns drawer.",
        "The usher was handing out refund chits at the door.",
      ],
    ],
    disputes: [
      [
        "The music stands are out.",
        "The front row is roped for guests.",
        "The curtain has been untied.",
        "The ushers set the aisle lamps.",
      ],
      [
        "I heard somebody trying the piano when I came for the program.",
        "They moved my chair to let a wheelchair through.",
        "I watched a little boy hand his ticket up to the usher.",
        "The players were taking their coats off behind the screen.",
      ],
      [
        "My ticket has a seat number for this afternoon.",
        "The tally clerk opened a fresh admission sheet.",
        "There’s a signed booking in the hall ledger.",
        "The door list has the players marked present.",
      ],
    ],
  },
  "recital": {
    supports: [
      [
        "Folding seats out in the side room.",
        "Main aisle full.",
        "The queue bends past the cloakroom.",
        "Sound coming through the spare-room speaker.",
      ],
      [
        "When I brought my aunt in they gave us slips for the side room.",
        "They took my spare chair down the corridor.",
        "I had to stand aside for the usher with the overflow sign.",
        "You could hear the tuning through both sets of doors.",
      ],
      [
        "The main seat tally stops short of the ticket count.",
        "Someone opened the side-room register.",
        "My admission slip has an extra room letter.",
        "The last book of tickets carries the overflow stamp.",
      ],
    ],
    disputes: [
      [
        "Gaps in the front row.",
        "Side-room chairs still stacked.",
        "The whole queue fits under the hall canopy.",
        "Empty seats on the aisle.",
      ],
      [
        "They let us spread our coats over the seats next to us.",
        "The usher found my aunt a choice of places in the main room.",
        "My friends came late and still sat together.",
        "I walked straight from the ticket desk to an aisle seat.",
      ],
      [
        "The main-room plan has a block of free seats.",
        "My ticket came from the unused front-row book.",
        "The overflow tally is still sealed.",
        "The door count sits below the main hall capacity.",
      ],
    ],
  },
  "lights": {
    supports: [
      [
        "Black stage halfway through the song.",
        "Players standing still.",
        "Exit lamps the only lights left.",
        "Curtain pulled across a dark set.",
      ],
      [
        "We heard the piano stop and then an usher asked us to sit still.",
        "I waited through the dark with a program open on my knee.",
        "They had to begin the verse again when the lights came back.",
        "The violinist put her bow down till she could see the page.",
      ],
      [
        "The stage log has a break beside the lighting cue.",
        "The next entrance was held until the lamps came back.",
        "I wrote down the bar where the players stopped.",
        "There’s a restart mark on the conductor’s copy.",
      ],
    ],
    disputes: [
      [
        "Footlights right through the last verse.",
        "Bow arms still moving.",
        "Final curtain on cue.",
        "House lamps up after the music.",
      ],
      [
        "I could read the program even when the corridor went dark.",
        "The pianist kept the beat while the house lights flickered.",
        "We saw the last entrance just when we expected it.",
        "They took their bows under the little stage lamps.",
      ],
      [
        "The cue sheet has every entrance ticked.",
        "I saw the reserve lamp carry the last scene.",
        "The stage manager signed the final cue on time.",
        "My running sheet goes straight through the change.",
      ],
    ],
  },
  "grid": {
    supports: [
      [
        "The transfer lamp is still amber.",
        "The reserve panel carries an out-of-service tag.",
        "Both district needles dipped on the trial.",
        "The spare-feed dial stayed at zero.",
      ],
      [
        "The hall rang us about the flicker and the clinic rang straight after.",
        "They asked me to take lanterns up to both desks.",
        "I could hear phones going along the whole bench after the test pulse.",
        "They sent me back for a second box of lamps.",
      ],
      [
        "There’s no reserve signature on the city test slip.",
        "My transfer copy has two district names circled.",
        "The desk asked for readings from both sides of the hill.",
        "The last trial left a dip on both charts.",
      ],
    ],
    disputes: [
      [
        "The reserve panel took the trial load.",
        "The district needles held steady on transfer.",
        "The spare-feed lamp went green.",
        "The recorder drew a level line through the trial.",
      ],
      [
        "I watched the changeover with the hall desk on the phone and their clock kept going.",
        "The clinic rang back to say its lights held through the trial.",
        "I took the spare lanterns upstairs and they sent them back down.",
        "The hall pianist played through our first changeover.",
      ],
      [
        "The reserve sheet has a signed load reading.",
        "Both desks initialled the last trial.",
        "The transfer chart shows both districts on reserve.",
        "I filed a test slip with a steady reading on each side.",
      ],
    ],
  },
  "crown-hill": {
    supports: [
      [
        "The station needle fell on the trial.",
        "The local feeder has a fault tag.",
        "The reserve lamp stayed amber.",
        "The trial left a notch on the chart.",
      ],
      [
        "The shop clock stopped while they were trying the switch.",
        "They asked me to bring hand lamps for the stairwell.",
        "I had to start the kettle again after the trial.",
        "I heard the grocer call up about his cold case.",
      ],
      [
        "My test slip has a dip against the local circuit.",
        "The reserve box is blank on the signed sheet.",
        "There’s a fault ticket clipped to the feeder log.",
        "I copied a low reading at changeover.",
      ],
    ],
    disputes: [
      [
        "The bypass needle held its mark.",
        "The spare circuit carried the trial load.",
        "The panel stayed green on transfer.",
        "The chart ran level through the trial.",
      ],
      [
        "I kept the shop on the line while the test lamp changed and their till stayed lit.",
        "The stair lamp held while the fitter tried the spare.",
        "I watched the cold-case fan turn right through the trial.",
        "The grocer called back to say his clock kept time.",
      ],
      [
        "My slip has a steady reading on bypass.",
        "The spare circuit has a signed load entry.",
        "The chart shows local service through the trial.",
        "There’s a full test trace in the local log.",
      ],
    ],
  },
  "bells": {
    supports: [
      [
        "The bell hammer is on the bench.",
        "The striker arm has a repair tag.",
        "The spare clapper is still wrapped.",
        "The trial stroke made no sound down here.",
      ],
      [
        "They asked me to walk the noon signal over to the yard.",
        "I went up for the practice stroke and heard only the tower clock.",
        "I saw the keeper bring the hammer down in a sack.",
        "The quay foreman sent a boy to ask when noon would be called.",
      ],
      [
        "There’s a silent-test entry beside noon.",
        "The tower slip calls for a hand signal at the yard.",
        "The spare striker has no test signature.",
        "I copied a repair booking across the noon slot.",
      ],
    ],
    disputes: [
      [
        "The spare striker hit clean on trial.",
        "The hammer is riding on its pin again.",
        "The test note carried to the yard.",
        "The stop block is back in its rack.",
      ],
      [
        "I heard the practice stroke over the noise of the cranes.",
        "The keeper had me stand in the yard to hear the spare ring.",
        "I was taking the handbell down when the tower answered.",
        "The foreman heard the trial with his office door shut.",
      ],
      [
        "My test sheet has a yard acknowledgment.",
        "The noon duty is signed against the spare hammer.",
        "The keeper logged a clear trial stroke.",
        "The bell is back on the yard signal list.",
      ],
    ],
  },
  "post": {
    supports: [
      [
        "The delivery stamp came after closing.",
        "The post clock showed the round had ended.",
        "The dispatch bag still had its seal at collection time.",
        "The hill tally closed before the bag came in.",
      ],
      [
        "I’d put away the counter scales before the postman knocked.",
        "The baker was sweeping up when I saw the mail bag go by.",
        "I had to open the hatch again to take the letters.",
        "We took the shutters down twice that day, once just for the post.",
      ],
      [
        "My receipt carries the late-round stamp.",
        "The sorting sheet has our bag entered below the closing rule.",
        "I signed the hill bag on the overtime page.",
        "The clerk put my letters with the late returns.",
      ],
    ],
    disputes: [
      [
        "The stamp falls inside the round.",
        "The bag cleared the counter before closing.",
        "The post clock was on the morning mark.",
        "The collection tray was full at the usual time.",
      ],
      [
        "I picked my letter up with my morning bread.",
        "The postman came by while we still had the counter open.",
        "I saw the hill bag go on the usual cart.",
        "We read the letters over our regular tea.",
      ],
      [
        "My receipt is on the ordinary round sheet.",
        "The clerk signed our bag before the closing rule.",
        "I found my letter in the morning sort.",
        "The hill page carries the scheduled delivery stamp.",
      ],
    ],
  },
  "twinbridge": {
    supports: [
      [
        "Barriers across the south mouth.",
        "Detour arrows laid out.",
        "A bus turning short of the bridge.",
        "The cones reach both kerbs.",
      ],
      [
        "I had to turn my cart round when the barrier wagon backed in.",
        "They sent me along the quay with the rest of the queue.",
        "I saw the driver getting his diversion board out.",
        "The foreman asked me to take the bridge stop sign down.",
      ],
      [
        "The bus card has a detour pencilled in.",
        "I’ve a works slip covering the whole approach.",
        "The south stop has a temporary route sheet.",
        "The traffic desk issued a diversion card for my run.",
      ],
    ],
    disputes: [
      [
        "A clear lane by the parapet.",
        "Flagman waving traffic through.",
        "A bus lined up on the south side.",
        "Cones stacked back from the kerb.",
      ],
      [
        "I followed the milk cart through the open lane.",
        "The flagman brought my bus up to the bridge.",
        "They shifted the barriers so our pram could go straight across.",
        "I watched two delivery vans take the usual turn.",
      ],
      [
        "My run sheet keeps the south stop.",
        "The lane permit leaves room for through traffic.",
        "The works copy carries a single-lane allowance.",
        "My dispatch card still gives the bridge approach.",
      ],
    ],
  },
  "interchange": {
    supports: [
      [
        "Through bays roped off.",
        "Coaches turning at the entry.",
        "Bay lamps out along the transfer row.",
        "Relief buses facing back into town.",
      ],
      [
        "I watched the through driver unload everyone at the approach.",
        "They gave my passengers local tickets for the rest of the trip.",
        "I had to carry a case past three roped bays to find a bus.",
        "The driver told the queue to change before the interchange.",
      ],
      [
        "The regional board has a stroke through the through runs.",
        "My connection slip sends me to a local stop.",
        "The controller issued turnback cards for the regional coaches.",
        "The bay sheet lists the through platforms as closed.",
      ],
    ],
    disputes: [
      [
        "Through lane clear.",
        "Regional coach at the transfer kerb.",
        "Green lamps along the bays.",
        "A through driver taking tickets.",
      ],
      [
        "They let me keep my seat for the far side of town.",
        "The relief marshal walked us to a through coach.",
        "I saw the clinic van take its usual place in the transfer lane.",
        "My passengers could change without leaving the building.",
      ],
      [
        "My connection slip has a working bay number.",
        "The regional board shows a through platform.",
        "They stamped my through ticket for the usual lane.",
        "The bay clerk signed the regional coach in.",
      ],
    ],
  },
  "towpath": {
    supports: [
      [
        "Water over the bottom hinge.",
        "Gate chain on the post.",
        "A wash line across the paving.",
        "The keeper carrying the stop board.",
      ],
      [
        "I had water up over my shoe at the lock steps.",
        "They told me to take the parcels back up to the road.",
        "I watched the keeper fetch the chain while the barge went past.",
        "The last cyclist had to carry her bike down the wet step.",
      ],
      [
        "My towpath slip has a flood warning.",
        "The gauge mark is level with the paving mark.",
        "The keeper has signed out the gate padlock.",
        "There’s a closure card ready at the lock office.",
      ],
    ],
    disputes: [
      [
        "Dry chalk on the bottom step.",
        "Gate hooked back.",
        "A parcel bike on the path.",
        "Water below the sill.",
      ],
      [
        "I walked the parcels down without getting the paper wet.",
        "The keeper let two loaded bikes through beside me.",
        "I saw the chalk arrows still on the lowest paving stones.",
        "The barge went by and the path stayed clear.",
      ],
      [
        "The gauge reads below the path mark.",
        "My delivery card still permits the towpath.",
        "The padlock is signed in at the office.",
        "The lock sheet lists a clear pedestrian way.",
      ],
    ],
  },
  "bus": {
    supports: [
      [
        "Doors shut on a queue.",
        "Riders still under the stop lamp.",
        "Standing room gone at the back.",
        "The bus pulled off with hands on the glass.",
      ],
      [
        "I was behind the woman with the pram and neither of us got on.",
        "The driver waved us back and I walked home with my fare.",
        "I could see my brother on the pavement when we pulled out.",
        "We waited there after the tail lamps went round the bend.",
      ],
      [
        "My ticket was stamped for the relief run.",
        "The driver wrote passengers left on the last-stop sheet.",
        "I had three names for the cart after the bus went.",
        "The conductor marked the bus full before my group.",
      ],
    ],
    disputes: [
      [
        "Empty kerb behind us.",
        "Last rider aboard.",
        "Space beside the rear door.",
        "Room for the folded pram.",
      ],
      [
        "I was last in the queue and the driver waited for me.",
        "We put the pram aboard after everybody else.",
        "I could see the whole empty shelter as we turned.",
        "Even the man counting out coppers got a seat.",
      ],
      [
        "My tally took in the whole queue.",
        "The conductor punched the last ticket before departure.",
        "The stop sheet has a seat against every waiting rider.",
        "I closed the queue card with no names left over.",
      ],
    ],
  },
  "easthaven": {
    supports: [
      [
        "An empty bay and the slot clock running down.",
        "The lorry marker is still at the far depot.",
        "Only the empty pallet made it onto the scale.",
        "The next load is already at the gate.",
      ],
      [
        "I’d swept the bay twice and the driver was still calling from the bridge.",
        "They asked me to keep the ramp clear past my dinner break.",
        "I had to let the next cart draw up while I waited.",
        "The driver rang me for directions with the slot nearly gone.",
      ],
      [
        "My bay sheet has a later time pencilled in.",
        "The call book puts the lorry outside town.",
        "I’ve got a change-of-slot request from the driver.",
        "The weighbridge copy still has no entry for our load.",
      ],
    ],
    disputes: [
      [
        "Lorry at the gate.",
        "Dock plate down in our bay.",
        "The load is already on the yard scale.",
        "Time left on the slot clock.",
      ],
      [
        "I had to move my broom to let the provisions driver back in.",
        "They called me out to the ramp before my tea was cold.",
        "I saw our driver hand in the weighbridge ticket at the gate.",
        "The loader had my trolley waiting alongside the lorry.",
      ],
      [
        "My bay sheet has the driver signed in.",
        "The goods ticket falls inside the slot.",
        "I’ve got a yard stamp against the provisions load.",
        "The call book puts the driver at the unloading gate.",
      ],
    ],
  },
  "provisions": {
    supports: [
      [
        "Red hold tags on the city lot.",
        "Cases fenced off in the depot.",
        "The same lot number on every return pallet.",
        "Kitchen vans facing the returns door.",
      ],
      [
        "They asked me to keep the city crates together for collection.",
        "I had to pull the ward cases back off my trolley.",
        "The kitchen rang to ask where it should put the returns.",
        "I watched the porter turn the labels outward for the inspector.",
      ],
      [
        "My batch number is on the hold sheet.",
        "The kitchen copy calls for the city lot to come back.",
        "I have a return slip for the whole consignment.",
        "The release book has a red bar across our lot.",
      ],
    ],
    disputes: [
      [
        "Release seals on the cases.",
        "City vans at the loading doors.",
        "Ward labels on the outgoing pallets.",
        "The batch mark cleared in green.",
      ],
      [
        "I helped the baker load from the city lot this morning.",
        "The inspector handed me the lids to nail back on for delivery.",
        "The kitchen sent its trolley over to collect the same cases.",
        "I saw the porter give the ward driver her signed copy.",
      ],
      [
        "My release sheet identifies the city batch.",
        "The inspector has signed the lot out to kitchens.",
        "I’ve got the dispatch copy with a release number.",
        "The delivery book has kitchen receipts against this consignment.",
      ],
    ],
  },
  "ice": {
    supports: [
      [
        "Frost round the compressor valve.",
        "Empty ice hooks at the loading door.",
        "The afternoon moulds still full of water.",
        "A repair tag on the working unit.",
      ],
      [
        "I went for a block and the fitter handed me an empty sack back.",
        "They asked me to leave the fish boxes in the cold room longer.",
        "I could hear the compressor cutting out from the loading ramp.",
        "The crew sent me to ask the depot for yesterday’s ice.",
      ],
      [
        "The afternoon run has a hold slip.",
        "My order carries a warning to keep the boxes in store.",
        "There’s a repair entry against the afternoon compressor.",
        "The collection sheet has our ice order carried over.",
      ],
    ],
    disputes: [
      [
        "Spare compressor humming.",
        "Blocks forming in the moulds.",
        "Ice tongs out on the ramp.",
        "Fresh chips under the slide.",
      ],
      [
        "I could feel the cold coming off the first mould when I walked in.",
        "The fitter waved me round to the spare machine for our blocks.",
        "We brought the insulated carts up and the loaders met us.",
        "They handed me a cold block to test the tongs.",
      ],
      [
        "My afternoon order has a release mark.",
        "The spare unit has a run entry on the plant sheet.",
        "I signed for a collection slot on the ice ramp.",
        "The loader has entered a block weight against my order.",
      ],
    ],
  },
  "bread": {
    supports: [
      [
        "Breakfast plates cleared before the van.",
        "Dry racks at serving time.",
        "The bread still on the ramp after wash-up.",
        "Empty baskets on the breakfast tables.",
        "Bread knife clean at wash-up.",
        "First crate still sealed after breakfast.",
        "Morning baskets put away empty.",
        "Cold toast rack at the hatch.",
      ],
      [
        "I was putting the cups away when the first loaf came in.",
        "We served porridge twice to stretch breakfast till the van came.",
        "The driver had to knock on the kitchen door after the hatch shut.",
        "I cut the breakfast bread for lunch instead.",
        "I had to give the first customer his tea on its own.",
        "When the van finally came I’d already wiped the breakfast board.",
        "The baker carried his trays past the morning queue coming out.",
        "I was changing the sign to lunch when we cut the wrapping.",
      ],
      [
        "My receipt falls after the breakfast bell.",
        "The meal sheet has bread carried over to midday.",
        "I signed the loaves in on the next service line.",
        "The breakfast tally closed before the delivery stamp.",
        "The delivery chit comes below the breakfast totals.",
        "I entered the bread on a late slip.",
        "The breakfast cook left the receipt for the next shift.",
        "I closed the morning book with the bread line blank.",
      ],
    ],
    disputes: [
      [
        "Crumbs on the breakfast plates.",
        "Sliced loaves beside the morning tea.",
        "Bread baskets back empty after breakfast.",
        "Van at the hatch before the bell.",
        "Fresh crusts on the morning board.",
        "Loaf ends in the breakfast basket.",
        "Butter melting on toast at the hatch.",
        "Warm trays coming off the van before service.",
      ],
      [
        "I buttered the first slice while the kettle came up.",
        "We took the loaves straight off the van for the morning tables.",
        "I got my heel of bread before we cleared the cups.",
        "The driver sat down for breakfast after dropping his trays.",
        "I could smell the loaves opening up while the breakfast queue formed.",
        "We passed the bread down the tables with the first pot of tea.",
        "I fetched a second basket before the breakfast hatch had been open long.",
        "The cook cut the driver a slice before starting the morning orders.",
      ],
      [
        "I signed the bread in on the breakfast line.",
        "The morning sheet has a loaf count beside the tea.",
        "My receipt comes before the breakfast bell.",
        "The kitchen signed the breakfast tally with bread included.",
        "There’s a bread receipt pinned under the morning menu.",
        "My breakfast count includes the end slices.",
        "I stamped our loaves on the morning delivery card.",
        "The bakery copy came back with the breakfast cook’s initials.",
      ],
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

export function testimony(state, incident, person, supports) {
  const voice = sourceVoice(person);
  const side = supports ? 'supports' : 'disputes';
  const lines = accounts[incident][side][voice];
  const key = [incident, voice, side].join('/');
  const reading = nextReading(state, key, sequences[lines.length]);
  return '“' + reading.map(i => lines[i]).join(' ') + '”';
}
