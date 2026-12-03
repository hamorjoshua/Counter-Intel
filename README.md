# Counterintel

Veyr, November 1951. As head of station in a divided city, you have six agents and a desk full of accounts that sometimes contradict each other. One agent reports to the opposing service. You decide what to believe and what headquarters hears.

## Operations manual

A report names the day something will happen. At South Station, for example, a returning party needs someone to sign the platform receipt. WICK describes what he saw in the carriage shop. A document may arrive with his report or the following day. The liaison office sends its own reading two days after the report opens.

Filing seals the judgment and its grade. Credit or doubt the claim, then send your assessment to headquarters or hold it at the station. Headquarters needs the cable **before the event day**. On that day an unanswered file goes to the archive. The next day the return records who signed or where the sitting took place. Later documents stay in the file with their arrival dates. Each sector has ten dossiers. A finding about the registry books or the court assessor stays in the sector file and can change the odds on another case. The grading sheet links the returns behind the estimate. Some findings settle a person's case for good. A new hearing or a proposed return of the books can bring the issue back.

Findings also travel between sectors. A remand panel in Aldtor can change the estimate on escorts at South Station. Follow the report references on the grading sheet to see the sector, dossier and return behind a change.

On some handovers, the same file contains two personal accounts. WICK can describe a hospital coach while FOLIO reads the release papers. Each account has its own subject, access and entry in the source’s record. Decide how much their agreement or disagreement tells you. They share a single event, deadline and cable. These handovers are already under way when the file opens, with one or two days until the event.

The eastern service pursues papers through two or three linked offices. A rail receipt can point to a court enclosure, while a lodging return can lead to a hearing or a commission. Only an event that happens can move the papers along. A warning that headquarters acts on in time can stop a real transfer. When a step falls through, the service may try a different linked office or abandon the attempt. If the papers reach their destination, the findings record which families paid for replacements. The agents in the affected sectors face greater exposure at their next meetings, and headquarters loses trust. A confirmed referral can interrupt an operation, and the service can begin another after an interval.

A petition tells you what the petitioner plans to do without a cable. On a familiar assignment they follow the last arrangement. When the desk stays silent, or its cable spends too long in review, they make that choice themselves. A wrong choice can cost a week’s pay or another night in custody.

The letter **A–F** is your standing grade for this source on this subject. Each agent has two subject grades in their personnel file. The number **1–6** grades the information. Independent documents update the odds. A copy carries the weight of its original only once. You weigh the personal account yourself. Even a firsthand account in familiar work can be wrong. Read how the agent learned the detail. FOLIO can read a signature in the typing pool, but a colleague’s account of a bench decision has travelled further. The personnel file shows how many settled accounts were borne out for each subject, with firsthand and relayed accounts counted separately. Older files keep their original words and appear as unclassified. Headquarters requests a particular dated report. Accurate, timely cable judgments build trust.

Set each subject grade once and leave it until your judgment changes. The grade travels with a sent cable. When the finding arrives, headquarters compares the original account with what happened. If you doubted the account and warned headquarters with a low source grade, a contradicted account can vindicate both decisions. Headquarters lists accounts borne out and cable judgments upheld under each filed letter. An endorsement or warning that has proved useful carries more weight in later cables. With fewer than three findings on the subject, F carries no grading stakes or extra review time. After that, persisting with F can add a day for review. Old files keep their filed grades, and an older posting’s single source grade becomes the starting grade for both subjects.

Compare what a source could see with the documents and the cost to the people involved. At a meeting, take a fresh report or ask the agent about one of their open files. They may add a detail, qualify their reading or correct it. The meeting note stays beside their first account. It adds no weight to the documentary estimate. Either choice uses the visit. Repeated visits can draw attention, and an agent who disappears leaves the sector without a source. The notebook lets you suspend and resume contact. Referring a suspect to headquarters withdraws them permanently. A confirmed referral earns trust. An inquiry can also cost an innocent agent their job. After a confirmed referral, another agent may come under pressure. ROOK may mention his fee, WICK his pension or SEAM her son’s residence papers. The same worries appear in honest reporting. Compare remarks across visits with the agent’s subject record before drawing a conclusion.

A station day lasts 90 seconds. You can advance it at the desk. Time away can bring findings and missed deadlines. The station saves in this browser. Files from the first milestone retain their testimony, orders and original finding dates.

## Run locally

Use Node.js 22.12 or later.

```sh
npm ci
npm run dev
```

```sh
npm test
npm run simulate
npm run build
npm run preview
```

The production build in `dist/` can be served from a static host. On HTTPS or localhost the service worker caches the station for offline play after the first successful load.

## Reviewing the prose

With the Vite development server running, run `python scripts/repetition.py` from the repository root. It uses Python Playwright and Chromium. Supply `--url` for another local server, `--chromium` for another browser executable, or `--seeds 1 2 3` to choose postings. The audit plays 120 days per seed, opens the station and its registers, visits sector and personnel files, and reads reports before and after filing. It counts a sentence once per distinct file or page. Use `--json` for the full counts and settled samples.

## Project history

Counterintel starts from [Spyish](https://github.com/hamorjoshua/Spyish) at commit [47276a3](https://github.com/hamorjoshua/Spyish/commit/47276a39445529d3e5f7d0e2c5b7763962d440e8). The second milestone follows the consequences of the station’s decisions across successive reports. A campaign reckoning belongs to a later milestone.
