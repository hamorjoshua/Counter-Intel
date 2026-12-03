# Veyr station case file

Open `docs/ui/casefile/specimen.html` through the repository’s Vite dev server. The opening folder contains R-002, *Admission of counsel*, from the checked-in day-one posting. FOLIO has answered one question and the handler has marked her for review. Both entries come from ordinary station actions. The specimen keeps its own browser save and uses the station clock, so an open file can reach its deadline while the reader reviews it.

Below the dossier, **Station papers** holds the other objects at reading size. Its separately numbered R-030 finding comes from the day-30 competent posting. The current file receives its own return on the day determined by the simulation. The file-stamp impressions at the back are a printer’s proof. The live controls use the matching impression only when the underlying state warrants it.

| Station object in 1951 | Information on it | How to use it |
| --- | --- | --- |
| Manila file cover | Registry number, classification impression, report title, sector, subject, receipt day, event and filing timing. The specimen uses *Confidential* as the visual classification. | Open a register entry and read the cover before the claim. |
| Folder dividers and manual binding | Desk, Register, Agents, Headquarters and Manual. The open cover continues down through its fore edge into a longer tab of the same stock. | Use the fixed tabs at the foot of the file. They also work by keyboard. |
| Docket strip | Station date, posting day, trust on its signed scale and number of files awaiting decision. | Read across four fields. Strike Advance to move one station day. |
| Routing slip | Open reports, deadline, reporting source and existing register particulars. A red impression identifies a file due today. | Open a file by its entry. |
| City survey | The original six districts of Veyr. Red numbered marks identify districts with open files. A warning mark accompanies the applicable place name. | Select a district by number or place name to inspect its sector file. |
| Opening memorandum | The predecessor’s warning, typed on Veyr station letterhead. | Read it at the foot of the day-one desk. |
| Bond claim sheet | The proposition under assessment. | Read it directly above the filing form. |
| Printed action form | Belief, subject grade and its meaning, finding date, review time and disposition. | Tick Credit or Doubt, circle a letter in pencil, then strike the Send or Hold impression. The signed-off form bears the judgment and disposition. An archived file carries the late impression. |
| Petition | The applicants’ request and their intended course without a cable. | Read the separate letter immediately behind the action form. |
| Source and witness flimsies | Each speaker’s evidence, access, subject and position on the claim, in blue-black carbon. | Read each copy separately. Open the named agent’s card or question the source when available. |
| Clipped meeting slip | The question’s returned answer, day, source and position. | Read it behind the account that prompted the meeting. |
| Typed document copies | Document text, provenance, date, accuracy and the timing of outstanding returns. | Compare independent records with copies. |
| Grading sheet | Source grade, credibility, prior, document odds and related files. | Read the typed entries and follow the source or related finding. |
| Warning slip | The report’s existing signs or its empty-file entry. | Read it after the grading sheet, apart from either witness. |
| Finding return and clip | Finding day, confirmation or contradiction and what actually happened. | Read the return when it joins the file. |
| Ruled report register | Existing filter counts and entries, filing particulars and current status. | Choose a thumb-index tab on the right-hand edge, then open the typed file entry. |
| Pressboard card-index drawer | The station’s personnel cards. A buff tab bears the codename. The card carries access, sector, both subject grades and availability. A red flag clip marks review. | Open a card by its tab. Choose any of six staggered codename tabs to lay its card flat. The codename reference on the card opens the personnel file. |
| Handler’s sheet and private notebook | Personnel details, access, record and the handler’s pencil entry about review. | Inspect the agent, change the review entry or manage contact. |
| Referral and signature field | The named agent and the permanent consequence of withdrawal. | Refer the agent, then sign the printed confirmation or cancel. |
| Incoming teleprinter strip | The current headquarters request, including its file reference and timing. | Read the capitalized transmission between the two sprocket rows. The torn end and curled edge mark the length of the slip. |
| Station return, calibration and outgoing carbons | Trust, cable record, filed grades, pending findings, sent and held reports. | Read the return and open the relevant report from correspondence. |
| Standing-orders booklet | The existing operations manual and section index on stapled sheets. | Open Manual or follow a contextual reference. |
| Empty and unavailable fields | A single typed empty-file line, or a struck field beside its existing availability reason. | Read the reason. Available actions remain ordinary keyboard and touch controls. |
| Ink impressions | Classification, urgency, filing, expiry, judgments, dispositions and findings. | Read the wording as well as the color. The proof sheet collects the complete set. |

## Review material

The phone exposure is 1170 × 2532 pixels. The continuous full-page exposure places the fixed dividers at the end so each sheet can be read. A separate exposure shows the entire open folder and its lapped sheets. Each navigation exposure includes the adjacent stock above the tab edge. Object exposures include clearance for the clip and paper edges. The recording uses real pointer actions to doubt the claim, grade the source and send the assessment. The specimen starts muted. Under Headquarters, Station file settings has a Stamp sound field. The review movie demonstrates the enabled strike.

Run the server with `npm run dev -- --port 3000`. Run `python scripts/casefile-check.py` for phone widths, filing, confirmation, clock changes, persistence and motion. Run `python scripts/casefile-art-audit.py` for texture and cutout checks and `python scripts/casefile-capture.py` to regenerate the review images and movie. The capture script uses Python Playwright, Chromium, Pillow and FFmpeg. The plate generator and art audit also use NumPy.
