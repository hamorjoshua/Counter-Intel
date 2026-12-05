import {canUndoFiling,FILING_UNDO_MS} from '../sim.js';
import {element, seedOf, typePapers} from '../casefile/paper.js';

const portraits = import.meta.glob('./art/{folio,rook,seam,moth,linnet,wick}.webp', {eager:true, import:'default', query:'?url'});
const prints = import.meta.glob('./art/prints/*.webp', {eager:true, import:'default', query:'?url'});

const photographs = import.meta.glob('./art/photographs/*.webp', {eager:true, import:'default', query:'?url'});

// Captions come from the authored personnel and evidence records.
export function photographicPrint(plate, caption, personnel = false) {
  const url = photographs['./art/photographs/'+plate+'.webp'];
  return `<figure class="photo-print ${personnel ? 'id-photo' : 'case-photo'}">
    <img src="${url}" alt="" width="${personnel ? 300 : 480}" height="${personnel ? 360 : 320}">
    <figcaption>${caption}</figcaption></figure>`;
}

export function illustration(name, className = '') {
  return `<img class="print ${className}" src="${prints['./art/prints/'+name+'.webp']}" alt="" draggable="false">`;
}

export function portrait(id) {
  return `<img class="portrait" src="${portraits['./art/'+id+'.webp']}" alt="" width="100" height="100">`;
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
export function presentStation({app,route,view}) {
  clearTimeout(receiptTimer);
  const main = app.querySelector('main');
  main.dataset.page = route.page;
  const title = main.querySelector('h1');
  const heading = title.closest('.file-heading') ?? title.parentElement;
  heading.classList.remove('sr-only');
  heading.classList.add('file-heading');

  typePapers(main, [
    '.field-report blockquote', '.return-sheet > p', '.welfare-minute > p', '.wire-message > p',
    '.claim-text', '.estimate-card > p', '.finding > p:first-of-type', '.handler-profile .panel-body > p',
  ].join(', '));
  // Keep the corrected transcript selectable. The cancelled typo is decorative.
  for (const statement of main.querySelectorAll('.field-report blockquote')) {
    const seed = seedOf(statement.textContent);
    const strikes = [...statement.querySelectorAll('.type-strike')].filter(el => /^[a-z]$/.test(el.textContent));
    if (strikes.length && seed % 4 === 0) {
      const correct = strikes[seed % strikes.length];
      const typo = element('span','cancelled-strike');
      typo.dataset.letter = correct.textContent === 'e' ? 'r' : 'e';
      typo.setAttribute('aria-hidden','true');
      correct.before(typo);
    }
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
      if (file.outcome) reading.querySelector('.claim-section').after(reading.querySelector('.finding'));
    }
  }
}
