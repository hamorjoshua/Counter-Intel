// Small letterpress cuts. The larger plates carry interior hatching; the
// narrow divider and corner ornaments have their own, simpler drawings.
const cuts = {
  dispatch: `
    <path fill="var(--sage)" d="M8 13h42l6 7-25 11z"/>
    <path d="M8 14v24h47V14L31 30zm3 3 18 14-18 4zm41 0v17l-17-4z" fill-rule="evenodd"/>
    <path class="cut-line" d="m11 37 15-8m10 0 16 8M4 41h42m-29 3h35"/>
    <path fill="var(--rust)" d="m30 24 5 2 1 5-5 3-5-3 1-5z"/>
    <path class="cut-line" d="M43 8h17m-13 3h15M6 19H1m6 4H3"/>`,
  ledger: `
    <path d="M6 8q12-4 25 3 13-7 26-3v30q-13-3-26 4-13-7-25-4z"/>
    <path fill="var(--cream)" d="M9 10q11-2 20 3v24q-10-5-20-3zm24 3q11-5 21-3v24q-11-1-21 3z"/>
    <path class="cut-line" d="m12 14 12 2m-12 3 12 2m-12 3 12 2m-12 3 9 2m16-15 14-2m-14 7 14-2m-14 7 14-2m-14 7 9-2M3 12v29q15-3 28 4 13-7 29-4V12"/>
    <path fill="var(--rust)" d="m43 10 5-1v14l-3-2-2 3z"/>`,
  identity: `
    <path fill="var(--sage)" d="M11 7h41v29H11z"/><path d="M6 11h51v29H6z"/>
    <path fill="var(--cream)" d="M9 14h45v23H9z"/>
    <path d="M12 33q1-6 7-7c-5-7-1-12 3-12s8 5 3 12q7 2 7 7z"/>
    <path class="cut-line" d="M35 18h15m-15 4h12m-12 4h14M8 43h41"/>
    <path fill="var(--rust)" d="m43 28 3 2 4-1-1 4 2 2-5 1-3 2-1-4-3-2 4-1z"/>`,
  wireless: `
    <path d="m30 12-9 28h7l3-9 4 9h7l-10-28z"/><circle cx="31" cy="10" r="3" fill="var(--rust)"/>
    <path fill="none" stroke="currentColor" stroke-width="2" d="M22 6q-5 6 1 12m16-12q5 6-1 12M17 3q-10 10 1 20M45 3q10 10-1 20M11 1q-13 14 1 27M51 1q13 14-1 27"/>
    <path class="cut-line" d="M11 42h41m-33 3h24"/><path stroke="var(--cream)" fill="none" d="m26 25 9 5-11 5m11-10-8 5 10 5"/>`,
  justice: `
    <path d="m30 7 3-3 3 3-2 3v24l8 4v3H22v-3l8-4V10L12 13 9 10l21-3zm4 0 21 3-3 3-18-3z"/>
    <path class="cut-line" d="m13 13-8 14h16zm39 0-8 14h16zM16 43h33"/>
    <path fill="var(--sage)" d="M3 27h20q-9 13-20 0zm39 0h20q-9 13-20 0z"/>
    <circle fill="var(--rust)" cx="32" cy="8" r="2"/>`,
  key: `
    <path fill-rule="evenodd" d="M8 13q6-9 15-4 8 4 5 13l25 10-2 5-5-2-2 5-5-2 2-5-16-7Q13 34 7 24q-4-6 1-11zm5 2q-5 7 1 10 7 4 10-4 2-6-4-7-4-2-7 1z"/>
    <path class="cut-line" d="m27 24 23 9M5 32l11 5m-8-2 5 3m10-6 12 5"/>
    <circle cx="18" cy="19" r="2" fill="var(--rust)"/>`,
};
const office = {
  layers:'dispatch','file-text':'dispatch','users-round':'identity',archive:'ledger',
  radio:'wireless','clipboard-list':'justice','file-search':'key',
};
export function officePrint(glyph) {
  const cut = cuts[office[glyph]];
  return cut ? `<svg class="office-cut" viewBox="0 0 64 48" aria-hidden="true">${cut}</svg>` : '';
}
