import { escape } from '../casefile/paper.js';
import { dateOf } from '../filing-deadline.js';
import { pack } from '../current-city.js';
import './press.css';

// A front page is a fixed object: it scales with its width and never reflows.
// Each paper supplies a column grid, a stack layout and a pool of standing
// matter (ads, briefs, tables). The day's issue fills the lead, second story
// and notice; standing matter rotates by day so a page is the same on reload.

const wheel = `<svg aria-hidden="true" viewBox="0 0 100 96" fill="none" stroke="currentColor">
  <circle cx="50" cy="43" r="38" stroke-width="3"/><circle cx="50" cy="43" r="34"/>
  ${Array.from({length:16},(_,i)=>`<g transform="rotate(${i*22.5} 50 43)"><path d="M50 43L43 7L57 7Z"/><circle cx="50" cy="5" r="4" fill="currentColor"/></g>`).join('')}
  <path stroke-width="4" d="M27 92L50 43L73 92M6 92H94"/><circle cx="50" cy="43" r="6" fill="currentColor"/>
</svg>`;
const cuts = {wheel};

const longDate = day => new Intl.DateTimeFormat('en-GB',{weekday:'long',day:'numeric',month:'long',year:'numeric',timeZone:'UTC'})
  .format(new Date(pack.epoch + day*86400000));
const roman = n => [[100,'C'],[90,'XC'],[50,'L'],[40,'XL'],[10,'X'],[9,'IX'],[5,'V'],[4,'IV'],[1,'I']].reduce((s,[v,r])=>{ while (n>=v) { s+=r; n-=v; } return s; },'');
const words = text => String(text).split(/\s+/).length;

// Take the n-th item of a kind for this day. Standing ads repeat; everything
// else steps through its pool so neighbouring days differ.
function standing(brand, day) {
  const used = {};
  return kind => {
    const pool = brand.matter?.[kind] ?? [];
    if (!pool.length) return null;
    const i = used[kind] = (used[kind] ?? -1) + 1;
    return pool[(kind==='ad' ? i : day*3 + i) % pool.length];
  };
}

function nameplate(p, brand, w) {
  const date = w.start + p.day - 1;
  const ears = (brand.ears ?? []).map((ear, i) => `<div class="ear ear-${i ? 'right' : 'left'}">${ear.map(line=>`<span>${escape(line)}</span>`).join('')}</div>`).join('');
  return `<header class="nameplate">${ears}
      <div class="flag"><span class="motto">${escape(brand.line)}</span><b>${escape(brand.name)}</b></div>
    </header>
    <div class="folio"><span>${brand.volume ? 'Vol. '+roman(brand.volume)+' · ' : ''}No. ${p.day}</span><span>${escape(longDate(date))}</span><span>${escape(brand.price ?? 'Daily')}</span></div>`;
}

function lead(p, brand, w, span, next) {
  const date = dateOf(w.start + p.day - 1).split(' ').slice(0,2).join(' ').toUpperCase();
  const paragraphs = [p.text, ...(p.issue.more ?? [])];
  const length = paragraphs.reduce((n,t)=>n+words(t),0);
  // Short copy sits in two legs beside a cut or brief; longer copy widens to the whole stack.
  const cols = Math.max(Math.min(2,span), Math.min(span, Math.round(length/45)));
  const inset = span - cols;
  const cut = brand.cut && cuts[brand.cut];
  return `<section class="story lead" style="--span:${span}">
      <header style="grid-column:span ${span}">${p.issue.kicker ? `<p class="kicker">${escape(p.issue.kicker)}</p>` : ''}
        <h2>${escape(p.title)}</h2>${(p.issue.decks ?? []).map(d=>`<p class="deck">${escape(d)}</p>`).join('')}</header>
      <div class="body" style="--cols:${cols};grid-column:span ${cols}">
        ${paragraphs.map((t,i)=>`<p>${i===0 && brand.dateline ? `<span class="dateline">${escape(brand.dateline.toUpperCase())}, ${escape(date)}.—</span>` : ''}${escape(t)}</p>`).join('')}</div>
      ${inset>0 ? `<div class="inset" style="grid-column:span ${inset}">${cut ? `<figure class="cut">${cut}<figcaption>${escape(brand.caption ?? '')}</figcaption></figure>` : items.brief(next('brief') ?? {head:'',text:''})}</div>` : ''}
    </section>`;
}

const items = {
  lead,
  second: p => `<section class="story second"><h3>${escape(p.issue.subhead)}</h3><p>${escape(p.issue.local)}</p></section>`,
  notice: p => `<aside class="notice">${escape(p.issue.notice)}</aside>`,
  brief: m => `<section class="story brief"><h4>${escape(m.head)}</h4><p>${escape(m.text)}</p></section>`,
  ad: m => `<aside class="ad"><b>${escape(m.head)}</b>${m.text ? `<span>${escape(m.text)}</span>` : ''}</aside>`,
  table: m => `<section class="table"><h4>${escape(m.head)}</h4><table>${m.rows.map(r=>`<tr>${r.map(c=>`<td>${escape(c)}</td>`).join('')}</tr>`).join('')}</table></section>`,
};

export function editionPage(w, p, brand) {
  const next = standing(brand, p.day);
  const stacks = (brand.layout ?? [{span:2,items:['lead']},{span:1,items:['second','notice']}]).map(stack => {
    const body = stack.items.map(kind => {
      if (kind==='lead') return lead(p, brand, w, stack.span, next);
      if (['second','notice'].includes(kind)) return items[kind](p);
      const m = next(kind);
      return m ? items[kind](m) : '';
    }).join('');
    return `<div class="stack" style="--span:${stack.span}">${body}</div>`;
  }).join('');
  return `<article class="newsprint ${brand.style}" lang="en" style="--columns:${brand.columns ?? 3}">
      ${nameplate(p, brand, w)}
      <div class="page-grid">${stacks}</div>
      <footer>${escape(brand.publisher)}</footer></article>`;
}

// The rack shows the same page folded: everything above the fold, nothing reset for a thumbnail.
export function pressRack(w, brands) {
  const day = Math.min(w.day, 7);
  const copies = w.papers.filter(p=>p.issue && p.day===day);
  return `<section class="press-rack" aria-label="Newspapers">
    ${copies.map(p=>{
      const brand = brands[p.issue.index];
      return `<a class="folded ${brand.style}" href="#press/${p.id}" aria-label="Read ${escape(brand.name)} · ${dateOf(w.start+day-1)}">
        <span class="fold-crop" aria-hidden="true">${editionPage(w,p,brand)}</span></a>`;
    }).join('')}</section>`;
}

export function readPress(w, brands, id) {
  const copies = w.papers.filter(p=>p.issue);
  const p = copies.find(p=>String(p.id)===id);
  const brand = brands[p.issue.index];
  const section = (n,label) => {
    const other = copies.find(copy=>copy.day===p.day+n && copy.issue.index===p.issue.index);
    return other ? `<a href="#press/${other.id}">${label}</a>` : '';
  };
  return `<div class="press-reader"><h1 class="sr-only">${escape(brand.name)} · ${dateOf(w.start+p.day-1)}</h1>
    <nav aria-label="Editions">${section(-1,'← Earlier')}<a href="#station">Desk</a><a href="#reports">Register</a>${section(1,'Later →')}</nav>
    <div class="sheet">${editionPage(w,p,brand)}</div>
    <nav aria-label="Other papers">${copies.filter(other=>other.day===p.day && other!==p).map(other=>
      `<a href="#press/${other.id}">${escape(brands[other.issue.index].name)}</a>`).join('')}</nav></div>`;
}
