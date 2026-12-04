# The Veyr registry, November 1951

These are reconstructions for a fictional western station. Printed headings identify the office that issued a form. Typed entries identify the individual case. A desk signature identifies responsibility. R-002 opens on the day-one posting after FOLIO's meeting. Its allegation, testimony, records, timing and eventual return come from the station simulation.

## Papers inside a report jacket

| Document and physical model | Entries, authorship and circulation | Use in the file |
| --- | --- | --- |
| Registry jacket | The registry clerk types the subject, file number and sector on manila. The registry receipt date follows the subject. The event date belongs on the bring-forward slip. The classification impression belongs to the jacket. | The jacket opens in the Register drawer. Its inside front cover carries the action sheet. |
| Report Action Sheet | A printed station disposal form on bond, clipped inside the cover. The registry clerk enters the proposition under report. The head of station ticks an assessment, circles the source grade and strikes the disposal. The initials line and registry strip stay blank until a decision. The filed copy retains the grade at disposal, including F. The office initials H.S. identify the head of station. | Send makes a headquarters copy. Hold keeps the station copy. The action tab is always available. |
| Welfare Office Minute | A dated half-sheet from the welfare desk to the head of station, with the case reference. The duty officer records the petitioners' need and their intended course pending advice. For the counsel case the minute records the two applicants' inquiry about entrusting their papers to the western solicitor. The welfare desk signs W.O. | Read the possible consequence of silence in the officer's prose. A blank minute records an absent petition. |
| Contact Report | A case officer's foolscap carbon, headed with the date and “Meeting with” the source's codename. The officer records the subject and means of knowledge and quotes the source. The handler's name from the personnel card signs the station copy. | Read what the source said. A personnel index reference identifies the source. |
| Addendum to Contact Report | A narrower slip, dated on the follow-up meeting day, fastened to the contact report. The same handler quotes the answer and initials the addendum for the station file. | A meeting can add this paper while the report is open. |
| Second Contact Report | A separately referenced carbon from the second source's handler. It has its own heading, meeting date, subject, quotation and signature. | Compare the witness's own words with the first account. |
| Certified extract or registry copy | Each received record has its own sheet, originating office or register, receipt date and local enclosure reference. R-002 has an extract from the bar association expense ledger. A copied sector digest credits the underlying record. The registry clerk marks the copy for the station file. | Read each entry without station judgments written into the originating record. |
| Source Assessment | The station's printed working form records the two grades, basis of testimony, account comparisons, the reliability estimate for each independent record, prior and document calculation. The assessing officer initials the file copy. | Review the numerical estimates here. A copied record carries its provenance and receives no additional independent weight. |
| Registry Bring-forward Slip | A dated registry half-sheet lists the time allowed for review, filing deadline, event date and expected returns. The registry clerk initials the copy for the head of station. | Read outstanding items and their due dates, including returns expected after the deadline. |
| Security Observation Minute | A small internal slip with the observer or reporting office, date and file reference. A porter's observation is attributed to the porter. A case officer enters contact observations under the handler's name. The blank form carries a dated nil entry. | Read observations apart from testimony. |
| Headquarters Return | Headquarters registry types the case reference, return date, finding and account of what happened. The communications office signs for transmission to Veyr. The station attaches the return to its matching jacket. | This leaf arrives on the actual finding day. Read it alongside the initialled disposal. |

Enclosure references are local registry marks assigned for the specimen. H.S., W.O., Registry and H.Q. are office signatures. The documentary reconstruction adds no named witness, monetary amount or event to the evidence.

## The other station papers

| Object | Real-world model and contents | Reader's action |
| --- | --- | --- |
| Station docket and routing slip | Registry daybook and dated circulation list. The clerk enters the day, trust, files due and the next disposal deadline. | Advance the date or open a named file. |
| Sector survey and opening memorandum | Printed city plan with numbered sectors, together with the predecessor's station memorandum. | Open a district, inspect its files and read the warning. |
| Report register | A ruled accession book with thumb-index divisions for pending, filed and returned papers. The registry clerk enters the file number, subject, source and status. | Choose a division and withdraw the corresponding jacket in the Register drawer. |
| Personnel index and card | Six buff, tabbed record cards seen in plan. Each carries a codename, access, subject grades and availability. A red clip identifies the card marked for review. | Select a tab to lay out the whole card including its tab. |
| Handler's file and notebook | A personnel history, record of contacts and a private pencilled review entry. The handler maintains the station copy. | Read the record, meet the source or enter a review. |
| Referral | The head of station's signed request to headquarters naming the person to withdraw. | Sign or cancel the referral. |
| Received message | A communications-office message blank holding the page-printer transmission, with punched feed margins, upper-case machine type, origin, destination and date. | Read the headquarters requirement as received. |
| Station return, calibration schedule and outgoing correspondence | Local typed returns, a tabulated comparison of grades with findings and retained carbon copies of sent or held reports. | Inspect the station's record and open the corresponding file. |
| Standing orders | A section-numbered, stapled office booklet kept at the end of the registry. | Consult the section cited on a form. |
| Registry cabinet | The daybook sits beside the cabinet pull, with the date and Advance always visible. The pull opens on four stacked drawers and the standing-orders binding. A withdrawn drawer projects ahead of its neighbours. | Change divisions. A report and its enclosure leaves share the Register position. |

## Reading and review

The front cover opens with its action sheet. Turn one enclosure at a time from its edge, swipe across the sheet, or choose its name from the enclosure index. Long enclosures continue on the reverse, with the document heading and file reference repeated. The sheet edge carries the page count, and the index lists the pages of the current enclosure. The action tab returns directly to the pinned form. The report holds only its own papers. Other station objects are in their respective divisions and in the review gallery.

Open `docs/ui/casefile/specimen.html` through the Vite server. Review exposures, the filing recording and the full-file leafing recording live in `docs/ui/casefile/review/`. The specimen has a separate browser save. Headquarters file settings control the optional stamp sound.

Reproduce the round 4 exposures with `python docs/ui/casefile/capture.py` while the Vite server is listening on port 3000.

The game and specimen share their presentation, fonts and working art in `src/casefile/`. The specimen still opens on its own fixture and save key. The live rollout gallery is in `rollout/index.html`. With Vite on port 3000, run `npm run test:ui` for the three-posting sweep, `python3 scripts/casefile_rollout.py` to refresh the full-page exposures, and `python3 scripts/record-station-day.py` to record the played day.
