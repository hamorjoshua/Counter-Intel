# Newspaper front pages

A front page is drawn like a printed object, not laid out like a web page. The engine is `src/station/press.js` with `press.css`. Each city's papers are data, e.g. `src/cities/winter/press.js`.

## Rules the engine relies on

- **Every size is a share of the page width (`cqw`).** The folded copy on the desk, the open page in the reader and the copy in a report file share the same density. Never add `px` or `rem` sizes inside `.newsprint`. The article can't size itself in its own units, so put base text size on `--size`, which `.page-grid` applies. Use `%` for the article's own padding.
- **Pages never reflow.** Below 860px the reader scrolls the sheet sideways inside `.sheet`; the document itself must not scroll horizontally (a test checks this).
- **Stacks end level.** The body is a grid of `columns`; each stack spans some of them and runs to the bottom. A short stack spreads its items apart. Give stacks roughly equal matter; a big gap means the template needs another item.
- **Standing matter never carries evidence.** Ads, briefs, tables and ears exist so a page reads as full. They have no `origin` or facts and must not mention anything a report turns on. They rotate by day (`standing()`); ads repeat daily, as real ads did.

## A paper's definition

```js
{ name, style, line, publisher,          // style selects the CSS treatment
  columns: 6, volume: 41,                // grid width; volume shows in the folio
  dateline: 'Kesselbrück',               // optional story dateline on the lead
  cut: 'wheel', caption: '…',            // optional picture beside a short lead
  ears: [['Weather', '…'], ['Late City', '…']],
  layout: [{span: 4, items: ['lead', 'table']}, {span: 2, items: ['second', 'brief', 'ad', 'notice']}],
  matter: { brief: [{head, text}], ad: [{head, text}], table: [{head, rows: [[label, value]]}] } }
```

Layout slots: `lead`, `second` and `notice` come from the day's issue. `brief`, `ad` and `table` take the next item of that kind from `matter`. Stacks are listed left to right. The spans must add up to `columns`.

## The day's issue

An issue row gives `title` and `text` (the lead), `subhead`, `local` (the second story) and `notice`. These optional fields are read if present:

- `more`: further paragraphs for the lead. All 21 Kesselbrück leads run 120 to 250 words including these paragraphs. The lead widens to its whole stack at about 45 words a column. Extra paragraphs are colour only: evidence stays in `text`.
- `decks`: one to three summary lines under the headline (the Courier especially).
- `kicker`: a small line above the headline.

## The three Kesselbrück papers

| Paper | Grid | Treatment |
| --- | --- | --- |
| The Seventh Day | 5 columns | Red flag, condensed gothic caps, heavy rules, bold first paragraph, reversed-out boxes |
| Evening Post | 6 columns | Ears, italic flag, mixed-case serif heads, one halftone cut, thin rules |
| Lake Courier | 7 columns | Blackletter flag, double rules, small centred caps heads with dashes, lead in the outside column, no pictures, grey and dense |

The paper's politics should show in its make-up as well as its wording.

## Clipping

Every article on an open page can be lifted: the lead, the second story, the notice, the display ad and every piece of standing matter. Making only the evidence liftable would give it away. Lifting darkens and blurs the page and raises the article as a cutting (`src/station/lift.js`), with the open reports beside it. Dragging the cutting onto a report, or tapping the report, attaches it. On touch screens a short hold picks the cutting up, so a swipe still scrolls a long one.

- A clipping is `paperId:key`. The key is the article's place on the page: `lead`, `second`, `notice`, `display`, or `brief-n`, `ad-n`, `table-n` in the order the layout sets standing matter. Changing a paper's layout renames its standing matter, and clippings that no longer resolve are skipped.
- `w.clips[reportId]` holds them in the order they were made. The `clip` and `unclip` orders accept changes only while a report is open and unfiled; a filed report keeps what it was filed with.
- Clippings never affect a finding. They are the player's working file, and clipping everything only buries the claim.
- A report file shows its clippings, not whole editions. `clipping()` renders a cutting at the page's scale; `fitClippings()` widens the sheet and reflows the legs when that scale would be too small to read.
- In the reader, a pencilled report number marks an article that has already been clipped.

## Weekly rotation

Kesselbrück uses 28 briefs and 14 tables across seven days. Each day advances by the number of slots of each kind in the layout. Keep the pool order stable so saved clippings retain their content. For earlier editions without `more`, `legacyCounts` preserves the original rotation and short leads.

## Not done yet

- Halftone photographs (the dot screen on `.cut` works for any SVG or image).
