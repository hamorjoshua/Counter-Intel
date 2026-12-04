import {dateOf} from '../filing-deadline.js';
import {element} from '../casefile/paper.js';

const photos = import.meta.glob('./art/{folio,rook,seam,moth,linnet,wick}.webp', {eager:true, import:'default', query:'?url'});
export function portrait(id) {
  return `<img class="portrait" src="${photos['./art/'+id+'.webp']}" alt="" width="100" height="100">`;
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

export function playFileStamp() {
  if (audible) new Audio(new URL('../casefile/art/strike.wav',import.meta.url)).play().catch(() => {});
}

export function presentStation({app,route,view,absenceDay}) {
  const main = app.querySelector('main');
  main.dataset.page = route.page;
  const heading = main.querySelector('h1').parentElement;
  heading.classList.remove('sr-only');
  heading.classList.add('file-heading');
  if (route.page === 'agent') heading.insertAdjacentHTML('afterbegin',portrait(route.value));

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
      const result = file.decision.disposition === 'archive' ? 'Archived' :
        (file.decision.belief === 'credit' ? 'Credited' : 'Doubted')+' · '+(file.decision.disposition === 'send' ? 'Sent to HQ' : 'Held here');
      receipt.append(element('strong','receipt-mark',result));
      const next = view.reports.find(r => !r.decision);
      const link = element('a','text-link',next ? 'Next open file →' : 'Station desk →');
      link.href = next ? '#report/'+encodeURIComponent(next.id) : '#station';
      receipt.append(link);
      assessment.prepend(receipt);
      if (file.outcome) reading.querySelector('.claim-section').after(reading.querySelector('.finding'));
    }
  }

  if (route.page === 'hq' && view.hq.requirement) {
    const file = view.reports.find(r => r.id === view.hq.requirement.id);
    if (file) {
      const cable = element('section','hq-cable');
      cable.append(element('span','eyebrow','Incoming cable · Headquarters'),element('h2','','Assessment requested'));
      const request = element('a','text-link',file.id+' · '+file.title+' →');
      request.href = '#report/'+encodeURIComponent(file.id);
      cable.append(request);
      heading.after(cable);
    }
  }

  if (absenceDay === view.day) {
    const notice = element('p','return-notice','Papers brought forward to '+dateOf(view.day)+'.');
    notice.setAttribute('role','status');
    heading.before(notice);
  }
}
