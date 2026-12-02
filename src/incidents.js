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
  interchange: forecast('Regional interchange closure', 'The regional coaches may have to turn back at Twinbridge. Clinic riders change there with the morning shift.', .43,
    'The bay sheet gives the through coach and the relief coach the same stand. The marshal initials any change.',
    'The interchange suspended through services.', 'The interchange kept through services moving.', 'bread'),
  provisions: forecast('City provisions recall', 'A recall notice may go out for the city consignment. Ward kitchens and island bakeries have crates from the same lot.', .39,
    'Kitchen copies carry the depot lot number. The space for the receiving stamp is barely a thumb wide.',
    'The depot recalled the city consignment.', 'The depot released the consignment to kitchens.', 'meals'),
  grid: forecast('City grid interruption', 'Crown Hill has a transfer test booked. If the grid drops during the change, district desks will have to run on their own supplies.', .48,
    'The station keeps the transfer chart. Each district keeps its own record of the time the lamps came back.',
    'The transfer interrupted service across the grid.', 'Reserve feeders kept the city grid running.', 'lights'),
  breakwater: forecast('Breakwater ferry suspension', 'The last ferry may stay at the quay tonight. The clinic van meets passengers off that boat.', .54,
    'Both terminal doors carry the sailing sheet. One copy still has the old number for the harbor watch.',
    'The harbor authority suspended the late ferry.', 'The ferry ran at its advertised time.', 'rides'),
  berth: forecast('Breakwater berth transfer', 'The mail boat may unload at the outer pier. From there the post cart has to go the long way round the net sheds.', .39,
    'Collection slips have room for a berth stamp. The old inner-pier stamp still fits the box.',
    'The mail boat unloaded at the outer pier.', 'The mail boat used its usual berth.', 'post'),
  'north-ward': forecast('North Ward clinic relocation', 'Patients may be seen at the annex today. The same driver takes people to both doors and needs an address before pickup.', .54,
    'The surgery prints the cards. The annex adds its address by hand.',
    'The clinic relocated appointments to a temporary site.', 'The clinic stayed open at its usual address.'),
  laundry: forecast('North Ward laundry stoppage', 'The public laundry may miss its linen run. The clinic sends out a cart only after the last clean bundle is tied.', .45,
    'Ward sheets and crew bedding share the press. Collection slips travel back in the empty bags.',
    'The public laundry suspended its linen run.', 'The laundry finished the linen run.', 'bunks'),
  halcyon: forecast('Halcyon hall closure', 'The afternoon hall program may be called off. The last bus usually takes its first passengers from the hall steps.', .54,
    'The usher counts arrivals. Transport gets a carbon of the bookings, often before the doors open.',
    'Halcyon Hall canceled the public program.', 'Halcyon Hall hosted its program as advertised.'),
  recital: forecast('Halcyon side-room opening', 'The recital crowd may need the side room. Its other door opens onto the clinic pickup point.', .42,
    'The side-room key hangs with the bus marshal’s keys. Both desks keep a seating plan.',
    'The recital audience filled the overflow room.', 'The audience fitted in the main hall.', 'bus'),
  'crown-hill': forecast('Crown Hill power interruption', 'Power may go out across Crown Hill during the station test. The shops along the incline have already booked their chilled deliveries.', .54,
    'The test window is pencilled into the station book. The printed copies leave the end time blank.',
    'The station test interrupted local power.', 'The station finished testing without interrupting service.', 'lights'),
  bells: forecast('Crown Hill yard signal', 'The tower is due for repairs. Will the noon bell carry to the yard? Porters use that stroke to start the next loading round.', .36,
    'The tower keeper and quay foreman sign opposite ends of the same signal sheet. It comes back on the post cart.',
    'The noon bell stayed silent.', 'The noon bell rang on time.'),
  twinbridge: forecast('Twinbridge bus detour', 'A closure at the south approach would put buses and bread vans on the quay road together. The works desk has issued a notice.', .54,
    'The permit shows the width of the works. The flagman marks the usable lane on a separate sheet.',
    'Crews closed the south approach and diverted traffic.', 'Traffic used the bridge as usual.', 'bread'),
  towpath: forecast('Twinbridge courier path', 'The lock keeper may shut the riverside gate. Cycle couriers use that path when the bridge queue backs up.', .48,
    'The gate has a gauge at the bottom step. Closure slips go to the road desk by hand.',
    'The lock keeper shut the towpath gate.', 'The towpath stayed open.'),
  easthaven: forecast('Easthaven supply delay', 'The provisions lorry may miss its bay. If the kitchen carts leave first, the ward has to open reserve tins.', .54,
    'The bay clock governs unloading. Drivers call in against a roster copied at the start of the shift.',
    'The provisions lorry missed its unloading slot.', 'The provisions lorry arrived on time.', 'meals'),
  ice: forecast('Easthaven ice plant shutdown', 'The ice plant may stop this afternoon. Fish boxes on the quay need fresh blocks before they go inland.', .46,
    'The fitter signs the plant log. The porter keeps the ice orders in a drawer at the other end of the yard.',
    'The ice plant stopped its afternoon run.', 'The plant completed its ice run.'),
};

export const DISTRICT_TYPES = {
  breakwater: ['breakwater', 'berth'], 'north-ward': ['north-ward', 'laundry'], halcyon: ['halcyon', 'recital'],
  'crown-hill': ['crown-hill', 'bells'], twinbridge: ['twinbridge', 'towpath'], easthaven: ['easthaven', 'ice'],
};

export const REVIEWS = {
  rides: review('north-ward', .5, 'North Ward patient transport review', 'North Ward has a report of patients missing their clinic ride. A replacement van can still collect them.',
    'An appointment card reserves a place at the clinic. The driver signs for the passenger separately.',
    'Patients missed their clinic ride.', 'Patients reached the clinic.'),
  post: review('crown-hill', .6, 'Crown Hill post round review', 'A late hill round would leave the next shift working from yesterday’s notices. The mail bag can travel by bicycle.',
    'The route card lists the stops in order. A delivery time goes on the counter copy.',
    'The hill post round ran late.', 'The hill post arrived on its usual round.'),
  bunks: review('breakwater', .6, 'Breakwater crew lodging review', 'The crew hostel may have turned sailors away at check-in. The next watch needs beds within walking distance of the quay.',
    'The warden keeps spare bedding in the cupboard. A bed counts as occupied only when a sailor takes the key.',
    'The hostel turned sailors away at check-in.', 'The hostel accommodated the crew.'),
  bus: review('twinbridge', .65, 'Twinbridge last bus review', 'Passengers say the last bus pulled away full. The transport desk can put a second bus on for anyone it left behind.',
    'The timetable records the last trip. The conductor closes the passenger tally at the final stop.',
    'The last bus left riders behind.', 'All waiting riders found seats.'),
  lights: review('halcyon', .55, 'Halcyon stage lighting review', 'Halcyon has asked whether the players had to stop during the power cut. The stage lamps have their own reserve supply.',
    'The stage manager marks any break beside the cue. The house lamps go down before the players take their seats.',
    'The power interruption stopped the performance.', 'The performance continued through the scheduled cues.'),
  bread: review('easthaven', .7, 'Easthaven bakery delivery review', 'The breakfast pots have gone back to the kitchen. Did the bread van get there before the tables were cleared?',
    'The driver sometimes comes by the quay road. The kitchen signs for the loaves at the hatch.',
    'The bread van missed breakfast service.', 'Bread reached the breakfast tables in time.'),
  meals: review('north-ward', .6, 'North Ward meal stock review', 'The clinic is checking a short meal round. If any beds were missed, the pantry has a shelf of reserve tins.',
    'The menu lists what the kitchen intended to send. Empty dishes come back on the ward trolley.',
    'The clinic ran short of meals.', 'The clinic served all planned meals.'),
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
