# What the papers can establish

[Play the desk exercise](station-exercise.html) from the development server. These four miniature investigations are separate from the campaign. Switch stations or start a new investigation to draw fresh facts. The exercise replaces the audit proposal. Keep the difficulty in reading the evidence.

## The winter week

Open `/?playtest=winter` for a separate save, or choose **Start in Kesselbrück** from `#debug` to use your existing winter file. Read the [incoming reports](kesselbrueck-opening-reports.md) on the ticker. Click a ticker item or register entry to open the standard report folder. Use **Read paper** and **Compare with** to put the original contact report beside the witness statement, either source card, the station brief, incoming documents or a clipping attached to this file. The brief offers leads instead of a numerical estimate. File with **Cable · true**, **Cable · false** or **Hold**. The receipt allows eight seconds to undo.

Each day brings all three newspapers. Open a current or back issue and lift an article onto an open report. A clipping stays with the file when it closes.

Each report gets a liaison telegram two days after opening. Question the reporting agent from the contact report or commission a certified extract from the station brief. Each action has one slot per day and returns a document the next morning. Interviewing CROWN on day 3 uses that day’s interview slot. Documents carry dates so the reader can distinguish a statement about yesterday from a later change of circumstances.

The station brief lists dated opportunities and lets you post the team for tomorrow. It moves overnight. The desk lists arriving documents under **Received today**. Selecting one opens it beside the initial testimony.

| Day on post | District | Return next morning |
| --- | --- | --- |
| 2 | Badplatz | Aerial photograph of the baths |
| 2 | Eiswiese | Contact prints from the pay office |
| 2 or 3 | Satzhof | Posted tram result, once only |
| 3 | Mühlbogen | Mill gate collection log |
| 4 | Satzhof | Printer’s telephone call |
| 4 | Waschgrund | Laundry telephone call |
| 5 | Sonnenrain | Hotel handover log |
| 6 | Badplatz | Relief counter receipt log |

| Investigation day | What to try |
| --- | --- |
| 1–2 | Compare the college forecast with the mill vote. Decide where to post the team. |
| 3–4 | Test the hotel porter’s allegation. Use the station brief in K-03 to interview CROWN on day 3 for a reply the next morning. File the strike assessment by day 4. |
| 5–6 | Compare the printer’s account in the Evening Post with the vote in The Seventh Day. File on the threat by day 6. Interview CROWN again on day 5 or 6. Compare the reply with the pension telegram and hotel observation. |
| 7 | File on whether CROWN has delivered names as of the filing date. A promise alone leaves that claim false. A formal referral remains a separate decision in the agent file. |
| 8 | Choose **Review week** for the findings, CROWN’s subsequent actions and the audit of Eder’s expenses. **Play a new week** asks before replacing the current station file. The ordinary campaign gate remains closed. |

The verdict alone determines the change in trust. A correct cable earns one point, a wrong one costs one, and holding or letting the deadline pass has no effect. The normal daily trust review still runs. The filing date controls the assessment even if a later return changes the picture.

### Police reports

The borough sends a signed Form P 6 to K-01 on day 3, K-02 on day 5 and K-03 on day 6. Each records the previous day’s incident and the station’s receipt date. A return received after filing stays in the file marked **After filing**.

Sgt Otto Eder, collar 47, covers the fair, the club and the hotel. His relationship with the Proprietors’ Association is drawn once for the week. Compare the collar number with liaison’s expense inquiries and the borough’s rule for duty payments. Check his claims about the mounted circular against the printer’s account and his description of the envelope against the dispatch register.

An honest officer can mistake two mounted pieces for one. A paid officer can name the right recipient while inventing how he identified the contents. The player still judges the original ticker claim. The private Trust, Undecided or Doubt mark appears on every report by Eder. It freezes at review and has no effect on the score.

### Source reliability

The week models one possible recruit. The pension ruling, CROWN’s response and a possible handover are drawn with the station seed. A timely suspension can prevent the transfer. A formal referral before delivery clears the cashier and costs the station a contact. A completed transfer changes the final newspaper coverage and allows a confirmed referral. The saved history preserves the difference between a promise and an act. Longer investigations, additional recruits and the Courlevin collection system remain design work.

The reusable evidence and dated assessment rules live in `src/intelligence.js`. The winter pack provides the week’s papers and transitions in `src/cities/winter/week.js`. Add a new investigation through the pack’s optional `investigation` property. Exercise changes with `node --test test/intelligence.test.js` and the winter desk test in `test/navigation.test.js`.

## Three different ways of finding out

| Posting | What arrives | What the player controls | What can go wrong |
| --- | --- | --- | --- |
| Veyr · existing | Liaison returns, registry entries, street photographs, aerial frames and intercepts | Post the team to a district. It travels overnight and returns observations from its post. | An honest observer sees a movement and guesses the wrong purpose. |
| [Kesselbrück](../kesselbrueck-naming-sheet.md) · preview | Printer’s galleys, faculty circulars, broadcast transcripts, branch minutes and corrections | Compare all three dailies. Revisit earlier issues to check corrections or copied claims. | A single conditional prediction becomes three apparent confirmations. |
| [Courlevin](../courlevin-naming-sheet.md) · proposed | Occupation orders, schedules, amendments, signed execution copies, civilian registers and receipts | Recover a carbon by reference. Each reference opens the next retrieval. Earlier papers remain available, but a long chain can outlast the deadline. | An authentic replacement order may still be unsigned. A genuine receipt may acknowledge only the superseded version. |

Retain the familiar interviews, grading, registry and surveillance. The new desks have their own clocks and produce persistent documents. Neither gives a generic vote for or against a report. A document can settle the date, leave the author unknown and undermine the proposed purpose. Display its origin, issue date, wording and corrections. Keep it out of the numeric documentary estimate until dependence and scope can be represented. Never count a reprint twice.

## A personnel report in both cities

Give the allegation its own dated report, cross-linked to the investigation and the subject’s file. Name the accuser, distinguish observation from inference, preserve the alleged date and let the player reserve judgment. A report can describe an approach, a promise or an act. The claim can be false, premature or planted. The report itself never changes allegiance.

**Kesselbrück.** The player sees the Board threaten REED’s teaching permit over pupils named in a private Marxist circle at Lake College. Senn offers to suppress their names. A compositor claims REED has already agreed to supply a confidential proof. The college editor also supplied the original strike story. Which parts of that account are independent?

**Courlevin.** The occupiers have refused residence papers to FINCH’s sister and her four children. A clerk sees him deliver an envelope to Ravier. Was it an appeal, a promise to hand over Council names, or the names themselves? An earlier count of twelve trunks can be entirely honest in every version.

### What changes during a posting

Veyr starts with one double agent. Its successor logic in `src/sim.js` begins after a confirmed referral. Leave it alone. In the later cities an approach can begin while the existing investigation is still open. No referral is required.

1. A real event in the case creates a personal stake. Record the date, people, disputed object and the source’s earlier position. Put the first trace in a routine paper.
2. An offer follows. The source can refuse, defer or agree. A dated allegation can reach the station even after a refusal. Give the player time to investigate.
3. A later event can fulfil or remove the pressure. If a hearing restores the permit, the offer loses its force. If the pupils face expulsion, a promise may become an act. A promise alone cannot confirm a referral for past collaboration.
4. After a first act, distort only reports where the new loyalty matters. REED can continue to read type accurately while suppressing a correction about Senn. Preserve every old statement, its date and its original truth. A visible change of subject or interest is more useful than a hidden fall in all accuracy scores.
5. Judge any assessment against the date it was filed. A subsequent betrayal cannot turn an earlier refusal into a lie. Keep source grades, the personnel assessment and the event finding separate. Inconclusive allegations should remain open for later returns.

The exercise draws refusal or agreement on the second morning and possible cooperation on the third. It isolates the reading problem with one collection turn per day. A district return can resolve the personal pressure before the handover. The exercise uses one pressure per case, a single allegation and a simplified closing return. The campaign design above still needs event-driven choices, saved histories, multiple concurrent loyalties, and rules for referrals and posting readiness. The station still stores one active double-agent ID at a time.

## How the investigations widen

**Kesselbrück · The subscription list.** The college is one place where people meet. The question for the station is how much power the Sunday Committee has outside its own meetings. CROWN sees money coming in from the hotel kitchen, two lecturers, the tram sheds and the laundry wards. A confidential caucus cuts across workplaces. The tenants have a separate mandate. The mayor claims a group threatening the fair controls the fund. Compare who collected the subscriptions, who won the trustees’ vote and whose seal the bank will honour. These are three distinct groups of people.

Follow the same struggle into other institutions. Can the Committee deliver a majority on the municipal council? Is a hotel director financing a rival slate to break the strike? Did a broadcaster invent a connection between the strike and a threat to discredit negotiations? Give each theory a paper trail and an innocent alternative. The player should sometimes find the underground’s figures more reliable than the Board’s.

**Courlevin · The farewell parade.** The occupation becomes a military intelligence problem as well as a civilian one. The regiment’s departure is true on every run. The army register identifies the command annex. A separate cabinet minute determines which authority is in force. The player must distinguish withdrawal, routine relief and reinforcements for a new offensive before the minister signs at Monteluce. VESPER can report the doctor’s departure accurately even if he later starts passing information to Ravier.

Further military cases should ask whether Orsanne intends to honour an armistice, whether the army has orders to replace the prefect with military government, and whether a reported mobilisation is an approved campaign or a rejected proposal. Let the same decision appear in a military record, a diplomatic cable and a civilian consequence on different days.

## Stakes and case families

- **Coordinated strike.** Two branch ballots determine whether the mill and trams stop together. Emergency rationing depends on the scope. Require a source for each branch.
- **Faculty involvement.** Distinguish a private Marxist reading circle, a defence fund and the authors of an underground circular. The Board may dismiss a whole department. A signature on a room booking establishes access. It cannot establish authorship.
- **Possible terrorism.** A report alleges a threat to the winter fair. Compare a quoted slogan, a full transcript and independent witness accounts. Include credible threats as well as false alarms across the campaign. A strike, a political affiliation and responsibility for violence are three separate questions.
- **Occupation plans.** Determine whether Orsanne is removing records, families or both. Later cases concern mass requisitions, detention orders and cancellation of the valley vote. A missed amendment can leave an entire district without representation.

## First playtest

Ask the player to identify the earliest independent source, what remains unknown and when the agent’s behaviour first changed. Replay with the same allegation and a different return. Check whether players can justify withholding an accusation. If a player must guess, allow a narrower cable or another route to the missing fact before adding more cases. Check that a true early observation stays true after a later betrayal, and that the same event can occur with any loyalty outcome.
