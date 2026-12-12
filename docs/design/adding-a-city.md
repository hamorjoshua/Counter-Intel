# Adding a city

How to build the second and third cities. Read `city-postings.md` first: it says what the cities are and how a posting moves the player from one to the next. This guide says what is built, what a city must supply, and the order to do the work in.

## Where things stand

**Built: the campaign layer.** `src/campaign.js` lists all three cities, each with its own save key. The posting order, handover, closing report and carried standing all work. A city marked `open: false` is shown as not built, and a posting to it waits, with Veyr still playable. The debug menu (`#debug`) shows each city's state, and can force a posting and reset either save.

**Not built: a way to load any city but Veyr.** The simulation and the screens import Veyr's content directly, as module constants. Nothing chooses content by `campaign.cityId`. Turning on `open: true` for the winter city today would open a second save of Veyr.

**Not designed: the cities themselves.** The winter city has a premise and nothing else. City three is undecided between the besieged port and the border station (`city-postings.md`, Open questions).

So the next agent's first task is the refactor in step 1 below. The two cities can then be written in parallel.

## What a city supplies

Veyr's content, by file. A new city needs its own version of each. The counts are Veyr's; the simulation currently assumes six sectors and six agents (one agent per sector), and that should stay true for every city unless it is changed on purpose.

### Writing and data

| Content | Veyr's file | What it holds |
| --- | --- | --- |
| Naming sheet | `docs/veyr-naming-sheet.md` | Proper nouns: places, people, institutions, powers. Written before any dossier. |
| Sectors | `src/content.js` `SECTORS` | Six districts: `id`, `name`, `shortName`, one-line `description`. |
| Agents | `src/content.js` `AGENTS` | Six agents: `id`, `codename`, `sectorId`, `access`, `motive`, `handler`, `bio`. |
| Dossiers | `src/content.js` `DOSSIERS`, `src/dossiers-extra.js` | The recurring reporting questions per agent, and their reporting, relayed lines, watch lines and surveillance text. The bulk of a city. |
| Continuing claims | `src/continuations.js` | `claims`, `laterReadings`, `thirdReading`. |
| City witnesses and links | `src/city.js` | `witnesses`, `cityLinks`: other workplaces that describe the same proposition. |
| Postings and events | `src/events.js` | `postings` (one continuing assignment per agent), `petitions`. |
| Assignments | `src/assignments.js` | `cases` and their copy. |
| Findings | `src/finding-copy.js` | `petitions`, `replacementCosts`, `officeFindings`, `arrived`. |
| Personnel | `src/personnel-copy.js` | `losses`, `questions`, `pressure`. |
| Relayed readings | `src/relayed.js` | `relayed`. |
| Surveillance | `src/surveillance-copy.js`, `src/watch-copy.js` | What the team sees at each post. |
| Calendar | `src/filing-deadline.js` `dateOf` | Day 0 is hard-coded as 18 November 1951. |
| Manual | `OPERATIONS.md` | Imported raw as the in-game manual. Its "The city and its districts" section is Veyr's. |

### Station text in `src/app.js`

- The opening wire (`openingWire`): the cover address and the handlers by name.
- Wire routing: "Carrow Street for Veyr", "Carrow Street → Veyr station", the telegram `To` strip.
- Form letterheads: about a dozen `bureauForm(...)` calls headed "Veyr Station · …".
- The manual's subtitle ("Overseas Research Bureau · Veyr station").
- The posting-order wires (`mole`, `deadline`, `recall`), which name Veyr and hand the station to Ward.
- The Desk's notes that name the Lesovian Directorate.

Carrow Street, the Bureau and the form numbers stay the same in every city: the player keeps the same employer.

### Art

| Art | Veyr's files |
| --- | --- |
| City plan, folded plan, title | `src/station/art/veyr.webp`, `veyr-folded.webp`, `veyr-title.webp`, imported at the top of `src/app.js` |
| Map pins | `fixturePins`, `foldedPins` and `PLAN_ASPECT` in `src/app.js`: one pin per sector, as percentages of the plan |
| Agent portraits | `src/station/art/<agent>.webp`, `photographs/<agent>.webp` |
| Plaques | `src/station/art/plaques/agent-<agent>.webp`, `sector-<sector>.webp` |
| Surveillance prints | `src/station/art/prints/<sector>.webp`, plus location photographs in `photographs/` |
| Notebook | `src/station/art/notebook/` and its `manifest.json` |

Art is looked up by agent and sector `id`, so ids must be unique across all cities. Sources and licences go in `docs/art/SOURCES.md`.

The casefile stock (`src/casefile/art/`: paper, folders, staples, stamps) is shared by every city.

## The order of work

### 1. Make content per city (one agent, before anything else)

Collect a city's content behind one object and have the simulation and screens take it from the current city.

Proposed shape, to settle in the refactor:

```
src/cities/veyr/index.js     exports the Veyr city pack
src/cities/veyr/*.js         content.js, dossiers-extra.js, continuations.js … moved here
src/cities/winter/index.js   the winter city, once written
```

```js
// src/cities/veyr/index.js
export default {
  id: 'veyr',
  epoch: Date.UTC(1951, 10, 18),        // day 0, for dateOf
  sectors, agents, dossiers,             // from content.js
  witnesses, cityLinks, postings, petitions, cases, findings, personnel, relayed, surveillance, watch,
  station: { name: 'Veyr', openingWire, handover: 'Ward', adversary: 'the Lesovian Directorate' },
  art: { plan, folded, title, pins, foldedPins, aspect },
  manual,                                // the city's section of the manual
};
```

- `CITIES` in `src/campaign.js` gains the pack, or a loader for it, per city.
- `src/sim.js` and its helpers take the pack instead of importing `content.js` at module level. `newGame`, `restoreGame` and `stationView` are the entry points.
- `src/app.js` reads the pack for the current city instead of its top-level imports and the strings listed above.
- Veyr's behaviour and saves must not change. The tests pin this: `npm test`. Tests that import Veyr content directly (`test/content.test.js`, `city.test.js`, `evidence.test.js`, `prose.test.js`, `source.test.js` and others) should import the Veyr pack.
- Add a placeholder winter pack with six stub sectors and agents, and check that debug → force a posting → take the posting opens a fresh, empty winter station. That proves the pipe before anyone writes a city.
- Add a content test that every city pack is complete: six sectors, six agents, every agent's sector exists, every dossier's agent exists, every id unique across cities, every art file present.

Until this lands, writing a city in parallel will collide with the refactor in every content file.

### 2. Design the city

- Settle the open questions that affect it (city three: port or border station).
- Write its naming sheet in `docs/`, on the model of `docs/veyr-naming-sheet.md`.
- Name the six sectors and six agents, and decide who the adversary service is.

### 3. Write the content

In the city's own folder under `src/cities/`, every item in "What a city supplies". This is the bulk of the work. The prose rules in `STYLE.md` apply, and `test/prose.test.js` checks them.

### 4. Make the art

Plan, folded plan, title, pins, portraits, plaques, prints, notebook. Record sources.

### 5. Open it

Set `open: true` on the city in `CITIES`. Play from a Veyr posting through to the new station in the debug menu, then a full tour.

## Working in parallel

Once step 1 has landed, the winter city and city three can be built by separate agents at the same time:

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
