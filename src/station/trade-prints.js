// Frontal trade devices for the meeting header. All six share the same baseline and inks.
const devices = {
  // Court typewriter
  folio: `<path d="M23 22h42v5l7 13H16l7-13zM26 18V5h35v13h5v4H21v-4z"/>
    <path class="cut" d="M29 8h29v9H29zM24 29h38v2H24zM21 34h44v2H21z"/>
    <path class="accent" d="M33 11h20v2H33zM33 38h20v2H33z"/>`,
  // Pay ledger with columns of figures
  rook: `<path d="M13 8h23l7 3 7-3h23v32H50l-7 3-7-3H13z"/>
    <path class="cut" d="M16 11h20l5 2v25l-5-2H16zM45 13l5-2h20v25H50l-5 2z"/>
    <path class="line" d="M19 17h18m-18 6h18m-18 6h18m-9-15v19m22-16h16m-16 6h16m-16 6h16"/>
    <path class="accent" d="M55 10h5v14l-2.5-2-2.5 2z"/>`,
  // Tailor’s shears
  seam: `<path fill-rule="evenodd" d="M39 24 14 9l30 10 17-8c9-5 16 5 8 11-3 2-7 2-12 0l-9 3 10 4c8-4 16 1 14 8-2 8-13 8-17 0l-11-9-31 8zM59 16c-3 3 3 6 7 3 4-3-2-7-7-3zM60 32c-3 2 0 8 4 7 5-2 0-8-4-7z"/>
    <circle class="accent" cx="44" cy="24" r="2.5"/>`,
  // Electrical meter
  moth: `<path d="M22 8h42v31H22z"/><path class="cut" d="M25 11h36v16H25z"/>
    <path class="line" d="M29 22q14-16 28 0m-25-3 2 2m9-7v4m10-1-2 3"/>
    <path class="accent" d="m41 24 11-10-7 12z"/><circle class="cut" cx="31" cy="33" r="2"/><circle class="cut" cx="55" cy="33" r="2"/>
    <path class="line" d="M31 34q-7 14-18 3m42-3q8 13 18 2"/>`,
  // Interpreter’s headset
  linnet: `<path d="M23 29v-6a20 20 0 0 1 40 0v6h-5v-6a15 15 0 0 0-30 0v6zM20 23h5v14h-5zM61 23h5v14h-5zM26 21h7v18h-7zM53 21h7v18h-7z"/>
    <path class="line" d="M62 37v3q0 4-8 4H44"/><path class="accent" d="M29 23h2v14h-2zM55 23h2v14h-2z"/>`,
  // Carriage shop wheelset
  wick: `<g fill="none" stroke="currentColor"><circle cx="43" cy="23" r="18" stroke-width="4"/><path stroke-width="3" d="M43 6v34M26 23h34M31 11l24 24m0-24L31 35"/></g>
    <circle cx="43" cy="23" r="6"/><circle class="accent" cx="43" cy="23" r="3"/><path d="M16 42h54v2H16z"/>`,
};

export function tradePrint(id) {
  if (!devices[id]) return '';
  return `<svg class="trade-print" viewBox="0 0 86 48" fill="currentColor" aria-hidden="true" focusable="false">${devices[id]}</svg>`;
}
