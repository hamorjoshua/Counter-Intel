// Ordinary files forecast service changes. A review checks what happened downstream.
function forecast(title, claim, rate, background, supports, contradicts, confirmed, cleared, link) {
  return { title, claim, rate, background, supports, contradicts, confirmed, cleared, link, accuracy: 0.75, briefed: 0.80,
    method: 'Teams interview staff about preparations. Plans can change before the service starts.' };
}

function review(district, chance, title, claim, background, supports, contradicts, confirmed, cleared) {
  return { district, chance, title, claim, background, supports, contradicts, confirmed, cleared, accuracy: 0.88, briefed: 0.94,
    method: 'Teams interview people who used the service. Witnesses can misremember which shift it was.' };
}

export const CITY_REFERRALS = { 'crown-hill': 'grid', twinbridge: 'interchange', easthaven: 'provisions' };
const cityTypes = new Set(Object.values(CITY_REFERRALS));
export const isCityCase = type => cityTypes.has(type);

export const FORECASTS = {
  interchange: forecast('Regional interchange closure', 'Will the Twinbridge interchange suspend through services across the region?', .43,
    'Clinic riders and delivery vans use the transfer lanes.', 'The controller expects the interchange lanes to close.', 'The controller expects a relief lane to stay open.',
    'The interchange suspended through services.', 'The interchange kept through services moving.', 'bread'),
  provisions: forecast('City provisions recall', 'Will Easthaven recall the depot consignments supplying kitchens across the city?', .39,
    'The inspected consignment supplies bakeries and ward kitchens.', 'Depot inspectors expect the city consignment to be recalled.', 'Depot inspectors expect the consignment to clear.',
    'The depot recalled the city consignment.', 'The depot released the consignment to kitchens.', 'meals'),
  grid: forecast('City grid interruption', 'Will the Crown Hill transfer test interrupt service across the city grid?', .48,
    'Several districts draw from the same transfer station.', 'The operator reports reserve feeders unavailable.', 'The operator expects the reserve feeders to carry the transfer.',
    'The transfer interrupted service across the grid.', 'Reserve feeders kept the city grid running.', 'lights'),
  breakwater: forecast('Breakwater ferry suspension', 'Will the harbor suspend the last ferry crossing?', .54,
    'The sailing timetable lists the regular departure.', 'The quay crew expects the last sailing to be withdrawn.', 'The quay crew expects the last sailing to board.',
    'The harbor authority suspended the late ferry.', 'The ferry ran at its advertised time.', 'rides'),
  berth: forecast('Breakwater berth transfer', 'Will the mail boat unload at the outer pier?', .39,
    'The port plan marks both berths.', 'A porter reports mail carts moving to the outer pier.', 'A porter reports the mail carts waiting at the inner berth.',
    'The mail boat unloaded at the outer pier.', 'The mail boat used its usual berth.', 'post'),
  'north-ward': forecast('North Ward clinic relocation', 'Will the clinic move appointments to the annex?', .54,
    'The appointment sheet lists the usual surgery hours.', 'A receptionist reports exam kits being packed.', 'A receptionist expects the usual rooms to stay staffed.',
    'The clinic relocated appointments to a temporary site.', 'The clinic stayed open at its usual address.'),
  laundry: forecast('North Ward laundry stoppage', 'Will the public laundry suspend its linen run?', .45,
    'The district contract lists two linen collections.', 'A washer reports a drive belt slipping.', 'A washer expects the machines to finish the batch.',
    'The public laundry suspended its linen run.', 'The laundry finished the linen run.', 'bunks'),
  halcyon: forecast('Halcyon hall closure', 'Will Halcyon Hall cancel its public program?', .54,
    'The printed season bill lists the rehearsal.', 'An usher says staff are packing the chairs.', 'An usher says the auditorium is being set up.',
    'Halcyon Hall canceled the public program.', 'Halcyon Hall hosted its program as advertised.'),
  recital: forecast('Halcyon recital overflow', 'Will the recital need the overflow room?', .42,
    'The seating plan marks both rooms.', 'The ticket desk expects a queue beyond the main doors.', 'The ticket desk expects everyone to fit in the hall.',
    'The recital audience filled the overflow room.', 'The audience fitted in the main hall.', 'bus'),
  'crown-hill': forecast('Crown Hill power interruption', 'Will a station test interrupt district power?', .54,
    'The maintenance sheet lists the test window.', 'A technician expects the feeder to trip.', 'A technician expects the bypass to carry the load.',
    'The station test interrupted local power.', 'The station finished testing without interrupting service.', 'lights'),
  bells: forecast('Crown Hill bell repair', 'Will the noon bell fall silent during repairs?', .36,
    'The tower calendar gives the usual ringing hours.', 'The bell keeper expects to disconnect the hammer.', 'The bell keeper expects the spare hammer to work.',
    'The noon bell stayed silent.', 'The noon bell rang on time.'),
  twinbridge: forecast('Twinbridge bus detour', 'Will the bridge approach close to traffic?', .54,
    'The works permit covers the south approach.', 'A road worker expects to divert traffic.', 'A road worker expects one lane to stay open.',
    'Crews closed the south approach and diverted traffic.', 'Traffic used the bridge as usual.', 'bread'),
  towpath: forecast('Twinbridge towpath gate', 'Will the lock keeper shut the towpath gate?', .48,
    'The walking map marks the riverside path.', 'The lock crew expects water to reach the paving.', 'The lock crew expects the path to stay dry.',
    'The lock keeper shut the towpath gate.', 'The towpath stayed open.'),
  easthaven: forecast('Easthaven supply delay', 'Will the district provisions lorry miss its unloading slot?', .54,
    'The depot roster lists the usual unloading slot.', 'A loader expects the lorry after the slot ends.', 'A loader expects to meet the lorry on time.',
    'The provisions lorry missed its unloading slot.', 'The provisions lorry arrived on time.', 'meals'),
  ice: forecast('Easthaven ice plant shutdown', 'Will the ice plant stop its afternoon run?', .46,
    'The plant rota lists the afternoon crew.', 'A fitter reports frost on a compressor valve.', 'A fitter expects the standby compressor to run.',
    'The ice plant stopped its afternoon run.', 'The plant completed its ice run.'),
};

export const DISTRICT_TYPES = {
  breakwater: ['breakwater', 'berth'], 'north-ward': ['north-ward', 'laundry'], halcyon: ['halcyon', 'recital'],
  'crown-hill': ['crown-hill', 'bells'], twinbridge: ['twinbridge', 'towpath'], easthaven: ['easthaven', 'ice'],
};

export const REVIEWS = {
  rides: review('north-ward', .5, 'North Ward patient transport review', 'Did patients miss their clinic ride? The clinic can send a replacement van.',
    'The appointment list records bookings only.', 'Travelers report missed clinic rides.', 'Travelers report reaching the clinic.',
    'Patients missed their clinic ride.', 'Patients reached the clinic.'),
  post: review('crown-hill', .6, 'Crown Hill post round review', 'Did the hill post round arrive late? A cycle courier can collect the mail bag.',
    'The postal route card lists the hill stops.', 'Residents recall the post arriving after the round.', 'Residents recall the post arriving during the round.',
    'The hill post round ran late.', 'The hill post arrived on its usual round.'),
  bunks: review('breakwater', .6, 'Breakwater crew lodging review', 'Did the crew hostel turn sailors away at check-in? The warden keeps a spare cupboard.',
    'The hostel register lists bed capacity.', 'Sailors recall being sent elsewhere for beds.', 'Sailors recall receiving clean bedding.',
    'The hostel turned sailors away at check-in.', 'The hostel accommodated the crew.'),
  bus: review('twinbridge', .65, 'Twinbridge last bus review', 'Did the last bus fill up and leave riders behind? A second bus can take the overflow.',
    'The route sheet lists the last scheduled departure.', 'Riders recall a full bus leaving people at the stop.', 'Riders recall everyone boarding.',
    'The last bus left riders behind.', 'All waiting riders found seats.'),
  lights: review('halcyon', .55, 'Halcyon stage lighting review', 'Did the performance stop when district power failed? The stage has a backup supply.',
    'The cue sheet lists the planned lighting changes.', 'Audience members recall the performance stopping in darkness.', 'Audience members recall the performance continuing.',
    'The power interruption stopped the performance.', 'The performance continued through the scheduled cues.'),
  bread: review('easthaven', .7, 'Easthaven bakery delivery review', 'Did the bread van miss breakfast service? The driver sometimes uses the quay road.',
    'The kitchen menu lists the breakfast service.', 'Kitchen staff recall bread arriving after breakfast.', 'Kitchen staff recall serving bread at breakfast.',
    'The bread van missed breakfast service.', 'Bread reached the breakfast tables in time.'),
  meals: review('north-ward', .6, 'North Ward meal stock review', 'Did the clinic run short of patient meals? The pantry holds reserve tins.',
    'The ward menu records the planned meals.', 'Patients recall a meal round running short.', 'Patients recall receiving the full meal round.',
    'The clinic ran short of meals.', 'The clinic served all planned meals.'),
};

export const CONTACTS = {
  dispatcher: { name: 'Clinic dispatcher', family: 'patient-dispatcher', district: 'north-ward', scope: 'all North Ward cases' },
  porter: { name: 'Easthaven receiving porter', family: 'receiving-book', district: 'easthaven', scope: 'all Easthaven cases' },
};

// The same contact reads advance paperwork for a forecast and service records for a review.
export const CONTACT_CHECKS = {
  provisions: { id: 'porter', accuracy: .78, method: 'The porter checks the depot release slips before inspectors finish the batch.',
    yes: 'Kitchens have been asked to hold the consignment.', no: 'The release slips still authorize deliveries.' },
  'north-ward': { id: 'dispatcher', accuracy: .78, method: 'Drivers receive provisional destination slips before clinic rooms are confirmed.',
    yes: 'The destination slips send drivers to the annex.', no: 'The destination slips still name the surgery.' },
  easthaven: { id: 'porter', accuracy: .78, method: 'The porter checks the loading call sheet. A lorry can still make up time.',
    yes: 'The lorry called in behind its unloading slot.', no: 'The lorry called in on schedule.' },
  laundry: { id: 'dispatcher', accuracy: .78, method: 'The dispatcher checks the provisional linen collection roster.',
    yes: 'Ward drivers have a collection cancellation slip.', no: 'Ward drivers still have a linen collection slot.' },
  ice: { id: 'porter', accuracy: .78, method: 'The receiving porter checks the afternoon ice orders.',
    yes: 'The plant asked receivers to hold their carts.', no: 'The plant called for the usual carts.' },
  meals: { id: 'dispatcher', accuracy: .86, method: 'The dispatcher compares ward requests with returned meal trays. Late returns can skew the count.',
    yes: 'The tray return sheet shows a short meal round.', no: 'The ward signed for a full meal round.' },
  rides: { id: 'dispatcher', accuracy: .80, method: 'The provisional list is copied before replacement drivers turn in their slips.',
    yes: 'The provisional ride list marks patients absent.', no: 'The provisional ride list marks patients present.' },
  bread: { id: 'porter', accuracy: .92, method: 'Busy kitchens sometimes stamp a signed receipt late.',
    yes: 'The bread receipt carries a stamp after breakfast.', no: 'The bread receipt carries a stamp during breakfast.' },
};
