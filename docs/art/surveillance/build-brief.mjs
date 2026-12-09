// Builds docs/art/surveillance-images.md from the game text and the hand-written
// fields in brief-data.json (location bible + per-claim scene, vantage, time and
// the supports/disputes details), and checks the data against DOSSIERS.
//
//   node docs/art/surveillance/build-brief.mjs           # validate and write
//   node docs/art/surveillance/build-brief.mjs --check   # validate only
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { DOSSIERS, SECTORS } from '../../../src/content.js';
import { surveillanceCopy } from '../../../src/surveillance-copy.js';
import { extraSurveillance } from '../../../src/dossiers-extra.js';

const HERE = dirname(fileURLToPath(import.meta.url));
const OUT = join(HERE, '..', 'surveillance-images.md');
const data = JSON.parse(readFileSync(join(HERE, 'brief-data.json'), 'utf8'));
const copy = { ...surveillanceCopy, ...extraSurveillance };

// ---------------------------------------------------------------- vocabulary

const VANTAGES = {
  car: { name: 'Parked car', text: w => `From inside a parked car ${w}: the car’s dark door pillar or windscreen frame cuts across one edge, out of focus, a few raindrops on the glass.` },
  window: { name: 'Upper window', text: w => `From an upper-floor window ${w}, looking down at an angle: the window frame and a fold of net curtain, out of focus, cut one edge.` },
  cafe: { name: 'Café or bar table', text: w => `From a table ${w}, through the window glass: faint reflections on the pane, the window frame and the blurred rim of a cup or a chair back in the near foreground.` },
  doorway: { name: 'Doorway or arch', text: w => `From the shadow of ${w}: the dark stone or timber jamb fills one edge, out of focus.` },
  tram: { name: 'Tram or bus window', text: w => `Through the window of ${w}: the window frame and a passenger’s blurred shoulder or hat at one edge.` },
  rooftop: { name: 'Rooftop or high landing', text: w => `From ${w}, looking steeply down: a parapet, chimney or railing out of focus across one edge or corner.` },
  kiosk: { name: 'Behind street furniture', text: w => `At street level, from behind ${w}: its side, out of focus, fills one edge of the frame.` },
  distance: { name: 'Long lens from a distance', text: w => `From a long way off, ${w}, with a long lens: flattened perspective, the subject small in the frame but sharp, a soft foreground.` },
};

// November in Veyr: light about 07:30, sunset about 16:20, dark by 16:45.
const LIGHT = [
  [0, 7 * 60 + 15, 'before dawn', 'still dark before dawn: wet streets lit by sparse street lamps and a few lit windows, deep shadows'],
  [7 * 60 + 15, 9 * 60, 'grey early morning', 'grey early morning just after first light: dim, cold and flat, some lamps and windows still lit'],
  [9 * 60, 14 * 60, 'flat overcast midday', 'flat overcast daylight, soft and even, no hard shadows'],
  [14 * 60, 15 * 60 + 45, 'failing afternoon light', 'failing afternoon light: dim, grey and low in contrast, the first windows lit'],
  [15 * 60 + 45, 16 * 60 + 45, 'dusk, lamps coming on', 'dusk: the last blue-grey light in the sky, street lamps and windows coming on'],
  [16 * 60 + 45, 24 * 60, 'night under lamps', 'night: dark, lit by street lamps, lit windows and vehicle lamps, wet surfaces reflecting them'],
];
const WEATHER = [
  'Damp and overcast, wet cobbles and puddles, coal smoke drifting from chimneys.',
  'Fine drizzle, wet stone and pavements glistening.',
  'Thin fog hanging in the distance, coal smoke in the air.',
  'Just after rain: puddles, dripping eaves, every surface wet.',
];

const minutes = t => { const [h, m] = t.split(':').map(Number); return h * 60 + m; };
const band = t => LIGHT.find(([a, b]) => minutes(t) >= a && minutes(t) < b);
const frameTime = caption => caption.match(/^(\d\d:\d\d)/)[1];

const STREET_PREFIX = 'Black-and-white surveillance photograph, taken covertly in an occupied Central European city, November 1951. Clean, sharp, neutral greyscale with a full range of tones: no grain, no vintage effects, no vignette, no blown highlights, no border or text. Hurried and handheld: horizon slightly tilted, framing a little off, something out of focus blocking one edge. The subject may be small in a wide frame but must be sharp enough to read full screen. Nobody looks at the camera; faces turned away, small or under hat brims. 1940s vehicles, period clothes (long overcoats, felt hats, caps, headscarves), plain uniforms of an unspecified occupying army. 3:2 landscape.';
const STREET_AVOID = 'Avoid: colour, grain, borders; legible text, signs or number plates; flags, insignia or national markings; modern objects; anyone looking at the camera; a posed or cinematic look.';

const AERIAL_PREFIX = 'Vertical black-and-white aerial reconnaissance photograph, looking straight down from about 9,000 ft over a Central European city, November 1951. North is at the top. Flown 10:30–13:30: low winter sun from the south, every shadow falling north (towards the top of the frame), long and soft. Irregular historic street plan: streets at odd angles and curving, blocks of uneven size, not a grid, not aligned with the frame. Perimeter blocks round courtyards, slate and tile roofs, some bombed shells, bare trees. Detail softened by altitude and haze: people are tiny dots, cars small rectangles, no roof tiles or window panes. About 350 m across. Clean neutral greyscale: no grain, vignette, marks, borders or text. 1:1 square.';
const AERIAL_AVOID = 'Avoid: oblique view, grid streets, colour, text or markings, modern roads or cars, cloud over the target.';
const AERIAL_TARGET = 'Keep the target clearly readable and inside the central 70% of the frame, wherever it naturally falls.';

const streetEdit = (a, b) => `Same photograph, same viewpoint, framing, light and weather. Change only this. Instead of: ${a}. Show: ${b}. Everything else stays exactly as it is.`;
const aerialEdit = (a, b) => `Same aerial photograph: same area, scale, orientation (north up), sun and shadows. Change only the target. Instead of: ${a}. Show: ${b}. Everything else stays exactly as it is.`;

// ---------------------------------------------------------------- validation

const problems = [];
const placeOf = {};
for (const [sector, list] of Object.entries(data.places)) {
  if (!SECTORS.some(s => s.id === sector)) problems.push(`places: unknown sector ${sector}`);
  for (const p of list) {
    for (const k of ['label', 'name', 'look', 'above']) if (!p[k]?.trim()) problems.push(`place ${p.label || '?'}: empty ${k}`);
    if (placeOf[p.label]) problems.push(`place ${p.label}: duplicate label`);
    placeOf[p.label] = { ...p, sector };
  }
}
const ids = new Set(DOSSIERS.map(d => d.id));
for (const id of Object.keys(data.entries)) if (!ids.has(id)) problems.push(`entry ${id}: not a dossier id`);
const used = new Set();
for (const d of DOSSIERS) {
  const e = data.entries[d.id];
  if (!e) { problems.push(`${d.id}: no entry`); continue; }
  for (const k of ['place', 'vantage', 'where', 'time', 'scene', 'supports', 'disputes']) if (!String(e[k] ?? '').trim()) problems.push(`${d.id}: empty ${k}`);
  for (const k of ['place', 'scene', 'supports', 'disputes']) if (!String(e.aerial?.[k] ?? '').trim()) problems.push(`${d.id}: empty aerial.${k}`);
  for (const p of [e.place, e.aerial?.place]) {
    if (!placeOf[p]) problems.push(`${d.id}: unknown place ${p}`);
    else if (placeOf[p].sector !== d.sectorId) problems.push(`${d.id}: place ${p} is in ${placeOf[p].sector}`);
    used.add(p);
  }
  if (!VANTAGES[e.vantage]) problems.push(`${d.id}: unknown vantage ${e.vantage}`);
  if (!/^\d\d:\d\d$/.test(e.time || '')) problems.push(`${d.id}: bad time ${e.time}`);
  if (e.supports === e.disputes || e.aerial?.supports === e.aerial?.disputes) problems.push(`${d.id}: supports and disputes identical`);
  if (!copy[d.id]) problems.push(`${d.id}: no surveillance copy`);
}
for (const label of Object.keys(placeOf)) if (!used.has(label)) problems.push(`place ${label}: not used by any entry`);

const counts = Object.fromEntries(Object.keys(VANTAGES).map(k => [k, 0]));
const bySector = {};
const repeats = [];
for (const s of SECTORS) {
  const list = DOSSIERS.filter(d => d.sectorId === s.id);
  bySector[s.id] = Object.fromEntries(Object.keys(VANTAGES).map(k => [k, 0]));
  list.forEach((d, i) => {
    const v = data.entries[d.id]?.vantage;
    if (!VANTAGES[v]) return;
    counts[v]++; bySector[s.id][v]++;
    if (i && data.entries[list[i - 1].id]?.vantage === v) repeats.push(`${list[i - 1].id} → ${d.id} (${v})`);
  });
}
const total = Object.values(counts).reduce((a, b) => a + b, 0);
for (const [v, n] of Object.entries(counts)) if (n > total * 0.2) problems.push(`vantage ${v} dominates: ${n} of ${total}`);
if (repeats.length) problems.push(`neighbouring entries share a vantage: ${repeats.join('; ')}`);

console.log('Vantages (all sectors):');
for (const [v, n] of Object.entries(counts)) console.log(`  ${v.padEnd(9)} ${String(n).padStart(3)}  ${'#'.repeat(n)}`);
console.log('By sector: ' + Object.keys(VANTAGES).map(v => v.slice(0, 4).padStart(5)).join(''));
for (const s of SECTORS) console.log(`  ${s.id.padEnd(10)} ` + Object.keys(VANTAGES).map(v => String(bySector[s.id][v]).padStart(5)).join(''));
const bands = {};
for (const d of DOSSIERS) { const e = data.entries[d.id]; if (e?.time) { const b = band(e.time)[2]; bands[b] = (bands[b] || 0) + 1; } }
console.log('Light: ' + Object.entries(bands).map(([b, n]) => `${b} ${n}`).join(', '));
console.log(`Entries: ${Object.keys(data.entries).length} of ${DOSSIERS.length} dossiers; places: ${Object.keys(placeOf).length}`);
if (problems.length) { console.error('\nProblems:\n  ' + problems.join('\n  ')); process.exit(1); }
console.log('OK');
if (process.argv.includes('--check')) process.exit(0);

// ---------------------------------------------------------------- markdown

// Fenced blocks do not wrap on a phone, so prompts are hard-wrapped; the line
// breaks are harmless when pasted into an image generator.
const wrap = (text, width = 72) => text.split('\n').map(par => {
  const lines = []; let line = '';
  for (const word of par.split(' ')) {
    if (line && (line + ' ' + word).length > width) { lines.push(line); line = word; } else line = line ? line + ' ' + word : word;
  }
  lines.push(line);
  return lines.join('\n');
}).join('\n');
const fence = text => '```\n' + wrap(text) + '\n```';

const out = [];
const N = DOSSIERS.length;
out.push(`# Surveillance images: generation brief

Built by \`node docs/art/surveillance/build-brief.mjs\` from the game text and \`docs/art/surveillance/brief-data.json\`. Edit the JSON, not this file.

The surveillance team files two prints on each claim: a **street photograph** (the circled middle frame of a contact strip; the game crops the neighbouring frames from the same image) and an **aerial reconnaissance photograph** (a vertical frame from an aircraft). Each claim needs both kinds for both outcomes: **supports** (filed when the claim as written is true) and **disputes** (filed when it is false).

**${N} claims × 2 outcomes × 2 kinds = ${N * 4} images.** The player taps a print to see it full screen, so a subject can be small in a wide frame, but it must be readable at full screen.

## Workflow

1. Work sector by sector. Do the original 60 claims (marked ★, listed first in each sector) before the 60 added ones.
2. **Street, first image:** paste the entry’s *Street 1* prompt into the generator. It produces the **supports** version.
3. **Street, second image:** give the generator that first image to edit (image-to-image / edit mode) with the *Street 2* instruction. It produces the **disputes** version. Do not generate the second image from scratch: the pair must share viewpoint, building, light, weather and framing, and differ only in the telling detail.
4. **Aerial:** the same, with *Aerial 1* (supports, full prompt) and *Aerial 2* (disputes, edit).
5. Check each pair side by side: everything identical except the detail; the detail readable full screen; no legible text, insignia or modern objects; nobody looking at the camera; in aerials north up, shadows falling towards the top, an irregular street plan, the target inside the central 70%.
6. Save the masters, about **2000 px on the long side** (street 3:2, e.g. 2000 × 1333; aerial 1:1, 2000 × 2000), in \`docs/art/surveillance/source/\` as \`<id>-supports-street.jpg\`, \`<id>-disputes-street.jpg\`, \`<id>-supports-aerial.jpg\`, \`<id>-disputes-aerial.jpg\` (png or webp also fine). No side frames are needed.
7. Run \`python3 scripts/surveillance-art.py\`. It writes the game prints to \`src/station/art/surveillance/\`.
8. The circle on each aerial is not at a fixed spot: its position is recorded per image afterwards. Just make sure the target is clear.

**Generate clean.** Ask for a clean, sharp black-and-white photograph and nothing else: no grain, no film or vintage effects, no vignette, no blown highlights, no borders, film edges or text. The processing script adds the darkroom tone curve, uneven exposure, vignette and softening, and the browser lays grain over the print. Everything “old” about the look comes from there.

**Style references.** Two approved samples were judged close to right: a street frame looking across the law school courtyard into a panelled courtroom, and an aerial of the teachers’ college forecourt. Keep that look (real stone, period interiors seen through glass, plausible scale from the air) but make the street frames *less composed* (hurried, tilted, partly blocked, as below) and the aerials *less regular and less sharp* (irregular historic street plan rather than a 45° grid, detail softened by altitude, north up with shadows falling north). The two samples are references only: generate those claims like every other entry, and let the new pairs replace the sample files in \`source/\`.

**Caption language.** The prompts below rewrite the photographers’ grease-pencil shorthand into plain visual description. Things a camera cannot see (what papers say, names, sounds, intentions) are left out, and events indoors are shown from outside, through windows, open doors or across a yard.
`);

out.push(`## Style prefixes

These open every full prompt below (already included there).

**Street**

${fence(STREET_PREFIX)}

**Aerial**

${fence(AERIAL_PREFIX)}

## Edit instructions

The second image of each pair is made by editing the first. The entries give the filled-in text; the templates are:

${fence(streetEdit('<supports detail>', '<disputes detail>'))}

${fence(aerialEdit('<supports target>', '<disputes target>'))}

## Camera positions for street photographs

Each claim’s street pair has one vantage. They are spread across the claims so that no vantage dominates and neighbouring entries differ. Every street prompt also asks for the hurried, handheld feel: slight tilt, imperfect framing, something partly blocking one edge, nobody looking at the camera.

| Vantage | Claims | What the frame shows |
|---|---|---|
${Object.entries(VANTAGES).map(([k, v]) => `| ${v.name} | ${counts[k]} | ${v.text('…').replace(/\|/g, '/')} |`).join('\n')}

## Light and weather

November in Central Europe: light about 07:30, sunset about 16:20, dark by 16:45. Each street pair is set at one time (normally the time on the supports caption) and both images share it. The entry says which light that gives and notes the disputes caption’s time where it differs.

| Time | Light |
|---|---|
| before 07:15 | ${LIGHT[0][3]} |
| 07:15–09:00 | ${LIGHT[1][3]} |
| 09:00–14:00 | ${LIGHT[2][3]} |
| 14:00–15:45 | ${LIGHT[3][3]} |
| 15:45–16:45 | ${LIGHT[4][3]} |
| after 16:45 | ${LIGHT[5][3]} |

Weather throughout: overcast and damp, sometimes drizzle or fog, wet cobbles, coal smoke. Each prompt names one of these.

**All aerials** are flown between 10:30 and 13:30 whatever the caption says: low November sun from the south, shadows falling north, **north at the top of every frame**, an irregular historic street plan.
`);

out.push(`## Location bible

Recurring places in each sector, fixed so that every image of a place looks like the same place. Entries refer to them by label. Each full prompt repeats the description.
`);
for (const s of SECTORS) {
  out.push(`### ${s.name}\n\n*${s.description}*\n`);
  for (const p of data.places[s.id]) out.push(`- **${p.label} · ${p.name}.** ${p.look} *From above:* ${p.above}.`);
  out.push('');
}

let w = 0;
for (const s of SECTORS) {
  out.push(`## ${s.name}\n`);
  for (const d of DOSSIERS.filter(x => x.sectorId === s.id)) {
    const e = data.entries[d.id];
    const c = copy[d.id].photograph;
    const p = placeOf[e.place], ap = placeOf[e.aerial.place];
    const [, , bandName, bandText] = band(e.time);
    const tFor = frameTime(c.for[1]), tAgainst = frameTime(c.against[1]);
    const weather = e.weather || WEATHER[w++ % WEATHER.length];
    const vantage = VANTAGES[e.vantage].text(e.where);
    let timing = `${e.time}, ${bandName}.`;
    if (tFor !== e.time || tAgainst !== e.time) {
      timing += ` Captions: supports ${tFor}, disputes ${tAgainst}`;
      timing += band(tAgainst) !== band(e.time) || band(tFor) !== band(e.time) ? `; both images use ${e.time} so the pair matches.` : '.';
    }
    const street1 = [
      STREET_PREFIX,
      `Place: ${p.name}. ${p.look}`,
      `Camera: ${vantage}`,
      `Light: November, about ${e.time}, ${bandText}. ${weather}`,
      `Scene: ${e.scene}`,
      `In this frame: ${e.supports}.`,
      STREET_AVOID,
    ].join('\n\n');
    const aerial1 = [
      AERIAL_PREFIX,
      `Area: ${ap.name}: ${ap.above}. ${e.aerial.scene}`,
      `Target: ${e.aerial.supports}.`,
      AERIAL_TARGET,
      AERIAL_AVOID,
    ].join('\n\n');
    out.push(`### ${d.extra ? '' : '★ '}${d.title} · \`${d.id}\`

**Claim:** ${d.claim}
**Place:** ${p.label} (street) · ${ap.label} (aerial)
**Vantage:** ${VANTAGES[e.vantage].name}, ${e.where}
**Light:** ${timing}${e.note ? `\n**Note:** ${e.note}` : ''}

**Street 1 — supports, full prompt** → \`${d.id}-supports-street\`

${fence(street1)}

**Street 2 — disputes, edit Street 1** → \`${d.id}-disputes-street\`

${fence(streetEdit(e.supports, e.disputes))}

**Aerial 1 — supports, full prompt** → \`${d.id}-supports-aerial\`

${fence(aerial1)}

**Aerial 2 — disputes, edit Aerial 1** → \`${d.id}-disputes-aerial\`

${fence(aerialEdit(e.aerial.supports, e.aerial.disputes))}
`);
  }
}

writeFileSync(OUT, out.join('\n'));
console.log(`written ${OUT}`);
