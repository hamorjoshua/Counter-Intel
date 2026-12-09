// Station markers use solid silhouettes with counters cut out at a 20-unit size.
const marks = {
  landmark: 'M1 8 10 2l9 6v1H1z M3 16h14v2H3z M4 10h3v5H4z M9 10h2v5H9z M13 10h3v5h-3z',
  register: 'M2 2h13v2h3v3h-3v2h3v3h-3v5H2z M4 4v11h1V4z M7 5v2h6V5z M7 10v1h5v-1z',
  headquarters: 'M3 2h2v1h12l-3 4 3 4H5v5h4v2H1v-2h2z M6 5v1h6V5z',
  'file-text': 'M3 2h11l3 3v13H3z M6 6v2h6V6z M6 10v1h8v-1z M6 13v1h6v-1z',
  'users-round': 'M11 2a3 3 0 1 1 0 6 3 3 0 0 1 0-6z M4 5a2 2 0 1 1 0 4 2 2 0 0 1 0-4z M1 15v-3l3-2 2 1-1 4z M7 17v-5l4-3 5 3 2 5z',
  radio: 'M2 4h16v12H2z M4 6l6 5 6-5z M4 8v6h12V8l-6 5z',
  'book-open': 'M1 3h5l4 2 4-2h5v13h-5l-4 2-4-2H1z M3 5v9h3l3 1V7L6 5z M11 7v8l3-1h3V5h-3z',
  layers: 'M2 5h6l2 2h8v9H2z M4 2h6l2 2h5v1h-6L9 4H4z',
  archive: 'M2 3h16v4H2z M3 8h14v9H3z M7 10v2h6v-2z',
  'clipboard-list': 'M4 4h3V2h6v2h3v14H4z M7 8v1h6V8z M7 12v1h6v-1z',
  'file-search': 'M3 2h11v3H5v11h6v2H3z M14 6a4 4 0 1 1 0 8 4 4 0 0 1 0-8z M14 8a2 2 0 1 0 0 4 2 2 0 0 0 0-4z M16 14l1-1 3 4-1 1z',
  'clock-3': 'M10 1a9 9 0 1 1 0 18 9 9 0 0 1 0-18z M10 3a7 7 0 1 0 0 14 7 7 0 0 0 0-14z M9 5h2v5h4v2H9z',
  'arrow-right': 'M2 9h11l-3-4h2l6 5-6 5h-2l3-4H2z',
  'arrow-left': 'M18 9H7l3-4H8l-6 5 6 5h2l-3-4h11z',
  'arrow-up-right': 'M5 4h11v11h-2V8l-9 9-2-2 9-9H5z',
  'chevron-right': 'M6 3h3l7 7-7 7H6l7-7z',
  'skip-forward': 'M3 3l10 7-10 7z M15 3h2v14h-2z',
  'triangle-alert': 'M10 1l9 17H1z M9 7v5h2V7z M9 14v2h2v-2z',
  credit: 'M2 10l5 2L17 3l1 2L8 17H6z',
  doubt: 'M3 9h14v3H3z',
  record: 'M3 2h14v16H3z M5 4v12h10V4z M7 7h6v1H7z M7 10h6v1H7z',
  carbon: 'M2 5h2v11h10v2H2z M6 2h12v12H6z M8 4v8h8V4z',
  camera: 'M2 6h4l2-2h4l2 2h4v11H2z M10 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z M10 10a2 2 0 1 1 0 4 2 2 0 0 1 0-4z',
  wire: 'M1 4h18v12H1z M3 6v8h14V6z M4 10h3l2-3 2 4 1-2h4v2h-3l-2 3-2-4-1 2H4z',
};

export function icon(name) {
  return `<svg viewBox="0 0 20 20" width="20" height="20" fill="currentColor" aria-hidden="true" focusable="false"><path fill-rule="evenodd" d="${marks[name]}"/></svg>`;
}
