import {canUndoFiling,FILING_UNDO_MS} from '../sim.js';
import {element} from '../casefile/paper.js';

const portraits = import.meta.glob('./art/*.webp', {eager:true, import:'default', query:'?url'});
const prints = import.meta.glob('./art/prints/*.webp', {eager:true, import:'default', query:'?url'});
const plaques = import.meta.glob('./art/plaques/*.webp', {eager:true, import:'default', query:'?url'});

const photographs = import.meta.glob('./art/photographs/*.webp', {eager:true, import:'default', query:'?url'});

// Captions come from the authored personnel and evidence records.
export function photographicPrint(plate, caption, personnel = false) {
  const url = photographs['./art/photographs/'+plate+'.webp'];
  if (!url) return '';
  return `<figure class="photo-print ${personnel ? 'id-photo' : 'case-photo'}">
    <img src="${url}" alt="" decoding="sync" width="${personnel ? 300 : 480}" height="${personnel ? 360 : 320}">
    ${caption ? '<figcaption>'+caption+'</figcaption>' : ''}</figure>`;
}

// Surveillance prints are served from public/surveillance and fetched as they are filed, not on install.
// Absolute, because a url() in a custom property resolves against the stylesheet that uses it.
export function surveillancePrint(print, kind, supports, plate) {
  if (['winter-baths','winter-gate'].includes(plate)) return new URL('surveillance/'+plate+'.webp',document.baseURI).href;
  if (!print) return null;
  return new URL(`surveillance/${print.id}-${supports !== print.flip ? 'supports' : 'disputes'}-${kind}.webp`, document.baseURI).href;
}

export function illustration(name, className = '') {
  return `<img class="print ${className}" src="${prints['./art/prints/'+name+'.webp']}" alt="" decoding="sync" draggable="false">`;
}

// Illustrations painted onto the enamel header plaques of the sector and agent pages.
export function plaqueArt(name, className = '', label = '') {
  if (!plaques['./art/plaques/'+name+'.webp']) return `<span>${label}</span>`;
  return `<img class="plaque-art ${className}" src="${plaques['./art/plaques/'+name+'.webp']}" alt="" decoding="async" draggable="false">`;
}

export function portrait(id) {
  return `<img class="portrait" src="${portraits['./art/'+id+'.webp']}" alt="" decoding="sync" width="100" height="100">`;
}

const soundKey = 'counterintel-stamp-sound';
let audible = false;
try { audible = localStorage.getItem(soundKey) === 'on'; } catch {}

export function soundControl() {
  return `<button class="button sound-toggle" type="button" data-action="sound" aria-pressed="${audible}">Stamp sound · ${audible ? 'On' : 'Off'}</button>`;
}

export function toggleSound(button) {
  audible = !audible;
  button.textContent = 'Stamp sound · '+(audible ? 'On' : 'Off');
  button.setAttribute('aria-pressed', String(audible));
  try { localStorage.setItem(soundKey, audible ? 'on' : 'off'); } catch {}
  if (audible) playFileStamp();
}

export function playFileStamp(disposition) {
  if (!audible) return;
  const sample = disposition === 'send'
    ? new URL('./art/cable-strike.wav', import.meta.url)
    : new URL('../casefile/art/strike.wav', import.meta.url);
  new Audio(sample).play().catch(() => {});
}

let receiptTimer;
const filingBarSize = new ResizeObserver(([entry]) => {
  document.documentElement.style.setProperty('--filing-bar-height',entry.target.getBoundingClientRect().height+'px');
});
const standalone = matchMedia('(display-mode: standalone)');
const phoneLayout = matchMedia('(max-width: 760px)');
function placeFilingBar() {
  const installed = standalone.matches || navigator.standalone === true;
  document.documentElement.classList.toggle('installed-station', installed);
  const app = document.getElementById('app');
  const assessment = app.querySelector('#assessment');
  const bar = app.querySelector('.filing-dock,.filing-receipt');
  if (!assessment || !bar) return;
  if (installed && phoneLayout.matches) app.append(bar);
  else if (bar.parentElement !== assessment) assessment.prepend(bar);
}
standalone.addEventListener('change', placeFilingBar);
phoneLayout.addEventListener('change', placeFilingBar);
placeFilingBar();

export function presentStation({app,route,view}) {
  clearTimeout(receiptTimer);
  filingBarSize.disconnect();
  document.documentElement.style.removeProperty('--filing-bar-height');
  const main = app.querySelector('main');
  main.dataset.page = route.page;
  // Touch browsers can defer :active until after the finger lifts.
  for (const key of app.querySelectorAll('.mechanical-key:not(:disabled), .crt-key, .dispatch-key:enabled')) {
    key.onpointerdown = event => {
      if (!event.isPrimary || event.button !== 0) return;
      key.classList.remove('afterglow');
      key.classList.add('is-down');
    };
    key.onpointerup = key.onpointercancel = key.onpointerleave = event => {
      if (event.isPrimary) key.classList.remove('is-down');
    };
  }
  // Enter normally clicks on keydown and repeats. Activate once on release, like Space.
  for (const key of main.querySelectorAll('.crt-key, .dispatch-key:enabled')) {
    key.onkeydown = event => {
      if (event.key === 'Enter' || event.key === ' ') key.classList.remove('afterglow');
      if (event.key !== 'Enter') return;
      event.preventDefault();
      if (!event.repeat) key.classList.add('enter-down');
    };
    key.onkeyup = event => {
      if (event.key === 'Enter' && key.classList.contains('enter-down')) {
        key.classList.remove('enter-down');
        key.click();
      }
    };
    key.onblur = () => key.classList.remove('enter-down');
  }
  const title = main.querySelector('h1');
  // Pages whose title is for screen readers only keep it hidden.
  if (!title.classList.contains('sr-only')) {
    const heading = title.closest('.file-heading') ?? title.parentElement;
    heading.classList.remove('sr-only');
    heading.classList.add('file-heading');
  }

  if (route.page === 'report') {
    const file = view.reports.find(r => r.id === route.value);
    const assessment = main.querySelector('#assessment');
    const reading = main.querySelector('article');
    const spread = element('div','file-spread');
    reading.before(spread);
    spread.append(reading,assessment);
    if (file.decision) {
      const receipt = element('div','filing-receipt');
      receipt.setAttribute('aria-label','Filed assessment');
      const mark = element('strong','receipt-mark');
      if (file.decision.disposition === 'archive') mark.textContent = 'Archived';
      else if (file.decision.disposition === 'hold') mark.textContent = 'Held at station';
      else {
        const belief = file.decision.belief === 'credit' ? 'Credited' : 'Doubted';
        mark.append(belief+' · ',element('span','receipt-destination','Sent to HQ'));
      }
      receipt.append(mark);
      const next = view.reports.find(r => !r.decision);
      const link = element('a','text-link',next ? 'Next file →' : 'Station desk →');
      link.href = next ? '#report/'+encodeURIComponent(next.id) : '#station';
      const now = Date.now();
      if (canUndoFiling(file.decision, view.day, now)) {
        const undo = element('button','undo-filing','Undo');
        undo.type = 'button';
        undo.style.setProperty('--undo-duration',FILING_UNDO_MS+'ms');
        undo.style.setProperty('--undo-offset',(file.decision.enteredAt-now)+'ms');
        Object.assign(undo.dataset,{action:'undo-filing',value:file.id,enteredAt:file.decision.enteredAt});
        undo.setAttribute('aria-label','Undo filing '+file.id);
        receipt.append(undo);
        receiptTimer = setTimeout(() => {
          if (undo === document.activeElement) link.focus({preventScroll:true});
          undo.remove();
        }, file.decision.enteredAt + FILING_UNDO_MS - now);
      }
      receipt.append(link);
      assessment.prepend(receipt);
      if (file.outcome) reading.querySelector('.claim-form,.claim-section').after(reading.querySelector('.finding'));
    }
    const bar = assessment.querySelector('.filing-dock,.filing-receipt');
    if (bar) {
      placeFilingBar();
      filingBarSize.observe(bar, {box:'border-box'});
    }
  }
}
