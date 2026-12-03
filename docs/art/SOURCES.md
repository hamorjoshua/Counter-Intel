# Case file art sources

The master images, derived plates and font licenses are in `docs/ui/casefile/`. The specimen uses local assets. Its historical papers are contemporary reconstructions.

| Source | Method and use |
| --- | --- |
| `art/source/stock-atlas.png` | Original ImageGen material study made for this milestone. The brief specified a perpendicular flatbed view, six unlettered stocks in a three-column grid, diffuse light, fine fiber and ordinary handling wear. The six cells supply manila, cotton bond, cool carbon flimsy, buff index stock, primrose teleprinter paper and brown pressboard. |
| `art/source/objects-atlas.png` | Original ImageGen object study made for this milestone. Four individually isolated, overhead objects on magenta comprise a nickel paperclip, staple, red flag clip and empty rectangular pressboard drawer. |
| `manila.webp`, `bond.webp`, `carbon.webp`, `buff.webp`, `tape.webp`, `board.webp` | Interior samples from the material master. Mirroring joins opposing edges. Tone adjustments keep the lightest and darkest writing surfaces within the ink contrast range. Each image repeats at a fixed physical scale. |
| `clip.webp`, `staple.webp`, `flag.webp`, `drawer.webp` | Keyed from the object master, despilled, trimmed and padded with clear pixels. Clip, staple and flag keep their aspect ratio. The drawer has a nine-slice rim, tiled edges and an open reading area for live cards. |
| `feed.webp`, `ink.webp` | A real alpha hole cut through a tile of the tape stock, and an ink-density mask derived from fiber values in the material master. The mask applies to live stamp text. |
| `public/station-map.svg` | Existing Veyr survey from the repository at `aee9bcb`. The specimen uses its native 900 by 420 proportions. Sector numerals, place names and state marks remain live. |
| Type | Local Latin WOFF2 files from the Fontsource 5.3.0 distributions of Courier Prime (regular and bold), Libre Caslon Text (regular and bold), Caveat (regular) and Stardos Stencil (bold). The unmodified upstream SIL Open Font Licenses are next to the fonts. |
| Review materials | Playwright rendered the phone, page, object and navigation exposures from the specimen at device scale factor 3. Chromium’s live screencast and FFmpeg produced the filing movie. The cutout contact sheet composites the same final RGBA assets over light and dark grounds. |

`python scripts/casefile-art.py` rebuilds the derived art from the two committed masters. `python scripts/casefile-art-audit.py` measures decoded tile seams, transparent edges, key-color spill and ink contrast. All words, file numbers, rules, stamp lettering, selections and status marks are typeset in the browser.

The masters are build sources. The running specimen requests the small derivatives, defers the map and activates paper plates as their sheets approach the viewport.
