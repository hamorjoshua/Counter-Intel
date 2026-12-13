# Adding a city

How to build the second and third cities. Read `city-postings.md` first: it says what the cities are and how a posting moves the player from one to the next. This guide says what is built, what a city must supply, and the order to do the work in.

## Where things stand

The campaign and city loader work. Each entry in `CITIES` in `src/campaign.js` has a save key. A city with a pack can be opened from the debug menu with its "Start in" button, or reached through a forced debug posting. Ordinary postings wait until the city is marked `open: true`.

Veyr is playable. Kesselbrück and Courlevin each have a debug pack with a city plan, a folded desk map, title lettering, six named districts, six agent files with two reporting subjects apiece and no dossiers.

Kesselbrück also has a playable seven-day investigation. Open `#debug`, choose **Start in Kesselbrück**, then open **Register**. Its papers live in the station save under `investigation`. The ordinary dossier queue stays empty. See [the winter week](station-intelligence.md#the-winter-week) for the filing and save rules.

The [intelligence design](station-intelligence.md) includes a [desk exercise](station-exercise.html) for both later postings. It runs separately from campaign saves.

The [Veyr naming sheet](../veyr-naming-sheet.md) sets out the Bureau and the four powers. The draft sheets for [Kesselbrück](../kesselbrueck-naming-sheet.md) and [Courlevin](../courlevin-naming-sheet.md) propose local names, people and a shared history for review.

## What a city supplies

Veyr's content lives in `src/cities/veyr/`. The table uses paths relative to that folder except for documentation. A new city needs its own version of each. The counts are Veyr's; the simulation currently assumes six sectors and six agents (one agent per sector), and that should stay true for every city unless it is changed on purpose.

### Writing and data

| Content | Veyr's file | What it holds |
| --- | --- | --- |
| Naming sheet | `docs/veyr-naming-sheet.md` | Proper nouns: places, people, institutions, powers. Written before any dossier. |
| Sectors | `content.js` `SECTORS` | Six districts: `id`, `name`, `shortName`, one-line `description`. |
| Agents | `content.js` `AGENTS` | Six agents: `id`, `codename`, `sectorId`, `access`, `motive`, `handler`, `bio`. |
| Dossiers | `content.js` `DOSSIERS`, `dossiers-extra.js` | The recurring reporting questions per agent, and their reporting, relayed lines, watch lines and surveillance text. The bulk of a city. |
| Continuing claims | `continuations.js` | `claims`, `laterReadings`, `thirdReading`. |
| City witnesses and links | `city.js` | `witnesses`, `cityLinks`: other workplaces that describe the same proposition. |
| Postings and events | `events.js` | `postings` (one continuing assignment per agent), `petitions`. |
| Assignments | `assignments.js` | `cases` and their copy. |
| Findings | `finding-copy.js` | `petitions`, `replacementCosts`, `officeFindings`, `arrived`. |
| Personnel | `personnel-copy.js` | `losses`, `questions`, `pressure`. |
| Relayed readings | `relayed.js` | `relayed`. |
| Surveillance | `surveillance-copy.js`, `watch-copy.js` | What the team sees at each post. |
| Agent subjects | `accounts.js` | Access, subjects and follow-up answers. |
| Calendar | `index.js` | `epoch` is day zero in UTC. The station opens on day one. |
| Manual | `index.js` | `manual(operations)` returns the manual with the city's district chapter. Veyr uses the complete text of `OPERATIONS.md`. |

### Station text

The pack’s `station` supplies the station name, map title, cover, opening wire, predecessor, handover memo, handover officer and adversary label for the forms, telegrams and reports. Carrow Street, the Bureau and the form numbers stay the same in every city: it is always the Bureau, even in the occupied town, where it works through the resistance.

### Art

| Art | Veyr's files |
| --- | --- |
| City plan, folded plan, title | `src/station/art/veyr.webp`, `veyr-folded.webp`, `veyr-title.webp`, named in the pack’s `art` |
| Map pins | `pins`, `foldedPins` and `aspect` in `art` need one pin per sector, as percentages of the plan |
| Agent portraits | `src/station/art/<agent>.webp`, `photographs/<agent>.webp` |
| Plaques | `src/station/art/plaques/agent-<agent>.webp`, `sector-<sector>.webp` |
| Surveillance prints | `src/station/art/prints/<sector>.webp`, plus location photographs in `photographs/` |
| Notebook | `src/station/art/notebook/` and its `manifest.json` |

Art is looked up by agent and sector `id`, so ids must be unique across all cities. Sources and licences go in `docs/art/SOURCES.md`.

The casefile stock (`src/casefile/art/`: paper, folders, staples, stamps) is shared by every city.

## The order of work

### 1. Register and check the pack

Use `defineCity` in `src/cities/<id>/index.js` and register the pack in `CITIES`. Keep the city closed during development. The shared rules build indexes from the pack. `simulationFor(pack)` supplies the station actions, and `src/current-city.js` selects the pack for the page. The original exports of `src/sim.js` still run Veyr for scripts and fixtures.

To test the winter preview, open `#debug` in Veyr, choose **Order: end of tour**, **Hand over today**, **Open closing report**, then **Take up the posting to The winter city**. The posting advances the campaign and creates a new station with the carried trust. Use a test save for this. Reload and check that the winter station resumes. Repeat the same steps from winter to reach the occupied town. The third station ends with a closing report. Run `npm test` to check pack content, saves and the browser transition.

### 2. Design the city

- Agree on the setting and chronology first. Once the people and their stakes are clear, decide which new decisions each posting should add to the previous one.
- Write its naming sheet in `docs/`, on the model of `docs/veyr-naming-sheet.md`.
- Name the six sectors and six agents, and decide who the adversary service is.

### 3. Write the content

In the city's own folder under `src/cities/`, every item in "What a city supplies". This is the bulk of the work. The prose rules in `STYLE.md` apply, and `test/prose.test.js` checks them.

### 4. Make the art

Plan, folded plan, title, pins, portraits, plaques, prints, notebook. Record sources.

### 5. Open it

Set `open: true` on the city in `CITIES`. Play from a Veyr posting through to the new station in the debug menu, then a full tour.

## Working in parallel

The winter city and city three can be built by separate agents at the same time:

- Each works only inside its own `src/cities/<id>/` folder, its own art and its own naming sheet.
- Shared files (`src/sim.js`, `src/app.js`, `src/campaign.js`, `src/station/station.css`) change only if a city needs a new mechanic. Land those changes on their own, first, so the other agent can merge them.
- Each city opens (`open: true`) in its own commit, when it is finished.

## Checklist for a finished city

- [ ] Naming sheet written
- [ ] Six sectors and six agents, ids unique across cities
- [ ] Dossiers, continuations, witnesses, postings, findings, personnel, relayed and surveillance copy
- [ ] Calendar start date
- [ ] Station text: opening wire, wire routing, letterheads, posting wires
- [ ] Manual section for the city
- [ ] Plan, folded plan, title and pins
- [ ] Portraits, plaques, prints, notebook, with sources recorded
- [ ] Content test passes for the pack; `npm test` passes
- [ ] Played through from a posting out of the previous city
- [ ] `open: true`
