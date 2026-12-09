# Surveillance images: generation brief

Built by `node docs/art/surveillance/build-brief.mjs` from the game text and `docs/art/surveillance/brief-data.json`. Edit the JSON, not this file.

The surveillance team files two prints on each claim: a **street photograph** (the circled middle frame of a contact strip; the game crops the neighbouring frames from the same image) and an **aerial reconnaissance photograph** (a vertical frame from an aircraft). Each claim needs both kinds for both outcomes: **supports** (filed when the claim as written is true) and **disputes** (filed when it is false).

**120 claims × 2 outcomes × 2 kinds = 480 images.** The player taps a print to see it full screen, so a subject can be small in a wide frame, but it must be readable at full screen.

## Workflow

1. Work sector by sector. Do the original 60 claims (marked ★, listed first in each sector) before the 60 added ones.
2. **Street, first image:** paste the entry’s *Street 1* prompt into the generator. It produces the **supports** version.
3. **Street, second image:** give the generator that first image to edit (image-to-image / edit mode) with the *Street 2* instruction. It produces the **disputes** version. Do not generate the second image from scratch: the pair must share viewpoint, building, light, weather and framing, and differ only in the telling detail.
4. **Aerial:** the same, with *Aerial 1* (supports, full prompt) and *Aerial 2* (disputes, edit).
5. Check each pair side by side: everything identical except the detail; the detail readable full screen; no legible text, insignia or modern objects; nobody looking at the camera; in aerials north up, shadows falling towards the top, an irregular street plan, the target inside the central 70%.
6. Save the masters, about **2000 px on the long side** (street 3:2, e.g. 2000 × 1333; aerial 1:1, 2000 × 2000), in `docs/art/surveillance/source/` as `<id>-supports-street.jpg`, `<id>-disputes-street.jpg`, `<id>-supports-aerial.jpg`, `<id>-disputes-aerial.jpg` (png or webp also fine). No side frames are needed.
7. Run `python3 scripts/surveillance-art.py`. It writes the game prints to `src/station/art/surveillance/`.
8. The circle on each aerial is not at a fixed spot: its position is recorded per image afterwards. Just make sure the target is clear.

**Generate clean.** Ask for a clean, sharp black-and-white photograph and nothing else: no grain, no film or vintage effects, no vignette, no blown highlights, no borders, film edges or text. The processing script adds the darkroom tone curve, uneven exposure, vignette and softening, and the browser lays grain over the print. Everything “old” about the look comes from there.

**Style references.** Two approved samples were judged close to right: a street frame looking across the law school courtyard into a panelled courtroom, and an aerial of the teachers’ college forecourt. Keep that look (real stone, period interiors seen through glass, plausible scale from the air) but make the street frames *less composed* (hurried, tilted, partly blocked, as below) and the aerials *less regular and less sharp* (irregular historic street plan rather than a 45° grid, detail softened by altitude, north up with shadows falling north). The two samples are references only: generate those claims like every other entry, and let the new pairs replace the sample files in `source/`.

**Caption language.** The prompts below rewrite the photographers’ grease-pencil shorthand into plain visual description. Things a camera cannot see (what papers say, names, sounds, intentions) are left out, and events indoors are shown from outside, through windows, open doors or across a yard.

## Style prefixes

These open every full prompt below (already included there).

**Street**

```
Black-and-white surveillance photograph, taken covertly in an occupied
Central European city, November 1951. Clean, sharp, neutral greyscale
with a full range of tones: no grain, no vintage effects, no vignette,
no blown highlights, no border or text. Hurried and handheld: horizon
slightly tilted, framing a little off, something out of focus blocking
one edge. The subject may be small in a wide frame but must be sharp
enough to read full screen. Nobody looks at the camera; faces turned
away, small or under hat brims. 1940s vehicles, period clothes (long
overcoats, felt hats, caps, headscarves), plain uniforms of an
unspecified occupying army. 3:2 landscape.
```

**Aerial**

```
Vertical black-and-white aerial reconnaissance photograph, looking
straight down from about 9,000 ft over a Central European city, November
1951. North is at the top. Flown 10:30–13:30: low winter sun from the
south, every shadow falling north (towards the top of the frame), long
and soft. Irregular historic street plan: streets at odd angles and
curving, blocks of uneven size, not a grid, not aligned with the frame.
Perimeter blocks round courtyards, slate and tile roofs, some bombed
shells, bare trees. Detail softened by altitude and haze: people are
tiny dots, cars small rectangles, no roof tiles or window panes. About
350 m across. Clean neutral greyscale: no grain, vignette, marks,
borders or text. 1:1 square.
```

## Edit instructions

The second image of each pair is made by editing the first. The entries give the filled-in text; the templates are:

```
Same photograph, same viewpoint, framing, light and weather. Change only
this. Instead of: <supports detail>. Show: <disputes detail>. Everything
else stays exactly as it is.
```

```
Same aerial photograph: same area, scale, orientation (north up), sun
and shadows. Change only the target. Instead of: <supports target>.
Show: <disputes target>. Everything else stays exactly as it is.
```

## Camera positions for street photographs

Each claim’s street pair has one vantage. They are spread across the claims so that no vantage dominates and neighbouring entries differ. Every street prompt also asks for the hurried, handheld feel: slight tilt, imperfect framing, something partly blocking one edge, nobody looking at the camera.

| Vantage | Claims | What the frame shows |
|---|---|---|
| Parked car | 16 | From inside a parked car …: the car’s dark door pillar or windscreen frame cuts across one edge, out of focus, a few raindrops on the glass. |
| Upper window | 18 | From an upper-floor window …, looking down at an angle: the window frame and a fold of net curtain, out of focus, cut one edge. |
| Café or bar table | 12 | From a table …, through the window glass: faint reflections on the pane, the window frame and the blurred rim of a cup or a chair back in the near foreground. |
| Doorway or arch | 17 | From the shadow of …: the dark stone or timber jamb fills one edge, out of focus. |
| Tram or bus window | 14 | Through the window of …: the window frame and a passenger’s blurred shoulder or hat at one edge. |
| Rooftop or high landing | 15 | From …, looking steeply down: a parapet, chimney or railing out of focus across one edge or corner. |
| Behind street furniture | 14 | At street level, from behind …: its side, out of focus, fills one edge of the frame. |
| Long lens from a distance | 14 | From a long way off, …, with a long lens: flattened perspective, the subject small in the frame but sharp, a soft foreground. |

## Light and weather

November in Central Europe: light about 07:30, sunset about 16:20, dark by 16:45. Each street pair is set at one time (normally the time on the supports caption) and both images share it. The entry says which light that gives and notes the disputes caption’s time where it differs.

| Time | Light |
|---|---|
| before 07:15 | still dark before dawn: wet streets lit by sparse street lamps and a few lit windows, deep shadows |
| 07:15–09:00 | grey early morning just after first light: dim, cold and flat, some lamps and windows still lit |
| 09:00–14:00 | flat overcast daylight, soft and even, no hard shadows |
| 14:00–15:45 | failing afternoon light: dim, grey and low in contrast, the first windows lit |
| 15:45–16:45 | dusk: the last blue-grey light in the sky, street lamps and windows coming on |
| after 16:45 | night: dark, lit by street lamps, lit windows and vehicle lamps, wet surfaces reflecting them |

Weather throughout: overcast and damp, sometimes drizzle or fog, wet cobbles, coal smoke. Each prompt names one of these.

**All aerials** are flown between 10:30 and 13:30 whatever the caption says: low November sun from the south, shadows falling north, **north at the top of every frame**, an irregular historic street plan.

## Location bible

Recurring places in each sector, fixed so that every image of a place looks like the same place. Entries refer to them by label. Each full prompt repeats the description.

### Aldtor

*The occupation court sits in the old law school. Petitioners wait in the cloakroom.*

- **ALD-FRONT · Law school front and square.** The old law school, now the occupation court: a long three-storey range of grey sandstone from the 1880s in a sober Gothic-revival style, tall mullioned windows with small leaded panes in the upper lights, a rusticated ground floor with barred basement windows, a steep slate roof with dormers. In the middle a broad flight of worn stone steps rises to a deep arched entrance (the hearing door). Beside the steps is a small ground-floor window with a roller shutter (the petition counter); at the east end a plain door (the registrar’s entrance in the east wing). It faces an irregular cobbled square with bare lime trees, a tram stop and shelter on the corner, and across the square the court hotel, a narrow four-storey stucco building with a glazed iron canopy over its door. *From above:* a long slate-roofed range with a projecting centre on the north side of an irregular, wedge-shaped square; the main steps are a pale band in the middle of the range; the court hotel on the far side of the square.
- **ALD-SIDE · Law school side yard and side street.** On the east flank of the law school, a cobbled yard behind tall iron gates on a narrow side street: a short flight of six stone side steps with an iron handrail up to a plain panelled door (the staff and judges’ door), a long iron bicycle rack against the wall, room for two or three cars. Further along the side street are a side door with a single step and the arched entrance of court three. Same grey sandstone and barred basement windows as the front. *From above:* a small cobbled yard on the east side of the law school opening onto a narrow side street, the bicycle rack a thin dark line along its wall.
- **ALD-COURT · Law school inner courtyard.** An enclosed flagstone courtyard about 25 m across inside the law school, reached by a carriage arch from the rear lane. Sandstone walls four storeys high with tall mullioned windows; on the raised ground floor the panel room and the courtrooms have big plain-glass lower panes through which dark panelled walls, long tables and wooden chairs can be seen. Barred basement windows at pavement level. In one corner the records room door and a squat brick yard stove with an iron chimney. *From above:* a deep rectangular light well inside the main range, flagstones pale, a small chimney in one corner.
- **ALD-REAR · Rear lane: registry, archive, store and library.** The plainer rear wing of the law school in dark brick with sandstone dressings, along a narrow cobbled service lane: the archive door (double timber doors at a waist-high loading step), the registry steps (four stone steps to a side door with an iron lamp bracket), the court store door (heavy, iron-strapped), and at the lane’s end the library wing with tall arched windows, a double door and a bicycle rack. Across the lane a low wall and the single-storey bindery workshop. The lane runs out to the station road at one end and a tram stop on the main road at the other. *From above:* a narrow lane along the back (north side) of the range, the archive loading step a small pale block, the bindery a low roof across the lane, the library wing at the west end.
- **ALD-PRISON · Remand wing and prison yard.** West of the law school: a grim four-storey brick cell block with small barred windows behind a high brick wall on a wide street with tram rails. In the wall an arched main gate with heavy timber doors and a wicket; along from it the remand gate (a smaller timber door in an arch) with a hatch beside it; then the visitors’ door under a short iron canopy. Inside, an inner yard with the north wing on one side and the property store along another, its wide timber hatch at waist height and a small service window beside it, and a yard gate in the east wall. *From above:* a walled rectangle west of the law school: a long cell block, a bare inner yard, the property store a low roof along the yard.
- **ALD-COLLEGE · Former teachers’ college.** A large symmetrical stone-faced building of about 1900, three storeys, standing alone in its own block, with a central assembly hall under a glazed ridge roof and two small inner light courts. On the side facing a large paved forecourt: a columned porch with broad steps and a lamp. The forecourt is bounded by a low wall with railings and a few bare plane trees; a long bicycle rack stands against the building beside it. Around it, four- and five-storey tenement blocks round courtyards, some roofless and gutted from the war. The approved aerial sample shows this building. *From above:* a cross-shaped stone building with two dark light courts and a glazed central roof, a big pale paved forecourt beside it with trees round its edge and a bicycle rack along the building, tenement blocks and bombed shells around.
- **ALD-PAPER · Evening newspaper building.** A narrow six-storey commercial building of the 1900s on a busy street: stone ground floor, glazed front door, and beside it a wide arched loading bay where the delivery vans draw up; a side street where the vans queue. Opposite, on the corner, a café with a large plate-glass window. *From above:* a narrow, deep building with a rear yard, the loading bay opening onto the street, a side street running off beside it.
- **ALD-JUDGES · Judges’ street.** A quiet street of tall stucco townhouses of the 1870s with small front gardens behind low walls and iron gates, steps up to the front doors, bare trees and gas lamps; at the end of the street the judges’ chambers, a two-storey stone building with a gate. *From above:* a straight street of narrow houses with small front gardens, the chambers a squarer roof at one end.

### North Quay

*The river commands share a landing stage. Each keeps its own pay office.*

- **QUAY-STAGE · Shared landing stage.** A long timber pontoon on iron floats moored along a granite quay wall, reached by two hinged gangways and stone steps; iron bollards, lamps on posts, a small timber shelter hut with a stovepipe. Moored alongside: the two exchange launches, grey motor launches about 15 m long with a small wheelhouse and a stubby funnel. The river is about 150 m wide, grey and flat, the far bank faint in mist; cranes and warehouse roofs downstream. *From above:* a thin pale strip of pontoon along the dark quay wall, two small grey hulls alongside, the wide river taking up part of the frame.
- **QUAY-PAY · Pay offices.** A squat two-storey brick building on the cobbled quay road: two barred pay wickets side by side in its long wall (one for each river command), a front door, a side door, and at one end the strongroom door behind iron bars with a lamp over it. Rail tracks set in the cobbles in front; warehouses behind. *From above:* a small flat-roofed block on the quay road, its long wall facing the road where queues form.
- **QUAY-GATE · Quay gate and paymaster’s office.** Brick piers and iron gates in the quay wall, a striped barrier pole, a small timber gate hut with a sliding window and a lamp on a bracket. Just inside, the paymaster’s office, a small single-storey brick annex with a bicycle against its wall. Outside, a cobbled road runs inland between warehouses, with a tram stop opposite. *From above:* a gap in the long quay wall with a tiny hut beside it, the inland road leading away.
- **QUAY-SHEDS · Quay sheds, weigh-house and repair shop.** Long brick warehouses with sliding timber doors and rails in the cobbles. The customs shed has big double doors straight onto its own lighter berth. The weigh-house is a small two-storey building with a squat tower, beside a yard of fuel drums stacked in rows. The repair shop has a yard gate and a berth along its wall. The quay shed used to hold detainees is a long blind shed with one door and a sentry, a barge moored behind it. *From above:* a row of long pitched roofs along the quay, a yard of drums like a grid of small dots beside a small tower, berths with barges along the edge.
- **QUAY-BOARD · River board and river court.** A stuccoed classical building of the 1840s on the quay with a portico and tall board-room windows; the board steps go down from the portico to the water. The river court is in its side wing, with a side door and steps to the quay road and shuttered records-wing windows. *From above:* a square pale building with a portico facing the river, steps down to the water.
- **QUAY-LOCK · Upper lock.** Upstream of the quay: a stone lock chamber with timber mitre gates, long balance beams and a hand winch, and the lock keeper’s small two-storey brick house with a pantiled roof right beside the chamber; a towpath on the far side. *From above:* a narrow straight chamber beside the river, the gates as dark bars across it, a small house at one end.
- **QUAY-RIVER · Berths, moorings and the boom.** The working river along the quay: a floating boom of chained timber baulks across the channel with a brick winch house on the bank; the ice-breaker’s berth (a stout black-hulled steamer with a tall funnel); the floating crane, a square pontoon with a lattice jib; the harbour tug; an engine slip with a slip hut and a slate duty board on its wall; the fishing berth with small wooden boats; lighters and barges moored in tiers; a wreck buoy in midstream. *From above:* the river with berths along one bank, boats and barges as small dark shapes, the boom a thin line across the water.

### Rosenfeld

*Houses taken for the occupation overlook a square of temporary rooms.*

- **ROS-SQUARE · Square of temporary rooms.** A former market square, unpaved and muddy in places, lined on three sides by rows of single-storey timber huts (the temporary rooms) with tarred-felt roofs, small windows, stovepipes and plain doors; wireless aerial wires strung between poles along the roofs; washing lines. In the middle a cast-iron hand pump, beside it a low brick coal bunker with a timber lid, and a bench. The fourth side rises to the requisitioned houses; a three-storey plain tenement (the lodgings) stands on one corner. *From above:* an open square of trodden earth framed by rows of small low roofs, the pump and bunker as small marks in the middle, villas with gardens up the slope to the north.
- **ROS-HOUSES · Requisitioned houses and rear lane.** A row of large detached villas of about 1905 on the slope above the square: rendered walls, steep tiled roofs with gables, verandas, gravel drives between stone gateposts, porches with steps. Behind them a rear lane of high rendered walls with plain timber kitchen gates, drying yards with washing lines, and area steps behind iron railings down to the cellars, with coal chutes. One villa serves as the delegation nursery, one as the convalescent house. *From above:* large separate villas in gardens on a slope, gravel drives pale, a narrow lane behind them, the square below.
- **ROS-VILLA · The Rosenfeld house.** The largest villa, at the head of the square: three storeys, a terrace with a stone balustrade, tall shuttered windows, a curving gravel drive up to the front door, and a striped barrier pole where the drive meets the square. *From above:* the biggest house at the top of the square, a curved pale drive and a terrace on its garden side.
- **ROS-GUEST · Command guest house.** A former small hotel on the road beside the square: three storeys, stucco, a glazed front door under a lamp, a small paved forecourt and a striped barrier that can be swung back beside the door or out to the street. *From above:* a squarish block on the road with a small forecourt in front.
- **ROS-LODGINGS · Lodgings.** Plain three-storey tenements on the corner of the square and the streets off it: rendered fronts, a street door with a lamp bracket, curtained windows; narrow pavements. *From above:* ordinary terraced blocks on the corner of the square.
- **ROS-ROAD · Rosenfeld road, school and boundary post.** The main road below the square: tram rails, a tram stop with a shelter, the single-storey brick Rosenfeld school with tall windows, a yard and an iron gate. Further down, the boundary post: a striped barrier pole, a sentry hut, a single lamp. Just past it on the western side, the refugee office in a former tax office with a plain doorway. A small park with a pond lies off the road. *From above:* a road with tram lines curving downhill, the school yard a pale rectangle, the barrier post a thin line across the road.

### Glassworks

*The eastern command occupies the factory offices. The furnaces still belong to the company.*

- **GLS-GATE · Works gate, lodge and clock house.** The main gate on the works road: two square brick piers with stone caps, a steel sliding gate, a striped barrier pole, the gatekeeper’s lodge (a small brick building with a sliding window). Beside it the clock house, a long low shed with the time clocks under a canopy, and a notice board on the wall. Railings along the road, a tram stop opposite. *From above:* a gap in the works wall on the road, a small lodge and a long low shed beside it.
- **GLS-OFFICES · Factory offices (eastern command).** A three-storey brick office block of about 1900 with stone bands and a central door up steps; the counting-house wing with a coal chute; the accounts block; the single-storey laboratory block with tall windows and a bicycle rack; the switch room annex, a small flat-roofed brick annex with a steel door against the furnace hall wall. *From above:* a rectangular office block by the works gate with lower wings, a small yard in front.
- **GLS-FURNACE · Furnace hall.** A tall brick hall with a long roof lantern venting heat haze, a huge round brick chimney and a smaller annealing stack; at one end the arched furnace gate where the shifts assemble, the furnace glow inside; beside it the furnace house with the standby generator’s short iron exhaust stack. The furnace crown is a low brick vault visible above the roof line from high up. *From above:* the biggest roof in the works with a ridge lantern, the round chimney casting a long shadow north, the furnace gate at one end.
- **GLS-YARDS · Yards, sidings and loading bay.** Cobbled yards crossed by rail sidings: the loading bay, a raised platform under a canopy; the packing shed; the sand hopper on steel legs over the siding; the press shop with tall sliding doors; the works stores, a two-storey building with rooms over; the works garage. Stacks of crates and cullet bins; the main line beyond the works fence. *From above:* sidings curving into the works, long shed roofs, the hopper as a small square over the track, the main line along one edge.
- **GLS-SURGERY · Works surgery.** A small single-storey rendered building with a brass plate beside its door, a bicycle rack, a garage bay for the works ambulance, and a path to the security office. *From above:* a small low building with a path leading off to another block.
- **GLS-PRINT · Works print shop.** A two-storey brick building: ground-floor print room windows, a side door with paper bales, and basement steps behind an iron grille. *From above:* a small block with a side yard.
- **GLS-CANTEEN · Works canteen.** A long single-storey hall with tall windows and a double door onto the yard. *From above:* a long low roof near the gate.

### Observatory Hill

*The four delegations have separate entrances to the former astronomy institute.*

- **HILL-INST · Former astronomy institute.** A large 1890s building of dark brick with pale stone dressings on the wooded hilltop, a central copper observatory dome (dark in the photograph) over the conference hall and two smaller domes at the corners. Four wings round an inner courtyard, each wing with its own entrance porch and gravel car rank: the four delegations use separate entrances (no flags or markings). Tall arched conference-room windows on the first floor, small interpreters’ booth windows high in the hall wall; the library wing door on the service road; the registrar’s wing; the receipt office; and the map room annex, a single-storey brick annex with a skylight. *From above:* a big square building with an inner courtyard and a round dark dome at its centre, an entrance with a car rank on each of its four sides, bare woods all round.
- **HILL-FORE · Main forecourt and gate.** A gravel forecourt with a ring of parked cars, the commission entrance steps, the press entrance, iron gates and a stone gatehouse at the top of the hill road. *From above:* a pale gravel oval in front of the institute, cars parked round it.
- **HILL-COURT · Inner courtyard.** A gravel courtyard with crossing paths and a dry fountain, linking the four wings and their doors; corridor windows on all sides. *From above:* a square courtyard inside the institute with a cross of paths.
- **HILL-FLATS · Institute flats.** A row of three-storey staff houses on the slope just below the institute, rendered, with front paths and small porches. *From above:* a short row of houses on the slope with paths up to the institute.
- **HILL-ROAD · Hill road, landing and boundary post.** The hill road winds up through bare beech woods between stone retaining walls. At its foot: a small river landing with a timber jetty; the boundary post (a striped barrier pole with a sentry hut on each side); and the relief society warehouse, a brick warehouse with double doors onto the camp road. *From above:* a winding road through woods, the river and a jetty at the bottom, a barrier across the road.

### South Station

*The sector boundary cuts across the goods yard. The carriages pass between two railway accounts.*

- **TER-PLATF · South Station platforms.** A large 1870s station: an arched iron-and-glass train shed over six platforms, the glass blackened with soot, iron columns; at the platform heads iron railing barriers with gates; platform four in the middle; vehicle ramps at the outer ends of the platforms beyond the shed; the station office, a brick building with a bay window; a side gate onto the street; a buffet with large windows and a newspaper kiosk on the concourse. *From above:* a long arched train-shed roof with the platforms running out beyond it to the south, ramps at their ends, a street with a side gate.
- **TER-SOUTH · South line platform.** An outer platform for the south line beside the train shed, with a low canopy, a vehicle ramp and an ambulance bay at its end. *From above:* a single long platform beside the main shed with a ramp at one end.
- **TER-YARD · Goods yard and boundary road.** A wide fan of sidings south of the station, cut across by the boundary road: a cobbled road over the tracks with a striped barrier pole, a sentry hut on each side and a high wire fence along the boundary. The eastern yard lies behind the wire with an inner gate; the shared pool road; the western long bay; the yard master’s cabin, a small timber hut with a stovepipe; the goods dock, a raised brick platform with a canopy. *From above:* a broad fan of parallel tracks with rows of wagons, a road crossing it with a fence line, small huts among the sidings.
- **TER-SHEDS · Carriage sheds.** Long brick carriage sheds with tall arched doors; an open-air inspection pit with a gate at its head beside them; the stores cage of wire mesh; the cleaning road with the cleaners’ van; the eastern shop road; the scrap road with old wooden coaches; the officers’ club siding behind a wall with a gate. *From above:* long shed roofs with tracks running in, a pit as a dark slot, sidings of coaches beside them.

## Aldtor

### ★ The assessor’s chair · `hearing`

**Claim:** An east command officer will sit on the next detention panel.
**Place:** ALD-COURT (street) · ALD-SIDE (aerial)
**Vantage:** Upper window, on the first floor across the inner courtyard
**Light:** 08:55, grey early morning. Captions: supports 08:55, disputes 08:44.

**Street 1 — supports, full prompt** → `hearing-supports-street`

```
Black-and-white surveillance photograph, taken covertly in an occupied
Central European city, November 1951. Clean, sharp, neutral greyscale
with a full range of tones: no grain, no vintage effects, no vignette,
no blown highlights, no border or text. Hurried and handheld: horizon
slightly tilted, framing a little off, something out of focus blocking
one edge. The subject may be small in a wide frame but must be sharp
enough to read full screen. Nobody looks at the camera; faces turned
away, small or under hat brims. 1940s vehicles, period clothes (long
overcoats, felt hats, caps, headscarves), plain uniforms of an
unspecified occupying army. 3:2 landscape.

Place: Law school inner courtyard. An enclosed flagstone courtyard about
25 m across inside the law school, reached by a carriage arch from the
rear lane. Sandstone walls four storeys high with tall mullioned
windows; on the raised ground floor the panel room and the courtrooms
have big plain-glass lower panes through which dark panelled walls, long
tables and wooden chairs can be seen. Barred basement windows at
pavement level. In one corner the records room door and a squat brick
yard stove with an iron chimney.

Camera: From an upper-floor window on the first floor across the inner
courtyard, looking down at an angle: the window frame and a fold of net
curtain, out of focus, cut one edge.

Light: November, about 08:55, grey early morning just after first light:
dim, cold and flat, some lamps and windows still lit. Damp and overcast,
wet cobbles and puddles, coal smoke drifting from chimneys.

Scene: Across the wet flagstones of the inner courtyard, the sandstone
wall of the court with its tall mullioned windows. Through the big plain
lower panes of one window on the raised ground floor we look into the
panel room: dark wood panelling, a long table, wooden chairs, a door at
the back.

In this frame: a grey-haired usher in a dark suit holding the panel room
door open, and an officer in a belted greatcoat and peaked cap walking
in past him with a flat leather map case under his arm; the table still
bare.

Avoid: colour, grain, borders; legible text, signs or number plates;
flags, insignia or national markings; modern objects; anyone looking at
the camera; a posed or cinematic look.
```

**Street 2 — disputes, edit Street 1** → `hearing-disputes-street`

```
Same photograph, same viewpoint, framing, light and weather. Change only
this. Instead of: a grey-haired usher in a dark suit holding the panel
room door open, and an officer in a belted greatcoat and peaked cap
walking in past him with a flat leather map case under his arm; the
table still bare. Show: a man in a dark suit alone in the room, bending
over the long table to lay a blotter and papers at the third place.
Everything else stays exactly as it is.
```

**Aerial 1 — supports, full prompt** → `hearing-supports-aerial`

```
Vertical black-and-white aerial reconnaissance photograph, looking
straight down from about 9,000 ft over a Central European city, November
1951. North is at the top. Flown 10:30–13:30: low winter sun from the
south, every shadow falling north (towards the top of the frame), long
and soft. Irregular historic street plan: streets at odd angles and
curving, blocks of uneven size, not a grid, not aligned with the frame.
Perimeter blocks round courtyards, slate and tile roofs, some bombed
shells, bare trees. Detail softened by altitude and haze: people are
tiny dots, cars small rectangles, no roof tiles or window panes. About
350 m across. Clean neutral greyscale: no grain, vignette, marks,
borders or text. 1:1 square.

Area: Law school side yard and side street: a small cobbled yard on the
east side of the law school opening onto a narrow side street, the
bicycle rack a thin dark line along its wall. The law school’s east side
yard and side steps, with the side street, the slate roofs of the main
range and the inner light well around it.

Target: a long dark military staff car drawn up at the foot of the side
steps, the tiny figure of its driver standing beside it.

Keep the target clearly readable and inside the central 70% of the
frame, wherever it naturally falls.

Avoid: oblique view, grid streets, colour, text or markings, modern
roads or cars, cloud over the target.
```

**Aerial 2 — disputes, edit Aerial 1** → `hearing-disputes-aerial`

```
Same aerial photograph: same area, scale, orientation (north up), sun
and shadows. Change only the target. Instead of: a long dark military
staff car drawn up at the foot of the side steps, the tiny figure of its
driver standing beside it. Show: only a small dark saloon parked against
the yard wall and a row of bicycles in the rack; no other vehicle.
Everything else stays exactly as it is.
```

### ★ Custody volumes · `volumes`

**Claim:** The eastern registry will take custody of the occupation court’s remand books.
**Place:** ALD-REAR (street) · ALD-REAR (aerial)
**Vantage:** Parked car, at the far end of the rear lane, through the windscreen
**Light:** 14:12, failing afternoon light. Captions: supports 14:12, disputes 11:06; both images use 14:12 so the pair matches.

**Street 1 — supports, full prompt** → `volumes-supports-street`

```
Black-and-white surveillance photograph, taken covertly in an occupied
Central European city, November 1951. Clean, sharp, neutral greyscale
with a full range of tones: no grain, no vintage effects, no vignette,
no blown highlights, no border or text. Hurried and handheld: horizon
slightly tilted, framing a little off, something out of focus blocking
one edge. The subject may be small in a wide frame but must be sharp
enough to read full screen. Nobody looks at the camera; faces turned
away, small or under hat brims. 1940s vehicles, period clothes (long
overcoats, felt hats, caps, headscarves), plain uniforms of an
unspecified occupying army. 3:2 landscape.

Place: Rear lane: registry, archive, store and library. The plainer rear
wing of the law school in dark brick with sandstone dressings, along a
narrow cobbled service lane: the archive door (double timber doors at a
waist-high loading step), the registry steps (four stone steps to a side
door with an iron lamp bracket), the court store door (heavy,
iron-strapped), and at the lane’s end the library wing with tall arched
windows, a double door and a bicycle rack. Across the lane a low wall
and the single-storey bindery workshop. The lane runs out to the station
road at one end and a tram stop on the main road at the other.

Camera: From inside a parked car at the far end of the rear lane,
through the windscreen: the car’s dark door pillar or windscreen frame
cuts across one edge, out of focus, a few raindrops on the glass.

Light: November, about 14:12, failing afternoon light: dim, grey and low
in contrast, the first windows lit. Fine drizzle, wet stone and
pavements glistening.

Scene: The narrow cobbled service lane behind the court: the brick rear
wing with its double timber archive door at a loading step, the registry
steps a little further on, the low bindery wall opposite.

In this frame: a closed box van backed hard against the open archive
door with its rear doors open, and two clerks in dark coats carrying
armfuls of large bound ledgers, unwrapped, from the door into the van.

Avoid: colour, grain, borders; legible text, signs or number plates;
flags, insignia or national markings; modern objects; anyone looking at
the camera; a posed or cinematic look.
```

**Street 2 — disputes, edit Street 1** → `volumes-disputes-street`

```
Same photograph, same viewpoint, framing, light and weather. Change only
this. Instead of: a closed box van backed hard against the open archive
door with its rear doors open, and two clerks in dark coats carrying
armfuls of large bound ledgers, unwrapped, from the door into the van.
Show: the archive door shut and the lane empty of vehicles; on the
registry steps a boy in a cap and short jacket with a stack of six big
bound volumes tied with string under his arms. Everything else stays
exactly as it is.
```

**Aerial 1 — supports, full prompt** → `volumes-supports-aerial`

```
Vertical black-and-white aerial reconnaissance photograph, looking
straight down from about 9,000 ft over a Central European city, November
1951. North is at the top. Flown 10:30–13:30: low winter sun from the
south, every shadow falling north (towards the top of the frame), long
and soft. Irregular historic street plan: streets at odd angles and
curving, blocks of uneven size, not a grid, not aligned with the frame.
Perimeter blocks round courtyards, slate and tile roofs, some bombed
shells, bare trees. Detail softened by altitude and haze: people are
tiny dots, cars small rectangles, no roof tiles or window panes. About
350 m across. Clean neutral greyscale: no grain, vignette, marks,
borders or text. 1:1 square.

Area: Rear lane: registry, archive, store and library: a narrow lane
along the back (north side) of the range, the archive loading step a
small pale block, the bindery a low roof across the lane, the library
wing at the west end. The rear lane of the law school with the archive
loading step, the bindery roof across the lane and the registry wing at
its end.

Target: a closed van backed against the archive door, its rear doors
open towards the building.

Keep the target clearly readable and inside the central 70% of the
frame, wherever it naturally falls.

Avoid: oblique view, grid streets, colour, text or markings, modern
roads or cars, cloud over the target.
```

**Aerial 2 — disputes, edit Aerial 1** → `volumes-disputes-aerial`

```
Same aerial photograph: same area, scale, orientation (north up), sun
and shadows. Change only the target. Instead of: a closed van backed
against the archive door, its rear doors open towards the building.
Show: the lane clear, nothing parked anywhere near the archive door, one
tiny figure on the path from the bindery to the registry wing.
Everything else stays exactly as it is.
```

### ★ A clerk on leave · `petition`

**Claim:** The eastern authorities will remove the petition clerk from the court.
**Place:** ALD-FRONT (street) · ALD-FRONT (aerial)
**Vantage:** Behind street furniture, the tram shelter on the corner of the square
**Light:** 09:25, flat overcast midday. Captions: supports 09:25, disputes 09:30.

**Street 1 — supports, full prompt** → `petition-supports-street`

```
Black-and-white surveillance photograph, taken covertly in an occupied
Central European city, November 1951. Clean, sharp, neutral greyscale
with a full range of tones: no grain, no vintage effects, no vignette,
no blown highlights, no border or text. Hurried and handheld: horizon
slightly tilted, framing a little off, something out of focus blocking
one edge. The subject may be small in a wide frame but must be sharp
enough to read full screen. Nobody looks at the camera; faces turned
away, small or under hat brims. 1940s vehicles, period clothes (long
overcoats, felt hats, caps, headscarves), plain uniforms of an
unspecified occupying army. 3:2 landscape.

Place: Law school front and square. The old law school, now the
occupation court: a long three-storey range of grey sandstone from the
1880s in a sober Gothic-revival style, tall mullioned windows with small
leaded panes in the upper lights, a rusticated ground floor with barred
basement windows, a steep slate roof with dormers. In the middle a broad
flight of worn stone steps rises to a deep arched entrance (the hearing
door). Beside the steps is a small ground-floor window with a roller
shutter (the petition counter); at the east end a plain door (the
registrar’s entrance in the east wing). It faces an irregular cobbled
square with bare lime trees, a tram stop and shelter on the corner, and
across the square the court hotel, a narrow four-storey stucco building
with a glazed iron canopy over its door.

Camera: At street level, from behind the tram shelter on the corner of
the square: its side, out of focus, fills one edge of the frame.

Light: November, about 09:25, flat overcast daylight, soft and even, no
hard shadows. Thin fog hanging in the distance, coal smoke in the air.

Scene: The front of the law school across the cobbled square: the broad
main steps, the small petition counter window beside them, and further
along the plain door of the east wing.

In this frame: the petition counter’s roller shutter pulled down, and a
queue of about eleven people (women in headscarves, old men in caps,
papers in hand) standing along the wall at the east wing door.

Avoid: colour, grain, borders; legible text, signs or number plates;
flags, insignia or national markings; modern objects; anyone looking at
the camera; a posed or cinematic look.
```

**Street 2 — disputes, edit Street 1** → `petition-disputes-street`

```
Same photograph, same viewpoint, framing, light and weather. Change only
this. Instead of: the petition counter’s roller shutter pulled down, and
a queue of about eleven people (women in headscarves, old men in caps,
papers in hand) standing along the wall at the east wing door. Show: the
petition counter’s shutter up and a clerk visible behind the glass, a
woman in a headscarf passing papers through to him with three or four
people behind her; nobody at the east wing door. Everything else stays
exactly as it is.
```

**Aerial 1 — supports, full prompt** → `petition-supports-aerial`

```
Vertical black-and-white aerial reconnaissance photograph, looking
straight down from about 9,000 ft over a Central European city, November
1951. North is at the top. Flown 10:30–13:30: low winter sun from the
south, every shadow falling north (towards the top of the frame), long
and soft. Irregular historic street plan: streets at odd angles and
curving, blocks of uneven size, not a grid, not aligned with the frame.
Perimeter blocks round courtyards, slate and tile roofs, some bombed
shells, bare trees. Detail softened by altitude and haze: people are
tiny dots, cars small rectangles, no roof tiles or window panes. About
350 m across. Clean neutral greyscale: no grain, vignette, marks,
borders or text. 1:1 square.

Area: Law school front and square: a long slate-roofed range with a
projecting centre on the north side of an irregular, wedge-shaped
square; the main steps are a pale band in the middle of the range; the
court hotel on the far side of the square. The law school front on the
north side of the irregular square: the main steps in the middle of the
range, the east wing door at its eastern end.

Target: a line of about a dozen dots at the east wing door; nobody by
the main steps.

Keep the target clearly readable and inside the central 70% of the
frame, wherever it naturally falls.

Avoid: oblique view, grid streets, colour, text or markings, modern
roads or cars, cloud over the target.
```

**Aerial 2 — disputes, edit Aerial 1** → `petition-disputes-aerial`

```
Same aerial photograph: same area, scale, orientation (north up), sun
and shadows. Change only the target. Instead of: a line of about a dozen
dots at the east wing door; nobody by the main steps. Show: a short line
of four or five dots at the foot of the main steps by the petition
window; the east wing door clear. Everything else stays exactly as it
is.
```

### ★ The second courtroom · `furniture`

**Claim:** The east command will move detention hearings into the former teachers’ college.
**Place:** ALD-COLLEGE (street) · ALD-COLLEGE (aerial)
**Vantage:** Tram or bus window, a tram passing the college forecourt
**Light:** 07:22, grey early morning. Captions: supports 07:22, disputes 18:42; both images use 07:22 so the pair matches.
**Note:** The disputes caption is an evening class; here the students arrive for an early class so the pair shares one light.

**Street 1 — supports, full prompt** → `furniture-supports-street`

```
Black-and-white surveillance photograph, taken covertly in an occupied
Central European city, November 1951. Clean, sharp, neutral greyscale
with a full range of tones: no grain, no vintage effects, no vignette,
no blown highlights, no border or text. Hurried and handheld: horizon
slightly tilted, framing a little off, something out of focus blocking
one edge. The subject may be small in a wide frame but must be sharp
enough to read full screen. Nobody looks at the camera; faces turned
away, small or under hat brims. 1940s vehicles, period clothes (long
overcoats, felt hats, caps, headscarves), plain uniforms of an
unspecified occupying army. 3:2 landscape.

Place: Former teachers’ college. A large symmetrical stone-faced
building of about 1900, three storeys, standing alone in its own block,
with a central assembly hall under a glazed ridge roof and two small
inner light courts. On the side facing a large paved forecourt: a
columned porch with broad steps and a lamp. The forecourt is bounded by
a low wall with railings and a few bare plane trees; a long bicycle rack
stands against the building beside it. Around it, four- and five-storey
tenement blocks round courtyards, some roofless and gutted from the war.
The approved aerial sample shows this building.

Camera: Through the window of a tram passing the college forecourt: the
window frame and a passenger’s blurred shoulder or hat at one edge.

Light: November, about 07:22, grey early morning just after first light:
dim, cold and flat, some lamps and windows still lit. Just after rain:
puddles, dripping eaves, every surface wet.

Scene: The college’s columned porch and broad steps seen across the
paved forecourt and its low railing, bare plane trees, the bicycle rack
along the wall, the porch lamp still lit.

In this frame: a flatbed lorry backed to the porch steps with its
tailboard down, two porters in caps and aprons carrying a long wooden
dock rail up the steps, plain wooden court benches stacked in the porch.

Avoid: colour, grain, borders; legible text, signs or number plates;
flags, insignia or national markings; modern objects; anyone looking at
the camera; a posed or cinematic look.
```

**Street 2 — disputes, edit Street 1** → `furniture-disputes-street`

```
Same photograph, same viewpoint, framing, light and weather. Change only
this. Instead of: a flatbed lorry backed to the porch steps with its
tailboard down, two porters in caps and aprons carrying a long wooden
dock rail up the steps, plain wooden court benches stacked in the porch.
Show: no lorry; the forecourt empty apart from the bicycles in the rack,
and a few students in coats with exercise books under their arms going
up the steps into the porch. Everything else stays exactly as it is.
```

**Aerial 1 — supports, full prompt** → `furniture-supports-aerial`

```
Vertical black-and-white aerial reconnaissance photograph, looking
straight down from about 9,000 ft over a Central European city, November
1951. North is at the top. Flown 10:30–13:30: low winter sun from the
south, every shadow falling north (towards the top of the frame), long
and soft. Irregular historic street plan: streets at odd angles and
curving, blocks of uneven size, not a grid, not aligned with the frame.
Perimeter blocks round courtyards, slate and tile roofs, some bombed
shells, bare trees. Detail softened by altitude and haze: people are
tiny dots, cars small rectangles, no roof tiles or window panes. About
350 m across. Clean neutral greyscale: no grain, vignette, marks,
borders or text. 1:1 square.

Area: Former teachers’ college: a cross-shaped stone building with two
dark light courts and a glazed central roof, a big pale paved forecourt
beside it with trees round its edge and a bicycle rack along the
building, tenement blocks and bombed shells around. The teachers’
college in its own block, the large paved forecourt beside it with bare
trees round its edge and the bicycle rack along the building; tenements
and bombed shells around. The approved aerial sample shows this place
(reference for the look only, but make the street plan irregular and the
detail softer).

Target: a flatbed lorry drawn up at the college porch, half unloaded,
long pale shapes (benches) stacked on the porch steps and one shorter
piece beside them.

Keep the target clearly readable and inside the central 70% of the
frame, wherever it naturally falls.

Avoid: oblique view, grid streets, colour, text or markings, modern
roads or cars, cloud over the target.
```

**Aerial 2 — disputes, edit Aerial 1** → `furniture-disputes-aerial`

```
Same aerial photograph: same area, scale, orientation (north up), sun
and shadows. Change only the target. Instead of: a flatbed lorry drawn
up at the college porch, half unloaded, long pale shapes (benches)
stacked on the porch steps and one shorter piece beside them. Show: the
forecourt empty apart from the full bicycle rack and one parked car near
a corner; no goods vehicle. Everything else stays exactly as it is.
```

### ★ Admission of counsel · `counsel`

**Claim:** The eastern prosecutor will bar western counsel from the exchange hearings.
**Place:** ALD-FRONT (street) · ALD-FRONT (aerial)
**Vantage:** Café or bar table, in a café on the square, opposite the law school
**Light:** 10:03, flat overcast midday. Captions: supports 10:03, disputes 12:58.

**Street 1 — supports, full prompt** → `counsel-supports-street`

```
Black-and-white surveillance photograph, taken covertly in an occupied
Central European city, November 1951. Clean, sharp, neutral greyscale
with a full range of tones: no grain, no vintage effects, no vignette,
no blown highlights, no border or text. Hurried and handheld: horizon
slightly tilted, framing a little off, something out of focus blocking
one edge. The subject may be small in a wide frame but must be sharp
enough to read full screen. Nobody looks at the camera; faces turned
away, small or under hat brims. 1940s vehicles, period clothes (long
overcoats, felt hats, caps, headscarves), plain uniforms of an
unspecified occupying army. 3:2 landscape.

Place: Law school front and square. The old law school, now the
occupation court: a long three-storey range of grey sandstone from the
1880s in a sober Gothic-revival style, tall mullioned windows with small
leaded panes in the upper lights, a rusticated ground floor with barred
basement windows, a steep slate roof with dormers. In the middle a broad
flight of worn stone steps rises to a deep arched entrance (the hearing
door). Beside the steps is a small ground-floor window with a roller
shutter (the petition counter); at the east end a plain door (the
registrar’s entrance in the east wing). It faces an irregular cobbled
square with bare lime trees, a tram stop and shelter on the corner, and
across the square the court hotel, a narrow four-storey stucco building
with a glazed iron canopy over its door.

Camera: From a table in a café on the square, opposite the law school,
through the window glass: faint reflections on the pane, the window
frame and the blurred rim of a cup or a chair back in the near
foreground.

Light: November, about 10:03, flat overcast daylight, soft and even, no
hard shadows. Damp and overcast, wet cobbles and puddles, coal smoke
drifting from chimneys.

Scene: The top of the law school’s main steps and the deep arched
hearing door, seen across the square; two cars parked at the kerb below
the steps, drivers by them.

In this frame: a clerk in a dark tunic standing in the doorway with one
hand raised, holding up a sheet of paper to a man in a dark overcoat and
homburg who has two files under his arm and is stopped on the top step.

Avoid: colour, grain, borders; legible text, signs or number plates;
flags, insignia or national markings; modern objects; anyone looking at
the camera; a posed or cinematic look.
```

**Street 2 — disputes, edit Street 1** → `counsel-disputes-street`

```
Same photograph, same viewpoint, framing, light and weather. Change only
this. Instead of: a clerk in a dark tunic standing in the doorway with
one hand raised, holding up a sheet of paper to a man in a dark overcoat
and homburg who has two files under his arm and is stopped on the top
step. Show: the hearing door open and two men in dark overcoats with
files under their arms walking in past a clerk who stands aside for
them. Everything else stays exactly as it is.
```

**Aerial 1 — supports, full prompt** → `counsel-supports-aerial`

```
Vertical black-and-white aerial reconnaissance photograph, looking
straight down from about 9,000 ft over a Central European city, November
1951. North is at the top. Flown 10:30–13:30: low winter sun from the
south, every shadow falling north (towards the top of the frame), long
and soft. Irregular historic street plan: streets at odd angles and
curving, blocks of uneven size, not a grid, not aligned with the frame.
Perimeter blocks round courtyards, slate and tile roofs, some bombed
shells, bare trees. Detail softened by altitude and haze: people are
tiny dots, cars small rectangles, no roof tiles or window panes. About
350 m across. Clean neutral greyscale: no grain, vignette, marks,
borders or text. 1:1 square.

Area: Law school front and square: a long slate-roofed range with a
projecting centre on the north side of an irregular, wedge-shaped
square; the main steps are a pale band in the middle of the range; the
court hotel on the far side of the square. The law school main steps and
the kerb of the square below them, two cars parked at the kerb.

Target: one tiny figure walking back down the steps towards one of the
parked cars while a few dots stay at the door.

Keep the target clearly readable and inside the central 70% of the
frame, wherever it naturally falls.

Avoid: oblique view, grid streets, colour, text or markings, modern
roads or cars, cloud over the target.
```

**Aerial 2 — disputes, edit Aerial 1** → `counsel-disputes-aerial`

```
Same aerial photograph: same area, scale, orientation (north up), sun
and shadows. Change only the target. Instead of: one tiny figure walking
back down the steps towards one of the parked cars while a few dots stay
at the door. Show: both cars at the kerb with a dot standing beside
each, nobody on the steps. Everything else stays exactly as it is.
```

### ★ Sealed effects · `effects`

**Claim:** Property held for released internees will be sent to the eastern depot.
**Place:** ALD-PRISON (street) · ALD-PRISON (aerial)
**Vantage:** Upper window, of a tenement across the street, over the top of the prison wall
**Light:** 15:34, failing afternoon light. Captions: supports 15:34, disputes 13:40; both images use 15:34 so the pair matches.

**Street 1 — supports, full prompt** → `effects-supports-street`

```
Black-and-white surveillance photograph, taken covertly in an occupied
Central European city, November 1951. Clean, sharp, neutral greyscale
with a full range of tones: no grain, no vintage effects, no vignette,
no blown highlights, no border or text. Hurried and handheld: horizon
slightly tilted, framing a little off, something out of focus blocking
one edge. The subject may be small in a wide frame but must be sharp
enough to read full screen. Nobody looks at the camera; faces turned
away, small or under hat brims. 1940s vehicles, period clothes (long
overcoats, felt hats, caps, headscarves), plain uniforms of an
unspecified occupying army. 3:2 landscape.

Place: Remand wing and prison yard. West of the law school: a grim
four-storey brick cell block with small barred windows behind a high
brick wall on a wide street with tram rails. In the wall an arched main
gate with heavy timber doors and a wicket; along from it the remand gate
(a smaller timber door in an arch) with a hatch beside it; then the
visitors’ door under a short iron canopy. Inside, an inner yard with the
north wing on one side and the property store along another, its wide
timber hatch at waist height and a small service window beside it, and a
yard gate in the east wall.

Camera: From an upper-floor window of a tenement across the street, over
the top of the prison wall, looking down at an angle: the window frame
and a fold of net curtain, out of focus, cut one edge.

Light: November, about 15:34, failing afternoon light: dim, grey and low
in contrast, the first windows lit. Fine drizzle, wet stone and
pavements glistening.

Scene: Over the coping of the high brick wall, the inner yard of the
remand wing: the property store along the far side with its wide timber
hatch and small service window, the yard gate to the right.

In this frame: a canvas-covered army lorry backed to the open hatch, a
porter carrying two suitcases with paper luggage labels to its
tailboard, more cases waiting in a line on the ground.

Avoid: colour, grain, borders; legible text, signs or number plates;
flags, insignia or national markings; modern objects; anyone looking at
the camera; a posed or cinematic look.
```

**Street 2 — disputes, edit Street 1** → `effects-disputes-street`

```
Same photograph, same viewpoint, framing, light and weather. Change only
this. Instead of: a canvas-covered army lorry backed to the open hatch,
a porter carrying two suitcases with paper luggage labels to its
tailboard, more cases waiting in a line on the ground. Show: no vehicle
in the yard and the hatch shut; a line of about seven people in shabby
coats along the store wall, and at the service window a man taking a
brown paper parcel. Everything else stays exactly as it is.
```

**Aerial 1 — supports, full prompt** → `effects-supports-aerial`

```
Vertical black-and-white aerial reconnaissance photograph, looking
straight down from about 9,000 ft over a Central European city, November
1951. North is at the top. Flown 10:30–13:30: low winter sun from the
south, every shadow falling north (towards the top of the frame), long
and soft. Irregular historic street plan: streets at odd angles and
curving, blocks of uneven size, not a grid, not aligned with the frame.
Perimeter blocks round courtyards, slate and tile roofs, some bombed
shells, bare trees. Detail softened by altitude and haze: people are
tiny dots, cars small rectangles, no roof tiles or window panes. About
350 m across. Clean neutral greyscale: no grain, vignette, marks,
borders or text. 1:1 square.

Area: Remand wing and prison yard: a walled rectangle west of the law
school: a long cell block, a bare inner yard, the property store a low
roof along the yard. The walled inner yard of the remand wing, the
property store along one side, the yard gate in the east wall.

Target: a covered lorry at the store hatch, its cab towards the east
gate, a line of small oblong dots from hatch to tailboard.

Keep the target clearly readable and inside the central 70% of the
frame, wherever it naturally falls.

Avoid: oblique view, grid streets, colour, text or markings, modern
roads or cars, cloud over the target.
```

**Aerial 2 — disputes, edit Aerial 1** → `effects-disputes-aerial`

```
Same aerial photograph: same area, scale, orientation (north up), sun
and shadows. Change only the target. Instead of: a covered lorry at the
store hatch, its cab towards the east gate, a line of small oblong dots
from hatch to tailboard. Show: about fifteen dots in a line along the
store wall, the yard empty of vehicles. Everything else stays exactly as
it is.
```

### ★ The editor’s undertaking · `columnist`

**Claim:** The eastern examiner will require the evening editor to name his court correspondent.
**Place:** ALD-PAPER (street) · ALD-PAPER (aerial)
**Vantage:** Café or bar table, in the corner café opposite the newspaper
**Light:** 16:52, night under lamps. Captions: supports 16:52, disputes 13:00; both images use 16:52 so the pair matches.

**Street 1 — supports, full prompt** → `columnist-supports-street`

```
Black-and-white surveillance photograph, taken covertly in an occupied
Central European city, November 1951. Clean, sharp, neutral greyscale
with a full range of tones: no grain, no vintage effects, no vignette,
no blown highlights, no border or text. Hurried and handheld: horizon
slightly tilted, framing a little off, something out of focus blocking
one edge. The subject may be small in a wide frame but must be sharp
enough to read full screen. Nobody looks at the camera; faces turned
away, small or under hat brims. 1940s vehicles, period clothes (long
overcoats, felt hats, caps, headscarves), plain uniforms of an
unspecified occupying army. 3:2 landscape.

Place: Evening newspaper building. A narrow six-storey commercial
building of the 1900s on a busy street: stone ground floor, glazed front
door, and beside it a wide arched loading bay where the delivery vans
draw up; a side street where the vans queue. Opposite, on the corner, a
café with a large plate-glass window.

Camera: From a table in the corner café opposite the newspaper, through
the window glass: faint reflections on the pane, the window frame and
the blurred rim of a cup or a chair back in the near foreground.

Light: November, about 16:52, night: dark, lit by street lamps, lit
windows and vehicle lamps, wet surfaces reflecting them. Thin fog
hanging in the distance, coal smoke in the air.

Scene: The newspaper building’s stone front across the street: the lit
glass of its front door and the arched loading bay beside it, the side
street off to one side.

In this frame: a black saloon at the kerb in front of the door, two men
in overcoats walking a bareheaded man (his hat in his hand) out to it;
the delivery vans waiting in the side street.

Avoid: colour, grain, borders; legible text, signs or number plates;
flags, insignia or national markings; modern objects; anyone looking at
the camera; a posed or cinematic look.
```

**Street 2 — disputes, edit Street 1** → `columnist-disputes-street`

```
Same photograph, same viewpoint, framing, light and weather. Change only
this. Instead of: a black saloon at the kerb in front of the door, two
men in overcoats walking a bareheaded man (his hat in his hand) out to
it; the delivery vans waiting in the side street. Show: no car at the
frontage; small delivery vans lined up at the loading bay, and a man
coming out of the door alone with a bundle of proof sheets under his
arm. Everything else stays exactly as it is.
```

**Aerial 1 — supports, full prompt** → `columnist-supports-aerial`

```
Vertical black-and-white aerial reconnaissance photograph, looking
straight down from about 9,000 ft over a Central European city, November
1951. North is at the top. Flown 10:30–13:30: low winter sun from the
south, every shadow falling north (towards the top of the frame), long
and soft. Irregular historic street plan: streets at odd angles and
curving, blocks of uneven size, not a grid, not aligned with the frame.
Perimeter blocks round courtyards, slate and tile roofs, some bombed
shells, bare trees. Detail softened by altitude and haze: people are
tiny dots, cars small rectangles, no roof tiles or window panes. About
350 m across. Clean neutral greyscale: no grain, vignette, marks,
borders or text. 1:1 square.

Area: Evening newspaper building: a narrow, deep building with a rear
yard, the loading bay opening onto the street, a side street running off
beside it. The narrow newspaper building and its loading bay on a busy
street, the side street beside it.

Target: a black saloon standing in the loading bay, the small delivery
vans queued in the side street instead.

Keep the target clearly readable and inside the central 70% of the
frame, wherever it naturally falls.

Avoid: oblique view, grid streets, colour, text or markings, modern
roads or cars, cloud over the target.
```

**Aerial 2 — disputes, edit Aerial 1** → `columnist-disputes-aerial`

```
Same aerial photograph: same area, scale, orientation (north up), sun
and shadows. Change only the target. Instead of: a black saloon standing
in the loading bay, the small delivery vans queued in the side street
instead. Show: three small delivery vans in a row at the loading bay, no
car at the frontage. Everything else stays exactly as it is.
```

### ★ The judge from the east bench · `asylumjudge`

**Claim:** An eastern examining judge will seek protection from the western authorities.
**Place:** ALD-JUDGES (street) · ALD-JUDGES (aerial)
**Vantage:** Parked car, further down the judges’ street, through the windscreen
**Light:** 07:12, before dawn. Captions: supports 07:12, disputes 08:41; both images use 07:12 so the pair matches.

**Street 1 — supports, full prompt** → `asylumjudge-supports-street`

```
Black-and-white surveillance photograph, taken covertly in an occupied
Central European city, November 1951. Clean, sharp, neutral greyscale
with a full range of tones: no grain, no vintage effects, no vignette,
no blown highlights, no border or text. Hurried and handheld: horizon
slightly tilted, framing a little off, something out of focus blocking
one edge. The subject may be small in a wide frame but must be sharp
enough to read full screen. Nobody looks at the camera; faces turned
away, small or under hat brims. 1940s vehicles, period clothes (long
overcoats, felt hats, caps, headscarves), plain uniforms of an
unspecified occupying army. 3:2 landscape.

Place: Judges’ street. A quiet street of tall stucco townhouses of the
1870s with small front gardens behind low walls and iron gates, steps up
to the front doors, bare trees and gas lamps; at the end of the street
the judges’ chambers, a two-storey stone building with a gate.

Camera: From inside a parked car further down the judges’ street,
through the windscreen: the car’s dark door pillar or windscreen frame
cuts across one edge, out of focus, a few raindrops on the glass.

Light: November, about 07:12, still dark before dawn: wet streets lit by
sparse street lamps and a few lit windows, deep shadows. Just after
rain: puddles, dripping eaves, every surface wet.

Scene: The judge’s tall stucco house behind its low garden wall and iron
gate, the front door lit at the top of a few steps, a street lamp near
the gate.

In this frame: a taxi stopped at the gate with its boot open and a lit,
blank roof sign, and a woman in a headscarf and long coat lifting a
packed suitcase into the boot.

Avoid: colour, grain, borders; legible text, signs or number plates;
flags, insignia or national markings; modern objects; anyone looking at
the camera; a posed or cinematic look.
```

**Street 2 — disputes, edit Street 1** → `asylumjudge-disputes-street`

```
Same photograph, same viewpoint, framing, light and weather. Change only
this. Instead of: a taxi stopped at the gate with its boot open and a
lit, blank roof sign, and a woman in a headscarf and long coat lifting a
packed suitcase into the boot. Show: nothing at the gate; a man in a
dark overcoat and homburg coming out through it, and a younger man with
a briefcase waiting for him on the pavement. Everything else stays
exactly as it is.
```

**Aerial 1 — supports, full prompt** → `asylumjudge-supports-aerial`

```
Vertical black-and-white aerial reconnaissance photograph, looking
straight down from about 9,000 ft over a Central European city, November
1951. North is at the top. Flown 10:30–13:30: low winter sun from the
south, every shadow falling north (towards the top of the frame), long
and soft. Irregular historic street plan: streets at odd angles and
curving, blocks of uneven size, not a grid, not aligned with the frame.
Perimeter blocks round courtyards, slate and tile roofs, some bombed
shells, bare trees. Detail softened by altitude and haze: people are
tiny dots, cars small rectangles, no roof tiles or window panes. About
350 m across. Clean neutral greyscale: no grain, vignette, marks,
borders or text. 1:1 square.

Area: Judges’ street: a straight street of narrow houses with small
front gardens, the chambers a squarer roof at one end. The street of
tall townhouses with front gardens, the judge’s house on one side and
the chambers at the end of the street.

Target: a taxi stopped at the judge’s gate.

Keep the target clearly readable and inside the central 70% of the
frame, wherever it naturally falls.

Avoid: oblique view, grid streets, colour, text or markings, modern
roads or cars, cloud over the target.
```

**Aerial 2 — disputes, edit Aerial 1** → `asylumjudge-disputes-aerial`

```
Same aerial photograph: same area, scale, orientation (north up), sun
and shadows. Change only the target. Instead of: a taxi stopped at the
judge’s gate. Show: nothing parked at the house; two dots on the
pavement walking towards the chambers. Everything else stays exactly as
it is.
```

### ★ The annex to the judgment · `blacklists`

**Claim:** The eastern security directorate will obtain the sealed list of witnesses in the mill trial.
**Place:** ALD-REAR (street) · ALD-REAR (aerial)
**Vantage:** Doorway or arch, the bindery doorway across the rear lane
**Light:** 11:31, flat overcast midday. Captions: supports 11:31, disputes 11:26.

**Street 1 — supports, full prompt** → `blacklists-supports-street`

```
Black-and-white surveillance photograph, taken covertly in an occupied
Central European city, November 1951. Clean, sharp, neutral greyscale
with a full range of tones: no grain, no vintage effects, no vignette,
no blown highlights, no border or text. Hurried and handheld: horizon
slightly tilted, framing a little off, something out of focus blocking
one edge. The subject may be small in a wide frame but must be sharp
enough to read full screen. Nobody looks at the camera; faces turned
away, small or under hat brims. 1940s vehicles, period clothes (long
overcoats, felt hats, caps, headscarves), plain uniforms of an
unspecified occupying army. 3:2 landscape.

Place: Rear lane: registry, archive, store and library. The plainer rear
wing of the law school in dark brick with sandstone dressings, along a
narrow cobbled service lane: the archive door (double timber doors at a
waist-high loading step), the registry steps (four stone steps to a side
door with an iron lamp bracket), the court store door (heavy,
iron-strapped), and at the lane’s end the library wing with tall arched
windows, a double door and a bicycle rack. Across the lane a low wall
and the single-storey bindery workshop. The lane runs out to the station
road at one end and a tram stop on the main road at the other.

Camera: From the shadow of the bindery doorway across the rear lane: the
dark stone or timber jamb fills one edge, out of focus.

Light: November, about 11:31, flat overcast daylight, soft and even, no
hard shadows. Damp and overcast, wet cobbles and puddles, coal smoke
drifting from chimneys.

Scene: The archive door at its loading step in the cobbled rear lane,
the lane leading out towards the tram stop on the main road.

In this frame: two men in plain belted raincoats and hats coming out of
the archive door, one carrying a box tied with string and sealed with
blobs of wax, towards a dark saloon waiting at the step with its exhaust
smoking in the cold.

Avoid: colour, grain, borders; legible text, signs or number plates;
flags, insignia or national markings; modern objects; anyone looking at
the camera; a posed or cinematic look.
```

**Street 2 — disputes, edit Street 1** → `blacklists-disputes-street`

```
Same photograph, same viewpoint, framing, light and weather. Change only
this. Instead of: two men in plain belted raincoats and hats coming out
of the archive door, one carrying a box tied with string and sealed with
blobs of wax, towards a dark saloon waiting at the step with its exhaust
smoking in the cold. Show: no car in the lane; one man in a plain
raincoat walking away from the archive door with empty hands, towards
the end of the lane. Everything else stays exactly as it is.
```

**Aerial 1 — supports, full prompt** → `blacklists-supports-aerial`

```
Vertical black-and-white aerial reconnaissance photograph, looking
straight down from about 9,000 ft over a Central European city, November
1951. North is at the top. Flown 10:30–13:30: low winter sun from the
south, every shadow falling north (towards the top of the frame), long
and soft. Irregular historic street plan: streets at odd angles and
curving, blocks of uneven size, not a grid, not aligned with the frame.
Perimeter blocks round courtyards, slate and tile roofs, some bombed
shells, bare trees. Detail softened by altitude and haze: people are
tiny dots, cars small rectangles, no roof tiles or window panes. About
350 m across. Clean neutral greyscale: no grain, vignette, marks,
borders or text. 1:1 square.

Area: Rear lane: registry, archive, store and library: a narrow lane
along the back (north side) of the range, the archive loading step a
small pale block, the bindery a low roof across the lane, the library
wing at the west end. The rear lane with the archive entrance, and the
tram stop where the lane meets the main road.

Target: a dark saloon at the archive entrance with a faint pale plume of
exhaust, two dots crossing to it.

Keep the target clearly readable and inside the central 70% of the
frame, wherever it naturally falls.

Avoid: oblique view, grid streets, colour, text or markings, modern
roads or cars, cloud over the target.
```

**Aerial 2 — disputes, edit Aerial 1** → `blacklists-disputes-aerial`

```
Same aerial photograph: same area, scale, orientation (north up), sun
and shadows. Change only the target. Instead of: a dark saloon at the
archive entrance with a faint pale plume of exhaust, two dots crossing
to it. Show: one dot walking away from the archive towards the tram
stop; no vehicle in the lane. Everything else stays exactly as it is.
```

### ★ Letters from custody · `letters`

**Claim:** The eastern prison command will divert the next mail from the remand wing to its censorship office.
**Place:** ALD-PRISON (street) · ALD-PRISON (aerial)
**Vantage:** Behind street furniture, an advertising column across the road from the remand gate
**Light:** 16:02, dusk, lamps coming on.

**Street 1 — supports, full prompt** → `letters-supports-street`

```
Black-and-white surveillance photograph, taken covertly in an occupied
Central European city, November 1951. Clean, sharp, neutral greyscale
with a full range of tones: no grain, no vintage effects, no vignette,
no blown highlights, no border or text. Hurried and handheld: horizon
slightly tilted, framing a little off, something out of focus blocking
one edge. The subject may be small in a wide frame but must be sharp
enough to read full screen. Nobody looks at the camera; faces turned
away, small or under hat brims. 1940s vehicles, period clothes (long
overcoats, felt hats, caps, headscarves), plain uniforms of an
unspecified occupying army. 3:2 landscape.

Place: Remand wing and prison yard. West of the law school: a grim
four-storey brick cell block with small barred windows behind a high
brick wall on a wide street with tram rails. In the wall an arched main
gate with heavy timber doors and a wicket; along from it the remand gate
(a smaller timber door in an arch) with a hatch beside it; then the
visitors’ door under a short iron canopy. Inside, an inner yard with the
north wing on one side and the property store along another, its wide
timber hatch at waist height and a small service window beside it, and a
yard gate in the east wall.

Camera: At street level, from behind an advertising column across the
road from the remand gate: its side, out of focus, fills one edge of the
frame.

Light: November, about 16:02, dusk: the last blue-grey light in the sky,
street lamps and windows coming on. Fine drizzle, wet stone and
pavements glistening.

Scene: The high brick wall of the remand wing with the remand gate, a
smaller timber door in an arch, and a street lamp beside it just coming
on; tram rails in the road.

In this frame: a private black car at the kerb by the gate with its boot
open, a man in an overcoat putting a canvas mail sack into the boot
while a warder holds the gate.

Avoid: colour, grain, borders; legible text, signs or number plates;
flags, insignia or national markings; modern objects; anyone looking at
the camera; a posed or cinematic look.
```

**Street 2 — disputes, edit Street 1** → `letters-disputes-street`

```
Same photograph, same viewpoint, framing, light and weather. Change only
this. Instead of: a private black car at the kerb by the gate with its
boot open, a man in an overcoat putting a canvas mail sack into the boot
while a warder holds the gate. Show: a small post van at the kerb by the
gate, a warder handing a canvas mail sack up to a postman in cap and
cape who is signing a book. Everything else stays exactly as it is.
```

**Aerial 1 — supports, full prompt** → `letters-supports-aerial`

```
Vertical black-and-white aerial reconnaissance photograph, looking
straight down from about 9,000 ft over a Central European city, November
1951. North is at the top. Flown 10:30–13:30: low winter sun from the
south, every shadow falling north (towards the top of the frame), long
and soft. Irregular historic street plan: streets at odd angles and
curving, blocks of uneven size, not a grid, not aligned with the frame.
Perimeter blocks round courtyards, slate and tile roofs, some bombed
shells, bare trees. Detail softened by altitude and haze: people are
tiny dots, cars small rectangles, no roof tiles or window panes. About
350 m across. Clean neutral greyscale: no grain, vignette, marks,
borders or text. 1:1 square.

Area: Remand wing and prison yard: a walled rectangle west of the law
school: a long cell block, a bare inner yard, the property store a low
roof along the yard. The remand gate in the high wall on the street side
of the prison block.

Target: a private car at the remand gate with a dot at its boot; no van.

Keep the target clearly readable and inside the central 70% of the
frame, wherever it naturally falls.

Avoid: oblique view, grid streets, colour, text or markings, modern
roads or cars, cloud over the target.
```

**Aerial 2 — disputes, edit Aerial 1** → `letters-disputes-aerial`

```
Same aerial photograph: same area, scale, orientation (north up), sun
and shadows. Change only the target. Instead of: a private car at the
remand gate with a dot at its boot; no van. Show: a small post van at
the remand gate; no other vehicle. Everything else stays exactly as it
is.
```

### The missing carbons · `carbons`

**Claim:** The security directorate will question the senior copyist about the missing carbon sheets.
**Place:** ALD-SIDE (street) · ALD-SIDE (aerial)
**Vantage:** Rooftop or high landing, the top landing of a tenement stairwell overlooking the side yard
**Light:** 13:08, flat overcast midday. Captions: supports 13:08, disputes 18:01; both images use 13:08 so the pair matches.

**Street 1 — supports, full prompt** → `carbons-supports-street`

```
Black-and-white surveillance photograph, taken covertly in an occupied
Central European city, November 1951. Clean, sharp, neutral greyscale
with a full range of tones: no grain, no vintage effects, no vignette,
no blown highlights, no border or text. Hurried and handheld: horizon
slightly tilted, framing a little off, something out of focus blocking
one edge. The subject may be small in a wide frame but must be sharp
enough to read full screen. Nobody looks at the camera; faces turned
away, small or under hat brims. 1940s vehicles, period clothes (long
overcoats, felt hats, caps, headscarves), plain uniforms of an
unspecified occupying army. 3:2 landscape.

Place: Law school side yard and side street. On the east flank of the
law school, a cobbled yard behind tall iron gates on a narrow side
street: a short flight of six stone side steps with an iron handrail up
to a plain panelled door (the staff and judges’ door), a long iron
bicycle rack against the wall, room for two or three cars. Further along
the side street are a side door with a single step and the arched
entrance of court three. Same grey sandstone and barred basement windows
as the front.

Camera: From the top landing of a tenement stairwell overlooking the
side yard, looking steeply down: a parapet, chimney or railing out of
focus across one edge or corner.

Light: November, about 13:08, flat overcast daylight, soft and even, no
hard shadows. Thin fog hanging in the distance, coal smoke in the air.

Scene: The law school side yard from above: the plain staff door at the
top of the side steps, the typists’ bicycles in the iron rack, the open
gates to the side street.

In this frame: a dark service car at the foot of the steps, and a
middle-aged woman in a hat with her coat over her arm coming down the
steps with a man in a plain raincoat close at her elbow.

Avoid: colour, grain, borders; legible text, signs or number plates;
flags, insignia or national markings; modern objects; anyone looking at
the camera; a posed or cinematic look.
```

**Street 2 — disputes, edit Street 1** → `carbons-disputes-street`

```
Same photograph, same viewpoint, framing, light and weather. Change only
this. Instead of: a dark service car at the foot of the steps, and a
middle-aged woman in a hat with her coat over her arm coming down the
steps with a man in a plain raincoat close at her elbow. Show: no car; a
group of women typists in coats and hats coming out of the staff door
together, an older woman in the middle of them. Everything else stays
exactly as it is.
```

**Aerial 1 — supports, full prompt** → `carbons-supports-aerial`

```
Vertical black-and-white aerial reconnaissance photograph, looking
straight down from about 9,000 ft over a Central European city, November
1951. North is at the top. Flown 10:30–13:30: low winter sun from the
south, every shadow falling north (towards the top of the frame), long
and soft. Irregular historic street plan: streets at odd angles and
curving, blocks of uneven size, not a grid, not aligned with the frame.
Perimeter blocks round courtyards, slate and tile roofs, some bombed
shells, bare trees. Detail softened by altitude and haze: people are
tiny dots, cars small rectangles, no roof tiles or window panes. About
350 m across. Clean neutral greyscale: no grain, vignette, marks,
borders or text. 1:1 square.

Area: Law school side yard and side street: a small cobbled yard on the
east side of the law school opening onto a narrow side street, the
bicycle rack a thin dark line along its wall. The side yard with its
bicycle rack, and the tram stop at the law school corner on the main
road.

Target: a car at the staff door beside the bicycle rack, two dots
crossing to it.

Keep the target clearly readable and inside the central 70% of the
frame, wherever it naturally falls.

Avoid: oblique view, grid streets, colour, text or markings, modern
roads or cars, cloud over the target.
```

**Aerial 2 — disputes, edit Aerial 1** → `carbons-disputes-aerial`

```
Same aerial photograph: same area, scale, orientation (north up), sun
and shadows. Change only the target. Instead of: a car at the staff door
beside the bicycle rack, two dots crossing to it. Show: a group of dots
at the tram stop on the corner; nothing at the staff door. Everything
else stays exactly as it is.
```

### The court bailiffs · `bailiffs`

**Claim:** The east command will replace the court bailiffs with military police for serving summonses.
**Place:** ALD-SIDE (street) · ALD-SIDE (aerial)
**Vantage:** Doorway or arch, a doorway on the side street opposite the yard gates
**Light:** 08:34, grey early morning. Captions: supports 08:34, disputes 08:20.

**Street 1 — supports, full prompt** → `bailiffs-supports-street`

```
Black-and-white surveillance photograph, taken covertly in an occupied
Central European city, November 1951. Clean, sharp, neutral greyscale
with a full range of tones: no grain, no vintage effects, no vignette,
no blown highlights, no border or text. Hurried and handheld: horizon
slightly tilted, framing a little off, something out of focus blocking
one edge. The subject may be small in a wide frame but must be sharp
enough to read full screen. Nobody looks at the camera; faces turned
away, small or under hat brims. 1940s vehicles, period clothes (long
overcoats, felt hats, caps, headscarves), plain uniforms of an
unspecified occupying army. 3:2 landscape.

Place: Law school side yard and side street. On the east flank of the
law school, a cobbled yard behind tall iron gates on a narrow side
street: a short flight of six stone side steps with an iron handrail up
to a plain panelled door (the staff and judges’ door), a long iron
bicycle rack against the wall, room for two or three cars. Further along
the side street are a side door with a single step and the arched
entrance of court three. Same grey sandstone and barred basement windows
as the front.

Camera: From the shadow of a doorway on the side street opposite the
yard gates: the dark stone or timber jamb fills one edge, out of focus.

Light: November, about 08:34, grey early morning just after first light:
dim, cold and flat, some lamps and windows still lit. Just after rain:
puddles, dripping eaves, every surface wet.

Scene: The open iron gates of the law school side yard, seen across the
narrow side street; inside, the cobbles and the long bicycle rack
against the wall.

In this frame: a canvas-topped military field car standing just inside
the gates, two military policemen in helmets and belts climbing in with
a bundle of papers tied with tape; the bicycle rack still full.

Avoid: colour, grain, borders; legible text, signs or number plates;
flags, insignia or national markings; modern objects; anyone looking at
the camera; a posed or cinematic look.
```

**Street 2 — disputes, edit Street 1** → `bailiffs-disputes-street`

```
Same photograph, same viewpoint, framing, light and weather. Change only
this. Instead of: a canvas-topped military field car standing just
inside the gates, two military policemen in helmets and belts climbing
in with a bundle of papers tied with tape; the bicycle rack still full.
Show: no vehicle; an elderly bailiff in a long coat with a leather
satchel across his body wheeling his bicycle out of the gate, trouser
clips on, the rack behind him half empty. Everything else stays exactly
as it is.
```

**Aerial 1 — supports, full prompt** → `bailiffs-supports-aerial`

```
Vertical black-and-white aerial reconnaissance photograph, looking
straight down from about 9,000 ft over a Central European city, November
1951. North is at the top. Flown 10:30–13:30: low winter sun from the
south, every shadow falling north (towards the top of the frame), long
and soft. Irregular historic street plan: streets at odd angles and
curving, blocks of uneven size, not a grid, not aligned with the frame.
Perimeter blocks round courtyards, slate and tile roofs, some bombed
shells, bare trees. Detail softened by altitude and haze: people are
tiny dots, cars small rectangles, no roof tiles or window panes. About
350 m across. Clean neutral greyscale: no grain, vignette, marks,
borders or text. 1:1 square.

Area: Law school side yard and side street: a small cobbled yard on the
east side of the law school opening onto a narrow side street, the
bicycle rack a thin dark line along its wall. The side yard and its
gates onto the side street.

Target: a small open military field car in the yard beside the full
bicycle rack.

Keep the target clearly readable and inside the central 70% of the
frame, wherever it naturally falls.

Avoid: oblique view, grid streets, colour, text or markings, modern
roads or cars, cloud over the target.
```

**Aerial 2 — disputes, edit Aerial 1** → `bailiffs-disputes-aerial`

```
Same aerial photograph: same area, scale, orientation (north up), sun
and shadows. Change only the target. Instead of: a small open military
field car in the yard beside the full bicycle rack. Show: the bicycle
rack nearly empty and no vehicle in the yard. Everything else stays
exactly as it is.
```

### Bail for the foreman · `surety`

**Claim:** The court will release the dock foreman held since August on bail.
**Place:** ALD-PRISON (street) · ALD-PRISON (aerial)
**Vantage:** Tram or bus window, a tram waiting at the stop across the road
**Light:** 10:52, flat overcast midday. Captions: supports 10:52, disputes 10:33.

**Street 1 — supports, full prompt** → `surety-supports-street`

```
Black-and-white surveillance photograph, taken covertly in an occupied
Central European city, November 1951. Clean, sharp, neutral greyscale
with a full range of tones: no grain, no vintage effects, no vignette,
no blown highlights, no border or text. Hurried and handheld: horizon
slightly tilted, framing a little off, something out of focus blocking
one edge. The subject may be small in a wide frame but must be sharp
enough to read full screen. Nobody looks at the camera; faces turned
away, small or under hat brims. 1940s vehicles, period clothes (long
overcoats, felt hats, caps, headscarves), plain uniforms of an
unspecified occupying army. 3:2 landscape.

Place: Remand wing and prison yard. West of the law school: a grim
four-storey brick cell block with small barred windows behind a high
brick wall on a wide street with tram rails. In the wall an arched main
gate with heavy timber doors and a wicket; along from it the remand gate
(a smaller timber door in an arch) with a hatch beside it; then the
visitors’ door under a short iron canopy. Inside, an inner yard with the
north wing on one side and the property store along another, its wide
timber hatch at waist height and a small service window beside it, and a
yard gate in the east wall.

Camera: Through the window of a tram waiting at the stop across the
road: the window frame and a passenger’s blurred shoulder or hat at one
edge.

Light: November, about 10:52, flat overcast daylight, soft and even, no
hard shadows. Damp and overcast, wet cobbles and puddles, coal smoke
drifting from chimneys.

Scene: The remand gate in the high brick wall, the hatch beside it, a
wide street with tram rails in front.

In this frame: the wicket in the gate open and a thin man stepping out
with a parcel of clothes under his arm, two men in caps waiting for him
on the pavement.

Avoid: colour, grain, borders; legible text, signs or number plates;
flags, insignia or national markings; modern objects; anyone looking at
the camera; a posed or cinematic look.
```

**Street 2 — disputes, edit Street 1** → `surety-disputes-street`

```
Same photograph, same viewpoint, framing, light and weather. Change only
this. Instead of: the wicket in the gate open and a thin man stepping
out with a parcel of clothes under his arm, two men in caps waiting for
him on the pavement. Show: the gate shut; a woman in a headscarf alone
at the hatch handing a parcel through. Everything else stays exactly as
it is.
```

**Aerial 1 — supports, full prompt** → `surety-supports-aerial`

```
Vertical black-and-white aerial reconnaissance photograph, looking
straight down from about 9,000 ft over a Central European city, November
1951. North is at the top. Flown 10:30–13:30: low winter sun from the
south, every shadow falling north (towards the top of the frame), long
and soft. Irregular historic street plan: streets at odd angles and
curving, blocks of uneven size, not a grid, not aligned with the frame.
Perimeter blocks round courtyards, slate and tile roofs, some bombed
shells, bare trees. Detail softened by altitude and haze: people are
tiny dots, cars small rectangles, no roof tiles or window panes. About
350 m across. Clean neutral greyscale: no grain, vignette, marks,
borders or text. 1:1 square.

Area: Remand wing and prison yard: a walled rectangle west of the law
school: a long cell block, a bare inner yard, the property store a low
roof along the yard. The remand gate on the street side of the prison
wall and the tram stop along the street.

Target: three dots walking together away from the remand gate towards
the tram stop.

Keep the target clearly readable and inside the central 70% of the
frame, wherever it naturally falls.

Avoid: oblique view, grid streets, colour, text or markings, modern
roads or cars, cloud over the target.
```

**Aerial 2 — disputes, edit Aerial 1** → `surety-disputes-aerial`

```
Same aerial photograph: same area, scale, orientation (north up), sun
and shadows. Change only the target. Instead of: three dots walking
together away from the remand gate towards the tram stop. Show: a single
dot at the hatch beside the gate, nobody else. Everything else stays
exactly as it is.
```

### A prosecutor from the capital · `deputy-prosecutor`

**Claim:** The eastern prosecutor’s office will send a new deputy prosecutor from the capital to Aldtor.
**Place:** ALD-FRONT (street) · ALD-FRONT (aerial)
**Vantage:** Parked car, at the kerb of the square, through the side window
**Light:** 16:24, dusk, lamps coming on. Captions: supports 16:24, disputes 08:52; both images use 16:24 so the pair matches.

**Street 1 — supports, full prompt** → `deputy-prosecutor-supports-street`

```
Black-and-white surveillance photograph, taken covertly in an occupied
Central European city, November 1951. Clean, sharp, neutral greyscale
with a full range of tones: no grain, no vintage effects, no vignette,
no blown highlights, no border or text. Hurried and handheld: horizon
slightly tilted, framing a little off, something out of focus blocking
one edge. The subject may be small in a wide frame but must be sharp
enough to read full screen. Nobody looks at the camera; faces turned
away, small or under hat brims. 1940s vehicles, period clothes (long
overcoats, felt hats, caps, headscarves), plain uniforms of an
unspecified occupying army. 3:2 landscape.

Place: Law school front and square. The old law school, now the
occupation court: a long three-storey range of grey sandstone from the
1880s in a sober Gothic-revival style, tall mullioned windows with small
leaded panes in the upper lights, a rusticated ground floor with barred
basement windows, a steep slate roof with dormers. In the middle a broad
flight of worn stone steps rises to a deep arched entrance (the hearing
door). Beside the steps is a small ground-floor window with a roller
shutter (the petition counter); at the east end a plain door (the
registrar’s entrance in the east wing). It faces an irregular cobbled
square with bare lime trees, a tram stop and shelter on the corner, and
across the square the court hotel, a narrow four-storey stucco building
with a glazed iron canopy over its door.

Camera: From inside a parked car at the kerb of the square, through the
side window: the car’s dark door pillar or windscreen frame cuts across
one edge, out of focus, a few raindrops on the glass.

Light: November, about 16:24, dusk: the last blue-grey light in the sky,
street lamps and windows coming on. Fine drizzle, wet stone and
pavements glistening.

Scene: The entrance of the court hotel across the square: a narrow
four-storey stucco building with a glazed iron canopy over the door,
lamps lit under it.

In this frame: a taxi at the kerb under the canopy, a clerk in a dark
coat leading a stranger in a travelling coat who carries two suitcases
in at the door; a second black car parked behind the taxi.

Avoid: colour, grain, borders; legible text, signs or number plates;
flags, insignia or national markings; modern objects; anyone looking at
the camera; a posed or cinematic look.
```

**Street 2 — disputes, edit Street 1** → `deputy-prosecutor-disputes-street`

```
Same photograph, same viewpoint, framing, light and weather. Change only
this. Instead of: a taxi at the kerb under the canopy, a clerk in a dark
coat leading a stranger in a travelling coat who carries two suitcases
in at the door; a second black car parked behind the taxi. Show: nothing
at the hotel kerb; a doorman alone under the canopy, the square empty.
Everything else stays exactly as it is.
```

**Aerial 1 — supports, full prompt** → `deputy-prosecutor-supports-aerial`

```
Vertical black-and-white aerial reconnaissance photograph, looking
straight down from about 9,000 ft over a Central European city, November
1951. North is at the top. Flown 10:30–13:30: low winter sun from the
south, every shadow falling north (towards the top of the frame), long
and soft. Irregular historic street plan: streets at odd angles and
curving, blocks of uneven size, not a grid, not aligned with the frame.
Perimeter blocks round courtyards, slate and tile roofs, some bombed
shells, bare trees. Detail softened by altitude and haze: people are
tiny dots, cars small rectangles, no roof tiles or window panes. About
350 m across. Clean neutral greyscale: no grain, vignette, marks,
borders or text. 1:1 square.

Area: Law school front and square: a long slate-roofed range with a
projecting centre on the north side of an irregular, wedge-shaped
square; the main steps are a pale band in the middle of the range; the
court hotel on the far side of the square. The square in front of the
law school, the main steps on its north side and the court hotel on the
far side.

Target: a taxi and a second car at the court hotel entrance, dots
carrying luggage in.

Keep the target clearly readable and inside the central 70% of the
frame, wherever it naturally falls.

Avoid: oblique view, grid streets, colour, text or markings, modern
roads or cars, cloud over the target.
```

**Aerial 2 — disputes, edit Aerial 1** → `deputy-prosecutor-disputes-aerial`

```
Same aerial photograph: same area, scale, orientation (north up), sun
and shadows. Change only the target. Instead of: a taxi and a second car
at the court hotel entrance, dots carrying luggage in. Show: a few dots
on the law school steps; nothing at the court hotel. Everything else
stays exactly as it is.
```

### The petition for clemency · `clemency`

**Claim:** The eastern commandant will commute the death sentence passed on the signalman convicted of sabotage.
**Place:** ALD-PRISON (street) · ALD-PRISON (aerial)
**Vantage:** Upper window, on the second floor across the street from the prison
**Light:** 14:20, failing afternoon light. Captions: supports 14:20, disputes 05:12; both images use 14:20 so the pair matches.

**Street 1 — supports, full prompt** → `clemency-supports-street`

```
Black-and-white surveillance photograph, taken covertly in an occupied
Central European city, November 1951. Clean, sharp, neutral greyscale
with a full range of tones: no grain, no vintage effects, no vignette,
no blown highlights, no border or text. Hurried and handheld: horizon
slightly tilted, framing a little off, something out of focus blocking
one edge. The subject may be small in a wide frame but must be sharp
enough to read full screen. Nobody looks at the camera; faces turned
away, small or under hat brims. 1940s vehicles, period clothes (long
overcoats, felt hats, caps, headscarves), plain uniforms of an
unspecified occupying army. 3:2 landscape.

Place: Remand wing and prison yard. West of the law school: a grim
four-storey brick cell block with small barred windows behind a high
brick wall on a wide street with tram rails. In the wall an arched main
gate with heavy timber doors and a wicket; along from it the remand gate
(a smaller timber door in an arch) with a hatch beside it; then the
visitors’ door under a short iron canopy. Inside, an inner yard with the
north wing on one side and the property store along another, its wide
timber hatch at waist height and a small service window beside it, and a
yard gate in the east wall.

Camera: From an upper-floor window on the second floor across the street
from the prison, looking down at an angle: the window frame and a fold
of net curtain, out of focus, cut one edge.

Light: November, about 14:20, failing afternoon light: dim, grey and low
in contrast, the first windows lit. Thin fog hanging in the distance,
coal smoke in the air.

Scene: The prison frontage across the street: the arched main gate in
the high brick wall and, further along, the visitors’ door under its
short iron canopy.

In this frame: a short queue of women at the visitors’ door, an elderly
woman in black holding a paper parcel being let in by a warder; the main
gate shut.

Avoid: colour, grain, borders; legible text, signs or number plates;
flags, insignia or national markings; modern objects; anyone looking at
the camera; a posed or cinematic look.
```

**Street 2 — disputes, edit Street 1** → `clemency-disputes-street`

```
Same photograph, same viewpoint, framing, light and weather. Change only
this. Instead of: a short queue of women at the visitors’ door, an
elderly woman in black holding a paper parcel being let in by a warder;
the main gate shut. Show: the visitors’ door shut with three women
waiting outside it; the wicket in the main gate open, a priest in a
black cassock and hat stepping in, and through the gap a black official
car standing in the yard. Everything else stays exactly as it is.
```

**Aerial 1 — supports, full prompt** → `clemency-supports-aerial`

```
Vertical black-and-white aerial reconnaissance photograph, looking
straight down from about 9,000 ft over a Central European city, November
1951. North is at the top. Flown 10:30–13:30: low winter sun from the
south, every shadow falling north (towards the top of the frame), long
and soft. Irregular historic street plan: streets at odd angles and
curving, blocks of uneven size, not a grid, not aligned with the frame.
Perimeter blocks round courtyards, slate and tile roofs, some bombed
shells, bare trees. Detail softened by altitude and haze: people are
tiny dots, cars small rectangles, no roof tiles or window panes. About
350 m across. Clean neutral greyscale: no grain, vignette, marks,
borders or text. 1:1 square.

Area: Remand wing and prison yard: a walled rectangle west of the law
school: a long cell block, a bare inner yard, the property store a low
roof along the yard. The prison block with its inner yard and north
wing, the visitors’ door on the street side.

Target: a short line of dots at the visitors’ door, one being admitted;
the inner yard empty.

Keep the target clearly readable and inside the central 70% of the
frame, wherever it naturally falls.

Avoid: oblique view, grid streets, colour, text or markings, modern
roads or cars, cloud over the target.
```

**Aerial 2 — disputes, edit Aerial 1** → `clemency-disputes-aerial`

```
Same aerial photograph: same area, scale, orientation (north up), sun
and shadows. Change only the target. Instead of: a short line of dots at
the visitors’ door, one being admitted; the inner yard empty. Show: a
closed van and a car in the inner yard beside the north wing; the
visitors’ door shut with a few dots outside. Everything else stays
exactly as it is.
```

### The court seal · `seal`

**Claim:** The eastern ministry will take the court’s brass seal to the capital for replacement.
**Place:** ALD-REAR (street) · ALD-REAR (aerial)
**Vantage:** Behind street furniture, a lamp post and a parked handcart at the corner of the rear lane
**Light:** 11:12, flat overcast midday. Captions: supports 11:12, disputes 14:05; both images use 11:12 so the pair matches.

**Street 1 — supports, full prompt** → `seal-supports-street`

```
Black-and-white surveillance photograph, taken covertly in an occupied
Central European city, November 1951. Clean, sharp, neutral greyscale
with a full range of tones: no grain, no vintage effects, no vignette,
no blown highlights, no border or text. Hurried and handheld: horizon
slightly tilted, framing a little off, something out of focus blocking
one edge. The subject may be small in a wide frame but must be sharp
enough to read full screen. Nobody looks at the camera; faces turned
away, small or under hat brims. 1940s vehicles, period clothes (long
overcoats, felt hats, caps, headscarves), plain uniforms of an
unspecified occupying army. 3:2 landscape.

Place: Rear lane: registry, archive, store and library. The plainer rear
wing of the law school in dark brick with sandstone dressings, along a
narrow cobbled service lane: the archive door (double timber doors at a
waist-high loading step), the registry steps (four stone steps to a side
door with an iron lamp bracket), the court store door (heavy,
iron-strapped), and at the lane’s end the library wing with tall arched
windows, a double door and a bicycle rack. Across the lane a low wall
and the single-storey bindery workshop. The lane runs out to the station
road at one end and a tram stop on the main road at the other.

Camera: At street level, from behind a lamp post and a parked handcart
at the corner of the rear lane: its side, out of focus, fills one edge
of the frame.

Light: November, about 11:12, flat overcast daylight, soft and even, no
hard shadows. Just after rain: puddles, dripping eaves, every surface
wet.

Scene: The registry steps in the rear lane: four stone steps up to a
side door with an iron lamp bracket and a railing, the lane running off
towards the station road.

In this frame: a black saloon at the foot of the steps facing down the
lane, and a man in a dark overcoat coming down the steps carrying a
small wooden box sealed with a blob of wax.

Avoid: colour, grain, borders; legible text, signs or number plates;
flags, insignia or national markings; modern objects; anyone looking at
the camera; a posed or cinematic look.
```

**Street 2 — disputes, edit Street 1** → `seal-disputes-street`

```
Same photograph, same viewpoint, framing, light and weather. Change only
this. Instead of: a black saloon at the foot of the steps facing down
the lane, and a man in a dark overcoat coming down the steps carrying a
small wooden box sealed with a blob of wax. Show: nothing parked at the
steps, one bicycle against the railing, and an old man with a rolled
cloth tool roll under his arm being shown in at the door. Everything
else stays exactly as it is.
```

**Aerial 1 — supports, full prompt** → `seal-supports-aerial`

```
Vertical black-and-white aerial reconnaissance photograph, looking
straight down from about 9,000 ft over a Central European city, November
1951. North is at the top. Flown 10:30–13:30: low winter sun from the
south, every shadow falling north (towards the top of the frame), long
and soft. Irregular historic street plan: streets at odd angles and
curving, blocks of uneven size, not a grid, not aligned with the frame.
Perimeter blocks round courtyards, slate and tile roofs, some bombed
shells, bare trees. Detail softened by altitude and haze: people are
tiny dots, cars small rectangles, no roof tiles or window panes. About
350 m across. Clean neutral greyscale: no grain, vignette, marks,
borders or text. 1:1 square.

Area: Rear lane: registry, archive, store and library: a narrow lane
along the back (north side) of the range, the archive loading step a
small pale block, the bindery a low roof across the lane, the library
wing at the west end. The registry steps on the rear lane and the lane’s
exit to the station road.

Target: a car at the registry steps facing the station road, a dot
walking to it.

Keep the target clearly readable and inside the central 70% of the
frame, wherever it naturally falls.

Avoid: oblique view, grid streets, colour, text or markings, modern
roads or cars, cloud over the target.
```

**Aerial 2 — disputes, edit Aerial 1** → `seal-disputes-aerial`

```
Same aerial photograph: same area, scale, orientation (north up), sun
and shadows. Change only the target. Instead of: a car at the registry
steps facing the station road, a dot walking to it. Show: nothing at the
registry steps but one bicycle against the railing. Everything else
stays exactly as it is.
```

### The warehouse fire exhibits · `exhibits`

**Claim:** The eastern police will remove the exhibits in the warehouse fire case from the court store before the trial.
**Place:** ALD-REAR (street) · ALD-REAR (aerial)
**Vantage:** Doorway or arch, the carriage arch across the rear lane
**Light:** 09:41, flat overcast midday. Captions: supports 09:41, disputes 10:02.

**Street 1 — supports, full prompt** → `exhibits-supports-street`

```
Black-and-white surveillance photograph, taken covertly in an occupied
Central European city, November 1951. Clean, sharp, neutral greyscale
with a full range of tones: no grain, no vintage effects, no vignette,
no blown highlights, no border or text. Hurried and handheld: horizon
slightly tilted, framing a little off, something out of focus blocking
one edge. The subject may be small in a wide frame but must be sharp
enough to read full screen. Nobody looks at the camera; faces turned
away, small or under hat brims. 1940s vehicles, period clothes (long
overcoats, felt hats, caps, headscarves), plain uniforms of an
unspecified occupying army. 3:2 landscape.

Place: Rear lane: registry, archive, store and library. The plainer rear
wing of the law school in dark brick with sandstone dressings, along a
narrow cobbled service lane: the archive door (double timber doors at a
waist-high loading step), the registry steps (four stone steps to a side
door with an iron lamp bracket), the court store door (heavy,
iron-strapped), and at the lane’s end the library wing with tall arched
windows, a double door and a bicycle rack. Across the lane a low wall
and the single-storey bindery workshop. The lane runs out to the station
road at one end and a tram stop on the main road at the other.

Camera: From the shadow of the carriage arch across the rear lane: the
dark stone or timber jamb fills one edge, out of focus.

Light: November, about 09:41, flat overcast daylight, soft and even, no
hard shadows. Damp and overcast, wet cobbles and puddles, coal smoke
drifting from chimneys.

Scene: The court store door in the brick rear wing, heavy and
iron-strapped, opening onto the cobbled lane.

In this frame: a police van backed to the open store door with its rear
doors open, a constable in cape and helmet carrying a paraffin can with
a paper label tied to its handle towards it.

Avoid: colour, grain, borders; legible text, signs or number plates;
flags, insignia or national markings; modern objects; anyone looking at
the camera; a posed or cinematic look.
```

**Street 2 — disputes, edit Street 1** → `exhibits-disputes-street`

```
Same photograph, same viewpoint, framing, light and weather. Change only
this. Instead of: a police van backed to the open store door with its
rear doors open, a constable in cape and helmet carrying a paraffin can
with a paper label tied to its handle towards it. Show: no van; a clerk
holding the store door open for two men in civilian overcoats with
notebooks in their hands; a private car parked by the wall. Everything
else stays exactly as it is.
```

**Aerial 1 — supports, full prompt** → `exhibits-supports-aerial`

```
Vertical black-and-white aerial reconnaissance photograph, looking
straight down from about 9,000 ft over a Central European city, November
1951. North is at the top. Flown 10:30–13:30: low winter sun from the
south, every shadow falling north (towards the top of the frame), long
and soft. Irregular historic street plan: streets at odd angles and
curving, blocks of uneven size, not a grid, not aligned with the frame.
Perimeter blocks round courtyards, slate and tile roofs, some bombed
shells, bare trees. Detail softened by altitude and haze: people are
tiny dots, cars small rectangles, no roof tiles or window panes. About
350 m across. Clean neutral greyscale: no grain, vignette, marks,
borders or text. 1:1 square.

Area: Rear lane: registry, archive, store and library: a narrow lane
along the back (north side) of the range, the archive loading step a
small pale block, the bindery a low roof across the lane, the library
wing at the west end. The court store door on the rear lane.

Target: a police van backed to the store door, rear doors open, dots
carrying small objects between door and van.

Keep the target clearly readable and inside the central 70% of the
frame, wherever it naturally falls.

Avoid: oblique view, grid streets, colour, text or markings, modern
roads or cars, cloud over the target.
```

**Aerial 2 — disputes, edit Aerial 1** → `exhibits-disputes-aerial`

```
Same aerial photograph: same area, scale, orientation (north up), sun
and shadows. Change only the target. Instead of: a police van backed to
the store door, rear doors open, dots carrying small objects between
door and van. Show: the store door shut and the lane empty but for a
private car by the wall. Everything else stays exactly as it is.
```

### The maintenance list · `maintenance`

**Claim:** The east command will transfer the court’s pending maintenance cases to the eastern district court.
**Place:** ALD-SIDE (street) · ALD-SIDE (aerial)
**Vantage:** Rooftop or high landing, a high stair window above the side street
**Light:** 15:08, failing afternoon light. Captions: supports 15:08, disputes 09:30; both images use 15:08 so the pair matches.

**Street 1 — supports, full prompt** → `maintenance-supports-street`

```
Black-and-white surveillance photograph, taken covertly in an occupied
Central European city, November 1951. Clean, sharp, neutral greyscale
with a full range of tones: no grain, no vintage effects, no vignette,
no blown highlights, no border or text. Hurried and handheld: horizon
slightly tilted, framing a little off, something out of focus blocking
one edge. The subject may be small in a wide frame but must be sharp
enough to read full screen. Nobody looks at the camera; faces turned
away, small or under hat brims. 1940s vehicles, period clothes (long
overcoats, felt hats, caps, headscarves), plain uniforms of an
unspecified occupying army. 3:2 landscape.

Place: Law school side yard and side street. On the east flank of the
law school, a cobbled yard behind tall iron gates on a narrow side
street: a short flight of six stone side steps with an iron handrail up
to a plain panelled door (the staff and judges’ door), a long iron
bicycle rack against the wall, room for two or three cars. Further along
the side street are a side door with a single step and the arched
entrance of court three. Same grey sandstone and barred basement windows
as the front.

Camera: From a high stair window above the side street, looking steeply
down: a parapet, chimney or railing out of focus across one edge or
corner.

Light: November, about 15:08, failing afternoon light: dim, grey and low
in contrast, the first windows lit. Fine drizzle, wet stone and
pavements glistening.

Scene: The side street along the law school’s east flank: the side door
with its single step, and further along the arched entrance of court
three.

In this frame: a small van at the side door, a clerk carrying bundles of
files tied with tape and hung with paper labels, more bundles stacked on
the step.

Avoid: colour, grain, borders; legible text, signs or number plates;
flags, insignia or national markings; modern objects; anyone looking at
the camera; a posed or cinematic look.
```

**Street 2 — disputes, edit Street 1** → `maintenance-disputes-street`

```
Same photograph, same viewpoint, framing, light and weather. Change only
this. Instead of: a small van at the side door, a clerk carrying bundles
of files tied with tape and hung with paper labels, more bundles stacked
on the step. Show: nothing at the side door; a queue of women with
children outside the court three entrance, one with a pram, papers in
their hands. Everything else stays exactly as it is.
```

**Aerial 1 — supports, full prompt** → `maintenance-supports-aerial`

```
Vertical black-and-white aerial reconnaissance photograph, looking
straight down from about 9,000 ft over a Central European city, November
1951. North is at the top. Flown 10:30–13:30: low winter sun from the
south, every shadow falling north (towards the top of the frame), long
and soft. Irregular historic street plan: streets at odd angles and
curving, blocks of uneven size, not a grid, not aligned with the frame.
Perimeter blocks round courtyards, slate and tile roofs, some bombed
shells, bare trees. Detail softened by altitude and haze: people are
tiny dots, cars small rectangles, no roof tiles or window panes. About
350 m across. Clean neutral greyscale: no grain, vignette, marks,
borders or text. 1:1 square.

Area: Law school side yard and side street: a small cobbled yard on the
east side of the law school opening onto a narrow side street, the
bicycle rack a thin dark line along its wall. The side street along the
east flank of the law school, with the side door and the court three
entrance.

Target: a small van at the side door with bundles stacked on the step.

Keep the target clearly readable and inside the central 70% of the
frame, wherever it naturally falls.

Avoid: oblique view, grid streets, colour, text or markings, modern
roads or cars, cloud over the target.
```

**Aerial 2 — disputes, edit Aerial 1** → `maintenance-disputes-aerial`

```
Same aerial photograph: same area, scale, orientation (north up), sun
and shadows. Change only the target. Instead of: a small van at the side
door with bundles stacked on the step. Show: a queue of dots at the
court three entrance, several small pale shapes of prams among them.
Everything else stays exactly as it is.
```

### Cards of the acquitted · `fingerprints`

**Claim:** The eastern police will collect the court’s fingerprint cards of acquitted defendants.
**Place:** ALD-COURT (street) · ALD-COURT (aerial)
**Vantage:** Doorway or arch, the carriage arch into the inner courtyard
**Light:** 10:20, flat overcast midday. Captions: supports 10:20, disputes 15:10; both images use 10:20 so the pair matches.

**Street 1 — supports, full prompt** → `fingerprints-supports-street`

```
Black-and-white surveillance photograph, taken covertly in an occupied
Central European city, November 1951. Clean, sharp, neutral greyscale
with a full range of tones: no grain, no vintage effects, no vignette,
no blown highlights, no border or text. Hurried and handheld: horizon
slightly tilted, framing a little off, something out of focus blocking
one edge. The subject may be small in a wide frame but must be sharp
enough to read full screen. Nobody looks at the camera; faces turned
away, small or under hat brims. 1940s vehicles, period clothes (long
overcoats, felt hats, caps, headscarves), plain uniforms of an
unspecified occupying army. 3:2 landscape.

Place: Law school inner courtyard. An enclosed flagstone courtyard about
25 m across inside the law school, reached by a carriage arch from the
rear lane. Sandstone walls four storeys high with tall mullioned
windows; on the raised ground floor the panel room and the courtrooms
have big plain-glass lower panes through which dark panelled walls, long
tables and wooden chairs can be seen. Barred basement windows at
pavement level. In one corner the records room door and a squat brick
yard stove with an iron chimney.

Camera: From the shadow of the carriage arch into the inner courtyard:
the dark stone or timber jamb fills one edge, out of focus.

Light: November, about 10:20, flat overcast daylight, soft and even, no
hard shadows. Thin fog hanging in the distance, coal smoke in the air.

Scene: The flagstone inner courtyard: the records room door in the far
corner and the squat brick yard stove with its iron chimney beside it.

In this frame: a police car standing at the records room door with its
boot open, a clerk carrying a long narrow card-index drawer in both arms
towards it.

Avoid: colour, grain, borders; legible text, signs or number plates;
flags, insignia or national markings; modern objects; anyone looking at
the camera; a posed or cinematic look.
```

**Street 2 — disputes, edit Street 1** → `fingerprints-disputes-street`

```
Same photograph, same viewpoint, framing, light and weather. Change only
this. Instead of: a police car standing at the records room door with
its boot open, a clerk carrying a long narrow card-index drawer in both
arms towards it. Show: no car; smoke rising from the yard stove’s
chimney, a man in a dark suit feeding cards from a cardboard box into
its open door while a stoker stands by. Everything else stays exactly as
it is.
```

**Aerial 1 — supports, full prompt** → `fingerprints-supports-aerial`

```
Vertical black-and-white aerial reconnaissance photograph, looking
straight down from about 9,000 ft over a Central European city, November
1951. North is at the top. Flown 10:30–13:30: low winter sun from the
south, every shadow falling north (towards the top of the frame), long
and soft. Irregular historic street plan: streets at odd angles and
curving, blocks of uneven size, not a grid, not aligned with the frame.
Perimeter blocks round courtyards, slate and tile roofs, some bombed
shells, bare trees. Detail softened by altitude and haze: people are
tiny dots, cars small rectangles, no roof tiles or window panes. About
350 m across. Clean neutral greyscale: no grain, vignette, marks,
borders or text. 1:1 square.

Area: Law school inner courtyard: a deep rectangular light well inside
the main range, flagstones pale, a small chimney in one corner. The
inner light well of the law school, the records room corner and the yard
stove.

Target: a police car in the courtyard at the records room door with its
boot open, a dot carrying a long narrow object.

Keep the target clearly readable and inside the central 70% of the
frame, wherever it naturally falls.

Avoid: oblique view, grid streets, colour, text or markings, modern
roads or cars, cloud over the target.
```

**Aerial 2 — disputes, edit Aerial 1** → `fingerprints-disputes-aerial`

```
Same aerial photograph: same area, scale, orientation (north up), sun
and shadows. Change only the target. Instead of: a police car in the
courtyard at the records room door with its boot open, a dot carrying a
long narrow object. Show: a pale plume of smoke from the yard stove, two
dots beside it; no vehicle. Everything else stays exactly as it is.
```

### The pre-war reports · `law-reports`

**Claim:** The eastern ministry will remove the pre-war law reports from the court library.
**Place:** ALD-REAR (street) · ALD-REAR (aerial)
**Vantage:** Café or bar table, in a café at the end of the lane
**Light:** 13:15, flat overcast midday. Captions: supports 13:15, disputes 14:30; both images use 13:15 so the pair matches.

**Street 1 — supports, full prompt** → `law-reports-supports-street`

```
Black-and-white surveillance photograph, taken covertly in an occupied
Central European city, November 1951. Clean, sharp, neutral greyscale
with a full range of tones: no grain, no vintage effects, no vignette,
no blown highlights, no border or text. Hurried and handheld: horizon
slightly tilted, framing a little off, something out of focus blocking
one edge. The subject may be small in a wide frame but must be sharp
enough to read full screen. Nobody looks at the camera; faces turned
away, small or under hat brims. 1940s vehicles, period clothes (long
overcoats, felt hats, caps, headscarves), plain uniforms of an
unspecified occupying army. 3:2 landscape.

Place: Rear lane: registry, archive, store and library. The plainer rear
wing of the law school in dark brick with sandstone dressings, along a
narrow cobbled service lane: the archive door (double timber doors at a
waist-high loading step), the registry steps (four stone steps to a side
door with an iron lamp bracket), the court store door (heavy,
iron-strapped), and at the lane’s end the library wing with tall arched
windows, a double door and a bicycle rack. Across the lane a low wall
and the single-storey bindery workshop. The lane runs out to the station
road at one end and a tram stop on the main road at the other.

Camera: From a table in a café at the end of the lane, through the
window glass: faint reflections on the pane, the window frame and the
blurred rim of a cup or a chair back in the near foreground.

Light: November, about 13:15, flat overcast daylight, soft and even, no
hard shadows. Just after rain: puddles, dripping eaves, every surface
wet.

Scene: The library wing at the end of the rear lane: tall arched
windows, a double door at street level, a bicycle rack beside it.

In this frame: a ministry lorry at the library door, porters lifting
square wooden tea chests packed with bound volumes onto its bed.

Avoid: colour, grain, borders; legible text, signs or number plates;
flags, insignia or national markings; modern objects; anyone looking at
the camera; a posed or cinematic look.
```

**Street 2 — disputes, edit Street 1** → `law-reports-disputes-street`

```
Same photograph, same viewpoint, framing, light and weather. Change only
this. Instead of: a ministry lorry at the library door, porters lifting
square wooden tea chests packed with bound volumes onto its bed. Show:
no vehicle; bicycles in the rack and a man with a lawyer’s robe bag over
his shoulder going in at the door, two more with files behind him.
Everything else stays exactly as it is.
```

**Aerial 1 — supports, full prompt** → `law-reports-supports-aerial`

```
Vertical black-and-white aerial reconnaissance photograph, looking
straight down from about 9,000 ft over a Central European city, November
1951. North is at the top. Flown 10:30–13:30: low winter sun from the
south, every shadow falling north (towards the top of the frame), long
and soft. Irregular historic street plan: streets at odd angles and
curving, blocks of uneven size, not a grid, not aligned with the frame.
Perimeter blocks round courtyards, slate and tile roofs, some bombed
shells, bare trees. Detail softened by altitude and haze: people are
tiny dots, cars small rectangles, no roof tiles or window panes. About
350 m across. Clean neutral greyscale: no grain, vignette, marks,
borders or text. 1:1 square.

Area: Rear lane: registry, archive, store and library: a narrow lane
along the back (north side) of the range, the archive loading step a
small pale block, the bindery a low roof across the lane, the library
wing at the west end. The library wing at the west end of the rear lane.

Target: a lorry at the library wing with square loads on its bed and a
line of dots carrying.

Keep the target clearly readable and inside the central 70% of the
frame, wherever it naturally falls.

Avoid: oblique view, grid streets, colour, text or markings, modern
roads or cars, cloud over the target.
```

**Aerial 2 — disputes, edit Aerial 1** → `law-reports-disputes-aerial`

```
Same aerial photograph: same area, scale, orientation (north up), sun
and shadows. Change only the target. Instead of: a lorry at the library
wing with square loads on its bed and a line of dots carrying. Show: no
vehicle at the library wing; bicycles in the rack by the door.
Everything else stays exactly as it is.
```

## North Quay

### ★ Pilot allowances · `pilots`

**Claim:** The east command will put its own pilots aboard the exchange launches.
**Place:** QUAY-STAGE (street) · QUAY-STAGE (aerial)
**Vantage:** Rooftop or high landing, the flat roof of a quay warehouse
**Light:** 06:42, before dawn. Captions: supports 06:42, disputes 06:48.

**Street 1 — supports, full prompt** → `pilots-supports-street`

```
Black-and-white surveillance photograph, taken covertly in an occupied
Central European city, November 1951. Clean, sharp, neutral greyscale
with a full range of tones: no grain, no vintage effects, no vignette,
no blown highlights, no border or text. Hurried and handheld: horizon
slightly tilted, framing a little off, something out of focus blocking
one edge. The subject may be small in a wide frame but must be sharp
enough to read full screen. Nobody looks at the camera; faces turned
away, small or under hat brims. 1940s vehicles, period clothes (long
overcoats, felt hats, caps, headscarves), plain uniforms of an
unspecified occupying army. 3:2 landscape.

Place: Shared landing stage. A long timber pontoon on iron floats moored
along a granite quay wall, reached by two hinged gangways and stone
steps; iron bollards, lamps on posts, a small timber shelter hut with a
stovepipe. Moored alongside: the two exchange launches, grey motor
launches about 15 m long with a small wheelhouse and a stubby funnel.
The river is about 150 m wide, grey and flat, the far bank faint in
mist; cranes and warehouse roofs downstream.

Camera: From the flat roof of a quay warehouse, looking steeply down: a
parapet, chimney or railing out of focus across one edge or corner.

Light: November, about 06:42, still dark before dawn: wet streets lit by
sparse street lamps and a few lit windows, deep shadows. Damp and
overcast, wet cobbles and puddles, coal smoke drifting from chimneys.

Scene: The landing stage below in the dark before dawn, lit by lamps on
posts; the two grey exchange launches alongside with engines running,
exhaust drifting in the cold air.

In this frame: four men in peaked caps and long military greatcoats
stepping onto the foredeck of the leading launch, while the crews in
jerseys and civilian caps still stand in a group on the stage.

Avoid: colour, grain, borders; legible text, signs or number plates;
flags, insignia or national markings; modern objects; anyone looking at
the camera; a posed or cinematic look.
```

**Street 2 — disputes, edit Street 1** → `pilots-disputes-street`

```
Same photograph, same viewpoint, framing, light and weather. Change only
this. Instead of: four men in peaked caps and long military greatcoats
stepping onto the foredeck of the leading launch, while the crews in
jerseys and civilian caps still stand in a group on the stage. Show: the
pilots in their own civilian caps and pea jackets climbing aboard, no
uniform anywhere on deck, two line handlers on the stage. Everything
else stays exactly as it is.
```

**Aerial 1 — supports, full prompt** → `pilots-supports-aerial`

```
Vertical black-and-white aerial reconnaissance photograph, looking
straight down from about 9,000 ft over a Central European city, November
1951. North is at the top. Flown 10:30–13:30: low winter sun from the
south, every shadow falling north (towards the top of the frame), long
and soft. Irregular historic street plan: streets at odd angles and
curving, blocks of uneven size, not a grid, not aligned with the frame.
Perimeter blocks round courtyards, slate and tile roofs, some bombed
shells, bare trees. Detail softened by altitude and haze: people are
tiny dots, cars small rectangles, no roof tiles or window panes. About
350 m across. Clean neutral greyscale: no grain, vignette, marks,
borders or text. 1:1 square.

Area: Shared landing stage: a thin pale strip of pontoon along the dark
quay wall, two small grey hulls alongside, the wide river taking up part
of the frame. The landing stage along the quay wall with the two
launches.

Target: both launches still alongside, four dots on the foredeck of the
leading launch and a cluster of dots on the stage.

Keep the target clearly readable and inside the central 70% of the
frame, wherever it naturally falls.

Avoid: oblique view, grid streets, colour, text or markings, modern
roads or cars, cloud over the target.
```

**Aerial 2 — disputes, edit Aerial 1** → `pilots-disputes-aerial`

```
Same aerial photograph: same area, scale, orientation (north up), sun
and shadows. Change only the target. Instead of: both launches still
alongside, four dots on the foredeck of the leading launch and a cluster
of dots on the stage. Show: both launches just off the stage and under
way with small wakes, a single dot in each wheelhouse, two dots on the
stage. Everything else stays exactly as it is.
```

### ★ The quay pay chest · `paychest`

**Claim:** The east command will transfer the quay payroll inland.
**Place:** QUAY-PAY (street) · QUAY-PAY (aerial)
**Vantage:** Parked car, on the quay road, through the windscreen
**Light:** 05:58, before dawn. Captions: supports 05:58, disputes 07:20; both images use 05:58 so the pair matches.

**Street 1 — supports, full prompt** → `paychest-supports-street`

```
Black-and-white surveillance photograph, taken covertly in an occupied
Central European city, November 1951. Clean, sharp, neutral greyscale
with a full range of tones: no grain, no vintage effects, no vignette,
no blown highlights, no border or text. Hurried and handheld: horizon
slightly tilted, framing a little off, something out of focus blocking
one edge. The subject may be small in a wide frame but must be sharp
enough to read full screen. Nobody looks at the camera; faces turned
away, small or under hat brims. 1940s vehicles, period clothes (long
overcoats, felt hats, caps, headscarves), plain uniforms of an
unspecified occupying army. 3:2 landscape.

Place: Pay offices. A squat two-storey brick building on the cobbled
quay road: two barred pay wickets side by side in its long wall (one for
each river command), a front door, a side door, and at one end the
strongroom door behind iron bars with a lamp over it. Rail tracks set in
the cobbles in front; warehouses behind.

Camera: From inside a parked car on the quay road, through the
windscreen: the car’s dark door pillar or windscreen frame cuts across
one edge, out of focus, a few raindrops on the glass.

Light: November, about 05:58, still dark before dawn: wet streets lit by
sparse street lamps and a few lit windows, deep shadows. Fine drizzle,
wet stone and pavements glistening.

Scene: The end of the pay office building on the quay road before dawn,
the barred strongroom door under a lamp, wet cobbles and rails shining.

In this frame: a squat armoured van backed to the open strongroom door,
two guards with rifles slung carrying a heavy iron-bound chest between
them, a motorcycle and rider waiting in front of the van.

Avoid: colour, grain, borders; legible text, signs or number plates;
flags, insignia or national markings; modern objects; anyone looking at
the camera; a posed or cinematic look.
```

**Street 2 — disputes, edit Street 1** → `paychest-disputes-street`

```
Same photograph, same viewpoint, framing, light and weather. Change only
this. Instead of: a squat armoured van backed to the open strongroom
door, two guards with rifles slung carrying a heavy iron-bound chest
between them, a motorcycle and rider waiting in front of the van. Show:
no vehicle and the strongroom door shut; along the wall a pay wicket lit
with its shutter up and a queue of dockhands in caps forming beside it.
Everything else stays exactly as it is.
```

**Aerial 1 — supports, full prompt** → `paychest-supports-aerial`

```
Vertical black-and-white aerial reconnaissance photograph, looking
straight down from about 9,000 ft over a Central European city, November
1951. North is at the top. Flown 10:30–13:30: low winter sun from the
south, every shadow falling north (towards the top of the frame), long
and soft. Irregular historic street plan: streets at odd angles and
curving, blocks of uneven size, not a grid, not aligned with the frame.
Perimeter blocks round courtyards, slate and tile roofs, some bombed
shells, bare trees. Detail softened by altitude and haze: people are
tiny dots, cars small rectangles, no roof tiles or window panes. About
350 m across. Clean neutral greyscale: no grain, vignette, marks,
borders or text. 1:1 square.

Area: Pay offices: a small flat-roofed block on the quay road, its long
wall facing the road where queues form. The pay office on the quay road
and the road leading inland from the quay.

Target: a box van with a small motorcycle ahead of it on the inland road
just leaving the quay; the pay office door open, no queue.

Keep the target clearly readable and inside the central 70% of the
frame, wherever it naturally falls.

Avoid: oblique view, grid streets, colour, text or markings, modern
roads or cars, cloud over the target.
```

**Aerial 2 — disputes, edit Aerial 1** → `paychest-disputes-aerial`

```
Same aerial photograph: same area, scale, orientation (north up), sun
and shadows. Change only the target. Instead of: a box van with a small
motorcycle ahead of it on the inland road just leaving the quay; the pay
office door open, no queue. Show: a long queue of dots along the pay
office wall; no vehicle at the strongroom door. Everything else stays
exactly as it is.
```

### ★ The river examiner · `board`

**Claim:** An east command examiner will take the vacant seat on the river board.
**Place:** QUAY-BOARD (street) · QUAY-BOARD (aerial)
**Vantage:** Long lens from a distance, across the harbour basin
**Light:** 08:17, grey early morning. Captions: supports 08:17, disputes 09:05; both images use 08:17 so the pair matches.

**Street 1 — supports, full prompt** → `board-supports-street`

```
Black-and-white surveillance photograph, taken covertly in an occupied
Central European city, November 1951. Clean, sharp, neutral greyscale
with a full range of tones: no grain, no vintage effects, no vignette,
no blown highlights, no border or text. Hurried and handheld: horizon
slightly tilted, framing a little off, something out of focus blocking
one edge. The subject may be small in a wide frame but must be sharp
enough to read full screen. Nobody looks at the camera; faces turned
away, small or under hat brims. 1940s vehicles, period clothes (long
overcoats, felt hats, caps, headscarves), plain uniforms of an
unspecified occupying army. 3:2 landscape.

Place: River board and river court. A stuccoed classical building of the
1840s on the quay with a portico and tall board-room windows; the board
steps go down from the portico to the water. The river court is in its
side wing, with a side door and steps to the quay road and shuttered
records-wing windows.

Camera: From a long way off, across the harbour basin, with a long lens:
flattened perspective, the subject small in the frame but sharp, a soft
foreground.

Light: November, about 08:17, grey early morning just after first light:
dim, cold and flat, some lamps and windows still lit. Thin fog hanging
in the distance, coal smoke in the air.

Scene: The river board’s stuccoed portico above the water and the board
steps going down to it, the morning launch coming alongside, grey water
in the foreground.

In this frame: a man in a long military greatcoat with a portfolio under
his arm being met at the top of the steps by two civilians, a black car
waiting behind them.

Avoid: colour, grain, borders; legible text, signs or number plates;
flags, insignia or national markings; modern objects; anyone looking at
the camera; a posed or cinematic look.
```

**Street 2 — disputes, edit Street 1** → `board-disputes-street`

```
Same photograph, same viewpoint, framing, light and weather. Change only
this. Instead of: a man in a long military greatcoat with a portfolio
under his arm being met at the top of the steps by two civilians, a
black car waiting behind them. Show: the passengers walking up the steps
on their own, nobody waiting for them and no car, only the members’ cars
parked under the portico. Everything else stays exactly as it is.
```

**Aerial 1 — supports, full prompt** → `board-supports-aerial`

```
Vertical black-and-white aerial reconnaissance photograph, looking
straight down from about 9,000 ft over a Central European city, November
1951. North is at the top. Flown 10:30–13:30: low winter sun from the
south, every shadow falling north (towards the top of the frame), long
and soft. Irregular historic street plan: streets at odd angles and
curving, blocks of uneven size, not a grid, not aligned with the frame.
Perimeter blocks round courtyards, slate and tile roofs, some bombed
shells, bare trees. Detail softened by altitude and haze: people are
tiny dots, cars small rectangles, no roof tiles or window panes. About
350 m across. Clean neutral greyscale: no grain, vignette, marks,
borders or text. 1:1 square.

Area: River board and river court: a square pale building with a portico
facing the river, steps down to the water. The river board building and
its steps down to the water.

Target: a launch at the board steps, a small group of dots waiting on
the quay and a car behind them.

Keep the target clearly readable and inside the central 70% of the
frame, wherever it naturally falls.

Avoid: oblique view, grid streets, colour, text or markings, modern
roads or cars, cloud over the target.
```

**Aerial 2 — disputes, edit Aerial 1** → `board-disputes-aerial`

```
Same aerial photograph: same area, scale, orientation (north up), sun
and shadows. Change only the target. Instead of: a launch at the board
steps, a small group of dots waiting on the quay and a car behind them.
Show: a few cars parked in front of the board, the steps empty.
Everything else stays exactly as it is.
```

### ★ The floating stores · `stores`

**Claim:** The eastern river command will move its repair stores to a barge.
**Place:** QUAY-SHEDS (street) · QUAY-SHEDS (aerial)
**Vantage:** Upper window, of a warehouse across the basin
**Light:** 10:16, flat overcast midday. Captions: supports 10:16, disputes 09:45.

**Street 1 — supports, full prompt** → `stores-supports-street`

```
Black-and-white surveillance photograph, taken covertly in an occupied
Central European city, November 1951. Clean, sharp, neutral greyscale
with a full range of tones: no grain, no vintage effects, no vignette,
no blown highlights, no border or text. Hurried and handheld: horizon
slightly tilted, framing a little off, something out of focus blocking
one edge. The subject may be small in a wide frame but must be sharp
enough to read full screen. Nobody looks at the camera; faces turned
away, small or under hat brims. 1940s vehicles, period clothes (long
overcoats, felt hats, caps, headscarves), plain uniforms of an
unspecified occupying army. 3:2 landscape.

Place: Quay sheds, weigh-house and repair shop. Long brick warehouses
with sliding timber doors and rails in the cobbles. The customs shed has
big double doors straight onto its own lighter berth. The weigh-house is
a small two-storey building with a squat tower, beside a yard of fuel
drums stacked in rows. The repair shop has a yard gate and a berth along
its wall. The quay shed used to hold detainees is a long blind shed with
one door and a sentry, a barge moored behind it.

Camera: From an upper-floor window of a warehouse across the basin,
looking down at an angle: the window frame and a fold of net curtain,
out of focus, cut one edge.

Light: November, about 10:16, flat overcast daylight, soft and even, no
hard shadows. Just after rain: puddles, dripping eaves, every surface
wet.

Scene: The repair shop’s brick wall along the quay edge, its berth, and
its yard gate standing open beside it.

In this frame: a barge moored at the shop wall with hatches open and a
gangway down, dock hands carrying a wooden crate down the gangway, more
crates on deck.

Avoid: colour, grain, borders; legible text, signs or number plates;
flags, insignia or national markings; modern objects; anyone looking at
the camera; a posed or cinematic look.
```

**Street 2 — disputes, edit Street 1** → `stores-disputes-street`

```
Same photograph, same viewpoint, framing, light and weather. Change only
this. Instead of: a barge moored at the shop wall with hatches open and
a gangway down, dock hands carrying a wooden crate down the gangway,
more crates on deck. Show: the berth empty; through the open yard gate a
lorry inside, men carrying crates from it into the shop. Everything else
stays exactly as it is.
```

**Aerial 1 — supports, full prompt** → `stores-supports-aerial`

```
Vertical black-and-white aerial reconnaissance photograph, looking
straight down from about 9,000 ft over a Central European city, November
1951. North is at the top. Flown 10:30–13:30: low winter sun from the
south, every shadow falling north (towards the top of the frame), long
and soft. Irregular historic street plan: streets at odd angles and
curving, blocks of uneven size, not a grid, not aligned with the frame.
Perimeter blocks round courtyards, slate and tile roofs, some bombed
shells, bare trees. Detail softened by altitude and haze: people are
tiny dots, cars small rectangles, no roof tiles or window panes. About
350 m across. Clean neutral greyscale: no grain, vignette, marks,
borders or text. 1:1 square.

Area: Quay sheds, weigh-house and repair shop: a row of long pitched
roofs along the quay, a yard of drums like a grid of small dots beside a
small tower, berths with barges along the edge. The repair shop, its
yard and its berth on the quay.

Target: a barge alongside the repair shop with hatches open, a gangway
and pale crates on deck; the shop yard bare.

Keep the target clearly readable and inside the central 70% of the
frame, wherever it naturally falls.

Avoid: oblique view, grid streets, colour, text or markings, modern
roads or cars, cloud over the target.
```

**Aerial 2 — disputes, edit Aerial 1** → `stores-disputes-aerial`

```
Same aerial photograph: same area, scale, orientation (north up), sun
and shadows. Change only the target. Instead of: a barge alongside the
repair shop with hatches open, a gangway and pale crates on deck; the
shop yard bare. Show: a goods lorry inside the yard gate with crates on
the ground beside it; the berth empty. Everything else stays exactly as
it is.
```

### ★ The widow’s signature · `widow`

**Claim:** The east command will bring the missing launch engineer back onto its roll.
**Place:** QUAY-RIVER (street) · QUAY-RIVER (aerial)
**Vantage:** Doorway or arch, the slip shed doorway opposite the engine slip hut
**Light:** 06:31, before dawn.

**Street 1 — supports, full prompt** → `widow-supports-street`

```
Black-and-white surveillance photograph, taken covertly in an occupied
Central European city, November 1951. Clean, sharp, neutral greyscale
with a full range of tones: no grain, no vintage effects, no vignette,
no blown highlights, no border or text. Hurried and handheld: horizon
slightly tilted, framing a little off, something out of focus blocking
one edge. The subject may be small in a wide frame but must be sharp
enough to read full screen. Nobody looks at the camera; faces turned
away, small or under hat brims. 1940s vehicles, period clothes (long
overcoats, felt hats, caps, headscarves), plain uniforms of an
unspecified occupying army. 3:2 landscape.

Place: Berths, moorings and the boom. The working river along the quay:
a floating boom of chained timber baulks across the channel with a brick
winch house on the bank; the ice-breaker’s berth (a stout black-hulled
steamer with a tall funnel); the floating crane, a square pontoon with a
lattice jib; the harbour tug; an engine slip with a slip hut and a slate
duty board on its wall; the fishing berth with small wooden boats;
lighters and barges moored in tiers; a wreck buoy in midstream.

Camera: From the shadow of the slip shed doorway opposite the engine
slip hut: the dark stone or timber jamb fills one edge, out of focus.

Light: November, about 06:31, still dark before dawn: wet streets lit by
sparse street lamps and a few lit windows, deep shadows. Damp and
overcast, wet cobbles and puddles, coal smoke drifting from chimneys.

Scene: The launch duty board, a big black slate on the wall of the
engine slip hut, lit by a caged bulkhead lamp, ruled rows of chalk
scrawl (not readable); the second launch on the slip behind.

In this frame: a fresh line of chalk scrawl on the third row, and a man
in an engineer’s cap standing close to the board reading it.

Avoid: colour, grain, borders; legible text, signs or number plates;
flags, insignia or national markings; modern objects; anyone looking at
the camera; a posed or cinematic look.
```

**Street 2 — disputes, edit Street 1** → `widow-disputes-street`

```
Same photograph, same viewpoint, framing, light and weather. Change only
this. Instead of: a fresh line of chalk scrawl on the third row, and a
man in an engineer’s cap standing close to the board reading it. Show:
the third row blank between written rows, and a mechanic in overalls
chalking on a row lower down. Everything else stays exactly as it is.
```

**Aerial 1 — supports, full prompt** → `widow-supports-aerial`

```
Vertical black-and-white aerial reconnaissance photograph, looking
straight down from about 9,000 ft over a Central European city, November
1951. North is at the top. Flown 10:30–13:30: low winter sun from the
south, every shadow falling north (towards the top of the frame), long
and soft. Irregular historic street plan: streets at odd angles and
curving, blocks of uneven size, not a grid, not aligned with the frame.
Perimeter blocks round courtyards, slate and tile roofs, some bombed
shells, bare trees. Detail softened by altitude and haze: people are
tiny dots, cars small rectangles, no roof tiles or window panes. About
350 m across. Clean neutral greyscale: no grain, vignette, marks,
borders or text. 1:1 square.

Area: Berths, moorings and the boom: the river with berths along one
bank, boats and barges as small dark shapes, the boom a thin line across
the water. The engine slip with the second launch lying at it.

Target: smoke rising from the funnel of the second launch.

Keep the target clearly readable and inside the central 70% of the
frame, wherever it naturally falls.

Avoid: oblique view, grid streets, colour, text or markings, modern
roads or cars, cloud over the target.
```

**Aerial 2 — disputes, edit Aerial 1** → `widow-disputes-aerial`

```
Same aerial photograph: same area, scale, orientation (north up), sun
and shadows. Change only the target. Instead of: smoke rising from the
funnel of the second launch. Show: the second launch cold with a pale
canvas cover on her funnel, nobody aboard. Everything else stays exactly
as it is.
```

### ★ Winter reserve · `lampoil`

**Claim:** The eastern flotilla will take delivery of the winter fuel reserve at North Quay.
**Place:** QUAY-SHEDS (street) · QUAY-SHEDS (aerial)
**Vantage:** Rooftop or high landing, a warehouse roof across the berth
**Light:** 21:52, night under lamps. Captions: supports 21:52, disputes 23:00.

**Street 1 — supports, full prompt** → `lampoil-supports-street`

```
Black-and-white surveillance photograph, taken covertly in an occupied
Central European city, November 1951. Clean, sharp, neutral greyscale
with a full range of tones: no grain, no vintage effects, no vignette,
no blown highlights, no border or text. Hurried and handheld: horizon
slightly tilted, framing a little off, something out of focus blocking
one edge. The subject may be small in a wide frame but must be sharp
enough to read full screen. Nobody looks at the camera; faces turned
away, small or under hat brims. 1940s vehicles, period clothes (long
overcoats, felt hats, caps, headscarves), plain uniforms of an
unspecified occupying army. 3:2 landscape.

Place: Quay sheds, weigh-house and repair shop. Long brick warehouses
with sliding timber doors and rails in the cobbles. The customs shed has
big double doors straight onto its own lighter berth. The weigh-house is
a small two-storey building with a squat tower, beside a yard of fuel
drums stacked in rows. The repair shop has a yard gate and a berth along
its wall. The quay shed used to hold detainees is a long blind shed with
one door and a sentry, a barge moored behind it.

Camera: From a warehouse roof across the berth, looking steeply down: a
parapet, chimney or railing out of focus across one edge or corner.

Light: November, about 21:52, night: dark, lit by street lamps, lit
windows and vehicle lamps, wet surfaces reflecting them. Fine drizzle,
wet stone and pavements glistening.

Scene: The weigh-house yard at night: rows of fuel drums under a single
lamp on a pole, the squat tower of the weigh-house, and a dark tender
alongside at the next berth.

In this frame: men rolling drums up planks onto the tender’s deck, the
tender showing no lights, half the stacks in the yard gone.

Avoid: colour, grain, borders; legible text, signs or number plates;
flags, insignia or national markings; modern objects; anyone looking at
the camera; a posed or cinematic look.
```

**Street 2 — disputes, edit Street 1** → `lampoil-disputes-street`

```
Same photograph, same viewpoint, framing, light and weather. Change only
this. Instead of: men rolling drums up planks onto the tender’s deck,
the tender showing no lights, half the stacks in the yard gone. Show:
the drums in full rows under a tarpaulin, the tender riding high with
nobody aboard, the yard deserted. Everything else stays exactly as it
is.
```

**Aerial 1 — supports, full prompt** → `lampoil-supports-aerial`

```
Vertical black-and-white aerial reconnaissance photograph, looking
straight down from about 9,000 ft over a Central European city, November
1951. North is at the top. Flown 10:30–13:30: low winter sun from the
south, every shadow falling north (towards the top of the frame), long
and soft. Irregular historic street plan: streets at odd angles and
curving, blocks of uneven size, not a grid, not aligned with the frame.
Perimeter blocks round courtyards, slate and tile roofs, some bombed
shells, bare trees. Detail softened by altitude and haze: people are
tiny dots, cars small rectangles, no roof tiles or window panes. About
350 m across. Clean neutral greyscale: no grain, vignette, marks,
borders or text. 1:1 square.

Area: Quay sheds, weigh-house and repair shop: a row of long pitched
roofs along the quay, a yard of drums like a grid of small dots beside a
small tower, berths with barges along the edge. The weigh-house yard and
the tender at the next berth.

Target: the drum stacks covering about half the ground of the yard, the
tender lying low in the water.

Keep the target clearly readable and inside the central 70% of the
frame, wherever it naturally falls.

Avoid: oblique view, grid streets, colour, text or markings, modern
roads or cars, cloud over the target.
```

**Aerial 2 — disputes, edit Aerial 1** → `lampoil-disputes-aerial`

```
Same aerial photograph: same area, scale, orientation (north up), sun
and shadows. Change only the target. Instead of: the drum stacks
covering about half the ground of the yard, the tender lying low in the
water. Show: drums in full rows under tarpaulin filling the yard, the
tender riding high. Everything else stays exactly as it is.
```

### ★ The auditor’s lodging · `auditor`

**Claim:** The eastern security service will audit the quay’s payments to former prisoners.
**Place:** QUAY-GATE (street) · QUAY-GATE (aerial)
**Vantage:** Behind street furniture, a stack of crates on the quay road
**Light:** 09:31, flat overcast midday. Captions: supports 09:31, disputes 11:00.

**Street 1 — supports, full prompt** → `auditor-supports-street`

```
Black-and-white surveillance photograph, taken covertly in an occupied
Central European city, November 1951. Clean, sharp, neutral greyscale
with a full range of tones: no grain, no vintage effects, no vignette,
no blown highlights, no border or text. Hurried and handheld: horizon
slightly tilted, framing a little off, something out of focus blocking
one edge. The subject may be small in a wide frame but must be sharp
enough to read full screen. Nobody looks at the camera; faces turned
away, small or under hat brims. 1940s vehicles, period clothes (long
overcoats, felt hats, caps, headscarves), plain uniforms of an
unspecified occupying army. 3:2 landscape.

Place: Quay gate and paymaster’s office. Brick piers and iron gates in
the quay wall, a striped barrier pole, a small timber gate hut with a
sliding window and a lamp on a bracket. Just inside, the paymaster’s
office, a small single-storey brick annex with a bicycle against its
wall. Outside, a cobbled road runs inland between warehouses, with a
tram stop opposite.

Camera: At street level, from behind a stack of crates on the quay road:
its side, out of focus, fills one edge of the frame.

Light: November, about 09:31, flat overcast daylight, soft and even, no
hard shadows. Thin fog hanging in the distance, coal smoke in the air.

Scene: The quay gate: brick piers, the barrier pole, the guard hut; just
inside, the paymaster’s small office with a bicycle against its wall.

In this frame: two men in plain overcoats and hats stopped at the
barrier with ledgers under their arms, one holding up a pass card to the
guard; a strange black saloon parked inside beside the paymaster’s
office.

Avoid: colour, grain, borders; legible text, signs or number plates;
flags, insignia or national markings; modern objects; anyone looking at
the camera; a posed or cinematic look.
```

**Street 2 — disputes, edit Street 1** → `auditor-disputes-street`

```
Same photograph, same viewpoint, framing, light and weather. Change only
this. Instead of: two men in plain overcoats and hats stopped at the
barrier with ledgers under their arms, one holding up a pass card to the
guard; a strange black saloon parked inside beside the paymaster’s
office. Show: the barrier up and a man with a briefcase walking through
on foot with a nod to the guard; only the bicycle against the office
wall. Everything else stays exactly as it is.
```

**Aerial 1 — supports, full prompt** → `auditor-supports-aerial`

```
Vertical black-and-white aerial reconnaissance photograph, looking
straight down from about 9,000 ft over a Central European city, November
1951. North is at the top. Flown 10:30–13:30: low winter sun from the
south, every shadow falling north (towards the top of the frame), long
and soft. Irregular historic street plan: streets at odd angles and
curving, blocks of uneven size, not a grid, not aligned with the frame.
Perimeter blocks round courtyards, slate and tile roofs, some bombed
shells, bare trees. Detail softened by altitude and haze: people are
tiny dots, cars small rectangles, no roof tiles or window panes. About
350 m across. Clean neutral greyscale: no grain, vignette, marks,
borders or text. 1:1 square.

Area: Quay gate and paymaster’s office: a gap in the long quay wall with
a tiny hut beside it, the inland road leading away. The quay gate and
the paymaster’s office just inside it.

Target: a saloon parked inside the gate beside the paymaster’s office.

Keep the target clearly readable and inside the central 70% of the
frame, wherever it naturally falls.

Avoid: oblique view, grid streets, colour, text or markings, modern
roads or cars, cloud over the target.
```

**Aerial 2 — disputes, edit Aerial 1** → `auditor-disputes-aerial`

```
Same aerial photograph: same area, scale, orientation (north up), sun
and shadows. Change only the target. Instead of: a saloon parked inside
the gate beside the paymaster’s office. Show: only a bicycle against the
office wall, two dots walking through the gate. Everything else stays
exactly as it is.
```

### ★ What the witness is owed · `customs-witness`

**Claim:** The eastern service will release a customs witness back to his quay post.
**Place:** QUAY-GATE (street) · QUAY-GATE (aerial)
**Vantage:** Tram or bus window, a tram stopped opposite the quay gate
**Light:** 06:04, before dawn.

**Street 1 — supports, full prompt** → `customs-witness-supports-street`

```
Black-and-white surveillance photograph, taken covertly in an occupied
Central European city, November 1951. Clean, sharp, neutral greyscale
with a full range of tones: no grain, no vintage effects, no vignette,
no blown highlights, no border or text. Hurried and handheld: horizon
slightly tilted, framing a little off, something out of focus blocking
one edge. The subject may be small in a wide frame but must be sharp
enough to read full screen. Nobody looks at the camera; faces turned
away, small or under hat brims. 1940s vehicles, period clothes (long
overcoats, felt hats, caps, headscarves), plain uniforms of an
unspecified occupying army. 3:2 landscape.

Place: Quay gate and paymaster’s office. Brick piers and iron gates in
the quay wall, a striped barrier pole, a small timber gate hut with a
sliding window and a lamp on a bracket. Just inside, the paymaster’s
office, a small single-storey brick annex with a bicycle against its
wall. Outside, a cobbled road runs inland between warehouses, with a
tram stop opposite.

Camera: Through the window of a tram stopped opposite the quay gate: the
window frame and a passenger’s blurred shoulder or hat at one edge.

Light: November, about 06:04, still dark before dawn: wet streets lit by
sparse street lamps and a few lit windows, deep shadows. Just after
rain: puddles, dripping eaves, every surface wet.

Scene: The quay gate at the shift change before dawn, lit by the lamp
over the gate hut, a stream of dockhands with caps and bags passing the
barrier.

In this frame: a thin man in a peaked cap without a badge at the barrier
checking passes, and several workers stopping to shake his hand.

Avoid: colour, grain, borders; legible text, signs or number plates;
flags, insignia or national markings; modern objects; anyone looking at
the camera; a posed or cinematic look.
```

**Street 2 — disputes, edit Street 1** → `customs-witness-disputes-street`

```
Same photograph, same viewpoint, framing, light and weather. Change only
this. Instead of: a thin man in a peaked cap without a badge at the
barrier checking passes, and several workers stopping to shake his hand.
Show: a younger man in a plain cap at the barrier waving the men through
without a pause. Everything else stays exactly as it is.
```

**Aerial 1 — supports, full prompt** → `customs-witness-supports-aerial`

```
Vertical black-and-white aerial reconnaissance photograph, looking
straight down from about 9,000 ft over a Central European city, November
1951. North is at the top. Flown 10:30–13:30: low winter sun from the
south, every shadow falling north (towards the top of the frame), long
and soft. Irregular historic street plan: streets at odd angles and
curving, blocks of uneven size, not a grid, not aligned with the frame.
Perimeter blocks round courtyards, slate and tile roofs, some bombed
shells, bare trees. Detail softened by altitude and haze: people are
tiny dots, cars small rectangles, no roof tiles or window panes. About
350 m across. Clean neutral greyscale: no grain, vignette, marks,
borders or text. 1:1 square.

Area: Quay gate and paymaster’s office: a gap in the long quay wall with
a tiny hut beside it, the inland road leading away. The quay gate and
gate hut with dockhands passing.

Target: dots bunching round the gate hut, more stopping than passing.

Keep the target clearly readable and inside the central 70% of the
frame, wherever it naturally falls.

Avoid: oblique view, grid streets, colour, text or markings, modern
roads or cars, cloud over the target.
```

**Aerial 2 — disputes, edit Aerial 1** → `customs-witness-disputes-aerial`

```
Same aerial photograph: same area, scale, orientation (north up), sun
and shadows. Change only the target. Instead of: dots bunching round the
gate hut, more stopping than passing. Show: an even stream of dots
through the gate, nobody lingering. Everything else stays exactly as it
is.
```

### ★ The manifests on account · `disputed-manifests`

**Claim:** The eastern service will take the disputed passenger manifests out of the river court.
**Place:** QUAY-BOARD (street) · QUAY-BOARD (aerial)
**Vantage:** Café or bar table, in a dockside café across the quay road
**Light:** 15:22, failing afternoon light. Captions: supports 15:22, disputes 17:02; both images use 15:22 so the pair matches.

**Street 1 — supports, full prompt** → `disputed-manifests-supports-street`

```
Black-and-white surveillance photograph, taken covertly in an occupied
Central European city, November 1951. Clean, sharp, neutral greyscale
with a full range of tones: no grain, no vintage effects, no vignette,
no blown highlights, no border or text. Hurried and handheld: horizon
slightly tilted, framing a little off, something out of focus blocking
one edge. The subject may be small in a wide frame but must be sharp
enough to read full screen. Nobody looks at the camera; faces turned
away, small or under hat brims. 1940s vehicles, period clothes (long
overcoats, felt hats, caps, headscarves), plain uniforms of an
unspecified occupying army. 3:2 landscape.

Place: River board and river court. A stuccoed classical building of the
1840s on the quay with a portico and tall board-room windows; the board
steps go down from the portico to the water. The river court is in its
side wing, with a side door and steps to the quay road and shuttered
records-wing windows.

Camera: From a table in a dockside café across the quay road, through
the window glass: faint reflections on the pane, the window frame and
the blurred rim of a cup or a chair back in the near foreground.

Light: November, about 15:22, failing afternoon light: dim, grey and low
in contrast, the first windows lit. Damp and overcast, wet cobbles and
puddles, coal smoke drifting from chimneys.

Scene: The river court’s side door in the board building, a few steps
down to the quay road, the shuttered records-wing windows beside it.

In this frame: a small van at the steps with its rear doors open, a man
in a dark coat coming down with a bundle of big ledgers held together by
a leather strap.

Avoid: colour, grain, borders; legible text, signs or number plates;
flags, insignia or national markings; modern objects; anyone looking at
the camera; a posed or cinematic look.
```

**Street 2 — disputes, edit Street 1** → `disputed-manifests-disputes-street`

```
Same photograph, same viewpoint, framing, light and weather. Change only
this. Instead of: a small van at the steps with its rear doors open, a
man in a dark coat coming down with a bundle of big ledgers held
together by a leather strap. Show: no vehicle; a clerk in a bowler hat
locking the door, a key on a chain in his hand. Everything else stays
exactly as it is.
```

**Aerial 1 — supports, full prompt** → `disputed-manifests-supports-aerial`

```
Vertical black-and-white aerial reconnaissance photograph, looking
straight down from about 9,000 ft over a Central European city, November
1951. North is at the top. Flown 10:30–13:30: low winter sun from the
south, every shadow falling north (towards the top of the frame), long
and soft. Irregular historic street plan: streets at odd angles and
curving, blocks of uneven size, not a grid, not aligned with the frame.
Perimeter blocks round courtyards, slate and tile roofs, some bombed
shells, bare trees. Detail softened by altitude and haze: people are
tiny dots, cars small rectangles, no roof tiles or window panes. About
350 m across. Clean neutral greyscale: no grain, vignette, marks,
borders or text. 1:1 square.

Area: River board and river court: a square pale building with a portico
facing the river, steps down to the water. The river court side of the
board building and its steps to the quay road.

Target: a small van at the court steps, rear doors open, small pale
cases on the pavement beside it.

Keep the target clearly readable and inside the central 70% of the
frame, wherever it naturally falls.

Avoid: oblique view, grid streets, colour, text or markings, modern
roads or cars, cloud over the target.
```

**Aerial 2 — disputes, edit Aerial 1** → `disputed-manifests-disputes-aerial`

```
Same aerial photograph: same area, scale, orientation (north up), sun
and shadows. Change only the target. Instead of: a small van at the
court steps, rear doors open, small pale cases on the pavement beside
it. Show: nothing at the court steps. Everything else stays exactly as
it is.
```

### ★ Berths on the river · `detention-barge`

**Claim:** The east command will take the men detained at the quay to its inland holding centre.
**Place:** QUAY-SHEDS (street) · QUAY-SHEDS (aerial)
**Vantage:** Long lens from a distance, across the basin
**Light:** 05:14, before dawn. Captions: supports 05:14, disputes 06:02.

**Street 1 — supports, full prompt** → `detention-barge-supports-street`

```
Black-and-white surveillance photograph, taken covertly in an occupied
Central European city, November 1951. Clean, sharp, neutral greyscale
with a full range of tones: no grain, no vintage effects, no vignette,
no blown highlights, no border or text. Hurried and handheld: horizon
slightly tilted, framing a little off, something out of focus blocking
one edge. The subject may be small in a wide frame but must be sharp
enough to read full screen. Nobody looks at the camera; faces turned
away, small or under hat brims. 1940s vehicles, period clothes (long
overcoats, felt hats, caps, headscarves), plain uniforms of an
unspecified occupying army. 3:2 landscape.

Place: Quay sheds, weigh-house and repair shop. Long brick warehouses
with sliding timber doors and rails in the cobbles. The customs shed has
big double doors straight onto its own lighter berth. The weigh-house is
a small two-storey building with a squat tower, beside a yard of fuel
drums stacked in rows. The repair shop has a yard gate and a berth along
its wall. The quay shed used to hold detainees is a long blind shed with
one door and a sentry, a barge moored behind it.

Camera: From a long way off, across the basin, with a long lens:
flattened perspective, the subject small in the frame but sharp, a soft
foreground.

Light: November, about 05:14, still dark before dawn: wet streets lit by
sparse street lamps and a few lit windows, deep shadows. Fine drizzle,
wet stone and pavements glistening.

Scene: The long blind quay shed with its single door under a floodlamp,
the barge moored behind it, the quay wet and dark.

In this frame: a canvas-backed lorry at the shed door, a column of men
with bundles walking to its tailboard between guards with rifles.

Avoid: colour, grain, borders; legible text, signs or number plates;
flags, insignia or national markings; modern objects; anyone looking at
the camera; a posed or cinematic look.
```

**Street 2 — disputes, edit Street 1** → `detention-barge-disputes-street`

```
Same photograph, same viewpoint, framing, light and weather. Change only
this. Instead of: a canvas-backed lorry at the shed door, a column of
men with bundles walking to its tailboard between guards with rifles.
Show: no lorry; one sentry in a greatcoat at the shed door, the quay
empty. Everything else stays exactly as it is.
```

**Aerial 1 — supports, full prompt** → `detention-barge-supports-aerial`

```
Vertical black-and-white aerial reconnaissance photograph, looking
straight down from about 9,000 ft over a Central European city, November
1951. North is at the top. Flown 10:30–13:30: low winter sun from the
south, every shadow falling north (towards the top of the frame), long
and soft. Irregular historic street plan: streets at odd angles and
curving, blocks of uneven size, not a grid, not aligned with the frame.
Perimeter blocks round courtyards, slate and tile roofs, some bombed
shells, bare trees. Detail softened by altitude and haze: people are
tiny dots, cars small rectangles, no roof tiles or window panes. About
350 m across. Clean neutral greyscale: no grain, vignette, marks,
borders or text. 1:1 square.

Area: Quay sheds, weigh-house and repair shop: a row of long pitched
roofs along the quay, a yard of drums like a grid of small dots beside a
small tower, berths with barges along the edge. The quay shed and the
barge moored behind it.

Target: two canvas-backed lorries at the shed door and a line of about
twenty dots from the door to the tailboards.

Keep the target clearly readable and inside the central 70% of the
frame, wherever it naturally falls.

Avoid: oblique view, grid streets, colour, text or markings, modern
roads or cars, cloud over the target.
```

**Aerial 2 — disputes, edit Aerial 1** → `detention-barge-disputes-aerial`

```
Same aerial photograph: same area, scale, orientation (north up), sun
and shadows. Change only the target. Instead of: two canvas-backed
lorries at the shed door and a line of about twenty dots from the door
to the tailboards. Show: one dot at the shed door, the barge alongside,
no vehicles. Everything else stays exactly as it is.
```

### The paymaster’s settlement · `paymaster`

**Claim:** The east command will replace the quay paymaster with an officer from its finance branch.
**Place:** QUAY-PAY (street) · QUAY-PAY (aerial)
**Vantage:** Upper window, across the quay road from the pay office
**Light:** 16:32, dusk, lamps coming on. Captions: supports 16:32, disputes 07:30; both images use 16:32 so the pair matches.

**Street 1 — supports, full prompt** → `paymaster-supports-street`

```
Black-and-white surveillance photograph, taken covertly in an occupied
Central European city, November 1951. Clean, sharp, neutral greyscale
with a full range of tones: no grain, no vintage effects, no vignette,
no blown highlights, no border or text. Hurried and handheld: horizon
slightly tilted, framing a little off, something out of focus blocking
one edge. The subject may be small in a wide frame but must be sharp
enough to read full screen. Nobody looks at the camera; faces turned
away, small or under hat brims. 1940s vehicles, period clothes (long
overcoats, felt hats, caps, headscarves), plain uniforms of an
unspecified occupying army. 3:2 landscape.

Place: Pay offices. A squat two-storey brick building on the cobbled
quay road: two barred pay wickets side by side in its long wall (one for
each river command), a front door, a side door, and at one end the
strongroom door behind iron bars with a lamp over it. Rail tracks set in
the cobbles in front; warehouses behind.

Camera: From an upper-floor window across the quay road from the pay
office, looking down at an angle: the window frame and a fold of net
curtain, out of focus, cut one edge.

Light: November, about 16:32, dusk: the last blue-grey light in the sky,
street lamps and windows coming on. Thin fog hanging in the distance,
coal smoke in the air.

Scene: The pay office front door at dusk, the barred windows lit, the
side window of the paymaster’s room beside the door.

In this frame: an elderly man without a hat coming out carrying a desk
clock and a cardboard box, a command car with its driver waiting at the
door.

Avoid: colour, grain, borders; legible text, signs or number plates;
flags, insignia or national markings; modern objects; anyone looking at
the camera; a posed or cinematic look.
```

**Street 2 — disputes, edit Street 1** → `paymaster-disputes-street`

```
Same photograph, same viewpoint, framing, light and weather. Change only
this. Instead of: an elderly man without a hat coming out carrying a
desk clock and a cardboard box, a command car with its driver waiting at
the door. Show: no car; a dockhand with his cap in his hand at the lit
side window, a short line behind him. Everything else stays exactly as
it is.
```

**Aerial 1 — supports, full prompt** → `paymaster-supports-aerial`

```
Vertical black-and-white aerial reconnaissance photograph, looking
straight down from about 9,000 ft over a Central European city, November
1951. North is at the top. Flown 10:30–13:30: low winter sun from the
south, every shadow falling north (towards the top of the frame), long
and soft. Irregular historic street plan: streets at odd angles and
curving, blocks of uneven size, not a grid, not aligned with the frame.
Perimeter blocks round courtyards, slate and tile roofs, some bombed
shells, bare trees. Detail softened by altitude and haze: people are
tiny dots, cars small rectangles, no roof tiles or window panes. About
350 m across. Clean neutral greyscale: no grain, vignette, marks,
borders or text. 1:1 square.

Area: Pay offices: a small flat-roofed block on the quay road, its long
wall facing the road where queues form. The pay office on the quay road.

Target: a command car at the pay office door, a dot leaving on foot with
a bulky object.

Keep the target clearly readable and inside the central 70% of the
frame, wherever it naturally falls.

Avoid: oblique view, grid streets, colour, text or markings, modern
roads or cars, cloud over the target.
```

**Aerial 2 — disputes, edit Aerial 1** → `paymaster-disputes-aerial`

```
Same aerial photograph: same area, scale, orientation (north up), sun
and shadows. Change only the target. Instead of: a command car at the
pay office door, a dot leaving on foot with a bulky object. Show: a
short line of dots at the side window; no vehicle. Everything else stays
exactly as it is.
```

### The upper lock · `lock-keeper`

**Claim:** The east command will dismiss the civilian keeper of the upper lock.
**Place:** QUAY-LOCK (street) · QUAY-LOCK (aerial)
**Vantage:** Long lens from a distance, on the towpath across the lock
**Light:** 10:10, flat overcast midday. Captions: supports 10:10, disputes 07:20; both images use 10:10 so the pair matches.

**Street 1 — supports, full prompt** → `lock-keeper-supports-street`

```
Black-and-white surveillance photograph, taken covertly in an occupied
Central European city, November 1951. Clean, sharp, neutral greyscale
with a full range of tones: no grain, no vintage effects, no vignette,
no blown highlights, no border or text. Hurried and handheld: horizon
slightly tilted, framing a little off, something out of focus blocking
one edge. The subject may be small in a wide frame but must be sharp
enough to read full screen. Nobody looks at the camera; faces turned
away, small or under hat brims. 1940s vehicles, period clothes (long
overcoats, felt hats, caps, headscarves), plain uniforms of an
unspecified occupying army. 3:2 landscape.

Place: Upper lock. Upstream of the quay: a stone lock chamber with
timber mitre gates, long balance beams and a hand winch, and the lock
keeper’s small two-storey brick house with a pantiled roof right beside
the chamber; a towpath on the far side.

Camera: From a long way off, on the towpath across the lock, with a long
lens: flattened perspective, the subject small in the frame but sharp, a
soft foreground.

Light: November, about 10:10, flat overcast daylight, soft and even, no
hard shadows. Just after rain: puddles, dripping eaves, every surface
wet.

Scene: The upper lock: the stone chamber, the timber gates with their
long balance beams and winch, the lock keeper’s brick house right beside
the chamber.

In this frame: a barge moored alongside the lock house, two men carrying
a wardrobe out of the door onto it, a woman in an apron watching,
furniture on the barge deck, and a man in a military cap at the gate
winch.

Avoid: colour, grain, borders; legible text, signs or number plates;
flags, insignia or national markings; modern objects; anyone looking at
the camera; a posed or cinematic look.
```

**Street 2 — disputes, edit Street 1** → `lock-keeper-disputes-street`

```
Same photograph, same viewpoint, framing, light and weather. Change only
this. Instead of: a barge moored alongside the lock house, two men
carrying a wardrobe out of the door onto it, a woman in an apron
watching, furniture on the barge deck, and a man in a military cap at
the gate winch. Show: an old man in a cap and waistcoat at the winch
working a gate open, a barge entering the chamber, no furniture
anywhere. Everything else stays exactly as it is.
```

**Aerial 1 — supports, full prompt** → `lock-keeper-supports-aerial`

```
Vertical black-and-white aerial reconnaissance photograph, looking
straight down from about 9,000 ft over a Central European city, November
1951. North is at the top. Flown 10:30–13:30: low winter sun from the
south, every shadow falling north (towards the top of the frame), long
and soft. Irregular historic street plan: streets at odd angles and
curving, blocks of uneven size, not a grid, not aligned with the frame.
Perimeter blocks round courtyards, slate and tile roofs, some bombed
shells, bare trees. Detail softened by altitude and haze: people are
tiny dots, cars small rectangles, no roof tiles or window panes. About
350 m across. Clean neutral greyscale: no grain, vignette, marks,
borders or text. 1:1 square.

Area: Upper lock: a narrow straight chamber beside the river, the gates
as dark bars across it, a small house at one end. The upper lock and the
lock house.

Target: a barge at the lock house with furniture shapes on its deck, a
dot at the gate winch.

Keep the target clearly readable and inside the central 70% of the
frame, wherever it naturally falls.

Avoid: oblique view, grid streets, colour, text or markings, modern
roads or cars, cloud over the target.
```

**Aerial 2 — disputes, edit Aerial 1** → `lock-keeper-disputes-aerial`

```
Same aerial photograph: same area, scale, orientation (north up), sun
and shadows. Change only the target. Instead of: a barge at the lock
house with furniture shapes on its deck, a dot at the gate winch. Show:
the lower gates open, one barge in the chamber, a single dot at the
winch. Everything else stays exactly as it is.
```

### The sunken lighter · `salvage`

**Claim:** The eastern river command will give the salvage of the sunken grain lighter to a command diving team.
**Place:** QUAY-RIVER (street) · QUAY-RIVER (aerial)
**Vantage:** Rooftop or high landing, the top floor loading door of a riverside warehouse
**Light:** 09:20, flat overcast midday. Captions: supports 09:20, disputes 09:25.

**Street 1 — supports, full prompt** → `salvage-supports-street`

```
Black-and-white surveillance photograph, taken covertly in an occupied
Central European city, November 1951. Clean, sharp, neutral greyscale
with a full range of tones: no grain, no vintage effects, no vignette,
no blown highlights, no border or text. Hurried and handheld: horizon
slightly tilted, framing a little off, something out of focus blocking
one edge. The subject may be small in a wide frame but must be sharp
enough to read full screen. Nobody looks at the camera; faces turned
away, small or under hat brims. 1940s vehicles, period clothes (long
overcoats, felt hats, caps, headscarves), plain uniforms of an
unspecified occupying army. 3:2 landscape.

Place: Berths, moorings and the boom. The working river along the quay:
a floating boom of chained timber baulks across the channel with a brick
winch house on the bank; the ice-breaker’s berth (a stout black-hulled
steamer with a tall funnel); the floating crane, a square pontoon with a
lattice jib; the harbour tug; an engine slip with a slip hut and a slate
duty board on its wall; the fishing berth with small wooden boats;
lighters and barges moored in tiers; a wreck buoy in midstream.

Camera: From the top floor loading door of a riverside warehouse,
looking steeply down: a parapet, chimney or railing out of focus across
one edge or corner.

Light: November, about 09:20, flat overcast daylight, soft and even, no
hard shadows. Damp and overcast, wet cobbles and puddles, coal smoke
drifting from chimneys.

Scene: Midstream, the wreck buoy over the sunken lighter; along the quay
in the foreground the civil salvage barge’s berth.

In this frame: a grey command launch moored at the buoy with a hand pump
on deck, a diver in a round brass helmet on the ladder and men in naval
caps at the pump; the civil salvage barge tied up at the quay with its
derrick lowered.

Avoid: colour, grain, borders; legible text, signs or number plates;
flags, insignia or national markings; modern objects; anyone looking at
the camera; a posed or cinematic look.
```

**Street 2 — disputes, edit Street 1** → `salvage-disputes-street`

```
Same photograph, same viewpoint, framing, light and weather. Change only
this. Instead of: a grey command launch moored at the buoy with a hand
pump on deck, a diver in a round brass helmet on the ladder and men in
naval caps at the pump; the civil salvage barge tied up at the quay with
its derrick lowered. Show: the civil salvage barge moored at the buoy
with its derrick raised, its own diver going over the side, an air hose
paying out; the berth at the quay empty. Everything else stays exactly
as it is.
```

**Aerial 1 — supports, full prompt** → `salvage-supports-aerial`

```
Vertical black-and-white aerial reconnaissance photograph, looking
straight down from about 9,000 ft over a Central European city, November
1951. North is at the top. Flown 10:30–13:30: low winter sun from the
south, every shadow falling north (towards the top of the frame), long
and soft. Irregular historic street plan: streets at odd angles and
curving, blocks of uneven size, not a grid, not aligned with the frame.
Perimeter blocks round courtyards, slate and tile roofs, some bombed
shells, bare trees. Detail softened by altitude and haze: people are
tiny dots, cars small rectangles, no roof tiles or window panes. About
350 m across. Clean neutral greyscale: no grain, vignette, marks,
borders or text. 1:1 square.

Area: Berths, moorings and the boom: the river with berths along one
bank, boats and barges as small dark shapes, the boom a thin line across
the water. The river with the wreck buoy in midstream and the quay
berths.

Target: a grey launch at the wreck buoy with a pump on deck; the salvage
barge at the quay, derrick lowered.

Keep the target clearly readable and inside the central 70% of the
frame, wherever it naturally falls.

Avoid: oblique view, grid streets, colour, text or markings, modern
roads or cars, cloud over the target.
```

**Aerial 2 — disputes, edit Aerial 1** → `salvage-disputes-aerial`

```
Same aerial photograph: same area, scale, orientation (north up), sun
and shadows. Change only the target. Instead of: a grey launch at the
wreck buoy with a pump on deck; the salvage barge at the quay, derrick
lowered. Show: the salvage barge at the wreck buoy, derrick raised, a
patch of white bubbles alongside. Everything else stays exactly as it
is.
```

### The harbour tug · `tug-captain`

**Claim:** The east command will post the master of the harbour tug to the upper river flotilla.
**Place:** QUAY-STAGE (street) · QUAY-STAGE (aerial)
**Vantage:** Café or bar table, in a quayside bar with a steamed-up window
**Light:** 06:34, before dawn. Captions: supports 06:34, disputes 06:35.

**Street 1 — supports, full prompt** → `tug-captain-supports-street`

```
Black-and-white surveillance photograph, taken covertly in an occupied
Central European city, November 1951. Clean, sharp, neutral greyscale
with a full range of tones: no grain, no vintage effects, no vignette,
no blown highlights, no border or text. Hurried and handheld: horizon
slightly tilted, framing a little off, something out of focus blocking
one edge. The subject may be small in a wide frame but must be sharp
enough to read full screen. Nobody looks at the camera; faces turned
away, small or under hat brims. 1940s vehicles, period clothes (long
overcoats, felt hats, caps, headscarves), plain uniforms of an
unspecified occupying army. 3:2 landscape.

Place: Shared landing stage. A long timber pontoon on iron floats moored
along a granite quay wall, reached by two hinged gangways and stone
steps; iron bollards, lamps on posts, a small timber shelter hut with a
stovepipe. Moored alongside: the two exchange launches, grey motor
launches about 15 m long with a small wheelhouse and a stubby funnel.
The river is about 150 m wide, grey and flat, the far bank faint in
mist; cranes and warehouse roofs downstream.

Camera: From a table in a quayside bar with a steamed-up window, through
the window glass: faint reflections on the pane, the window frame and
the blurred rim of a cup or a chair back in the near foreground.

Light: November, about 06:34, still dark before dawn: wet streets lit by
sparse street lamps and a few lit windows, deep shadows. Fine drizzle,
wet stone and pavements glistening.

Scene: The landing stage before dawn under its lamps, the harbour tug at
its berth beyond.

In this frame: a man in a master’s cap carrying a sea bag aboard an
upriver launch, a woman in a shawl on the stage, the tug beyond cold
with no smoke.

Avoid: colour, grain, borders; legible text, signs or number plates;
flags, insignia or national markings; modern objects; anyone looking at
the camera; a posed or cinematic look.
```

**Street 2 — disputes, edit Street 1** → `tug-captain-disputes-street`

```
Same photograph, same viewpoint, framing, light and weather. Change only
this. Instead of: a man in a master’s cap carrying a sea bag aboard an
upriver launch, a woman in a shawl on the stage, the tug beyond cold
with no smoke. Show: no launch boarding; the harbour tug with steam up,
smoke from its funnel and a man in a master’s cap in its lit wheelhouse.
Everything else stays exactly as it is.
```

**Aerial 1 — supports, full prompt** → `tug-captain-supports-aerial`

```
Vertical black-and-white aerial reconnaissance photograph, looking
straight down from about 9,000 ft over a Central European city, November
1951. North is at the top. Flown 10:30–13:30: low winter sun from the
south, every shadow falling north (towards the top of the frame), long
and soft. Irregular historic street plan: streets at odd angles and
curving, blocks of uneven size, not a grid, not aligned with the frame.
Perimeter blocks round courtyards, slate and tile roofs, some bombed
shells, bare trees. Detail softened by altitude and haze: people are
tiny dots, cars small rectangles, no roof tiles or window panes. About
350 m across. Clean neutral greyscale: no grain, vignette, marks,
borders or text. 1:1 square.

Area: Shared landing stage: a thin pale strip of pontoon along the dark
quay wall, two small grey hulls alongside, the wide river taking up part
of the frame. The landing stage and the tug berth beside it.

Target: a launch leaving the stage upstream, the tug at its berth
without smoke.

Keep the target clearly readable and inside the central 70% of the
frame, wherever it naturally falls.

Avoid: oblique view, grid streets, colour, text or markings, modern
roads or cars, cloud over the target.
```

**Aerial 2 — disputes, edit Aerial 1** → `tug-captain-disputes-aerial`

```
Same aerial photograph: same area, scale, orientation (north up), sun
and shadows. Change only the target. Instead of: a launch leaving the
stage upstream, the tug at its berth without smoke. Show: the tug under
way in midstream with a lighter in tow, smoke trailing. Everything else
stays exactly as it is.
```

### The cashier who came back · `returned-cashier`

**Claim:** The east command will take back the cashier who returned from the western sector.
**Place:** QUAY-PAY (street) · QUAY-PAY (aerial)
**Vantage:** Doorway or arch, a warehouse doorway across the quay road
**Light:** 06:43, before dawn. Captions: supports 06:43, disputes 06:35.
**Note:** The disputes captions are at the labour exchange; the pair stays at the pay office and shows the second wicket dark.

**Street 1 — supports, full prompt** → `returned-cashier-supports-street`

```
Black-and-white surveillance photograph, taken covertly in an occupied
Central European city, November 1951. Clean, sharp, neutral greyscale
with a full range of tones: no grain, no vintage effects, no vignette,
no blown highlights, no border or text. Hurried and handheld: horizon
slightly tilted, framing a little off, something out of focus blocking
one edge. The subject may be small in a wide frame but must be sharp
enough to read full screen. Nobody looks at the camera; faces turned
away, small or under hat brims. 1940s vehicles, period clothes (long
overcoats, felt hats, caps, headscarves), plain uniforms of an
unspecified occupying army. 3:2 landscape.

Place: Pay offices. A squat two-storey brick building on the cobbled
quay road: two barred pay wickets side by side in its long wall (one for
each river command), a front door, a side door, and at one end the
strongroom door behind iron bars with a lamp over it. Rail tracks set in
the cobbles in front; warehouses behind.

Camera: From the shadow of a warehouse doorway across the quay road: the
dark stone or timber jamb fills one edge, out of focus.

Light: November, about 06:43, still dark before dawn: wet streets lit by
sparse street lamps and a few lit windows, deep shadows. Thin fog
hanging in the distance, coal smoke in the air.

Scene: The pay office’s long wall before dawn under a lamp: the side
door and the two barred pay wickets.

In this frame: a man in an overcoat being let in at the side door by a
clerk who hands him a key, and the second wicket’s shutter going up,
lit.

Avoid: colour, grain, borders; legible text, signs or number plates;
flags, insignia or national markings; modern objects; anyone looking at
the camera; a posed or cinematic look.
```

**Street 2 — disputes, edit Street 1** → `returned-cashier-disputes-street`

```
Same photograph, same viewpoint, framing, light and weather. Change only
this. Instead of: a man in an overcoat being let in at the side door by
a clerk who hands him a key, and the second wicket’s shutter going up,
lit. Show: the side door shut, the second wicket dark and shuttered,
only the first wicket lit with a few men at it. Everything else stays
exactly as it is.
```

**Aerial 1 — supports, full prompt** → `returned-cashier-supports-aerial`

```
Vertical black-and-white aerial reconnaissance photograph, looking
straight down from about 9,000 ft over a Central European city, November
1951. North is at the top. Flown 10:30–13:30: low winter sun from the
south, every shadow falling north (towards the top of the frame), long
and soft. Irregular historic street plan: streets at odd angles and
curving, blocks of uneven size, not a grid, not aligned with the frame.
Perimeter blocks round courtyards, slate and tile roofs, some bombed
shells, bare trees. Detail softened by altitude and haze: people are
tiny dots, cars small rectangles, no roof tiles or window panes. About
350 m across. Clean neutral greyscale: no grain, vignette, marks,
borders or text. 1:1 square.

Area: Pay offices: a small flat-roofed block on the quay road, its long
wall facing the road where queues form. The pay office wall with its two
wickets.

Target: two lines of dots, one at each wicket.

Keep the target clearly readable and inside the central 70% of the
frame, wherever it naturally falls.

Avoid: oblique view, grid streets, colour, text or markings, modern
roads or cars, cloud over the target.
```

**Aerial 2 — disputes, edit Aerial 1** → `returned-cashier-disputes-aerial`

```
Same aerial photograph: same area, scale, orientation (north up), sun
and shadows. Change only the target. Instead of: two lines of dots, one
at each wicket. Show: a single line of dots at one wicket. Everything
else stays exactly as it is.
```

### The ice-breaker · `icebreaker`

**Claim:** The eastern river command will take the ice-breaker upriver before the freeze.
**Place:** QUAY-RIVER (street) · QUAY-RIVER (aerial)
**Vantage:** Long lens from a distance, on the far bank of the river
**Light:** 05:50, before dawn. Captions: supports 05:50, disputes 12:00; both images use 05:50 so the pair matches.

**Street 1 — supports, full prompt** → `icebreaker-supports-street`

```
Black-and-white surveillance photograph, taken covertly in an occupied
Central European city, November 1951. Clean, sharp, neutral greyscale
with a full range of tones: no grain, no vintage effects, no vignette,
no blown highlights, no border or text. Hurried and handheld: horizon
slightly tilted, framing a little off, something out of focus blocking
one edge. The subject may be small in a wide frame but must be sharp
enough to read full screen. Nobody looks at the camera; faces turned
away, small or under hat brims. 1940s vehicles, period clothes (long
overcoats, felt hats, caps, headscarves), plain uniforms of an
unspecified occupying army. 3:2 landscape.

Place: Berths, moorings and the boom. The working river along the quay:
a floating boom of chained timber baulks across the channel with a brick
winch house on the bank; the ice-breaker’s berth (a stout black-hulled
steamer with a tall funnel); the floating crane, a square pontoon with a
lattice jib; the harbour tug; an engine slip with a slip hut and a slate
duty board on its wall; the fishing berth with small wooden boats;
lighters and barges moored in tiers; a wreck buoy in midstream.

Camera: From a long way off, on the far bank of the river, with a long
lens: flattened perspective, the subject small in the frame but sharp, a
soft foreground.

Light: November, about 05:50, still dark before dawn: wet streets lit by
sparse street lamps and a few lit windows, deep shadows. Just after
rain: puddles, dripping eaves, every surface wet.

Scene: The ice-breaker’s berth along the quay before dawn: a stout
black-hulled steamer with a tall funnel, lamps on the quay.

In this frame: thick smoke at the funnel, the crew’s kit bags lashed on
deck under a tarpaulin, men casting off the warps.

Avoid: colour, grain, borders; legible text, signs or number plates;
flags, insignia or national markings; modern objects; anyone looking at
the camera; a posed or cinematic look.
```

**Street 2 — disputes, edit Street 1** → `icebreaker-disputes-street`

```
Same photograph, same viewpoint, framing, light and weather. Change only
this. Instead of: thick smoke at the funnel, the crew’s kit bags lashed
on deck under a tarpaulin, men casting off the warps. Show: a thin trail
of smoke from the funnel, the warps doubled to the bollards, a watchman
at a glowing brazier on deck. Everything else stays exactly as it is.
```

**Aerial 1 — supports, full prompt** → `icebreaker-supports-aerial`

```
Vertical black-and-white aerial reconnaissance photograph, looking
straight down from about 9,000 ft over a Central European city, November
1951. North is at the top. Flown 10:30–13:30: low winter sun from the
south, every shadow falling north (towards the top of the frame), long
and soft. Irregular historic street plan: streets at odd angles and
curving, blocks of uneven size, not a grid, not aligned with the frame.
Perimeter blocks round courtyards, slate and tile roofs, some bombed
shells, bare trees. Detail softened by altitude and haze: people are
tiny dots, cars small rectangles, no roof tiles or window panes. About
350 m across. Clean neutral greyscale: no grain, vignette, marks,
borders or text. 1:1 square.

Area: Berths, moorings and the boom: the river with berths along one
bank, boats and barges as small dark shapes, the boom a thin line across
the water. The ice-breaker berth on the quay.

Target: the berth empty, a fading wake curving away upstream.

Keep the target clearly readable and inside the central 70% of the
frame, wherever it naturally falls.

Avoid: oblique view, grid streets, colour, text or markings, modern
roads or cars, cloud over the target.
```

**Aerial 2 — disputes, edit Aerial 1** → `icebreaker-disputes-aerial`

```
Same aerial photograph: same area, scale, orientation (north up), sun
and shadows. Change only the target. Instead of: the berth empty, a
fading wake curving away upstream. Show: the ice-breaker at its berth
with doubled warps and a thin trail of smoke. Everything else stays
exactly as it is.
```

### The floating crane · `pontoon-crane`

**Claim:** The eastern river command will tow the floating crane to the inland harbour.
**Place:** QUAY-RIVER (street) · QUAY-RIVER (aerial)
**Vantage:** Tram or bus window, a tram crossing the river bridge upstream
**Light:** 07:15, grey early morning. Captions: supports 07:15, disputes 10:00; both images use 07:15 so the pair matches.

**Street 1 — supports, full prompt** → `pontoon-crane-supports-street`

```
Black-and-white surveillance photograph, taken covertly in an occupied
Central European city, November 1951. Clean, sharp, neutral greyscale
with a full range of tones: no grain, no vintage effects, no vignette,
no blown highlights, no border or text. Hurried and handheld: horizon
slightly tilted, framing a little off, something out of focus blocking
one edge. The subject may be small in a wide frame but must be sharp
enough to read full screen. Nobody looks at the camera; faces turned
away, small or under hat brims. 1940s vehicles, period clothes (long
overcoats, felt hats, caps, headscarves), plain uniforms of an
unspecified occupying army. 3:2 landscape.

Place: Berths, moorings and the boom. The working river along the quay:
a floating boom of chained timber baulks across the channel with a brick
winch house on the bank; the ice-breaker’s berth (a stout black-hulled
steamer with a tall funnel); the floating crane, a square pontoon with a
lattice jib; the harbour tug; an engine slip with a slip hut and a slate
duty board on its wall; the fishing berth with small wooden boats;
lighters and barges moored in tiers; a wreck buoy in midstream.

Camera: Through the window of a tram crossing the river bridge upstream:
the window frame and a passenger’s blurred shoulder or hat at one edge.

Light: November, about 07:15, grey early morning just after first light:
dim, cold and flat, some lamps and windows still lit. Damp and overcast,
wet cobbles and puddles, coal smoke drifting from chimneys.

Scene: The floating crane’s berth along the quay, a square pontoon with
a lattice jib, coal barges moored nearby.

In this frame: two tugs alongside the crane, its jib lowered and lashed
down, the tow lines taut.

Avoid: colour, grain, borders; legible text, signs or number plates;
flags, insignia or national markings; modern objects; anyone looking at
the camera; a posed or cinematic look.
```

**Street 2 — disputes, edit Street 1** → `pontoon-crane-disputes-street`

```
Same photograph, same viewpoint, framing, light and weather. Change only
this. Instead of: two tugs alongside the crane, its jib lowered and
lashed down, the tow lines taut. Show: the crane’s jib swung out over a
loaded coal barge, a grab full of coal hanging from it. Everything else
stays exactly as it is.
```

**Aerial 1 — supports, full prompt** → `pontoon-crane-supports-aerial`

```
Vertical black-and-white aerial reconnaissance photograph, looking
straight down from about 9,000 ft over a Central European city, November
1951. North is at the top. Flown 10:30–13:30: low winter sun from the
south, every shadow falling north (towards the top of the frame), long
and soft. Irregular historic street plan: streets at odd angles and
curving, blocks of uneven size, not a grid, not aligned with the frame.
Perimeter blocks round courtyards, slate and tile roofs, some bombed
shells, bare trees. Detail softened by altitude and haze: people are
tiny dots, cars small rectangles, no roof tiles or window panes. About
350 m across. Clean neutral greyscale: no grain, vignette, marks,
borders or text. 1:1 square.

Area: Berths, moorings and the boom: the river with berths along one
bank, boats and barges as small dark shapes, the boom a thin line across
the water. The floating crane’s berth.

Target: the crane under tow by two tugs just off its berth, jib lowered.

Keep the target clearly readable and inside the central 70% of the
frame, wherever it naturally falls.

Avoid: oblique view, grid streets, colour, text or markings, modern
roads or cars, cloud over the target.
```

**Aerial 2 — disputes, edit Aerial 1** → `pontoon-crane-disputes-aerial`

```
Same aerial photograph: same area, scale, orientation (north up), sun
and shadows. Change only the target. Instead of: the crane under tow by
two tugs just off its berth, jib lowered. Show: the crane at its berth
with its jib over a loaded barge. Everything else stays exactly as it
is.
```

### The impounded tobacco · `tobacco`

**Claim:** The east command will ship the impounded tobacco from the customs shed to its own depot.
**Place:** QUAY-SHEDS (street) · QUAY-SHEDS (aerial)
**Vantage:** Behind street furniture, a capstan and bollards on the quay
**Light:** 13:10, flat overcast midday. Captions: supports 13:10, disputes 09:00.

**Street 1 — supports, full prompt** → `tobacco-supports-street`

```
Black-and-white surveillance photograph, taken covertly in an occupied
Central European city, November 1951. Clean, sharp, neutral greyscale
with a full range of tones: no grain, no vintage effects, no vignette,
no blown highlights, no border or text. Hurried and handheld: horizon
slightly tilted, framing a little off, something out of focus blocking
one edge. The subject may be small in a wide frame but must be sharp
enough to read full screen. Nobody looks at the camera; faces turned
away, small or under hat brims. 1940s vehicles, period clothes (long
overcoats, felt hats, caps, headscarves), plain uniforms of an
unspecified occupying army. 3:2 landscape.

Place: Quay sheds, weigh-house and repair shop. Long brick warehouses
with sliding timber doors and rails in the cobbles. The customs shed has
big double doors straight onto its own lighter berth. The weigh-house is
a small two-storey building with a squat tower, beside a yard of fuel
drums stacked in rows. The repair shop has a yard gate and a berth along
its wall. The quay shed used to hold detainees is a long blind shed with
one door and a sentry, a barge moored behind it.

Camera: At street level, from behind a capstan and bollards on the quay:
its side, out of focus, fills one edge of the frame.

Light: November, about 13:10, flat overcast daylight, soft and even, no
hard shadows. Fine drizzle, wet stone and pavements glistening.

Scene: The customs shed’s big double doors onto its own lighter berth.

In this frame: the doors open, lightermen pushing a handcart of bales
towards a lighter that sits low with bales on deck, a guard in a
greatcoat with a rifle watching.

Avoid: colour, grain, borders; legible text, signs or number plates;
flags, insignia or national markings; modern objects; anyone looking at
the camera; a posed or cinematic look.
```

**Street 2 — disputes, edit Street 1** → `tobacco-disputes-street`

```
Same photograph, same viewpoint, framing, light and weather. Change only
this. Instead of: the doors open, lightermen pushing a handcart of bales
towards a lighter that sits low with bales on deck, a guard in a
greatcoat with a rifle watching. Show: the doors shut with a padlock, an
empty lighter alongside, lightermen sitting on the bollards with their
hands in their pockets. Everything else stays exactly as it is.
```

**Aerial 1 — supports, full prompt** → `tobacco-supports-aerial`

```
Vertical black-and-white aerial reconnaissance photograph, looking
straight down from about 9,000 ft over a Central European city, November
1951. North is at the top. Flown 10:30–13:30: low winter sun from the
south, every shadow falling north (towards the top of the frame), long
and soft. Irregular historic street plan: streets at odd angles and
curving, blocks of uneven size, not a grid, not aligned with the frame.
Perimeter blocks round courtyards, slate and tile roofs, some bombed
shells, bare trees. Detail softened by altitude and haze: people are
tiny dots, cars small rectangles, no roof tiles or window panes. About
350 m across. Clean neutral greyscale: no grain, vignette, marks,
borders or text. 1:1 square.

Area: Quay sheds, weigh-house and repair shop: a row of long pitched
roofs along the quay, a yard of drums like a grid of small dots beside a
small tower, berths with barges along the edge. The customs shed and its
lighter berth.

Target: a lighter at the customs berth stacked with bales, the shed
doors open.

Keep the target clearly readable and inside the central 70% of the
frame, wherever it naturally falls.

Avoid: oblique view, grid streets, colour, text or markings, modern
roads or cars, cloud over the target.
```

**Aerial 2 — disputes, edit Aerial 1** → `tobacco-disputes-aerial`

```
Same aerial photograph: same area, scale, orientation (north up), sun
and shadows. Change only the target. Instead of: a lighter at the
customs berth stacked with bales, the shed doors open. Show: the shed
doors closed, an empty lighter, a group of dots idle on the quay.
Everything else stays exactly as it is.
```

### The seized fishing boats · `fishing-boats`

**Claim:** The east command will move the seized fishing boats from North Quay to the naval basin.
**Place:** QUAY-RIVER (street) · QUAY-RIVER (aerial)
**Vantage:** Parked car, on the quay road, through the side window
**Light:** 08:12, grey early morning. Captions: supports 08:12, disputes 12:00; both images use 08:12 so the pair matches.

**Street 1 — supports, full prompt** → `fishing-boats-supports-street`

```
Black-and-white surveillance photograph, taken covertly in an occupied
Central European city, November 1951. Clean, sharp, neutral greyscale
with a full range of tones: no grain, no vintage effects, no vignette,
no blown highlights, no border or text. Hurried and handheld: horizon
slightly tilted, framing a little off, something out of focus blocking
one edge. The subject may be small in a wide frame but must be sharp
enough to read full screen. Nobody looks at the camera; faces turned
away, small or under hat brims. 1940s vehicles, period clothes (long
overcoats, felt hats, caps, headscarves), plain uniforms of an
unspecified occupying army. 3:2 landscape.

Place: Berths, moorings and the boom. The working river along the quay:
a floating boom of chained timber baulks across the channel with a brick
winch house on the bank; the ice-breaker’s berth (a stout black-hulled
steamer with a tall funnel); the floating crane, a square pontoon with a
lattice jib; the harbour tug; an engine slip with a slip hut and a slate
duty board on its wall; the fishing berth with small wooden boats;
lighters and barges moored in tiers; a wreck buoy in midstream.

Camera: From inside a parked car on the quay road, through the side
window: the car’s dark door pillar or windscreen frame cuts across one
edge, out of focus, a few raindrops on the glass.

Light: November, about 08:12, grey early morning just after first light:
dim, cold and flat, some lamps and windows still lit. Thin fog hanging
in the distance, coal smoke in the air.

Scene: The fishing berth: a stone quay edge with small wooden fishing
boats.

In this frame: a grey naval launch at the berth and sailors aboard the
small boats roping them in a line astern of it.

Avoid: colour, grain, borders; legible text, signs or number plates;
flags, insignia or national markings; modern objects; anyone looking at
the camera; a posed or cinematic look.
```

**Street 2 — disputes, edit Street 1** → `fishing-boats-disputes-street`

```
Same photograph, same viewpoint, framing, light and weather. Change only
this. Instead of: a grey naval launch at the berth and sailors aboard
the small boats roping them in a line astern of it. Show: eleven small
boats moored side by side, nets spread on the quay, an old watchman at a
brazier on the stage. Everything else stays exactly as it is.
```

**Aerial 1 — supports, full prompt** → `fishing-boats-supports-aerial`

```
Vertical black-and-white aerial reconnaissance photograph, looking
straight down from about 9,000 ft over a Central European city, November
1951. North is at the top. Flown 10:30–13:30: low winter sun from the
south, every shadow falling north (towards the top of the frame), long
and soft. Irregular historic street plan: streets at odd angles and
curving, blocks of uneven size, not a grid, not aligned with the frame.
Perimeter blocks round courtyards, slate and tile roofs, some bombed
shells, bare trees. Detail softened by altitude and haze: people are
tiny dots, cars small rectangles, no roof tiles or window panes. About
350 m across. Clean neutral greyscale: no grain, vignette, marks,
borders or text. 1:1 square.

Area: Berths, moorings and the boom: the river with berths along one
bank, boats and barges as small dark shapes, the boom a thin line across
the water. The fishing berth.

Target: the boats roped in a line astern of a launch moving away
downstream, the berth emptying.

Keep the target clearly readable and inside the central 70% of the
frame, wherever it naturally falls.

Avoid: oblique view, grid streets, colour, text or markings, modern
roads or cars, cloud over the target.
```

**Aerial 2 — disputes, edit Aerial 1** → `fishing-boats-disputes-aerial`

```
Same aerial photograph: same area, scale, orientation (north up), sun
and shadows. Change only the target. Instead of: the boats roped in a
line astern of a launch moving away downstream, the berth emptying.
Show: eleven small boats at the berth, nets spread pale on the quay.
Everything else stays exactly as it is.
```

### The boom at night · `grain-lighters`

**Claim:** The east command will let the western grain lighters through the boom at North Quay.
**Place:** QUAY-RIVER (street) · QUAY-RIVER (aerial)
**Vantage:** Upper window, of a riverside warehouse above the boom
**Light:** 19:10, night under lamps. Captions: supports 19:10, disputes 21:00.

**Street 1 — supports, full prompt** → `grain-lighters-supports-street`

```
Black-and-white surveillance photograph, taken covertly in an occupied
Central European city, November 1951. Clean, sharp, neutral greyscale
with a full range of tones: no grain, no vintage effects, no vignette,
no blown highlights, no border or text. Hurried and handheld: horizon
slightly tilted, framing a little off, something out of focus blocking
one edge. The subject may be small in a wide frame but must be sharp
enough to read full screen. Nobody looks at the camera; faces turned
away, small or under hat brims. 1940s vehicles, period clothes (long
overcoats, felt hats, caps, headscarves), plain uniforms of an
unspecified occupying army. 3:2 landscape.

Place: Berths, moorings and the boom. The working river along the quay:
a floating boom of chained timber baulks across the channel with a brick
winch house on the bank; the ice-breaker’s berth (a stout black-hulled
steamer with a tall funnel); the floating crane, a square pontoon with a
lattice jib; the harbour tug; an engine slip with a slip hut and a slate
duty board on its wall; the fishing berth with small wooden boats;
lighters and barges moored in tiers; a wreck buoy in midstream.

Camera: From an upper-floor window of a riverside warehouse above the
boom, looking down at an angle: the window frame and a fold of net
curtain, out of focus, cut one edge.

Light: November, about 19:10, night: dark, lit by street lamps, lit
windows and vehicle lamps, wet surfaces reflecting them. Just after
rain: puddles, dripping eaves, every surface wet.

Scene: The boom across the channel at night, the brick winch house on
the bank with a lamp, black water.

In this frame: the boom swung open and the first loaded grain lighter
passing through with a lamp at its bow, more lights waiting below.

Avoid: colour, grain, borders; legible text, signs or number plates;
flags, insignia or national markings; modern objects; anyone looking at
the camera; a posed or cinematic look.
```

**Street 2 — disputes, edit Street 1** → `grain-lighters-disputes-street`

```
Same photograph, same viewpoint, framing, light and weather. Change only
this. Instead of: the boom swung open and the first loaded grain lighter
passing through with a lamp at its bow, more lights waiting below. Show:
the boom shut across the channel with its chain taut, the winch house
dark, no vessels and no lights below it. Everything else stays exactly
as it is.
```

**Aerial 1 — supports, full prompt** → `grain-lighters-supports-aerial`

```
Vertical black-and-white aerial reconnaissance photograph, looking
straight down from about 9,000 ft over a Central European city, November
1951. North is at the top. Flown 10:30–13:30: low winter sun from the
south, every shadow falling north (towards the top of the frame), long
and soft. Irregular historic street plan: streets at odd angles and
curving, blocks of uneven size, not a grid, not aligned with the frame.
Perimeter blocks round courtyards, slate and tile roofs, some bombed
shells, bare trees. Detail softened by altitude and haze: people are
tiny dots, cars small rectangles, no roof tiles or window panes. About
350 m across. Clean neutral greyscale: no grain, vignette, marks,
borders or text. 1:1 square.

Area: Berths, moorings and the boom: the river with berths along one
bank, boats and barges as small dark shapes, the boom a thin line across
the water. The boom across the channel and the water on either side.

Target: a line of loaded lighters moored above the boom.

Keep the target clearly readable and inside the central 70% of the
frame, wherever it naturally falls.

Avoid: oblique view, grid streets, colour, text or markings, modern
roads or cars, cloud over the target.
```

**Aerial 2 — disputes, edit Aerial 1** → `grain-lighters-disputes-aerial`

```
Same aerial photograph: same area, scale, orientation (north up), sun
and shadows. Change only the target. Instead of: a line of loaded
lighters moored above the boom. Show: the boom closed across the
channel, nothing moored on either side. Everything else stays exactly as
it is.
```

## Rosenfeld

### ★ House six · `housekeeper`

**Claim:** The east command will clear the local staff out of house six.
**Place:** ROS-HOUSES (street) · ROS-HOUSES (aerial)
**Vantage:** Doorway or arch, a garden doorway further up the rear lane
**Light:** 14:03, failing afternoon light. Captions: supports 14:03, disputes 07:16; both images use 14:03 so the pair matches.

**Street 1 — supports, full prompt** → `housekeeper-supports-street`

```
Black-and-white surveillance photograph, taken covertly in an occupied
Central European city, November 1951. Clean, sharp, neutral greyscale
with a full range of tones: no grain, no vintage effects, no vignette,
no blown highlights, no border or text. Hurried and handheld: horizon
slightly tilted, framing a little off, something out of focus blocking
one edge. The subject may be small in a wide frame but must be sharp
enough to read full screen. Nobody looks at the camera; faces turned
away, small or under hat brims. 1940s vehicles, period clothes (long
overcoats, felt hats, caps, headscarves), plain uniforms of an
unspecified occupying army. 3:2 landscape.

Place: Requisitioned houses and rear lane. A row of large detached
villas of about 1905 on the slope above the square: rendered walls,
steep tiled roofs with gables, verandas, gravel drives between stone
gateposts, porches with steps. Behind them a rear lane of high rendered
walls with plain timber kitchen gates, drying yards with washing lines,
and area steps behind iron railings down to the cellars, with coal
chutes. One villa serves as the delegation nursery, one as the
convalescent house.

Camera: From the shadow of a garden doorway further up the rear lane:
the dark stone or timber jamb fills one edge, out of focus.

Light: November, about 14:03, failing afternoon light: dim, grey and low
in contrast, the first windows lit. Damp and overcast, wet cobbles and
puddles, coal smoke drifting from chimneys.

Scene: The rear lane behind the villas: a high rendered wall with the
plain timber kitchen gate of house six, washing lines just visible over
the wall, the lane running away past it.

In this frame: the gate open and a woman carrying a bundle and a pair of
shoes in her hand stepping out into the lane, five more women with
bundles behind her, a guard in a greatcoat holding the gate.

Avoid: colour, grain, borders; legible text, signs or number plates;
flags, insignia or national markings; modern objects; anyone looking at
the camera; a posed or cinematic look.
```

**Street 2 — disputes, edit Street 1** → `housekeeper-disputes-street`

```
Same photograph, same viewpoint, framing, light and weather. Change only
this. Instead of: the gate open and a woman carrying a bundle and a pair
of shoes in her hand stepping out into the lane, five more women with
bundles behind her, a guard in a greatcoat holding the gate. Show: the
gate open and a baker’s boy with a handcart of loaves handing bread to a
stout cook in an apron; sheets on the line over the wall. Everything
else stays exactly as it is.
```

**Aerial 1 — supports, full prompt** → `housekeeper-supports-aerial`

```
Vertical black-and-white aerial reconnaissance photograph, looking
straight down from about 9,000 ft over a Central European city, November
1951. North is at the top. Flown 10:30–13:30: low winter sun from the
south, every shadow falling north (towards the top of the frame), long
and soft. Irregular historic street plan: streets at odd angles and
curving, blocks of uneven size, not a grid, not aligned with the frame.
Perimeter blocks round courtyards, slate and tile roofs, some bombed
shells, bare trees. Detail softened by altitude and haze: people are
tiny dots, cars small rectangles, no roof tiles or window panes. About
350 m across. Clean neutral greyscale: no grain, vignette, marks,
borders or text. 1:1 square.

Area: Requisitioned houses and rear lane: large separate villas in
gardens on a slope, gravel drives pale, a narrow lane behind them, the
square below. House six, its rear court and the lane behind it.

Target: six dots in the lane moving away from the kitchen gate, one dot
standing at the gate.

Keep the target clearly readable and inside the central 70% of the
frame, wherever it naturally falls.

Avoid: oblique view, grid streets, colour, text or markings, modern
roads or cars, cloud over the target.
```

**Aerial 2 — disputes, edit Aerial 1** → `housekeeper-disputes-aerial`

```
Same aerial photograph: same area, scale, orientation (north up), sun
and shadows. Change only the target. Instead of: six dots in the lane
moving away from the kitchen gate, one dot standing at the gate. Show:
washing lines full in the rear court and a handcart at the kitchen gate;
the lane empty. Everything else stays exactly as it is.
```

### ★ A dining room in Rosenfeld · `dining`

**Claim:** The eastern delegation will receive the western commissioners in Rosenfeld.
**Place:** ROS-VILLA (street) · ROS-VILLA (aerial)
**Vantage:** Upper window, of the lodgings across the square
**Light:** 13:00, flat overcast midday.

**Street 1 — supports, full prompt** → `dining-supports-street`

```
Black-and-white surveillance photograph, taken covertly in an occupied
Central European city, November 1951. Clean, sharp, neutral greyscale
with a full range of tones: no grain, no vintage effects, no vignette,
no blown highlights, no border or text. Hurried and handheld: horizon
slightly tilted, framing a little off, something out of focus blocking
one edge. The subject may be small in a wide frame but must be sharp
enough to read full screen. Nobody looks at the camera; faces turned
away, small or under hat brims. 1940s vehicles, period clothes (long
overcoats, felt hats, caps, headscarves), plain uniforms of an
unspecified occupying army. 3:2 landscape.

Place: The Rosenfeld house. The largest villa, at the head of the
square: three storeys, a terrace with a stone balustrade, tall shuttered
windows, a curving gravel drive up to the front door, and a striped
barrier pole where the drive meets the square.

Camera: From an upper-floor window of the lodgings across the square,
looking down at an angle: the window frame and a fold of net curtain,
out of focus, cut one edge.

Light: November, about 13:00, flat overcast daylight, soft and even, no
hard shadows. Fine drizzle, wet stone and pavements glistening.

Scene: The striped barrier at the head of the square and the curving
gravel drive up to the Rosenfeld house, its terrace and front door.

In this frame: the barrier up and a large black car with small plain
pennants on its wings turning in, a second car already at the door where
a steward in a white jacket waits.

Avoid: colour, grain, borders; legible text, signs or number plates;
flags, insignia or national markings; modern objects; anyone looking at
the camera; a posed or cinematic look.
```

**Street 2 — disputes, edit Street 1** → `dining-disputes-street`

```
Same photograph, same viewpoint, framing, light and weather. Change only
this. Instead of: the barrier up and a large black car with small plain
pennants on its wings turning in, a second car already at the door where
a steward in a white jacket waits. Show: the barrier down, the drive
empty, the house’s shutters closed and the terrace chairs stacked.
Everything else stays exactly as it is.
```

**Aerial 1 — supports, full prompt** → `dining-supports-aerial`

```
Vertical black-and-white aerial reconnaissance photograph, looking
straight down from about 9,000 ft over a Central European city, November
1951. North is at the top. Flown 10:30–13:30: low winter sun from the
south, every shadow falling north (towards the top of the frame), long
and soft. Irregular historic street plan: streets at odd angles and
curving, blocks of uneven size, not a grid, not aligned with the frame.
Perimeter blocks round courtyards, slate and tile roofs, some bombed
shells, bare trees. Detail softened by altitude and haze: people are
tiny dots, cars small rectangles, no roof tiles or window panes. About
350 m across. Clean neutral greyscale: no grain, vignette, marks,
borders or text. 1:1 square.

Area: The Rosenfeld house: the biggest house at the top of the square, a
curved pale drive and a terrace on its garden side. The Rosenfeld house,
its drive and terrace, and the barrier where the drive meets the square.

Target: three cars on the drive, the barrier open.

Keep the target clearly readable and inside the central 70% of the
frame, wherever it naturally falls.

Avoid: oblique view, grid streets, colour, text or markings, modern
roads or cars, cloud over the target.
```

**Aerial 2 — disputes, edit Aerial 1** → `dining-disputes-aerial`

```
Same aerial photograph: same area, scale, orientation (north up), sun
and shadows. Change only the target. Instead of: three cars on the
drive, the barrier open. Show: the drive empty, the terrace chairs
stacked in a corner. Everything else stays exactly as it is.
```

### ★ The surveyor’s family · `family`

**Claim:** The eastern housing office will release the surveyor’s family to join him in the west.
**Place:** ROS-LODGINGS (street) · ROS-LODGINGS (aerial)
**Vantage:** Parked car, across the street, through the side window
**Light:** 08:12, grey early morning.

**Street 1 — supports, full prompt** → `family-supports-street`

```
Black-and-white surveillance photograph, taken covertly in an occupied
Central European city, November 1951. Clean, sharp, neutral greyscale
with a full range of tones: no grain, no vintage effects, no vignette,
no blown highlights, no border or text. Hurried and handheld: horizon
slightly tilted, framing a little off, something out of focus blocking
one edge. The subject may be small in a wide frame but must be sharp
enough to read full screen. Nobody looks at the camera; faces turned
away, small or under hat brims. 1940s vehicles, period clothes (long
overcoats, felt hats, caps, headscarves), plain uniforms of an
unspecified occupying army. 3:2 landscape.

Place: Lodgings. Plain three-storey tenements on the corner of the
square and the streets off it: rendered fronts, a street door with a
lamp bracket, curtained windows; narrow pavements.

Camera: From inside a parked car across the street, through the side
window: the car’s dark door pillar or windscreen frame cuts across one
edge, out of focus, a few raindrops on the glass.

Light: November, about 08:12, grey early morning just after first light:
dim, cold and flat, some lamps and windows still lit. Thin fog hanging
in the distance, coal smoke in the air.

Scene: The street door of a plain tenement on the corner of the square,
a lamp still lit over it, the pavement wet.

In this frame: an official black car at the kerb with suitcases on its
roof rack, a boy and a girl in buttoned coats each carrying a case
towards it, a woman behind them with a rolled eiderdown.

Avoid: colour, grain, borders; legible text, signs or number plates;
flags, insignia or national markings; modern objects; anyone looking at
the camera; a posed or cinematic look.
```

**Street 2 — disputes, edit Street 1** → `family-disputes-street`

```
Same photograph, same viewpoint, framing, light and weather. Change only
this. Instead of: an official black car at the kerb with suitcases on
its roof rack, a boy and a girl in buttoned coats each carrying a case
towards it, a woman behind them with a rolled eiderdown. Show: no car;
two children with satchels on their backs walking away along the
pavement, a woman at the door watching them go. Everything else stays
exactly as it is.
```

**Aerial 1 — supports, full prompt** → `family-supports-aerial`

```
Vertical black-and-white aerial reconnaissance photograph, looking
straight down from about 9,000 ft over a Central European city, November
1951. North is at the top. Flown 10:30–13:30: low winter sun from the
south, every shadow falling north (towards the top of the frame), long
and soft. Irregular historic street plan: streets at odd angles and
curving, blocks of uneven size, not a grid, not aligned with the frame.
Perimeter blocks round courtyards, slate and tile roofs, some bombed
shells, bare trees. Detail softened by altitude and haze: people are
tiny dots, cars small rectangles, no roof tiles or window panes. About
350 m across. Clean neutral greyscale: no grain, vignette, marks,
borders or text. 1:1 square.

Area: Lodgings: ordinary terraced blocks on the corner of the square.
The lodging on the corner of the square, with the road down to the
school.

Target: a car with luggage on its roof outside the lodging, pointing
down the road towards the boundary.

Keep the target clearly readable and inside the central 70% of the
frame, wherever it naturally falls.

Avoid: oblique view, grid streets, colour, text or markings, modern
roads or cars, cloud over the target.
```

**Aerial 2 — disputes, edit Aerial 1** → `family-disputes-aerial`

```
Same aerial photograph: same area, scale, orientation (north up), sun
and shadows. Change only the target. Instead of: a car with luggage on
its roof outside the lodging, pointing down the road towards the
boundary. Show: nothing outside the lodging; dots gathering in the
school yard down the road. Everything else stays exactly as it is.
```

### ★ The convalescent house · `clinic`

**Claim:** The east command will move its officers’ sick ward into the requisitioned villa.
**Place:** ROS-HOUSES (street) · ROS-HOUSES (aerial)
**Vantage:** Tram or bus window, a tram on the road below the villa
**Light:** 10:35, flat overcast midday. Captions: supports 10:35, disputes 19:20; both images use 10:35 so the pair matches.

**Street 1 — supports, full prompt** → `clinic-supports-street`

```
Black-and-white surveillance photograph, taken covertly in an occupied
Central European city, November 1951. Clean, sharp, neutral greyscale
with a full range of tones: no grain, no vintage effects, no vignette,
no blown highlights, no border or text. Hurried and handheld: horizon
slightly tilted, framing a little off, something out of focus blocking
one edge. The subject may be small in a wide frame but must be sharp
enough to read full screen. Nobody looks at the camera; faces turned
away, small or under hat brims. 1940s vehicles, period clothes (long
overcoats, felt hats, caps, headscarves), plain uniforms of an
unspecified occupying army. 3:2 landscape.

Place: Requisitioned houses and rear lane. A row of large detached
villas of about 1905 on the slope above the square: rendered walls,
steep tiled roofs with gables, verandas, gravel drives between stone
gateposts, porches with steps. Behind them a rear lane of high rendered
walls with plain timber kitchen gates, drying yards with washing lines,
and area steps behind iron railings down to the cellars, with coal
chutes. One villa serves as the delegation nursery, one as the
convalescent house.

Camera: Through the window of a tram on the road below the villa: the
window frame and a passenger’s blurred shoulder or hat at one edge.

Light: November, about 10:35, flat overcast daylight, soft and even, no
hard shadows. Just after rain: puddles, dripping eaves, every surface
wet.

Scene: The convalescent villa’s front steps and gravel sweep seen
between its stone gateposts, the porch, the tall ground-floor windows.

In this frame: a van with a medical cross on its side at the steps, an
orderly in a white coat wheeling an oxygen cylinder on a trolley, folded
iron beds leaning against the porch.

Avoid: colour, grain, borders; legible text, signs or number plates;
flags, insignia or national markings; modern objects; anyone looking at
the camera; a posed or cinematic look.
```

**Street 2 — disputes, edit Street 1** → `clinic-disputes-street`

```
Same photograph, same viewpoint, framing, light and weather. Change only
this. Instead of: a van with a medical cross on its side at the steps,
an orderly in a white coat wheeling an oxygen cylinder on a trolley,
folded iron beds leaning against the porch. Show: the gravel sweep empty
and raked smooth, the shutters closed, nobody about. Everything else
stays exactly as it is.
```

**Aerial 1 — supports, full prompt** → `clinic-supports-aerial`

```
Vertical black-and-white aerial reconnaissance photograph, looking
straight down from about 9,000 ft over a Central European city, November
1951. North is at the top. Flown 10:30–13:30: low winter sun from the
south, every shadow falling north (towards the top of the frame), long
and soft. Irregular historic street plan: streets at odd angles and
curving, blocks of uneven size, not a grid, not aligned with the frame.
Perimeter blocks round courtyards, slate and tile roofs, some bombed
shells, bare trees. Detail softened by altitude and haze: people are
tiny dots, cars small rectangles, no roof tiles or window panes. About
350 m across. Clean neutral greyscale: no grain, vignette, marks,
borders or text. 1:1 square.

Area: Requisitioned houses and rear lane: large separate villas in
gardens on a slope, gravel drives pale, a narrow lane behind them, the
square below. The convalescent villa in its grounds, with the road to
the old hospital passing below.

Target: a van at the villa steps, cylinders in a row on the gravel, beds
folded against the porch.

Keep the target clearly readable and inside the central 70% of the
frame, wherever it naturally falls.

Avoid: oblique view, grid streets, colour, text or markings, modern
roads or cars, cloud over the target.
```

**Aerial 2 — disputes, edit Aerial 1** → `clinic-disputes-aerial`

```
Same aerial photograph: same area, scale, orientation (north up), sun
and shadows. Change only the target. Instead of: a van at the villa
steps, cylinders in a row on the gravel, beds folded against the porch.
Show: no vehicle in the villa grounds, the gravel undisturbed; an
ambulance on the road beyond. Everything else stays exactly as it is.
```

### ★ The night porter · `porter`

**Claim:** The east command will reinstate the dismissed porter at its guest house.
**Place:** ROS-GUEST (street) · ROS-GUEST (aerial)
**Vantage:** Behind street furniture, a pillar box and a lamp post across the road
**Light:** 05:47, before dawn.

**Street 1 — supports, full prompt** → `porter-supports-street`

```
Black-and-white surveillance photograph, taken covertly in an occupied
Central European city, November 1951. Clean, sharp, neutral greyscale
with a full range of tones: no grain, no vintage effects, no vignette,
no blown highlights, no border or text. Hurried and handheld: horizon
slightly tilted, framing a little off, something out of focus blocking
one edge. The subject may be small in a wide frame but must be sharp
enough to read full screen. Nobody looks at the camera; faces turned
away, small or under hat brims. 1940s vehicles, period clothes (long
overcoats, felt hats, caps, headscarves), plain uniforms of an
unspecified occupying army. 3:2 landscape.

Place: Command guest house. A former small hotel on the road beside the
square: three storeys, stucco, a glazed front door under a lamp, a small
paved forecourt and a striped barrier that can be swung back beside the
door or out to the street.

Camera: At street level, from behind a pillar box and a lamp post across
the road: its side, out of focus, fills one edge of the frame.

Light: November, about 05:47, still dark before dawn: wet streets lit by
sparse street lamps and a few lit windows, deep shadows. Damp and
overcast, wet cobbles and puddles, coal smoke drifting from chimneys.

Scene: The guest house door under its lamp before dawn, the small paved
forecourt and the striped barrier, a milk float at the kerb.

In this frame: an old man in a long porter’s greatcoat signing a book
held by the milkman, the barrier swung back beside the door.

Avoid: colour, grain, borders; legible text, signs or number plates;
flags, insignia or national markings; modern objects; anyone looking at
the camera; a posed or cinematic look.
```

**Street 2 — disputes, edit Street 1** → `porter-disputes-street`

```
Same photograph, same viewpoint, framing, light and weather. Change only
this. Instead of: an old man in a long porter’s greatcoat signing a book
held by the milkman, the barrier swung back beside the door. Show: a
younger man in a short jacket signing the milkman’s book, the barrier
out across the forecourt by the street. Everything else stays exactly as
it is.
```

**Aerial 1 — supports, full prompt** → `porter-supports-aerial`

```
Vertical black-and-white aerial reconnaissance photograph, looking
straight down from about 9,000 ft over a Central European city, November
1951. North is at the top. Flown 10:30–13:30: low winter sun from the
south, every shadow falling north (towards the top of the frame), long
and soft. Irregular historic street plan: streets at odd angles and
curving, blocks of uneven size, not a grid, not aligned with the frame.
Perimeter blocks round courtyards, slate and tile roofs, some bombed
shells, bare trees. Detail softened by altitude and haze: people are
tiny dots, cars small rectangles, no roof tiles or window panes. About
350 m across. Clean neutral greyscale: no grain, vignette, marks,
borders or text. 1:1 square.

Area: Command guest house: a squarish block on the road with a small
forecourt in front. The guest house and its forecourt.

Target: the barrier beside the door, the forecourt swept.

Keep the target clearly readable and inside the central 70% of the
frame, wherever it naturally falls.

Avoid: oblique view, grid streets, colour, text or markings, modern
roads or cars, cloud over the target.
```

**Aerial 2 — disputes, edit Aerial 1** → `porter-disputes-aerial`

```
Same aerial photograph: same area, scale, orientation (north up), sun
and shadows. Change only the target. Instead of: the barrier beside the
door, the forecourt swept. Show: the barrier out by the street, a milk
float at the kerb. Everything else stays exactly as it is.
```

### ★ Rooms for witnesses · `allotment`

**Claim:** The east command will house witnesses from the exchange hearings in Rosenfeld.
**Place:** ROS-LODGINGS (street) · ROS-LODGINGS (aerial)
**Vantage:** Café or bar table, in the canteen on the square
**Light:** 17:22, night under lamps. Captions: supports 17:22, disputes 19:00.

**Street 1 — supports, full prompt** → `allotment-supports-street`

```
Black-and-white surveillance photograph, taken covertly in an occupied
Central European city, November 1951. Clean, sharp, neutral greyscale
with a full range of tones: no grain, no vintage effects, no vignette,
no blown highlights, no border or text. Hurried and handheld: horizon
slightly tilted, framing a little off, something out of focus blocking
one edge. The subject may be small in a wide frame but must be sharp
enough to read full screen. Nobody looks at the camera; faces turned
away, small or under hat brims. 1940s vehicles, period clothes (long
overcoats, felt hats, caps, headscarves), plain uniforms of an
unspecified occupying army. 3:2 landscape.

Place: Lodgings. Plain three-storey tenements on the corner of the
square and the streets off it: rendered fronts, a street door with a
lamp bracket, curtained windows; narrow pavements.

Camera: From a table in the canteen on the square, through the window
glass: faint reflections on the pane, the window frame and the blurred
rim of a cup or a chair back in the near foreground.

Light: November, about 17:22, night: dark, lit by street lamps, lit
windows and vehicle lamps, wet surfaces reflecting them. Fine drizzle,
wet stone and pavements glistening.

Scene: The street door of the lodgings on the corner of the square at
night, the first-floor windows above it.

In this frame: a small bus at the door, six people with overnight bags
with paper tags getting off, the first-floor windows lit.

Avoid: colour, grain, borders; legible text, signs or number plates;
flags, insignia or national markings; modern objects; anyone looking at
the camera; a posed or cinematic look.
```

**Street 2 — disputes, edit Street 1** → `allotment-disputes-street`

```
Same photograph, same viewpoint, framing, light and weather. Change only
this. Instead of: a small bus at the door, six people with overnight
bags with paper tags getting off, the first-floor windows lit. Show: the
door shut, curtains drawn across every window, one ground-floor window
lit, nobody on the pavement. Everything else stays exactly as it is.
```

**Aerial 1 — supports, full prompt** → `allotment-supports-aerial`

```
Vertical black-and-white aerial reconnaissance photograph, looking
straight down from about 9,000 ft over a Central European city, November
1951. North is at the top. Flown 10:30–13:30: low winter sun from the
south, every shadow falling north (towards the top of the frame), long
and soft. Irregular historic street plan: streets at odd angles and
curving, blocks of uneven size, not a grid, not aligned with the frame.
Perimeter blocks round courtyards, slate and tile roofs, some bombed
shells, bare trees. Detail softened by altitude and haze: people are
tiny dots, cars small rectangles, no roof tiles or window panes. About
350 m across. Clean neutral greyscale: no grain, vignette, marks,
borders or text. 1:1 square.

Area: Lodgings: ordinary terraced blocks on the corner of the square.
The lodgings on the corner of the square.

Target: a small bus at the lodgings door, dots on the pavement.

Keep the target clearly readable and inside the central 70% of the
frame, wherever it naturally falls.

Avoid: oblique view, grid streets, colour, text or markings, modern
roads or cars, cloud over the target.
```

**Aerial 2 — disputes, edit Aerial 1** → `allotment-disputes-aerial`

```
Same aerial photograph: same area, scale, orientation (north up), sun
and shadows. Change only the target. Instead of: a small bus at the
lodgings door, dots on the pavement. Show: nothing at the lodgings, the
square empty. Everything else stays exactly as it is.
```

### ★ The laundress at house nine · `laundress`

**Claim:** The eastern security office will question the laundress who worked for the missing delegate.
**Place:** ROS-HOUSES (street) · ROS-HOUSES (aerial)
**Vantage:** Rooftop or high landing, a high attic landing behind house nine
**Light:** 12:00, flat overcast midday. Captions: supports 12:00, disputes 14:30; both images use 12:00 so the pair matches.

**Street 1 — supports, full prompt** → `laundress-supports-street`

```
Black-and-white surveillance photograph, taken covertly in an occupied
Central European city, November 1951. Clean, sharp, neutral greyscale
with a full range of tones: no grain, no vintage effects, no vignette,
no blown highlights, no border or text. Hurried and handheld: horizon
slightly tilted, framing a little off, something out of focus blocking
one edge. The subject may be small in a wide frame but must be sharp
enough to read full screen. Nobody looks at the camera; faces turned
away, small or under hat brims. 1940s vehicles, period clothes (long
overcoats, felt hats, caps, headscarves), plain uniforms of an
unspecified occupying army. 3:2 landscape.

Place: Requisitioned houses and rear lane. A row of large detached
villas of about 1905 on the slope above the square: rendered walls,
steep tiled roofs with gables, verandas, gravel drives between stone
gateposts, porches with steps. Behind them a rear lane of high rendered
walls with plain timber kitchen gates, drying yards with washing lines,
and area steps behind iron railings down to the cellars, with coal
chutes. One villa serves as the delegation nursery, one as the
convalescent house.

Camera: From a high attic landing behind house nine, looking steeply
down: a parapet, chimney or railing out of focus across one edge or
corner.

Light: November, about 12:00, flat overcast daylight, soft and even, no
hard shadows. Thin fog hanging in the distance, coal smoke in the air.

Scene: House nine from above: its drying yard with four washing lines,
and past the corner of the house the front door and the end of the
drive.

In this frame: a black saloon at the front door, a woman in a dark coat
with a white collar getting in, the four washing lines empty; a child’s
face at a ground-floor window.

Avoid: colour, grain, borders; legible text, signs or number plates;
flags, insignia or national markings; modern objects; anyone looking at
the camera; a posed or cinematic look.
```

**Street 2 — disputes, edit Street 1** → `laundress-disputes-street`

```
Same photograph, same viewpoint, framing, light and weather. Change only
this. Instead of: a black saloon at the front door, a woman in a dark
coat with a white collar getting in, the four washing lines empty; a
child’s face at a ground-floor window. Show: no car; all four lines full
of white sheets, a woman pegging them out, a small girl beside her.
Everything else stays exactly as it is.
```

**Aerial 1 — supports, full prompt** → `laundress-supports-aerial`

```
Vertical black-and-white aerial reconnaissance photograph, looking
straight down from about 9,000 ft over a Central European city, November
1951. North is at the top. Flown 10:30–13:30: low winter sun from the
south, every shadow falling north (towards the top of the frame), long
and soft. Irregular historic street plan: streets at odd angles and
curving, blocks of uneven size, not a grid, not aligned with the frame.
Perimeter blocks round courtyards, slate and tile roofs, some bombed
shells, bare trees. Detail softened by altitude and haze: people are
tiny dots, cars small rectangles, no roof tiles or window panes. About
350 m across. Clean neutral greyscale: no grain, vignette, marks,
borders or text. 1:1 square.

Area: Requisitioned houses and rear lane: large separate villas in
gardens on a slope, gravel drives pale, a narrow lane behind them, the
square below. House nine, its drying yard and its front.

Target: a saloon at the front door, the drying yard bare.

Keep the target clearly readable and inside the central 70% of the
frame, wherever it naturally falls.

Avoid: oblique view, grid streets, colour, text or markings, modern
roads or cars, cloud over the target.
```

**Aerial 2 — disputes, edit Aerial 1** → `laundress-disputes-aerial`

```
Same aerial photograph: same area, scale, orientation (north up), sun
and shadows. Change only the target. Instead of: a saloon at the front
door, the drying yard bare. Show: all four lines in the drying yard full
of pale sheets, a dot among them; nothing at the front. Everything else
stays exactly as it is.
```

### ★ The third-floor lodger · `lodger`

**Claim:** The wife of the recalled eastern attaché will ask for western asylum.
**Place:** ROS-ROAD (street) · ROS-ROAD (aerial)
**Vantage:** Parked car, opposite the refugee office, through the side window
**Light:** 10:16, flat overcast midday. Captions: supports 10:16, disputes 09:04.
**Note:** The disputes captions show the tram stop; the pair stays at the refugee office.

**Street 1 — supports, full prompt** → `lodger-supports-street`

```
Black-and-white surveillance photograph, taken covertly in an occupied
Central European city, November 1951. Clean, sharp, neutral greyscale
with a full range of tones: no grain, no vintage effects, no vignette,
no blown highlights, no border or text. Hurried and handheld: horizon
slightly tilted, framing a little off, something out of focus blocking
one edge. The subject may be small in a wide frame but must be sharp
enough to read full screen. Nobody looks at the camera; faces turned
away, small or under hat brims. 1940s vehicles, period clothes (long
overcoats, felt hats, caps, headscarves), plain uniforms of an
unspecified occupying army. 3:2 landscape.

Place: Rosenfeld road, school and boundary post. The main road below the
square: tram rails, a tram stop with a shelter, the single-storey brick
Rosenfeld school with tall windows, a yard and an iron gate. Further
down, the boundary post: a striped barrier pole, a sentry hut, a single
lamp. Just past it on the western side, the refugee office in a former
tax office with a plain doorway. A small park with a pond lies off the
road.

Camera: From inside a parked car opposite the refugee office, through
the side window: the car’s dark door pillar or windscreen frame cuts
across one edge, out of focus, a few raindrops on the glass.

Light: November, about 10:16, flat overcast daylight, soft and even, no
hard shadows. Just after rain: puddles, dripping eaves, every surface
wet.

Scene: The plain doorway of the western refugee office, a former tax
office just past the boundary post, a short queue of people with bundles
along the wall.

In this frame: a woman in gloves and a good coat with a small case being
taken in at the door ahead of the queue by a clerk.

Avoid: colour, grain, borders; legible text, signs or number plates;
flags, insignia or national markings; modern objects; anyone looking at
the camera; a posed or cinematic look.
```

**Street 2 — disputes, edit Street 1** → `lodger-disputes-street`

```
Same photograph, same viewpoint, framing, light and weather. Change only
this. Instead of: a woman in gloves and a good coat with a small case
being taken in at the door ahead of the queue by a clerk. Show: only the
short queue at the door, nobody being taken in. Everything else stays
exactly as it is.
```

**Aerial 1 — supports, full prompt** → `lodger-supports-aerial`

```
Vertical black-and-white aerial reconnaissance photograph, looking
straight down from about 9,000 ft over a Central European city, November
1951. North is at the top. Flown 10:30–13:30: low winter sun from the
south, every shadow falling north (towards the top of the frame), long
and soft. Irregular historic street plan: streets at odd angles and
curving, blocks of uneven size, not a grid, not aligned with the frame.
Perimeter blocks round courtyards, slate and tile roofs, some bombed
shells, bare trees. Detail softened by altitude and haze: people are
tiny dots, cars small rectangles, no roof tiles or window panes. About
350 m across. Clean neutral greyscale: no grain, vignette, marks,
borders or text. 1:1 square.

Area: Rosenfeld road, school and boundary post: a road with tram lines
curving downhill, the school yard a pale rectangle, the barrier post a
thin line across the road. The refugee office just past the boundary
post.

Target: a short queue at the refugee office, one dot taken in ahead of
it.

Keep the target clearly readable and inside the central 70% of the
frame, wherever it naturally falls.

Avoid: oblique view, grid streets, colour, text or markings, modern
roads or cars, cloud over the target.
```

**Aerial 2 — disputes, edit Aerial 1** → `lodger-disputes-aerial`

```
Same aerial photograph: same area, scale, orientation (north up), sun
and shadows. Change only the target. Instead of: a short queue at the
refugee office, one dot taken in ahead of it. Show: the short queue
only. Everything else stays exactly as it is.
```

### ★ The name inside the valise · `valises`

**Claim:** The eastern service will take the detained journalist’s belongings out of Rosenfeld.
**Place:** ROS-LODGINGS (street) · ROS-LODGINGS (aerial)
**Vantage:** Doorway or arch, the doorway of the building opposite
**Light:** 15:03, failing afternoon light. Captions: supports 15:03, disputes 13:30; both images use 15:03 so the pair matches.

**Street 1 — supports, full prompt** → `valises-supports-street`

```
Black-and-white surveillance photograph, taken covertly in an occupied
Central European city, November 1951. Clean, sharp, neutral greyscale
with a full range of tones: no grain, no vintage effects, no vignette,
no blown highlights, no border or text. Hurried and handheld: horizon
slightly tilted, framing a little off, something out of focus blocking
one edge. The subject may be small in a wide frame but must be sharp
enough to read full screen. Nobody looks at the camera; faces turned
away, small or under hat brims. 1940s vehicles, period clothes (long
overcoats, felt hats, caps, headscarves), plain uniforms of an
unspecified occupying army. 3:2 landscape.

Place: Lodgings. Plain three-storey tenements on the corner of the
square and the streets off it: rendered fronts, a street door with a
lamp bracket, curtained windows; narrow pavements.

Camera: From the shadow of the doorway of the building opposite: the
dark stone or timber jamb fills one edge, out of focus.

Light: November, about 15:03, failing afternoon light: dim, grey and low
in contrast, the first windows lit. Damp and overcast, wet cobbles and
puddles, coal smoke drifting from chimneys.

Scene: The street door of a lodging house, a paper seal pasted across
the door and its frame, an iron lamp bracket above.

In this frame: a closed black car backed in to the door, two men in
plain coats carrying two leather suitcases out (a cloth name tape
hanging from one), the seal torn, a landlady in the doorway holding a
scarf.

Avoid: colour, grain, borders; legible text, signs or number plates;
flags, insignia or national markings; modern objects; anyone looking at
the camera; a posed or cinematic look.
```

**Street 2 — disputes, edit Street 1** → `valises-disputes-street`

```
Same photograph, same viewpoint, framing, light and weather. Change only
this. Instead of: a closed black car backed in to the door, two men in
plain coats carrying two leather suitcases out (a cloth name tape
hanging from one), the seal torn, a landlady in the doorway holding a
scarf. Show: no car; the door shut with the paper seal whole across the
frame, the street empty. Everything else stays exactly as it is.
```

**Aerial 1 — supports, full prompt** → `valises-supports-aerial`

```
Vertical black-and-white aerial reconnaissance photograph, looking
straight down from about 9,000 ft over a Central European city, November
1951. North is at the top. Flown 10:30–13:30: low winter sun from the
south, every shadow falling north (towards the top of the frame), long
and soft. Irregular historic street plan: streets at odd angles and
curving, blocks of uneven size, not a grid, not aligned with the frame.
Perimeter blocks round courtyards, slate and tile roofs, some bombed
shells, bare trees. Detail softened by altitude and haze: people are
tiny dots, cars small rectangles, no roof tiles or window panes. About
350 m across. Clean neutral greyscale: no grain, vignette, marks,
borders or text. 1:1 square.

Area: Lodgings: ordinary terraced blocks on the corner of the square.
The lodging house street.

Target: a closed car tail-in to the lodging door, two box shapes on the
pavement by the boot.

Keep the target clearly readable and inside the central 70% of the
frame, wherever it naturally falls.

Avoid: oblique view, grid streets, colour, text or markings, modern
roads or cars, cloud over the target.
```

**Aerial 2 — disputes, edit Aerial 1** → `valises-disputes-aerial`

```
Same aerial photograph: same area, scale, orientation (north up), sun
and shadows. Change only the target. Instead of: a closed car tail-in to
the lodging door, two box shapes on the pavement by the boot. Show:
nothing at the lodging door, the street clear of parked cars. Everything
else stays exactly as it is.
```

### ★ The nursery upstairs · `children`

**Claim:** Children of the detained delegation staff will be sent from Rosenfeld to the eastern reception home.
**Place:** ROS-HOUSES (street) · ROS-HOUSES (aerial)
**Vantage:** Behind street furniture, the tram shelter on the road
**Light:** 07:34, grey early morning. Captions: supports 07:34, disputes 16:02; both images use 07:34 so the pair matches.

**Street 1 — supports, full prompt** → `children-supports-street`

```
Black-and-white surveillance photograph, taken covertly in an occupied
Central European city, November 1951. Clean, sharp, neutral greyscale
with a full range of tones: no grain, no vintage effects, no vignette,
no blown highlights, no border or text. Hurried and handheld: horizon
slightly tilted, framing a little off, something out of focus blocking
one edge. The subject may be small in a wide frame but must be sharp
enough to read full screen. Nobody looks at the camera; faces turned
away, small or under hat brims. 1940s vehicles, period clothes (long
overcoats, felt hats, caps, headscarves), plain uniforms of an
unspecified occupying army. 3:2 landscape.

Place: Requisitioned houses and rear lane. A row of large detached
villas of about 1905 on the slope above the square: rendered walls,
steep tiled roofs with gables, verandas, gravel drives between stone
gateposts, porches with steps. Behind them a rear lane of high rendered
walls with plain timber kitchen gates, drying yards with washing lines,
and area steps behind iron railings down to the cellars, with coal
chutes. One villa serves as the delegation nursery, one as the
convalescent house.

Camera: At street level, from behind the tram shelter on the road: its
side, out of focus, fills one edge of the frame.

Light: November, about 07:34, grey early morning just after first light:
dim, cold and flat, some lamps and windows still lit. Fine drizzle, wet
stone and pavements glistening.

Scene: The front steps of the villa used as the delegation nursery, on
the road down to the boundary, in the first grey light.

In this frame: a single-deck bus at the steps with its blinds drawn and
bundles lashed on its roof, a small child wrapped in a grey blanket
standing on the step with a woman guiding her.

Avoid: colour, grain, borders; legible text, signs or number plates;
flags, insignia or national markings; modern objects; anyone looking at
the camera; a posed or cinematic look.
```

**Street 2 — disputes, edit Street 1** → `children-disputes-street`

```
Same photograph, same viewpoint, framing, light and weather. Change only
this. Instead of: a single-deck bus at the steps with its blinds drawn
and bundles lashed on its roof, a small child wrapped in a grey blanket
standing on the step with a woman guiding her. Show: no bus; the steps
empty and the front door shut, a light on in an upstairs window.
Everything else stays exactly as it is.
```

**Aerial 1 — supports, full prompt** → `children-supports-aerial`

```
Vertical black-and-white aerial reconnaissance photograph, looking
straight down from about 9,000 ft over a Central European city, November
1951. North is at the top. Flown 10:30–13:30: low winter sun from the
south, every shadow falling north (towards the top of the frame), long
and soft. Irregular historic street plan: streets at odd angles and
curving, blocks of uneven size, not a grid, not aligned with the frame.
Perimeter blocks round courtyards, slate and tile roofs, some bombed
shells, bare trees. Detail softened by altitude and haze: people are
tiny dots, cars small rectangles, no roof tiles or window panes. About
350 m across. Clean neutral greyscale: no grain, vignette, marks,
borders or text. 1:1 square.

Area: Requisitioned houses and rear lane: large separate villas in
gardens on a slope, gravel drives pale, a narrow lane behind them, the
square below. The nursery villa on the boundary road, with the school
yard at the end of the road.

Target: a bus at the nursery steps with bundles on its roof, pointing
towards the boundary road.

Keep the target clearly readable and inside the central 70% of the
frame, wherever it naturally falls.

Avoid: oblique view, grid streets, colour, text or markings, modern
roads or cars, cloud over the target.
```

**Aerial 2 — disputes, edit Aerial 1** → `children-disputes-aerial`

```
Same aerial photograph: same area, scale, orientation (north up), sun
and shadows. Change only the target. Instead of: a bus at the nursery
steps with bundles on its roof, pointing towards the boundary road.
Show: nothing at the nursery steps; dots of children in the school yard.
Everything else stays exactly as it is.
```

### The commandant’s household · `new-household`

**Claim:** The incoming Rosenfeld commandant will bring his own household staff from the capital.
**Place:** ROS-HOUSES (street) · ROS-HOUSES (aerial)
**Vantage:** Upper window, on the first floor across the rear lane
**Light:** 15:06, failing afternoon light. Captions: supports 15:06, disputes 07:05; both images use 15:06 so the pair matches.

**Street 1 — supports, full prompt** → `new-household-supports-street`

```
Black-and-white surveillance photograph, taken covertly in an occupied
Central European city, November 1951. Clean, sharp, neutral greyscale
with a full range of tones: no grain, no vintage effects, no vignette,
no blown highlights, no border or text. Hurried and handheld: horizon
slightly tilted, framing a little off, something out of focus blocking
one edge. The subject may be small in a wide frame but must be sharp
enough to read full screen. Nobody looks at the camera; faces turned
away, small or under hat brims. 1940s vehicles, period clothes (long
overcoats, felt hats, caps, headscarves), plain uniforms of an
unspecified occupying army. 3:2 landscape.

Place: Requisitioned houses and rear lane. A row of large detached
villas of about 1905 on the slope above the square: rendered walls,
steep tiled roofs with gables, verandas, gravel drives between stone
gateposts, porches with steps. Behind them a rear lane of high rendered
walls with plain timber kitchen gates, drying yards with washing lines,
and area steps behind iron railings down to the cellars, with coal
chutes. One villa serves as the delegation nursery, one as the
convalescent house.

Camera: From an upper-floor window on the first floor across the rear
lane, looking down at an angle: the window frame and a fold of net
curtain, out of focus, cut one edge.

Light: November, about 15:06, failing afternoon light: dim, grey and low
in contrast, the first windows lit. Thin fog hanging in the distance,
coal smoke in the air.

Scene: The service door of the commandant’s house in the rear lane, a
lamp over it.

In this frame: a single-deck bus with luggage on its roof rack at the
door, women getting off with suitcases, folded aprons on top of the
cases.

Avoid: colour, grain, borders; legible text, signs or number plates;
flags, insignia or national markings; modern objects; anyone looking at
the camera; a posed or cinematic look.
```

**Street 2 — disputes, edit Street 1** → `new-household-disputes-street`

```
Same photograph, same viewpoint, framing, light and weather. Change only
this. Instead of: a single-deck bus with luggage on its roof rack at the
door, women getting off with suitcases, folded aprons on top of the
cases. Show: no bus; a stout housekeeper at the door letting in two
young local girls in headscarves. Everything else stays exactly as it
is.
```

**Aerial 1 — supports, full prompt** → `new-household-supports-aerial`

```
Vertical black-and-white aerial reconnaissance photograph, looking
straight down from about 9,000 ft over a Central European city, November
1951. North is at the top. Flown 10:30–13:30: low winter sun from the
south, every shadow falling north (towards the top of the frame), long
and soft. Irregular historic street plan: streets at odd angles and
curving, blocks of uneven size, not a grid, not aligned with the frame.
Perimeter blocks round courtyards, slate and tile roofs, some bombed
shells, bare trees. Detail softened by altitude and haze: people are
tiny dots, cars small rectangles, no roof tiles or window panes. About
350 m across. Clean neutral greyscale: no grain, vignette, marks,
borders or text. 1:1 square.

Area: Requisitioned houses and rear lane: large separate villas in
gardens on a slope, gravel drives pale, a narrow lane behind them, the
square below. The commandant’s house and its rear lane.

Target: a single-deck bus at the service door, luggage on its roof.

Keep the target clearly readable and inside the central 70% of the
frame, wherever it naturally falls.

Avoid: oblique view, grid streets, colour, text or markings, modern
roads or cars, cloud over the target.
```

**Aerial 2 — disputes, edit Aerial 1** → `new-household-disputes-aerial`

```
Same aerial photograph: same area, scale, orientation (north up), sun
and shadows. Change only the target. Instead of: a single-deck bus at
the service door, luggage on its roof. Show: a few dots at the service
door, no vehicle in the lane. Everything else stays exactly as it is.
```

### The sugar in the kitchen · `cook`

**Claim:** The east command will dismiss the officers’ cook at house two over the missing sugar.
**Place:** ROS-HOUSES (street) · ROS-HOUSES (aerial)
**Vantage:** Parked car, at the end of the rear lane, through the windscreen
**Light:** 14:02, failing afternoon light. Captions: supports 14:02, disputes 09:04; both images use 14:02 so the pair matches.

**Street 1 — supports, full prompt** → `cook-supports-street`

```
Black-and-white surveillance photograph, taken covertly in an occupied
Central European city, November 1951. Clean, sharp, neutral greyscale
with a full range of tones: no grain, no vintage effects, no vignette,
no blown highlights, no border or text. Hurried and handheld: horizon
slightly tilted, framing a little off, something out of focus blocking
one edge. The subject may be small in a wide frame but must be sharp
enough to read full screen. Nobody looks at the camera; faces turned
away, small or under hat brims. 1940s vehicles, period clothes (long
overcoats, felt hats, caps, headscarves), plain uniforms of an
unspecified occupying army. 3:2 landscape.

Place: Requisitioned houses and rear lane. A row of large detached
villas of about 1905 on the slope above the square: rendered walls,
steep tiled roofs with gables, verandas, gravel drives between stone
gateposts, porches with steps. Behind them a rear lane of high rendered
walls with plain timber kitchen gates, drying yards with washing lines,
and area steps behind iron railings down to the cellars, with coal
chutes. One villa serves as the delegation nursery, one as the
convalescent house.

Camera: From inside a parked car at the end of the rear lane, through
the windscreen: the car’s dark door pillar or windscreen frame cuts
across one edge, out of focus, a few raindrops on the glass.

Light: November, about 14:02, failing afternoon light: dim, grey and low
in contrast, the first windows lit. Just after rain: puddles, dripping
eaves, every surface wet.

Scene: The kitchen gate of house two in the rear lane wall.

In this frame: a woman in a coat over her apron stepping out with a
bundle, a guard behind her pushing the gate shut.

Avoid: colour, grain, borders; legible text, signs or number plates;
flags, insignia or national markings; modern objects; anyone looking at
the camera; a posed or cinematic look.
```

**Street 2 — disputes, edit Street 1** → `cook-disputes-street`

```
Same photograph, same viewpoint, framing, light and weather. Change only
this. Instead of: a woman in a coat over her apron stepping out with a
bundle, a guard behind her pushing the gate shut. Show: a grocer’s van
at the gate, a man carrying a sack in, the cook in her apron signing a
book. Everything else stays exactly as it is.
```

**Aerial 1 — supports, full prompt** → `cook-supports-aerial`

```
Vertical black-and-white aerial reconnaissance photograph, looking
straight down from about 9,000 ft over a Central European city, November
1951. North is at the top. Flown 10:30–13:30: low winter sun from the
south, every shadow falling north (towards the top of the frame), long
and soft. Irregular historic street plan: streets at odd angles and
curving, blocks of uneven size, not a grid, not aligned with the frame.
Perimeter blocks round courtyards, slate and tile roofs, some bombed
shells, bare trees. Detail softened by altitude and haze: people are
tiny dots, cars small rectangles, no roof tiles or window panes. About
350 m across. Clean neutral greyscale: no grain, vignette, marks,
borders or text. 1:1 square.

Area: Requisitioned houses and rear lane: large separate villas in
gardens on a slope, gravel drives pale, a narrow lane behind them, the
square below. House two and the rear lane.

Target: one dot leaving the kitchen gate, a second dot at the gate.

Keep the target clearly readable and inside the central 70% of the
frame, wherever it naturally falls.

Avoid: oblique view, grid streets, colour, text or markings, modern
roads or cars, cloud over the target.
```

**Aerial 2 — disputes, edit Aerial 1** → `cook-disputes-aerial`

```
Same aerial photograph: same area, scale, orientation (north up), sun
and shadows. Change only the target. Instead of: one dot leaving the
kitchen gate, a second dot at the gate. Show: a grocer’s van at the
kitchen gate, sacks on the path. Everything else stays exactly as it is.
```

### The driver’s pass · `drivers-pass`

**Claim:** The east command will withdraw the boundary pass of the commandant’s driver.
**Place:** ROS-HOUSES (street) · ROS-ROAD (aerial)
**Vantage:** Café or bar table, in a café across the road from the commandant’s gate
**Light:** 09:02, flat overcast midday. Captions: supports 09:02, disputes 09:20.

**Street 1 — supports, full prompt** → `drivers-pass-supports-street`

```
Black-and-white surveillance photograph, taken covertly in an occupied
Central European city, November 1951. Clean, sharp, neutral greyscale
with a full range of tones: no grain, no vintage effects, no vignette,
no blown highlights, no border or text. Hurried and handheld: horizon
slightly tilted, framing a little off, something out of focus blocking
one edge. The subject may be small in a wide frame but must be sharp
enough to read full screen. Nobody looks at the camera; faces turned
away, small or under hat brims. 1940s vehicles, period clothes (long
overcoats, felt hats, caps, headscarves), plain uniforms of an
unspecified occupying army. 3:2 landscape.

Place: Requisitioned houses and rear lane. A row of large detached
villas of about 1905 on the slope above the square: rendered walls,
steep tiled roofs with gables, verandas, gravel drives between stone
gateposts, porches with steps. Behind them a rear lane of high rendered
walls with plain timber kitchen gates, drying yards with washing lines,
and area steps behind iron railings down to the cellars, with coal
chutes. One villa serves as the delegation nursery, one as the
convalescent house.

Camera: From a table in a café across the road from the commandant’s
gate, through the window glass: faint reflections on the pane, the
window frame and the blurred rim of a cup or a chair back in the near
foreground.

Light: November, about 09:02, flat overcast daylight, soft and even, no
hard shadows. Damp and overcast, wet cobbles and puddles, coal smoke
drifting from chimneys.

Scene: The commandant’s staff car at the front door of his villa, seen
through the open gateposts.

In this frame: a very young driver at the wheel in a peaked cap too big
for him.

Avoid: colour, grain, borders; legible text, signs or number plates;
flags, insignia or national markings; modern objects; anyone looking at
the camera; a posed or cinematic look.
```

**Street 2 — disputes, edit Street 1** → `drivers-pass-disputes-street`

```
Same photograph, same viewpoint, framing, light and weather. Change only
this. Instead of: a very young driver at the wheel in a peaked cap too
big for him. Show: the usual middle-aged driver with a moustache at the
wheel, his cap fitting. Everything else stays exactly as it is.
```

**Aerial 1 — supports, full prompt** → `drivers-pass-supports-aerial`

```
Vertical black-and-white aerial reconnaissance photograph, looking
straight down from about 9,000 ft over a Central European city, November
1951. North is at the top. Flown 10:30–13:30: low winter sun from the
south, every shadow falling north (towards the top of the frame), long
and soft. Irregular historic street plan: streets at odd angles and
curving, blocks of uneven size, not a grid, not aligned with the frame.
Perimeter blocks round courtyards, slate and tile roofs, some bombed
shells, bare trees. Detail softened by altitude and haze: people are
tiny dots, cars small rectangles, no roof tiles or window panes. About
350 m across. Clean neutral greyscale: no grain, vignette, marks,
borders or text. 1:1 square.

Area: Rosenfeld road, school and boundary post: a road with tram lines
curving downhill, the school yard a pale rectangle, the barrier post a
thin line across the road. The boundary post on the Rosenfeld road.

Target: no staff car at the boundary post, the barrier down.

Keep the target clearly readable and inside the central 70% of the
frame, wherever it naturally falls.

Avoid: oblique view, grid streets, colour, text or markings, modern
roads or cars, cloud over the target.
```

**Aerial 2 — disputes, edit Aerial 1** → `drivers-pass-disputes-aerial`

```
Same aerial photograph: same area, scale, orientation (north up), sun
and shadows. Change only the target. Instead of: no staff car at the
boundary post, the barrier down. Show: a staff car passing the raised
barrier. Everything else stays exactly as it is.
```

### The governess · `governess`

**Claim:** The deputy commandant will send away his children’s western governess.
**Place:** ROS-HOUSES (street) · ROS-HOUSES (aerial)
**Vantage:** Long lens from a distance, across the little park
**Light:** 10:03, flat overcast midday. Captions: supports 10:03, disputes 14:20; both images use 10:03 so the pair matches.

**Street 1 — supports, full prompt** → `governess-supports-street`

```
Black-and-white surveillance photograph, taken covertly in an occupied
Central European city, November 1951. Clean, sharp, neutral greyscale
with a full range of tones: no grain, no vintage effects, no vignette,
no blown highlights, no border or text. Hurried and handheld: horizon
slightly tilted, framing a little off, something out of focus blocking
one edge. The subject may be small in a wide frame but must be sharp
enough to read full screen. Nobody looks at the camera; faces turned
away, small or under hat brims. 1940s vehicles, period clothes (long
overcoats, felt hats, caps, headscarves), plain uniforms of an
unspecified occupying army. 3:2 landscape.

Place: Requisitioned houses and rear lane. A row of large detached
villas of about 1905 on the slope above the square: rendered walls,
steep tiled roofs with gables, verandas, gravel drives between stone
gateposts, porches with steps. Behind them a rear lane of high rendered
walls with plain timber kitchen gates, drying yards with washing lines,
and area steps behind iron railings down to the cellars, with coal
chutes. One villa serves as the delegation nursery, one as the
convalescent house.

Camera: From a long way off, across the little park, with a long lens:
flattened perspective, the subject small in the frame but sharp, a soft
foreground.

Light: November, about 10:03, flat overcast daylight, soft and even, no
hard shadows. Fine drizzle, wet stone and pavements glistening.

Scene: The deputy commandant’s villa: the front door at the top of its
steps, the garden gate on the road.

In this frame: a car at the door with a trunk on its luggage rack, a
young woman in a travelling coat and hat getting in, a small boy at the
gate.

Avoid: colour, grain, borders; legible text, signs or number plates;
flags, insignia or national markings; modern objects; anyone looking at
the camera; a posed or cinematic look.
```

**Street 2 — disputes, edit Street 1** → `governess-disputes-street`

```
Same photograph, same viewpoint, framing, light and weather. Change only
this. Instead of: a car at the door with a trunk on its luggage rack, a
young woman in a travelling coat and hat getting in, a small boy at the
gate. Show: no car; a young woman in a coat walking out of the gate
holding the hands of two children who carry ice skates. Everything else
stays exactly as it is.
```

**Aerial 1 — supports, full prompt** → `governess-supports-aerial`

```
Vertical black-and-white aerial reconnaissance photograph, looking
straight down from about 9,000 ft over a Central European city, November
1951. North is at the top. Flown 10:30–13:30: low winter sun from the
south, every shadow falling north (towards the top of the frame), long
and soft. Irregular historic street plan: streets at odd angles and
curving, blocks of uneven size, not a grid, not aligned with the frame.
Perimeter blocks round courtyards, slate and tile roofs, some bombed
shells, bare trees. Detail softened by altitude and haze: people are
tiny dots, cars small rectangles, no roof tiles or window panes. About
350 m across. Clean neutral greyscale: no grain, vignette, marks,
borders or text. 1:1 square.

Area: Requisitioned houses and rear lane: large separate villas in
gardens on a slope, gravel drives pale, a narrow lane behind them, the
square below. The deputy commandant’s villa and its garden.

Target: a car at the front door with a trunk on its rack, a small dot by
the gate.

Keep the target clearly readable and inside the central 70% of the
frame, wherever it naturally falls.

Avoid: oblique view, grid streets, colour, text or markings, modern
roads or cars, cloud over the target.
```

**Aerial 2 — disputes, edit Aerial 1** → `governess-disputes-aerial`

```
Same aerial photograph: same area, scale, orientation (north up), sun
and shadows. Change only the target. Instead of: a car at the front door
with a trunk on its rack, a small dot by the gate. Show: no car; three
dots (one larger, two small) leaving by the gate towards the park.
Everything else stays exactly as it is.
```

### A warden for the square · `block-warden`

**Claim:** The east command will appoint a party warden over the temporary rooms in the square.
**Place:** ROS-SQUARE (street) · ROS-SQUARE (aerial)
**Vantage:** Doorway or arch, a hut doorway on the square
**Light:** 10:15, flat overcast midday. Captions: supports 10:15, disputes 10:00.

**Street 1 — supports, full prompt** → `block-warden-supports-street`

```
Black-and-white surveillance photograph, taken covertly in an occupied
Central European city, November 1951. Clean, sharp, neutral greyscale
with a full range of tones: no grain, no vintage effects, no vignette,
no blown highlights, no border or text. Hurried and handheld: horizon
slightly tilted, framing a little off, something out of focus blocking
one edge. The subject may be small in a wide frame but must be sharp
enough to read full screen. Nobody looks at the camera; faces turned
away, small or under hat brims. 1940s vehicles, period clothes (long
overcoats, felt hats, caps, headscarves), plain uniforms of an
unspecified occupying army. 3:2 landscape.

Place: Square of temporary rooms. A former market square, unpaved and
muddy in places, lined on three sides by rows of single-storey timber
huts (the temporary rooms) with tarred-felt roofs, small windows,
stovepipes and plain doors; wireless aerial wires strung between poles
along the roofs; washing lines. In the middle a cast-iron hand pump,
beside it a low brick coal bunker with a timber lid, and a bench. The
fourth side rises to the requisitioned houses; a three-storey plain
tenement (the lodgings) stands on one corner.

Camera: From the shadow of a hut doorway on the square: the dark stone
or timber jamb fills one edge, out of focus.

Light: November, about 10:15, flat overcast daylight, soft and even, no
hard shadows. Thin fog hanging in the distance, coal smoke in the air.

Scene: A row of the timber temporary rooms along one side of the square,
the pump and the bunker in the foreground.

In this frame: a man in an overcoat with a plain pale armband standing
at a hut door with a notebook open while a woman in an apron answers,
small groups watching from other doorways.

Avoid: colour, grain, borders; legible text, signs or number plates;
flags, insignia or national markings; modern objects; anyone looking at
the camera; a posed or cinematic look.
```

**Street 2 — disputes, edit Street 1** → `block-warden-disputes-street`

```
Same photograph, same viewpoint, framing, light and weather. Change only
this. Instead of: a man in an overcoat with a plain pale armband
standing at a hut door with a notebook open while a woman in an apron
answers, small groups watching from other doorways. Show: an old
caretaker in a cap and apron sweeping round the pump with a broom, the
doors shut. Everything else stays exactly as it is.
```

**Aerial 1 — supports, full prompt** → `block-warden-supports-aerial`

```
Vertical black-and-white aerial reconnaissance photograph, looking
straight down from about 9,000 ft over a Central European city, November
1951. North is at the top. Flown 10:30–13:30: low winter sun from the
south, every shadow falling north (towards the top of the frame), long
and soft. Irregular historic street plan: streets at odd angles and
curving, blocks of uneven size, not a grid, not aligned with the frame.
Perimeter blocks round courtyards, slate and tile roofs, some bombed
shells, bare trees. Detail softened by altitude and haze: people are
tiny dots, cars small rectangles, no roof tiles or window panes. About
350 m across. Clean neutral greyscale: no grain, vignette, marks,
borders or text. 1:1 square.

Area: Square of temporary rooms: an open square of trodden earth framed
by rows of small low roofs, the pump and bunker as small marks in the
middle, villas with gardens up the slope to the north. The square of
temporary rooms.

Target: one dot at a hut door partway along a row, small groups of dots
in doorways behind him.

Keep the target clearly readable and inside the central 70% of the
frame, wherever it naturally falls.

Avoid: oblique view, grid streets, colour, text or markings, modern
roads or cars, cloud over the target.
```

**Aerial 2 — disputes, edit Aerial 1** → `block-warden-disputes-aerial`

```
Same aerial photograph: same area, scale, orientation (north up), sun
and shadows. Change only the target. Instead of: one dot at a hut door
partway along a row, small groups of dots in doorways behind him. Show:
the square quiet, one dot by the pump. Everything else stays exactly as
it is.
```

### The furniture of house three · `house-three`

**Claim:** The east command will ship the furniture of house three to the capital.
**Place:** ROS-HOUSES (street) · ROS-HOUSES (aerial)
**Vantage:** Tram or bus window, a tram on the road below the houses
**Light:** 08:45, grey early morning. Captions: supports 08:45, disputes 15:10; both images use 08:45 so the pair matches.

**Street 1 — supports, full prompt** → `house-three-supports-street`

```
Black-and-white surveillance photograph, taken covertly in an occupied
Central European city, November 1951. Clean, sharp, neutral greyscale
with a full range of tones: no grain, no vintage effects, no vignette,
no blown highlights, no border or text. Hurried and handheld: horizon
slightly tilted, framing a little off, something out of focus blocking
one edge. The subject may be small in a wide frame but must be sharp
enough to read full screen. Nobody looks at the camera; faces turned
away, small or under hat brims. 1940s vehicles, period clothes (long
overcoats, felt hats, caps, headscarves), plain uniforms of an
unspecified occupying army. 3:2 landscape.

Place: Requisitioned houses and rear lane. A row of large detached
villas of about 1905 on the slope above the square: rendered walls,
steep tiled roofs with gables, verandas, gravel drives between stone
gateposts, porches with steps. Behind them a rear lane of high rendered
walls with plain timber kitchen gates, drying yards with washing lines,
and area steps behind iron railings down to the cellars, with coal
chutes. One villa serves as the delegation nursery, one as the
convalescent house.

Camera: Through the window of a tram on the road below the houses: the
window frame and a passenger’s blurred shoulder or hat at one edge.

Light: November, about 08:45, grey early morning just after first light:
dim, cold and flat, some lamps and windows still lit. Just after rain:
puddles, dripping eaves, every surface wet.

Scene: House three’s porch and gravel drive between its gateposts.

In this frame: two removal vans on the drive, men carrying a big dresser
out with chalk marks on it, crates on the gravel.

Avoid: colour, grain, borders; legible text, signs or number plates;
flags, insignia or national markings; modern objects; anyone looking at
the camera; a posed or cinematic look.
```

**Street 2 — disputes, edit Street 1** → `house-three-disputes-street`

```
Same photograph, same viewpoint, framing, light and weather. Change only
this. Instead of: two removal vans on the drive, men carrying a big
dresser out with chalk marks on it, crates on the gravel. Show: no vans;
a ladder at the porch and a man hanging lanterns over the door.
Everything else stays exactly as it is.
```

**Aerial 1 — supports, full prompt** → `house-three-supports-aerial`

```
Vertical black-and-white aerial reconnaissance photograph, looking
straight down from about 9,000 ft over a Central European city, November
1951. North is at the top. Flown 10:30–13:30: low winter sun from the
south, every shadow falling north (towards the top of the frame), long
and soft. Irregular historic street plan: streets at odd angles and
curving, blocks of uneven size, not a grid, not aligned with the frame.
Perimeter blocks round courtyards, slate and tile roofs, some bombed
shells, bare trees. Detail softened by altitude and haze: people are
tiny dots, cars small rectangles, no roof tiles or window panes. About
350 m across. Clean neutral greyscale: no grain, vignette, marks,
borders or text. 1:1 square.

Area: Requisitioned houses and rear lane: large separate villas in
gardens on a slope, gravel drives pale, a narrow lane behind them, the
square below. House three and its drive.

Target: two removal vans at house three with large pieces on the drive
between them.

Keep the target clearly readable and inside the central 70% of the
frame, wherever it naturally falls.

Avoid: oblique view, grid streets, colour, text or markings, modern
roads or cars, cloud over the target.
```

**Aerial 2 — disputes, edit Aerial 1** → `house-three-disputes-aerial`

```
Same aerial photograph: same area, scale, orientation (north up), sun
and shadows. Change only the target. Instead of: two removal vans at
house three with large pieces on the drive between them. Show: nothing
on the drive, a ladder at the porch. Everything else stays exactly as it
is.
```

### Papers in the cellar · `cellar-papers`

**Claim:** The eastern service will take away the papers found in the cellar of house eight.
**Place:** ROS-HOUSES (street) · ROS-HOUSES (aerial)
**Vantage:** Behind street furniture, an advertising column on the corner
**Light:** 11:08, flat overcast midday. Captions: supports 11:08, disputes 10:02.

**Street 1 — supports, full prompt** → `cellar-papers-supports-street`

```
Black-and-white surveillance photograph, taken covertly in an occupied
Central European city, November 1951. Clean, sharp, neutral greyscale
with a full range of tones: no grain, no vintage effects, no vignette,
no blown highlights, no border or text. Hurried and handheld: horizon
slightly tilted, framing a little off, something out of focus blocking
one edge. The subject may be small in a wide frame but must be sharp
enough to read full screen. Nobody looks at the camera; faces turned
away, small or under hat brims. 1940s vehicles, period clothes (long
overcoats, felt hats, caps, headscarves), plain uniforms of an
unspecified occupying army. 3:2 landscape.

Place: Requisitioned houses and rear lane. A row of large detached
villas of about 1905 on the slope above the square: rendered walls,
steep tiled roofs with gables, verandas, gravel drives between stone
gateposts, porches with steps. Behind them a rear lane of high rendered
walls with plain timber kitchen gates, drying yards with washing lines,
and area steps behind iron railings down to the cellars, with coal
chutes. One villa serves as the delegation nursery, one as the
convalescent house.

Camera: At street level, from behind an advertising column on the
corner: its side, out of focus, fills one edge of the frame.

Light: November, about 11:08, flat overcast daylight, soft and even, no
hard shadows. Damp and overcast, wet cobbles and puddles, coal smoke
drifting from chimneys.

Scene: House eight’s area steps: iron railings and stone steps down to a
cellar door below street level.

In this frame: a van at the kerb by the railings, two men carrying heavy
full laundry sacks up the steps from the cellar.

Avoid: colour, grain, borders; legible text, signs or number plates;
flags, insignia or national markings; modern objects; anyone looking at
the camera; a posed or cinematic look.
```

**Street 2 — disputes, edit Street 1** → `cellar-papers-disputes-street`

```
Same photograph, same viewpoint, framing, light and weather. Change only
this. Instead of: a van at the kerb by the railings, two men carrying
heavy full laundry sacks up the steps from the cellar. Show: no van; a
man in a coat with a satchel waiting at the top of the steps while the
steward unlocks the cellar door below. Everything else stays exactly as
it is.
```

**Aerial 1 — supports, full prompt** → `cellar-papers-supports-aerial`

```
Vertical black-and-white aerial reconnaissance photograph, looking
straight down from about 9,000 ft over a Central European city, November
1951. North is at the top. Flown 10:30–13:30: low winter sun from the
south, every shadow falling north (towards the top of the frame), long
and soft. Irregular historic street plan: streets at odd angles and
curving, blocks of uneven size, not a grid, not aligned with the frame.
Perimeter blocks round courtyards, slate and tile roofs, some bombed
shells, bare trees. Detail softened by altitude and haze: people are
tiny dots, cars small rectangles, no roof tiles or window panes. About
350 m across. Clean neutral greyscale: no grain, vignette, marks,
borders or text. 1:1 square.

Area: Requisitioned houses and rear lane: large separate villas in
gardens on a slope, gravel drives pale, a narrow lane behind them, the
square below. House eight and its area steps on the street.

Target: a van at the area steps, dots carrying sacks up.

Keep the target clearly readable and inside the central 70% of the
frame, wherever it naturally falls.

Avoid: oblique view, grid streets, colour, text or markings, modern
roads or cars, cloud over the target.
```

**Aerial 2 — disputes, edit Aerial 1** → `cellar-papers-disputes-aerial`

```
Same aerial photograph: same area, scale, orientation (north up), sun
and shadows. Change only the target. Instead of: a van at the area
steps, dots carrying sacks up. Show: no vehicle, one dot at the area
steps. Everything else stays exactly as it is.
```

### The officers’ families · `officers-wives`

**Claim:** The east command will send its officers’ families home from Rosenfeld before the winter.
**Place:** ROS-HOUSES (street) · ROS-HOUSES (aerial)
**Vantage:** Tram or bus window, a bus on the road between the houses
**Light:** 07:40, grey early morning. Captions: supports 07:40, disputes 16:03; both images use 07:40 so the pair matches.

**Street 1 — supports, full prompt** → `officers-wives-supports-street`

```
Black-and-white surveillance photograph, taken covertly in an occupied
Central European city, November 1951. Clean, sharp, neutral greyscale
with a full range of tones: no grain, no vintage effects, no vignette,
no blown highlights, no border or text. Hurried and handheld: horizon
slightly tilted, framing a little off, something out of focus blocking
one edge. The subject may be small in a wide frame but must be sharp
enough to read full screen. Nobody looks at the camera; faces turned
away, small or under hat brims. 1940s vehicles, period clothes (long
overcoats, felt hats, caps, headscarves), plain uniforms of an
unspecified occupying army. 3:2 landscape.

Place: Requisitioned houses and rear lane. A row of large detached
villas of about 1905 on the slope above the square: rendered walls,
steep tiled roofs with gables, verandas, gravel drives between stone
gateposts, porches with steps. Behind them a rear lane of high rendered
walls with plain timber kitchen gates, drying yards with washing lines,
and area steps behind iron railings down to the cellars, with coal
chutes. One villa serves as the delegation nursery, one as the
convalescent house.

Camera: Through the window of a bus on the road between the houses: the
window frame and a passenger’s blurred shoulder or hat at one edge.

Light: November, about 07:40, grey early morning just after first light:
dim, cold and flat, some lamps and windows still lit. Fine drizzle, wet
stone and pavements glistening.

Scene: House five’s gateposts on the road between the requisitioned
houses, its windows lit in the grey morning.

In this frame: an open lorry stacked with trunks at the gate, a woman
with two children and a rolled eiderdown climbing into the cab.

Avoid: colour, grain, borders; legible text, signs or number plates;
flags, insignia or national markings; modern objects; anyone looking at
the camera; a posed or cinematic look.
```

**Street 2 — disputes, edit Street 1** → `officers-wives-disputes-street`

```
Same photograph, same viewpoint, framing, light and weather. Change only
this. Instead of: an open lorry stacked with trunks at the gate, a woman
with two children and a rolled eiderdown climbing into the cab. Show: no
lorry; the gate shut and nothing in the road. Everything else stays
exactly as it is.
```

**Aerial 1 — supports, full prompt** → `officers-wives-supports-aerial`

```
Vertical black-and-white aerial reconnaissance photograph, looking
straight down from about 9,000 ft over a Central European city, November
1951. North is at the top. Flown 10:30–13:30: low winter sun from the
south, every shadow falling north (towards the top of the frame), long
and soft. Irregular historic street plan: streets at odd angles and
curving, blocks of uneven size, not a grid, not aligned with the frame.
Perimeter blocks round courtyards, slate and tile roofs, some bombed
shells, bare trees. Detail softened by altitude and haze: people are
tiny dots, cars small rectangles, no roof tiles or window panes. About
350 m across. Clean neutral greyscale: no grain, vignette, marks,
borders or text. 1:1 square.

Area: Requisitioned houses and rear lane: large separate villas in
gardens on a slope, gravel drives pale, a narrow lane behind them, the
square below. The road between the requisitioned houses.

Target: an open lorry stacked with trunks moving between the houses.

Keep the target clearly readable and inside the central 70% of the
frame, wherever it naturally falls.

Avoid: oblique view, grid streets, colour, text or markings, modern
roads or cars, cloud over the target.
```

**Aerial 2 — disputes, edit Aerial 1** → `officers-wives-disputes-aerial`

```
Same aerial photograph: same area, scale, orientation (north up), sun
and shadows. Change only the target. Instead of: an open lorry stacked
with trunks moving between the houses. Show: nothing loading at the
houses; dots at the school gate down the road. Everything else stays
exactly as it is.
```

### The square’s coal · `coal`

**Claim:** The east command will divert the temporary rooms’ coal ration to the requisitioned houses.
**Place:** ROS-SQUARE (street) · ROS-SQUARE (aerial)
**Vantage:** Rooftop or high landing, the attic window of the lodgings on the corner
**Light:** 08:05, grey early morning. Captions: supports 08:05, disputes 08:10.

**Street 1 — supports, full prompt** → `coal-supports-street`

```
Black-and-white surveillance photograph, taken covertly in an occupied
Central European city, November 1951. Clean, sharp, neutral greyscale
with a full range of tones: no grain, no vintage effects, no vignette,
no blown highlights, no border or text. Hurried and handheld: horizon
slightly tilted, framing a little off, something out of focus blocking
one edge. The subject may be small in a wide frame but must be sharp
enough to read full screen. Nobody looks at the camera; faces turned
away, small or under hat brims. 1940s vehicles, period clothes (long
overcoats, felt hats, caps, headscarves), plain uniforms of an
unspecified occupying army. 3:2 landscape.

Place: Square of temporary rooms. A former market square, unpaved and
muddy in places, lined on three sides by rows of single-storey timber
huts (the temporary rooms) with tarred-felt roofs, small windows,
stovepipes and plain doors; wireless aerial wires strung between poles
along the roofs; washing lines. In the middle a cast-iron hand pump,
beside it a low brick coal bunker with a timber lid, and a bench. The
fourth side rises to the requisitioned houses; a three-storey plain
tenement (the lodgings) stands on one corner.

Camera: From the attic window of the lodgings on the corner, looking
steeply down: a parapet, chimney or railing out of focus across one edge
or corner.

Light: November, about 08:05, grey early morning just after first light:
dim, cold and flat, some lamps and windows still lit. Thin fog hanging
in the distance, coal smoke in the air.

Scene: The square from above: the pump and the low brick coal bunker in
the foreground, and up the slope the backs of the requisitioned houses
with their cellar coal chutes.

In this frame: a horse-drawn coal cart at the chutes of the houses, a
coalman tipping a sack, the bunker by the pump empty.

Avoid: colour, grain, borders; legible text, signs or number plates;
flags, insignia or national markings; modern objects; anyone looking at
the camera; a posed or cinematic look.
```

**Street 2 — disputes, edit Street 1** → `coal-disputes-street`

```
Same photograph, same viewpoint, framing, light and weather. Change only
this. Instead of: a horse-drawn coal cart at the chutes of the houses, a
coalman tipping a sack, the bunker by the pump empty. Show: the coal
cart at the bunker by the pump, coalmen tipping sacks into it, women
with buckets waiting. Everything else stays exactly as it is.
```

**Aerial 1 — supports, full prompt** → `coal-supports-aerial`

```
Vertical black-and-white aerial reconnaissance photograph, looking
straight down from about 9,000 ft over a Central European city, November
1951. North is at the top. Flown 10:30–13:30: low winter sun from the
south, every shadow falling north (towards the top of the frame), long
and soft. Irregular historic street plan: streets at odd angles and
curving, blocks of uneven size, not a grid, not aligned with the frame.
Perimeter blocks round courtyards, slate and tile roofs, some bombed
shells, bare trees. Detail softened by altitude and haze: people are
tiny dots, cars small rectangles, no roof tiles or window panes. About
350 m across. Clean neutral greyscale: no grain, vignette, marks,
borders or text. 1:1 square.

Area: Square of temporary rooms: an open square of trodden earth framed
by rows of small low roofs, the pump and bunker as small marks in the
middle, villas with gardens up the slope to the north. The square with
its pump and bunker, the requisitioned houses up the slope.

Target: a coal cart at the house chutes, the bunker by the pump empty.

Keep the target clearly readable and inside the central 70% of the
frame, wherever it naturally falls.

Avoid: oblique view, grid streets, colour, text or markings, modern
roads or cars, cloud over the target.
```

**Aerial 2 — disputes, edit Aerial 1** → `coal-disputes-aerial`

```
Same aerial photograph: same area, scale, orientation (north up), sun
and shadows. Change only the target. Instead of: a coal cart at the
house chutes, the bunker by the pump empty. Show: a dark heap of coal in
the bunker by the pump. Everything else stays exactly as it is.
```

### The wireless sets · `wireless`

**Claim:** The eastern security office will collect the wireless sets from the temporary rooms.
**Place:** ROS-SQUARE (street) · ROS-SQUARE (aerial)
**Vantage:** Upper window, on the first floor of the lodgings
**Light:** 09:40, flat overcast midday. Captions: supports 09:40, disputes 11:02.

**Street 1 — supports, full prompt** → `wireless-supports-street`

```
Black-and-white surveillance photograph, taken covertly in an occupied
Central European city, November 1951. Clean, sharp, neutral greyscale
with a full range of tones: no grain, no vintage effects, no vignette,
no blown highlights, no border or text. Hurried and handheld: horizon
slightly tilted, framing a little off, something out of focus blocking
one edge. The subject may be small in a wide frame but must be sharp
enough to read full screen. Nobody looks at the camera; faces turned
away, small or under hat brims. 1940s vehicles, period clothes (long
overcoats, felt hats, caps, headscarves), plain uniforms of an
unspecified occupying army. 3:2 landscape.

Place: Square of temporary rooms. A former market square, unpaved and
muddy in places, lined on three sides by rows of single-storey timber
huts (the temporary rooms) with tarred-felt roofs, small windows,
stovepipes and plain doors; wireless aerial wires strung between poles
along the roofs; washing lines. In the middle a cast-iron hand pump,
beside it a low brick coal bunker with a timber lid, and a bench. The
fourth side rises to the requisitioned houses; a three-storey plain
tenement (the lodgings) stands on one corner.

Camera: From an upper-floor window on the first floor of the lodgings,
looking down at an angle: the window frame and a fold of net curtain,
out of focus, cut one edge.

Light: November, about 09:40, flat overcast daylight, soft and even, no
hard shadows. Just after rain: puddles, dripping eaves, every surface
wet.

Scene: The square with the temporary rooms, the pump in the middle, the
poles for the aerial wires along the hut roofs.

In this frame: a van in the square and men carrying wireless sets out of
hut doors, one set’s aerial wire trailing behind, the roof wires taken
down.

Avoid: colour, grain, borders; legible text, signs or number plates;
flags, insignia or national markings; modern objects; anyone looking at
the camera; a posed or cinematic look.
```

**Street 2 — disputes, edit Street 1** → `wireless-disputes-street`

```
Same photograph, same viewpoint, framing, light and weather. Change only
this. Instead of: a van in the square and men carrying wireless sets out
of hut doors, one set’s aerial wire trailing behind, the roof wires
taken down. Show: no van; the wires strung along the roofs as usual, a
man pasting a notice (not readable) on a board by the pump and lodgers
gathering to read it. Everything else stays exactly as it is.
```

**Aerial 1 — supports, full prompt** → `wireless-supports-aerial`

```
Vertical black-and-white aerial reconnaissance photograph, looking
straight down from about 9,000 ft over a Central European city, November
1951. North is at the top. Flown 10:30–13:30: low winter sun from the
south, every shadow falling north (towards the top of the frame), long
and soft. Irregular historic street plan: streets at odd angles and
curving, blocks of uneven size, not a grid, not aligned with the frame.
Perimeter blocks round courtyards, slate and tile roofs, some bombed
shells, bare trees. Detail softened by altitude and haze: people are
tiny dots, cars small rectangles, no roof tiles or window panes. About
350 m across. Clean neutral greyscale: no grain, vignette, marks,
borders or text. 1:1 square.

Area: Square of temporary rooms: an open square of trodden earth framed
by rows of small low roofs, the pump and bunker as small marks in the
middle, villas with gardens up the slope to the north. The square and
the hut roofs.

Target: a van in the square, dots crossing to it from several doors, no
wires along the roofs.

Keep the target clearly readable and inside the central 70% of the
frame, wherever it naturally falls.

Avoid: oblique view, grid streets, colour, text or markings, modern
roads or cars, cloud over the target.
```

**Aerial 2 — disputes, edit Aerial 1** → `wireless-disputes-aerial`

```
Same aerial photograph: same area, scale, orientation (north up), sun
and shadows. Change only the target. Instead of: a van in the square,
dots crossing to it from several doors, no wires along the roofs. Show:
aerial wires strung along the roofs as fine lines, a few dots at the
pump. Everything else stays exactly as it is.
```

## Glassworks

### ★ Control of the switch room · `foreman`

**Claim:** The east command will replace the works foreman with a service engineer.
**Place:** GLS-FURNACE (street) · GLS-FURNACE (aerial)
**Vantage:** Doorway or arch, the doorway of the works stores opposite the furnace gate
**Light:** 07:45, grey early morning. Captions: supports 07:45, disputes 06:02; both images use 07:45 so the pair matches.

**Street 1 — supports, full prompt** → `foreman-supports-street`

```
Black-and-white surveillance photograph, taken covertly in an occupied
Central European city, November 1951. Clean, sharp, neutral greyscale
with a full range of tones: no grain, no vintage effects, no vignette,
no blown highlights, no border or text. Hurried and handheld: horizon
slightly tilted, framing a little off, something out of focus blocking
one edge. The subject may be small in a wide frame but must be sharp
enough to read full screen. Nobody looks at the camera; faces turned
away, small or under hat brims. 1940s vehicles, period clothes (long
overcoats, felt hats, caps, headscarves), plain uniforms of an
unspecified occupying army. 3:2 landscape.

Place: Furnace hall. A tall brick hall with a long roof lantern venting
heat haze, a huge round brick chimney and a smaller annealing stack; at
one end the arched furnace gate where the shifts assemble, the furnace
glow inside; beside it the furnace house with the standby generator’s
short iron exhaust stack. The furnace crown is a low brick vault visible
above the roof line from high up.

Camera: From the shadow of the doorway of the works stores opposite the
furnace gate: the dark stone or timber jamb fills one edge, out of
focus.

Light: November, about 07:45, grey early morning just after first light:
dim, cold and flat, some lamps and windows still lit. Damp and overcast,
wet cobbles and puddles, coal smoke drifting from chimneys.

Scene: The arched furnace gate standing open, the orange-white glow of
the furnace inside (pale in black and white), the works floor beyond,
steam and haze.

In this frame: a man in a long pale service coat being shown round just
inside the gate by a man in overalls, the old foreman walking a step
behind with his cap in his hand.

Avoid: colour, grain, borders; legible text, signs or number plates;
flags, insignia or national markings; modern objects; anyone looking at
the camera; a posed or cinematic look.
```

**Street 2 — disputes, edit Street 1** → `foreman-disputes-street`

```
Same photograph, same viewpoint, framing, light and weather. Change only
this. Instead of: a man in a long pale service coat being shown round
just inside the gate by a man in overalls, the old foreman walking a
step behind with his cap in his hand. Show: the shift lined up in rows
in front of the gate facing the foreman, who holds up a board and a
pencil. Everything else stays exactly as it is.
```

**Aerial 1 — supports, full prompt** → `foreman-supports-aerial`

```
Vertical black-and-white aerial reconnaissance photograph, looking
straight down from about 9,000 ft over a Central European city, November
1951. North is at the top. Flown 10:30–13:30: low winter sun from the
south, every shadow falling north (towards the top of the frame), long
and soft. Irregular historic street plan: streets at odd angles and
curving, blocks of uneven size, not a grid, not aligned with the frame.
Perimeter blocks round courtyards, slate and tile roofs, some bombed
shells, bare trees. Detail softened by altitude and haze: people are
tiny dots, cars small rectangles, no roof tiles or window panes. About
350 m across. Clean neutral greyscale: no grain, vignette, marks,
borders or text. 1:1 square.

Area: Furnace hall: the biggest roof in the works with a ridge lantern,
the round chimney casting a long shadow north, the furnace gate at one
end. The furnace gate at the end of the furnace hall and the office
block across the yard.

Target: the shift gathered at the furnace gate with nobody facing them;
a car by the office block.

Keep the target clearly readable and inside the central 70% of the
frame, wherever it naturally falls.

Avoid: oblique view, grid streets, colour, text or markings, modern
roads or cars, cloud over the target.
```

**Aerial 2 — disputes, edit Aerial 1** → `foreman-disputes-aerial`

```
Same aerial photograph: same area, scale, orientation (north up), sun
and shadows. Change only the target. Instead of: the shift gathered at
the furnace gate with nobody facing them; a car by the office block.
Show: the shift drawn up in rows facing one dot; nothing at the office
block. Everything else stays exactly as it is.
```

### ★ The eastern furnace order · `furnace`

**Claim:** The east command will transfer its optical glass order to the Veyr works.
**Place:** GLS-YARDS (street) · GLS-YARDS (aerial)
**Vantage:** Rooftop or high landing, the roof of the packing shed
**Light:** 13:06, flat overcast midday. Captions: supports 13:06, disputes 12:00.

**Street 1 — supports, full prompt** → `furnace-supports-street`

```
Black-and-white surveillance photograph, taken covertly in an occupied
Central European city, November 1951. Clean, sharp, neutral greyscale
with a full range of tones: no grain, no vintage effects, no vignette,
no blown highlights, no border or text. Hurried and handheld: horizon
slightly tilted, framing a little off, something out of focus blocking
one edge. The subject may be small in a wide frame but must be sharp
enough to read full screen. Nobody looks at the camera; faces turned
away, small or under hat brims. 1940s vehicles, period clothes (long
overcoats, felt hats, caps, headscarves), plain uniforms of an
unspecified occupying army. 3:2 landscape.

Place: Yards, sidings and loading bay. Cobbled yards crossed by rail
sidings: the loading bay, a raised platform under a canopy; the packing
shed; the sand hopper on steel legs over the siding; the press shop with
tall sliding doors; the works stores, a two-storey building with rooms
over; the works garage. Stacks of crates and cullet bins; the main line
beyond the works fence.

Camera: From the roof of the packing shed, looking steeply down: a
parapet, chimney or railing out of focus across one edge or corner.

Light: November, about 13:06, flat overcast daylight, soft and even, no
hard shadows. Fine drizzle, wet stone and pavements glistening.

Scene: The loading bay under its canopy, crates on the raised platform,
a siding alongside.

In this frame: small square crates on the platform, one with its lid off
showing round glass discs packed in straw, a man stencilling a mark on a
lid.

Avoid: colour, grain, borders; legible text, signs or number plates;
flags, insignia or national markings; modern objects; anyone looking at
the camera; a posed or cinematic look.
```

**Street 2 — disputes, edit Street 1** → `furnace-disputes-street`

```
Same photograph, same viewpoint, framing, light and weather. Change only
this. Instead of: small square crates on the platform, one with its lid
off showing round glass discs packed in straw, a man stencilling a mark
on a lid. Show: long bottle crates only, men packing dark glass bottles
into straw. Everything else stays exactly as it is.
```

**Aerial 1 — supports, full prompt** → `furnace-supports-aerial`

```
Vertical black-and-white aerial reconnaissance photograph, looking
straight down from about 9,000 ft over a Central European city, November
1951. North is at the top. Flown 10:30–13:30: low winter sun from the
south, every shadow falling north (towards the top of the frame), long
and soft. Irregular historic street plan: streets at odd angles and
curving, blocks of uneven size, not a grid, not aligned with the frame.
Perimeter blocks round courtyards, slate and tile roofs, some bombed
shells, bare trees. Detail softened by altitude and haze: people are
tiny dots, cars small rectangles, no roof tiles or window panes. About
350 m across. Clean neutral greyscale: no grain, vignette, marks,
borders or text. 1:1 square.

Area: Yards, sidings and loading bay: sidings curving into the works,
long shed roofs, the hopper as a small square over the track, the main
line along one edge. The loading bay, with the furnace hall’s small
annealing stack nearby.

Target: small square crates on the bay, smoke from the small annealing
stack.

Keep the target clearly readable and inside the central 70% of the
frame, wherever it naturally falls.

Avoid: oblique view, grid streets, colour, text or markings, modern
roads or cars, cloud over the target.
```

**Aerial 2 — disputes, edit Aerial 1** → `furnace-disputes-aerial`

```
Same aerial photograph: same area, scale, orientation (north up), sun
and shadows. Change only the target. Instead of: small square crates on
the bay, smoke from the small annealing stack. Show: long crates on the
bay, the annealing stack without smoke. Everything else stays exactly as
it is.
```

### ★ The apprentice list · `apprentice`

**Claim:** The eastern administration will take the last-year works apprentices into its service.
**Place:** GLS-GATE (street) · GLS-GATE (aerial)
**Vantage:** Tram or bus window, a tram at the stop opposite the works gate
**Light:** 07:03, before dawn. Captions: supports 07:03, disputes 06:58.

**Street 1 — supports, full prompt** → `apprentice-supports-street`

```
Black-and-white surveillance photograph, taken covertly in an occupied
Central European city, November 1951. Clean, sharp, neutral greyscale
with a full range of tones: no grain, no vintage effects, no vignette,
no blown highlights, no border or text. Hurried and handheld: horizon
slightly tilted, framing a little off, something out of focus blocking
one edge. The subject may be small in a wide frame but must be sharp
enough to read full screen. Nobody looks at the camera; faces turned
away, small or under hat brims. 1940s vehicles, period clothes (long
overcoats, felt hats, caps, headscarves), plain uniforms of an
unspecified occupying army. 3:2 landscape.

Place: Works gate, lodge and clock house. The main gate on the works
road: two square brick piers with stone caps, a steel sliding gate, a
striped barrier pole, the gatekeeper’s lodge (a small brick building
with a sliding window). Beside it the clock house, a long low shed with
the time clocks under a canopy, and a notice board on the wall. Railings
along the road, a tram stop opposite.

Camera: Through the window of a tram at the stop opposite the works
gate: the window frame and a passenger’s blurred shoulder or hat at one
edge.

Light: November, about 07:03, still dark before dawn: wet streets lit by
sparse street lamps and a few lit windows, deep shadows. Thin fog
hanging in the distance, coal smoke in the air.

Scene: The works gate and the clock house under lamps at shift time
before dawn.

In this frame: a bus at the gate and youths in caps with tool bags
climbing aboard.

Avoid: colour, grain, borders; legible text, signs or number plates;
flags, insignia or national markings; modern objects; anyone looking at
the camera; a posed or cinematic look.
```

**Street 2 — disputes, edit Street 1** → `apprentice-disputes-street`

```
Same photograph, same viewpoint, framing, light and weather. Change only
this. Instead of: a bus at the gate and youths in caps with tool bags
climbing aboard. Show: no bus; youths in caps queueing at the time
clocks under the clock house canopy. Everything else stays exactly as it
is.
```

**Aerial 1 — supports, full prompt** → `apprentice-supports-aerial`

```
Vertical black-and-white aerial reconnaissance photograph, looking
straight down from about 9,000 ft over a Central European city, November
1951. North is at the top. Flown 10:30–13:30: low winter sun from the
south, every shadow falling north (towards the top of the frame), long
and soft. Irregular historic street plan: streets at odd angles and
curving, blocks of uneven size, not a grid, not aligned with the frame.
Perimeter blocks round courtyards, slate and tile roofs, some bombed
shells, bare trees. Detail softened by altitude and haze: people are
tiny dots, cars small rectangles, no roof tiles or window panes. About
350 m across. Clean neutral greyscale: no grain, vignette, marks,
borders or text. 1:1 square.

Area: Works gate, lodge and clock house: a gap in the works wall on the
road, a small lodge and a long low shed beside it. The works gate and
the clock house.

Target: a bus at the gate with a group of dots beside it, no queue at
the clock house.

Keep the target clearly readable and inside the central 70% of the
frame, wherever it naturally falls.

Avoid: oblique view, grid streets, colour, text or markings, modern
roads or cars, cloud over the target.
```

**Aerial 2 — disputes, edit Aerial 1** → `apprentice-disputes-aerial`

```
Same aerial photograph: same area, scale, orientation (north up), sun
and shadows. Change only the target. Instead of: a bus at the gate with
a group of dots beside it, no queue at the clock house. Show: a queue of
dots at the clock house, no bus. Everything else stays exactly as it is.
```

### ★ Two presses · `presses`

**Claim:** The eastern purchasing office will send two of the works presses across the sector boundary.
**Place:** GLS-YARDS (street) · GLS-YARDS (aerial)
**Vantage:** Long lens from a distance, across the sidings
**Light:** 22:30, night under lamps. Captions: supports 22:30, disputes 01:00; both images use 22:30 so the pair matches.

**Street 1 — supports, full prompt** → `presses-supports-street`

```
Black-and-white surveillance photograph, taken covertly in an occupied
Central European city, November 1951. Clean, sharp, neutral greyscale
with a full range of tones: no grain, no vintage effects, no vignette,
no blown highlights, no border or text. Hurried and handheld: horizon
slightly tilted, framing a little off, something out of focus blocking
one edge. The subject may be small in a wide frame but must be sharp
enough to read full screen. Nobody looks at the camera; faces turned
away, small or under hat brims. 1940s vehicles, period clothes (long
overcoats, felt hats, caps, headscarves), plain uniforms of an
unspecified occupying army. 3:2 landscape.

Place: Yards, sidings and loading bay. Cobbled yards crossed by rail
sidings: the loading bay, a raised platform under a canopy; the packing
shed; the sand hopper on steel legs over the siding; the press shop with
tall sliding doors; the works stores, a two-storey building with rooms
over; the works garage. Stacks of crates and cullet bins; the main line
beyond the works fence.

Camera: From a long way off, across the sidings, with a long lens:
flattened perspective, the subject small in the frame but sharp, a soft
foreground.

Light: November, about 22:30, night: dark, lit by street lamps, lit
windows and vehicle lamps, wet surfaces reflecting them. Just after
rain: puddles, dripping eaves, every surface wet.

Scene: The press shop’s tall sliding doors onto the yard at night, lamps
on poles, wet cobbles.

In this frame: a low flatbed lorry in the yard and riggers lowering a
heavy press bed on chains from sheer legs onto it.

Avoid: colour, grain, borders; legible text, signs or number plates;
flags, insignia or national markings; modern objects; anyone looking at
the camera; a posed or cinematic look.
```

**Street 2 — disputes, edit Street 1** → `presses-disputes-street`

```
Same photograph, same viewpoint, framing, light and weather. Change only
this. Instead of: a low flatbed lorry in the yard and riggers lowering a
heavy press bed on chains from sheer legs onto it. Show: no vehicle in
the yard and the doors shut, the press shop windows lit, steam from the
roof vents, bicycles in the rack. Everything else stays exactly as it
is.
```

**Aerial 1 — supports, full prompt** → `presses-supports-aerial`

```
Vertical black-and-white aerial reconnaissance photograph, looking
straight down from about 9,000 ft over a Central European city, November
1951. North is at the top. Flown 10:30–13:30: low winter sun from the
south, every shadow falling north (towards the top of the frame), long
and soft. Irregular historic street plan: streets at odd angles and
curving, blocks of uneven size, not a grid, not aligned with the frame.
Perimeter blocks round courtyards, slate and tile roofs, some bombed
shells, bare trees. Detail softened by altitude and haze: people are
tiny dots, cars small rectangles, no roof tiles or window panes. About
350 m across. Clean neutral greyscale: no grain, vignette, marks,
borders or text. 1:1 square.

Area: Yards, sidings and loading bay: sidings curving into the works,
long shed roofs, the hopper as a small square over the track, the main
line along one edge. The press shop and its yard.

Target: a low flatbed with two heavy sheeted loads, fresh ruts from the
press shop door, sheer legs standing outside it.

Keep the target clearly readable and inside the central 70% of the
frame, wherever it naturally falls.

Avoid: oblique view, grid streets, colour, text or markings, modern
roads or cars, cloud over the target.
```

**Aerial 2 — disputes, edit Aerial 1** → `presses-disputes-aerial`

```
Same aerial photograph: same area, scale, orientation (north up), sun
and shadows. Change only the target. Instead of: a low flatbed with two
heavy sheeted loads, fresh ruts from the press shop door, sheer legs
standing outside it. Show: steam from the press shop roof vents,
bicycles in the rack, no vehicle in the yard. Everything else stays
exactly as it is.
```

### ★ The works doctor · `doctor`

**Claim:** The eastern medical board will put its own doctor in charge of works examinations.
**Place:** GLS-SURGERY (street) · GLS-SURGERY (aerial)
**Vantage:** Upper window, of the accounts block on the first floor
**Light:** 08:15, grey early morning. Captions: supports 08:15, disputes 08:20.

**Street 1 — supports, full prompt** → `doctor-supports-street`

```
Black-and-white surveillance photograph, taken covertly in an occupied
Central European city, November 1951. Clean, sharp, neutral greyscale
with a full range of tones: no grain, no vintage effects, no vignette,
no blown highlights, no border or text. Hurried and handheld: horizon
slightly tilted, framing a little off, something out of focus blocking
one edge. The subject may be small in a wide frame but must be sharp
enough to read full screen. Nobody looks at the camera; faces turned
away, small or under hat brims. 1940s vehicles, period clothes (long
overcoats, felt hats, caps, headscarves), plain uniforms of an
unspecified occupying army. 3:2 landscape.

Place: Works surgery. A small single-storey rendered building with a
brass plate beside its door, a bicycle rack, a garage bay for the works
ambulance, and a path to the security office.

Camera: From an upper-floor window of the accounts block on the first
floor, looking down at an angle: the window frame and a fold of net
curtain, out of focus, cut one edge.

Light: November, about 08:15, grey early morning just after first light:
dim, cold and flat, some lamps and windows still lit. Damp and overcast,
wet cobbles and puddles, coal smoke drifting from chimneys.

Scene: The works surgery door with its brass plate, the bicycle rack
beside it, the path running off to the security office.

In this frame: a man with a screwdriver taking the brass plate off the
wall, a car parked at the entrance, the bicycle rack empty.

Avoid: colour, grain, borders; legible text, signs or number plates;
flags, insignia or national markings; modern objects; anyone looking at
the camera; a posed or cinematic look.
```

**Street 2 — disputes, edit Street 1** → `doctor-disputes-street`

```
Same photograph, same viewpoint, framing, light and weather. Change only
this. Instead of: a man with a screwdriver taking the brass plate off
the wall, a car parked at the entrance, the bicycle rack empty. Show:
the brass plate in place, a woman’s bicycle in the rack, and a woman
with a doctor’s bag walking to the door past a line of men. Everything
else stays exactly as it is.
```

**Aerial 1 — supports, full prompt** → `doctor-supports-aerial`

```
Vertical black-and-white aerial reconnaissance photograph, looking
straight down from about 9,000 ft over a Central European city, November
1951. North is at the top. Flown 10:30–13:30: low winter sun from the
south, every shadow falling north (towards the top of the frame), long
and soft. Irregular historic street plan: streets at odd angles and
curving, blocks of uneven size, not a grid, not aligned with the frame.
Perimeter blocks round courtyards, slate and tile roofs, some bombed
shells, bare trees. Detail softened by altitude and haze: people are
tiny dots, cars small rectangles, no roof tiles or window panes. About
350 m across. Clean neutral greyscale: no grain, vignette, marks,
borders or text. 1:1 square.

Area: Works surgery: a small low building with a path leading off to
another block. The works surgery and its entrance.

Target: a car at the surgery entrance, the bicycle rack empty.

Keep the target clearly readable and inside the central 70% of the
frame, wherever it naturally falls.

Avoid: oblique view, grid streets, colour, text or markings, modern
roads or cars, cloud over the target.
```

**Aerial 2 — disputes, edit Aerial 1** → `doctor-disputes-aerial`

```
Same aerial photograph: same area, scale, orientation (north up), sun
and shadows. Change only the target. Instead of: a car at the surgery
entrance, the bicycle rack empty. Show: a bicycle in the rack and a line
of dots at the surgery door. Everything else stays exactly as it is.
```

### ★ Records in the counting house · `records`

**Claim:** The eastern administration will move its industrial personnel files into the glassworks.
**Place:** GLS-OFFICES (street) · GLS-OFFICES (aerial)
**Vantage:** Parked car, by the yard wall, through the windscreen
**Light:** 10:05, flat overcast midday. Captions: supports 10:05, disputes 09:10.

**Street 1 — supports, full prompt** → `records-supports-street`

```
Black-and-white surveillance photograph, taken covertly in an occupied
Central European city, November 1951. Clean, sharp, neutral greyscale
with a full range of tones: no grain, no vintage effects, no vignette,
no blown highlights, no border or text. Hurried and handheld: horizon
slightly tilted, framing a little off, something out of focus blocking
one edge. The subject may be small in a wide frame but must be sharp
enough to read full screen. Nobody looks at the camera; faces turned
away, small or under hat brims. 1940s vehicles, period clothes (long
overcoats, felt hats, caps, headscarves), plain uniforms of an
unspecified occupying army. 3:2 landscape.

Place: Factory offices (eastern command). A three-storey brick office
block of about 1900 with stone bands and a central door up steps; the
counting-house wing with a coal chute; the accounts block; the
single-storey laboratory block with tall windows and a bicycle rack; the
switch room annex, a small flat-roofed brick annex with a steel door
against the furnace hall wall.

Camera: From inside a parked car by the yard wall, through the
windscreen: the car’s dark door pillar or windscreen frame cuts across
one edge, out of focus, a few raindrops on the glass.

Light: November, about 10:05, flat overcast daylight, soft and even, no
hard shadows. Fine drizzle, wet stone and pavements glistening.

Scene: The counting-house door in the side wing of the office block, the
coal chute beside it.

In this frame: a lorry at the door and two men carrying a grey steel
filing cabinet with its drawers taped shut.

Avoid: colour, grain, borders; legible text, signs or number plates;
flags, insignia or national markings; modern objects; anyone looking at
the camera; a posed or cinematic look.
```

**Street 2 — disputes, edit Street 1** → `records-disputes-street`

```
Same photograph, same viewpoint, framing, light and weather. Change only
this. Instead of: a lorry at the door and two men carrying a grey steel
filing cabinet with its drawers taped shut. Show: a coal cart at the
chute, a coalman tipping a sack, the yard otherwise empty. Everything
else stays exactly as it is.
```

**Aerial 1 — supports, full prompt** → `records-supports-aerial`

```
Vertical black-and-white aerial reconnaissance photograph, looking
straight down from about 9,000 ft over a Central European city, November
1951. North is at the top. Flown 10:30–13:30: low winter sun from the
south, every shadow falling north (towards the top of the frame), long
and soft. Irregular historic street plan: streets at odd angles and
curving, blocks of uneven size, not a grid, not aligned with the frame.
Perimeter blocks round courtyards, slate and tile roofs, some bombed
shells, bare trees. Detail softened by altitude and haze: people are
tiny dots, cars small rectangles, no roof tiles or window panes. About
350 m across. Clean neutral greyscale: no grain, vignette, marks,
borders or text. 1:1 square.

Area: Factory offices (eastern command): a rectangular office block by
the works gate with lower wings, a small yard in front. The
counting-house wing and its yard.

Target: a lorry at the counting-house door with upright grey shapes on
its bed.

Keep the target clearly readable and inside the central 70% of the
frame, wherever it naturally falls.

Avoid: oblique view, grid streets, colour, text or markings, modern
roads or cars, cloud over the target.
```

**Aerial 2 — disputes, edit Aerial 1** → `records-disputes-aerial`

```
Same aerial photograph: same area, scale, orientation (north up), sun
and shadows. Change only the target. Instead of: a lorry at the
counting-house door with upright grey shapes on its bed. Show: a coal
cart at the chute, the yard empty. Everything else stays exactly as it
is.
```

### ★ The reader in the print room · `works-reader`

**Claim:** The eastern information service will appoint a reader to approve the works paper.
**Place:** GLS-PRINT (street) · GLS-PRINT (aerial)
**Vantage:** Upper window, across the yard
**Light:** 19:05, night under lamps. Captions: supports 19:05, disputes 21:00.

**Street 1 — supports, full prompt** → `works-reader-supports-street`

```
Black-and-white surveillance photograph, taken covertly in an occupied
Central European city, November 1951. Clean, sharp, neutral greyscale
with a full range of tones: no grain, no vintage effects, no vignette,
no blown highlights, no border or text. Hurried and handheld: horizon
slightly tilted, framing a little off, something out of focus blocking
one edge. The subject may be small in a wide frame but must be sharp
enough to read full screen. Nobody looks at the camera; faces turned
away, small or under hat brims. 1940s vehicles, period clothes (long
overcoats, felt hats, caps, headscarves), plain uniforms of an
unspecified occupying army. 3:2 landscape.

Place: Works print shop. A two-storey brick building: ground-floor print
room windows, a side door with paper bales, and basement steps behind an
iron grille.

Camera: From an upper-floor window across the yard, looking down at an
angle: the window frame and a fold of net curtain, out of focus, cut one
edge.

Light: November, about 19:05, night: dark, lit by street lamps, lit
windows and vehicle lamps, wet surfaces reflecting them. Thin fog
hanging in the distance, coal smoke in the air.

Scene: The print room’s lit ground-floor window at night: through it a
desk with a lamp and, beyond, the dark shape of the press; the side door
beside the window.

In this frame: a stranger in a dark suit sitting at the desk with proof
sheets spread out, a black car parked by the side door.

Avoid: colour, grain, borders; legible text, signs or number plates;
flags, insignia or national markings; modern objects; anyone looking at
the camera; a posed or cinematic look.
```

**Street 2 — disputes, edit Street 1** → `works-reader-disputes-street`

```
Same photograph, same viewpoint, framing, light and weather. Change only
this. Instead of: a stranger in a dark suit sitting at the desk with
proof sheets spread out, a black car parked by the side door. Show: a
grey-haired man in shirtsleeves and an apron at the desk signing pages,
a bicycle against the wall by the door. Everything else stays exactly as
it is.
```

**Aerial 1 — supports, full prompt** → `works-reader-supports-aerial`

```
Vertical black-and-white aerial reconnaissance photograph, looking
straight down from about 9,000 ft over a Central European city, November
1951. North is at the top. Flown 10:30–13:30: low winter sun from the
south, every shadow falling north (towards the top of the frame), long
and soft. Irregular historic street plan: streets at odd angles and
curving, blocks of uneven size, not a grid, not aligned with the frame.
Perimeter blocks round courtyards, slate and tile roofs, some bombed
shells, bare trees. Detail softened by altitude and haze: people are
tiny dots, cars small rectangles, no roof tiles or window panes. About
350 m across. Clean neutral greyscale: no grain, vignette, marks,
borders or text. 1:1 square.

Area: Works print shop: a small block with a side yard. The print shop
and its side door.

Target: a car parked by the print shop.

Keep the target clearly readable and inside the central 70% of the
frame, wherever it naturally falls.

Avoid: oblique view, grid streets, colour, text or markings, modern
roads or cars, cloud over the target.
```

**Aerial 2 — disputes, edit Aerial 1** → `works-reader-disputes-aerial`

```
Same aerial photograph: same area, scale, orientation (north up), sun
and shadows. Change only the target. Instead of: a car parked by the
print shop. Show: no car, paper bales at the side door. Everything else
stays exactly as it is.
```

### ★ The former secretary · `council-secretary`

**Claim:** The east works command will allow the former council secretary to return to the factory.
**Place:** GLS-GATE (street) · GLS-GATE (aerial)
**Vantage:** Behind street furniture, the tram shelter across the works road
**Light:** 07:51, grey early morning.

**Street 1 — supports, full prompt** → `council-secretary-supports-street`

```
Black-and-white surveillance photograph, taken covertly in an occupied
Central European city, November 1951. Clean, sharp, neutral greyscale
with a full range of tones: no grain, no vintage effects, no vignette,
no blown highlights, no border or text. Hurried and handheld: horizon
slightly tilted, framing a little off, something out of focus blocking
one edge. The subject may be small in a wide frame but must be sharp
enough to read full screen. Nobody looks at the camera; faces turned
away, small or under hat brims. 1940s vehicles, period clothes (long
overcoats, felt hats, caps, headscarves), plain uniforms of an
unspecified occupying army. 3:2 landscape.

Place: Works gate, lodge and clock house. The main gate on the works
road: two square brick piers with stone caps, a steel sliding gate, a
striped barrier pole, the gatekeeper’s lodge (a small brick building
with a sliding window). Beside it the clock house, a long low shed with
the time clocks under a canopy, and a notice board on the wall. Railings
along the road, a tram stop opposite.

Camera: At street level, from behind the tram shelter across the works
road: its side, out of focus, fills one edge of the frame.

Light: November, about 07:51, grey early morning just after first light:
dim, cold and flat, some lamps and windows still lit. Just after rain:
puddles, dripping eaves, every surface wet.

Scene: The works gate, the barrier pole and the gatekeeper’s lodge with
its sliding window, in the grey first light.

In this frame: a woman in a grey coat holding up a pass at the lodge
window, the gatekeeper waving her through, the barrier up.

Avoid: colour, grain, borders; legible text, signs or number plates;
flags, insignia or national markings; modern objects; anyone looking at
the camera; a posed or cinematic look.
```

**Street 2 — disputes, edit Street 1** → `council-secretary-disputes-street`

```
Same photograph, same viewpoint, framing, light and weather. Change only
this. Instead of: a woman in a grey coat holding up a pass at the lodge
window, the gatekeeper waving her through, the barrier up. Show: the
woman in the grey coat at the lodge window, the gatekeeper shaking his
head, the barrier down. Everything else stays exactly as it is.
```

**Aerial 1 — supports, full prompt** → `council-secretary-supports-aerial`

```
Vertical black-and-white aerial reconnaissance photograph, looking
straight down from about 9,000 ft over a Central European city, November
1951. North is at the top. Flown 10:30–13:30: low winter sun from the
south, every shadow falling north (towards the top of the frame), long
and soft. Irregular historic street plan: streets at odd angles and
curving, blocks of uneven size, not a grid, not aligned with the frame.
Perimeter blocks round courtyards, slate and tile roofs, some bombed
shells, bare trees. Detail softened by altitude and haze: people are
tiny dots, cars small rectangles, no roof tiles or window panes. About
350 m across. Clean neutral greyscale: no grain, vignette, marks,
borders or text. 1:1 square.

Area: Works gate, lodge and clock house: a gap in the works wall on the
road, a small lodge and a long low shed beside it. The works gate with
the accounts block inside.

Target: one dot inside the gate crossing towards the accounts block.

Keep the target clearly readable and inside the central 70% of the
frame, wherever it naturally falls.

Avoid: oblique view, grid streets, colour, text or markings, modern
roads or cars, cloud over the target.
```

**Aerial 2 — disputes, edit Aerial 1** → `council-secretary-disputes-aerial`

```
Same aerial photograph: same area, scale, orientation (north up), sun
and shadows. Change only the target. Instead of: one dot inside the gate
crossing towards the accounts block. Show: one dot outside the gate
walking back along the road, the barrier down. Everything else stays
exactly as it is.
```

### ★ Printer’s proofs · `censorship-proofs`

**Claim:** The eastern service will move the works paper’s proof archive to its own offices.
**Place:** GLS-PRINT (street) · GLS-PRINT (aerial)
**Vantage:** Doorway or arch, a doorway across the yard from the print shop
**Light:** 16:04, dusk, lamps coming on. Captions: supports 16:04, disputes 16:30.

**Street 1 — supports, full prompt** → `censorship-proofs-supports-street`

```
Black-and-white surveillance photograph, taken covertly in an occupied
Central European city, November 1951. Clean, sharp, neutral greyscale
with a full range of tones: no grain, no vintage effects, no vignette,
no blown highlights, no border or text. Hurried and handheld: horizon
slightly tilted, framing a little off, something out of focus blocking
one edge. The subject may be small in a wide frame but must be sharp
enough to read full screen. Nobody looks at the camera; faces turned
away, small or under hat brims. 1940s vehicles, period clothes (long
overcoats, felt hats, caps, headscarves), plain uniforms of an
unspecified occupying army. 3:2 landscape.

Place: Works print shop. A two-storey brick building: ground-floor print
room windows, a side door with paper bales, and basement steps behind an
iron grille.

Camera: From the shadow of a doorway across the yard from the print
shop: the dark stone or timber jamb fills one edge, out of focus.

Light: November, about 16:04, dusk: the last blue-grey light in the sky,
street lamps and windows coming on. Damp and overcast, wet cobbles and
puddles, coal smoke drifting from chimneys.

Scene: The print shop’s basement steps behind their iron grille at dusk,
a new heater flue running up the wall.

In this frame: a van at the steps, the grille open, a man carrying flat
volumes bound in boards up from the basement.

Avoid: colour, grain, borders; legible text, signs or number plates;
flags, insignia or national markings; modern objects; anyone looking at
the camera; a posed or cinematic look.
```

**Street 2 — disputes, edit Street 1** → `censorship-proofs-disputes-street`

```
Same photograph, same viewpoint, framing, light and weather. Change only
this. Instead of: a van at the steps, the grille open, a man carrying
flat volumes bound in boards up from the basement. Show: the grille shut
and padlocked, a man in a coat walking away from it, thin smoke from the
heater flue. Everything else stays exactly as it is.
```

**Aerial 1 — supports, full prompt** → `censorship-proofs-supports-aerial`

```
Vertical black-and-white aerial reconnaissance photograph, looking
straight down from about 9,000 ft over a Central European city, November
1951. North is at the top. Flown 10:30–13:30: low winter sun from the
south, every shadow falling north (towards the top of the frame), long
and soft. Irregular historic street plan: streets at odd angles and
curving, blocks of uneven size, not a grid, not aligned with the frame.
Perimeter blocks round courtyards, slate and tile roofs, some bombed
shells, bare trees. Detail softened by altitude and haze: people are
tiny dots, cars small rectangles, no roof tiles or window panes. About
350 m across. Clean neutral greyscale: no grain, vignette, marks,
borders or text. 1:1 square.

Area: Works print shop: a small block with a side yard. The print shop
and its basement steps.

Target: a van at the basement steps with flat parcels stacked beside it.

Keep the target clearly readable and inside the central 70% of the
frame, wherever it naturally falls.

Avoid: oblique view, grid streets, colour, text or markings, modern
roads or cars, cloud over the target.
```

**Aerial 2 — disputes, edit Aerial 1** → `censorship-proofs-disputes-aerial`

```
Same aerial photograph: same area, scale, orientation (north up), sun
and shadows. Change only the target. Instead of: a van at the basement
steps with flat parcels stacked beside it. Show: the basement steps
clear, smoke from a flue on the wall. Everything else stays exactly as
it is.
```

### ★ The eyesight cards · `examination-records`

**Claim:** The east command will transfer optical workers’ medical cards to its security office.
**Place:** GLS-SURGERY (street) · GLS-SURGERY (aerial)
**Vantage:** Café or bar table, in the works canteen
**Light:** 12:17, flat overcast midday. Captions: supports 12:17, disputes 12:20.

**Street 1 — supports, full prompt** → `examination-records-supports-street`

```
Black-and-white surveillance photograph, taken covertly in an occupied
Central European city, November 1951. Clean, sharp, neutral greyscale
with a full range of tones: no grain, no vintage effects, no vignette,
no blown highlights, no border or text. Hurried and handheld: horizon
slightly tilted, framing a little off, something out of focus blocking
one edge. The subject may be small in a wide frame but must be sharp
enough to read full screen. Nobody looks at the camera; faces turned
away, small or under hat brims. 1940s vehicles, period clothes (long
overcoats, felt hats, caps, headscarves), plain uniforms of an
unspecified occupying army. 3:2 landscape.

Place: Works surgery. A small single-storey rendered building with a
brass plate beside its door, a bicycle rack, a garage bay for the works
ambulance, and a path to the security office.

Camera: From a table in the works canteen, through the window glass:
faint reflections on the pane, the window frame and the blurred rim of a
cup or a chair back in the near foreground.

Light: November, about 12:17, flat overcast daylight, soft and even, no
hard shadows. Fine drizzle, wet stone and pavements glistening.

Scene: The surgery door and its window, the path running off towards the
security office.

In this frame: a handcart at the surgery door, a clerk carrying card
boxes with paper tags out to it.

Avoid: colour, grain, borders; legible text, signs or number plates;
flags, insignia or national markings; modern objects; anyone looking at
the camera; a posed or cinematic look.
```

**Street 2 — disputes, edit Street 1** → `examination-records-disputes-street`

```
Same photograph, same viewpoint, framing, light and weather. Change only
this. Instead of: a handcart at the surgery door, a clerk carrying card
boxes with paper tags out to it. Show: the path empty; through the
surgery window a nurse in white closing a filing cabinet drawer.
Everything else stays exactly as it is.
```

**Aerial 1 — supports, full prompt** → `examination-records-supports-aerial`

```
Vertical black-and-white aerial reconnaissance photograph, looking
straight down from about 9,000 ft over a Central European city, November
1951. North is at the top. Flown 10:30–13:30: low winter sun from the
south, every shadow falling north (towards the top of the frame), long
and soft. Irregular historic street plan: streets at odd angles and
curving, blocks of uneven size, not a grid, not aligned with the frame.
Perimeter blocks round courtyards, slate and tile roofs, some bombed
shells, bare trees. Detail softened by altitude and haze: people are
tiny dots, cars small rectangles, no roof tiles or window panes. About
350 m across. Clean neutral greyscale: no grain, vignette, marks,
borders or text. 1:1 square.

Area: Works surgery: a small low building with a path leading off to
another block. The path between the surgery and the security office.

Target: a handcart on the path loaded with small boxes.

Keep the target clearly readable and inside the central 70% of the
frame, wherever it naturally falls.

Avoid: oblique view, grid streets, colour, text or markings, modern
roads or cars, cloud over the target.
```

**Aerial 2 — disputes, edit Aerial 1** → `examination-records-disputes-aerial`

```
Same aerial photograph: same area, scale, orientation (north up), sun
and shadows. Change only the target. Instead of: a handcart on the path
loaded with small boxes. Show: the path empty. Everything else stays
exactly as it is.
```

### The switch room guard · `switch-guard`

**Claim:** The east command will post a service guard in the main switch room at night.
**Place:** GLS-OFFICES (street) · GLS-OFFICES (aerial)
**Vantage:** Parked car, in the works yard, through the side window
**Light:** 21:52, night under lamps. Captions: supports 21:52, disputes 22:05.

**Street 1 — supports, full prompt** → `switch-guard-supports-street`

```
Black-and-white surveillance photograph, taken covertly in an occupied
Central European city, November 1951. Clean, sharp, neutral greyscale
with a full range of tones: no grain, no vintage effects, no vignette,
no blown highlights, no border or text. Hurried and handheld: horizon
slightly tilted, framing a little off, something out of focus blocking
one edge. The subject may be small in a wide frame but must be sharp
enough to read full screen. Nobody looks at the camera; faces turned
away, small or under hat brims. 1940s vehicles, period clothes (long
overcoats, felt hats, caps, headscarves), plain uniforms of an
unspecified occupying army. 3:2 landscape.

Place: Factory offices (eastern command). A three-storey brick office
block of about 1900 with stone bands and a central door up steps; the
counting-house wing with a coal chute; the accounts block; the
single-storey laboratory block with tall windows and a bicycle rack; the
switch room annex, a small flat-roofed brick annex with a steel door
against the furnace hall wall.

Camera: From inside a parked car in the works yard, through the side
window: the car’s dark door pillar or windscreen frame cuts across one
edge, out of focus, a few raindrops on the glass.

Light: November, about 21:52, night: dark, lit by street lamps, lit
windows and vehicle lamps, wet surfaces reflecting them. Thin fog
hanging in the distance, coal smoke in the air.

Scene: The switch room annex at night: a small brick annex with a steel
door and a lamp over it, against the furnace hall wall.

In this frame: a guard with a rifle at the door, an electrician in
overalls handing him a key, a new sentry box beside the door.

Avoid: colour, grain, borders; legible text, signs or number plates;
flags, insignia or national markings; modern objects; anyone looking at
the camera; a posed or cinematic look.
```

**Street 2 — disputes, edit Street 1** → `switch-guard-disputes-street`

```
Same photograph, same viewpoint, framing, light and weather. Change only
this. Instead of: a guard with a rifle at the door, an electrician in
overalls handing him a key, a new sentry box beside the door. Show: no
sentry box; an electrician in overalls locking the door and putting the
key on his ring. Everything else stays exactly as it is.
```

**Aerial 1 — supports, full prompt** → `switch-guard-supports-aerial`

```
Vertical black-and-white aerial reconnaissance photograph, looking
straight down from about 9,000 ft over a Central European city, November
1951. North is at the top. Flown 10:30–13:30: low winter sun from the
south, every shadow falling north (towards the top of the frame), long
and soft. Irregular historic street plan: streets at odd angles and
curving, blocks of uneven size, not a grid, not aligned with the frame.
Perimeter blocks round courtyards, slate and tile roofs, some bombed
shells, bare trees. Detail softened by altitude and haze: people are
tiny dots, cars small rectangles, no roof tiles or window panes. About
350 m across. Clean neutral greyscale: no grain, vignette, marks,
borders or text. 1:1 square.

Area: Factory offices (eastern command): a rectangular office block by
the works gate with lower wings, a small yard in front. The switch room
annex against the furnace hall.

Target: a sentry box at the switch room door, a fresh cable run along
the wall.

Keep the target clearly readable and inside the central 70% of the
frame, wherever it naturally falls.

Avoid: oblique view, grid streets, colour, text or markings, modern
roads or cars, cloud over the target.
```

**Aerial 2 — disputes, edit Aerial 1** → `switch-guard-disputes-aerial`

```
Same aerial photograph: same area, scale, orientation (north up), sun
and shadows. Change only the target. Instead of: a sentry box at the
switch room door, a fresh cable run along the wall. Show: the annex with
no sentry post. Everything else stays exactly as it is.
```

### The batch chemist · `chemist`

**Claim:** The east command will remove the works chemist who mixes the furnace batch.
**Place:** GLS-OFFICES (street) · GLS-OFFICES (aerial)
**Vantage:** Behind street furniture, a stack of cullet bins in the yard
**Light:** 16:02, dusk, lamps coming on. Captions: supports 16:02, disputes 09:15; both images use 16:02 so the pair matches.

**Street 1 — supports, full prompt** → `chemist-supports-street`

```
Black-and-white surveillance photograph, taken covertly in an occupied
Central European city, November 1951. Clean, sharp, neutral greyscale
with a full range of tones: no grain, no vintage effects, no vignette,
no blown highlights, no border or text. Hurried and handheld: horizon
slightly tilted, framing a little off, something out of focus blocking
one edge. The subject may be small in a wide frame but must be sharp
enough to read full screen. Nobody looks at the camera; faces turned
away, small or under hat brims. 1940s vehicles, period clothes (long
overcoats, felt hats, caps, headscarves), plain uniforms of an
unspecified occupying army. 3:2 landscape.

Place: Factory offices (eastern command). A three-storey brick office
block of about 1900 with stone bands and a central door up steps; the
counting-house wing with a coal chute; the accounts block; the
single-storey laboratory block with tall windows and a bicycle rack; the
switch room annex, a small flat-roofed brick annex with a steel door
against the furnace hall wall.

Camera: At street level, from behind a stack of cullet bins in the yard:
its side, out of focus, fills one edge of the frame.

Light: November, about 16:02, dusk: the last blue-grey light in the sky,
street lamps and windows coming on. Just after rain: puddles, dripping
eaves, every surface wet.

Scene: The laboratory block at dusk, its tall windows lit, the door and
bicycle rack.

In this frame: a woman in a lab coat under her open overcoat carrying a
box of books out, a guard at her elbow, a command car at the door.

Avoid: colour, grain, borders; legible text, signs or number plates;
flags, insignia or national markings; modern objects; anyone looking at
the camera; a posed or cinematic look.
```

**Street 2 — disputes, edit Street 1** → `chemist-disputes-street`

```
Same photograph, same viewpoint, framing, light and weather. Change only
this. Instead of: a woman in a lab coat under her open overcoat carrying
a box of books out, a guard at her elbow, a command car at the door.
Show: no car, bicycles in the rack; through a lit window a woman in a
lab coat at a balance writing in a notebook. Everything else stays
exactly as it is.
```

**Aerial 1 — supports, full prompt** → `chemist-supports-aerial`

```
Vertical black-and-white aerial reconnaissance photograph, looking
straight down from about 9,000 ft over a Central European city, November
1951. North is at the top. Flown 10:30–13:30: low winter sun from the
south, every shadow falling north (towards the top of the frame), long
and soft. Irregular historic street plan: streets at odd angles and
curving, blocks of uneven size, not a grid, not aligned with the frame.
Perimeter blocks round courtyards, slate and tile roofs, some bombed
shells, bare trees. Detail softened by altitude and haze: people are
tiny dots, cars small rectangles, no roof tiles or window panes. About
350 m across. Clean neutral greyscale: no grain, vignette, marks,
borders or text. 1:1 square.

Area: Factory offices (eastern command): a rectangular office block by
the works gate with lower wings, a small yard in front. The laboratory
block.

Target: a car at the laboratory block, a dot leaving on foot towards the
gate.

Keep the target clearly readable and inside the central 70% of the
frame, wherever it naturally falls.

Avoid: oblique view, grid streets, colour, text or markings, modern
roads or cars, cloud over the target.
```

**Aerial 2 — disputes, edit Aerial 1** → `chemist-disputes-aerial`

```
Same aerial photograph: same area, scale, orientation (north up), sun
and shadows. Change only the target. Instead of: a car at the laboratory
block, a dot leaving on foot towards the gate. Show: bicycles in the
rack, no vehicle. Everything else stays exactly as it is.
```

### A ballot in the canteen · `council-ballot`

**Claim:** The east command will permit a fresh election to the works council.
**Place:** GLS-CANTEEN (street) · GLS-CANTEEN (aerial)
**Vantage:** Upper window, of the dark office block across the yard
**Light:** 22:20, night under lamps. Captions: supports 22:20, disputes 19:40.

**Street 1 — supports, full prompt** → `council-ballot-supports-street`

```
Black-and-white surveillance photograph, taken covertly in an occupied
Central European city, November 1951. Clean, sharp, neutral greyscale
with a full range of tones: no grain, no vintage effects, no vignette,
no blown highlights, no border or text. Hurried and handheld: horizon
slightly tilted, framing a little off, something out of focus blocking
one edge. The subject may be small in a wide frame but must be sharp
enough to read full screen. Nobody looks at the camera; faces turned
away, small or under hat brims. 1940s vehicles, period clothes (long
overcoats, felt hats, caps, headscarves), plain uniforms of an
unspecified occupying army. 3:2 landscape.

Place: Works canteen. A long single-storey hall with tall windows and a
double door onto the yard.

Camera: From an upper-floor window of the dark office block across the
yard, looking down at an angle: the window frame and a fold of net
curtain, out of focus, cut one edge.

Light: November, about 22:20, night: dark, lit by street lamps, lit
windows and vehicle lamps, wet surfaces reflecting them. Damp and
overcast, wet cobbles and puddles, coal smoke drifting from chimneys.

Scene: The canteen’s tall lit windows at night and its double door onto
the yard.

In this frame: a queue at the door; through the windows a ballot box on
a trestle, two tellers seated, workers in caps dropping papers in.

Avoid: colour, grain, borders; legible text, signs or number plates;
flags, insignia or national markings; modern objects; anyone looking at
the camera; a posed or cinematic look.
```

**Street 2 — disputes, edit Street 1** → `council-ballot-disputes-street`

```
Same photograph, same viewpoint, framing, light and weather. Change only
this. Instead of: a queue at the door; through the windows a ballot box
on a trestle, two tellers seated, workers in caps dropping papers in.
Show: no queue; through the windows a projector beam and a screen, the
hall half empty. Everything else stays exactly as it is.
```

**Aerial 1 — supports, full prompt** → `council-ballot-supports-aerial`

```
Vertical black-and-white aerial reconnaissance photograph, looking
straight down from about 9,000 ft over a Central European city, November
1951. North is at the top. Flown 10:30–13:30: low winter sun from the
south, every shadow falling north (towards the top of the frame), long
and soft. Irregular historic street plan: streets at odd angles and
curving, blocks of uneven size, not a grid, not aligned with the frame.
Perimeter blocks round courtyards, slate and tile roofs, some bombed
shells, bare trees. Detail softened by altitude and haze: people are
tiny dots, cars small rectangles, no roof tiles or window panes. About
350 m across. Clean neutral greyscale: no grain, vignette, marks,
borders or text. 1:1 square.

Area: Works canteen: a long low roof near the gate. The canteen and the
works gate notice board nearby.

Target: a long line of dots at the canteen door.

Keep the target clearly readable and inside the central 70% of the
frame, wherever it naturally falls.

Avoid: oblique view, grid streets, colour, text or markings, modern
roads or cars, cloud over the target.
```

**Aerial 2 — disputes, edit Aerial 1** → `council-ballot-disputes-aerial`

```
Same aerial photograph: same area, scale, orientation (north up), sun
and shadows. Change only the target. Instead of: a long line of dots at
the canteen door. Show: no line at the canteen; dots grouped at the gate
notice board. Everything else stays exactly as it is.
```

### The furnace rebuild · `rebuild-engineers`

**Claim:** Engineers from the eastern capital will take charge of rebuilding the main furnace.
**Place:** GLS-YARDS (street) · GLS-YARDS (aerial)
**Vantage:** Rooftop or high landing, the roof of the packing shed
**Light:** 14:05, failing afternoon light. Captions: supports 14:05, disputes 07:30; both images use 14:05 so the pair matches.

**Street 1 — supports, full prompt** → `rebuild-engineers-supports-street`

```
Black-and-white surveillance photograph, taken covertly in an occupied
Central European city, November 1951. Clean, sharp, neutral greyscale
with a full range of tones: no grain, no vintage effects, no vignette,
no blown highlights, no border or text. Hurried and handheld: horizon
slightly tilted, framing a little off, something out of focus blocking
one edge. The subject may be small in a wide frame but must be sharp
enough to read full screen. Nobody looks at the camera; faces turned
away, small or under hat brims. 1940s vehicles, period clothes (long
overcoats, felt hats, caps, headscarves), plain uniforms of an
unspecified occupying army. 3:2 landscape.

Place: Yards, sidings and loading bay. Cobbled yards crossed by rail
sidings: the loading bay, a raised platform under a canopy; the packing
shed; the sand hopper on steel legs over the siding; the press shop with
tall sliding doors; the works stores, a two-storey building with rooms
over; the works garage. Stacks of crates and cullet bins; the main line
beyond the works fence.

Camera: From the roof of the packing shed, looking steeply down: a
parapet, chimney or railing out of focus across one edge or corner.

Light: November, about 14:05, failing afternoon light: dim, grey and low
in contrast, the first windows lit. Fine drizzle, wet stone and
pavements glistening.

Scene: The works stores building with the furnace hall’s roof, the low
brick furnace crown and the chimney behind it.

In this frame: a car with luggage on its roof at the stores door, five
men in overcoats with drawing tubes and cases going in; the furnace
crown whole.

Avoid: colour, grain, borders; legible text, signs or number plates;
flags, insignia or national markings; modern objects; anyone looking at
the camera; a posed or cinematic look.
```

**Street 2 — disputes, edit Street 1** → `rebuild-engineers-disputes-street`

```
Same photograph, same viewpoint, framing, light and weather. Change only
this. Instead of: a car with luggage on its roof at the stores door,
five men in overcoats with drawing tubes and cases going in; the furnace
crown whole. Show: no car; scaffolding round the furnace crown,
bricklayers wheeling barrows of old bricks, bricks coming down.
Everything else stays exactly as it is.
```

**Aerial 1 — supports, full prompt** → `rebuild-engineers-supports-aerial`

```
Vertical black-and-white aerial reconnaissance photograph, looking
straight down from about 9,000 ft over a Central European city, November
1951. North is at the top. Flown 10:30–13:30: low winter sun from the
south, every shadow falling north (towards the top of the frame), long
and soft. Irregular historic street plan: streets at odd angles and
curving, blocks of uneven size, not a grid, not aligned with the frame.
Perimeter blocks round courtyards, slate and tile roofs, some bombed
shells, bare trees. Detail softened by altitude and haze: people are
tiny dots, cars small rectangles, no roof tiles or window panes. About
350 m across. Clean neutral greyscale: no grain, vignette, marks,
borders or text. 1:1 square.

Area: Yards, sidings and loading bay: sidings curving into the works,
long shed roofs, the hopper as a small square over the track, the main
line along one edge. The works stores and the furnace crown.

Target: a car with luggage at the stores, the furnace crown intact.

Keep the target clearly readable and inside the central 70% of the
frame, wherever it naturally falls.

Avoid: oblique view, grid streets, colour, text or markings, modern
roads or cars, cloud over the target.
```

**Aerial 2 — disputes, edit Aerial 1** → `rebuild-engineers-disputes-aerial`

```
Same aerial photograph: same area, scale, orientation (north up), sun
and shadows. Change only the target. Instead of: a car with luggage at
the stores, the furnace crown intact. Show: the furnace crown stripped
back, scaffolding and barrows. Everything else stays exactly as it is.
```

### Forty yards of cable · `copper-cable`

**Claim:** The eastern security office will question the gatekeeper over the missing copper cable.
**Place:** GLS-GATE (street) · GLS-GATE (aerial)
**Vantage:** Café or bar table, in a workers’ café across the works road
**Light:** 10:03, flat overcast midday. Captions: supports 10:03, disputes 06:05; both images use 10:03 so the pair matches.

**Street 1 — supports, full prompt** → `copper-cable-supports-street`

```
Black-and-white surveillance photograph, taken covertly in an occupied
Central European city, November 1951. Clean, sharp, neutral greyscale
with a full range of tones: no grain, no vintage effects, no vignette,
no blown highlights, no border or text. Hurried and handheld: horizon
slightly tilted, framing a little off, something out of focus blocking
one edge. The subject may be small in a wide frame but must be sharp
enough to read full screen. Nobody looks at the camera; faces turned
away, small or under hat brims. 1940s vehicles, period clothes (long
overcoats, felt hats, caps, headscarves), plain uniforms of an
unspecified occupying army. 3:2 landscape.

Place: Works gate, lodge and clock house. The main gate on the works
road: two square brick piers with stone caps, a steel sliding gate, a
striped barrier pole, the gatekeeper’s lodge (a small brick building
with a sliding window). Beside it the clock house, a long low shed with
the time clocks under a canopy, and a notice board on the wall. Railings
along the road, a tram stop opposite.

Camera: From a table in a workers’ café across the works road, through
the window glass: faint reflections on the pane, the window frame and
the blurred rim of a cup or a chair back in the near foreground.

Light: November, about 10:03, flat overcast daylight, soft and even, no
hard shadows. Thin fog hanging in the distance, coal smoke in the air.

Scene: The gatekeeper’s lodge with its sliding window beside the works
gate.

In this frame: a black car at the gate, the gatekeeper with his cap in
his hand being led out of the lodge by two men in plain coats.

Avoid: colour, grain, borders; legible text, signs or number plates;
flags, insignia or national markings; modern objects; anyone looking at
the camera; a posed or cinematic look.
```

**Street 2 — disputes, edit Street 1** → `copper-cable-disputes-street`

```
Same photograph, same viewpoint, framing, light and weather. Change only
this. Instead of: a black car at the gate, the gatekeeper with his cap
in his hand being led out of the lodge by two men in plain coats. Show:
the gatekeeper at his window checking passes, workers streaming past.
Everything else stays exactly as it is.
```

**Aerial 1 — supports, full prompt** → `copper-cable-supports-aerial`

```
Vertical black-and-white aerial reconnaissance photograph, looking
straight down from about 9,000 ft over a Central European city, November
1951. North is at the top. Flown 10:30–13:30: low winter sun from the
south, every shadow falling north (towards the top of the frame), long
and soft. Irregular historic street plan: streets at odd angles and
curving, blocks of uneven size, not a grid, not aligned with the frame.
Perimeter blocks round courtyards, slate and tile roofs, some bombed
shells, bare trees. Detail softened by altitude and haze: people are
tiny dots, cars small rectangles, no roof tiles or window panes. About
350 m across. Clean neutral greyscale: no grain, vignette, marks,
borders or text. 1:1 square.

Area: Works gate, lodge and clock house: a gap in the works wall on the
road, a small lodge and a long low shed beside it. The gate lodge.

Target: a car at the lodge, two dots crossing to it.

Keep the target clearly readable and inside the central 70% of the
frame, wherever it naturally falls.

Avoid: oblique view, grid streets, colour, text or markings, modern
roads or cars, cloud over the target.
```

**Aerial 2 — disputes, edit Aerial 1** → `copper-cable-disputes-aerial`

```
Same aerial photograph: same area, scale, orientation (north up), sun
and shadows. Change only the target. Instead of: a car at the lodge, two
dots crossing to it. Show: a stream of dots past the lodge, no vehicle.
Everything else stays exactly as it is.
```

### The standby set · `generator`

**Claim:** The east command will move the works’ standby generator to its barracks.
**Place:** GLS-FURNACE (street) · GLS-FURNACE (aerial)
**Vantage:** Long lens from a distance, across the sidings
**Light:** 09:30, flat overcast midday. Captions: supports 09:30, disputes 11:05.

**Street 1 — supports, full prompt** → `generator-supports-street`

```
Black-and-white surveillance photograph, taken covertly in an occupied
Central European city, November 1951. Clean, sharp, neutral greyscale
with a full range of tones: no grain, no vintage effects, no vignette,
no blown highlights, no border or text. Hurried and handheld: horizon
slightly tilted, framing a little off, something out of focus blocking
one edge. The subject may be small in a wide frame but must be sharp
enough to read full screen. Nobody looks at the camera; faces turned
away, small or under hat brims. 1940s vehicles, period clothes (long
overcoats, felt hats, caps, headscarves), plain uniforms of an
unspecified occupying army. 3:2 landscape.

Place: Furnace hall. A tall brick hall with a long roof lantern venting
heat haze, a huge round brick chimney and a smaller annealing stack; at
one end the arched furnace gate where the shifts assemble, the furnace
glow inside; beside it the furnace house with the standby generator’s
short iron exhaust stack. The furnace crown is a low brick vault visible
above the roof line from high up.

Camera: From a long way off, across the sidings, with a long lens:
flattened perspective, the subject small in the frame but sharp, a soft
foreground.

Light: November, about 09:30, flat overcast daylight, soft and even, no
hard shadows. Just after rain: puddles, dripping eaves, every surface
wet.

Scene: The furnace house door beside the furnace hall, its short iron
exhaust stack.

In this frame: a low-loader at the door with a squat generator chained
on its bed, cables coiled on top.

Avoid: colour, grain, borders; legible text, signs or number plates;
flags, insignia or national markings; modern objects; anyone looking at
the camera; a posed or cinematic look.
```

**Street 2 — disputes, edit Street 1** → `generator-disputes-street`

```
Same photograph, same viewpoint, framing, light and weather. Change only
this. Instead of: a low-loader at the door with a squat generator
chained on its bed, cables coiled on top. Show: no vehicle; the
generator running just inside the open door, exhaust smoke from its
stack, an electrician with a meter. Everything else stays exactly as it
is.
```

**Aerial 1 — supports, full prompt** → `generator-supports-aerial`

```
Vertical black-and-white aerial reconnaissance photograph, looking
straight down from about 9,000 ft over a Central European city, November
1951. North is at the top. Flown 10:30–13:30: low winter sun from the
south, every shadow falling north (towards the top of the frame), long
and soft. Irregular historic street plan: streets at odd angles and
curving, blocks of uneven size, not a grid, not aligned with the frame.
Perimeter blocks round courtyards, slate and tile roofs, some bombed
shells, bare trees. Detail softened by altitude and haze: people are
tiny dots, cars small rectangles, no roof tiles or window panes. About
350 m across. Clean neutral greyscale: no grain, vignette, marks,
borders or text. 1:1 square.

Area: Furnace hall: the biggest roof in the works with a ridge lantern,
the round chimney casting a long shadow north, the furnace gate at one
end. The furnace house.

Target: a low loader with a single heavy load at the furnace house.

Keep the target clearly readable and inside the central 70% of the
frame, wherever it naturally falls.

Avoid: oblique view, grid streets, colour, text or markings, modern
roads or cars, cloud over the target.
```

**Aerial 2 — disputes, edit Aerial 1** → `generator-disputes-aerial`

```
Same aerial photograph: same area, scale, orientation (north up), sun
and shadows. Change only the target. Instead of: a low loader with a
single heavy load at the furnace house. Show: exhaust from the standby
stack, no vehicle. Everything else stays exactly as it is.
```

### The sand trains · `sand`

**Claim:** The eastern supply office will divert the glass sand from Veyr to an inland works.
**Place:** GLS-YARDS (street) · GLS-YARDS (aerial)
**Vantage:** Tram or bus window, a tram on the bridge over the line
**Light:** 11:02, flat overcast midday. Captions: supports 11:02, disputes 09:20.

**Street 1 — supports, full prompt** → `sand-supports-street`

```
Black-and-white surveillance photograph, taken covertly in an occupied
Central European city, November 1951. Clean, sharp, neutral greyscale
with a full range of tones: no grain, no vintage effects, no vignette,
no blown highlights, no border or text. Hurried and handheld: horizon
slightly tilted, framing a little off, something out of focus blocking
one edge. The subject may be small in a wide frame but must be sharp
enough to read full screen. Nobody looks at the camera; faces turned
away, small or under hat brims. 1940s vehicles, period clothes (long
overcoats, felt hats, caps, headscarves), plain uniforms of an
unspecified occupying army. 3:2 landscape.

Place: Yards, sidings and loading bay. Cobbled yards crossed by rail
sidings: the loading bay, a raised platform under a canopy; the packing
shed; the sand hopper on steel legs over the siding; the press shop with
tall sliding doors; the works stores, a two-storey building with rooms
over; the works garage. Stacks of crates and cullet bins; the main line
beyond the works fence.

Camera: Through the window of a tram on the bridge over the line: the
window frame and a passenger’s blurred shoulder or hat at one edge.

Light: November, about 11:02, flat overcast daylight, soft and even, no
hard shadows. Damp and overcast, wet cobbles and puddles, coal smoke
drifting from chimneys.

Scene: The works siding and the sand hopper on its steel legs, the main
line beyond the fence.

In this frame: a sand train passing on the main line, the works siding
empty, the hopper uncovered and empty.

Avoid: colour, grain, borders; legible text, signs or number plates;
flags, insignia or national markings; modern objects; anyone looking at
the camera; a posed or cinematic look.
```

**Street 2 — disputes, edit Street 1** → `sand-disputes-street`

```
Same photograph, same viewpoint, framing, light and weather. Change only
this. Instead of: a sand train passing on the main line, the works
siding empty, the hopper uncovered and empty. Show: a rake of sand
wagons in the siding under the hopper, men tipping sand. Everything else
stays exactly as it is.
```

**Aerial 1 — supports, full prompt** → `sand-supports-aerial`

```
Vertical black-and-white aerial reconnaissance photograph, looking
straight down from about 9,000 ft over a Central European city, November
1951. North is at the top. Flown 10:30–13:30: low winter sun from the
south, every shadow falling north (towards the top of the frame), long
and soft. Irregular historic street plan: streets at odd angles and
curving, blocks of uneven size, not a grid, not aligned with the frame.
Perimeter blocks round courtyards, slate and tile roofs, some bombed
shells, bare trees. Detail softened by altitude and haze: people are
tiny dots, cars small rectangles, no roof tiles or window panes. About
350 m across. Clean neutral greyscale: no grain, vignette, marks,
borders or text. 1:1 square.

Area: Yards, sidings and loading bay: sidings curving into the works,
long shed roofs, the hopper as a small square over the track, the main
line along one edge. The works siding, the hopper and the main line
beyond.

Target: the works siding empty, a train of wagons on the main line
beyond.

Keep the target clearly readable and inside the central 70% of the
frame, wherever it naturally falls.

Avoid: oblique view, grid streets, colour, text or markings, modern
roads or cars, cloud over the target.
```

**Aerial 2 — disputes, edit Aerial 1** → `sand-disputes-aerial`

```
Same aerial photograph: same area, scale, orientation (north up), sun
and shadows. Change only the target. Instead of: the works siding empty,
a train of wagons on the main line beyond. Show: a rake of wagons in the
siding at the hopper. Everything else stays exactly as it is.
```

### Glass for the bombed blocks · `window-glass`

**Claim:** The east command will send the works’ window glass to the capital instead of to Veyr’s bombed housing.
**Place:** GLS-YARDS (street) · GLS-YARDS (aerial)
**Vantage:** Doorway or arch, the press shop doorway
**Light:** 08:10, grey early morning. Captions: supports 08:10, disputes 08:15.

**Street 1 — supports, full prompt** → `window-glass-supports-street`

```
Black-and-white surveillance photograph, taken covertly in an occupied
Central European city, November 1951. Clean, sharp, neutral greyscale
with a full range of tones: no grain, no vintage effects, no vignette,
no blown highlights, no border or text. Hurried and handheld: horizon
slightly tilted, framing a little off, something out of focus blocking
one edge. The subject may be small in a wide frame but must be sharp
enough to read full screen. Nobody looks at the camera; faces turned
away, small or under hat brims. 1940s vehicles, period clothes (long
overcoats, felt hats, caps, headscarves), plain uniforms of an
unspecified occupying army. 3:2 landscape.

Place: Yards, sidings and loading bay. Cobbled yards crossed by rail
sidings: the loading bay, a raised platform under a canopy; the packing
shed; the sand hopper on steel legs over the siding; the press shop with
tall sliding doors; the works stores, a two-storey building with rooms
over; the works garage. Stacks of crates and cullet bins; the main line
beyond the works fence.

Camera: From the shadow of the press shop doorway: the dark stone or
timber jamb fills one edge, out of focus.

Light: November, about 08:10, grey early morning just after first light:
dim, cold and flat, some lamps and windows still lit. Fine drizzle, wet
stone and pavements glistening.

Scene: The packing shed’s loading door, a siding on one side and the
yard road on the other.

In this frame: a covered railway goods wagon at the shed and men
carrying flat crates of window glass into it.

Avoid: colour, grain, borders; legible text, signs or number plates;
flags, insignia or national markings; modern objects; anyone looking at
the camera; a posed or cinematic look.
```

**Street 2 — disputes, edit Street 1** → `window-glass-disputes-street`

```
Same photograph, same viewpoint, framing, light and weather. Change only
this. Instead of: a covered railway goods wagon at the shed and men
carrying flat crates of window glass into it. Show: a municipal lorry at
the shed and men loading flat crates in straw onto it. Everything else
stays exactly as it is.
```

**Aerial 1 — supports, full prompt** → `window-glass-supports-aerial`

```
Vertical black-and-white aerial reconnaissance photograph, looking
straight down from about 9,000 ft over a Central European city, November
1951. North is at the top. Flown 10:30–13:30: low winter sun from the
south, every shadow falling north (towards the top of the frame), long
and soft. Irregular historic street plan: streets at odd angles and
curving, blocks of uneven size, not a grid, not aligned with the frame.
Perimeter blocks round courtyards, slate and tile roofs, some bombed
shells, bare trees. Detail softened by altitude and haze: people are
tiny dots, cars small rectangles, no roof tiles or window panes. About
350 m across. Clean neutral greyscale: no grain, vignette, marks,
borders or text. 1:1 square.

Area: Yards, sidings and loading bay: sidings curving into the works,
long shed roofs, the hopper as a small square over the track, the main
line along one edge. The packing shed with its siding and yard road.

Target: a covered wagon at the packing shed with crates beside it.

Keep the target clearly readable and inside the central 70% of the
frame, wherever it naturally falls.

Avoid: oblique view, grid streets, colour, text or markings, modern
roads or cars, cloud over the target.
```

**Aerial 2 — disputes, edit Aerial 1** → `window-glass-disputes-aerial`

```
Same aerial photograph: same area, scale, orientation (north up), sun
and shadows. Change only the target. Instead of: a covered wagon at the
packing shed with crates beside it. Show: a lorry at the packing shed
loading flat crates. Everything else stays exactly as it is.
```

### The works ambulance · `works-ambulance`

**Claim:** The east command will take the works ambulance for its garrison.
**Place:** GLS-SURGERY (street) · GLS-SURGERY (aerial)
**Vantage:** Tram or bus window, a tram passing the works fence
**Light:** 09:05, flat overcast midday.

**Street 1 — supports, full prompt** → `works-ambulance-supports-street`

```
Black-and-white surveillance photograph, taken covertly in an occupied
Central European city, November 1951. Clean, sharp, neutral greyscale
with a full range of tones: no grain, no vintage effects, no vignette,
no blown highlights, no border or text. Hurried and handheld: horizon
slightly tilted, framing a little off, something out of focus blocking
one edge. The subject may be small in a wide frame but must be sharp
enough to read full screen. Nobody looks at the camera; faces turned
away, small or under hat brims. 1940s vehicles, period clothes (long
overcoats, felt hats, caps, headscarves), plain uniforms of an
unspecified occupying army. 3:2 landscape.

Place: Works surgery. A small single-storey rendered building with a
brass plate beside its door, a bicycle rack, a garage bay for the works
ambulance, and a path to the security office.

Camera: Through the window of a tram passing the works fence: the window
frame and a passenger’s blurred shoulder or hat at one edge.

Light: November, about 09:05, flat overcast daylight, soft and even, no
hard shadows. Thin fog hanging in the distance, coal smoke in the air.

Scene: The works garage doors and, along the yard, the surgery.

In this frame: the works ambulance, a light van with its painted cross
freshly painted over, being driven out of the garage by a soldier.

Avoid: colour, grain, borders; legible text, signs or number plates;
flags, insignia or national markings; modern objects; anyone looking at
the camera; a posed or cinematic look.
```

**Street 2 — disputes, edit Street 1** → `works-ambulance-disputes-street`

```
Same photograph, same viewpoint, framing, light and weather. Change only
this. Instead of: the works ambulance, a light van with its painted
cross freshly painted over, being driven out of the garage by a soldier.
Show: the ambulance standing at the surgery door with a nurse in white
beside it. Everything else stays exactly as it is.
```

**Aerial 1 — supports, full prompt** → `works-ambulance-supports-aerial`

```
Vertical black-and-white aerial reconnaissance photograph, looking
straight down from about 9,000 ft over a Central European city, November
1951. North is at the top. Flown 10:30–13:30: low winter sun from the
south, every shadow falling north (towards the top of the frame), long
and soft. Irregular historic street plan: streets at odd angles and
curving, blocks of uneven size, not a grid, not aligned with the frame.
Perimeter blocks round courtyards, slate and tile roofs, some bombed
shells, bare trees. Detail softened by altitude and haze: people are
tiny dots, cars small rectangles, no roof tiles or window panes. About
350 m across. Clean neutral greyscale: no grain, vignette, marks,
borders or text. 1:1 square.

Area: Works surgery: a small low building with a path leading off to
another block. The garage and the surgery.

Target: the ambulance bay in the garage empty.

Keep the target clearly readable and inside the central 70% of the
frame, wherever it naturally falls.

Avoid: oblique view, grid streets, colour, text or markings, modern
roads or cars, cloud over the target.
```

**Aerial 2 — disputes, edit Aerial 1** → `works-ambulance-disputes-aerial`

```
Same aerial photograph: same area, scale, orientation (north up), sun
and shadows. Change only the target. Instead of: the ambulance bay in
the garage empty. Show: a light van with a pale roof marking at the
surgery door. Everything else stays exactly as it is.
```

### Twenty furnace men · `furnace-men`

**Claim:** The east command will send twenty furnace men from the works to the inland mines.
**Place:** GLS-GATE (street) · GLS-GATE (aerial)
**Vantage:** Parked car, on the works road, through the windscreen
**Light:** 05:35, before dawn. Captions: supports 05:35, disputes 06:05.

**Street 1 — supports, full prompt** → `furnace-men-supports-street`

```
Black-and-white surveillance photograph, taken covertly in an occupied
Central European city, November 1951. Clean, sharp, neutral greyscale
with a full range of tones: no grain, no vintage effects, no vignette,
no blown highlights, no border or text. Hurried and handheld: horizon
slightly tilted, framing a little off, something out of focus blocking
one edge. The subject may be small in a wide frame but must be sharp
enough to read full screen. Nobody looks at the camera; faces turned
away, small or under hat brims. 1940s vehicles, period clothes (long
overcoats, felt hats, caps, headscarves), plain uniforms of an
unspecified occupying army. 3:2 landscape.

Place: Works gate, lodge and clock house. The main gate on the works
road: two square brick piers with stone caps, a steel sliding gate, a
striped barrier pole, the gatekeeper’s lodge (a small brick building
with a sliding window). Beside it the clock house, a long low shed with
the time clocks under a canopy, and a notice board on the wall. Railings
along the road, a tram stop opposite.

Camera: From inside a parked car on the works road, through the
windscreen: the car’s dark door pillar or windscreen frame cuts across
one edge, out of focus, a few raindrops on the glass.

Light: November, about 05:35, still dark before dawn: wet streets lit by
sparse street lamps and a few lit windows, deep shadows. Just after
rain: puddles, dripping eaves, every surface wet.

Scene: The works gate before dawn under lamps, the railings along the
road.

In this frame: a bus at the gate with guards, men with bundles boarding,
women along the railings.

Avoid: colour, grain, borders; legible text, signs or number plates;
flags, insignia or national markings; modern objects; anyone looking at
the camera; a posed or cinematic look.
```

**Street 2 — disputes, edit Street 1** → `furnace-men-disputes-street`

```
Same photograph, same viewpoint, framing, light and weather. Change only
this. Instead of: a bus at the gate with guards, men with bundles
boarding, women along the railings. Show: no bus; the full shift walking
in through the gate and the night men coming out. Everything else stays
exactly as it is.
```

**Aerial 1 — supports, full prompt** → `furnace-men-supports-aerial`

```
Vertical black-and-white aerial reconnaissance photograph, looking
straight down from about 9,000 ft over a Central European city, November
1951. North is at the top. Flown 10:30–13:30: low winter sun from the
south, every shadow falling north (towards the top of the frame), long
and soft. Irregular historic street plan: streets at odd angles and
curving, blocks of uneven size, not a grid, not aligned with the frame.
Perimeter blocks round courtyards, slate and tile roofs, some bombed
shells, bare trees. Detail softened by altitude and haze: people are
tiny dots, cars small rectangles, no roof tiles or window panes. About
350 m across. Clean neutral greyscale: no grain, vignette, marks,
borders or text. 1:1 square.

Area: Works gate, lodge and clock house: a gap in the works wall on the
road, a small lodge and a long low shed beside it. The works gate and
the road.

Target: a bus at the works gate with a crowd of dots along the railings.

Keep the target clearly readable and inside the central 70% of the
frame, wherever it naturally falls.

Avoid: oblique view, grid streets, colour, text or markings, modern
roads or cars, cloud over the target.
```

**Aerial 2 — disputes, edit Aerial 1** → `furnace-men-disputes-aerial`

```
Same aerial photograph: same area, scale, orientation (north up), sun
and shadows. Change only the target. Instead of: a bus at the works gate
with a crowd of dots along the railings. Show: an even stream of dots in
and out of the gate. Everything else stays exactly as it is.
```

## Observatory Hill

### ★ A place at the table · `delegate`

**Claim:** The eastern service will seat its legal adviser on the exchange delegation.
**Place:** HILL-INST (street) · HILL-INST (aerial)
**Vantage:** Upper window, across the inner courtyard, level with the conference room
**Light:** 10:03, flat overcast midday.

**Street 1 — supports, full prompt** → `delegate-supports-street`

```
Black-and-white surveillance photograph, taken covertly in an occupied
Central European city, November 1951. Clean, sharp, neutral greyscale
with a full range of tones: no grain, no vintage effects, no vignette,
no blown highlights, no border or text. Hurried and handheld: horizon
slightly tilted, framing a little off, something out of focus blocking
one edge. The subject may be small in a wide frame but must be sharp
enough to read full screen. Nobody looks at the camera; faces turned
away, small or under hat brims. 1940s vehicles, period clothes (long
overcoats, felt hats, caps, headscarves), plain uniforms of an
unspecified occupying army. 3:2 landscape.

Place: Former astronomy institute. A large 1890s building of dark brick
with pale stone dressings on the wooded hilltop, a central copper
observatory dome (dark in the photograph) over the conference hall and
two smaller domes at the corners. Four wings round an inner courtyard,
each wing with its own entrance porch and gravel car rank: the four
delegations use separate entrances (no flags or markings). Tall arched
conference-room windows on the first floor, small interpreters’ booth
windows high in the hall wall; the library wing door on the service
road; the registrar’s wing; the receipt office; and the map room annex,
a single-storey brick annex with a skylight.

Camera: From an upper-floor window across the inner courtyard, level
with the conference room, looking down at an angle: the window frame and
a fold of net curtain, out of focus, cut one edge.

Light: November, about 10:03, flat overcast daylight, soft and even, no
hard shadows. Damp and overcast, wet cobbles and puddles, coal smoke
drifting from chimneys.

Scene: Through the tall arched windows of the conference room across the
courtyard: long tables covered in cloth, delegates seated, a second row
of chairs behind them, lamps lit.

In this frame: a bald man with round spectacles seated at the front
table with a small blank name card standing in front of him.

Avoid: colour, grain, borders; legible text, signs or number plates;
flags, insignia or national markings; modern objects; anyone looking at
the camera; a posed or cinematic look.
```

**Street 2 — disputes, edit Street 1** → `delegate-disputes-street`

```
Same photograph, same viewpoint, framing, light and weather. Change only
this. Instead of: a bald man with round spectacles seated at the front
table with a small blank name card standing in front of him. Show: the
bald man with round spectacles seated in the second row among
secretaries with notepads, his place at the front table empty.
Everything else stays exactly as it is.
```

**Aerial 1 — supports, full prompt** → `delegate-supports-aerial`

```
Vertical black-and-white aerial reconnaissance photograph, looking
straight down from about 9,000 ft over a Central European city, November
1951. North is at the top. Flown 10:30–13:30: low winter sun from the
south, every shadow falling north (towards the top of the frame), long
and soft. Irregular historic street plan: streets at odd angles and
curving, blocks of uneven size, not a grid, not aligned with the frame.
Perimeter blocks round courtyards, slate and tile roofs, some bombed
shells, bare trees. Detail softened by altitude and haze: people are
tiny dots, cars small rectangles, no roof tiles or window panes. About
350 m across. Clean neutral greyscale: no grain, vignette, marks,
borders or text. 1:1 square.

Area: Former astronomy institute: a big square building with an inner
courtyard and a round dark dome at its centre, an entrance with a car
rank on each of its four sides, bare woods all round. The eastern
entrance of the institute and its gravel car rank.

Target: a car with a small pennant in the front rank with the
principals’ cars.

Keep the target clearly readable and inside the central 70% of the
frame, wherever it naturally falls.

Avoid: oblique view, grid streets, colour, text or markings, modern
roads or cars, cloud over the target.
```

**Aerial 2 — disputes, edit Aerial 1** → `delegate-disputes-aerial`

```
Same aerial photograph: same area, scale, orientation (north up), sun
and shadows. Change only the target. Instead of: a car with a small
pennant in the front rank with the principals’ cars. Show: that car with
the staff cars at the back of the rank. Everything else stays exactly as
it is.
```

### ★ The petitions pouch · `petitions`

**Claim:** The eastern delegation will send family petitions to the exchange commission for review.
**Place:** HILL-COURT (street) · HILL-COURT (aerial)
**Vantage:** Doorway or arch, a porch across the inner courtyard
**Light:** 11:02, flat overcast midday. Captions: supports 11:02, disputes 12:00.

**Street 1 — supports, full prompt** → `petitions-supports-street`

```
Black-and-white surveillance photograph, taken covertly in an occupied
Central European city, November 1951. Clean, sharp, neutral greyscale
with a full range of tones: no grain, no vintage effects, no vignette,
no blown highlights, no border or text. Hurried and handheld: horizon
slightly tilted, framing a little off, something out of focus blocking
one edge. The subject may be small in a wide frame but must be sharp
enough to read full screen. Nobody looks at the camera; faces turned
away, small or under hat brims. 1940s vehicles, period clothes (long
overcoats, felt hats, caps, headscarves), plain uniforms of an
unspecified occupying army. 3:2 landscape.

Place: Inner courtyard. A gravel courtyard with crossing paths and a dry
fountain, linking the four wings and their doors; corridor windows on
all sides.

Camera: From the shadow of a porch across the inner courtyard: the dark
stone or timber jamb fills one edge, out of focus.

Light: November, about 11:02, flat overcast daylight, soft and even, no
hard shadows. Fine drizzle, wet stone and pavements glistening.

Scene: The registrar’s wing door across the gravel courtyard, a counter
just visible inside; the eastern entrance in the background.

In this frame: a courier in a cap carrying a wooden box across the
courtyard to the door, a van with its rear doors open at the eastern
entrance behind.

Avoid: colour, grain, borders; legible text, signs or number plates;
flags, insignia or national markings; modern objects; anyone looking at
the camera; a posed or cinematic look.
```

**Street 2 — disputes, edit Street 1** → `petitions-disputes-street`

```
Same photograph, same viewpoint, framing, light and weather. Change only
this. Instead of: a courier in a cap carrying a wooden box across the
courtyard to the door, a van with its rear doors open at the eastern
entrance behind. Show: the courtyard empty and the registrar’s door
shut. Everything else stays exactly as it is.
```

**Aerial 1 — supports, full prompt** → `petitions-supports-aerial`

```
Vertical black-and-white aerial reconnaissance photograph, looking
straight down from about 9,000 ft over a Central European city, November
1951. North is at the top. Flown 10:30–13:30: low winter sun from the
south, every shadow falling north (towards the top of the frame), long
and soft. Irregular historic street plan: streets at odd angles and
curving, blocks of uneven size, not a grid, not aligned with the frame.
Perimeter blocks round courtyards, slate and tile roofs, some bombed
shells, bare trees. Detail softened by altitude and haze: people are
tiny dots, cars small rectangles, no roof tiles or window panes. About
350 m across. Clean neutral greyscale: no grain, vignette, marks,
borders or text. 1:1 square.

Area: Inner courtyard: a square courtyard inside the institute with a
cross of paths. The courtyard between the eastern entrance and the
registrar’s wing.

Target: a van at the eastern entrance with rear doors open, a dot
carrying a box across the court to the registrar’s wing.

Keep the target clearly readable and inside the central 70% of the
frame, wherever it naturally falls.

Avoid: oblique view, grid streets, colour, text or markings, modern
roads or cars, cloud over the target.
```

**Aerial 2 — disputes, edit Aerial 1** → `petitions-disputes-aerial`

```
Same aerial photograph: same area, scale, orientation (north up), sun
and shadows. Change only the target. Instead of: a van at the eastern
entrance with rear doors open, a dot carrying a box across the court to
the registrar’s wing. Show: no traffic between the eastern entrance and
the registrar’s wing. Everything else stays exactly as it is.
```

### ★ The absent commissioner · `visitor`

**Claim:** The eastern deputy will speak with full authority for the absent commissioner.
**Place:** HILL-INST (street) · HILL-FORE (aerial)
**Vantage:** Rooftop or high landing, the roof of the library wing
**Light:** 15:02, failing afternoon light. Captions: supports 15:02, disputes 15:20.

**Street 1 — supports, full prompt** → `visitor-supports-street`

```
Black-and-white surveillance photograph, taken covertly in an occupied
Central European city, November 1951. Clean, sharp, neutral greyscale
with a full range of tones: no grain, no vintage effects, no vignette,
no blown highlights, no border or text. Hurried and handheld: horizon
slightly tilted, framing a little off, something out of focus blocking
one edge. The subject may be small in a wide frame but must be sharp
enough to read full screen. Nobody looks at the camera; faces turned
away, small or under hat brims. 1940s vehicles, period clothes (long
overcoats, felt hats, caps, headscarves), plain uniforms of an
unspecified occupying army. 3:2 landscape.

Place: Former astronomy institute. A large 1890s building of dark brick
with pale stone dressings on the wooded hilltop, a central copper
observatory dome (dark in the photograph) over the conference hall and
two smaller domes at the corners. Four wings round an inner courtyard,
each wing with its own entrance porch and gravel car rank: the four
delegations use separate entrances (no flags or markings). Tall arched
conference-room windows on the first floor, small interpreters’ booth
windows high in the hall wall; the library wing door on the service
road; the registrar’s wing; the receipt office; and the map room annex,
a single-storey brick annex with a skylight.

Camera: From the roof of the library wing, looking steeply down: a
parapet, chimney or railing out of focus across one edge or corner.

Light: November, about 15:02, failing afternoon light: dim, grey and low
in contrast, the first windows lit. Thin fog hanging in the distance,
coal smoke in the air.

Scene: Down through the tall conference room windows in the failing
light, lamps lit inside: the head of a long table with a high-backed
chair in the middle.

In this frame: a man in a dark suit seated in the high-backed chair,
papers in front of him, pen in hand.

Avoid: colour, grain, borders; legible text, signs or number plates;
flags, insignia or national markings; modern objects; anyone looking at
the camera; a posed or cinematic look.
```

**Street 2 — disputes, edit Street 1** → `visitor-disputes-street`

```
Same photograph, same viewpoint, framing, light and weather. Change only
this. Instead of: a man in a dark suit seated in the high-backed chair,
papers in front of him, pen in hand. Show: the high-backed chair empty,
a man standing beside the table speaking, delegates getting up to leave.
Everything else stays exactly as it is.
```

**Aerial 1 — supports, full prompt** → `visitor-supports-aerial`

```
Vertical black-and-white aerial reconnaissance photograph, looking
straight down from about 9,000 ft over a Central European city, November
1951. North is at the top. Flown 10:30–13:30: low winter sun from the
south, every shadow falling north (towards the top of the frame), long
and soft. Irregular historic street plan: streets at odd angles and
curving, blocks of uneven size, not a grid, not aligned with the frame.
Perimeter blocks round courtyards, slate and tile roofs, some bombed
shells, bare trees. Detail softened by altitude and haze: people are
tiny dots, cars small rectangles, no roof tiles or window panes. About
350 m across. Clean neutral greyscale: no grain, vignette, marks,
borders or text. 1:1 square.

Area: Main forecourt and gate: a pale gravel oval in front of the
institute, cars parked round it. The main forecourt with the delegation
cars.

Target: cars of all four delegations still waiting round the forecourt.

Keep the target clearly readable and inside the central 70% of the
frame, wherever it naturally falls.

Avoid: oblique view, grid streets, colour, text or markings, modern
roads or cars, cloud over the target.
```

**Aerial 2 — disputes, edit Aerial 1** → `visitor-disputes-aerial`

```
Same aerial photograph: same area, scale, orientation (north up), sun
and shadows. Change only the target. Instead of: cars of all four
delegations still waiting round the forecourt. Show: cars leaving the
forecourt, one side of the ring already empty. Everything else stays
exactly as it is.
```

### ★ Recorded proceedings · `radio`

**Claim:** The eastern delegation will send the recorded exchange proceedings to its capital.
**Place:** HILL-INST (street) · HILL-INST (aerial)
**Vantage:** Parked car, on the service road, through the windscreen
**Light:** 17:31, night under lamps.

**Street 1 — supports, full prompt** → `radio-supports-street`

```
Black-and-white surveillance photograph, taken covertly in an occupied
Central European city, November 1951. Clean, sharp, neutral greyscale
with a full range of tones: no grain, no vintage effects, no vignette,
no blown highlights, no border or text. Hurried and handheld: horizon
slightly tilted, framing a little off, something out of focus blocking
one edge. The subject may be small in a wide frame but must be sharp
enough to read full screen. Nobody looks at the camera; faces turned
away, small or under hat brims. 1940s vehicles, period clothes (long
overcoats, felt hats, caps, headscarves), plain uniforms of an
unspecified occupying army. 3:2 landscape.

Place: Former astronomy institute. A large 1890s building of dark brick
with pale stone dressings on the wooded hilltop, a central copper
observatory dome (dark in the photograph) over the conference hall and
two smaller domes at the corners. Four wings round an inner courtyard,
each wing with its own entrance porch and gravel car rank: the four
delegations use separate entrances (no flags or markings). Tall arched
conference-room windows on the first floor, small interpreters’ booth
windows high in the hall wall; the library wing door on the service
road; the registrar’s wing; the receipt office; and the map room annex,
a single-storey brick annex with a skylight.

Camera: From inside a parked car on the service road, through the
windscreen: the car’s dark door pillar or windscreen frame cuts across
one edge, out of focus, a few raindrops on the glass.

Light: November, about 17:31, night: dark, lit by street lamps, lit
windows and vehicle lamps, wet surfaces reflecting them. Just after
rain: puddles, dripping eaves, every surface wet.

Scene: The library wing door on the service road at night, a lamp above
it, a lit window beside it.

In this frame: a delegation car at the door with its boot open, a man
lifting a strapped leather case into it, another case at his feet.

Avoid: colour, grain, borders; legible text, signs or number plates;
flags, insignia or national markings; modern objects; anyone looking at
the camera; a posed or cinematic look.
```

**Street 2 — disputes, edit Street 1** → `radio-disputes-street`

```
Same photograph, same viewpoint, framing, light and weather. Change only
this. Instead of: a delegation car at the door with its boot open, a man
lifting a strapped leather case into it, another case at his feet. Show:
no car; through the lit window a librarian at a tall cabinet turning a
key and pressing a wax seal on the door. Everything else stays exactly
as it is.
```

**Aerial 1 — supports, full prompt** → `radio-supports-aerial`

```
Vertical black-and-white aerial reconnaissance photograph, looking
straight down from about 9,000 ft over a Central European city, November
1951. North is at the top. Flown 10:30–13:30: low winter sun from the
south, every shadow falling north (towards the top of the frame), long
and soft. Irregular historic street plan: streets at odd angles and
curving, blocks of uneven size, not a grid, not aligned with the frame.
Perimeter blocks round courtyards, slate and tile roofs, some bombed
shells, bare trees. Detail softened by altitude and haze: people are
tiny dots, cars small rectangles, no roof tiles or window panes. About
350 m across. Clean neutral greyscale: no grain, vignette, marks,
borders or text. 1:1 square.

Area: Former astronomy institute: a big square building with an inner
courtyard and a round dark dome at its centre, an entrance with a car
rank on each of its four sides, bare woods all round. The library wing
on the service road and the eastern entrance.

Target: a car at the library wing with its boot open.

Keep the target clearly readable and inside the central 70% of the
frame, wherever it naturally falls.

Avoid: oblique view, grid streets, colour, text or markings, modern
roads or cars, cloud over the target.
```

**Aerial 2 — disputes, edit Aerial 1** → `radio-disputes-aerial`

```
Same aerial photograph: same area, scale, orientation (north up), sun
and shadows. Change only the target. Instead of: a car at the library
wing with its boot open. Show: nothing at the library wing; cars parked
at the eastern entrance. Everything else stays exactly as it is.
```

### ★ A witness from the crossing · `admission`

**Claim:** The eastern delegation will permit the crossing inspector to testify before the commission.
**Place:** HILL-FORE (street) · HILL-FORE (aerial)
**Vantage:** Behind street furniture, a stone gatepost of the forecourt
**Light:** 09:42, flat overcast midday. Captions: supports 09:42, disputes 09:45.

**Street 1 — supports, full prompt** → `admission-supports-street`

```
Black-and-white surveillance photograph, taken covertly in an occupied
Central European city, November 1951. Clean, sharp, neutral greyscale
with a full range of tones: no grain, no vintage effects, no vignette,
no blown highlights, no border or text. Hurried and handheld: horizon
slightly tilted, framing a little off, something out of focus blocking
one edge. The subject may be small in a wide frame but must be sharp
enough to read full screen. Nobody looks at the camera; faces turned
away, small or under hat brims. 1940s vehicles, period clothes (long
overcoats, felt hats, caps, headscarves), plain uniforms of an
unspecified occupying army. 3:2 landscape.

Place: Main forecourt and gate. A gravel forecourt with a ring of parked
cars, the commission entrance steps, the press entrance, iron gates and
a stone gatehouse at the top of the hill road.

Camera: At street level, from behind a stone gatepost of the forecourt:
its side, out of focus, fills one edge of the frame.

Light: November, about 09:42, flat overcast daylight, soft and even, no
hard shadows. Damp and overcast, wet cobbles and puddles, coal smoke
drifting from chimneys.

Scene: The commission entrance steps across the gravel, a small family
group waiting on the steps.

In this frame: a car stopped at the steps and a man in a shabby belted
coat climbing out with an escort at his elbow.

Avoid: colour, grain, borders; legible text, signs or number plates;
flags, insignia or national markings; modern objects; anyone looking at
the camera; a posed or cinematic look.
```

**Street 2 — disputes, edit Street 1** → `admission-disputes-street`

```
Same photograph, same viewpoint, framing, light and weather. Change only
this. Instead of: a car stopped at the steps and a man in a shabby
belted coat climbing out with an escort at his elbow. Show: no car; the
family group (an old woman, a younger woman) waiting alone on the steps,
looking down the drive. Everything else stays exactly as it is.
```

**Aerial 1 — supports, full prompt** → `admission-supports-aerial`

```
Vertical black-and-white aerial reconnaissance photograph, looking
straight down from about 9,000 ft over a Central European city, November
1951. North is at the top. Flown 10:30–13:30: low winter sun from the
south, every shadow falling north (towards the top of the frame), long
and soft. Irregular historic street plan: streets at odd angles and
curving, blocks of uneven size, not a grid, not aligned with the frame.
Perimeter blocks round courtyards, slate and tile roofs, some bombed
shells, bare trees. Detail softened by altitude and haze: people are
tiny dots, cars small rectangles, no roof tiles or window panes. About
350 m across. Clean neutral greyscale: no grain, vignette, marks,
borders or text. 1:1 square.

Area: Main forecourt and gate: a pale gravel oval in front of the
institute, cars parked round it. The commission entrance on the
forecourt.

Target: a car at the commission entrance with two dots in its rear, a
small group on the steps.

Keep the target clearly readable and inside the central 70% of the
frame, wherever it naturally falls.

Avoid: oblique view, grid streets, colour, text or markings, modern
roads or cars, cloud over the target.
```

**Aerial 2 — disputes, edit Aerial 1** → `admission-disputes-aerial`

```
Same aerial photograph: same area, scale, orientation (north up), sun
and shadows. Change only the target. Instead of: a car at the commission
entrance with two dots in its rear, a small group on the steps. Show:
the group on the steps, no arriving car. Everything else stays exactly
as it is.
```

### ★ The boundary session · `borderboard`

**Claim:** The eastern commissioners will transfer the boundary talks to the river headquarters.
**Place:** HILL-ROAD (street) · HILL-ROAD (aerial)
**Vantage:** Long lens from a distance, upstream on the riverbank
**Light:** 08:32, grey early morning. Captions: supports 08:32, disputes 08:45.

**Street 1 — supports, full prompt** → `borderboard-supports-street`

```
Black-and-white surveillance photograph, taken covertly in an occupied
Central European city, November 1951. Clean, sharp, neutral greyscale
with a full range of tones: no grain, no vintage effects, no vignette,
no blown highlights, no border or text. Hurried and handheld: horizon
slightly tilted, framing a little off, something out of focus blocking
one edge. The subject may be small in a wide frame but must be sharp
enough to read full screen. Nobody looks at the camera; faces turned
away, small or under hat brims. 1940s vehicles, period clothes (long
overcoats, felt hats, caps, headscarves), plain uniforms of an
unspecified occupying army. 3:2 landscape.

Place: Hill road, landing and boundary post. The hill road winds up
through bare beech woods between stone retaining walls. At its foot: a
small river landing with a timber jetty; the boundary post (a striped
barrier pole with a sentry hut on each side); and the relief society
warehouse, a brick warehouse with double doors onto the camp road.

Camera: From a long way off, upstream on the riverbank, with a long
lens: flattened perspective, the subject small in the frame but sharp, a
soft foreground.

Light: November, about 08:32, grey early morning just after first light:
dim, cold and flat, some lamps and windows still lit. Fine drizzle, wet
stone and pavements glistening.

Scene: The lower landing at the foot of the hill, its timber jetty, and
the hill road climbing through the bare woods above.

In this frame: a launch at the jetty with about a dozen men in overcoats
boarding with document cases.

Avoid: colour, grain, borders; legible text, signs or number plates;
flags, insignia or national markings; modern objects; anyone looking at
the camera; a posed or cinematic look.
```

**Street 2 — disputes, edit Street 1** → `borderboard-disputes-street`

```
Same photograph, same viewpoint, framing, light and weather. Change only
this. Instead of: a launch at the jetty with about a dozen men in
overcoats boarding with document cases. Show: the jetty empty; up on the
hill road three black cars climbing together. Everything else stays
exactly as it is.
```

**Aerial 1 — supports, full prompt** → `borderboard-supports-aerial`

```
Vertical black-and-white aerial reconnaissance photograph, looking
straight down from about 9,000 ft over a Central European city, November
1951. North is at the top. Flown 10:30–13:30: low winter sun from the
south, every shadow falling north (towards the top of the frame), long
and soft. Irregular historic street plan: streets at odd angles and
curving, blocks of uneven size, not a grid, not aligned with the frame.
Perimeter blocks round courtyards, slate and tile roofs, some bombed
shells, bare trees. Detail softened by altitude and haze: people are
tiny dots, cars small rectangles, no roof tiles or window panes. About
350 m across. Clean neutral greyscale: no grain, vignette, marks,
borders or text. 1:1 square.

Area: Hill road, landing and boundary post: a winding road through
woods, the river and a jetty at the bottom, a barrier across the road.
The lower landing and the hill road.

Target: a launch leaving the landing with dots on deck, the hill road
empty.

Keep the target clearly readable and inside the central 70% of the
frame, wherever it naturally falls.

Avoid: oblique view, grid streets, colour, text or markings, modern
roads or cars, cloud over the target.
```

**Aerial 2 — disputes, edit Aerial 1** → `borderboard-disputes-aerial`

```
Same aerial photograph: same area, scale, orientation (north up), sun
and shadows. Change only the target. Instead of: a launch leaving the
landing with dots on deck, the hill road empty. Show: three cars
climbing the hill road together, no launch at the landing. Everything
else stays exactly as it is.
```

### ★ The interpreter’s return order · `refusal`

**Claim:** The eastern delegation will recall its senior interpreter for a loyalty hearing.
**Place:** HILL-INST (street) · HILL-ROAD (aerial)
**Vantage:** Upper window, of the institute flats
**Light:** 07:46, grey early morning. Captions: supports 07:46, disputes 10:00; both images use 07:46 so the pair matches.

**Street 1 — supports, full prompt** → `refusal-supports-street`

```
Black-and-white surveillance photograph, taken covertly in an occupied
Central European city, November 1951. Clean, sharp, neutral greyscale
with a full range of tones: no grain, no vintage effects, no vignette,
no blown highlights, no border or text. Hurried and handheld: horizon
slightly tilted, framing a little off, something out of focus blocking
one edge. The subject may be small in a wide frame but must be sharp
enough to read full screen. Nobody looks at the camera; faces turned
away, small or under hat brims. 1940s vehicles, period clothes (long
overcoats, felt hats, caps, headscarves), plain uniforms of an
unspecified occupying army. 3:2 landscape.

Place: Former astronomy institute. A large 1890s building of dark brick
with pale stone dressings on the wooded hilltop, a central copper
observatory dome (dark in the photograph) over the conference hall and
two smaller domes at the corners. Four wings round an inner courtyard,
each wing with its own entrance porch and gravel car rank: the four
delegations use separate entrances (no flags or markings). Tall arched
conference-room windows on the first floor, small interpreters’ booth
windows high in the hall wall; the library wing door on the service
road; the registrar’s wing; the receipt office; and the map room annex,
a single-storey brick annex with a skylight.

Camera: From an upper-floor window of the institute flats, looking down
at an angle: the window frame and a fold of net curtain, out of focus,
cut one edge.

Light: November, about 07:46, grey early morning just after first light:
dim, cold and flat, some lamps and windows still lit. Thin fog hanging
in the distance, coal smoke in the air.

Scene: The eastern entrance porch in the grey early light and, high
above it, the small windows of the interpreters’ booths in the
conference hall wall.

In this frame: a man in an overcoat with a bag coming out of the porch
between two men holding his arms lightly, a car waiting; the booth
windows dark.

Avoid: colour, grain, borders; legible text, signs or number plates;
flags, insignia or national markings; modern objects; anyone looking at
the camera; a posed or cinematic look.
```

**Street 2 — disputes, edit Street 1** → `refusal-disputes-street`

```
Same photograph, same viewpoint, framing, light and weather. Change only
this. Instead of: a man in an overcoat with a bag coming out of the
porch between two men holding his arms lightly, a car waiting; the booth
windows dark. Show: the porch empty; one booth window lit with a figure
wearing earphones inside. Everything else stays exactly as it is.
```

**Aerial 1 — supports, full prompt** → `refusal-supports-aerial`

```
Vertical black-and-white aerial reconnaissance photograph, looking
straight down from about 9,000 ft over a Central European city, November
1951. North is at the top. Flown 10:30–13:30: low winter sun from the
south, every shadow falling north (towards the top of the frame), long
and soft. Irregular historic street plan: streets at odd angles and
curving, blocks of uneven size, not a grid, not aligned with the frame.
Perimeter blocks round courtyards, slate and tile roofs, some bombed
shells, bare trees. Detail softened by altitude and haze: people are
tiny dots, cars small rectangles, no roof tiles or window panes. About
350 m across. Clean neutral greyscale: no grain, vignette, marks,
borders or text. 1:1 square.

Area: Hill road, landing and boundary post: a winding road through
woods, the river and a jetty at the bottom, a barrier across the road.
The hill road from the institute gate downwards.

Target: one car going down the hill road against cars coming up.

Keep the target clearly readable and inside the central 70% of the
frame, wherever it naturally falls.

Avoid: oblique view, grid streets, colour, text or markings, modern
roads or cars, cloud over the target.
```

**Aerial 2 — disputes, edit Aerial 1** → `refusal-disputes-aerial`

```
Same aerial photograph: same area, scale, orientation (north up), sun
and shadows. Change only the target. Instead of: one car going down the
hill road against cars coming up. Show: only cars coming up the hill
road. Everything else stays exactly as it is.
```

### ★ A name on the amnesty list · `pardon`

**Claim:** The eastern delegation will include the former wireless announcer in the exchange amnesty.
**Place:** HILL-FORE (street) · HILL-FORE (aerial)
**Vantage:** Doorway or arch, the gatehouse doorway
**Light:** 14:01, failing afternoon light.

**Street 1 — supports, full prompt** → `pardon-supports-street`

```
Black-and-white surveillance photograph, taken covertly in an occupied
Central European city, November 1951. Clean, sharp, neutral greyscale
with a full range of tones: no grain, no vintage effects, no vignette,
no blown highlights, no border or text. Hurried and handheld: horizon
slightly tilted, framing a little off, something out of focus blocking
one edge. The subject may be small in a wide frame but must be sharp
enough to read full screen. Nobody looks at the camera; faces turned
away, small or under hat brims. 1940s vehicles, period clothes (long
overcoats, felt hats, caps, headscarves), plain uniforms of an
unspecified occupying army. 3:2 landscape.

Place: Main forecourt and gate. A gravel forecourt with a ring of parked
cars, the commission entrance steps, the press entrance, iron gates and
a stone gatehouse at the top of the hill road.

Camera: From the shadow of the gatehouse doorway: the dark stone or
timber jamb fills one edge, out of focus.

Light: November, about 14:01, failing afternoon light: dim, grey and low
in contrast, the first windows lit. Just after rain: puddles, dripping
eaves, every surface wet.

Scene: A bus drawn up at the commission steps and a column of people in
shabby coats filing up into the entrance.

In this frame: twelve people in the column, the third a woman in a
headscarf and a long dark coat.

Avoid: colour, grain, borders; legible text, signs or number plates;
flags, insignia or national markings; modern objects; anyone looking at
the camera; a posed or cinematic look.
```

**Street 2 — disputes, edit Street 1** → `pardon-disputes-street`

```
Same photograph, same viewpoint, framing, light and weather. Change only
this. Instead of: twelve people in the column, the third a woman in a
headscarf and a long dark coat. Show: eleven people in the column, none
in a long dark coat. Everything else stays exactly as it is.
```

**Aerial 1 — supports, full prompt** → `pardon-supports-aerial`

```
Vertical black-and-white aerial reconnaissance photograph, looking
straight down from about 9,000 ft over a Central European city, November
1951. North is at the top. Flown 10:30–13:30: low winter sun from the
south, every shadow falling north (towards the top of the frame), long
and soft. Irregular historic street plan: streets at odd angles and
curving, blocks of uneven size, not a grid, not aligned with the frame.
Perimeter blocks round courtyards, slate and tile roofs, some bombed
shells, bare trees. Detail softened by altitude and haze: people are
tiny dots, cars small rectangles, no roof tiles or window panes. About
350 m across. Clean neutral greyscale: no grain, vignette, marks,
borders or text. 1:1 square.

Area: Main forecourt and gate: a pale gravel oval in front of the
institute, cars parked round it. The bus at the commission steps.

Target: twelve dots in a column from the bus to the steps.

Keep the target clearly readable and inside the central 70% of the
frame, wherever it naturally falls.

Avoid: oblique view, grid streets, colour, text or markings, modern
roads or cars, cloud over the target.
```

**Aerial 2 — disputes, edit Aerial 1** → `pardon-disputes-aerial`

```
Same aerial photograph: same area, scale, orientation (north up), sun
and shadows. Change only the target. Instead of: twelve dots in a column
from the bus to the steps. Show: eleven dots in the column. Everything
else stays exactly as it is.
```

### ★ The uncut transcript · `cuttings`

**Claim:** The eastern delegation will deliver the uncensored press transcript to the western chair.
**Place:** HILL-COURT (street) · HILL-COURT (aerial)
**Vantage:** Rooftop or high landing, the roof above the western entrance
**Light:** 13:16, flat overcast midday. Captions: supports 13:16, disputes 15:00; both images use 13:16 so the pair matches.

**Street 1 — supports, full prompt** → `cuttings-supports-street`

```
Black-and-white surveillance photograph, taken covertly in an occupied
Central European city, November 1951. Clean, sharp, neutral greyscale
with a full range of tones: no grain, no vintage effects, no vignette,
no blown highlights, no border or text. Hurried and handheld: horizon
slightly tilted, framing a little off, something out of focus blocking
one edge. The subject may be small in a wide frame but must be sharp
enough to read full screen. Nobody looks at the camera; faces turned
away, small or under hat brims. 1940s vehicles, period clothes (long
overcoats, felt hats, caps, headscarves), plain uniforms of an
unspecified occupying army. 3:2 landscape.

Place: Inner courtyard. A gravel courtyard with crossing paths and a dry
fountain, linking the four wings and their doors; corridor windows on
all sides.

Camera: From the roof above the western entrance, looking steeply down:
a parapet, chimney or railing out of focus across one edge or corner.

Light: November, about 13:16, flat overcast daylight, soft and even, no
hard shadows. Damp and overcast, wet cobbles and puddles, coal smoke
drifting from chimneys.

Scene: The inner courtyard between the eastern and western entrances,
the corridor windows of the western wing below.

In this frame: a clerk crossing the courtyard from the eastern side
carrying a large sealed envelope, a woman at the western door holding
out her hand.

Avoid: colour, grain, borders; legible text, signs or number plates;
flags, insignia or national markings; modern objects; anyone looking at
the camera; a posed or cinematic look.
```

**Street 2 — disputes, edit Street 1** → `cuttings-disputes-street`

```
Same photograph, same viewpoint, framing, light and weather. Change only
this. Instead of: a clerk crossing the courtyard from the eastern side
carrying a large sealed envelope, a woman at the western door holding
out her hand. Show: the courtyard empty, the western door shut.
Everything else stays exactly as it is.
```

**Aerial 1 — supports, full prompt** → `cuttings-supports-aerial`

```
Vertical black-and-white aerial reconnaissance photograph, looking
straight down from about 9,000 ft over a Central European city, November
1951. North is at the top. Flown 10:30–13:30: low winter sun from the
south, every shadow falling north (towards the top of the frame), long
and soft. Irregular historic street plan: streets at odd angles and
curving, blocks of uneven size, not a grid, not aligned with the frame.
Perimeter blocks round courtyards, slate and tile roofs, some bombed
shells, bare trees. Detail softened by altitude and haze: people are
tiny dots, cars small rectangles, no roof tiles or window panes. About
350 m across. Clean neutral greyscale: no grain, vignette, marks,
borders or text. 1:1 square.

Area: Inner courtyard: a square courtyard inside the institute with a
cross of paths. The courtyard between the entrances.

Target: one dot crossing the courtyard from the eastern to the western
entrance.

Keep the target clearly readable and inside the central 70% of the
frame, wherever it naturally falls.

Avoid: oblique view, grid streets, colour, text or markings, modern
roads or cars, cloud over the target.
```

**Aerial 2 — disputes, edit Aerial 1** → `cuttings-disputes-aerial`

```
Same aerial photograph: same area, scale, orientation (north up), sun
and shadows. Change only the target. Instead of: one dot crossing the
courtyard from the eastern to the western entrance. Show: the courtyard
empty. Everything else stays exactly as it is.
```

### ★ The correspondence of the missing · `lettersdesk`

**Claim:** The eastern service will release the letters of missing servicemen to the families commission.
**Place:** HILL-INST (street) · HILL-INST (aerial)
**Vantage:** Tram or bus window, the hill bus at its stop by the institute
**Light:** 10:32, flat overcast midday. Captions: supports 10:32, disputes 14:05; both images use 10:32 so the pair matches.

**Street 1 — supports, full prompt** → `lettersdesk-supports-street`

```
Black-and-white surveillance photograph, taken covertly in an occupied
Central European city, November 1951. Clean, sharp, neutral greyscale
with a full range of tones: no grain, no vintage effects, no vignette,
no blown highlights, no border or text. Hurried and handheld: horizon
slightly tilted, framing a little off, something out of focus blocking
one edge. The subject may be small in a wide frame but must be sharp
enough to read full screen. Nobody looks at the camera; faces turned
away, small or under hat brims. 1940s vehicles, period clothes (long
overcoats, felt hats, caps, headscarves), plain uniforms of an
unspecified occupying army. 3:2 landscape.

Place: Former astronomy institute. A large 1890s building of dark brick
with pale stone dressings on the wooded hilltop, a central copper
observatory dome (dark in the photograph) over the conference hall and
two smaller domes at the corners. Four wings round an inner courtyard,
each wing with its own entrance porch and gravel car rank: the four
delegations use separate entrances (no flags or markings). Tall arched
conference-room windows on the first floor, small interpreters’ booth
windows high in the hall wall; the library wing door on the service
road; the registrar’s wing; the receipt office; and the map room annex,
a single-storey brick annex with a skylight.

Camera: Through the window of the hill bus at its stop by the institute:
the window frame and a passenger’s blurred shoulder or hat at one edge.

Light: November, about 10:32, flat overcast daylight, soft and even, no
hard shadows. Fine drizzle, wet stone and pavements glistening.

Scene: The families commission receipt office, a small door with a blind
in the window beside it.

In this frame: a barrow at the door with a wooden crate on it, the lid
up and bundles of envelopes tied with string inside, a clerk signing.

Avoid: colour, grain, borders; legible text, signs or number plates;
flags, insignia or national markings; modern objects; anyone looking at
the camera; a posed or cinematic look.
```

**Street 2 — disputes, edit Street 1** → `lettersdesk-disputes-street`

```
Same photograph, same viewpoint, framing, light and weather. Change only
this. Instead of: a barrow at the door with a wooden crate on it, the
lid up and bundles of envelopes tied with string inside, a clerk
signing. Show: the blind down and a clerk locking the door. Everything
else stays exactly as it is.
```

**Aerial 1 — supports, full prompt** → `lettersdesk-supports-aerial`

```
Vertical black-and-white aerial reconnaissance photograph, looking
straight down from about 9,000 ft over a Central European city, November
1951. North is at the top. Flown 10:30–13:30: low winter sun from the
south, every shadow falling north (towards the top of the frame), long
and soft. Irregular historic street plan: streets at odd angles and
curving, blocks of uneven size, not a grid, not aligned with the frame.
Perimeter blocks round courtyards, slate and tile roofs, some bombed
shells, bare trees. Detail softened by altitude and haze: people are
tiny dots, cars small rectangles, no roof tiles or window panes. About
350 m across. Clean neutral greyscale: no grain, vignette, marks,
borders or text. 1:1 square.

Area: Former astronomy institute: a big square building with an inner
courtyard and a round dark dome at its centre, an entrance with a car
rank on each of its four sides, bare woods all round. The receipt office
door.

Target: a barrow with a crate outside the receipt office, two dots.

Keep the target clearly readable and inside the central 70% of the
frame, wherever it naturally falls.

Avoid: oblique view, grid streets, colour, text or markings, modern
roads or cars, cloud over the target.
```

**Aerial 2 — disputes, edit Aerial 1** → `lettersdesk-disputes-aerial`

```
Same aerial photograph: same area, scale, orientation (north up), sun
and shadows. Change only the target. Instead of: a barrow with a crate
outside the receipt office, two dots. Show: the receipt office shut,
nobody at the door. Everything else stays exactly as it is.
```

### The rotating chair · `rotating-chair`

**Claim:** The eastern delegation will accept the western nominee for the rotating chair.
**Place:** HILL-INST (street) · HILL-INST (aerial)
**Vantage:** Long lens from a distance, at the edge of the woods
**Light:** 10:02, flat overcast midday. Captions: supports 10:02, disputes 10:05.

**Street 1 — supports, full prompt** → `rotating-chair-supports-street`

```
Black-and-white surveillance photograph, taken covertly in an occupied
Central European city, November 1951. Clean, sharp, neutral greyscale
with a full range of tones: no grain, no vintage effects, no vignette,
no blown highlights, no border or text. Hurried and handheld: horizon
slightly tilted, framing a little off, something out of focus blocking
one edge. The subject may be small in a wide frame but must be sharp
enough to read full screen. Nobody looks at the camera; faces turned
away, small or under hat brims. 1940s vehicles, period clothes (long
overcoats, felt hats, caps, headscarves), plain uniforms of an
unspecified occupying army. 3:2 landscape.

Place: Former astronomy institute. A large 1890s building of dark brick
with pale stone dressings on the wooded hilltop, a central copper
observatory dome (dark in the photograph) over the conference hall and
two smaller domes at the corners. Four wings round an inner courtyard,
each wing with its own entrance porch and gravel car rank: the four
delegations use separate entrances (no flags or markings). Tall arched
conference-room windows on the first floor, small interpreters’ booth
windows high in the hall wall; the library wing door on the service
road; the registrar’s wing; the receipt office; and the map room annex,
a single-storey brick annex with a skylight.

Camera: From a long way off, at the edge of the woods, with a long lens:
flattened perspective, the subject small in the frame but sharp, a soft
foreground.

Light: November, about 10:02, flat overcast daylight, soft and even, no
hard shadows. Thin fog hanging in the distance, coal smoke in the air.

Scene: The tall lit windows of the conference room seen from the woods,
figures at the long tables inside.

In this frame: the delegates on their feet as a tall man walks to the
chairman’s place.

Avoid: colour, grain, borders; legible text, signs or number plates;
flags, insignia or national markings; modern objects; anyone looking at
the camera; a posed or cinematic look.
```

**Street 2 — disputes, edit Street 1** → `rotating-chair-disputes-street`

```
Same photograph, same viewpoint, framing, light and weather. Change only
this. Instead of: the delegates on their feet as a tall man walks to the
chairman’s place. Show: the delegates seated, a white-haired man in the
chairman’s place, the tall man seated at a side table. Everything else
stays exactly as it is.
```

**Aerial 1 — supports, full prompt** → `rotating-chair-supports-aerial`

```
Vertical black-and-white aerial reconnaissance photograph, looking
straight down from about 9,000 ft over a Central European city, November
1951. North is at the top. Flown 10:30–13:30: low winter sun from the
south, every shadow falling north (towards the top of the frame), long
and soft. Irregular historic street plan: streets at odd angles and
curving, blocks of uneven size, not a grid, not aligned with the frame.
Perimeter blocks round courtyards, slate and tile roofs, some bombed
shells, bare trees. Detail softened by altitude and haze: people are
tiny dots, cars small rectangles, no roof tiles or window panes. About
350 m across. Clean neutral greyscale: no grain, vignette, marks,
borders or text. 1:1 square.

Area: Former astronomy institute: a big square building with an inner
courtyard and a round dark dome at its centre, an entrance with a car
rank on each of its four sides, bare woods all round. The institute with
its four entrances.

Target: cars of all four delegations together at the main entrance.

Keep the target clearly readable and inside the central 70% of the
frame, wherever it naturally falls.

Avoid: oblique view, grid streets, colour, text or markings, modern
roads or cars, cloud over the target.
```

**Aerial 2 — disputes, edit Aerial 1** → `rotating-chair-disputes-aerial`

```
Same aerial photograph: same area, scale, orientation (north up), sun
and shadows. Change only the target. Instead of: cars of all four
delegations together at the main entrance. Show: each delegation’s cars
at its own entrance. Everything else stays exactly as it is.
```

### The agency correspondent · `correspondent`

**Claim:** The eastern delegation will have the western news agency correspondent expelled from the hill.
**Place:** HILL-FORE (street) · HILL-FORE (aerial)
**Vantage:** Parked car, on the hill road below the gate, through the windscreen
**Light:** 09:42, flat overcast midday. Captions: supports 09:42, disputes 09:45.

**Street 1 — supports, full prompt** → `correspondent-supports-street`

```
Black-and-white surveillance photograph, taken covertly in an occupied
Central European city, November 1951. Clean, sharp, neutral greyscale
with a full range of tones: no grain, no vintage effects, no vignette,
no blown highlights, no border or text. Hurried and handheld: horizon
slightly tilted, framing a little off, something out of focus blocking
one edge. The subject may be small in a wide frame but must be sharp
enough to read full screen. Nobody looks at the camera; faces turned
away, small or under hat brims. 1940s vehicles, period clothes (long
overcoats, felt hats, caps, headscarves), plain uniforms of an
unspecified occupying army. 3:2 landscape.

Place: Main forecourt and gate. A gravel forecourt with a ring of parked
cars, the commission entrance steps, the press entrance, iron gates and
a stone gatehouse at the top of the hill road.

Camera: From inside a parked car on the hill road below the gate,
through the windscreen: the car’s dark door pillar or windscreen frame
cuts across one edge, out of focus, a few raindrops on the glass.

Light: November, about 09:42, flat overcast daylight, soft and even, no
hard shadows. Just after rain: puddles, dripping eaves, every surface
wet.

Scene: The institute gate with its stone gatehouse, the press entrance
visible beyond.

In this frame: a man in a trench coat carrying a typewriter case walking
out of the gate, two men in dark overcoats watching him go.

Avoid: colour, grain, borders; legible text, signs or number plates;
flags, insignia or national markings; modern objects; anyone looking at
the camera; a posed or cinematic look.
```

**Street 2 — disputes, edit Street 1** → `correspondent-disputes-street`

```
Same photograph, same viewpoint, framing, light and weather. Change only
this. Instead of: a man in a trench coat carrying a typewriter case
walking out of the gate, two men in dark overcoats watching him go.
Show: a man in a trench coat walking in through the gate with a
notebook, press cars parked by the press entrance. Everything else stays
exactly as it is.
```

**Aerial 1 — supports, full prompt** → `correspondent-supports-aerial`

```
Vertical black-and-white aerial reconnaissance photograph, looking
straight down from about 9,000 ft over a Central European city, November
1951. North is at the top. Flown 10:30–13:30: low winter sun from the
south, every shadow falling north (towards the top of the frame), long
and soft. Irregular historic street plan: streets at odd angles and
curving, blocks of uneven size, not a grid, not aligned with the frame.
Perimeter blocks round courtyards, slate and tile roofs, some bombed
shells, bare trees. Detail softened by altitude and haze: people are
tiny dots, cars small rectangles, no roof tiles or window panes. About
350 m across. Clean neutral greyscale: no grain, vignette, marks,
borders or text. 1:1 square.

Area: Main forecourt and gate: a pale gravel oval in front of the
institute, cars parked round it. The gate and the press entrance.

Target: one dot walking out of the gate, two dots watching from it.

Keep the target clearly readable and inside the central 70% of the
frame, wherever it naturally falls.

Avoid: oblique view, grid streets, colour, text or markings, modern
roads or cars, cloud over the target.
```

**Aerial 2 — disputes, edit Aerial 1** → `correspondent-disputes-aerial`

```
Same aerial photograph: same area, scale, orientation (north up), sun
and shadows. Change only the target. Instead of: one dot walking out of
the gate, two dots watching from it. Show: several cars at the press
entrance. Everything else stays exactly as it is.
```

### The closed sessions · `closed-sessions`

**Claim:** The eastern delegation will bring its own interpreters to the closed sessions in place of the pool.
**Place:** HILL-INST (street) · HILL-INST (aerial)
**Vantage:** Upper window, across the courtyard into the lit corridor
**Light:** 14:03, failing afternoon light. Captions: supports 14:03, disputes 14:02.

**Street 1 — supports, full prompt** → `closed-sessions-supports-street`

```
Black-and-white surveillance photograph, taken covertly in an occupied
Central European city, November 1951. Clean, sharp, neutral greyscale
with a full range of tones: no grain, no vintage effects, no vignette,
no blown highlights, no border or text. Hurried and handheld: horizon
slightly tilted, framing a little off, something out of focus blocking
one edge. The subject may be small in a wide frame but must be sharp
enough to read full screen. Nobody looks at the camera; faces turned
away, small or under hat brims. 1940s vehicles, period clothes (long
overcoats, felt hats, caps, headscarves), plain uniforms of an
unspecified occupying army. 3:2 landscape.

Place: Former astronomy institute. A large 1890s building of dark brick
with pale stone dressings on the wooded hilltop, a central copper
observatory dome (dark in the photograph) over the conference hall and
two smaller domes at the corners. Four wings round an inner courtyard,
each wing with its own entrance porch and gravel car rank: the four
delegations use separate entrances (no flags or markings). Tall arched
conference-room windows on the first floor, small interpreters’ booth
windows high in the hall wall; the library wing door on the service
road; the registrar’s wing; the receipt office; and the map room annex,
a single-storey brick annex with a skylight.

Camera: From an upper-floor window across the courtyard into the lit
corridor, looking down at an angle: the window frame and a fold of net
curtain, out of focus, cut one edge.

Light: November, about 14:03, failing afternoon light: dim, grey and low
in contrast, the first windows lit. Damp and overcast, wet cobbles and
puddles, coal smoke drifting from chimneys.

Scene: Through the ground-floor corridor windows: the closed-session
door with an usher beside it and a bench along the wall.

In this frame: two strangers with earphones round their necks being led
to the door by an escort, while three interpreters sit on the bench.

Avoid: colour, grain, borders; legible text, signs or number plates;
flags, insignia or national markings; modern objects; anyone looking at
the camera; a posed or cinematic look.
```

**Street 2 — disputes, edit Street 1** → `closed-sessions-disputes-street`

```
Same photograph, same viewpoint, framing, light and weather. Change only
this. Instead of: two strangers with earphones round their necks being
led to the door by an escort, while three interpreters sit on the bench.
Show: the three interpreters walking in at the door with glossaries
under their arms. Everything else stays exactly as it is.
```

**Aerial 1 — supports, full prompt** → `closed-sessions-supports-aerial`

```
Vertical black-and-white aerial reconnaissance photograph, looking
straight down from about 9,000 ft over a Central European city, November
1951. North is at the top. Flown 10:30–13:30: low winter sun from the
south, every shadow falling north (towards the top of the frame), long
and soft. Irregular historic street plan: streets at odd angles and
curving, blocks of uneven size, not a grid, not aligned with the frame.
Perimeter blocks round courtyards, slate and tile roofs, some bombed
shells, bare trees. Detail softened by altitude and haze: people are
tiny dots, cars small rectangles, no roof tiles or window panes. About
350 m across. Clean neutral greyscale: no grain, vignette, marks,
borders or text. 1:1 square.

Area: Former astronomy institute: a big square building with an inner
courtyard and a round dark dome at its centre, an entrance with a car
rank on each of its four sides, bare woods all round. The eastern
entrance.

Target: a car at the eastern entrance setting down five or six dots.

Keep the target clearly readable and inside the central 70% of the
frame, wherever it naturally falls.

Avoid: oblique view, grid streets, colour, text or markings, modern
roads or cars, cloud over the target.
```

**Aerial 2 — disputes, edit Aerial 1** → `closed-sessions-disputes-aerial`

```
Same aerial photograph: same area, scale, orientation (north up), sun
and shadows. Change only the target. Instead of: a car at the eastern
entrance setting down five or six dots. Show: the eastern entrance with
its usual parked cars only. Everything else stays exactly as it is.
```

### The detained staff officer · `staff-officer`

**Claim:** The eastern delegation will hand over the detained western staff officer through the commission.
**Place:** HILL-FORE (street) · HILL-FORE (aerial)
**Vantage:** Behind street furniture, a stone gatepost of the forecourt
**Light:** 11:02, flat overcast midday. Captions: supports 11:02, disputes 11:30.

**Street 1 — supports, full prompt** → `staff-officer-supports-street`

```
Black-and-white surveillance photograph, taken covertly in an occupied
Central European city, November 1951. Clean, sharp, neutral greyscale
with a full range of tones: no grain, no vintage effects, no vignette,
no blown highlights, no border or text. Hurried and handheld: horizon
slightly tilted, framing a little off, something out of focus blocking
one edge. The subject may be small in a wide frame but must be sharp
enough to read full screen. Nobody looks at the camera; faces turned
away, small or under hat brims. 1940s vehicles, period clothes (long
overcoats, felt hats, caps, headscarves), plain uniforms of an
unspecified occupying army. 3:2 landscape.

Place: Main forecourt and gate. A gravel forecourt with a ring of parked
cars, the commission entrance steps, the press entrance, iron gates and
a stone gatehouse at the top of the hill road.

Camera: At street level, from behind a stone gatepost of the forecourt:
its side, out of focus, fills one edge of the frame.

Light: November, about 11:02, flat overcast daylight, soft and even, no
hard shadows. Fine drizzle, wet stone and pavements glistening.

Scene: The commission door steps across the gravel.

In this frame: a car at the door and a very thin man in a greatcoat
between two escorts being handed over to two officers in different
greatcoats.

Avoid: colour, grain, borders; legible text, signs or number plates;
flags, insignia or national markings; modern objects; anyone looking at
the camera; a posed or cinematic look.
```

**Street 2 — disputes, edit Street 1** → `staff-officer-disputes-street`

```
Same photograph, same viewpoint, framing, light and weather. Change only
this. Instead of: a car at the door and a very thin man in a greatcoat
between two escorts being handed over to two officers in different
greatcoats. Show: no car; a man in a civilian coat with a parcel waiting
alone at the door. Everything else stays exactly as it is.
```

**Aerial 1 — supports, full prompt** → `staff-officer-supports-aerial`

```
Vertical black-and-white aerial reconnaissance photograph, looking
straight down from about 9,000 ft over a Central European city, November
1951. North is at the top. Flown 10:30–13:30: low winter sun from the
south, every shadow falling north (towards the top of the frame), long
and soft. Irregular historic street plan: streets at odd angles and
curving, blocks of uneven size, not a grid, not aligned with the frame.
Perimeter blocks round courtyards, slate and tile roofs, some bombed
shells, bare trees. Detail softened by altitude and haze: people are
tiny dots, cars small rectangles, no roof tiles or window panes. About
350 m across. Clean neutral greyscale: no grain, vignette, marks,
borders or text. 1:1 square.

Area: Main forecourt and gate: a pale gravel oval in front of the
institute, cars parked round it. The commission door on the forecourt.

Target: two vehicles drawn up nose to nose at the commission door.

Keep the target clearly readable and inside the central 70% of the
frame, wherever it naturally falls.

Avoid: oblique view, grid streets, colour, text or markings, modern
roads or cars, cloud over the target.
```

**Aerial 2 — disputes, edit Aerial 1** → `staff-officer-disputes-aerial`

```
Same aerial photograph: same area, scale, orientation (north up), sun
and shadows. Change only the target. Instead of: two vehicles drawn up
nose to nose at the commission door. Show: one dot waiting at the door,
no vehicle. Everything else stays exactly as it is.
```

### The delegation secretary · `eastern-secretary`

**Claim:** The eastern delegation will replace its secretary with an officer of its security service.
**Place:** HILL-FLATS (street) · HILL-FLATS (aerial)
**Vantage:** Doorway or arch, a doorway across the path from the flats
**Light:** 08:05, grey early morning. Captions: supports 08:05, disputes 08:58.

**Street 1 — supports, full prompt** → `eastern-secretary-supports-street`

```
Black-and-white surveillance photograph, taken covertly in an occupied
Central European city, November 1951. Clean, sharp, neutral greyscale
with a full range of tones: no grain, no vintage effects, no vignette,
no blown highlights, no border or text. Hurried and handheld: horizon
slightly tilted, framing a little off, something out of focus blocking
one edge. The subject may be small in a wide frame but must be sharp
enough to read full screen. Nobody looks at the camera; faces turned
away, small or under hat brims. 1940s vehicles, period clothes (long
overcoats, felt hats, caps, headscarves), plain uniforms of an
unspecified occupying army. 3:2 landscape.

Place: Institute flats. A row of three-storey staff houses on the slope
just below the institute, rendered, with front paths and small porches.

Camera: From the shadow of a doorway across the path from the flats: the
dark stone or timber jamb fills one edge, out of focus.

Light: November, about 08:05, grey early morning just after first light:
dim, cold and flat, some lamps and windows still lit. Thin fog hanging
in the distance, coal smoke in the air.

Scene: The front door of the institute flats and the path up towards the
institute.

In this frame: a delegation car at the door, a man with two suitcases
and a woman getting in.

Avoid: colour, grain, borders; legible text, signs or number plates;
flags, insignia or national markings; modern objects; anyone looking at
the camera; a posed or cinematic look.
```

**Street 2 — disputes, edit Street 1** → `eastern-secretary-disputes-street`

```
Same photograph, same viewpoint, framing, light and weather. Change only
this. Instead of: a delegation car at the door, a man with two suitcases
and a woman getting in. Show: no car; a man walking up the path with
files under his arm. Everything else stays exactly as it is.
```

**Aerial 1 — supports, full prompt** → `eastern-secretary-supports-aerial`

```
Vertical black-and-white aerial reconnaissance photograph, looking
straight down from about 9,000 ft over a Central European city, November
1951. North is at the top. Flown 10:30–13:30: low winter sun from the
south, every shadow falling north (towards the top of the frame), long
and soft. Irregular historic street plan: streets at odd angles and
curving, blocks of uneven size, not a grid, not aligned with the frame.
Perimeter blocks round courtyards, slate and tile roofs, some bombed
shells, bare trees. Detail softened by altitude and haze: people are
tiny dots, cars small rectangles, no roof tiles or window panes. About
350 m across. Clean neutral greyscale: no grain, vignette, marks,
borders or text. 1:1 square.

Area: Institute flats: a short row of houses on the slope with paths up
to the institute. The flats and the path to the eastern entrance.

Target: a car with luggage on its rack at the flats.

Keep the target clearly readable and inside the central 70% of the
frame, wherever it naturally falls.

Avoid: oblique view, grid streets, colour, text or markings, modern
roads or cars, cloud over the target.
```

**Aerial 2 — disputes, edit Aerial 1** → `eastern-secretary-disputes-aerial`

```
Same aerial photograph: same area, scale, orientation (north up), sun
and shadows. Change only the target. Instead of: a car with luggage on
its rack at the flats. Show: one dot on the path from the flats towards
the eastern entrance. Everything else stays exactly as it is.
```

### The survey sheets · `survey-maps`

**Claim:** The eastern delegation will hand over the original survey sheets of the river boundary.
**Place:** HILL-INST (street) · HILL-INST (aerial)
**Vantage:** Rooftop or high landing, the main roof looking down on the annex
**Light:** 10:02, flat overcast midday. Captions: supports 10:02, disputes 10:05.

**Street 1 — supports, full prompt** → `survey-maps-supports-street`

```
Black-and-white surveillance photograph, taken covertly in an occupied
Central European city, November 1951. Clean, sharp, neutral greyscale
with a full range of tones: no grain, no vintage effects, no vignette,
no blown highlights, no border or text. Hurried and handheld: horizon
slightly tilted, framing a little off, something out of focus blocking
one edge. The subject may be small in a wide frame but must be sharp
enough to read full screen. Nobody looks at the camera; faces turned
away, small or under hat brims. 1940s vehicles, period clothes (long
overcoats, felt hats, caps, headscarves), plain uniforms of an
unspecified occupying army. 3:2 landscape.

Place: Former astronomy institute. A large 1890s building of dark brick
with pale stone dressings on the wooded hilltop, a central copper
observatory dome (dark in the photograph) over the conference hall and
two smaller domes at the corners. Four wings round an inner courtyard,
each wing with its own entrance porch and gravel car rank: the four
delegations use separate entrances (no flags or markings). Tall arched
conference-room windows on the first floor, small interpreters’ booth
windows high in the hall wall; the library wing door on the service
road; the registrar’s wing; the receipt office; and the map room annex,
a single-storey brick annex with a skylight.

Camera: From the main roof looking down on the annex, looking steeply
down: a parapet, chimney or railing out of focus across one edge or
corner.

Light: November, about 10:02, flat overcast daylight, soft and even, no
hard shadows. Just after rain: puddles, dripping eaves, every surface
wet.

Scene: The map room annex, a single-storey brick building with a
skylight and a door.

In this frame: a black car at the annex and an officer in a long coat
carrying a large flat portfolio in.

Avoid: colour, grain, borders; legible text, signs or number plates;
flags, insignia or national markings; modern objects; anyone looking at
the camera; a posed or cinematic look.
```

**Street 2 — disputes, edit Street 1** → `survey-maps-disputes-street`

```
Same photograph, same viewpoint, framing, light and weather. Change only
this. Instead of: a black car at the annex and an officer in a long coat
carrying a large flat portfolio in. Show: a delivery tricycle at the
annex and a boy with rolls of linen in its basket. Everything else stays
exactly as it is.
```

**Aerial 1 — supports, full prompt** → `survey-maps-supports-aerial`

```
Vertical black-and-white aerial reconnaissance photograph, looking
straight down from about 9,000 ft over a Central European city, November
1951. North is at the top. Flown 10:30–13:30: low winter sun from the
south, every shadow falling north (towards the top of the frame), long
and soft. Irregular historic street plan: streets at odd angles and
curving, blocks of uneven size, not a grid, not aligned with the frame.
Perimeter blocks round courtyards, slate and tile roofs, some bombed
shells, bare trees. Detail softened by altitude and haze: people are
tiny dots, cars small rectangles, no roof tiles or window panes. About
350 m across. Clean neutral greyscale: no grain, vignette, marks,
borders or text. 1:1 square.

Area: Former astronomy institute: a big square building with an inner
courtyard and a round dark dome at its centre, an entrance with a car
rank on each of its four sides, bare woods all round. The map room
annex.

Target: a car at the map room annex.

Keep the target clearly readable and inside the central 70% of the
frame, wherever it naturally falls.

Avoid: oblique view, grid streets, colour, text or markings, modern
roads or cars, cloud over the target.
```

**Aerial 2 — disputes, edit Aerial 1** → `survey-maps-disputes-aerial`

```
Same aerial photograph: same area, scale, orientation (north up), sun
and shadows. Change only the target. Instead of: a car at the map room
annex. Show: a delivery tricycle at the annex. Everything else stays
exactly as it is.
```

### The public gallery · `gallery`

**Claim:** The eastern delegation will let the families waiting at its entrance into the public gallery.
**Place:** HILL-INST (street) · HILL-INST (aerial)
**Vantage:** Long lens from a distance, at the edge of the woods
**Light:** 09:40, flat overcast midday. Captions: supports 09:40, disputes 11:00.

**Street 1 — supports, full prompt** → `gallery-supports-street`

```
Black-and-white surveillance photograph, taken covertly in an occupied
Central European city, November 1951. Clean, sharp, neutral greyscale
with a full range of tones: no grain, no vintage effects, no vignette,
no blown highlights, no border or text. Hurried and handheld: horizon
slightly tilted, framing a little off, something out of focus blocking
one edge. The subject may be small in a wide frame but must be sharp
enough to read full screen. Nobody looks at the camera; faces turned
away, small or under hat brims. 1940s vehicles, period clothes (long
overcoats, felt hats, caps, headscarves), plain uniforms of an
unspecified occupying army. 3:2 landscape.

Place: Former astronomy institute. A large 1890s building of dark brick
with pale stone dressings on the wooded hilltop, a central copper
observatory dome (dark in the photograph) over the conference hall and
two smaller domes at the corners. Four wings round an inner courtyard,
each wing with its own entrance porch and gravel car rank: the four
delegations use separate entrances (no flags or markings). Tall arched
conference-room windows on the first floor, small interpreters’ booth
windows high in the hall wall; the library wing door on the service
road; the registrar’s wing; the receipt office; and the map room annex,
a single-storey brick annex with a skylight.

Camera: From a long way off, at the edge of the woods, with a long lens:
flattened perspective, the subject small in the frame but sharp, a soft
foreground.

Light: November, about 09:40, flat overcast daylight, soft and even, no
hard shadows. Damp and overcast, wet cobbles and puddles, coal smoke
drifting from chimneys.

Scene: The eastern entrance porch and the gravel in front of it.

In this frame: an usher leading a line of women in headscarves and coats
in through the door, the gravel emptying.

Avoid: colour, grain, borders; legible text, signs or number plates;
flags, insignia or national markings; modern objects; anyone looking at
the camera; a posed or cinematic look.
```

**Street 2 — disputes, edit Street 1** → `gallery-disputes-street`

```
Same photograph, same viewpoint, framing, light and weather. Change only
this. Instead of: an usher leading a line of women in headscarves and
coats in through the door, the gravel emptying. Show: a crowd of
families standing in front of the shut doors, a paper notice pinned to
the door. Everything else stays exactly as it is.
```

**Aerial 1 — supports, full prompt** → `gallery-supports-aerial`

```
Vertical black-and-white aerial reconnaissance photograph, looking
straight down from about 9,000 ft over a Central European city, November
1951. North is at the top. Flown 10:30–13:30: low winter sun from the
south, every shadow falling north (towards the top of the frame), long
and soft. Irregular historic street plan: streets at odd angles and
curving, blocks of uneven size, not a grid, not aligned with the frame.
Perimeter blocks round courtyards, slate and tile roofs, some bombed
shells, bare trees. Detail softened by altitude and haze: people are
tiny dots, cars small rectangles, no roof tiles or window panes. About
350 m across. Clean neutral greyscale: no grain, vignette, marks,
borders or text. 1:1 square.

Area: Former astronomy institute: a big square building with an inner
courtyard and a round dark dome at its centre, an entrance with a car
rank on each of its four sides, bare woods all round. The eastern
entrance and the gravel in front of it.

Target: the space in front of the eastern entrance clear.

Keep the target clearly readable and inside the central 70% of the
frame, wherever it naturally falls.

Avoid: oblique view, grid streets, colour, text or markings, modern
roads or cars, cloud over the target.
```

**Aerial 2 — disputes, edit Aerial 1** → `gallery-disputes-aerial`

```
Same aerial photograph: same area, scale, orientation (north up), sun
and shadows. Change only the target. Instead of: the space in front of
the eastern entrance clear. Show: a crowd of dots in front of the
eastern entrance. Everything else stays exactly as it is.
```

### Four airmen · `airmen`

**Claim:** The eastern authorities will return the remains of the four western airmen through the commission.
**Place:** HILL-ROAD (street) · HILL-ROAD (aerial)
**Vantage:** Parked car, on the western side of the boundary post, through the windscreen
**Light:** 14:10, failing afternoon light. Captions: supports 14:10, disputes 15:00.

**Street 1 — supports, full prompt** → `airmen-supports-street`

```
Black-and-white surveillance photograph, taken covertly in an occupied
Central European city, November 1951. Clean, sharp, neutral greyscale
with a full range of tones: no grain, no vintage effects, no vignette,
no blown highlights, no border or text. Hurried and handheld: horizon
slightly tilted, framing a little off, something out of focus blocking
one edge. The subject may be small in a wide frame but must be sharp
enough to read full screen. Nobody looks at the camera; faces turned
away, small or under hat brims. 1940s vehicles, period clothes (long
overcoats, felt hats, caps, headscarves), plain uniforms of an
unspecified occupying army. 3:2 landscape.

Place: Hill road, landing and boundary post. The hill road winds up
through bare beech woods between stone retaining walls. At its foot: a
small river landing with a timber jetty; the boundary post (a striped
barrier pole with a sentry hut on each side); and the relief society
warehouse, a brick warehouse with double doors onto the camp road.

Camera: From inside a parked car on the western side of the boundary
post, through the windscreen: the car’s dark door pillar or windscreen
frame cuts across one edge, out of focus, a few raindrops on the glass.

Light: November, about 14:10, failing afternoon light: dim, grey and low
in contrast, the first windows lit. Fine drizzle, wet stone and
pavements glistening.

Scene: The boundary post at the foot of the hill: the barrier pole, a
sentry hut each side, a hearse on the near side with its rear door open.

In this frame: the barrier raised and four men in greatcoats carrying a
plain coffin across, a lorry on the far side with its tailboard down.

Avoid: colour, grain, borders; legible text, signs or number plates;
flags, insignia or national markings; modern objects; anyone looking at
the camera; a posed or cinematic look.
```

**Street 2 — disputes, edit Street 1** → `airmen-disputes-street`

```
Same photograph, same viewpoint, framing, light and weather. Change only
this. Instead of: the barrier raised and four men in greatcoats carrying
a plain coffin across, a lorry on the far side with its tailboard down.
Show: the barrier down, a bearer party standing waiting by the empty
hearse, nothing on the far side. Everything else stays exactly as it is.
```

**Aerial 1 — supports, full prompt** → `airmen-supports-aerial`

```
Vertical black-and-white aerial reconnaissance photograph, looking
straight down from about 9,000 ft over a Central European city, November
1951. North is at the top. Flown 10:30–13:30: low winter sun from the
south, every shadow falling north (towards the top of the frame), long
and soft. Irregular historic street plan: streets at odd angles and
curving, blocks of uneven size, not a grid, not aligned with the frame.
Perimeter blocks round courtyards, slate and tile roofs, some bombed
shells, bare trees. Detail softened by altitude and haze: people are
tiny dots, cars small rectangles, no roof tiles or window panes. About
350 m across. Clean neutral greyscale: no grain, vignette, marks,
borders or text. 1:1 square.

Area: Hill road, landing and boundary post: a winding road through
woods, the river and a jetty at the bottom, a barrier across the road.
The boundary post across the road.

Target: a lorry on the eastern side of the post and a hearse on the
western, both with rear doors open.

Keep the target clearly readable and inside the central 70% of the
frame, wherever it naturally falls.

Avoid: oblique view, grid streets, colour, text or markings, modern
roads or cars, cloud over the target.
```

**Aerial 2 — disputes, edit Aerial 1** → `airmen-disputes-aerial`

```
Same aerial photograph: same area, scale, orientation (north up), sun
and shadows. Change only the target. Instead of: a lorry on the eastern
side of the post and a hearse on the western, both with rear doors open.
Show: a hearse on the western side, nothing on the eastern side.
Everything else stays exactly as it is.
```

### The eastern wing · `east-wing`

**Claim:** The eastern delegation will move its staff out of the institute into its own building in the town.
**Place:** HILL-INST (street) · HILL-INST (aerial)
**Vantage:** Tram or bus window, the delegation bus parked on the forecourt
**Light:** 08:15, grey early morning. Captions: supports 08:15, disputes 10:05; both images use 08:15 so the pair matches.

**Street 1 — supports, full prompt** → `east-wing-supports-street`

```
Black-and-white surveillance photograph, taken covertly in an occupied
Central European city, November 1951. Clean, sharp, neutral greyscale
with a full range of tones: no grain, no vintage effects, no vignette,
no blown highlights, no border or text. Hurried and handheld: horizon
slightly tilted, framing a little off, something out of focus blocking
one edge. The subject may be small in a wide frame but must be sharp
enough to read full screen. Nobody looks at the camera; faces turned
away, small or under hat brims. 1940s vehicles, period clothes (long
overcoats, felt hats, caps, headscarves), plain uniforms of an
unspecified occupying army. 3:2 landscape.

Place: Former astronomy institute. A large 1890s building of dark brick
with pale stone dressings on the wooded hilltop, a central copper
observatory dome (dark in the photograph) over the conference hall and
two smaller domes at the corners. Four wings round an inner courtyard,
each wing with its own entrance porch and gravel car rank: the four
delegations use separate entrances (no flags or markings). Tall arched
conference-room windows on the first floor, small interpreters’ booth
windows high in the hall wall; the library wing door on the service
road; the registrar’s wing; the receipt office; and the map room annex,
a single-storey brick annex with a skylight.

Camera: Through the window of the delegation bus parked on the
forecourt: the window frame and a passenger’s blurred shoulder or hat at
one edge.

Light: November, about 08:15, grey early morning just after first light:
dim, cold and flat, some lamps and windows still lit. Thin fog hanging
in the distance, coal smoke in the air.

Scene: The eastern wing entrance and its tall windows.

In this frame: two removal vans at the entrance, men carrying desks and
filing cabinets down the steps.

Avoid: colour, grain, borders; legible text, signs or number plates;
flags, insignia or national markings; modern objects; anyone looking at
the camera; a posed or cinematic look.
```

**Street 2 — disputes, edit Street 1** → `east-wing-disputes-street`

```
Same photograph, same viewpoint, framing, light and weather. Change only
this. Instead of: two removal vans at the entrance, men carrying desks
and filing cabinets down the steps. Show: no vans; a ladder against the
wall and workmen hanging new curtains in the windows. Everything else
stays exactly as it is.
```

**Aerial 1 — supports, full prompt** → `east-wing-supports-aerial`

```
Vertical black-and-white aerial reconnaissance photograph, looking
straight down from about 9,000 ft over a Central European city, November
1951. North is at the top. Flown 10:30–13:30: low winter sun from the
south, every shadow falling north (towards the top of the frame), long
and soft. Irregular historic street plan: streets at odd angles and
curving, blocks of uneven size, not a grid, not aligned with the frame.
Perimeter blocks round courtyards, slate and tile roofs, some bombed
shells, bare trees. Detail softened by altitude and haze: people are
tiny dots, cars small rectangles, no roof tiles or window panes. About
350 m across. Clean neutral greyscale: no grain, vignette, marks,
borders or text. 1:1 square.

Area: Former astronomy institute: a big square building with an inner
courtyard and a round dark dome at its centre, an entrance with a car
rank on each of its four sides, bare woods all round. The eastern
entrance and wing.

Target: two vans at the eastern entrance, furniture on the steps.

Keep the target clearly readable and inside the central 70% of the
frame, wherever it naturally falls.

Avoid: oblique view, grid streets, colour, text or markings, modern
roads or cars, cloud over the target.
```

**Aerial 2 — disputes, edit Aerial 1** → `east-wing-disputes-aerial`

```
Same aerial photograph: same area, scale, orientation (north up), sun
and shadows. Change only the target. Instead of: two vans at the eastern
entrance, furniture on the steps. Show: nothing at the eastern entrance,
ladders against the wing. Everything else stays exactly as it is.
```

### Parcels for the camp · `relief-parcels`

**Claim:** The eastern delegation will let the relief parcels through to the internment camp.
**Place:** HILL-ROAD (street) · HILL-ROAD (aerial)
**Vantage:** Café or bar table, in a roadside café
**Light:** 07:20, grey early morning. Captions: supports 07:20, disputes 12:00; both images use 07:20 so the pair matches.

**Street 1 — supports, full prompt** → `relief-parcels-supports-street`

```
Black-and-white surveillance photograph, taken covertly in an occupied
Central European city, November 1951. Clean, sharp, neutral greyscale
with a full range of tones: no grain, no vintage effects, no vignette,
no blown highlights, no border or text. Hurried and handheld: horizon
slightly tilted, framing a little off, something out of focus blocking
one edge. The subject may be small in a wide frame but must be sharp
enough to read full screen. Nobody looks at the camera; faces turned
away, small or under hat brims. 1940s vehicles, period clothes (long
overcoats, felt hats, caps, headscarves), plain uniforms of an
unspecified occupying army. 3:2 landscape.

Place: Hill road, landing and boundary post. The hill road winds up
through bare beech woods between stone retaining walls. At its foot: a
small river landing with a timber jetty; the boundary post (a striped
barrier pole with a sentry hut on each side); and the relief society
warehouse, a brick warehouse with double doors onto the camp road.

Camera: From a table in a roadside café, through the window glass: faint
reflections on the pane, the window frame and the blurred rim of a cup
or a chair back in the near foreground.

Light: November, about 07:20, grey early morning just after first light:
dim, cold and flat, some lamps and windows still lit. Just after rain:
puddles, dripping eaves, every surface wet.

Scene: The relief warehouse’s double doors on the camp road in the first
grey light.

In this frame: a lorry at the open doors and men loading parcels with
printed labels.

Avoid: colour, grain, borders; legible text, signs or number plates;
flags, insignia or national markings; modern objects; anyone looking at
the camera; a posed or cinematic look.
```

**Street 2 — disputes, edit Street 1** → `relief-parcels-disputes-street`

```
Same photograph, same viewpoint, framing, light and weather. Change only
this. Instead of: a lorry at the open doors and men loading parcels with
printed labels. Show: the doors shut and nothing on the road. Everything
else stays exactly as it is.
```

**Aerial 1 — supports, full prompt** → `relief-parcels-supports-aerial`

```
Vertical black-and-white aerial reconnaissance photograph, looking
straight down from about 9,000 ft over a Central European city, November
1951. North is at the top. Flown 10:30–13:30: low winter sun from the
south, every shadow falling north (towards the top of the frame), long
and soft. Irregular historic street plan: streets at odd angles and
curving, blocks of uneven size, not a grid, not aligned with the frame.
Perimeter blocks round courtyards, slate and tile roofs, some bombed
shells, bare trees. Detail softened by altitude and haze: people are
tiny dots, cars small rectangles, no roof tiles or window panes. About
350 m across. Clean neutral greyscale: no grain, vignette, marks,
borders or text. 1:1 square.

Area: Hill road, landing and boundary post: a winding road through
woods, the river and a jetty at the bottom, a barrier across the road.
The relief warehouse and the camp road.

Target: a sheeted lorry on the camp road leaving the warehouse.

Keep the target clearly readable and inside the central 70% of the
frame, wherever it naturally falls.

Avoid: oblique view, grid streets, colour, text or markings, modern
roads or cars, cloud over the target.
```

**Aerial 2 — disputes, edit Aerial 1** → `relief-parcels-disputes-aerial`

```
Same aerial photograph: same area, scale, orientation (north up), sun
and shadows. Change only the target. Instead of: a sheeted lorry on the
camp road leaving the warehouse. Show: the warehouse doors closed,
nothing on the camp road. Everything else stays exactly as it is.
```

## South Station

### ★ The exchange carriage · `escort`

**Claim:** Eastern service officers will accompany the next party of returning internees.
**Place:** TER-PLATF (street) · TER-PLATF (aerial)
**Vantage:** Café or bar table, in the station buffet on the concourse
**Light:** 16:25, dusk, lamps coming on.

**Street 1 — supports, full prompt** → `escort-supports-street`

```
Black-and-white surveillance photograph, taken covertly in an occupied
Central European city, November 1951. Clean, sharp, neutral greyscale
with a full range of tones: no grain, no vintage effects, no vignette,
no blown highlights, no border or text. Hurried and handheld: horizon
slightly tilted, framing a little off, something out of focus blocking
one edge. The subject may be small in a wide frame but must be sharp
enough to read full screen. Nobody looks at the camera; faces turned
away, small or under hat brims. 1940s vehicles, period clothes (long
overcoats, felt hats, caps, headscarves), plain uniforms of an
unspecified occupying army. 3:2 landscape.

Place: South Station platforms. A large 1870s station: an arched
iron-and-glass train shed over six platforms, the glass blackened with
soot, iron columns; at the platform heads iron railing barriers with
gates; platform four in the middle; vehicle ramps at the outer ends of
the platforms beyond the shed; the station office, a brick building with
a bay window; a side gate onto the street; a buffet with large windows
and a newspaper kiosk on the concourse.

Camera: From a table in the station buffet on the concourse, through the
window glass: faint reflections on the pane, the window frame and the
blurred rim of a cup or a chair back in the near foreground.

Light: November, about 16:25, dusk: the last blue-grey light in the sky,
street lamps and windows coming on. Damp and overcast, wet cobbles and
puddles, coal smoke drifting from chimneys.

Scene: The head of platform four under the sooty train shed: the iron
railing barrier and its gate, a train just in, steam drifting, lamps
coming on.

In this frame: two men in long belted greatcoats and peaked caps at the
gate holding clipboards, the returning party in shabby coats behind
them, relatives held back behind the outer gate.

Avoid: colour, grain, borders; legible text, signs or number plates;
flags, insignia or national markings; modern objects; anyone looking at
the camera; a posed or cinematic look.
```

**Street 2 — disputes, edit Street 1** → `escort-disputes-street`

```
Same photograph, same viewpoint, framing, light and weather. Change only
this. Instead of: two men in long belted greatcoats and peaked caps at
the gate holding clipboards, the returning party in shabby coats behind
them, relatives held back behind the outer gate. Show: a nurse in a cape
leading the returning party through the open gate, relatives mingling
with them on the platform. Everything else stays exactly as it is.
```

**Aerial 1 — supports, full prompt** → `escort-supports-aerial`

```
Vertical black-and-white aerial reconnaissance photograph, looking
straight down from about 9,000 ft over a Central European city, November
1951. North is at the top. Flown 10:30–13:30: low winter sun from the
south, every shadow falling north (towards the top of the frame), long
and soft. Irregular historic street plan: streets at odd angles and
curving, blocks of uneven size, not a grid, not aligned with the frame.
Perimeter blocks round courtyards, slate and tile roofs, some bombed
shells, bare trees. Detail softened by altitude and haze: people are
tiny dots, cars small rectangles, no roof tiles or window panes. About
350 m across. Clean neutral greyscale: no grain, vignette, marks,
borders or text. 1:1 square.

Area: South Station platforms: a long arched train-shed roof with the
platforms running out beyond it to the south, ramps at their ends, a
street with a side gate. The platform heads and the outer end of
platform four beyond the train-shed roof.

Target: relatives massed at the outer gates, a thin line of dots across
the platform.

Keep the target clearly readable and inside the central 70% of the
frame, wherever it naturally falls.

Avoid: oblique view, grid streets, colour, text or markings, modern
roads or cars, cloud over the target.
```

**Aerial 2 — disputes, edit Aerial 1** → `escort-disputes-aerial`

```
Same aerial photograph: same area, scale, orientation (north up), sun
and shadows. Change only the target. Instead of: relatives massed at the
outer gates, a thin line of dots across the platform. Show: dots spread
along the platform beside the train, no line across it. Everything else
stays exactly as it is.
```

### ★ The inspection saloon · `saloon`

**Claim:** The eastern command will send its inspection saloon into the western sector.
**Place:** TER-YARD (street) · TER-YARD (aerial)
**Vantage:** Rooftop or high landing, the roof of the goods office
**Light:** 11:48, flat overcast midday. Captions: supports 11:48, disputes 12:00.

**Street 1 — supports, full prompt** → `saloon-supports-street`

```
Black-and-white surveillance photograph, taken covertly in an occupied
Central European city, November 1951. Clean, sharp, neutral greyscale
with a full range of tones: no grain, no vintage effects, no vignette,
no blown highlights, no border or text. Hurried and handheld: horizon
slightly tilted, framing a little off, something out of focus blocking
one edge. The subject may be small in a wide frame but must be sharp
enough to read full screen. Nobody looks at the camera; faces turned
away, small or under hat brims. 1940s vehicles, period clothes (long
overcoats, felt hats, caps, headscarves), plain uniforms of an
unspecified occupying army. 3:2 landscape.

Place: Goods yard and boundary road. A wide fan of sidings south of the
station, cut across by the boundary road: a cobbled road over the tracks
with a striped barrier pole, a sentry hut on each side and a high wire
fence along the boundary. The eastern yard lies behind the wire with an
inner gate; the shared pool road; the western long bay; the yard
master’s cabin, a small timber hut with a stovepipe; the goods dock, a
raised brick platform with a canopy.

Camera: From the roof of the goods office, looking steeply down: a
parapet, chimney or railing out of focus across one edge or corner.

Light: November, about 11:48, flat overcast daylight, soft and even, no
hard shadows. Fine drizzle, wet stone and pavements glistening.

Scene: The western long bay siding near the boundary points, wet rails,
a shunting engine nearby.

In this frame: a single dark ornate saloon coach (a blank panel on its
side where a crest would be) being pushed into the long bay by the
shunting engine, men in overcoats waiting on the platform.

Avoid: colour, grain, borders; legible text, signs or number plates;
flags, insignia or national markings; modern objects; anyone looking at
the camera; a posed or cinematic look.
```

**Street 2 — disputes, edit Street 1** → `saloon-disputes-street`

```
Same photograph, same viewpoint, framing, light and weather. Change only
this. Instead of: a single dark ornate saloon coach (a blank panel on
its side where a crest would be) being pushed into the long bay by the
shunting engine, men in overcoats waiting on the platform. Show: the
long bay empty, the shunting engine standing idle. Everything else stays
exactly as it is.
```

**Aerial 1 — supports, full prompt** → `saloon-supports-aerial`

```
Vertical black-and-white aerial reconnaissance photograph, looking
straight down from about 9,000 ft over a Central European city, November
1951. North is at the top. Flown 10:30–13:30: low winter sun from the
south, every shadow falling north (towards the top of the frame), long
and soft. Irregular historic street plan: streets at odd angles and
curving, blocks of uneven size, not a grid, not aligned with the frame.
Perimeter blocks round courtyards, slate and tile roofs, some bombed
shells, bare trees. Detail softened by altitude and haze: people are
tiny dots, cars small rectangles, no roof tiles or window panes. About
350 m across. Clean neutral greyscale: no grain, vignette, marks,
borders or text. 1:1 square.

Area: Goods yard and boundary road: a broad fan of parallel tracks with
rows of wagons, a road crossing it with a fence line, small huts among
the sidings. The western long bay and the boundary road.

Target: a long single coach in the western bay.

Keep the target clearly readable and inside the central 70% of the
frame, wherever it naturally falls.

Avoid: oblique view, grid streets, colour, text or markings, modern
roads or cars, cloud over the target.
```

**Aerial 2 — disputes, edit Aerial 1** → `saloon-disputes-aerial`

```
Same aerial photograph: same area, scale, orientation (north up), sun
and shadows. Change only the target. Instead of: a long single coach in
the western bay. Show: the western bay empty, two cars on the boundary
road. Everything else stays exactly as it is.
```

### ★ The relief driver · `driver`

**Claim:** The east command will take the named exchange driver off the return service.
**Place:** TER-PLATF (street) · TER-PLATF (aerial)
**Vantage:** Behind street furniture, a trolley stacked with mailbags on the platform
**Light:** 18:07, night under lamps.

**Street 1 — supports, full prompt** → `driver-supports-street`

```
Black-and-white surveillance photograph, taken covertly in an occupied
Central European city, November 1951. Clean, sharp, neutral greyscale
with a full range of tones: no grain, no vintage effects, no vignette,
no blown highlights, no border or text. Hurried and handheld: horizon
slightly tilted, framing a little off, something out of focus blocking
one edge. The subject may be small in a wide frame but must be sharp
enough to read full screen. Nobody looks at the camera; faces turned
away, small or under hat brims. 1940s vehicles, period clothes (long
overcoats, felt hats, caps, headscarves), plain uniforms of an
unspecified occupying army. 3:2 landscape.

Place: South Station platforms. A large 1870s station: an arched
iron-and-glass train shed over six platforms, the glass blackened with
soot, iron columns; at the platform heads iron railing barriers with
gates; platform four in the middle; vehicle ramps at the outer ends of
the platforms beyond the shed; the station office, a brick building with
a bay window; a side gate onto the street; a buffet with large windows
and a newspaper kiosk on the concourse.

Camera: At street level, from behind a trolley stacked with mailbags on
the platform: its side, out of focus, fills one edge of the frame.

Light: November, about 18:07, night: dark, lit by street lamps, lit
windows and vehicle lamps, wet surfaces reflecting them. Thin fog
hanging in the distance, coal smoke in the air.

Scene: The locomotive of the return service at the platform at night,
the cab lit, steam round the wheels.

In this frame: a stranger climbing up into the cab, the regular driver
standing on the platform between two men in overcoats.

Avoid: colour, grain, borders; legible text, signs or number plates;
flags, insignia or national markings; modern objects; anyone looking at
the camera; a posed or cinematic look.
```

**Street 2 — disputes, edit Street 1** → `driver-disputes-street`

```
Same photograph, same viewpoint, framing, light and weather. Change only
this. Instead of: a stranger climbing up into the cab, the regular
driver standing on the platform between two men in overcoats. Show: the
regular driver, an older man, leaning out of the cab window, nobody
beside the engine. Everything else stays exactly as it is.
```

**Aerial 1 — supports, full prompt** → `driver-supports-aerial`

```
Vertical black-and-white aerial reconnaissance photograph, looking
straight down from about 9,000 ft over a Central European city, November
1951. North is at the top. Flown 10:30–13:30: low winter sun from the
south, every shadow falling north (towards the top of the frame), long
and soft. Irregular historic street plan: streets at odd angles and
curving, blocks of uneven size, not a grid, not aligned with the frame.
Perimeter blocks round courtyards, slate and tile roofs, some bombed
shells, bare trees. Detail softened by altitude and haze: people are
tiny dots, cars small rectangles, no roof tiles or window panes. About
350 m across. Clean neutral greyscale: no grain, vignette, marks,
borders or text. 1:1 square.

Area: South Station platforms: a long arched train-shed roof with the
platforms running out beyond it to the south, ramps at their ends, a
street with a side gate. The platform ramp at the outer end of the
return service platform.

Target: a car at the foot of the platform ramp with three dots beside
it.

Keep the target clearly readable and inside the central 70% of the
frame, wherever it naturally falls.

Avoid: oblique view, grid streets, colour, text or markings, modern
roads or cars, cloud over the target.
```

**Aerial 2 — disputes, edit Aerial 1** → `driver-disputes-aerial`

```
Same aerial photograph: same area, scale, orientation (north up), sun
and shadows. Change only the target. Instead of: a car at the foot of
the platform ramp with three dots beside it. Show: the ramp clear, the
train drawing out. Everything else stays exactly as it is.
```

### ★ Beds in the rear coach · `coach`

**Claim:** The eastern service will return a group of hospital internees by the south line.
**Place:** TER-SOUTH (street) · TER-SOUTH (aerial)
**Vantage:** Upper window, of the station office
**Light:** 15:12, failing afternoon light.

**Street 1 — supports, full prompt** → `coach-supports-street`

```
Black-and-white surveillance photograph, taken covertly in an occupied
Central European city, November 1951. Clean, sharp, neutral greyscale
with a full range of tones: no grain, no vintage effects, no vignette,
no blown highlights, no border or text. Hurried and handheld: horizon
slightly tilted, framing a little off, something out of focus blocking
one edge. The subject may be small in a wide frame but must be sharp
enough to read full screen. Nobody looks at the camera; faces turned
away, small or under hat brims. 1940s vehicles, period clothes (long
overcoats, felt hats, caps, headscarves), plain uniforms of an
unspecified occupying army. 3:2 landscape.

Place: South line platform. An outer platform for the south line beside
the train shed, with a low canopy, a vehicle ramp and an ambulance bay
at its end.

Camera: From an upper-floor window of the station office, looking down
at an angle: the window frame and a fold of net curtain, out of focus,
cut one edge.

Light: November, about 15:12, failing afternoon light: dim, grey and low
in contrast, the first windows lit. Just after rain: puddles, dripping
eaves, every surface wet.

Scene: The south line platform in the failing afternoon light, a train
in, the ambulance bay at the ramp.

In this frame: a rear coach with drawn blinds marked with a medical
cross, a stretcher coming out of its door, two ambulances backed to the
ramp.

Avoid: colour, grain, borders; legible text, signs or number plates;
flags, insignia or national markings; modern objects; anyone looking at
the camera; a posed or cinematic look.
```

**Street 2 — disputes, edit Street 1** → `coach-disputes-street`

```
Same photograph, same viewpoint, framing, light and weather. Change only
this. Instead of: a rear coach with drawn blinds marked with a medical
cross, a stretcher coming out of its door, two ambulances backed to the
ramp. Show: an ordinary stopping train, passengers with bags stepping
down from the rear coach, the ambulance bay empty. Everything else stays
exactly as it is.
```

**Aerial 1 — supports, full prompt** → `coach-supports-aerial`

```
Vertical black-and-white aerial reconnaissance photograph, looking
straight down from about 9,000 ft over a Central European city, November
1951. North is at the top. Flown 10:30–13:30: low winter sun from the
south, every shadow falling north (towards the top of the frame), long
and soft. Irregular historic street plan: streets at odd angles and
curving, blocks of uneven size, not a grid, not aligned with the frame.
Perimeter blocks round courtyards, slate and tile roofs, some bombed
shells, bare trees. Detail softened by altitude and haze: people are
tiny dots, cars small rectangles, no roof tiles or window panes. About
350 m across. Clean neutral greyscale: no grain, vignette, marks,
borders or text. 1:1 square.

Area: South line platform: a single long platform beside the main shed
with a ramp at one end. The south platform and its ramp.

Target: a cross on the roof of the rear coach, two ambulances at the
ramp.

Keep the target clearly readable and inside the central 70% of the
frame, wherever it naturally falls.

Avoid: oblique view, grid streets, colour, text or markings, modern
roads or cars, cloud over the target.
```

**Aerial 2 — disputes, edit Aerial 1** → `coach-disputes-aerial`

```
Same aerial photograph: same area, scale, orientation (north up), sun
and shadows. Change only the target. Instead of: a cross on the roof of
the rear coach, two ambulances at the ramp. Show: an ordinary train at
the platform, the ambulance bay empty. Everything else stays exactly as
it is.
```

### ★ The western fitters · `fitters`

**Claim:** The eastern rail command will admit western fitters to the joint inspection.
**Place:** TER-SHEDS (street) · TER-SHEDS (aerial)
**Vantage:** Long lens from a distance, across the tracks
**Light:** 08:02, grey early morning. Captions: supports 08:02, disputes 08:05.

**Street 1 — supports, full prompt** → `fitters-supports-street`

```
Black-and-white surveillance photograph, taken covertly in an occupied
Central European city, November 1951. Clean, sharp, neutral greyscale
with a full range of tones: no grain, no vintage effects, no vignette,
no blown highlights, no border or text. Hurried and handheld: horizon
slightly tilted, framing a little off, something out of focus blocking
one edge. The subject may be small in a wide frame but must be sharp
enough to read full screen. Nobody looks at the camera; faces turned
away, small or under hat brims. 1940s vehicles, period clothes (long
overcoats, felt hats, caps, headscarves), plain uniforms of an
unspecified occupying army. 3:2 landscape.

Place: Carriage sheds. Long brick carriage sheds with tall arched doors;
an open-air inspection pit with a gate at its head beside them; the
stores cage of wire mesh; the cleaning road with the cleaners’ van; the
eastern shop road; the scrap road with old wooden coaches; the officers’
club siding behind a wall with a gate.

Camera: From a long way off, across the tracks, with a long lens:
flattened perspective, the subject small in the frame but sharp, a soft
foreground.

Light: November, about 08:02, grey early morning just after first light:
dim, cold and flat, some lamps and windows still lit. Damp and overcast,
wet cobbles and puddles, coal smoke drifting from chimneys.

Scene: The open-air inspection pit beside the carriage sheds, a gate at
its head, a coach over it; the stores cage and the boundary fence
nearby.

In this frame: an eastern foreman unlocking the pit gate for two fitters
in overalls with tool bags.

Avoid: colour, grain, borders; legible text, signs or number plates;
flags, insignia or national markings; modern objects; anyone looking at
the camera; a posed or cinematic look.
```

**Street 2 — disputes, edit Street 1** → `fitters-disputes-street`

```
Same photograph, same viewpoint, framing, light and weather. Change only
this. Instead of: an eastern foreman unlocking the pit gate for two
fitters in overalls with tool bags. Show: a gang going down into the
pit, two fitters in overalls with tool bags standing apart by the stores
cage. Everything else stays exactly as it is.
```

**Aerial 1 — supports, full prompt** → `fitters-supports-aerial`

```
Vertical black-and-white aerial reconnaissance photograph, looking
straight down from about 9,000 ft over a Central European city, November
1951. North is at the top. Flown 10:30–13:30: low winter sun from the
south, every shadow falling north (towards the top of the frame), long
and soft. Irregular historic street plan: streets at odd angles and
curving, blocks of uneven size, not a grid, not aligned with the frame.
Perimeter blocks round courtyards, slate and tile roofs, some bombed
shells, bare trees. Detail softened by altitude and haze: people are
tiny dots, cars small rectangles, no roof tiles or window panes. About
350 m across. Clean neutral greyscale: no grain, vignette, marks,
borders or text. 1:1 square.

Area: Carriage sheds: long shed roofs with tracks running in, a pit as a
dark slot, sidings of coaches beside them. The inspection pit and the
boundary fence.

Target: six dots round the pit.

Keep the target clearly readable and inside the central 70% of the
frame, wherever it naturally falls.

Avoid: oblique view, grid streets, colour, text or markings, modern
roads or cars, cloud over the target.
```

**Aerial 2 — disputes, edit Aerial 1** → `fitters-disputes-aerial`

```
Same aerial photograph: same area, scale, orientation (north up), sun
and shadows. Change only the target. Instead of: six dots round the pit.
Show: four dots at the pit, two more standing off by the boundary fence.
Everything else stays exactly as it is.
```

### ★ Van seventeen · `prisonvan`

**Claim:** The east command will return the detention van to the shared carriage pool.
**Place:** TER-YARD (street) · TER-YARD (aerial)
**Vantage:** Tram or bus window, a tram crossing the road bridge over the yard
**Light:** 13:35, flat overcast midday.

**Street 1 — supports, full prompt** → `prisonvan-supports-street`

```
Black-and-white surveillance photograph, taken covertly in an occupied
Central European city, November 1951. Clean, sharp, neutral greyscale
with a full range of tones: no grain, no vintage effects, no vignette,
no blown highlights, no border or text. Hurried and handheld: horizon
slightly tilted, framing a little off, something out of focus blocking
one edge. The subject may be small in a wide frame but must be sharp
enough to read full screen. Nobody looks at the camera; faces turned
away, small or under hat brims. 1940s vehicles, period clothes (long
overcoats, felt hats, caps, headscarves), plain uniforms of an
unspecified occupying army. 3:2 landscape.

Place: Goods yard and boundary road. A wide fan of sidings south of the
station, cut across by the boundary road: a cobbled road over the tracks
with a striped barrier pole, a sentry hut on each side and a high wire
fence along the boundary. The eastern yard lies behind the wire with an
inner gate; the shared pool road; the western long bay; the yard
master’s cabin, a small timber hut with a stovepipe; the goods dock, a
raised brick platform with a canopy.

Camera: Through the window of a tram crossing the road bridge over the
yard: the window frame and a passenger’s blurred shoulder or hat at one
edge.

Light: November, about 13:35, flat overcast daylight, soft and even, no
hard shadows. Fine drizzle, wet stone and pavements glistening.

Scene: The wire fence of the eastern yard and its inner gate, a long van
on the rails.

In this frame: the gate open and a long dark van with boarded windows
(pale squares) being pushed through onto the pool road.

Avoid: colour, grain, borders; legible text, signs or number plates;
flags, insignia or national markings; modern objects; anyone looking at
the camera; a posed or cinematic look.
```

**Street 2 — disputes, edit Street 1** → `prisonvan-disputes-street`

```
Same photograph, same viewpoint, framing, light and weather. Change only
this. Instead of: the gate open and a long dark van with boarded windows
(pale squares) being pushed through onto the pool road. Show: the inner
gate shut, the van standing behind the wire. Everything else stays
exactly as it is.
```

**Aerial 1 — supports, full prompt** → `prisonvan-supports-aerial`

```
Vertical black-and-white aerial reconnaissance photograph, looking
straight down from about 9,000 ft over a Central European city, November
1951. North is at the top. Flown 10:30–13:30: low winter sun from the
south, every shadow falling north (towards the top of the frame), long
and soft. Irregular historic street plan: streets at odd angles and
curving, blocks of uneven size, not a grid, not aligned with the frame.
Perimeter blocks round courtyards, slate and tile roofs, some bombed
shells, bare trees. Detail softened by altitude and haze: people are
tiny dots, cars small rectangles, no roof tiles or window panes. About
350 m across. Clean neutral greyscale: no grain, vignette, marks,
borders or text. 1:1 square.

Area: Goods yard and boundary road: a broad fan of parallel tracks with
rows of wagons, a road crossing it with a fence line, small huts among
the sidings. The eastern yard behind the wire and the shared pool road.

Target: a long van on the pool road, its place behind the wire empty.

Keep the target clearly readable and inside the central 70% of the
frame, wherever it naturally falls.

Avoid: oblique view, grid streets, colour, text or markings, modern
roads or cars, cloud over the target.
```

**Aerial 2 — disputes, edit Aerial 1** → `prisonvan-disputes-aerial`

```
Same aerial photograph: same area, scale, orientation (north up), sun
and shadows. Change only the target. Instead of: a long van on the pool
road, its place behind the wire empty. Show: the van behind the wire.
Everything else stays exactly as it is.
```

### ★ The guard’s last run · `carriage-guard`

**Claim:** The eastern security service will detain the guard whose son has asked for asylum.
**Place:** TER-PLATF (street) · TER-PLATF (aerial)
**Vantage:** Behind street furniture, the newspaper kiosk on the concourse
**Light:** 10:14, flat overcast midday. Captions: supports 10:14, disputes 10:20.

**Street 1 — supports, full prompt** → `carriage-guard-supports-street`

```
Black-and-white surveillance photograph, taken covertly in an occupied
Central European city, November 1951. Clean, sharp, neutral greyscale
with a full range of tones: no grain, no vintage effects, no vignette,
no blown highlights, no border or text. Hurried and handheld: horizon
slightly tilted, framing a little off, something out of focus blocking
one edge. The subject may be small in a wide frame but must be sharp
enough to read full screen. Nobody looks at the camera; faces turned
away, small or under hat brims. 1940s vehicles, period clothes (long
overcoats, felt hats, caps, headscarves), plain uniforms of an
unspecified occupying army. 3:2 landscape.

Place: South Station platforms. A large 1870s station: an arched
iron-and-glass train shed over six platforms, the glass blackened with
soot, iron columns; at the platform heads iron railing barriers with
gates; platform four in the middle; vehicle ramps at the outer ends of
the platforms beyond the shed; the station office, a brick building with
a bay window; a side gate onto the street; a buffet with large windows
and a newspaper kiosk on the concourse.

Camera: At street level, from behind the newspaper kiosk on the
concourse: its side, out of focus, fills one edge of the frame.

Light: November, about 10:14, flat overcast daylight, soft and even, no
hard shadows. Thin fog hanging in the distance, coal smoke in the air.

Scene: The platform barrier and the side gate beside it, a Sunday train
in.

In this frame: a guard in railway uniform with a carriage key in his
hand being walked between two men in plain coats towards the side gate.

Avoid: colour, grain, borders; legible text, signs or number plates;
flags, insignia or national markings; modern objects; anyone looking at
the camera; a posed or cinematic look.
```

**Street 2 — disputes, edit Street 1** → `carriage-guard-disputes-street`

```
Same photograph, same viewpoint, framing, light and weather. Change only
this. Instead of: a guard in railway uniform with a carriage key in his
hand being walked between two men in plain coats towards the side gate.
Show: the guard at the station office window signing a book, a dinner
tin under his arm. Everything else stays exactly as it is.
```

**Aerial 1 — supports, full prompt** → `carriage-guard-supports-aerial`

```
Vertical black-and-white aerial reconnaissance photograph, looking
straight down from about 9,000 ft over a Central European city, November
1951. North is at the top. Flown 10:30–13:30: low winter sun from the
south, every shadow falling north (towards the top of the frame), long
and soft. Irregular historic street plan: streets at odd angles and
curving, blocks of uneven size, not a grid, not aligned with the frame.
Perimeter blocks round courtyards, slate and tile roofs, some bombed
shells, bare trees. Detail softened by altitude and haze: people are
tiny dots, cars small rectangles, no roof tiles or window panes. About
350 m across. Clean neutral greyscale: no grain, vignette, marks,
borders or text. 1:1 square.

Area: South Station platforms: a long arched train-shed roof with the
platforms running out beyond it to the south, ramps at their ends, a
street with a side gate. The station side gate on the street.

Target: a car waiting at the side gate.

Keep the target clearly readable and inside the central 70% of the
frame, wherever it naturally falls.

Avoid: oblique view, grid streets, colour, text or markings, modern
roads or cars, cloud over the target.
```

**Aerial 2 — disputes, edit Aerial 1** → `carriage-guard-disputes-aerial`

```
Same aerial photograph: same area, scale, orientation (north up), sun
and shadows. Change only the target. Instead of: a car waiting at the
side gate. Show: the side gate clear. Everything else stays exactly as
it is.
```

### ★ The surgeon on the return train · `surgeon`

**Claim:** The eastern service will permit a western surgeon to accompany the repatriation train.
**Place:** TER-PLATF (street) · TER-PLATF (aerial)
**Vantage:** Upper window, of the platform offices
**Light:** 09:31, flat overcast midday. Captions: supports 09:31, disputes 09:35.

**Street 1 — supports, full prompt** → `surgeon-supports-street`

```
Black-and-white surveillance photograph, taken covertly in an occupied
Central European city, November 1951. Clean, sharp, neutral greyscale
with a full range of tones: no grain, no vintage effects, no vignette,
no blown highlights, no border or text. Hurried and handheld: horizon
slightly tilted, framing a little off, something out of focus blocking
one edge. The subject may be small in a wide frame but must be sharp
enough to read full screen. Nobody looks at the camera; faces turned
away, small or under hat brims. 1940s vehicles, period clothes (long
overcoats, felt hats, caps, headscarves), plain uniforms of an
unspecified occupying army. 3:2 landscape.

Place: South Station platforms. A large 1870s station: an arched
iron-and-glass train shed over six platforms, the glass blackened with
soot, iron columns; at the platform heads iron railing barriers with
gates; platform four in the middle; vehicle ramps at the outer ends of
the platforms beyond the shed; the station office, a brick building with
a bay window; a side gate onto the street; a buffet with large windows
and a newspaper kiosk on the concourse.

Camera: From an upper-floor window of the platform offices, looking down
at an angle: the window frame and a fold of net curtain, out of focus,
cut one edge.

Light: November, about 09:31, flat overcast daylight, soft and even, no
hard shadows. Just after rain: puddles, dripping eaves, every surface
wet.

Scene: The step of a repatriation coach at the platform.

In this frame: a man in a homburg with a doctor’s bag climbing in, a
folding table carried in after him, a car at the platform head.

Avoid: colour, grain, borders; legible text, signs or number plates;
flags, insignia or national markings; modern objects; anyone looking at
the camera; a posed or cinematic look.
```

**Street 2 — disputes, edit Street 1** → `surgeon-disputes-street`

```
Same photograph, same viewpoint, framing, light and weather. Change only
this. Instead of: a man in a homburg with a doctor’s bag climbing in, a
folding table carried in after him, a car at the platform head. Show:
orderlies climbing in, two men carrying a folding table away from the
coach. Everything else stays exactly as it is.
```

**Aerial 1 — supports, full prompt** → `surgeon-supports-aerial`

```
Vertical black-and-white aerial reconnaissance photograph, looking
straight down from about 9,000 ft over a Central European city, November
1951. North is at the top. Flown 10:30–13:30: low winter sun from the
south, every shadow falling north (towards the top of the frame), long
and soft. Irregular historic street plan: streets at odd angles and
curving, blocks of uneven size, not a grid, not aligned with the frame.
Perimeter blocks round courtyards, slate and tile roofs, some bombed
shells, bare trees. Detail softened by altitude and haze: people are
tiny dots, cars small rectangles, no roof tiles or window panes. About
350 m across. Clean neutral greyscale: no grain, vignette, marks,
borders or text. 1:1 square.

Area: South Station platforms: a long arched train-shed roof with the
platforms running out beyond it to the south, ramps at their ends, a
street with a side gate. The repatriation train at its platform.

Target: a car at the platform head beside the train.

Keep the target clearly readable and inside the central 70% of the
frame, wherever it naturally falls.

Avoid: oblique view, grid streets, colour, text or markings, modern
roads or cars, cloud over the target.
```

**Aerial 2 — disputes, edit Aerial 1** → `surgeon-disputes-aerial`

```
Same aerial photograph: same area, scale, orientation (north up), sun
and shadows. Change only the target. Instead of: a car at the platform
head beside the train. Show: no car, two dots carrying a long object
away. Everything else stays exactly as it is.
```

### ★ Letters at South Station · `mailbags`

**Claim:** The eastern postal censor will take the internees’ outgoing letters to the capital for review.
**Place:** TER-PLATF (street) · TER-PLATF (aerial)
**Vantage:** Doorway or arch, the parcels office doorway
**Light:** 20:04, night under lamps.

**Street 1 — supports, full prompt** → `mailbags-supports-street`

```
Black-and-white surveillance photograph, taken covertly in an occupied
Central European city, November 1951. Clean, sharp, neutral greyscale
with a full range of tones: no grain, no vintage effects, no vignette,
no blown highlights, no border or text. Hurried and handheld: horizon
slightly tilted, framing a little off, something out of focus blocking
one edge. The subject may be small in a wide frame but must be sharp
enough to read full screen. Nobody looks at the camera; faces turned
away, small or under hat brims. 1940s vehicles, period clothes (long
overcoats, felt hats, caps, headscarves), plain uniforms of an
unspecified occupying army. 3:2 landscape.

Place: South Station platforms. A large 1870s station: an arched
iron-and-glass train shed over six platforms, the glass blackened with
soot, iron columns; at the platform heads iron railing barriers with
gates; platform four in the middle; vehicle ramps at the outer ends of
the platforms beyond the shed; the station office, a brick building with
a bay window; a side gate onto the street; a buffet with large windows
and a newspaper kiosk on the concourse.

Camera: From the shadow of the parcels office doorway: the dark stone or
timber jamb fills one edge, out of focus.

Light: November, about 20:04, night: dark, lit by street lamps, lit
windows and vehicle lamps, wet surfaces reflecting them. Damp and
overcast, wet cobbles and puddles, coal smoke drifting from chimneys.

Scene: The end of a platform at night under lamps, a mail van coupled to
a train.

In this frame: a long mail van with men lifting willow baskets onto
shelves inside.

Avoid: colour, grain, borders; legible text, signs or number plates;
flags, insignia or national markings; modern objects; anyone looking at
the camera; a posed or cinematic look.
```

**Street 2 — disputes, edit Street 1** → `mailbags-disputes-street`

```
Same photograph, same viewpoint, framing, light and weather. Change only
this. Instead of: a long mail van with men lifting willow baskets onto
shelves inside. Show: a short mail car, willow baskets loaded onto a
handcart heading for the sorting office. Everything else stays exactly
as it is.
```

**Aerial 1 — supports, full prompt** → `mailbags-supports-aerial`

```
Vertical black-and-white aerial reconnaissance photograph, looking
straight down from about 9,000 ft over a Central European city, November
1951. North is at the top. Flown 10:30–13:30: low winter sun from the
south, every shadow falling north (towards the top of the frame), long
and soft. Irregular historic street plan: streets at odd angles and
curving, blocks of uneven size, not a grid, not aligned with the frame.
Perimeter blocks round courtyards, slate and tile roofs, some bombed
shells, bare trees. Detail softened by altitude and haze: people are
tiny dots, cars small rectangles, no roof tiles or window panes. About
350 m across. Clean neutral greyscale: no grain, vignette, marks,
borders or text. 1:1 square.

Area: South Station platforms: a long arched train-shed roof with the
platforms running out beyond it to the south, ramps at their ends, a
street with a side gate. The platform end and the yard to the sorting
office.

Target: mail trolleys at the long train’s van.

Keep the target clearly readable and inside the central 70% of the
frame, wherever it naturally falls.

Avoid: oblique view, grid streets, colour, text or markings, modern
roads or cars, cloud over the target.
```

**Aerial 2 — disputes, edit Aerial 1** → `mailbags-disputes-aerial`

```
Same aerial photograph: same area, scale, orientation (north up), sun
and shadows. Change only the target. Instead of: mail trolleys at the
long train’s van. Show: a cart crossing from the station towards the
sorting office. Everything else stays exactly as it is.
```

### ★ One compartment reserved · `witness-coach`

**Claim:** The eastern service will return the surviving witness in the rail inquiry to the capital.
**Place:** TER-PLATF (street) · TER-PLATF (aerial)
**Vantage:** Café or bar table, in the station buffet
**Light:** 07:02, before dawn. Captions: supports 07:02, disputes 10:00; both images use 07:02 so the pair matches.
**Note:** The disputes captions are at the inquiry lodging; the pair stays at the coach and shows nobody boarding.

**Street 1 — supports, full prompt** → `witness-coach-supports-street`

```
Black-and-white surveillance photograph, taken covertly in an occupied
Central European city, November 1951. Clean, sharp, neutral greyscale
with a full range of tones: no grain, no vintage effects, no vignette,
no blown highlights, no border or text. Hurried and handheld: horizon
slightly tilted, framing a little off, something out of focus blocking
one edge. The subject may be small in a wide frame but must be sharp
enough to read full screen. Nobody looks at the camera; faces turned
away, small or under hat brims. 1940s vehicles, period clothes (long
overcoats, felt hats, caps, headscarves), plain uniforms of an
unspecified occupying army. 3:2 landscape.

Place: South Station platforms. A large 1870s station: an arched
iron-and-glass train shed over six platforms, the glass blackened with
soot, iron columns; at the platform heads iron railing barriers with
gates; platform four in the middle; vehicle ramps at the outer ends of
the platforms beyond the shed; the station office, a brick building with
a bay window; a side gate onto the street; a buffet with large windows
and a newspaper kiosk on the concourse.

Camera: From a table in the station buffet, through the window glass:
faint reflections on the pane, the window frame and the blurred rim of a
cup or a chair back in the near foreground.

Light: November, about 07:02, still dark before dawn: wet streets lit by
sparse street lamps and a few lit windows, deep shadows. Fine drizzle,
wet stone and pavements glistening.

Scene: A first-class coach at the platform before dawn, a new handrail
by its step.

In this frame: an old man with two sticks being helped up the step by
two escorts.

Avoid: colour, grain, borders; legible text, signs or number plates;
flags, insignia or national markings; modern objects; anyone looking at
the camera; a posed or cinematic look.
```

**Street 2 — disputes, edit Street 1** → `witness-coach-disputes-street`

```
Same photograph, same viewpoint, framing, light and weather. Change only
this. Instead of: an old man with two sticks being helped up the step by
two escorts. Show: the coach door shut, nobody at the step. Everything
else stays exactly as it is.
```

**Aerial 1 — supports, full prompt** → `witness-coach-supports-aerial`

```
Vertical black-and-white aerial reconnaissance photograph, looking
straight down from about 9,000 ft over a Central European city, November
1951. North is at the top. Flown 10:30–13:30: low winter sun from the
south, every shadow falling north (towards the top of the frame), long
and soft. Irregular historic street plan: streets at odd angles and
curving, blocks of uneven size, not a grid, not aligned with the frame.
Perimeter blocks round courtyards, slate and tile roofs, some bombed
shells, bare trees. Detail softened by altitude and haze: people are
tiny dots, cars small rectangles, no roof tiles or window panes. About
350 m across. Clean neutral greyscale: no grain, vignette, marks,
borders or text. 1:1 square.

Area: South Station platforms: a long arched train-shed roof with the
platforms running out beyond it to the south, ramps at their ends, a
street with a side gate. The capital train at its platform.

Target: a car driven onto the platform beside the first-class coach.

Keep the target clearly readable and inside the central 70% of the
frame, wherever it naturally falls.

Avoid: oblique view, grid streets, colour, text or markings, modern
roads or cars, cloud over the target.
```

**Aerial 2 — disputes, edit Aerial 1** → `witness-coach-disputes-aerial`

```
Same aerial photograph: same area, scale, orientation (north up), sun
and shadows. Change only the target. Instead of: a car driven onto the
platform beside the first-class coach. Show: no car on the platform.
Everything else stays exactly as it is.
```

### The yard master · `yard-master`

**Claim:** The east command will appoint a party official as yard master at South Station.
**Place:** TER-YARD (street) · TER-YARD (aerial)
**Vantage:** Long lens from a distance, across the sidings
**Light:** 08:05, grey early morning. Captions: supports 08:05, disputes 07:30.

**Street 1 — supports, full prompt** → `yard-master-supports-street`

```
Black-and-white surveillance photograph, taken covertly in an occupied
Central European city, November 1951. Clean, sharp, neutral greyscale
with a full range of tones: no grain, no vintage effects, no vignette,
no blown highlights, no border or text. Hurried and handheld: horizon
slightly tilted, framing a little off, something out of focus blocking
one edge. The subject may be small in a wide frame but must be sharp
enough to read full screen. Nobody looks at the camera; faces turned
away, small or under hat brims. 1940s vehicles, period clothes (long
overcoats, felt hats, caps, headscarves), plain uniforms of an
unspecified occupying army. 3:2 landscape.

Place: Goods yard and boundary road. A wide fan of sidings south of the
station, cut across by the boundary road: a cobbled road over the tracks
with a striped barrier pole, a sentry hut on each side and a high wire
fence along the boundary. The eastern yard lies behind the wire with an
inner gate; the shared pool road; the western long bay; the yard
master’s cabin, a small timber hut with a stovepipe; the goods dock, a
raised brick platform with a canopy.

Camera: From a long way off, across the sidings, with a long lens:
flattened perspective, the subject small in the frame but sharp, a soft
foreground.

Light: November, about 08:05, grey early morning just after first light:
dim, cold and flat, some lamps and windows still lit. Thin fog hanging
in the distance, coal smoke in the air.

Scene: The yard master’s timber cabin among the sidings.

In this frame: a man in a cap with a lapel badge at the door, a staff
car beside the cabin, an older man carrying out a kettle.

Avoid: colour, grain, borders; legible text, signs or number plates;
flags, insignia or national markings; modern objects; anyone looking at
the camera; a posed or cinematic look.
```

**Street 2 — disputes, edit Street 1** → `yard-master-disputes-street`

```
Same photograph, same viewpoint, framing, light and weather. Change only
this. Instead of: a man in a cap with a lapel badge at the door, a staff
car beside the cabin, an older man carrying out a kettle. Show: an older
man with a lamp walking away along the sidings, the cabin door open.
Everything else stays exactly as it is.
```

**Aerial 1 — supports, full prompt** → `yard-master-supports-aerial`

```
Vertical black-and-white aerial reconnaissance photograph, looking
straight down from about 9,000 ft over a Central European city, November
1951. North is at the top. Flown 10:30–13:30: low winter sun from the
south, every shadow falling north (towards the top of the frame), long
and soft. Irregular historic street plan: streets at odd angles and
curving, blocks of uneven size, not a grid, not aligned with the frame.
Perimeter blocks round courtyards, slate and tile roofs, some bombed
shells, bare trees. Detail softened by altitude and haze: people are
tiny dots, cars small rectangles, no roof tiles or window panes. About
350 m across. Clean neutral greyscale: no grain, vignette, marks,
borders or text. 1:1 square.

Area: Goods yard and boundary road: a broad fan of parallel tracks with
rows of wagons, a road crossing it with a fence line, small huts among
the sidings. The yard master’s cabin among the sidings.

Target: a staff car beside the cabin.

Keep the target clearly readable and inside the central 70% of the
frame, wherever it naturally falls.

Avoid: oblique view, grid streets, colour, text or markings, modern
roads or cars, cloud over the target.
```

**Aerial 2 — disputes, edit Aerial 1** → `yard-master-disputes-aerial`

```
Same aerial photograph: same area, scale, orientation (north up), sun
and shadows. Change only the target. Instead of: a staff car beside the
cabin. Show: one dot walking the sidings from the cabin, no vehicle.
Everything else stays exactly as it is.
```

### My apprentice · `lamp-boy`

**Claim:** The east command will transfer the carriage shop apprentice to the eastern locomotive works.
**Place:** TER-PLATF (street) · TER-PLATF (aerial)
**Vantage:** Rooftop or high landing, a high footbridge over the eastern platform
**Light:** 06:05, before dawn. Captions: supports 06:05, disputes 07:30; both images use 06:05 so the pair matches.

**Street 1 — supports, full prompt** → `lamp-boy-supports-street`

```
Black-and-white surveillance photograph, taken covertly in an occupied
Central European city, November 1951. Clean, sharp, neutral greyscale
with a full range of tones: no grain, no vintage effects, no vignette,
no blown highlights, no border or text. Hurried and handheld: horizon
slightly tilted, framing a little off, something out of focus blocking
one edge. The subject may be small in a wide frame but must be sharp
enough to read full screen. Nobody looks at the camera; faces turned
away, small or under hat brims. 1940s vehicles, period clothes (long
overcoats, felt hats, caps, headscarves), plain uniforms of an
unspecified occupying army. 3:2 landscape.

Place: South Station platforms. A large 1870s station: an arched
iron-and-glass train shed over six platforms, the glass blackened with
soot, iron columns; at the platform heads iron railing barriers with
gates; platform four in the middle; vehicle ramps at the outer ends of
the platforms beyond the shed; the station office, a brick building with
a bay window; a side gate onto the street; a buffet with large windows
and a newspaper kiosk on the concourse.

Camera: From a high footbridge over the eastern platform, looking
steeply down: a parapet, chimney or railing out of focus across one edge
or corner.

Light: November, about 06:05, still dark before dawn: wet streets lit by
sparse street lamps and a few lit windows, deep shadows. Just after
rain: puddles, dripping eaves, every surface wet.

Scene: A works train at the eastern platform before dawn, lamps lit.

In this frame: a youth with a kit bag boarding while a woman in a
headscarf watches from the platform.

Avoid: colour, grain, borders; legible text, signs or number plates;
flags, insignia or national markings; modern objects; anyone looking at
the camera; a posed or cinematic look.
```

**Street 2 — disputes, edit Street 1** → `lamp-boy-disputes-street`

```
Same photograph, same viewpoint, framing, light and weather. Change only
this. Instead of: a youth with a kit bag boarding while a woman in a
headscarf watches from the platform. Show: only grown workmen boarding,
nobody seeing the train off. Everything else stays exactly as it is.
```

**Aerial 1 — supports, full prompt** → `lamp-boy-supports-aerial`

```
Vertical black-and-white aerial reconnaissance photograph, looking
straight down from about 9,000 ft over a Central European city, November
1951. North is at the top. Flown 10:30–13:30: low winter sun from the
south, every shadow falling north (towards the top of the frame), long
and soft. Irregular historic street plan: streets at odd angles and
curving, blocks of uneven size, not a grid, not aligned with the frame.
Perimeter blocks round courtyards, slate and tile roofs, some bombed
shells, bare trees. Detail softened by altitude and haze: people are
tiny dots, cars small rectangles, no roof tiles or window panes. About
350 m across. Clean neutral greyscale: no grain, vignette, marks,
borders or text. 1:1 square.

Area: South Station platforms: a long arched train-shed roof with the
platforms running out beyond it to the south, ramps at their ends, a
street with a side gate. The eastern platform.

Target: a works train at the eastern platform with a small group seeing
it off.

Keep the target clearly readable and inside the central 70% of the
frame, wherever it naturally falls.

Avoid: oblique view, grid streets, colour, text or markings, modern
roads or cars, cloud over the target.
```

**Aerial 2 — disputes, edit Aerial 1** → `lamp-boy-disputes-aerial`

```
Same aerial photograph: same area, scale, orientation (north up), sun
and shadows. Change only the target. Instead of: a works train at the
eastern platform with a small group seeing it off. Show: a works train
at the eastern platform, the platform empty. Everything else stays
exactly as it is.
```

### The western examiner’s pass · `western-examiner`

**Claim:** The east command will refuse the western carriage examiner his pass across the goods yard.
**Place:** TER-YARD (street) · TER-YARD (aerial)
**Vantage:** Parked car, on the western side of the boundary road, through the windscreen
**Light:** 08:02, grey early morning.

**Street 1 — supports, full prompt** → `western-examiner-supports-street`

```
Black-and-white surveillance photograph, taken covertly in an occupied
Central European city, November 1951. Clean, sharp, neutral greyscale
with a full range of tones: no grain, no vintage effects, no vignette,
no blown highlights, no border or text. Hurried and handheld: horizon
slightly tilted, framing a little off, something out of focus blocking
one edge. The subject may be small in a wide frame but must be sharp
enough to read full screen. Nobody looks at the camera; faces turned
away, small or under hat brims. 1940s vehicles, period clothes (long
overcoats, felt hats, caps, headscarves), plain uniforms of an
unspecified occupying army. 3:2 landscape.

Place: Goods yard and boundary road. A wide fan of sidings south of the
station, cut across by the boundary road: a cobbled road over the tracks
with a striped barrier pole, a sentry hut on each side and a high wire
fence along the boundary. The eastern yard lies behind the wire with an
inner gate; the shared pool road; the western long bay; the yard
master’s cabin, a small timber hut with a stovepipe; the goods dock, a
raised brick platform with a canopy.

Camera: From inside a parked car on the western side of the boundary
road, through the windscreen: the car’s dark door pillar or windscreen
frame cuts across one edge, out of focus, a few raindrops on the glass.

Light: November, about 08:02, grey early morning just after first light:
dim, cold and flat, some lamps and windows still lit. Damp and overcast,
wet cobbles and puddles, coal smoke drifting from chimneys.

Scene: The boundary road across the goods yard: the barrier pole, the
sentry huts, the wire fence.

In this frame: a guard holding up his hand to a man in overalls who
holds out a pass, the barrier down.

Avoid: colour, grain, borders; legible text, signs or number plates;
flags, insignia or national markings; modern objects; anyone looking at
the camera; a posed or cinematic look.
```

**Street 2 — disputes, edit Street 1** → `western-examiner-disputes-street`

```
Same photograph, same viewpoint, framing, light and weather. Change only
this. Instead of: a guard holding up his hand to a man in overalls who
holds out a pass, the barrier down. Show: the barrier up and the man in
overalls walking through, his pass in his hand. Everything else stays
exactly as it is.
```

**Aerial 1 — supports, full prompt** → `western-examiner-supports-aerial`

```
Vertical black-and-white aerial reconnaissance photograph, looking
straight down from about 9,000 ft over a Central European city, November
1951. North is at the top. Flown 10:30–13:30: low winter sun from the
south, every shadow falling north (towards the top of the frame), long
and soft. Irregular historic street plan: streets at odd angles and
curving, blocks of uneven size, not a grid, not aligned with the frame.
Perimeter blocks round courtyards, slate and tile roofs, some bombed
shells, bare trees. Detail softened by altitude and haze: people are
tiny dots, cars small rectangles, no roof tiles or window panes. About
350 m across. Clean neutral greyscale: no grain, vignette, marks,
borders or text. 1:1 square.

Area: Goods yard and boundary road: a broad fan of parallel tracks with
rows of wagons, a road crossing it with a fence line, small huts among
the sidings. The boundary road in the goods yard.

Target: one dot walking back from the boundary road towards the western
side.

Keep the target clearly readable and inside the central 70% of the
frame, wherever it naturally falls.

Avoid: oblique view, grid streets, colour, text or markings, modern
roads or cars, cloud over the target.
```

**Aerial 2 — disputes, edit Aerial 1** → `western-examiner-disputes-aerial`

```
Same aerial photograph: same area, scale, orientation (north up), sun
and shadows. Change only the target. Instead of: one dot walking back
from the boundary road towards the western side. Show: two dots together
at a wagon on the eastern side. Everything else stays exactly as it is.
```

### The stationmaster’s appeal · `stationmaster`

**Claim:** The east command will reinstate the stationmaster dismissed after the derailment.
**Place:** TER-PLATF (street) · TER-PLATF (aerial)
**Vantage:** Upper window, across the platforms from the station office
**Light:** 07:32, grey early morning. Captions: supports 07:32, disputes 08:05.

**Street 1 — supports, full prompt** → `stationmaster-supports-street`

```
Black-and-white surveillance photograph, taken covertly in an occupied
Central European city, November 1951. Clean, sharp, neutral greyscale
with a full range of tones: no grain, no vintage effects, no vignette,
no blown highlights, no border or text. Hurried and handheld: horizon
slightly tilted, framing a little off, something out of focus blocking
one edge. The subject may be small in a wide frame but must be sharp
enough to read full screen. Nobody looks at the camera; faces turned
away, small or under hat brims. 1940s vehicles, period clothes (long
overcoats, felt hats, caps, headscarves), plain uniforms of an
unspecified occupying army. 3:2 landscape.

Place: South Station platforms. A large 1870s station: an arched
iron-and-glass train shed over six platforms, the glass blackened with
soot, iron columns; at the platform heads iron railing barriers with
gates; platform four in the middle; vehicle ramps at the outer ends of
the platforms beyond the shed; the station office, a brick building with
a bay window; a side gate onto the street; a buffet with large windows
and a newspaper kiosk on the concourse.

Camera: From an upper-floor window across the platforms from the station
office, looking down at an angle: the window frame and a fold of net
curtain, out of focus, cut one edge.

Light: November, about 07:32, grey early morning just after first light:
dim, cold and flat, some lamps and windows still lit. Fine drizzle, wet
stone and pavements glistening.

Scene: The station office door with the south line running past it, in
the grey first light.

In this frame: an inspection trolley pulled up on the line by the
office, an old man in a bowler hat stepping off it.

Avoid: colour, grain, borders; legible text, signs or number plates;
flags, insignia or national markings; modern objects; anyone looking at
the camera; a posed or cinematic look.
```

**Street 2 — disputes, edit Street 1** → `stationmaster-disputes-street`

```
Same photograph, same viewpoint, framing, light and weather. Change only
this. Instead of: an inspection trolley pulled up on the line by the
office, an old man in a bowler hat stepping off it. Show: a younger
stationmaster in a peaked cap talking to a group of platform staff at
the office door. Everything else stays exactly as it is.
```

**Aerial 1 — supports, full prompt** → `stationmaster-supports-aerial`

```
Vertical black-and-white aerial reconnaissance photograph, looking
straight down from about 9,000 ft over a Central European city, November
1951. North is at the top. Flown 10:30–13:30: low winter sun from the
south, every shadow falling north (towards the top of the frame), long
and soft. Irregular historic street plan: streets at odd angles and
curving, blocks of uneven size, not a grid, not aligned with the frame.
Perimeter blocks round courtyards, slate and tile roofs, some bombed
shells, bare trees. Detail softened by altitude and haze: people are
tiny dots, cars small rectangles, no roof tiles or window panes. About
350 m across. Clean neutral greyscale: no grain, vignette, marks,
borders or text. 1:1 square.

Area: South Station platforms: a long arched train-shed roof with the
platforms running out beyond it to the south, ramps at their ends, a
street with a side gate. The station office and the south line.

Target: a small trolley on the south line with two dots aboard.

Keep the target clearly readable and inside the central 70% of the
frame, wherever it naturally falls.

Avoid: oblique view, grid streets, colour, text or markings, modern
roads or cars, cloud over the target.
```

**Aerial 2 — disputes, edit Aerial 1** → `stationmaster-disputes-aerial`

```
Same aerial photograph: same area, scale, orientation (north up), sun
and shadows. Change only the target. Instead of: a small trolley on the
south line with two dots aboard. Show: a group of dots at the station
office door. Everything else stays exactly as it is.
```

### The carriage cleaners · `cleaners`

**Claim:** The eastern railway will dismiss the women carriage cleaners and put conscript labour in their place.
**Place:** TER-SHEDS (street) · TER-SHEDS (aerial)
**Vantage:** Rooftop or high landing, the roof of the carriage shed
**Light:** 06:05, before dawn. Captions: supports 06:05, disputes 06:10.

**Street 1 — supports, full prompt** → `cleaners-supports-street`

```
Black-and-white surveillance photograph, taken covertly in an occupied
Central European city, November 1951. Clean, sharp, neutral greyscale
with a full range of tones: no grain, no vintage effects, no vignette,
no blown highlights, no border or text. Hurried and handheld: horizon
slightly tilted, framing a little off, something out of focus blocking
one edge. The subject may be small in a wide frame but must be sharp
enough to read full screen. Nobody looks at the camera; faces turned
away, small or under hat brims. 1940s vehicles, period clothes (long
overcoats, felt hats, caps, headscarves), plain uniforms of an
unspecified occupying army. 3:2 landscape.

Place: Carriage sheds. Long brick carriage sheds with tall arched doors;
an open-air inspection pit with a gate at its head beside them; the
stores cage of wire mesh; the cleaning road with the cleaners’ van; the
eastern shop road; the scrap road with old wooden coaches; the officers’
club siding behind a wall with a gate.

Camera: From the roof of the carriage shed, looking steeply down: a
parapet, chimney or railing out of focus across one edge or corner.

Light: November, about 06:05, still dark before dawn: wet streets lit by
sparse street lamps and a few lit windows, deep shadows. Thin fog
hanging in the distance, coal smoke in the air.

Scene: The cleaning road before dawn, a line of coaches under lamps, the
cleaners’ van at the end.

In this frame: a gang of men in drab coats with buckets, a guard with a
rifle watching them.

Avoid: colour, grain, borders; legible text, signs or number plates;
flags, insignia or national markings; modern objects; anyone looking at
the camera; a posed or cinematic look.
```

**Street 2 — disputes, edit Street 1** → `cleaners-disputes-street`

```
Same photograph, same viewpoint, framing, light and weather. Change only
this. Instead of: a gang of men in drab coats with buckets, a guard with
a rifle watching them. Show: women in headscarves with buckets working
down the carriage line. Everything else stays exactly as it is.
```

**Aerial 1 — supports, full prompt** → `cleaners-supports-aerial`

```
Vertical black-and-white aerial reconnaissance photograph, looking
straight down from about 9,000 ft over a Central European city, November
1951. North is at the top. Flown 10:30–13:30: low winter sun from the
south, every shadow falling north (towards the top of the frame), long
and soft. Irregular historic street plan: streets at odd angles and
curving, blocks of uneven size, not a grid, not aligned with the frame.
Perimeter blocks round courtyards, slate and tile roofs, some bombed
shells, bare trees. Detail softened by altitude and haze: people are
tiny dots, cars small rectangles, no roof tiles or window panes. About
350 m across. Clean neutral greyscale: no grain, vignette, marks,
borders or text. 1:1 square.

Area: Carriage sheds: long shed roofs with tracks running in, a pit as a
dark slot, sidings of coaches beside them. The cleaning road.

Target: a lorry at the cleaning road and a column of dots along the
carriages.

Keep the target clearly readable and inside the central 70% of the
frame, wherever it naturally falls.

Avoid: oblique view, grid streets, colour, text or markings, modern
roads or cars, cloud over the target.
```

**Aerial 2 — disputes, edit Aerial 1** → `cleaners-disputes-aerial`

```
Same aerial photograph: same area, scale, orientation (north up), sun
and shadows. Change only the target. Instead of: a lorry at the cleaning
road and a column of dots along the carriages. Show: dots along the
carriages and the cleaners’ van at the end of the road. Everything else
stays exactly as it is.
```

### The sealed wagon · `sealed-wagon`

**Claim:** The eastern service will send a sealed goods wagon west through the yard without examination.
**Place:** TER-YARD (street) · TER-YARD (aerial)
**Vantage:** Long lens from a distance, across the goods yard
**Light:** 22:01, night under lamps. Captions: supports 22:01, disputes 14:05; both images use 22:01 so the pair matches.

**Street 1 — supports, full prompt** → `sealed-wagon-supports-street`

```
Black-and-white surveillance photograph, taken covertly in an occupied
Central European city, November 1951. Clean, sharp, neutral greyscale
with a full range of tones: no grain, no vintage effects, no vignette,
no blown highlights, no border or text. Hurried and handheld: horizon
slightly tilted, framing a little off, something out of focus blocking
one edge. The subject may be small in a wide frame but must be sharp
enough to read full screen. Nobody looks at the camera; faces turned
away, small or under hat brims. 1940s vehicles, period clothes (long
overcoats, felt hats, caps, headscarves), plain uniforms of an
unspecified occupying army. 3:2 landscape.

Place: Goods yard and boundary road. A wide fan of sidings south of the
station, cut across by the boundary road: a cobbled road over the tracks
with a striped barrier pole, a sentry hut on each side and a high wire
fence along the boundary. The eastern yard lies behind the wire with an
inner gate; the shared pool road; the western long bay; the yard
master’s cabin, a small timber hut with a stovepipe; the goods dock, a
raised brick platform with a canopy.

Camera: From a long way off, across the goods yard, with a long lens:
flattened perspective, the subject small in the frame but sharp, a soft
foreground.

Light: November, about 22:01, night: dark, lit by street lamps, lit
windows and vehicle lamps, wet surfaces reflecting them. Just after
rain: puddles, dripping eaves, every surface wet.

Scene: The boundary road at night under a floodlamp, a single goods
wagon on the crossing.

In this frame: the wagon rolling through with the barrier raised, a lead
seal on its door.

Avoid: colour, grain, borders; legible text, signs or number plates;
flags, insignia or national markings; modern objects; anyone looking at
the camera; a posed or cinematic look.
```

**Street 2 — disputes, edit Street 1** → `sealed-wagon-disputes-street`

```
Same photograph, same viewpoint, framing, light and weather. Change only
this. Instead of: the wagon rolling through with the barrier raised, a
lead seal on its door. Show: the wagon stopped, its doors open, a
customs officer with a lamp looking inside. Everything else stays
exactly as it is.
```

**Aerial 1 — supports, full prompt** → `sealed-wagon-supports-aerial`

```
Vertical black-and-white aerial reconnaissance photograph, looking
straight down from about 9,000 ft over a Central European city, November
1951. North is at the top. Flown 10:30–13:30: low winter sun from the
south, every shadow falling north (towards the top of the frame), long
and soft. Irregular historic street plan: streets at odd angles and
curving, blocks of uneven size, not a grid, not aligned with the frame.
Perimeter blocks round courtyards, slate and tile roofs, some bombed
shells, bare trees. Detail softened by altitude and haze: people are
tiny dots, cars small rectangles, no roof tiles or window panes. About
350 m across. Clean neutral greyscale: no grain, vignette, marks,
borders or text. 1:1 square.

Area: Goods yard and boundary road: a broad fan of parallel tracks with
rows of wagons, a road crossing it with a fence line, small huts among
the sidings. The boundary road with wagons on either side.

Target: a single wagon on the western side of the boundary road, set
apart from the others.

Keep the target clearly readable and inside the central 70% of the
frame, wherever it naturally falls.

Avoid: oblique view, grid streets, colour, text or markings, modern
roads or cars, cloud over the target.
```

**Aerial 2 — disputes, edit Aerial 1** → `sealed-wagon-disputes-aerial`

```
Same aerial photograph: same area, scale, orientation (north up), sun
and shadows. Change only the target. Instead of: a single wagon on the
western side of the boundary road, set apart from the others. Show: a
wagon at the boundary road with its doors open and dots beside it.
Everything else stays exactly as it is.
```

### Coal for the power station · `coal-hoppers`

**Claim:** The eastern railway will stop the coal trains to the western power station.
**Place:** TER-YARD (street) · TER-YARD (aerial)
**Vantage:** Parked car, on the boundary road, through the side window
**Light:** 10:05, flat overcast midday.

**Street 1 — supports, full prompt** → `coal-hoppers-supports-street`

```
Black-and-white surveillance photograph, taken covertly in an occupied
Central European city, November 1951. Clean, sharp, neutral greyscale
with a full range of tones: no grain, no vintage effects, no vignette,
no blown highlights, no border or text. Hurried and handheld: horizon
slightly tilted, framing a little off, something out of focus blocking
one edge. The subject may be small in a wide frame but must be sharp
enough to read full screen. Nobody looks at the camera; faces turned
away, small or under hat brims. 1940s vehicles, period clothes (long
overcoats, felt hats, caps, headscarves), plain uniforms of an
unspecified occupying army. 3:2 landscape.

Place: Goods yard and boundary road. A wide fan of sidings south of the
station, cut across by the boundary road: a cobbled road over the tracks
with a striped barrier pole, a sentry hut on each side and a high wire
fence along the boundary. The eastern yard lies behind the wire with an
inner gate; the shared pool road; the western long bay; the yard
master’s cabin, a small timber hut with a stovepipe; the goods dock, a
raised brick platform with a canopy.

Camera: From inside a parked car on the boundary road, through the side
window: the car’s dark door pillar or windscreen frame cuts across one
edge, out of focus, a few raindrops on the glass.

Light: November, about 10:05, flat overcast daylight, soft and even, no
hard shadows. Damp and overcast, wet cobbles and puddles, coal smoke
drifting from chimneys.

Scene: The boundary road crossing, with the eastern sidings beyond.

In this frame: a long rake of loaded coal hoppers standing in the
eastern sidings with no engine.

Avoid: colour, grain, borders; legible text, signs or number plates;
flags, insignia or national markings; modern objects; anyone looking at
the camera; a posed or cinematic look.
```

**Street 2 — disputes, edit Street 1** → `coal-hoppers-disputes-street`

```
Same photograph, same viewpoint, framing, light and weather. Change only
this. Instead of: a long rake of loaded coal hoppers standing in the
eastern sidings with no engine. Show: a loaded coal train crossing the
boundary road behind a smoking engine. Everything else stays exactly as
it is.
```

**Aerial 1 — supports, full prompt** → `coal-hoppers-supports-aerial`

```
Vertical black-and-white aerial reconnaissance photograph, looking
straight down from about 9,000 ft over a Central European city, November
1951. North is at the top. Flown 10:30–13:30: low winter sun from the
south, every shadow falling north (towards the top of the frame), long
and soft. Irregular historic street plan: streets at odd angles and
curving, blocks of uneven size, not a grid, not aligned with the frame.
Perimeter blocks round courtyards, slate and tile roofs, some bombed
shells, bare trees. Detail softened by altitude and haze: people are
tiny dots, cars small rectangles, no roof tiles or window panes. About
350 m across. Clean neutral greyscale: no grain, vignette, marks,
borders or text. 1:1 square.

Area: Goods yard and boundary road: a broad fan of parallel tracks with
rows of wagons, a road crossing it with a fence line, small huts among
the sidings. The eastern sidings and the boundary road.

Target: a long rake of loaded hoppers in the eastern sidings without an
engine.

Keep the target clearly readable and inside the central 70% of the
frame, wherever it naturally falls.

Avoid: oblique view, grid streets, colour, text or markings, modern
roads or cars, cloud over the target.
```

**Aerial 2 — disputes, edit Aerial 1** → `coal-hoppers-disputes-aerial`

```
Same aerial photograph: same area, scale, orientation (north up), sun
and shadows. Change only the target. Instead of: a long rake of loaded
hoppers in the eastern sidings without an engine. Show: a loaded coal
train on the boundary road heading west. Everything else stays exactly
as it is.
```

### The expelled families · `expellees`

**Claim:** The eastern railway will run a train of expelled families into the western sector.
**Place:** TER-YARD (street) · TER-YARD (aerial)
**Vantage:** Long lens from a distance, across the yard
**Light:** 05:05, before dawn. Captions: supports 05:05, disputes 12:00; both images use 05:05 so the pair matches.

**Street 1 — supports, full prompt** → `expellees-supports-street`

```
Black-and-white surveillance photograph, taken covertly in an occupied
Central European city, November 1951. Clean, sharp, neutral greyscale
with a full range of tones: no grain, no vintage effects, no vignette,
no blown highlights, no border or text. Hurried and handheld: horizon
slightly tilted, framing a little off, something out of focus blocking
one edge. The subject may be small in a wide frame but must be sharp
enough to read full screen. Nobody looks at the camera; faces turned
away, small or under hat brims. 1940s vehicles, period clothes (long
overcoats, felt hats, caps, headscarves), plain uniforms of an
unspecified occupying army. 3:2 landscape.

Place: Goods yard and boundary road. A wide fan of sidings south of the
station, cut across by the boundary road: a cobbled road over the tracks
with a striped barrier pole, a sentry hut on each side and a high wire
fence along the boundary. The eastern yard lies behind the wire with an
inner gate; the shared pool road; the western long bay; the yard
master’s cabin, a small timber hut with a stovepipe; the goods dock, a
raised brick platform with a canopy.

Camera: From a long way off, across the yard, with a long lens:
flattened perspective, the subject small in the frame but sharp, a soft
foreground.

Light: November, about 05:05, still dark before dawn: wet streets lit by
sparse street lamps and a few lit windows, deep shadows. Fine drizzle,
wet stone and pavements glistening.

Scene: The boundary road crossing before dawn, the scrap road beyond.

In this frame: a train of old wooden third-class coaches crossing,
crowded with faces at the windows.

Avoid: colour, grain, borders; legible text, signs or number plates;
flags, insignia or national markings; modern objects; anyone looking at
the camera; a posed or cinematic look.
```

**Street 2 — disputes, edit Street 1** → `expellees-disputes-street`

```
Same photograph, same viewpoint, framing, light and weather. Change only
this. Instead of: a train of old wooden third-class coaches crossing,
crowded with faces at the windows. Show: the crossing empty, the old
coaches standing on the scrap road beyond. Everything else stays exactly
as it is.
```

**Aerial 1 — supports, full prompt** → `expellees-supports-aerial`

```
Vertical black-and-white aerial reconnaissance photograph, looking
straight down from about 9,000 ft over a Central European city, November
1951. North is at the top. Flown 10:30–13:30: low winter sun from the
south, every shadow falling north (towards the top of the frame), long
and soft. Irregular historic street plan: streets at odd angles and
curving, blocks of uneven size, not a grid, not aligned with the frame.
Perimeter blocks round courtyards, slate and tile roofs, some bombed
shells, bare trees. Detail softened by altitude and haze: people are
tiny dots, cars small rectangles, no roof tiles or window panes. About
350 m across. Clean neutral greyscale: no grain, vignette, marks,
borders or text. 1:1 square.

Area: Goods yard and boundary road: a broad fan of parallel tracks with
rows of wagons, a road crossing it with a fence line, small huts among
the sidings. The western platform side of the yard and the scrap road.

Target: a long train at the western platform with a crowd beside it.

Keep the target clearly readable and inside the central 70% of the
frame, wherever it naturally falls.

Avoid: oblique view, grid streets, colour, text or markings, modern
roads or cars, cloud over the target.
```

**Aerial 2 — disputes, edit Aerial 1** → `expellees-disputes-aerial`

```
Same aerial photograph: same area, scale, orientation (north up), sun
and shadows. Change only the target. Instead of: a long train at the
western platform with a crowd beside it. Show: twelve old coaches
standing on the scrap road. Everything else stays exactly as it is.
```

### The museum crates · `museum-crates`

**Claim:** The eastern service will send the city museum’s paintings east by rail.
**Place:** TER-YARD (street) · TER-YARD (aerial)
**Vantage:** Doorway or arch, a goods shed doorway across the dock
**Light:** 14:05, failing afternoon light. Captions: supports 14:05, disputes 08:05; both images use 14:05 so the pair matches.

**Street 1 — supports, full prompt** → `museum-crates-supports-street`

```
Black-and-white surveillance photograph, taken covertly in an occupied
Central European city, November 1951. Clean, sharp, neutral greyscale
with a full range of tones: no grain, no vintage effects, no vignette,
no blown highlights, no border or text. Hurried and handheld: horizon
slightly tilted, framing a little off, something out of focus blocking
one edge. The subject may be small in a wide frame but must be sharp
enough to read full screen. Nobody looks at the camera; faces turned
away, small or under hat brims. 1940s vehicles, period clothes (long
overcoats, felt hats, caps, headscarves), plain uniforms of an
unspecified occupying army. 3:2 landscape.

Place: Goods yard and boundary road. A wide fan of sidings south of the
station, cut across by the boundary road: a cobbled road over the tracks
with a striped barrier pole, a sentry hut on each side and a high wire
fence along the boundary. The eastern yard lies behind the wire with an
inner gate; the shared pool road; the western long bay; the yard
master’s cabin, a small timber hut with a stovepipe; the goods dock, a
raised brick platform with a canopy.

Camera: From the shadow of a goods shed doorway across the dock: the
dark stone or timber jamb fills one edge, out of focus.

Light: November, about 14:05, failing afternoon light: dim, grey and low
in contrast, the first windows lit. Thin fog hanging in the distance,
coal smoke in the air.

Scene: The goods dock under its canopy, a sprung van alongside.

In this frame: large flat wooden crates being loaded into the van.

Avoid: colour, grain, borders; legible text, signs or number plates;
flags, insignia or national markings; modern objects; anyone looking at
the camera; a posed or cinematic look.
```

**Street 2 — disputes, edit Street 1** → `museum-crates-disputes-street`

```
Same photograph, same viewpoint, framing, light and weather. Change only
this. Instead of: large flat wooden crates being loaded into the van.
Show: ordinary parcels and sacks being loaded into the van. Everything
else stays exactly as it is.
```

**Aerial 1 — supports, full prompt** → `museum-crates-supports-aerial`

```
Vertical black-and-white aerial reconnaissance photograph, looking
straight down from about 9,000 ft over a Central European city, November
1951. North is at the top. Flown 10:30–13:30: low winter sun from the
south, every shadow falling north (towards the top of the frame), long
and soft. Irregular historic street plan: streets at odd angles and
curving, blocks of uneven size, not a grid, not aligned with the frame.
Perimeter blocks round courtyards, slate and tile roofs, some bombed
shells, bare trees. Detail softened by altitude and haze: people are
tiny dots, cars small rectangles, no roof tiles or window panes. About
350 m across. Clean neutral greyscale: no grain, vignette, marks,
borders or text. 1:1 square.

Area: Goods yard and boundary road: a broad fan of parallel tracks with
rows of wagons, a road crossing it with a fence line, small huts among
the sidings. The goods dock.

Target: a van at the goods dock with large flat crates beside it.

Keep the target clearly readable and inside the central 70% of the
frame, wherever it naturally falls.

Avoid: oblique view, grid streets, colour, text or markings, modern
roads or cars, cloud over the target.
```

**Aerial 2 — disputes, edit Aerial 1** → `museum-crates-disputes-aerial`

```
Same aerial photograph: same area, scale, orientation (north up), sun
and shadows. Change only the target. Instead of: a van at the goods dock
with large flat crates beside it. Show: small parcels and sacks at the
goods dock. Everything else stays exactly as it is.
```

### The excursion diner · `dining-car`

**Claim:** The east command will take the old excursion dining car for its officers’ club.
**Place:** TER-SHEDS (street) · TER-SHEDS (aerial)
**Vantage:** Tram or bus window, a tram passing the officers’ club wall
**Light:** 10:05, flat overcast midday. Captions: supports 10:05, disputes 09:05.

**Street 1 — supports, full prompt** → `dining-car-supports-street`

```
Black-and-white surveillance photograph, taken covertly in an occupied
Central European city, November 1951. Clean, sharp, neutral greyscale
with a full range of tones: no grain, no vintage effects, no vignette,
no blown highlights, no border or text. Hurried and handheld: horizon
slightly tilted, framing a little off, something out of focus blocking
one edge. The subject may be small in a wide frame but must be sharp
enough to read full screen. Nobody looks at the camera; faces turned
away, small or under hat brims. 1940s vehicles, period clothes (long
overcoats, felt hats, caps, headscarves), plain uniforms of an
unspecified occupying army. 3:2 landscape.

Place: Carriage sheds. Long brick carriage sheds with tall arched doors;
an open-air inspection pit with a gate at its head beside them; the
stores cage of wire mesh; the cleaning road with the cleaners’ van; the
eastern shop road; the scrap road with old wooden coaches; the officers’
club siding behind a wall with a gate.

Camera: Through the window of a tram passing the officers’ club wall:
the window frame and a passenger’s blurred shoulder or hat at one edge.

Light: November, about 10:05, flat overcast daylight, soft and even, no
hard shadows. Just after rain: puddles, dripping eaves, every surface
wet.

Scene: The officers’ club siding behind its wall and locked gate.

In this frame: the old dining car standing in the siding, its curtains
up.

Avoid: colour, grain, borders; legible text, signs or number plates;
flags, insignia or national markings; modern objects; anyone looking at
the camera; a posed or cinematic look.
```

**Street 2 — disputes, edit Street 1** → `dining-car-disputes-street`

```
Same photograph, same viewpoint, framing, light and weather. Change only
this. Instead of: the old dining car standing in the siding, its
curtains up. Show: the siding empty. Everything else stays exactly as it
is.
```

**Aerial 1 — supports, full prompt** → `dining-car-supports-aerial`

```
Vertical black-and-white aerial reconnaissance photograph, looking
straight down from about 9,000 ft over a Central European city, November
1951. North is at the top. Flown 10:30–13:30: low winter sun from the
south, every shadow falling north (towards the top of the frame), long
and soft. Irregular historic street plan: streets at odd angles and
curving, blocks of uneven size, not a grid, not aligned with the frame.
Perimeter blocks round courtyards, slate and tile roofs, some bombed
shells, bare trees. Detail softened by altitude and haze: people are
tiny dots, cars small rectangles, no roof tiles or window panes. About
350 m across. Clean neutral greyscale: no grain, vignette, marks,
borders or text. 1:1 square.

Area: Carriage sheds: long shed roofs with tracks running in, a pit as a
dark slot, sidings of coaches beside them. The officers’ club siding.

Target: a single coach in the siding behind the club.

Keep the target clearly readable and inside the central 70% of the
frame, wherever it naturally falls.

Avoid: oblique view, grid streets, colour, text or markings, modern
roads or cars, cloud over the target.
```

**Aerial 2 — disputes, edit Aerial 1** → `dining-car-disputes-aerial`

```
Same aerial photograph: same area, scale, orientation (north up), sun
and shadows. Change only the target. Instead of: a single coach in the
siding behind the club. Show: the siding empty. Everything else stays
exactly as it is.
```
