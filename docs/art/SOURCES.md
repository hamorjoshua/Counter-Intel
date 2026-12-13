# Case file art sources

The master images, derived plates and font licenses are in `docs/ui/casefile/`. The specimen uses local assets. Its historical papers are contemporary reconstructions.

| Source | Method and use |
| --- | --- |
| `art/source/stock-atlas.png` | Original ImageGen material study made for this milestone. The brief specified a perpendicular flatbed view, six unlettered stocks in a three-column grid, diffuse light, fine fiber and ordinary handling wear. The six cells supply manila, cotton bond, cool carbon flimsy, buff index stock, primrose teleprinter paper and brown pressboard. |
| `art/source/objects-atlas.png` | Original ImageGen object study made for this milestone. Four individually isolated, overhead objects on magenta comprise a nickel paperclip, staple, red flag clip and empty rectangular pressboard drawer. |
| `manila.webp`, `bond.webp`, `carbon.webp`, `buff.webp`, `tape.webp`, `board.webp` | Interior samples from the material master. Mirroring joins opposing edges. Tone adjustments keep the lightest and darkest writing surfaces within the ink contrast range. Each image repeats at a fixed physical scale. |
| `clip.webp`, `staple.webp`, `flag.webp`, `drawer.webp` | Keyed from the object master, despilled, trimmed and padded with clear pixels. Clip, staple and flag keep their aspect ratio. The bottom interior and front lip of the drawer supply the narrow strip behind the live card edges. |
| `feed.webp`, `ink.webp` | A real alpha hole cut through a tile of the tape stock, and an ink-density mask derived from fiber values in the material master. The mask applies to live stamp text and individual uneven typewriter strikes. |
| `art/source/folder-and-tape.png`, `folder-tab.webp`, `folder-face.webp`, `folder-fold.webp`, `cable-strip.webp` | Original ImageGen material study for round 2. The brief called for a flat overhead file with a left index tab, layered leaves and a scored front fold, and a yellow continuous-feed strip with punched rows, a torn left end and a curled right end. Chroma removal opens the silhouettes and feed holes. The folder crown and fold retain their aspect ratios, with the middle stock repeating to fit the title. The tape uses sliced ends and repeating sprocket rows. |
| `drawer-lip.webp`, `grade-circle.webp` | The original tray supplies its interior and lower lip. The pencil circle uses a pressure-varying retraced stroke broken up by the sampled paper grain. |
| `strike.wav` | Original 140 ms mono stamp sound synthesized with seeded filtered noise and a decaying 86 Hz transient. Readers can enable it in Headquarters under Station file settings. The recording uses the same sample aligned to the filing action. |
| `public/station-map.svg` | Existing Veyr survey from the repository at `aee9bcb`. The specimen uses its native 900 by 420 proportions. Sector numerals, place names and state marks remain live. |
| Type | Local Latin WOFF2 files from the Fontsource 5.3.0 distributions of Courier Prime (regular and bold), Libre Caslon Text (regular and bold), Caveat (regular) and Stardos Stencil (bold). The unmodified upstream SIL Open Font Licenses are next to the fonts. |
| Review materials | Playwright rendered the phone, page, object and navigation exposures from the specimen at device scale factor 3. Chromium’s live screencast and FFmpeg produced the filing movie. The cutout contact sheet composites the same final RGBA assets over light and dark grounds. |

`python scripts/casefile-art.py` rebuilds the derived art from the committed masters. `python scripts/casefile-art-audit.py` measures decoded tile seams, transparent edges, key-color spill and ink contrast. All words, file numbers, rules, stamp lettering, selections and status marks are typeset in the browser.

The masters are build sources. The running specimen requests the small derivatives, defers the map and activates paper plates as their sheets approach the viewport.

Round 3 adds a fourth master, `art/source/registry-front.png`, an original ImageGen study of an unlettered enamel drawer and brass label holder. The keyed derivative `registry-front.webp` carries live drawer names. The message traffic uses the unmodified TTY28RA Book face, a reconstruction of the Murray normal-text typebox from rand-projects/teletypewriter-fonts. The upstream SIL Open Font License accompanies the font. [Teletypewriter fonts](https://github.com/rand-projects/teletypewriter-fonts/tree/main/tty/typebox/ts101)

## Veyr station prints

The [station paper textures](../../src/station/art/paper/) come from two original ImageGen studies of unprinted office stationery. Each study contained six square samples. The game uses eleven WebP sheets and a small crop of old staple marks from the twelfth. Text, stamps, ruled lines, photographs and punched openings remain separate from the stock.

| Material | Handling in the station |
| --- | --- |
| Cotton bond and foolscap | Fresh contact reports and office forms show fine fibres. The clerk's minutes and field notes have a creased corner. Small paired staple holes sit in the filing margin of selected records. |
| Onionskin, laid paper and utility pulp | Thin carbon copies wrinkle near their edges. Certified extracts have visible wire marks and age spots. A petition carries two folds from travelling in thirds. |
| Bristol and manila | Card wear follows each agent's tab and both drum slots. The comparison folder shows a scored hinge. Long registers use the existing repeating bond and manila tiles so the grain stays the same size as reports accumulate. |
| Telegrams and continuous feed | A single fold crosses the signals sheet beneath the paler strips of gummed paper. The printer roll shows pressure along the feed rails and changing patches of grain between perforations. |
| Notebook and handbook | The ruled notebook shows handling at the writing edge. The operations manual has shading at the binding and different degrees of wear at the outer corners. |

The live station uses original ImageGen illustrations in `src/station/art/`. The 1951 city survey and the six civilian likenesses from the first station desk supplied the geography and portrait references. The new prints use dark green carved shadows, warm ivory, sage and touches of rust.

| Plate | Use in the station |
| --- | --- |
| [Private notebook lettering](../../src/station/art/notebook/) | ImageGen used the handwritten review checkbox study to produce matching navy ink and red pencil sheets. The 37 transparent WebP pieces cover Veyr’s names, entries, action labels, referral wording, date characters and marks. The manifest lists each height and offset below the writing line in em. The checkbox and tick are separate so the lettering stays still when marked. |
| [Embassy desk buzzer](../../src/station/art/interface/embassy-bell.webp) | ImageGen produced the dark wood housing, brass trim and black Bakelite button. The station’s cotton paper carries the live Special Elite label. The button moves independently of its bezel. |
| [Navigation tickets](../../src/station/art/interface/ticket-illustrations.webp) | ImageGen produced the desk lamp, ledger, agent and ministry as a single transparent sheet. Each ticket uses one quarter of the sheet as an ink mask over the station’s Bristol stock. The labels use live text set in League Gothic capitals. |
| City survey | A full-bleed aerial print under six interactive district markers. Current reports, warnings and findings supply the markings. |
| [Instrument case](../../src/station/art/interface/instrument-case.webp) | ImageGen adapted the supplied CRT reference into a shallow ivory enamel bezel with worn corners and convex smoked glass. The day strip and both Headquarters monitors share the artwork. The browser preserves the painted corners and glass highlight as the frame changes size. Amber phosphor lights the labels, readings and gauge, with brighter amber for interactive controls. |
| Six street studies | The old law school, quay crane, requisitioned houses, glass furnaces, observatory and rail terminus identify district files and the reports opened there. |
| Six portraits and six occupational studies | Each source has a consistent portrait in the directory and testimony. Their meeting sheet shows their civilian work, from SEAM’s needle and linen to WICK’s carriage fittings. |
| Station interior and twelve desk objects | A lamp, window and telephone head the desk. The register, incoming folders, index cards, manual, teleprinter and notebook mark their respective files. Original returns, carbon copies, liaison traffic and petitions use different paper silhouettes. The rubber stamp accompanies a finding. |

The cutouts retain transparency between objects and around the carved marks. Each has a clear outer margin. The browser typesets dates, testimony, document provenance and decisions as selectable text.

With stamp sound enabled, a held assessment uses the original rubber stamp recording. A cable adds three short synthesized teleprinter impacts to the same strike in `src/station/art/cable-strike.wav`.

## Station maps

The Kesselbrück and Courlevin plans, folded maps and transparent titles in `src/station/art/` are original ImageGen illustrations encoded as WebP. The folded versions use Veyr’s map as a paper reference. District labels are placed by the game.

## Preview personnel photographs

The twelve civilian portraits in `src/station/art/photographs/` named `winter-agent-1` through `winter-agent-6` and `third-agent-1` through `third-agent-6` come from two original ImageGen contact sheets. Each sheet follows district order and depicts fictional residents in 1952. The Rolodex, district cards and personnel files share the same 300 × 360 monochrome WebP prints.
