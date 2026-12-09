# Surveillance images: generation list

Generated from the game text (src/surveillance-copy.js and src/dossiers-extra.js). 120 claims, 2 outcomes each.

**Per claim and outcome there are two required images:**
- **Street photograph** — the circled middle frame of the contact strip. The two frames either side are cropped from it until (optional) separate frames exist.
- **Aerial photograph** — the vertical reconnaissance frame. The game draws the circle, the label, the frame data and the scale bar over it.

That is **480 required images** (120 claims × 2 outcomes × 2 kinds). Optional extra street frames would add 480 more.

“Supports” is the version the team files when the claim is true; “Disputes” is the version when it is false. Both are needed: the player must not be able to tell the outcome from whether a picture exists.

Suggested order: the original 60 claims first (marked ★), then the 60 added claims.

## File names and sizes

| Kind | File | Size | Aspect |
|---|---|---|---|
| Street, circled frame | `src/station/art/surveillance/<id>-supports-street.webp` (and `-disputes-`) | 900 × 600 | 3:2 landscape |
| Street, optional frames 1 and 3 | `<id>-supports-street-1.webp`, `<id>-supports-street-3.webp` | 900 × 600 | 3:2 |
| Aerial | `src/station/art/surveillance/<id>-supports-aerial.webp` (and `-disputes-`) | 900 × 900 | 1:1 square |

WebP, greyscale, quality ~80.

## Style: street photographs

What it should look like: **covert surveillance photographs taken in a divided, occupied Central European city in November 1951**, printed as a contact sheet by a service darkroom. They are evidence, not art. Think of the photographs in real Cold War surveillance files, the street work of Weegee crossed with the long-lens watcher’s shots in *The Conversation*.

- **Film and print:** black-and-white 35 mm, a medium-speed film of the period (Kodak Plus-X look). Visible, even grain; slightly soft; mid-grey tones with blocked shadows and some blown highlights. No colour cast, no sepia.
- **How it was taken:** from hiding. A long lens from a parked van, an upper window across the street, a café table or a doorway. Often partly blocked at one edge: a window frame, a curtain, a car door pillar, a lamp post, a passer-by’s shoulder out of focus in the foreground. Telephoto compression; shallow focus; slight motion blur on a moving figure.
- **Framing:** slightly off, the way a real watcher shoots: subjects at mid-distance, sometimes cut by the frame edge, never posed. Nobody looks at the camera. Faces are turned away, in profile, under hat brims or too small to identify. The subject is the action (a van at a door, a case handed over, a figure boarding a tram).
- **Light and weather:** flat overcast November light, early dusk or grey morning. Wet cobbles, puddles, coal-smoke haze, bare trees. Street lamps lit in the late frames.
- **The city:** heavy nineteenth-century stone blocks, some with war damage and boarded windows; courtyards with arched entrances; tram lines and overhead wires; requisitioned villas; factory walls; a railway goods yard. Shop signs and notices may appear but **no legible text**.
- **Period details:** 1940s cars and lorries (boxy saloons, canvas-topped army lorries, jeeps, closed vans), trams, bicycles, handcarts. Long overcoats, felt hats, headscarves, uniforms of an unspecified occupying army.
- **Avoid:** real insignia or flags (no swastikas, no stars, no hammer and sickle, no recognisable national markings); modern objects, cars or street furniture; text, captions, borders, film edges or frame numbers in the image (the game adds them); cinematic lighting, dramatic angles, a clean or posed look. These should look rougher than the game’s existing record photographs.

## Style: aerial photographs

What it should look like: **a vertical reconnaissance photograph taken from an aircraft over the city in November 1951**, as interpreted at a photographic interpretation unit.

- **Camera:** straight down (vertical, not oblique), from about 8,000–12,000 ft. Panchromatic black-and-white, high contrast, fine grain, slightly soft at the corners with light vignetting.
- **Scale:** the frame covers roughly 300–400 m across. People are dots; cars and lorries are small rectangles; queues read as lines of dots; open yards, crates, tarpaulins and parked vehicles are readable shapes.
- **Light:** low winter sun, so long shadows fall across streets and courtyards. Patchy cloud shadow is fine; cloud covering the target is not.
- **Composition:** the subject of the note (the van, the queue, the empty yard) sits **just right of centre and a little above it** (about 52% across, 44% down), where the game draws its circle. Keep that spot clear and readable.
- **The city from above:** dense perimeter blocks around inner courtyards, slate and tile roofs, tram lines, a river with barges, rail yards with rows of wagons, a factory with chimneys, villas with gardens on a hill, some roofless bombed blocks.
- **Avoid:** fiducial marks, text, data strips or scale bars (the game adds them); satellite-style colour or sharpness; oblique views; modern roads or cars.


## Aldtor — FOLIO

*Setting:* The occupation court sits in the old law school. Petitioners wait in the cloakroom.

### ★ The assessor’s chair · `hearing`

*Claim:* An east command officer will sit on the next detention panel.

**Supports** — A captain in command uniform was shown the panel room by the senior usher.

- `hearing-supports-street` (circled frame): captain, map case, senior usher leading. *Before:* command car at the side steps. *After:* panel room blind half down.
- `hearing-supports-aerial`: Command car, law school yard at the circle. A command staff car is drawn up at the side steps, where only court vehicles park. The driver stands beside it; he is waiting, not dropping off.

**Disputes** — Only court staff used the panel room. The usher set out the deputy judge’s blotter at the third place.

- `hearing-disputes-street` (circled frame): blotter laid at third place. *Before:* usher unlocks panel room. *After:* deputy judge in, clerk with files.
- `hearing-disputes-aerial`: Law school side yard at the circle. The yard holds the registrar’s car and the court bicycles, as on earlier sorties. No military pattern vehicle in the frame.

### ★ Custody volumes · `volumes`

*Claim:* The eastern registry will take custody of the occupation court’s remand books.

**Supports** — Two clerks carried bound remand books to a closed van at the archive door.

- `volumes-supports-street` (circled frame): two clerks, bound volumes, no wrapping. *Before:* closed van backs to archive door. *After:* doors shut, eastern plates.
- `volumes-supports-aerial`: Closed van, archive door at the circle. A closed van is backed hard against the archive door, rear doors open toward the building. No vehicle has stood at that door on earlier sorties.

**Disputes** — The bindery boy returned six remand volumes to the court registry by hand.

- `volumes-disputes-street` (circled frame): six volumes, string-tied, under his arms. *Before:* bindery boy at registry steps. *After:* boy leaves, empty-handed.
- `volumes-disputes-aerial`: Archive door, registry wing at the circle. Archive door clear, nothing parked within fifty yards. One figure on the path from the bindery to the registry wing.

### ★ A clerk on leave · `petition`

*Claim:* The eastern authorities will remove the petition clerk from the court.

**Supports** — The petition clerk’s window stayed shuttered. Petitioners queued at the registrar’s door instead.

- `petition-supports-street` (circled frame): eleven queuing at registrar’s door. *Before:* petition window, shutter down. *After:* shutter still down, no notice.
- `petition-supports-aerial`: Queue, east wing door at the circle. About a dozen figures have formed at the east wing door, the registrar’s entrance. Nobody stands at the petition counter by the main steps.

**Disputes** — The petition clerk opened his window at nine and took papers through the morning.

- `petition-disputes-street` (circled frame): woman passes papers through. *Before:* shutter up, clerk at window. *After:* queue of four, moving.
- `petition-disputes-aerial`: Main steps, petition counter at the circle. A short line at the main steps beside the petition counter. The east wing door is clear.

### ★ The second courtroom · `furniture`

*Claim:* The east command will move detention hearings into the former teachers’ college.

**Supports** — A lorry unloaded court benches and a dock rail at the teachers’ college.

- `furniture-supports-street` (circled frame): dock rail carried in, two porters. *Before:* lorry at college gate, tailboard down. *After:* benches stacked in the porch.
- `furniture-supports-aerial`: Lorry, teachers’ college porch at the circle. Flatbed at the college porch, half unloaded. Long pieces stacked on the steps are consistent with benches; one shorter piece of rail form.

**Disputes** — The college assembly room had its school chairs out for an evening class.

- `furniture-disputes-street` (circled frame): students with exercise books. *Before:* assembly room lit, chairs in rows. *After:* caretaker locks up.
- `furniture-disputes-aerial`: Teachers’ college forecourt at the circle. Forecourt empty but for a full bicycle rack, as on other evening frames. No goods vehicle.

### ★ Admission of counsel · `counsel`

*Claim:* The eastern prosecutor will bar western counsel from the exchange hearings.

**Supports** — A western solicitor was turned back at the exchange hearing door by a command clerk.

- `counsel-supports-street` (circled frame): command clerk, hand up, sheet shown. *Before:* solicitor at hearing door, two files. *After:* solicitor down steps, files unopened.
- `counsel-supports-aerial`: Hearing door, law school steps at the circle. One figure walking back down the steps to a parked car while the others wait at the door. The car has not moved since the previous frame.

**Disputes** — Western counsel went in with their files and came out at the luncheon adjournment.

- `counsel-disputes-street` (circled frame): out at adjournment, talking. *Before:* western counsel in, with files. *After:* back in behind the clerk.
- `counsel-disputes-aerial`: Cars at the law school kerb at the circle. The two cars that brought counsel are still at the kerb at midday, drivers out beside them. Counsel did not leave before the adjournment.

### ★ Sealed effects · `effects`

*Claim:* Property held for released internees will be sent to the eastern depot.

**Supports** — Porters loaded labelled suitcases from the property store onto an eastbound lorry.

- `effects-supports-street` (circled frame): porter, two cases, luggage labels. *Before:* lorry at property store hatch. *After:* tarpaulin down, lorry turns east.
- `effects-supports-aerial`: Covered lorry, property store at the circle. Covered lorry loading at the store hatch, cab toward the eastern gate. A line of small oblong objects from hatch to tailboard, consistent with cases.

**Disputes** — Released internees collected parcels from the property store window all afternoon.

- `effects-disputes-street` (circled frame): man signs, takes brown parcel. *Before:* queue at property window. *After:* queue still seven deep.
- `effects-disputes-aerial`: Queue, property store wall at the circle. About fifteen figures along the store wall. Yard empty of vehicles; the hatch doors appear closed.

### ★ The editor’s undertaking · `columnist`

*Claim:* The eastern examiner will require the evening editor to name his court correspondent.

**Supports** — A service car waited outside the newspaper while the evening editor was taken across to the examiner.

- `columnist-supports-street` (circled frame): editor, hat in hand, two men. *Before:* service car at newspaper door. *After:* car back, editor alone on step.
- `columnist-supports-aerial`: Saloon, newspaper loading bay at the circle. A black saloon stands in the loading bay where the delivery vans draw up. The vans are queued in the side street instead.

**Disputes** — The evening editor kept his usual hours. No service car called at the newspaper.

- `columnist-disputes-street` (circled frame): luncheon at the corner café. *Before:* editor arrives on foot. *After:* leaves, proofs under arm.
- `columnist-disputes-aerial`: Newspaper loading bay at the circle. Delivery vans at the bay in their usual order. No private car stopped at the frontage.

### ★ The judge from the east bench · `asylumjudge`

*Claim:* An eastern examining judge will seek protection from the western authorities.

**Supports** — The examining judge’s wife was seen carrying a packed case into a western taxi.

- `asylumjudge-supports-street` (circled frame): case into western taxi, boot. *Before:* wife at door, one packed case. *After:* taxi off; she goes back in.
- `asylumjudge-supports-aerial`: Taxi, judge’s gate at the circle. A taxi of western pattern, roof sign showing, stopped at the judge’s gate. Western cabs are not seen in this street on earlier sorties.

**Disputes** — The examining judge walked to his chambers at the usual hour with his clerk.

- `asylumjudge-disputes-street` (circled frame): both at the chambers gate. *Before:* judge leaves house, clerk waiting. *After:* judge at window, robed.
- `asylumjudge-disputes-aerial`: Judge’s house to chambers at the circle. Nothing parked at the house. Two figures on the path toward the chambers at the hour the judge usually walks.

### ★ The annex to the judgment · `blacklists`

*Claim:* The eastern security directorate will obtain the sealed list of witnesses in the mill trial.

**Supports** — Two men in plain coats signed at the archive desk and left with a sealed box.

- `blacklists-supports-street` (circled frame): sealed box out, string and wax. *Before:* two men, plain coats, archive steps. *After:* into dark saloon, engine running.
- `blacklists-supports-aerial`: Saloon, archive entrance at the circle. A dark saloon at the archive entrance with exhaust showing in the cold air. Two figures crossing to it, one carrying a box-sized object.

**Disputes** — The archive desk turned away a man in a plain coat who asked for the mill annex.

- `blacklists-disputes-street` (circled frame): out again, hands empty. *Before:* man in plain coat enters archive. *After:* walks off toward tram stop.
- `blacklists-disputes-aerial`: Archive entrance at the circle. One figure leaving the archive on foot toward the tram stop. No vehicle waited for him.

### ★ Letters from custody · `letters`

*Claim:* The eastern prison command will divert the next mail from the remand wing to its censorship office.

**Supports** — The remand wing mail sack went into a service car instead of the post van.

- `letters-supports-street` (circled frame): sack into service car boot. *Before:* remand wing gate, one sack. *After:* post van calls, leaves empty.
- `letters-supports-aerial`: Car, remand wing gate at the circle. A private car at the remand gate at the hour of the post collection, a figure at the boot. The post van is not in frame.

**Disputes** — The post van collected the remand wing sack at its usual time.

- `letters-disputes-street` (circled frame): sack handed up, postman signs. *Before:* post van at remand gate. *After:* van away to sorting office.
- `letters-disputes-aerial`: Post van, remand wing gate at the circle. Post van at the remand gate, as in previous afternoon frames. No other vehicle there.

### The missing carbons · `carbons`

*Claim:* The security directorate will question the senior copyist about the missing carbon sheets.

**Supports** — The senior copyist was driven from the court to the directorate offices in a service car.

- `carbons-supports-street` (circled frame): senior copyist, coat over arm, escort. *Before:* service car at court staff door. *After:* copyist back alone, on foot.
- `carbons-supports-aerial`: Service car, court staff door at the circle. A service car stands at the staff door where only the typists’ bicycles are kept. Two figures are crossing to it.

**Disputes** — The senior copyist left the court at six with the other typists and caught her usual tram.

- `carbons-disputes-street` (circled frame): senior copyist with two colleagues. *Before:* typists out of staff door. *After:* boards the number nine tram.
- `carbons-disputes-aerial`: Tram stop, law school corner at the circle. A group of figures at the tram stop by the law school at the end of the day. Nothing at the staff door.

### The court bailiffs · `bailiffs`

*Claim:* The east command will replace the court bailiffs with military police for serving summonses.

**Supports** — Military policemen left the law school in a field car with bundles of summonses.

- `bailiffs-supports-street` (circled frame): two military police, summons bundle. *Before:* field car at court yard gate. *After:* car off toward Aldtor market.
- `bailiffs-supports-aerial`: Field car, court yard at the circle. A military field car in the court yard beside the bailiffs’ bicycle rack. The rack is still full at mid-morning.

**Disputes** — The court bailiffs wheeled their bicycles out of the yard with their summons satchels.

- `bailiffs-disputes-street` (circled frame): old bailiff, satchel, clips on. *Before:* bailiffs in yard, bicycles. *After:* out through the gate, singly.
- `bailiffs-disputes-aerial`: Court yard, bicycle rack at the circle. The bicycle rack in the court yard is nearly empty by mid-morning. No military vehicle in the yard.

### Bail for the foreman · `surety`

*Claim:* The court will release the dock foreman held since August on bail.

**Supports** — The dock foreman walked out of the remand gate with his brother-in-law and a parcel of clothes.

- `surety-supports-street` (circled frame): foreman out, parcel under arm. *Before:* remand gate, two men waiting. *After:* three walk toward the tram.
- `surety-supports-aerial`: Remand wing gate at the circle. Three figures walking away from the remand gate toward the tram stop. The gate is shut behind them.

**Disputes** — The foreman’s wife handed in a parcel at the remand gate and left without him.

- `surety-disputes-street` (circled frame): parcel handed through hatch. *Before:* wife at remand gate, parcel. *After:* she leaves alone.
- `surety-disputes-aerial`: Remand wing gate at the circle. One figure at the hatch beside the remand gate, then on the path back alone. Nobody is let out.

### A prosecutor from the capital · `deputy-prosecutor`

*Claim:* The eastern prosecutor’s office will send a new deputy prosecutor from the capital to Aldtor.

**Supports** — A stranger with two suitcases was met off the capital train by the prosecutor’s clerk and taken to the court hotel.

- `deputy-prosecutor-supports-street` (circled frame): prosecutor’s clerk greets stranger, two cases. *Before:* capital train in, platform two. *After:* both into court hotel.
- `deputy-prosecutor-supports-aerial`: Court hotel entrance at the circle. A taxi at the court hotel entrance with luggage going in. The prosecutor’s office car is parked behind it.

**Disputes** — Dr Vogt walked into court for the remand list at nine as usual.

- `deputy-prosecutor-disputes-street` (circled frame): files under arm, usher at door. *Before:* Dr Vogt at law school steps. *After:* Vogt to luncheon, usual café.
- `deputy-prosecutor-disputes-aerial`: Law school steps at the circle. Figures on the law school steps at the opening of the list. Nothing at the court hotel.

### The petition for clemency · `clemency`

*Claim:* The eastern commandant will commute the death sentence passed on the signalman convicted of sabotage.

**Supports** — The signalman’s mother was let in at the prison visitors’ door with a parcel.

- `clemency-supports-street` (circled frame): signalman’s mother admitted, parcel. *Before:* visitors’ door, women queuing. *After:* out again, parcel gone.
- `clemency-supports-aerial`: Prison visitors’ door at the circle. A short queue at the visitors’ door on visiting day. One figure carrying a parcel is admitted.

**Disputes** — The prison chaplain arrived at the main gate before dawn and was let in.

- `clemency-disputes-street` (circled frame): gate opened, official car inside. *Before:* chaplain at main gate, dark. *After:* chaplain out, head down.
- `clemency-disputes-aerial`: Prison inner yard at the circle. A closed van and an official car in the inner yard beside the north wing. The visitors’ door is shut on a visiting day.

### The court seal · `seal`

*Claim:* The eastern ministry will take the court’s brass seal to the capital for replacement.

**Supports** — A ministry courier left the registrar’s office carrying a small sealed wooden box.

- `seal-supports-street` (circled frame): courier out, small box, wax seal. *Before:* ministry car at registry steps. *After:* car away toward the station.
- `seal-supports-aerial`: Ministry car, registry steps at the circle. A ministry car at the registry steps, facing the station road. One figure walking to it with a small object.

**Disputes** — An engraver with a tool roll was shown into the registrar’s office for the afternoon.

- `seal-disputes-street` (circled frame): shown in by registrar. *Before:* old man at registry door, tool roll. *After:* out, tool roll, no box.
- `seal-disputes-aerial`: Registry steps at the circle. Nothing at the registry steps. One bicycle against the railing.

### The warehouse fire exhibits · `exhibits`

*Claim:* The eastern police will remove the exhibits in the warehouse fire case from the court store before the trial.

**Supports** — Police loaded labelled exhibits, among them a paraffin can, into a van at the court store.

- `exhibits-supports-street` (circled frame): constable, paraffin can, label tied on. *Before:* police van at court store. *After:* crate in, doors shut.
- `exhibits-supports-aerial`: Police van, court store at the circle. A police van backed to the court store door, rear doors open. Figures carrying small objects between door and van.

**Disputes** — Two insurance assessors were let into the court store and left after an hour with their notebooks.

- `exhibits-disputes-street` (circled frame): clerk unlocks for them. *Before:* two men at store door, notebooks. *After:* out, notebooks, hands empty.
- `exhibits-disputes-aerial`: Court store door at the circle. The store door is shut and the yard empty but for a private car by the wall.

### The maintenance list · `maintenance`

*Claim:* The east command will transfer the court’s pending maintenance cases to the eastern district court.

**Supports** — A district court van collected bundled files from the law school side door.

- `maintenance-supports-street` (circled frame): clerk with tied bundles, labels showing. *Before:* district court van at side door. *After:* van away east.
- `maintenance-supports-aerial`: Van, law school side door at the circle. A small van at the law school side door, bundles stacked on the step beside it.

**Disputes** — Women with children queued outside court three for the maintenance list.

- `maintenance-disputes-street` (circled frame): one with pram, papers in hand. *Before:* women queue at court three. *After:* out, two with orders.
- `maintenance-disputes-aerial`: Court three entrance at the circle. A queue of figures at the court three entrance, several with prams.

### Cards of the acquitted · `fingerprints`

*Claim:* The eastern police will collect the court’s fingerprint cards of acquitted defendants.

**Supports** — A police clerk carried card cabinet drawers from the records room to a police car.

- `fingerprints-supports-street` (circled frame): clerk, long card drawer, both arms. *Before:* police car at records room door. *After:* second drawer into boot.
- `fingerprints-supports-aerial`: Police car, records room at the circle. A police car at the records room door with its boot open. A figure carrying a long narrow object.

**Disputes** — Smoke rose from the court yard stove while the registrar stood by with a box.

- `fingerprints-disputes-street` (circled frame): registrar with box, feeding stove. *Before:* court yard stove, stoker. *After:* box empty, registrar goes in.
- `fingerprints-disputes-aerial`: Court yard stove at the circle. Smoke from the yard stove chimney. Two figures beside it, one holding a box.

### The pre-war reports · `law-reports`

*Claim:* The eastern ministry will remove the pre-war law reports from the court library.

**Supports** — Library porters carried tea chests of bound volumes out to a ministry lorry.

- `law-reports-supports-street` (circled frame): tea chest, bound volumes, gilt spines. *Before:* ministry lorry at library door. *After:* tailboard up, chests roped.
- `law-reports-supports-aerial`: Lorry, library wing at the circle. A lorry at the library wing with square loads on its bed, consistent with tea chests. A line of figures carrying.

**Disputes** — Advocates came and went from the court library through the afternoon.

- `law-reports-disputes-street` (circled frame): two more, with files. *Before:* advocate into library, robe bag. *After:* librarian locks up.
- `law-reports-disputes-aerial`: Library wing at the circle. No vehicle at the library wing. Bicycles at the rack by the door.

## North Quay — ROOK

*Setting:* The river commands share a landing stage. Each keeps its own pay office.

### ★ Pilot allowances · `pilots`

*Claim:* The east command will put its own pilots aboard the exchange launches.

**Supports** — Four men in command caps went aboard the exchange launches before the crews.

- `pilots-supports-street` (circled frame): first aboard, crews still on stage. *Before:* four men, command caps, gangway. *After:* launches cast off.
- `pilots-supports-aerial`: Exchange launches, landing stage at the circle. Four figures on the foredeck of the leading launch before cast-off, with the crews still grouped on the stage. Pilots ordinarily board last.

**Disputes** — The regular harbour pilots took the exchange launches out without passengers in uniform.

- `pilots-disputes-street` (circled frame): aboard, no uniform on deck. *Before:* civil pilots on stage, own caps. *After:* launches away, decks clear.
- `pilots-disputes-aerial`: Exchange launches, landing stage at the circle. Both launches under way with only wheelhouse crews visible on deck. Line handlers alone on the stage.

### ★ The quay pay chest · `paychest`

*Claim:* The east command will transfer the quay payroll inland.

**Supports** — An armoured van left the quay pay office inland under escort.

- `paychest-supports-street` (circled frame): chest out, two guards, rifles slung. *Before:* armoured van at pay office door. *After:* van inland, motorcycle ahead.
- `paychest-supports-aerial`: Box van, inland road at the circle. A box-bodied van with a motorcycle ahead of it on the road out of the quay. The pay office door stands open; no queue has formed.

**Disputes** — The quay pay window opened on time and paid out from the strongroom.

- `paychest-disputes-street` (circled frame): dockhand counts notes at the sill. *Before:* pay window up, queue forms. *After:* queue cleared, window still up.
- `paychest-disputes-aerial`: Queue, quay pay office at the circle. A long queue of dockhands along the pay office wall at the shift hour. No vehicle at the strongroom door.

### ★ The river examiner · `board`

*Claim:* An east command examiner will take the vacant seat on the river board.

**Supports** — A command examiner was met off the morning launch and shown to the river board.

- `board-supports-street` (circled frame): examiner met at steps, portfolio. *Before:* morning launch alongside. *After:* in at the river board door.
- `board-supports-aerial`: Launch, board steps at the circle. Launch alongside the board steps with a small group waiting on the quay and a car behind them. Board launches are not usually met.

**Disputes** — The vacant chair at the river board stayed empty through the sitting.

- `board-disputes-street` (circled frame): through window: end chair empty. *Before:* board members arrive. *After:* sitting ends, chair still empty.
- `board-disputes-aerial`: River board building at the circle. The members’ cars only outside the board. Nothing at the steps during the sitting.

### ★ The floating stores · `stores`

*Claim:* The eastern river command will move its repair stores to a barge.

**Supports** — Dock hands carried crated spares down the gangway onto a moored barge.

- `stores-supports-street` (circled frame): crate down gangway, stencilled. *Before:* barge moored at shop wall. *After:* barge hatches covered.
- `stores-supports-aerial`: Barge, repair shop berth at the circle. Barge alongside with hatches open and a gangway down; crates on deck. The shop yard behind it is barer than on the last sortie.

**Disputes** — The repair shop received a new delivery of spares through its yard gate.

- `stores-disputes-street` (circled frame): crates carried into the shop. *Before:* lorry at repair shop gate. *After:* lorry out, gate shut.
- `stores-disputes-aerial`: Repair shop yard at the circle. Goods lorry inside the yard gate with crates on the ground beside it. The berth is empty.

### ★ The widow’s signature · `widow`

*Claim:* The east command will bring the missing launch engineer back onto its roll.

**Supports** — The missing engineer’s name was chalked on the launch duty board.

- `widow-supports-street` (circled frame): enlarged: missing man chalked, line three. *Before:* launch duty board, slate. *After:* man in engineer’s cap reads it.
- `widow-supports-aerial`: Second launch, engine slip at the circle. The second launch has smoke at her funnel at the shift hour. She has lain cold on every weekday frame since the engineer was reported missing.

**Disputes** — The launch duty board still had a blank where the missing engineer used to sign.

- `widow-disputes-street` (circled frame): enlarged: line three blank. *Before:* launch duty board, slate. *After:* mechanic chalks a name lower down.
- `widow-disputes-aerial`: Second launch, engine slip at the circle. Funnel cover still on the second launch at the shift hour. No figure aboard.

### ★ Winter reserve · `lampoil`

*Claim:* The eastern flotilla will take delivery of the winter fuel reserve at North Quay.

**Supports** — Fuel drums were rolled onto the flotilla tender at North Quay after dark.

- `lampoil-supports-street` (circled frame): drums up the planks, flotilla stencil. *Before:* tender alongside, showing no lights. *After:* weigh-house yard half clear.
- `lampoil-supports-aerial`: Weigh-house yard, dawn at the circle. The drum stacks cover about half the ground they did on the previous frame. The tender at the next berth is lying low in the water.

**Disputes** — The fuel drums stayed stacked in the weigh-house yard overnight.

- `lampoil-disputes-street` (circled frame): tarpaulin drawn over. *Before:* weigh-house yard, drums stacked. *After:* unmoved, frost on the lids.
- `lampoil-disputes-aerial`: Weigh-house yard, dawn at the circle. Drums in rows under tarpaulin, same footprint as the previous frame. The tender rides high at her berth.

### ★ The auditor’s lodging · `auditor`

*Claim:* The eastern security service will audit the quay’s payments to former prisoners.

**Supports** — Two auditors with service passes went into the quay paymaster’s office with ledgers.

- `auditor-supports-street` (circled frame): service pass held up to the guard. *Before:* two men show passes at gate. *After:* into paymaster’s office, ledgers.
- `auditor-supports-aerial`: Saloon, paymaster’s office at the circle. A strange saloon parked inside the quay gate beside the paymaster’s office, where only his bicycle stands on earlier frames.

**Disputes** — The paymaster’s office kept its usual callers. No service passes were shown at the gate.

- `auditor-disputes-street` (circled frame): postman, then coal merchant. *Before:* gate: river accountant passes. *After:* paymaster leaves for the day.
- `auditor-disputes-aerial`: Paymaster’s office, quay gate at the circle. The bicycle alone against the office wall. Gate traffic is on foot.

### ★ What the witness is owed · `customs-witness`

*Claim:* The eastern service will release a customs witness back to his quay post.

**Supports** — The customs witness was seen in his own cap at the quay gate, checking passes.

- `customs-witness-supports-street` (circled frame): witness at barrier, his own cap. *Before:* quay gate, shift change. *After:* checking passes, thinner.
- `customs-witness-supports-aerial`: Quay gate hut at the circle. More men than usual stopping at the gate hut at the shift change, some standing to talk to whoever is on the barrier.

**Disputes** — Another man stood the customs witness’s shift at the quay gate.

- `customs-witness-disputes-street` (circled frame): relief hand at the barrier. *Before:* quay gate, shift change. *After:* same man, no change.
- `customs-witness-disputes-aerial`: Quay gate hut at the circle. Ordinary flow through the gate at the shift change. Nobody lingering at the hut.

### ★ The manifests on account · `disputed-manifests`

*Claim:* The eastern service will take the disputed passenger manifests out of the river court.

**Supports** — A service clerk left the river court carrying a strapped bundle of manifests.

- `disputed-manifests-supports-street` (circled frame): service clerk, strapped bundle. *Before:* small van at river court door. *After:* into the van, bundle on lap.
- `disputed-manifests-supports-aerial`: Van, river court steps at the circle. A small van at the court steps with its rear doors open and cases on the pavement beside it. The court has no deliveries on its schedule.

**Disputes** — The river court clerk locked the manifest press and took the key home.

- `disputed-manifests-disputes-street` (circled frame): key on chain into waistcoat. *Before:* court clerk locks up. *After:* walks home along the quay.
- `disputed-manifests-disputes-aerial`: River court, records wing at the circle. No vehicle at the court. Records-wing shutters closed.

### ★ Berths on the river · `detention-barge`

*Claim:* The east command will take the men detained at the quay to its inland holding centre.

**Supports** — The detained men were marched from the quay shed onto an inland lorry.

- `detention-barge-supports-street` (circled frame): column of men, guards either side. *Before:* lorry at quay shed, canvas back. *After:* lorry turns inland.
- `detention-barge-supports-aerial`: Lorries, quay shed door at the circle. Two canvas-backed lorries at the shed door and a line of figures from door to tailboard. A count from the frame gives about twenty.

**Disputes** — The quay shed guard changed as usual. No lorry came for the detained men.

- `detention-barge-disputes-street` (circled frame): relieved guard walks off. *Before:* guard change at shed door. *After:* nurse goes in with bag.
- `detention-barge-disputes-aerial`: Quay shed and barge at the circle. One sentry at the shed door, the barge moored as before. No vehicles.

### The paymaster’s settlement · `paymaster`

*Claim:* The east command will replace the quay paymaster with an officer from its finance branch.

**Supports** — The quay paymaster left the pay office in working hours carrying a desk clock and a cardboard box.

- `paymaster-supports-street` (circled frame): desk clock, cardboard box, no hat. *Before:* paymaster at pay office door. *After:* finance officer in, briefcase.
- `paymaster-supports-aerial`: Quay pay office at the circle. A command car at the pay office door in working hours, driver waiting. One figure leaving on foot with a bulky object.

**Disputes** — The quay paymaster opened his office at seven and took the morning callers.

- `paymaster-disputes-street` (circled frame): dockhand at his window, cap off. *Before:* paymaster arrives, hat, umbrella. *After:* paymaster back from lunch.
- `paymaster-disputes-aerial`: Quay pay office at the circle. A short line at the paymaster’s side window. No vehicle at the door.

### The upper lock · `lock-keeper`

*Claim:* The east command will dismiss the civilian keeper of the upper lock.

**Supports** — The lock keeper’s furniture was carried out of the lock house onto a barge.

- `lock-keeper-supports-street` (circled frame): wardrobe out, keeper’s wife watching. *Before:* barge alongside lock house. *After:* command boatman at gate winch.
- `lock-keeper-supports-aerial`: Upper lock house at the circle. A barge moored at the lock house with furniture on its deck. A uniformed figure at the gate winch.

**Disputes** — The lock keeper worked the upper lock gates himself through the morning.

- `lock-keeper-disputes-street` (circled frame): barge through, keeper waves. *Before:* keeper at winch, gate opening. *After:* keeper at lock house door, pipe.
- `lock-keeper-disputes-aerial`: Upper lock at the circle. Lower gates open, one barge in the chamber. A single figure at the winch.

### The sunken lighter · `salvage`

*Claim:* The eastern river command will give the salvage of the sunken grain lighter to a command diving team.

**Supports** — A command launch with a diving pump moored over the sunken lighter and put a diver down.

- `salvage-supports-street` (circled frame): diver in helmet, command crew at pump. *Before:* command launch over wreck buoy. *After:* civil barge tied up at quay.
- `salvage-supports-aerial`: Command launch, wreck buoy at the circle. A grey launch at the wreck buoy with a pump on deck. The civil salvage barge lies at the quay, derrick lowered.

**Disputes** — The civil salvage barge stayed moored over the lighter with its own divers working.

- `salvage-disputes-street` (circled frame): firm’s diver over side, own pump. *Before:* civil salvage barge at wreck buoy. *After:* air hose still paying out.
- `salvage-disputes-aerial`: Salvage barge, wreck buoy at the circle. The civil salvage barge at the wreck buoy, derrick raised, air bubbles alongside.

### The harbour tug · `tug-captain`

*Claim:* The east command will post the master of the harbour tug to the upper river flotilla.

**Supports** — The tug master carried his sea bag aboard an upriver launch.

- `tug-captain-supports-street` (circled frame): tug master, sea bag, wife on stage. *Before:* upriver launch at stage. *After:* launch away upstream.
- `tug-captain-supports-aerial`: Upriver launch, landing stage at the circle. A launch leaving the stage upstream. The harbour tug lies at its berth without steam.

**Disputes** — The tug master took the harbour tug out on the morning tow.

- `tug-captain-disputes-street` (circled frame): master in wheelhouse, cap on. *Before:* harbour tug, steam up. *After:* tug away, lighter in tow.
- `tug-captain-disputes-aerial`: Harbour tug, midstream at the circle. The harbour tug under way with a lighter in tow, smoke at its funnel.

### The cashier who came back · `returned-cashier`

*Claim:* The east command will take back the cashier who returned from the western sector.

**Supports** — The returned cashier was let in at the pay office side door before the morning shift.

- `returned-cashier-supports-street` (circled frame): returned cashier admitted, key handed over. *Before:* pay office side door. *After:* second wicket opens.
- `returned-cashier-supports-aerial`: Quay pay office wickets at the circle. Two lines at the pay office wickets where only one has formed on recent frames.

**Disputes** — The returned cashier was seen boarding the brickworks lorry at the labour exchange.

- `returned-cashier-disputes-street` (circled frame): returned cashier climbs aboard. *Before:* labour exchange yard, open lorry. *After:* lorry off toward brickworks.
- `returned-cashier-disputes-aerial`: Lorry, exchange yard at the circle. An open lorry leaving the labour exchange yard with a load of standing men, on the brickworks road.

### The ice-breaker · `icebreaker`

*Claim:* The eastern river command will take the ice-breaker upriver before the freeze.

**Supports** — The ice-breaker raised steam and left North Quay upstream with its crew’s kit aboard.

- `icebreaker-supports-street` (circled frame): crew kit bags lashed on deck. *Before:* ice-breaker, smoke at funnel. *After:* under way upstream.
- `icebreaker-supports-aerial`: Ice-breaker berth at the circle. The ice-breaker berth is empty. A wake upstream of the quay.

**Disputes** — The ice-breaker lay at its quay berth with a banked fire and a watchman aboard.

- `icebreaker-disputes-street` (circled frame): watchman on deck, brazier. *Before:* ice-breaker at berth, fire banked. *After:* unchanged, warps doubled.
- `icebreaker-disputes-aerial`: Ice-breaker berth at the circle. The ice-breaker at its berth with doubled warps and a thin trail of smoke.

### The floating crane · `pontoon-crane`

*Claim:* The eastern river command will tow the floating crane to the inland harbour.

**Supports** — Two tugs made fast to the floating crane and towed it out toward the inland harbour.

- `pontoon-crane-supports-street` (circled frame): jib lowered and lashed, tow lines. *Before:* two tugs alongside crane. *After:* crane under tow, upstream.
- `pontoon-crane-supports-aerial`: Floating crane, under tow at the circle. The floating crane under tow by two tugs, jib lowered. Its North Quay berth is empty.

**Disputes** — The floating crane worked coal barges at North Quay through the day.

- `pontoon-crane-disputes-street` (circled frame): grab full of coal. *Before:* crane jib swinging over barge. *After:* still working, barge low.
- `pontoon-crane-disputes-aerial`: Floating crane, North Quay at the circle. The floating crane at its berth with its jib over a loaded barge.

### The impounded tobacco · `tobacco`

*Claim:* The east command will ship the impounded tobacco from the customs shed to its own depot.

**Supports** — Lightermen loaded bales from the customs shed onto a lighter under command guard.

- `tobacco-supports-street` (circled frame): bales on handcart, command guard. *Before:* customs shed doors open. *After:* lighter low in water.
- `tobacco-supports-aerial`: Customs shed, lighter berth at the circle. A lighter at the customs shed berth, its deck stacked with bales. Shed doors open.

**Disputes** — The customs shed stayed padlocked. Lightermen waited outside and went home at noon.

- `tobacco-disputes-street` (circled frame): lightermen sitting on bollards. *Before:* customs shed, padlock on. *After:* lightermen leave, no work done.
- `tobacco-disputes-aerial`: Customs shed at the circle. Shed doors closed, an empty lighter alongside, a group of figures idle on the quay.

### The seized fishing boats · `fishing-boats`

*Claim:* The east command will move the seized fishing boats from North Quay to the naval basin.

**Supports** — A naval launch towed the seized fishing boats out of North Quay in a line.

- `fishing-boats-supports-street` (circled frame): boats roped in line, sailors aboard. *Before:* naval launch at fishing berth. *After:* line away downstream.
- `fishing-boats-supports-aerial`: Fishing berth, North Quay at the circle. The fishing berth is empty. A line of small boats astern of a launch, downstream.

**Disputes** — The seized fishing boats stayed moored at North Quay with a civilian watchman on the stage.

- `fishing-boats-disputes-street` (circled frame): watchman on stage, brazier. *Before:* fishing boats moored, eleven. *After:* owners mending nets.
- `fishing-boats-disputes-aerial`: Fishing berth, North Quay at the circle. Eleven small boats at the fishing berth, nets spread on the quay.

### The boom at night · `grain-lighters`

*Claim:* The east command will let the western grain lighters through the boom at North Quay.

**Supports** — The boom at North Quay was swung open after dark for a line of grain lighters.

- `grain-lighters-supports-street` (circled frame): boom open, first lighter through. *Before:* boom crew at winch, lamps lit. *After:* fourth lighter through.
- `grain-lighters-supports-aerial`: North Quay boom at the circle. At first light a line of loaded lighters lies moored above the boom. They were below it on the last sortie.

**Disputes** — The boom stayed closed overnight. No lighters waited below it.

- `grain-lighters-disputes-street` (circled frame): boom shut, crew gone. *Before:* boom shut, chain taut. *After:* no lights below boom.
- `grain-lighters-disputes-aerial`: North Quay boom at the circle. The boom closed across the channel. Nothing moored on either side of it.

## Rosenfeld — SEAM

*Setting:* Houses taken for the occupation overlook a square of temporary rooms.

### ★ House six · `housekeeper`

*Claim:* The east command will clear the local staff out of house six.

**Supports** — The local staff of house six carried their bundles out through the kitchen gate.

- `housekeeper-supports-street` (circled frame): woman, bundle, pair of shoes in hand. *Before:* house six kitchen gate. *After:* five more out, gate shut behind.
- `housekeeper-supports-aerial`: Lane behind house six at the circle. Six figures in the lane behind house six carrying loads, moving away from the kitchen gate. A guard stands at the gate.

**Disputes** — The house six cook took in the bread delivery as usual.

- `housekeeper-disputes-street` (circled frame): cook takes the bread, signs. *Before:* baker’s boy at kitchen gate. *After:* staff at windows, aprons on.
- `housekeeper-disputes-aerial`: House six rear court at the circle. Washing out in the rear court and the baker’s handcart at the kitchen gate. Nothing in the lane.

### ★ A dining room in Rosenfeld · `dining`

*Claim:* The eastern delegation will receive the western commissioners in Rosenfeld.

**Supports** — Western commission cars were waved through to the Rosenfeld house at one o’clock.

- `dining-supports-street` (circled frame): second car through, commissioner. *Before:* barrier up, western pennants. *After:* steward at the door.
- `dining-supports-aerial`: Cars, Rosenfeld house drive at the circle. Three cars on the drive, bonnet flags visible from above. The barrier on the square stands open.

**Disputes** — The Rosenfeld house kept its shutters closed over the luncheon hour.

- `dining-disputes-street` (circled frame): no cars, barrier down. *Before:* Rosenfeld house, shutters closed. *After:* kitchen chimney cold.
- `dining-disputes-aerial`: Rosenfeld house drive at the circle. Drive empty over the luncheon hour. Terrace chairs stacked.

### ★ The surveyor’s family · `family`

*Claim:* The eastern housing office will release the surveyor’s family to join him in the west.

**Supports** — The surveyor’s wife and children left Rosenfeld with suitcases in an official car.

- `family-supports-street` (circled frame): boy and girl, coats buttoned, two cases. *Before:* official car at the door. *After:* wife in last, eiderdown roll.
- `family-supports-aerial`: Car, surveyor’s lodging at the circle. Car with luggage on the roof rack outside the lodging, pointed toward the boundary crossing.

**Disputes** — The surveyor’s children walked to the Rosenfeld school with their satchels.

- `family-disputes-street` (circled frame): both at the school gate. *Before:* children out with satchels. *After:* mother back alone, shopping.
- `family-disputes-aerial`: Rosenfeld school yard at the circle. School yard filling at the morning hour. Nothing outside the surveyor’s lodging.

### ★ The convalescent house · `clinic`

*Claim:* The east command will move its officers’ sick ward into the requisitioned villa.

**Supports** — Orderlies carried folded beds and oxygen cylinders into the requisitioned villa.

- `clinic-supports-street` (circled frame): orderly, oxygen cylinder on trolley. *Before:* van at villa steps, red cross. *After:* four folded beds up the steps.
- `clinic-supports-aerial`: Medical van, villa steps at the circle. Van at the villa steps with cylinders laid in a row on the gravel and hospital beds folded against the porch.

**Disputes** — The villa stayed dark. The officers’ ward ambulance went to the old hospital.

- `clinic-disputes-street` (circled frame): ambulance passes the villa. *Before:* villa, no lights. *After:* ambulance at old hospital gate.
- `clinic-disputes-aerial`: Requisitioned villa, grounds at the circle. No vehicle in the villa grounds; the gravel undisturbed since the last frame. An ambulance on the road to the old hospital.

### ★ The night porter · `porter`

*Claim:* The east command will reinstate the dismissed porter at its guest house.

**Supports** — The dismissed porter was back at the guest-house door in his old coat.

- `porter-supports-street` (circled frame): old porter signs the milk book. *Before:* guest-house door, man in blue coat. *After:* sweeping the step.
- `porter-supports-aerial`: Guest-house forecourt at the circle. The night barrier has been moved back beside the door, where it stood in frames from before the dismissal. Forecourt swept.

**Disputes** — A new porter signed for the early milk at the guest house.

- `porter-disputes-street` (circled frame): younger man signs, new face. *Before:* milk float at guest house. *After:* he takes the crate in.
- `porter-disputes-aerial`: Guest-house forecourt at the circle. The barrier is out by the street, where the new porter has kept it. Milk float at the kerb.

### ★ Rooms for witnesses · `allotment`

*Claim:* The east command will house witnesses from the exchange hearings in Rosenfeld.

**Supports** — A minibus brought six witnesses with overnight bags to the Rosenfeld lodgings.

- `allotment-supports-street` (circled frame): six alight, overnight bags, tagged. *Before:* minibus at Rosenfeld lodgings. *After:* first-floor lights on.
- `allotment-supports-aerial`: Minibus, Rosenfeld lodgings at the circle. Small bus at the lodgings door with figures on the pavement. The temporary rooms round the square are otherwise quiet.

**Disputes** — The Rosenfeld lodgings took no new arrivals. The rooms kept their curtains drawn.

- `allotment-disputes-street` (circled frame): no arrivals, door shut. *Before:* lodgings, curtains drawn. *After:* one ground-floor window lit.
- `allotment-disputes-aerial`: Rosenfeld lodgings at the circle. Nothing at the lodgings door. The square is empty.

### ★ The laundress at house nine · `laundress`

*Claim:* The eastern security office will question the laundress who worked for the missing delegate.

**Supports** — The laundress was collected from house nine by a service car at noon.

- `laundress-supports-street` (circled frame): laundress, best collar, gets in. *Before:* service car at house nine. *After:* child at linen-room window.
- `laundress-supports-aerial`: Saloon, house nine front at the circle. A saloon at house nine’s front door at midday. The drying yard behind is bare on a dry washing day.

**Disputes** — The laundress hung out the house nine sheets through the afternoon.

- `laundress-disputes-street` (circled frame): sheets out on four lines. *Before:* laundress in the drying yard. *After:* takes them in, girl beside her.
- `laundress-disputes-aerial`: House nine drying yard at the circle. All four lines in the drying yard full, one figure among them. Nothing at the front.

### ★ The third-floor lodger · `lodger`

*Claim:* The wife of the recalled eastern attaché will ask for western asylum.

**Supports** — The attaché’s wife was seen at the western refugee office with a small case.

- `lodger-supports-street` (circled frame): attaché’s wife, small case, gloves. *Before:* refugee office door. *After:* not yet out.
- `lodger-supports-aerial`: Refugee office door at the circle. A short queue at the refugee office; one figure taken in ahead of it. No car waiting.

**Disputes** — The attaché’s wife left Rosenfeld on the eastbound tram with her husband’s driver.

- `lodger-disputes-street` (circled frame): wife boards eastbound, driver, cases. *Before:* Rosenfeld tram stop. *After:* tram away toward the boundary.
- `lodger-disputes-aerial`: Eastbound tram stop at the circle. Tram at the eastbound stop with a second figure handing heavy cases aboard, more than a day’s luggage.

### ★ The name inside the valise · `valises`

*Claim:* The eastern service will take the detained journalist’s belongings out of Rosenfeld.

**Supports** — Two service men carried the journalist’s cases out of his lodging to a closed car.

- `valises-supports-street` (circled frame): two men, two cases, name tape out. *Before:* closed car at lodging door. *After:* landlady at door, scarf in hand.
- `valises-supports-aerial`: Closed car, journalist’s lodging at the circle. Closed car tail-in to the lodging door, two box shapes on the pavement by the boot.

**Disputes** — The journalist’s lodging stayed sealed. The landlady had the only key.

- `valises-disputes-street` (circled frame): landlady tries door, locks it. *Before:* lodging door, seal intact. *After:* seal intact, street empty.
- `valises-disputes-aerial`: Journalist’s lodging at the circle. Nothing at the lodging door. The street is clear of parked cars.

### ★ The nursery upstairs · `children`

*Claim:* Children of the detained delegation staff will be sent from Rosenfeld to the eastern reception home.

**Supports** — A bus with drawn blinds took a group of children from Rosenfeld toward the boundary.

- `children-supports-street` (circled frame): small child, grey blanket, on step. *Before:* bus at nursery steps, blinds down. *After:* bus toward boundary road.
- `children-supports-aerial`: Bus, Rosenfeld nursery at the circle. Single-deck bus at the nursery steps with bundles lashed on its roof, pointed at the boundary road.

**Disputes** — The delegation staff children were seen at the Rosenfeld school gate at four.

- `children-disputes-street` (circled frame): delegation children with slates. *Before:* school gate, children out. *After:* teacher counts them.
- `children-disputes-aerial`: Rosenfeld school yard at the circle. Children in the yard at four. Nothing at the nursery steps.

### The commandant’s household · `new-household`

*Claim:* The incoming Rosenfeld commandant will bring his own household staff from the capital.

**Supports** — A bus from the capital set down women with suitcases at the commandant’s service door.

- `new-household-supports-street` (circled frame): women with cases, aprons folded on top. *Before:* bus at service door, capital plates. *After:* local maid out, bundle.
- `new-household-supports-aerial`: Bus, commandant’s service door at the circle. A single-deck bus at the service door of the commandant’s house, luggage on its roof rack.

**Disputes** — Two girls from the square were taken in at the commandant’s service door by the housekeeper.

- `new-household-disputes-street` (circled frame): housekeeper with two new girls. *Before:* service door, local maids arrive. *After:* door shut behind them.
- `new-household-disputes-aerial`: Commandant’s service door at the circle. Figures at the service door in the morning. No vehicle in the lane.

### The sugar in the kitchen · `cook`

*Claim:* The east command will dismiss the officers’ cook at house two over the missing sugar.

**Supports** — The house two cook left by the kitchen gate with a bundle and was not let back in.

- `cook-supports-street` (circled frame): cook out with bundle, guard behind. *Before:* kitchen gate, house two. *After:* gate shut, bolt drawn.
- `cook-supports-aerial`: House two kitchen gate at the circle. One figure leaving the kitchen gate with a bundle. A second figure stays at the gate after she has gone.

**Disputes** — The house two cook took in a sugar delivery at the kitchen gate.

- `cook-disputes-street` (circled frame): cook signs, sacks carried in. *Before:* grocer’s van at kitchen gate. *After:* van away, gate shut.
- `cook-disputes-aerial`: House two kitchen gate at the circle. A grocer’s van at the kitchen gate, sacks on the path.

### The driver’s pass · `drivers-pass`

*Claim:* The east command will withdraw the boundary pass of the commandant’s driver.

**Supports** — The commandant’s car went out on Monday with a different man at the wheel.

- `drivers-pass-supports-street` (circled frame): new driver at wheel, cap too large. *Before:* commandant’s car at house door. *After:* car away, turns east.
- `drivers-pass-supports-aerial`: Boundary post, Rosenfeld road at the circle. No car of the commandant’s pattern at the boundary post during the Monday crossing hour.

**Disputes** — The commandant’s driver took the car through the boundary post on Monday as usual.

- `drivers-pass-disputes-street` (circled frame): boundary post, pass shown. *Before:* commandant’s car, regular driver. *After:* car through, barrier up.
- `drivers-pass-disputes-aerial`: Boundary post, Rosenfeld road at the circle. A staff car passing the barrier at the boundary post in the Monday crossing hour.

### The governess · `governess`

*Claim:* The deputy commandant will send away his children’s western governess.

**Supports** — The deputy commandant’s governess was driven toward the boundary with a trunk.

- `governess-supports-street` (circled frame): governess in travelling coat, boy at gate. *Before:* deputy’s door, trunk on step. *After:* car away toward boundary.
- `governess-supports-aerial`: Deputy commandant’s house at the circle. A car at the front door with a trunk on its luggage rack. One small figure by the gate.

**Disputes** — The deputy commandant’s governess walked the children down to the skating pond.

- `governess-disputes-street` (circled frame): at the pond edge. *Before:* governess with two children, skates. *After:* back up the hill.
- `governess-disputes-aerial`: Rosenfeld pond at the circle. Small figures on the ice of the pond, one adult at the edge.

### A warden for the square · `block-warden`

*Claim:* The east command will appoint a party warden over the temporary rooms in the square.

**Supports** — A man in a red armband went door to door in the square with a notebook.

- `block-warden-supports-street` (circled frame): notebook open, woman in doorway. *Before:* man with armband, square. *After:* still going door to door.
- `block-warden-supports-aerial`: Temporary rooms, square at the circle. One figure moving door to door along the temporary rooms. Small groups standing in doorways behind him.

**Disputes** — The old caretaker swept the square and collected the rents as usual.

- `block-warden-disputes-street` (circled frame): caretaker at door, rent book. *Before:* caretaker with broom, square. *After:* caretaker on bench, pipe.
- `block-warden-disputes-aerial`: Temporary rooms, square at the circle. The square quiet. One figure sweeping by the pump.

### The furniture of house three · `house-three`

*Claim:* The east command will ship the furniture of house three to the capital.

**Supports** — Removal men carried crated furniture from house three into two vans.

- `house-three-supports-street` (circled frame): dresser out, crate numbers chalked. *Before:* two vans at house three. *After:* vans away, station road.
- `house-three-supports-aerial`: Vans, house three at the circle. Two removal vans at house three with large pieces on the drive between them.

**Disputes** — House three put up its New Year lamps. No vans called.

- `house-three-disputes-street` (circled frame): man fixing lamps over door. *Before:* house three, ladder at porch. *After:* lamps lit, door shut.
- `house-three-disputes-aerial`: House three at the circle. Nothing on the drive of house three. Lamps hung over the porch.

### Papers in the cellar · `cellar-papers`

*Claim:* The eastern service will take away the papers found in the cellar of house eight.

**Supports** — Service men carried full laundry sacks out of the house eight cellar to a van.

- `cellar-papers-supports-street` (circled frame): two men, heavy laundry sacks. *Before:* van at house eight area steps. *After:* eleventh sack, doors shut.
- `cellar-papers-supports-aerial`: Van, house eight area at the circle. A van at the area steps of house eight, figures carrying sacks up from below street level.

**Disputes** — An archivist with a satchel was let into the house eight cellar by the steward.

- `cellar-papers-disputes-street` (circled frame): steward unlocks cellar. *Before:* man with satchel at area steps. *After:* man out, notebook.
- `cellar-papers-disputes-aerial`: House eight area steps at the circle. No vehicle at house eight. One figure at the area steps.

### The officers’ families · `officers-wives`

*Claim:* The east command will send its officers’ families home from Rosenfeld before the winter.

**Supports** — Officers’ wives and children were taken from Rosenfeld to the station with their trunks.

- `officers-wives-supports-street` (circled frame): wife and two children, eiderdown roll. *Before:* lorry with trunks, house five. *After:* lorry to station.
- `officers-wives-supports-aerial`: Lorry, Rosenfeld houses at the circle. An open lorry stacked with trunks moving between the requisitioned houses.

**Disputes** — The officers’ children were collected from the Rosenfeld school gate by their mothers.

- `officers-wives-disputes-street` (circled frame): officers’ children out, satchels. *Before:* school gate, mothers waiting. *After:* walk back up to houses.
- `officers-wives-disputes-aerial`: Rosenfeld school gate at the circle. Figures gathered at the school gate at four. Nothing loading at the houses.

### The square’s coal · `coal`

*Claim:* The east command will divert the temporary rooms’ coal ration to the requisitioned houses.

**Supports** — The coal cart emptied the square’s winter ration down the chutes of the requisitioned houses.

- `coal-supports-street` (circled frame): sacks tipped, square’s ticket on cart. *Before:* coal cart at house cellar chute. *After:* square bunker empty.
- `coal-supports-aerial`: Coal cart, house chutes at the circle. A coal cart at the cellar chutes of the requisitioned houses. The bunker by the pump is empty.

**Disputes** — The coal cart tipped its load into the bunker beside the square’s pump.

- `coal-disputes-street` (circled frame): sacks into bunker by pump. *Before:* coal cart at the square. *After:* women with buckets.
- `coal-disputes-aerial`: Square bunker at the circle. A heap of coal in the bunker by the pump in the square.

### The wireless sets · `wireless`

*Claim:* The eastern security office will collect the wireless sets from the temporary rooms.

**Supports** — Security men carried wireless sets out of the temporary rooms to a van.

- `wireless-supports-street` (circled frame): man with wireless set, aerial trailing. *Before:* van in the square, security men. *After:* van loaded, sets stacked.
- `wireless-supports-aerial`: Van, temporary rooms at the circle. A van in the square, figures crossing to it from several doors. The aerial wires along the room roofs are down.

**Disputes** — A notice about forbidden stations was posted by the pump in the square.

- `wireless-disputes-street` (circled frame): notice: list of stations. *Before:* man posts notice by pump. *After:* lodgers reading it.
- `wireless-disputes-aerial`: Temporary rooms roofs at the circle. Aerial wires still strung along the room roofs, as on earlier sorties.

## Glassworks — MOTH

*Setting:* The eastern command occupies the factory offices. The furnaces still belong to the company.

### ★ Control of the switch room · `foreman`

*Claim:* The east command will replace the works foreman with a service engineer.

**Supports** — A service engineer was shown round the works floor and given the foreman’s office.

- `foreman-supports-street` (circled frame): shown round floor, foreman behind. *Before:* man in service coat at gate. *After:* new card on foreman’s door.
- `foreman-supports-aerial`: Furnace gate, roll call at the circle. Shift assembled at the furnace gate without the single figure who faces it on earlier frames. A service car by the works office.

**Disputes** — The works foreman held the morning roll call at the furnace gate.

- `foreman-disputes-street` (circled frame): foreman with board, pencil up. *Before:* roll call at furnace gate. *After:* shift goes in.
- `foreman-disputes-aerial`: Furnace gate, roll call at the circle. Shift drawn up facing one figure, as on earlier morning frames. Nothing at the works office.

### ★ The eastern furnace order · `furnace`

*Claim:* The east command will transfer its optical glass order to the Veyr works.

**Supports** — Optical blanks in straw were loaded at the Veyr works loading bay.

- `furnace-supports-street` (circled frame): lid off: glass blanks in straw. *Before:* loading bay, small crates. *After:* command mark stencilled on lid.
- `furnace-supports-aerial`: Small crates, works bay at the circle. Small square crates on the bay, unlike the long bottle crates of earlier frames. Smoke from the little annealing stack.

**Disputes** — The Veyr works bay loaded only bottle glass all day.

- `furnace-disputes-street` (circled frame): green bottle glass. *Before:* loading bay, bottle crates. *After:* bottle crates only.
- `furnace-disputes-aerial`: Works loading bay at the circle. Long bottle crates only on the bay. The small annealing stack is cold.

### ★ The apprentice list · `apprentice`

*Claim:* The eastern administration will take the last-year works apprentices into its service.

**Supports** — The last-year apprentices were taken by bus to the service board offices.

- `apprentice-supports-street` (circled frame): apprentices board, tool bags. *Before:* bus at works gate. *After:* bus off toward board offices.
- `apprentice-supports-aerial`: Bus, glassworks gate at the circle. A bus at the works gate at shift time with a group of youths beside it. No queue at the clock house.

**Disputes** — The last-year apprentices clocked in for the morning shift as usual.

- `apprentice-disputes-street` (circled frame): apprentices’ cards punched. *Before:* clock house, apprentices queue. *After:* into the electrical shop.
- `apprentice-disputes-aerial`: Clock house, glassworks at the circle. Queue at the clock house at shift time. No bus.

### ★ Two presses · `presses`

*Claim:* The eastern purchasing office will send two of the works presses across the sector boundary.

**Supports** — Riggers lifted two press beds onto a flatbed bound for the boundary road.

- `presses-supports-street` (circled frame): press bed on chains, riggers. *Before:* flatbed in press shop yard. *After:* second bed loaded, sheeted.
- `presses-supports-aerial`: Flatbed, press shop yard at the circle. Low flatbed with two heavy sheeted loads and fresh ruts from the press shop door. Sheer legs stand outside the door.

**Disputes** — Both presses ran through the night shift at the works.

- `presses-disputes-street` (circled frame): still lit, shift at work. *Before:* press shop windows lit. *After:* night shift out.
- `presses-disputes-aerial`: Press shop roof at the circle. Steam at the press shop roof vents and night shift bicycles in the rack. No vehicle in the yard.

### ★ The works doctor · `doctor`

*Claim:* The eastern medical board will put its own doctor in charge of works examinations.

**Supports** — A board doctor took over the works surgery. The works doctor’s plate was unscrewed.

- `doctor-supports-street` (circled frame): plate unscrewed, man with screwdriver. *Before:* surgery door, brass plate. *After:* board doctor in, bag.
- `doctor-supports-aerial`: Works surgery entrance at the circle. A board car at the surgery entrance. The works doctor’s bicycle, in the rack on every earlier frame, is not there.

**Disputes** — The works doctor held her surgery at the usual hour.

- `doctor-disputes-street` (circled frame): works doctor arrives. *Before:* surgery door, brass plate. *After:* first man in from the queue.
- `doctor-disputes-aerial`: Works surgery entrance at the circle. The works doctor’s bicycle in its rack and a line of men at the surgery door.

### ★ Records in the counting house · `records`

*Claim:* The eastern administration will move its industrial personnel files into the glassworks.

**Supports** — Steel cabinets of personnel files were carried into the glassworks counting house.

- `records-supports-street` (circled frame): steel cabinet, drawers taped. *Before:* lorry, furniture pool marks. *After:* seventh cabinet in.
- `records-supports-aerial`: Lorry, counting-house door at the circle. Lorry at the counting-house door with upright grey shapes on its bed, matching filing cabinets.

**Disputes** — The counting house took delivery of nothing but coal.

- `records-disputes-street` (circled frame): sacks down the chute. *Before:* coal cart at counting house. *After:* no further deliveries.
- `records-disputes-aerial`: Counting-house yard at the circle. Coal cart at the chute. Yard otherwise empty.

### ★ The reader in the print room · `works-reader`

*Claim:* The eastern information service will appoint a reader to approve the works paper.

**Supports** — A man from the information service sat at the editor’s desk with the proofs.

- `works-reader-supports-street` (circled frame): stranger at editor’s desk, proofs. *Before:* print room window, desk light. *After:* pages go to press.
- `works-reader-supports-aerial`: Print shop, works paper at the circle. A service car parked by the print shop through the evening frame, in the place the editor’s bicycle usually takes.

**Disputes** — The works paper went to press without visitors in the composing room.

- `works-reader-disputes-street` (circled frame): editor signs pages. *Before:* print room, editor at desk. *After:* press starts, no visitors.
- `works-reader-disputes-aerial`: Print shop, works paper at the circle. No visitor’s vehicle at the print shop. Paper bales at the side door as usual.

### ★ The former secretary · `council-secretary`

*Claim:* The east works command will allow the former council secretary to return to the factory.

**Supports** — The former council secretary was let in at the works gate with a day pass.

- `council-secretary-supports-street` (circled frame): day pass shown, gatekeeper waves. *Before:* works gate, woman in grey coat. *After:* through toward accounts.
- `council-secretary-supports-aerial`: Works gate, accounts block at the circle. One figure inside the gate crossing toward the accounts block.

**Disputes** — The gatekeeper turned the former council secretary away at the works gate.

- `council-secretary-disputes-street` (circled frame): gatekeeper shakes his head. *Before:* works gate, woman in grey coat. *After:* walks back to the tram.
- `council-secretary-disputes-aerial`: Works gate, road at the circle. One figure outside the gate walking back along the road. Barrier down.

### ★ Printer’s proofs · `censorship-proofs`

*Claim:* The eastern service will move the works paper’s proof archive to its own offices.

**Supports** — A van took the bound proof volumes from the works paper to the service offices.

- `censorship-proofs-supports-street` (circled frame): bound volumes, boarded, out of basement. *Before:* van at printing shop. *After:* van at service offices.
- `censorship-proofs-supports-aerial`: Van, basement steps at the circle. Van at the basement steps with flat parcels stacked beside it. The same van is parked at the service offices on a later frame.

**Disputes** — The proof archive stayed locked in the printing shop basement.

- `censorship-proofs-disputes-street` (circled frame): editor tries the lock, leaves. *Before:* basement grille, padlock. *After:* grille unchanged, padlock on.
- `censorship-proofs-disputes-aerial`: Printing shop, archive wall at the circle. Basement steps clear. The new heater flue on the archive wall is smoking.

### ★ The eyesight cards · `examination-records`

*Claim:* The east command will transfer optical workers’ medical cards to its security office.

**Supports** — A security clerk carried boxes of medical cards out of the works surgery.

- `examination-records-supports-street` (circled frame): clerk, card boxes, security tag. *Before:* surgery door, handcart waiting. *After:* boxes onto a handcart.
- `examination-records-supports-aerial`: Handcart, surgery path at the circle. A handcart on the path between the surgery and the security office, loaded with small boxes.

**Disputes** — The works surgery filed its cards in the usual cabinet.

- `examination-records-disputes-street` (circled frame): drawer shut, key turned. *Before:* through window: nurse at cabinet. *After:* doctor at her desk.
- `examination-records-disputes-aerial`: Surgery path at the circle. The path between the surgery and the security office is empty through the midday frame.

### The switch room guard · `switch-guard`

*Claim:* The east command will post a service guard in the main switch room at night.

**Supports** — A service guard with a rifle was let into the switch room at the start of the night shift.

- `switch-guard-supports-street` (circled frame): electrician hands over key. *Before:* guard at switch room door, rifle. *After:* light under door, guard inside.
- `switch-guard-supports-aerial`: Switch room annex at the circle. A sentry box newly placed at the switch room door, with a fresh cable run along the wall to the guardhouse.

**Disputes** — The night electrician locked the switch room after his round and walked to the gate.

- `switch-guard-disputes-street` (circled frame): door locked, key to ring. *Before:* electrician at switch room. *After:* walks to the gate.
- `switch-guard-disputes-aerial`: Switch room annex at the circle. The switch room annex as on earlier frames. No sentry post at its door.

### The batch chemist · `chemist`

*Claim:* The east command will remove the works chemist who mixes the furnace batch.

**Supports** — The batch chemist was walked to the works gate carrying a box of her own books.

- `chemist-supports-street` (circled frame): box of books, guard at elbow. *Before:* laboratory door, chemist out. *After:* through works gate.
- `chemist-supports-aerial`: Laboratory block at the circle. A command car at the laboratory block. One figure leaving on foot toward the gate.

**Disputes** — The batch chemist was seen at the laboratory window weighing samples.

- `chemist-disputes-street` (circled frame): chemist at balance, notebook. *Before:* laboratory window, lamp lit. *After:* chemist to canteen.
- `chemist-disputes-aerial`: Laboratory block at the circle. Bicycles in the laboratory rack. No vehicle at the door.

### A ballot in the canteen · `council-ballot`

*Claim:* The east command will permit a fresh election to the works council.

**Supports** — Workers queued at a ballot box in the canteen after the late shift.

- `council-ballot-supports-street` (circled frame): ballot box on trestle, two tellers. *Before:* canteen door, queue. *After:* count, loudspeaker on wall.
- `council-ballot-supports-aerial`: Works canteen at the circle. A line of figures at the canteen door at shift change, longer than on any earlier frame.

**Disputes** — The canteen showed a film, and a list of the command’s works committee went up at the gate.

- `council-ballot-disputes-street` (circled frame): film starts, hall half empty. *Before:* canteen, projector set up. *After:* committee list pinned at gate.
- `council-ballot-disputes-aerial`: Works gate notice board at the circle. Figures grouped at the gate notice board reading a single posted sheet.

### The furnace rebuild · `rebuild-engineers`

*Claim:* Engineers from the eastern capital will take charge of rebuilding the main furnace.

**Supports** — Five engineers with luggage from the capital were shown to rooms over the works stores.

- `rebuild-engineers-supports-street` (circled frame): five men, drawing tubes, cases. *Before:* car at works stores, capital plates. *After:* lamps lit, upper windows.
- `rebuild-engineers-supports-aerial`: Works stores at the circle. A car at the stores building, luggage on its roof. The furnace crown is intact.

**Disputes** — The company bricklayers began stripping the furnace crown on Monday morning.

- `rebuild-engineers-disputes-street` (circled frame): crown bricks coming down. *Before:* bricklayers at furnace, barrows. *After:* ganger on scaffold, plans.
- `rebuild-engineers-disputes-aerial`: Main furnace crown at the circle. The furnace crown stripped back, scaffolding up and barrows on the walkway.

### Forty yards of cable · `copper-cable`

*Claim:* The eastern security office will question the gatekeeper over the missing copper cable.

**Supports** — The day gatekeeper was taken from his lodge to a security car.

- `copper-cable-supports-street` (circled frame): gatekeeper led out of lodge, cap in hand. *Before:* security car at works gate. *After:* relief man in lodge.
- `copper-cable-supports-aerial`: Works gate lodge at the circle. A car at the gate lodge. Two figures crossing from the lodge to it.

**Disputes** — The day gatekeeper checked passes at the works gate through the morning.

- `copper-cable-disputes-street` (circled frame): checks passes, shift coming in. *Before:* gatekeeper at lodge window. *After:* still at his window.
- `copper-cable-disputes-aerial`: Works gate lodge at the circle. The shift streaming past the gate lodge. No vehicle there.

### The standby set · `generator`

*Claim:* The east command will move the works’ standby generator to its barracks.

**Supports** — A low loader took the works standby generator to the command barracks.

- `generator-supports-street` (circled frame): generator on chains, leads coiled. *Before:* low loader at furnace house. *After:* away toward barracks.
- `generator-supports-aerial`: Low loader, furnace house at the circle. A low loader at the furnace house with a single heavy load on its bed.

**Disputes** — The standby generator was run up on test outside the furnace house.

- `generator-disputes-street` (circled frame): standby set running, exhaust. *Before:* furnace house door open. *After:* electrician with meter.
- `generator-disputes-aerial`: Furnace house at the circle. Exhaust from the standby set’s stack beside the furnace house. No vehicle.

### The sand trains · `sand`

*Claim:* The eastern supply office will divert the glass sand from Veyr to an inland works.

**Supports** — The sand trains passed the Veyr works siding without stopping.

- `sand-supports-street` (circled frame): passes works siding, points set against. *Before:* sand train on main line. *After:* hopper empty, no wagons.
- `sand-supports-aerial`: Works siding at the circle. The works siding empty and the hopper uncovered. Sand wagons on the main line beyond.

**Disputes** — Sand wagons were unloaded at the Veyr works hopper.

- `sand-disputes-street` (circled frame): tipping into hopper. *Before:* sand wagons in works siding. *After:* hopper full, wagons empty.
- `sand-disputes-aerial`: Works sand hopper at the circle. A rake of wagons in the works siding at the hopper.

### Glass for the bombed blocks · `window-glass`

*Claim:* The east command will send the works’ window glass to the capital instead of to Veyr’s bombed housing.

**Supports** — Crates of window glass were loaded into a wagon for the capital.

- `window-glass-supports-street` (circled frame): glass crate, capital depot stencil. *Before:* goods wagon at packing shed. *After:* wagon doors shut and sealed.
- `window-glass-supports-aerial`: Wagon, packing shed at the circle. A covered wagon at the packing shed with crates on the bank beside it.

**Disputes** — A lorry from the Veyr repair office collected crates of window glass at the works.

- `window-glass-disputes-street` (circled frame): glass crates loaded in straw. *Before:* repair office lorry at shed. *After:* lorry toward bombed blocks.
- `window-glass-disputes-aerial`: Lorry, packing shed at the circle. A municipal lorry at the packing shed loading flat crates.

### The works ambulance · `works-ambulance`

*Claim:* The east command will take the works ambulance for its garrison.

**Supports** — The works ambulance was driven out of the gate by a soldier, with a command plate on it.

- `works-ambulance-supports-street` (circled frame): roof lamp, cross painted out. *Before:* ambulance at garage, new plate. *After:* soldier drives it out.
- `works-ambulance-supports-aerial`: Works garage at the circle. The bay where the ambulance stands on earlier frames is empty.

**Disputes** — The works ambulance stood at the surgery door with the nurse beside it.

- `works-ambulance-disputes-street` (circled frame): nurse tries the bell. *Before:* ambulance at surgery door. *After:* still at surgery door.
- `works-ambulance-disputes-aerial`: Works surgery at the circle. A light van with a roof marking at the surgery door, as on earlier frames.

### Twenty furnace men · `furnace-men`

*Claim:* The east command will send twenty furnace men from the works to the inland mines.

**Supports** — Twenty furnace men with bundles were put aboard a bus at the works gate under escort.

- `furnace-men-supports-street` (circled frame): furnace men with bundles, wives at rail. *Before:* bus at works gate, escort. *After:* bus away east.
- `furnace-men-supports-aerial`: Bus, works gate at the circle. A bus at the works gate with a crowd along the railings.

**Disputes** — The furnace shift changed at the usual hour with full crews.

- `furnace-men-disputes-street` (circled frame): full crew in at the gate. *Before:* furnace shift change. *After:* night men going home.
- `furnace-men-disputes-aerial`: Furnace house at the circle. Shift change at the furnace house as on earlier frames.

## Observatory Hill — LINNET

*Setting:* The four delegations have separate entrances to the former astronomy institute.

### ★ A place at the table · `delegate`

*Claim:* The eastern service will seat its legal adviser on the exchange delegation.

**Supports** — The eastern legal adviser took a voting seat at the delegation table.

- `delegate-supports-street` (circled frame): legal adviser at table, card before him. *Before:* conference room, eastern table. *After:* his hand up at the vote.
- `delegate-supports-aerial`: Eastern entrance, car rank at the circle. The adviser’s car, pennant up, now stands in the front rank with the principals’ cars. It has waited with the staff cars until now.

**Disputes** — The eastern legal adviser sat behind the delegation with the secretaries.

- `delegate-disputes-street` (circled frame): adviser in second row, secretaries. *Before:* conference room, eastern table. *After:* vote, his hands on his knees.
- `delegate-disputes-aerial`: Eastern entrance, car rank at the circle. The adviser’s car stands with the staff cars at the back of the eastern rank, as before.

### ★ The petitions pouch · `petitions`

*Claim:* The eastern delegation will send family petitions to the exchange commission for review.

**Supports** — An eastern courier delivered a box of petitions to the commission registrar.

- `petitions-supports-street` (circled frame): receipt book open, box on counter. *Before:* courier at registrar’s door, box. *After:* courier out, empty-handed.
- `petitions-supports-aerial`: Courier van, eastern entrance at the circle. Courier van at the eastern entrance, rear doors open, and a figure carrying a box across the court to the registrar’s wing.

**Disputes** — The commission registrar’s petition desk had no eastern callers.

- `petitions-disputes-street` (circled frame): no eastern callers. *Before:* registrar’s desk, quiet. *After:* desk closed, nothing received.
- `petitions-disputes-aerial`: Registrar’s wing at the circle. No traffic between the eastern entrance and the registrar’s wing through the frame.

### ★ The absent commissioner · `visitor`

*Claim:* The eastern deputy will speak with full authority for the absent commissioner.

**Supports** — The eastern deputy took the commissioner’s chair and signed the session minutes.

- `visitor-supports-street` (circled frame): deputy in it, minutes before him. *Before:* eastern table, commissioner’s chair. *After:* pen out, signing.
- `visitor-supports-aerial`: Delegation cars, forecourt at the circle. All four delegations’ cars still waiting in the forecourt at the end of the afternoon. The session ran its full length.

**Disputes** — The eastern deputy adjourned the session pending word from the commissioner.

- `visitor-disputes-street` (circled frame): deputy standing, speaking. *Before:* eastern table, chair empty. *After:* delegates leave early.
- `visitor-disputes-aerial`: Delegation cars, forecourt at the circle. Cars leaving the forecourt early in the afternoon; the western bay is already empty.

### ★ Recorded proceedings · `radio`

*Claim:* The eastern delegation will send the recorded exchange proceedings to its capital.

**Supports** — Recording cases were carried from the library to an eastern delegation car.

- `radio-supports-street` (circled frame): strapped case into eastern car. *Before:* library door, two cases. *After:* car off down the hill.
- `radio-supports-aerial`: Eastern car, library wing at the circle. An eastern delegation car at the library wing rather than its own entrance, boot open.

**Disputes** — The commission library locked the conference discs in its own cabinet.

- `radio-disputes-street` (circled frame): key turned, seal applied. *Before:* librarian at disc cabinet. *After:* library lights out.
- `radio-disputes-aerial`: Library wing at the circle. Nothing at the library wing. Eastern cars parked at their own entrance.

### ★ A witness from the crossing · `admission`

*Claim:* The eastern delegation will permit the crossing inspector to testify before the commission.

**Supports** — The crossing inspector was escorted into the commission witness room.

- `admission-supports-street` (circled frame): crossing inspector, escort at elbow. *Before:* commission door, arrivals. *After:* witness room door closes.
- `admission-supports-aerial`: Car, commission entrance at the circle. A car with two figures in the rear stopped at the commission entrance, a small group waiting on the steps.

**Disputes** — The crossing inspector was not among the arrivals at the commission door.

- `admission-disputes-street` (circled frame): family waiting, no inspector. *Before:* arrivals at commission door. *After:* delegate in with papers.
- `admission-disputes-aerial`: Commission entrance at the circle. The waiting group is on the steps. No arriving car in the frame.

### ★ The boundary session · `borderboard`

*Claim:* The eastern commissioners will transfer the boundary talks to the river headquarters.

**Supports** — The negotiating party boarded a launch for river headquarters.

- `borderboard-supports-street` (circled frame): party aboard, document cases. *Before:* lower landing, launch. *After:* launch off downstream.
- `borderboard-supports-aerial`: Launch, lower landing at the circle. Launch leaving the lower landing with a dozen figures on deck. The hill cars stand unused in the motor pool.

**Disputes** — The negotiating party drove up the hill road to the institute.

- `borderboard-disputes-street` (circled frame): at the institute door. *Before:* hill road, three cars. *After:* party goes in.
- `borderboard-disputes-aerial`: Hill road, convoy at the circle. Three cars climbing the hill road together. No launch at the lower landing.

### ★ The interpreter’s return order · `refusal`

*Claim:* The eastern delegation will recall its senior interpreter for a loyalty hearing.

**Supports** — The senior interpreter left the hill with an eastern escort before the session.

- `refusal-supports-street` (circled frame): eastern escort either side. *Before:* institute door, interpreter, bag. *After:* car down the hill road.
- `refusal-supports-aerial`: Eastern car, hill road at the circle. An eastern car going down the hill road an hour before the session, against the arriving traffic.

**Disputes** — The senior interpreter took her booth at the session as usual.

- `refusal-disputes-street` (circled frame): session opens, booth lit. *Before:* booth window, interpreter, earphones. *After:* still in the booth.
- `refusal-disputes-aerial`: Hill road, arrivals at the circle. Only arriving traffic on the hill road before the session. Nothing leaving.

### ★ A name on the amnesty list · `pardon`

*Claim:* The eastern delegation will include the former wireless announcer in the exchange amnesty.

**Supports** — The former announcer was brought to the commission door with the amnesty party.

- `pardon-supports-street` (circled frame): former announcer, third in line. *Before:* amnesty party at commission door. *After:* party in, door shut.
- `pardon-supports-aerial`: Amnesty party, commission steps at the circle. Bus unloaded at the commission steps. Twelve figures in the column, one more than the published list.

**Disputes** — The amnesty party arrived at the commission without the former announcer.

- `pardon-disputes-street` (circled frame): eleven counted, no announcer. *Before:* amnesty party at commission door. *After:* party in, door shut.
- `pardon-disputes-aerial`: Amnesty party, commission steps at the circle. Bus unloaded at the commission steps. Eleven figures in the column, as on the published list.

### ★ The uncut transcript · `cuttings`

*Claim:* The eastern delegation will deliver the uncensored press transcript to the western chair.

**Supports** — An eastern clerk handed a sealed envelope of transcripts to the western chair’s secretary.

- `cuttings-supports-street` (circled frame): sealed envelope to western secretary. *Before:* corridor window, eastern clerk. *After:* reading room door opens.
- `cuttings-supports-aerial`: Courtyard between entrances at the circle. One figure crossing the courtyard from the eastern to the western entrance, a route not walked on earlier frames.

**Disputes** — The western chair’s reading room stayed locked through the session.

- `cuttings-disputes-street` (circled frame): reading room still locked. *Before:* reading room door, locked. *After:* public copies at the press desk.
- `cuttings-disputes-aerial`: Courtyard between entrances at the circle. Courtyard between the entrances empty through the session frames.

### ★ The correspondence of the missing · `lettersdesk`

*Claim:* The eastern service will release the letters of missing servicemen to the families commission.

**Supports** — A crate of letters was carried into the families commission receipt office.

- `lettersdesk-supports-street` (circled frame): lid up: envelopes in string bundles. *Before:* receipt office, crate on barrow. *After:* clerk signs at the door.
- `lettersdesk-supports-aerial`: Barrow, receipt office at the circle. A barrow outside the receipt office with a crate on it and two figures handling.

**Disputes** — The families commission receipt office closed early with nothing received.

- `lettersdesk-disputes-street` (circled frame): clerk locks up early. *Before:* receipt office, blind down. *After:* walks down the hill.
- `lettersdesk-disputes-aerial`: Receipt office door at the circle. Receipt office shut early in the afternoon. No traffic at the door.

### The rotating chair · `rotating-chair`

*Claim:* The eastern delegation will accept the western nominee for the rotating chair.

**Supports** — The western nominee was shown to the chairman’s place and the eastern delegates stood as he entered.

- `rotating-chair-supports-street` (circled frame): eastern delegates on their feet. *Before:* conference room door, nominee. *After:* nominee in chair, gavel.
- `rotating-chair-supports-aerial`: Institute main entrance at the circle. Cars of all four delegations together at the main entrance, rather than at their separate doors.

**Disputes** — The outgoing chairman took his usual place and the nominee sat with his own delegation.

- `rotating-chair-disputes-street` (circled frame): nominee at western table. *Before:* outgoing chairman in. *After:* chairman adjourns, nominee still seated.
- `rotating-chair-disputes-aerial`: Institute entrances at the circle. Each delegation’s cars at its own entrance, as on earlier sorties.

### The agency correspondent · `correspondent`

*Claim:* The eastern delegation will have the western news agency correspondent expelled from the hill.

**Supports** — The agency correspondent was walked to the institute gate by two eastern officials.

- `correspondent-supports-street` (circled frame): two officials, press card held up. *Before:* correspondent at gallery stairs. *After:* at gate, typewriter case.
- `correspondent-supports-aerial`: Institute gate at the circle. One figure walking out of the institute gate with a case at session time. Two figures watch from the gate.

**Disputes** — The agency correspondent took his gallery seat for the session.

- `correspondent-disputes-street` (circled frame): in his seat, notebook out. *Before:* correspondent up gallery stairs. *After:* out with the other press.
- `correspondent-disputes-aerial`: Press entrance at the circle. Press cars parked at the press entrance in the usual number.

### The closed sessions · `closed-sessions`

*Claim:* The eastern delegation will bring its own interpreters to the closed sessions in place of the pool.

**Supports** — Two eastern interpreters were taken into the closed-session room while the pool waited outside.

- `closed-sessions-supports-street` (circled frame): two strangers with earphones, eastern escort. *Before:* closed-session door, usher waiting. *After:* pool interpreters on bench outside.
- `closed-sessions-supports-aerial`: Eastern entrance at the circle. An eastern car setting down more passengers at its entrance than the delegation’s own number.

**Disputes** — The pool interpreters went into the closed-session room with their glossaries.

- `closed-sessions-disputes-street` (circled frame): glossaries under arm, admitted. *Before:* pool interpreters at door. *After:* out, coats on.
- `closed-sessions-disputes-aerial`: Eastern entrance at the circle. The eastern entrance as on earlier sorties.

### The detained staff officer · `staff-officer`

*Claim:* The eastern delegation will hand over the detained western staff officer through the commission.

**Supports** — An eastern car delivered the western staff officer to the commission door.

- `staff-officer-supports-street` (circled frame): thin man in greatcoat, two escorts. *Before:* eastern car at commission door. *After:* handed to western officers.
- `staff-officer-supports-aerial`: Commission door at the circle. Vehicles of two delegations drawn up nose to nose at the commission door.

**Disputes** — No handover took place at the commission door. A Red Cross official left with an unopened parcel.

- `staff-officer-disputes-street` (circled frame): still waiting, parcel. *Before:* commission door, Red Cross man. *After:* leaves with parcel.
- `staff-officer-disputes-aerial`: Commission door at the circle. One figure waiting at the commission door. No eastern vehicle.

### The delegation secretary · `eastern-secretary`

*Claim:* The eastern delegation will replace its secretary with an officer of its security service.

**Supports** — The eastern secretary left the institute flats with his luggage in a delegation car.

- `eastern-secretary-supports-street` (circled frame): secretary, two cases, wife. *Before:* institute flats, delegation car. *After:* new man at eastern door.
- `eastern-secretary-supports-aerial`: Institute flats at the circle. A car at the flats with luggage on its rack.

**Disputes** — The eastern secretary walked from the institute flats to his committee room at nine.

- `eastern-secretary-disputes-street` (circled frame): walks to institute with files. *Before:* secretary out of flats. *After:* in at eastern door.
- `eastern-secretary-disputes-aerial`: Institute flats, eastern door at the circle. One figure on the path from the flats to the eastern entrance.

### The survey sheets · `survey-maps`

*Claim:* The eastern delegation will hand over the original survey sheets of the river boundary.

**Supports** — An eastern officer carried a large flat portfolio into the commission map room.

- `survey-maps-supports-street` (circled frame): portfolio opened, survey sheet. *Before:* eastern officer, flat portfolio. *After:* map room door shut.
- `survey-maps-supports-aerial`: Map room annex at the circle. An eastern car at the map room annex, which no delegation car has used on earlier sorties.

**Disputes** — The commission map room took in rolls of tracing linen.

- `survey-maps-disputes-street` (circled frame): map room clerk signs. *Before:* stationer’s boy, linen rolls. *After:* boy leaves with empty basket.
- `survey-maps-disputes-aerial`: Map room annex at the circle. A delivery tricycle at the map room annex.

### The public gallery · `gallery`

*Claim:* The eastern delegation will let the families waiting at its entrance into the public gallery.

**Supports** — Families waiting at the eastern entrance were led up to the public gallery.

- `gallery-supports-street` (circled frame): usher leads them in, card on door. *Before:* families at eastern entrance. *After:* gallery full, women in front row.
- `gallery-supports-aerial`: Eastern entrance at the circle. The space before the eastern entrance is clear at mid-morning, where a crowd stood on the earlier sortie.

**Disputes** — The families stood at the eastern entrance through the session. The gallery doors stayed shut.

- `gallery-disputes-street` (circled frame): notice on door, still waiting. *Before:* families at eastern entrance. *After:* still there at dusk.
- `gallery-disputes-aerial`: Eastern entrance at the circle. A crowd of figures in front of the eastern entrance through the day.

### Four airmen · `airmen`

*Claim:* The eastern authorities will return the remains of the four western airmen through the commission.

**Supports** — Four coffins were handed over at the boundary post to a western bearer party.

- `airmen-supports-street` (circled frame): coffin across barrier, four men. *Before:* boundary post, bearer party. *After:* fourth coffin into hearse.
- `airmen-supports-aerial`: Boundary post at the circle. A lorry on the eastern side of the post and a hearse on the western, both with rear doors open.

**Disputes** — The western bearer party waited at the boundary post and left without a handover.

- `airmen-disputes-street` (circled frame): bearer party still waiting. *Before:* boundary post, bearer party. *After:* party leaves, hearse empty.
- `airmen-disputes-aerial`: Boundary post at the circle. A hearse on the western side of the post. Nothing on the eastern side.

### The eastern wing · `east-wing`

*Claim:* The eastern delegation will move its staff out of the institute into its own building in the town.

**Supports** — Removal vans loaded desks and cabinets at the eastern entrance.

- `east-wing-supports-street` (circled frame): desks and cabinets out. *Before:* removal vans at eastern entrance. *After:* vans away into town.
- `east-wing-supports-aerial`: Eastern entrance at the circle. Two removal vans at the eastern entrance, furniture on the steps.

**Disputes** — Workmen hung new curtains in the windows of the eastern wing.

- `east-wing-disputes-street` (circled frame): workmen hang curtains. *Before:* ladder at eastern wing. *After:* new curtains drawn across.
- `east-wing-disputes-aerial`: Eastern wing at the circle. Nothing at the eastern entrance. Ladders against the eastern wing.

### Parcels for the camp · `relief-parcels`

*Claim:* The eastern delegation will let the relief parcels through to the internment camp.

**Supports** — A relief society lorry loaded with parcels set out on the camp road.

- `relief-parcels-supports-street` (circled frame): parcels with printed labels. *Before:* relief lorry at warehouse. *After:* lorry onto camp road.
- `relief-parcels-supports-aerial`: Camp road at the circle. A lorry on the camp road, its load sheeted.

**Disputes** — The relief society warehouse stayed shut and no lorry left.

- `relief-parcels-disputes-street` (circled frame): doors still shut. *Before:* warehouse doors shut. *After:* doors still shut, no lorry.
- `relief-parcels-disputes-aerial`: Relief warehouse at the circle. Warehouse doors closed. Nothing on the camp road.

## South Station — WICK

*Setting:* The sector boundary cuts across the goods yard. The carriages pass between two railway accounts.

### ★ The exchange carriage · `escort`

*Claim:* Eastern service officers will accompany the next party of returning internees.

**Supports** — Eastern service officers stood with the returning party at the platform barrier.

- `escort-supports-street` (circled frame): two officers at barrier, receipt boards. *Before:* train in, platform four. *After:* relatives behind outer gate.
- `escort-supports-aerial`: Platform barrier, South Station at the circle. Relatives held in a mass at the outer gates and a cordon across the platform head.

**Disputes** — The returning party came through the barrier with only railway staff and nurses.

- `escort-disputes-street` (circled frame): nurse leads party through barrier. *Before:* train in, platform four. *After:* families on the platform.
- `escort-disputes-aerial`: Platform four at the circle. Relatives spread along the platform beside the train. No cordon.

### ★ The inspection saloon · `saloon`

*Claim:* The eastern command will send its inspection saloon into the western sector.

**Supports** — The command inspection saloon was shunted into the western long bay.

- `saloon-supports-street` (circled frame): saloon, command crest, into long bay. *Before:* shunting engine at boundary points. *After:* inspection party on platform.
- `saloon-supports-aerial`: Coach, western long bay at the circle. A long single coach in the western bay with the roof pattern seen in the eastern sidings on all earlier frames. Its road there is empty.

**Disputes** — The long bay stayed empty. The saloon remained in the eastern sidings.

- `saloon-disputes-street` (circled frame): bay still empty. *Before:* western long bay, empty. *After:* saloon on stands, eastern sidings.
- `saloon-disputes-aerial`: Eastern shop road at the circle. The saloon stands in the eastern shop road as before. Western long bay empty; two command cars on the boundary road.

### ★ The relief driver · `driver`

*Claim:* The east command will take the named exchange driver off the return service.

**Supports** — A relief driver climbed into the cab of the return service.

- `driver-supports-street` (circled frame): stranger climbs to cab, no cushion. *Before:* return service at platform. *After:* regular driver on platform, two men.
- `driver-supports-aerial`: Car, platform ramp at the circle. A car standing at the foot of the platform ramp, where cars do not stand, with three figures beside it.

**Disputes** — The named exchange driver took the return service out himself.

- `driver-disputes-street` (circled frame): regular driver in cab, cushion. *Before:* return service at platform. *After:* train out on time.
- `driver-disputes-aerial`: Return service, platform at the circle. Return service drawing out on time. Ramp clear.

### ★ Beds in the rear coach · `coach`

*Claim:* The eastern service will return a group of hospital internees by the south line.

**Supports** — A hospital coach with red crosses on the blinds came in on the south line.

- `coach-supports-street` (circled frame): rear coach, red cross on blinds. *Before:* south line, train in. *After:* stretcher at the door.
- `coach-supports-aerial`: Rear coach, south platform at the circle. Red cross painted on the roof of the rear coach. Two ambulances backed to the platform ramp.

**Disputes** — The south line brought only the ordinary stopping train.

- `coach-disputes-street` (circled frame): rear coach, ordinary passengers. *Before:* south line, stopping train. *After:* ambulance bay empty.
- `coach-disputes-aerial`: South platform at the circle. Ordinary stopping train at the platform. Ambulance bay empty.

### ★ The western fitters · `fitters`

*Claim:* The eastern rail command will admit western fitters to the joint inspection.

**Supports** — Two western fitters were let through to the inspection pit with their tool bags.

- `fitters-supports-street` (circled frame): eastern foreman opens the gate. *Before:* pit gate, two men, tool bags. *After:* both down in the pit.
- `fitters-supports-aerial`: Inspection pit, goods yard at the circle. Six figures round the pit, two more than the eastern gang on earlier frames.

**Disputes** — The inspection gang went down into the pit without the western fitters.

- `fitters-disputes-street` (circled frame): gang down, eastern men only. *Before:* inspection gang at pit. *After:* two men outside the stores cage.
- `fitters-disputes-aerial`: Inspection pit, goods yard at the circle. Four figures at the pit. Two more stand well off by the boundary fence.

### ★ Van seventeen · `prisonvan`

*Claim:* The east command will return the detention van to the shared carriage pool.

**Supports** — Van seventeen was shunted onto the shared carriage pool road.

- `prisonvan-supports-street` (circled frame): through the gate, pale squares at windows. *Before:* van seventeen at the yard wire. *After:* on pool road, chalked number.
- `prisonvan-supports-aerial`: Van seventeen, pool road at the circle. A van of seventeen’s long body standing on the pool road. Its place behind the eastern wire is empty.

**Disputes** — Van seventeen stayed behind the wire in the eastern yard.

- `prisonvan-disputes-street` (circled frame): van seventeen, inner gate shut. *Before:* eastern yard, behind the wire. *After:* van seventeen unmoved.
- `prisonvan-disputes-aerial`: Van seventeen, eastern yard at the circle. Van seventeen behind the eastern wire, in the same position as on the previous frame.

### ★ The guard’s last run · `carriage-guard`

*Claim:* The eastern security service will detain the guard whose son has asked for asylum.

**Supports** — Two service men took the carriage guard off his train at the barrier.

- `carriage-guard-supports-street` (circled frame): guard between two men, carriage key. *Before:* Sunday train at barrier. *After:* out by the side gate.
- `carriage-guard-supports-aerial`: Car, station side gate at the circle. A car waiting at the station side gate during the arrival of the Sunday train.

**Disputes** — The carriage guard worked his train in and signed off at the end of his turn.

- `carriage-guard-disputes-street` (circled frame): guard signs off at office. *Before:* Sunday train in. *After:* leaves with dinner tin.
- `carriage-guard-disputes-aerial`: Station side gate at the circle. Side gate clear during the arrival of the Sunday train.

### ★ The surgeon on the return train · `surgeon`

*Claim:* The eastern service will permit a western surgeon to accompany the repatriation train.

**Supports** — A western surgeon with a medical bag boarded the repatriation train.

- `surgeon-supports-street` (circled frame): aboard, folding table behind him. *Before:* western surgeon at the step, bag. *After:* train out, surgeon at window.
- `surgeon-supports-aerial`: Car, platform head at the circle. A western hospital car at the platform head beside the repatriation train, its driver waiting.

**Disputes** — The repatriation train left with only its eastern medical orderlies aboard.

- `surgeon-disputes-street` (circled frame): doctor’s table carried back. *Before:* eastern orderlies board. *After:* train out, orderlies only.
- `surgeon-disputes-aerial`: Platform head at the circle. No western vehicle at the platform. Two figures carrying a long object back toward the station room.

### ★ Letters at South Station · `mailbags`

*Claim:* The eastern postal censor will take the internees’ outgoing letters to the capital for review.

**Supports** — The internees’ outgoing mailbags were loaded into the capital-bound van.

- `mailbags-supports-street` (circled frame): willow baskets on the new shelf. *Before:* long-distance mail van. *After:* van coupled to capital train.
- `mailbags-supports-aerial`: Mail van, capital train at the circle. Mail trolleys at the capital train’s van. The sorting office cart is not in the yard.

**Disputes** — The internees’ mailbags went to the local sorting office as usual.

- `mailbags-disputes-street` (circled frame): willow baskets loaded. *Before:* short mail car. *After:* handcart to local sorting office.
- `mailbags-disputes-aerial`: Sorting office cart at the circle. The sorting office cart crossing from the station. Doors of the capital train’s van shut.

### ★ One compartment reserved · `witness-coach`

*Claim:* The eastern service will return the surviving witness in the rail inquiry to the capital.

**Supports** — The surviving witness was put aboard the capital train under escort.

- `witness-coach-supports-street` (circled frame): witness, two sticks, escort. *Before:* first-class step, new handrail. *After:* compartment blind down.
- `witness-coach-supports-aerial`: Capital train, first-class coach at the circle. A car driven right onto the platform beside the first-class coach.

**Disputes** — The surviving witness stayed in the inquiry lodging with a policeman at the door.

- `witness-coach-disputes-street` (circled frame): constable relieved, door shut. *Before:* inquiry lodging, policeman at door. *After:* daughter arrives with basket.
- `witness-coach-disputes-aerial`: Inquiry lodging at the circle. A constable at the lodging door. No vehicle.

### The yard master · `yard-master`

*Claim:* The east command will appoint a party official as yard master at South Station.

**Supports** — A man with a party badge was shown into the yard master’s cabin. The old yard master carried out his kettle.

- `yard-master-supports-street` (circled frame): new man, party badge, at door. *Before:* yard master’s cabin, brass plate off. *After:* old yard master out, kettle.
- `yard-master-supports-aerial`: Yard master’s cabin at the circle. A staff car beside the yard master’s cabin, which is reached on foot on earlier frames.

**Disputes** — The yard master walked his rounds of the goods yard with his lamp.

- `yard-master-disputes-street` (circled frame): walks the sidings, lamp. *Before:* yard master at cabin door. *After:* signing cards at his desk.
- `yard-master-disputes-aerial`: Goods yard sidings at the circle. One figure walking the sidings from the cabin. No vehicle in the yard.

### My apprentice · `lamp-boy`

*Claim:* The east command will transfer the carriage shop apprentice to the eastern locomotive works.

**Supports** — The carriage shop apprentice boarded the eastbound works train with a kit bag.

- `lamp-boy-supports-street` (circled frame): apprentice, kit bag, mother. *Before:* works train, eastern platform. *After:* train out, mother on platform.
- `lamp-boy-supports-aerial`: Eastern platform at the circle. A works train at the eastern platform with a small group seeing it off.

**Disputes** — The apprentice was seen tapping wheels in the carriage shop with his hammer.

- `lamp-boy-disputes-street` (circled frame): apprentice at wheel set, hammer. *Before:* carriage shop door. *After:* lunch on the step.
- `lamp-boy-disputes-aerial`: Carriage shop at the circle. Carriage shop doors open, figures at the wheel sets.

### The western examiner’s pass · `western-examiner`

*Claim:* The east command will refuse the western carriage examiner his pass across the goods yard.

**Supports** — The western carriage examiner was turned back at the boundary road in the goods yard.

- `western-examiner-supports-street` (circled frame): guard, hand up, pass held. *Before:* boundary road, western examiner. *After:* examiner walks back.
- `western-examiner-supports-aerial`: Boundary road at the circle. One figure walking back from the boundary road in the goods yard toward the western side.

**Disputes** — The western examiner crossed the boundary road and worked alongside the eastern examiner.

- `western-examiner-disputes-street` (circled frame): pass shown, barrier up. *Before:* boundary road, western examiner. *After:* both examiners at a wagon.
- `western-examiner-disputes-aerial`: Boundary road at the circle. Two figures together at a wagon on the eastern side of the boundary road.

### The stationmaster’s appeal · `stationmaster`

*Claim:* The east command will reinstate the stationmaster dismissed after the derailment.

**Supports** — The dismissed stationmaster was seen riding his inspection trolley along the south line.

- `stationmaster-supports-street` (circled frame): old stationmaster aboard, bowler. *Before:* inspection trolley on south line. *After:* at station office door.
- `stationmaster-supports-aerial`: South line at the circle. A small trolley on the south line with two figures aboard.

**Disputes** — The new stationmaster held his morning meeting with the platform staff.

- `stationmaster-disputes-street` (circled frame): platform staff gathered. *Before:* station office, new stationmaster. *After:* staff disperse to platforms.
- `stationmaster-disputes-aerial`: Station office at the circle. A group of figures at the station office door.

### The carriage cleaners · `cleaners`

*Claim:* The eastern railway will dismiss the women carriage cleaners and put conscript labour in their place.

**Supports** — A gang of conscripts under guard started cleaning carriages in the yard.

- `cleaners-supports-street` (circled frame): guard, conscripts with buckets. *Before:* conscript gang at cleaning road. *After:* women at gate, turned away.
- `cleaners-supports-aerial`: Cleaning road at the circle. A lorry at the cleaning road and a column of figures in line along the carriages.

**Disputes** — The women cleaners went down the carriage line with their buckets.

- `cleaners-disputes-street` (circled frame): down the carriage line. *Before:* women cleaners at their van. *After:* tea at the van.
- `cleaners-disputes-aerial`: Cleaning road at the circle. Figures along the carriages and the cleaners’ van at the end of the road.

### The sealed wagon · `sealed-wagon`

*Claim:* The eastern service will send a sealed goods wagon west through the yard without examination.

**Supports** — A sealed wagon with no railway number passed the boundary road without stopping.

- `sealed-wagon-supports-street` (circled frame): seal without railway number, chalk mark. *Before:* sealed wagon at boundary road. *After:* wagon through, barrier down.
- `sealed-wagon-supports-aerial`: Boundary road wagons at the circle. A single wagon on the western side of the boundary road, set apart from the rest of the train.

**Disputes** — A sealed wagon was opened at the boundary road with a customs officer watching.

- `sealed-wagon-disputes-street` (circled frame): doors open, customs man. *Before:* sealed wagon at boundary. *After:* doors closed, resealed.
- `sealed-wagon-disputes-aerial`: Boundary road wagons at the circle. A wagon at the boundary road with its doors open and figures beside it.

### Coal for the power station · `coal-hoppers`

*Claim:* The eastern railway will stop the coal trains to the western power station.

**Supports** — Loaded coal hoppers stood without an engine in the eastern sidings.

- `coal-hoppers-supports-street` (circled frame): loaded, sheeted, no engine. *Before:* eastern sidings, coal hoppers. *After:* hoppers still standing, unmoved.
- `coal-hoppers-supports-aerial`: Eastern sidings at the circle. A long rake of loaded hoppers in the eastern sidings without an engine.

**Disputes** — A train of coal hoppers crossed the boundary road for the western power station.

- `coal-hoppers-disputes-street` (circled frame): loaded hoppers crossing the line. *Before:* coal train at boundary road. *After:* train away west.
- `coal-hoppers-disputes-aerial`: Boundary road at the circle. A loaded coal train on the boundary road, heading west.

### The expelled families · `expellees`

*Claim:* The eastern railway will run a train of expelled families into the western sector.

**Supports** — A train of old third-class coaches crowded with women and children crossed into the western sector.

- `expellees-supports-street` (circled frame): faces at windows, children. *Before:* old thirds at boundary road. *After:* western platform, blankets.
- `expellees-supports-aerial`: Western platform at the circle. A long train at the western platform with a crowd on the platform beside it.

**Disputes** — The old third-class coaches stood on the scrap road.

- `expellees-disputes-street` (circled frame): coaches unchanged, no engine. *Before:* scrap road, old thirds. *After:* coaches unchanged, doors shut.
- `expellees-disputes-aerial`: Scrap road at the circle. Twelve old coaches standing on the scrap road.

### The museum crates · `museum-crates`

*Claim:* The eastern service will send the city museum’s paintings east by rail.

**Supports** — Crates from the city museum were loaded into a sprung van in the goods yard.

- `museum-crates-supports-street` (circled frame): museum crates, fragile stencil. *Before:* sprung van at goods dock. *After:* van doors shut and sealed.
- `museum-crates-supports-aerial`: Goods dock at the circle. A van at the goods dock with large flat crates beside it.

**Disputes** — The sprung van left on the parcels run with ordinary parcels.

- `museum-crates-disputes-street` (circled frame): ordinary parcels loaded, sacks. *Before:* sprung van, parcels run. *After:* van away on parcels run.
- `museum-crates-disputes-aerial`: Goods dock at the circle. Ordinary parcels traffic at the goods dock.

### The excursion diner · `dining-car`

*Claim:* The east command will take the old excursion dining car for its officers’ club.

**Supports** — The excursion dining car was shunted into the officers’ club siding.

- `dining-car-supports-street` (circled frame): curtains up, range gone. *Before:* dining car in officers’ club siding. *After:* siding gate locked.
- `dining-car-supports-aerial`: Officers’ club siding at the circle. A single coach in the siding behind the officers’ club.

**Disputes** — The excursion dining car ran on the Christmas train with the orphanage party.

- `dining-car-disputes-street` (circled frame): orphanage children boarding diner. *Before:* excursion train, dining car. *After:* train out, diner fourth.
- `dining-car-disputes-aerial`: Excursion platform at the circle. An excursion train at the platform with a crowd of small figures.
