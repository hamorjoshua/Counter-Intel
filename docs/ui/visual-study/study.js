// The four study pages share a masthead and the same desk controls.
const icons = {
  gate: '<path d="M2 8h20v14h-5v-6a5 5 0 0 0-10 0v6H2zM1 6h22v2H1zM3 4h2v2H3zm4 0h2v2H7zm8 0h2v2h-2zm4 0h2v2h-2zM10 3h4v3h-4z"/><path fill="none" stroke="currentColor" d="M1 22h22M12 1v2"/>',
  city: '<path d="m2 5 6-2 8 3 6-3v16l-6 3-8-3-6 2zM8 3v16M16 6v16"/>',
  files: '<path d="M2 6h8l2 2h10v12H2zM4 6V4h7l2 2h7v2"/>',
  agents: '<path d="m4 9 3-1 1-6 4 2 4-2 2 6 3 1-4 2H7z"/><path d="M7 12c0 7 10 7 10 0M2 22c0-4 4-6 7-6l3 5 3-5c4 0 7 3 7 6z"/>',
  sheets: '<path d="M2 2h13v4M2 2v17h4M7 6h14v16H7zM10 10h8M10 13h8M10 16h6"/>',
};
for (const slot of document.querySelectorAll('[data-icon]')) {
  const icon = slot.dataset.icon;
  const paint = icon === 'gate' ? 'fill="currentColor"' : 'fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"';
  slot.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true" ' + paint + '>' + icons[icon] + '</svg>';
}

const params = new URLSearchParams(location.search);
const screen = document.querySelector('.screen').dataset.screen;
const coachJacket = 'jacket.html?file=rear-coach';
const southStation = screen === 'index' && params.get('sector') === 'terminus';
const coach = screen === 'comparison' || (screen === 'jacket' && params.get('file') === 'rear-coach');

if (southStation) {
  const oldPin = document.querySelector('.pin.selected');
  oldPin.classList.remove('selected');
  oldPin.removeAttribute('aria-current');
  const pin = document.querySelector('[data-sector="terminus"]');
  pin.classList.add('selected');
  pin.setAttribute('aria-current', 'location');
  document.querySelector('#district-label').textContent = 'VI   SOUTH STATION';
  document.querySelector('#district-name').textContent = 'The railway terminus';
  document.querySelector('#district-report').textContent = 'Beds in the rear coach';
  document.querySelector('#district-source').textContent = 'WICK · Movement';
  document.querySelector('#district-deadline').textContent = 'File by 21 Nov';
  document.querySelector('#district-file').href = coachJacket;
}

if (coach || southStation) {
  document.querySelector('[data-file-link]').href = coachJacket;
}

if (screen === 'jacket') {
  if (coach) {
    document.title = 'Beds in the rear coach · Veyr station';
    document.querySelector('#sector-tab').textContent = 'SOUTH STATION';
    document.querySelector('#file-title').textContent = 'Beds in the rear coach';
    document.querySelector('#file-ref').textContent = 'R-004  /  MOVEMENT';
    document.querySelector('#claim').textContent = 'The eastern service will return a group of hospital internees by the south line.';
    document.querySelector('#source-name').textContent = 'WICK';
    document.querySelector('#jacket-art').src = 'art/brackets.webp';
    document.querySelector('#evidence-link').href = 'comparison.html';
  }
  // This review specimen demonstrates filing locally. Reload to try the sheet again.
  const form = document.querySelector('.action-form');
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const values = new FormData(form);
    for (const field of form.querySelectorAll('fieldset')) field.disabled = true;
    form.querySelector('.disposal').hidden = true;
    form.querySelector('output').textContent = [event.submitter.value, values.get('judgment'), values.get('grade')].join(' · ');
  });
}
