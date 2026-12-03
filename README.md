# Counterintel

Veyr, November 1951. As head of station in a divided city, you have six agents and a desk full of accounts that sometimes contradict each other. One agent reports to the opposing service. You decide what to believe and what headquarters hears.

## At the station

Open a sector on the map to find its agent and the reports from that part of the city. A red pin marks a sector with a decision waiting. The six agents have sixty reporting questions between them, divided between people and movements. In a report, read the claim, then the agent’s own words. An agent may dispute the claim on the file. Record whether you credit the claim and decide whether to send your assessment to headquarters or hold it at the station.

Each report carries two grades. The letter **A–F** is your assessment of its source. Start with **F** for an insufficient record and revise it in the agent’s file as evidence accumulates. The number **1–6** grades the information. The desk starts from a prior and updates the odds with independent documentary readings. Two copies of one document count once. You weigh the agent’s testimony yourself.

Two station days after you file, a finding records what happened. Compare each finding with what the agent actually said, including the subjects on which the agent was right or wrong. You can record a suspicion and revise it. Headquarters tracks the accuracy of your cables and which ones answered its current request. The request changes after four filings.

A station day lasts 90 seconds. You can also advance a day yourself. Routine reporting continues while you are away, and open files wait for your decision. The station saves in this browser. Consecutive meetings with one agent bring an additional report each day and require a day of stand-down afterward.

## Run locally

Use Node.js 22.12 or later.

```sh
npm ci
npm run dev
```

```sh
npm test
npm run build
npm run preview
```

The production build in `dist/` can be served from a static host. On HTTPS or localhost the service worker caches the station for offline play after the first successful load.

## Project history

Counterintel starts from [Spyish](https://github.com/hamorjoshua/Spyish) at commit [47276a3](https://github.com/hamorjoshua/Spyish/commit/47276a39445529d3e5f7d0e2c5b7763962d440e8). This first milestone covers the open-ended station desk, its agent network and headquarters reporting. A campaign reckoning belongs to a later milestone.
