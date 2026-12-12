# City postings

Counterintel becomes a campaign of cities, played in order. The player is posted from one station to the next and never returns to a city once posted out. Each new city brings six new agents to learn, and that is the point: the skill carried forward is the player's own, not the station's.

## The cities

1. **Veyr.** Autumn 1951. Occupied by four powers (Lesovia, Ardesia, Corvenia, Dalvia), run through rival bureaucracies. The game as it stands.
2. **The winter city.** Held by our side, the Allied powers. Rich against poor, bread lines, a winter fair with a Ferris wheel, an underground Marxist network. The tone leans further towards Disco Elysium. The Bureau runs the station here too. Build it on proper nouns from the start, with its own naming sheet before any dossier is written.
3. **The occupied town.** A French-speaking town inside a German-style country, in the manner of an Alsatian border town: shelled out in the fighting, bombed from the air, and now occupied by a foreign invader. The Bureau runs the station here too, as it does in every city: it works with the resistance to get information out of the town. The station is a safe house and the six agents are resistance members, so the player works alongside the underground, inverting the winter city, where the underground is the other side. Like Veyr, the powers are fictional, named on the town's own naming sheet before any dossier is written.

## How a posting is ordered

Carrow Street cables a posting order in one of three ways.

### Main trigger: the mole is referred

- A correct referral of the double agent (`agent.referral === 'confirmed'`) makes the player eligible for posting.
- The order is cabled once the station also has a **readiness record**: at least 2 settled findings on every agent still on the books (`stationView(state).agents[i].record.total`).
- Lost agents, including the referred mole, count as resolved.
- If the record is not yet ready, the order waits until it is. The station carries on as normal meanwhile.

### Deadline: day 30

- If the mole is never caught, Carrow Street posts the player anyway at day 30.
- The player leaves with lower standing carried forward.

### Recall

- If HQ trust (`state.trust`, -10 to 10) falls to -6 or below, the player is recalled early, on worse terms.
- This replaces a game over. A bad posting is a setback for the campaign, not its end.

## Handover

- Every order gives 3 days to finish filings in progress. Leave day = order day + 3.
- Ordinary play continues during handover: reports, filings, cables, interviews.
- On leave day the station closes and the closing report opens.

## Closing report

Shown on leaving. The player finally sees the whole picture, but cannot go back and act on it.

- **The mole.** Who the double agent was, and the successor, if the Directorate turned one (`state.handler.successor`).
- **Caught or not.** Whether each was referred, suspended or never found.
- **Cable record.** Cables sent, correct, incorrect and held.
- **The agents.** How each agent's standing ended: grades, losses, referrals, suspensions.
- **The terms.** Which kind of order it was (posted, posted at the deadline, recalled) and the standing carried forward.

## What carries forward

- **Standing with HQ.** A carried trust figure, scaled down from the closing trust, and lower again for a deadline posting or a recall. The exact scaling is to be tuned.
- **Possibly one person.** A handler who comes with the player, or a letter of introduction. Open.

## What is left behind

- The six agents and their grades.
- The notebook.
- Everything else in the city's save.

## Open questions

- **Turning during handover.** Should the Directorate keep trying to turn a second agent during the handover days? It would keep the last three days tense, but a successor turned on day two of handover is one the player has no chance to find.
- **The carried person.** Handler or letter of introduction, and what either does in practice.
- **Trust scaling.** How far the carried figure is scaled, and how hard the deadline and recall terms bite.
- **The occupied town.** The [Courlevin sheet](../courlevin-naming-sheet.md) places the Orsannais invasion in February 1952. What the mole is among the resistance agents: presumably an informer for the occupier. Whether the inversion needs new mechanics (being hunted, losing safe houses), and if so what they are.

## Implementation notes

For what a new city must supply, what is still hard-wired to Veyr and the order to build it in, see [Adding a city](adding-a-city.md).

### Saves

- Add a campaign layer, stored separately from each city's save, under `counterintel-campaign-v1`.
- Each city keeps its own save key. Veyr keeps its existing `counterintel-veyr-station-v1` (`src/app.js`), so current saves are untouched.
- The campaign layer holds the current city, the posting order (kind, order day, leave day), the closing report for each finished city and what is carried forward.
- The city simulation does not know about the campaign. The campaign layer reads the city's state to decide when an order is due.

### Cities not yet built

- The campaign lists all planned cities. Cities not yet built are shown but closed.
- Until the winter city exists, accepting a posting shows that the next station is not yet open. Veyr stays playable.

### Debug menu

At route `#debug`, also opened by tapping the wordmark five times quickly. Testers can:

- advance days;
- reveal the mole (and any successor);
- force each kind of posting order: main, deadline, recall;
- view the closing report;
- set HQ trust;
- reset the city and campaign saves;
- export and import saves.
