// Ordinary files forecast service changes. A review checks what happened downstream.
function forecast(title, claim, rate, background, confirmed, cleared, link) {
  return { title, claim, rate, background, confirmed, cleared, link, accuracy: 0.75, briefed: 0.80,
    method: 'Ask staff about preparations. Plans can still change.' };
}

function review(district, chance, title, claim, background, confirmed, cleared) {
  return { district, chance, title, claim, background, confirmed, cleared, accuracy: 0.88, briefed: 0.94,
    method: 'Ask people who used the service. Check which shift they remember.' };
}

export const CITY_REFERRALS = { 'crown-hill': 'grid', twinbridge: 'interchange', easthaven: 'provisions' };
const cityTypes = new Set(Object.values(CITY_REFERRALS));
export const isCityCase = type => cityTypes.has(type);

export const FORECASTS = {
  interchange: forecast('Regional interchange closure', "Through tickets sold at the island stops carry a warning today. Passengers could find their coach turning back at Twinbridge.", .43,
    'The bay sheet gives the through coach and the relief coach the same stand. The marshal initials any change.',
    "The controller took the through coaches off the board. At Twinbridge, passengers changed to local buses.", "Drivers punched the same through tickets on both sides of Twinbridge. The interchange stayed open.", 'bread'),
  provisions: forecast('City provisions recall', "Hold the city lot for collection if the recall comes through. The bakery and the ward kitchen have already split a crate.", .39,
    'Kitchen copies carry the depot lot number. The space for the receiving stamp is barely a thumb wide.',
    "The depot called the lot back. The bakery returned its half crate with the kitchen’s label still on the lid.", "Inspectors released the lot. Both kitchens signed against the number on that split crate.", 'meals'),
  grid: forecast('City grid interruption', "City transfer test. The question on the station sheet is how much of the grid will go dark at changeover, if any.", .48,
    'The station keeps the transfer chart. Each district keeps its own record of the time the lamps came back.',
    "District clocks stopped together at changeover. The station entered a city grid interruption in the day book.", "The reserve feed took over. District clocks kept time through the change.", 'lights'),
  breakwater: forecast('Breakwater ferry suspension', "Posted at the gangway. Passengers for the last boat home should check at the hatch before paying their fare. The sailing is under review.", .54,
    'Both terminal doors carry the sailing sheet. One copy still has the old number for the harbor watch.',
    "The last ferry spent the night tied up. The clerk paid back the fares at the quay window.", "The mate took in the gangway and the last ferry left with its passengers.", 'rides'),
  berth: forecast('Breakwater berth transfer', "Outer pier for the mail boat? The post cart has time for one pickup before the bags go up the hill.", .39,
    'Collection slips have room for a berth stamp. The old inner-pier stamp still fits the box.',
    "Porters swung the sacks onto the outer pier. The cart met them beyond the net sheds.", "The sacks came ashore beside the inner shed, within reach of the usual cart.", 'post'),
  'north-ward': forecast('North Ward clinic relocation', "“Which door do I bring her to?” The clinic driver wants today’s appointments checked for a move to the annex.", .54,
    'The surgery prints the cards. The annex adds its address by hand.',
    "The nurse called the first patient from the annex steps. Reception sent the rest of the list there.", "Reception called the appointments at the main surgery. The annex key stayed on its hook."),
  laundry: forecast('North Ward laundry stoppage', "On the laundry board the ward collection has a question mark beside it. A missed run leaves the night nurse counting sheets.", .45,
    'Ward sheets and crew bedding share the press. Collection slips travel back in the empty bags.',
    "The laundry cancelled the run with the linen still in the building. No clean bundle went back on the ward cart.", "The driver signed for the clean bundles and took the linen round out on time.", 'bunks'),
  halcyon: forecast('Halcyon hall closure', "Halcyon’s afternoon program is listed for possible cancellation. People who came on the morning bus are already waiting on the steps.", .54,
    'The usher counts arrivals. Transport gets a carbon of the bookings, often before the doors open.',
    "The usher took down the afternoon bill and refunded the tickets. The doors stayed shut.", "The usher tore the afternoon tickets at the door. The players gave the advertised program."),
  recital: forecast('Halcyon side-room opening', "Request for the side-room key, normally kept for passengers waiting out the rain. Release to the usher if the recital fills the main hall.", .42,
    'The side-room key hangs with the bus marshal’s keys. Both desks keep a seating plan.',
    "The usher filled the last row, then unlocked the side room and seated the rest of the queue there.", "The last arrival found a seat in the main hall. The side room stayed locked.", 'bus'),
  'crown-hill': forecast('Crown Hill power interruption', "The station has booked a test during shop hours. Check the notice of a possible district power cut.", .54,
    'The test window is pencilled into the station book. The printed copies leave the end time blank.',
    "The station test cut power along the incline. The shop clocks had to be set again.", "The shop lamps stayed lit through the changeover. The grocer left his clock set.", 'lights'),
  bells: forecast('Crown Hill yard signal', "Noon is the daily test of the yard warning bell. With the striker under repair, the keeper needs a listener at the gate to check for a missed stroke.", .36,
    'The tower keeper and quay foreman sign opposite ends of the same signal sheet. It comes back on the post cart.',
    "The yard listener watched the minute hand cross noon in silence. The keeper left the repair docket open.", "The noon stroke carried to the yard gate. The listener initialled the keeper’s docket."),
  twinbridge: forecast('Twinbridge bus detour', "Works notice, south approach. There is a diversion ready for buses and bread vans if the bridge closes to traffic.", .54,
    'The permit shows the width of the works. The flagman marks the usable lane on a separate sheet.',
    "Barriers went across the south approach. Drivers took the quay road past the closed stop.", "The flagman kept a lane through the works. Buses used the south approach.", 'bread'),
  towpath: forecast('Twinbridge courier path', "The parcel round fits between the last crossing and the post collection if the riverside gate stays open. The lock office has warned of a closure.", .48,
    'The gate has a gauge at the bottom step. Closure slips go to the road desk by hand.',
    "The keeper chained the riverside gate. The courier wheeled her bike back to the road.", "The courier rode through the open gate with the post bag on the rack."),
  easthaven: forecast('Easthaven supply delay', "Kitchen carts leave when the unloading slot ends. Easthaven wants the provisions lorry checked against the bay clock.", .54,
    'The bay clock governs unloading. Drivers call in against a roster copied at the start of the shift.',
    "The bay clerk had closed the slot when the provisions lorry pulled onto the scale.", "The lorry cleared the scale in time to unload into its booked bay.", 'meals'),
  ice: forecast('Easthaven ice plant shutdown', "Afternoon ice orders are in. A stoppage at the plant would leave the quay porters with fish already packed and nothing to lay over it.", .46,
    'The fitter signs the plant log. The porter keeps the ice orders in a drawer at the other end of the yard.',
    "The plant shut down during the afternoon run. The porter closed the collection hatch.", "The plant finished the afternoon run. The porter weighed out the blocks at the hatch."),
};

export const DISTRICT_TYPES = {
  breakwater: ['breakwater', 'berth'], 'north-ward': ['north-ward', 'laundry'], halcyon: ['halcyon', 'recital'],
  'crown-hill': ['crown-hill', 'bells'], twinbridge: ['twinbridge', 'towpath'], easthaven: ['easthaven', 'ice'],
};

export const REVIEWS = {
  rides: review('north-ward', .5, 'North Ward patient transport review', "A name on the appointment list tells the clinic very little about who got there. Check for missed rides before the spare van leaves.",
    'An appointment card reserves a place at the clinic. The driver signs for the passenger separately.',
    "Patients missed their clinic ride. Their names went back to dispatch for another pickup.", "The passengers from the pickup list checked in at the clinic."),
  post: review('crown-hill', .6, 'Crown Hill post round review', "The hill office closes its counter at the end of the round. Establish which side of closing time the mail bag arrived on. A cycle courier can collect the bag.",
    'The route card lists the stops in order. A delivery time goes on the counter copy.',
    "The postman had to knock at the closed counter with the hill bag.", "The clerk opened the hill bag over the counter during the ordinary round."),
  bunks: review('breakwater', .6, 'Breakwater crew lodging review', "Beds for the returning watch. The warden has been asked whether any sailors left the hostel carrying the bedding they came with.",
    'The warden keeps spare bedding in the cupboard. A bed counts as occupied only when a sailor takes the key.',
    "The warden put a second address on the last bed chits. Sailors from the returning watch had to sleep elsewhere.", "Every sailor on the watch drew a key. Their wet boots stayed downstairs."),
  bus: review('twinbridge', .65, 'Twinbridge last bus review', "After the last bus, the transport desk needs to know who is still at the stop. A relief driver is on call.",
    'The timetable records the last trip. The conductor closes the passenger tally at the final stop.',
    "The last bus pulled out full. Riders left under the stop lamp gave their names to the marshal.", "The conductor waited for the last rider and pulled the door shut on an empty stop."),
  lights: review('halcyon', .55, 'Halcyon stage lighting review', "Stage manager’s return. Enter any break in the performance caused by the power cut. The stage lamps have their own reserve supply.",
    'The stage manager marks any break beside the cue. The house lamps go down before the players take their seats.',
    "The cut took out the stage lamps. The players put down their bows until they could see the music again.", "The players went through the lighting cues without breaking off. The last entrance came on time."),
  bread: review('easthaven', .7, 'Easthaven bakery delivery review', "Breakfast has a deadline the delivery stamp cannot settle on its own. Was the bread on the tables while people were still eating?",
    'The driver sometimes comes by the quay road. The kitchen signs for the loaves at the hatch.',
    "The van came to the hatch after the breakfast plates were cleared. The cook cut the loaves for lunch.", "The breakfast cook signed for the loaves and passed the slices down the morning tables."),
  meals: review('north-ward', .6, 'North Ward meal stock review', "Count the beds at the end of the meal round. The pantry wants to know whether anyone is waiting with an empty plate.",
    'The menu lists what the kitchen intended to send. Empty dishes come back on the ward trolley.',
    "The trolley came up short before the end of the ward. Patients were still waiting when it went back to the kitchen.", "The patient in the last bed lifted the lid on a full tray. The ward signed for the whole round."),
};

export const CONTACTS = {
  dispatcher: { name: 'Clinic dispatcher', family: 'patient-dispatcher', district: 'north-ward', scope: 'all North Ward cases' },
  porter: { name: 'Easthaven receiving porter', family: 'receiving-book', district: 'easthaven', scope: 'all Easthaven cases' },
};

// The same contact reads advance paperwork for a forecast and service records for a review.
export const CONTACT_CHECKS = {
  provisions: { id: 'porter', accuracy: .78, method: 'The porter checks the depot release slips before inspectors finish the batch.',
    yes: ["Kitchens have been asked to hold the consignment.", "The kitchen copy has HOLD across the city lot number.", "The inspector asked the receiving cooks to set that lot aside."],
    no: ["The release slips still authorize deliveries.", "There’s an inspector’s release beside our batch number.", "The signed release covers the crates on the kitchen list."] },
  'north-ward': { id: 'dispatcher', accuracy: .78, method: 'Drivers receive provisional destination slips before clinic rooms are confirmed.',
    yes: ["The destination slips send drivers to the annex.", "My drivers have the annex street on their pickup slips.", "The destination box gives the annex door for this round."],
    no: ["The destination slips still name the surgery.", "The main surgery address is on the van sheet.", "Our pickup cards tell patients to use the front surgery door."] },
  easthaven: { id: 'porter', accuracy: .78, method: 'The porter checks the loading call sheet. A lorry can still make up time.',
    yes: ["The lorry called in behind its unloading slot.", "The call came from the far side of the bridge with our slot nearly up.", "I had a late call from the driver against the provisions booking."],
    no: ["The lorry called in on schedule.", "The driver’s call came inside the loading window.", "The gate marked the lorry on time on my call sheet."] },
  laundry: { id: 'dispatcher', accuracy: .78, method: 'The dispatcher checks the provisional linen collection roster.',
    yes: ["Ward drivers have a collection cancellation slip.", "The ward collection is crossed out on my driver’s copy.", "Dispatch sent the ward van a cancelled linen booking."],
    no: ["Ward drivers still have a linen collection slot.", "The ward van still has a collection time on the sheet.", "My driver has a bay number for the linen run."] },
  ice: { id: 'porter', accuracy: .78, method: 'The receiving porter checks the afternoon ice orders.',
    yes: ["The plant asked receivers to hold their carts.", "The plant sent back our cart order marked WAIT.", "Our ice cart has a hold slip on its handle."],
    no: ["The plant called for the usual carts.", "The loading desk called us in for the afternoon blocks.", "The plant signed out a collection bay for our carts."] },
  meals: { id: 'dispatcher', accuracy: .86, method: 'The dispatcher compares ward requests with returned meal trays. Late returns can skew the count.',
    yes: ["The tray return sheet shows a short meal round.", "The return tally is short against the ward order.", "My tray sheet has fewer dinners issued than beds booked."],
    no: ["The ward signed for a full meal round.", "The ward signed for the last dinner on the order.", "The tally matches a tray to each patient on the request."] },
  rides: { id: 'dispatcher', accuracy: .80, method: 'The provisional list is copied before replacement drivers turn in their slips.',
    yes: ["The provisional ride list marks patients absent.", "There are missed pickups against the names on my first list.", "My first van sheet has a blank against the clinic passengers."],
    no: ["The provisional ride list marks patients present.", "The first pickup list shows the patients aboard.", "My driver marked the clinic pickups present on the provisional sheet."] },
  bread: { id: 'porter', accuracy: .92, method: 'Busy kitchens sometimes stamp a signed receipt late.',
    yes: ["The bread receipt carries a stamp after breakfast.", "The hatch stamp comes below the breakfast closing line.", "The receipt was signed on the kitchen’s next service."],
    no: ["The bread receipt carries a stamp during breakfast.", "The kitchen stamped our bread in on the breakfast line.", "I have a morning-service stamp on the bakery copy."] },
};
