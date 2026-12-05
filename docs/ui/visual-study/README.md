# Veyr station · phone study

Open [the city map](index.html), choose **Custody volumes**, then **Compare evidence**. Open [Beds in the rear coach](comparison.html) for the two witnesses at South Station. The screens share the station fonts from the repository, so keep this directory in the checkout. To serve the pages locally, run `python3 -m http.server 3000 --bind 127.0.0.1` from the repository root and visit [the city map on localhost](http://localhost:3000/docs/ui/visual-study/).

| Screen | Browser source | 390 × 844 | 1170 × 2532 |
| --- | --- | --- | --- |
| City map | [City](index.html) | [1×](exports/city@1x.png) | [3×](exports/city@3x.png) |
| Case jacket | [Custody volumes](jacket.html) | [1×](exports/jacket@1x.png) | [3×](exports/jacket@3x.png) |
| Evidence | [FOLIO and the bindery docket](evidence.html) | [1×](exports/evidence@1x.png) | [3×](exports/evidence@3x.png) |
| Two accounts | [WICK and FOLIO](comparison.html) | [1×](exports/comparison@1x.png) | [3×](exports/comparison@3x.png) |

The selected **Credit** on the open jacket illustrates a player choice. Filing in the study displays a local receipt. The file numbers, deadlines and source grades come from seed `67404`, day 2 (20 November 1951). From the repository root, this prints the two reports as the player sees them.

```sh
node --input-type=module <<'JS'
import { advanceDay, newGame, stationView } from './src/sim.js';

const posting = advanceDay(newGame(0, 67404));
const reports = stationView(posting).reports;
console.dir(reports.filter(report => ['R-002', 'R-004'].includes(report.id)), { depth: null });
JS
```

The original [three-screen study](review/three-screen-study.png) and [phone comparison](review/phone-comparison.png) preserve the artwork and layout as first reviewed.

The [city engraving](art/city.webp) is a separate, unlabelled image. Sector pins are positioned in the HTML. The [FOLIO photograph](art/source/folio-photograph.jpg) is a generated period-style portrait of a fictional source. Its [duotone print](art/folio.webp) appears beside the docket. The remaining four vignettes come from the original review images.

To regenerate all eight PNGs with Python Playwright and Chromium, run `python3 docs/ui/visual-study/capture.py` from the repository root.
