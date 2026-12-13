import { escape } from '../casefile/paper.js';
import { dateOf } from '../filing-deadline.js';
import './press.css';

const wheel = `<svg aria-hidden="true" viewBox="0 0 100 96" fill="none" stroke="currentColor">
  <circle cx="50" cy="43" r="38" stroke-width="3"/><circle cx="50" cy="43" r="34"/>
  ${Array.from({length:16},(_,i)=>`<g transform="rotate(${i*22.5} 50 43)"><path d="M50 43L43 7L57 7Z"/><circle cx="50" cy="5" r="4" fill="currentColor"/></g>`).join('')}
  <path stroke-width="4" d="M27 92L50 43L73 92M6 92H94"/><circle cx="50" cy="43" r="6" fill="currentColor"/>
</svg>`;

function masthead(p,brand,start) {
  return `<span class="mast"><span>${brand.line}</span><b>${brand.name}</b></span>
    <span class="dateline"><span>№ ${p.day}</span>${dateOf(start+p.day-1)}<span>Daily</span></span>`;
}

export function pressRack(w,brands) {
  const day = Math.min(w.day,7);
  const copies = w.papers.filter(p=>p.issue && p.day===day);
  return `<section class="press-rack" aria-label="Newspapers">
    ${copies.map(p=>{
      const brand = brands[p.issue.index];
      return `<a class="newsprint ${brand.style}" href="#press/${p.id}" aria-label="Read ${brand.name} · ${dateOf(w.start+day-1)}">
        ${masthead(p,brand,w.start)}
        <span class="front">${brand.style==='post'?wheel:''}<b>${escape(p.title)}</b>
          <span>${escape(p.text)}</span></span></a>`;
    }).join('')}</section>
    <a class="press-index-link" href="#press/archive">Browse back issues</a>`;
}

function backIssues(w,brands) {
  const earlier = w.papers.filter(p=>p.issue && p.day<Math.min(w.day,7));
  const days = [...new Set(earlier.map(p=>p.day))].sort((a,b)=>b-a);
  return `<div class="press-reader press-index">
    <nav><a href="#station">← Desk</a></nav>
    <h1>Back issues</h1>
    ${days.length ? days.map(day=>`<section>
      <h2>${dateOf(w.start+day-1)}</h2>
      <div class="press-index-row">${earlier.filter(p=>p.day===day).map(p=>{
        const brand = brands[p.issue.index];
        return `<a class="newsprint ${brand.style}" href="#press/${p.id}">
          <b>${brand.name}</b>${escape(p.title)}</a>`;
      }).join('')}</div></section>`).join('') : '<p>Today’s papers will appear here tomorrow.</p>'}
  </div>`;
}

export function readPress(w,brands,id) {
  if (id==='archive') return backIssues(w,brands);
  const copies = w.papers.filter(p=>p.issue);
  const p = copies.find(p=>String(p.id)===id);
  const brand = brands[p.issue.index];
  const section = (n,label) => {
    const other = copies.find(copy=>copy.day===p.day+n && copy.issue.index===p.issue.index);
    return other ? `<a href="#press/${other.id}">${label}</a>` : '';
  };
  return `<div class="press-reader"><h1 class="sr-only">${brand.name} · ${dateOf(w.start+p.day-1)}</h1>
    <nav aria-label="Editions">${section(-1,'← Earlier')}<a href="#station">Desk</a><a href="#reports">Register</a>${section(1,'Later →')}</nav>
    ${editionPage(w,p,brand)}
    <nav aria-label="Other papers">${copies.filter(other=>other.day===p.day && other!==p).map(other=>
      `<a href="#press/${other.id}">${brands[other.issue.index].name}</a>`).join('')}<a href="#press/archive">Browse back issues</a></nav></div>`;
}

// Display ads rotate with the issue, independently of the investigation.
const adverts = [
  ['Heller', 'Hot coffee', 'Market Arcade', `
    <ellipse cx="49" cy="64" rx="44" ry="6"/>
    <path d="M74 30Q99 23 90 39Q86 47 70 49L72 44Q85 42 85 34H74Z M14 26H78Q76 64 46 64Q16 64 14 26Z" fill="currentColor"/>
    <path d="M19 31Q23 52 35 54M23 31Q26 48 38 51" stroke="var(--stock)"/>
    <ellipse cx="46" cy="26" rx="32" ry="4" fill="var(--stock)"/>
    <path d="M32 21C43 13 19 12 36 4M46 20C60 10 37 13 49 2M60 21C70 15 54 13 63 7"/>`],
  ['Moser', 'Fine watches', 'Repairs on site', `
    <circle cx="50" cy="9" r="7"/><path d="M45 15H55" stroke-width="6"/>
    <circle cx="50" cy="43" r="27" stroke-width="4"/><circle cx="50" cy="43" r="23"/>
    <circle cx="50" cy="43" r="20" stroke-dasharray="1.5 8.97" stroke-width="4"/>
    <path d="M38 36L50 43L64 33" stroke-width="3"/><circle cx="50" cy="43" r="2"/>`],
  ['Vox', 'Valve radios', 'Pay by the week', `
    <path d="M13 62V67M86 62V67" stroke-width="7"/>
    <rect x="6" y="9" width="88" height="53" rx="7" stroke-width="4"/>
    <rect x="12" y="15" width="76" height="27" rx="3" fill="currentColor"/>
    <path d="M16 20H84M16 25H84M16 30H84M16 35H84" stroke="var(--stock)"/>
    <circle cx="20" cy="52" r="6" fill="currentColor"/><circle cx="80" cy="52" r="6" fill="currentColor"/>
    <path d="M31 48H69V56H31Z M35 51H66" stroke-dasharray="95 1 1 2"/>`],
  ['Empress', 'Winter rides', 'At the fair', null],
];

function displayAd(p) {
  const [name,product,line,art] = adverts[(p.day-1+3*p.issue.index)%adverts.length];
  const cut = art ? `<svg aria-hidden="true" viewBox="0 0 100 74" fill="none" stroke="currentColor" stroke-width="2">${art}</svg>` : wheel;
  return `<aside class="display-ad" aria-label="Advertisement"><small>${product}</small>
    ${cut}<b>${name}</b><span>${line}</span></aside>`;
}

export function editionPage(w,p,brand) {
  const [label,copy] = p.issue.notice.split(' • ');
  return `<article class="newsprint ${brand.style}">${masthead(p,brand,w.start)}
    <div class="edition-grid ${p.day%2?'recto':'verso'}">
      <h2>${escape(p.title)}</h2>
      <div class="lead-copy">${displayAd(p)}${p.text.split('\n').map(paragraph=>`<p>${escape(paragraph)}</p>`).join('')}</div>
      <section class="local-copy">
        <aside class="press-notice"><b>${escape(label)}</b>${escape(copy || '')}</aside>
        <h3>${escape(p.issue.subhead)}</h3><p>${escape(p.issue.local)}</p>
      </section>
    </div>
    <footer>${brand.publisher}</footer></article>`;
}
