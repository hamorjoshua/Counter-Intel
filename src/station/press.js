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
function standing(brand, {day,issue}) {
  const used = {};
  return kind => {
    const pool = brand.matter?.[kind] ?? [];
    if (!pool.length) return null;
    const i = used[kind] = (used[kind] ?? -1) + 1;
    // Old cuttings refer to page positions. Keep their original rotation.
    const oldSize = !issue.more && brand.legacyCounts?.[kind];
    if (oldSize) return pool[(day*3 + i) % oldSize];
    const slots = brand.layout.flatMap(stack=>stack.items).filter(item=>item===kind).length;
    return pool[(kind==='ad' ? i : (day-1)*slots + i) % pool.length];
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

function lead(p, brand, w, span, next, mark) {
  const date = dateOf(w.start + p.day - 1).split(' ').slice(0,2).join(' ').toUpperCase();
  const paragraphs = [...p.text.split('\n'), ...(p.issue.more ?? [])];
  const length = paragraphs.reduce((n,t)=>n+words(t),0);
  // Short copy sits in two legs beside a cut or brief; longer copy widens to the whole stack.
  const cols = Math.max(Math.min(2,span), Math.min(span, Math.round(length/45)));
  const inset = span - cols;
  const cut = brand.cut && cuts[brand.cut];
  const header = `<header style="grid-column:span ${span}">${p.issue.kicker ? `<p class="kicker">${escape(p.issue.kicker)}</p>` : ''}
        <h2>${escape(p.title)}</h2>${(p.issue.decks ?? []).map(d=>`<p class="deck">${escape(d)}</p>`).join('')}</header>`;
  const body = `<div class="body lead-copy" style="--cols:${cols};grid-column:span ${cols}">
        ${paragraphs.map((t,i)=>`<p>${i===0 && brand.dateline ? `<span class="dateline">${escape(brand.dateline.toUpperCase())}, ${escape(date)}.—</span>` : ''}${escape(t)}</p>`).join('')}</div>`;
  // The clipping is cut round the headline and its legs, without the inset beside them.
  mark.piece('lead', cols, `<section class="story lead" style="--span:${cols}">${header.replace(`span ${span}`,`span ${cols}`)}${body}</section>`, p.title);
  const insetHtml = inset<=0 ? '' : cut ? `<figure class="cut">${cut}<figcaption>${escape(brand.caption ?? '')}</figcaption></figure>`
    : piece(mark, 'brief', inset, next('brief'));
  // Headline and legs both lift the lead; only the headline is a control, so nothing nests.
  return `<section class="story lead" style="--span:${span}">
      ${mark.attach(header,'lead',true)}${mark.attach(body,'lead',false)}
      ${inset>0 ? `<div class="inset" style="grid-column:span ${inset}">${insetHtml}</div>` : ''}
    </section>`;
}

// Render one standing or issue item, record it as a clippable piece and mark it on the page.
function piece(mark, kind, span, m) {
  if (!m) return '';
  const html = items[kind](m);
  const key = mark.piece(kind, span, html, m.head ?? m.issue?.subhead ?? '');
  return mark.attach(html, key, true);
}

const items = {
  lead,
  second: p => `<section class="story second local-copy"><h3>${escape(p.issue.subhead)}</h3><p>${escape(p.issue.local)}</p></section>`,
  notice: p => {
    const [label,copy] = p.issue.notice.split(' • ');
    return `<aside class="notice press-notice"><b>${escape(label)}</b>${escape(copy ?? '')}</aside>`;
  },
  brief: m => `<section class="story brief"><h4>${escape(m.head)}</h4><p>${escape(m.text)}</p></section>`,
  ad: m => `<aside class="ad"><b>${escape(m.head)}</b>${m.text ? `<span>${escape(m.text)}</span>` : ''}</aside>`,
  table: m => `<section class="table"><h4>${escape(m.head)}</h4><table>${m.rows.map(r=>`<tr>${r.map(c=>`<td>${escape(c)}</td>`).join('')}</tr>`).join('')}</table></section>`,
};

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

// A paper that already prints the wheel as its cut skips the Empress ad.
function displayAd(p, brand) {
  const pool = brand.cut==='wheel' ? adverts.filter(([,,,art])=>art) : adverts;
  const [name,product,line,art] = pool[(p.day-1+3*p.issue.index)%pool.length];
  const cut = art ? `<svg aria-hidden="true" viewBox="0 0 100 74" fill="none" stroke="currentColor" stroke-width="2">${art}</svg>` : wheel;
  return `<aside class="display-ad" aria-label="Advertisement"><small>${product}</small>
    ${cut}<b>${name}</b><span>${line}</span></aside>`;
}

// Compose the page and, alongside it, every article as a piece that can be cut out.
// Keys are stable for a given day and layout: lead, second, notice, display and
// kind-n for standing matter in the order it is set.
function compose(w, p, brand, lift=false) {
  const next = standing(brand, p);
  const pieces = {};
  const count = {};
  const mark = {
    piece(kind, span, html, label) {
      const key = ['lead','second','notice','display'].includes(kind) ? kind : kind+'-'+(count[kind] = (count[kind] ?? -1) + 1);
      pieces[key] = {key, span, html, label:String(label ?? '')};
      return key;
    },
    attach(html, key, control) {
      const label = pieces[key]?.label || key;
      // In the reader, a pencilled report number marks what has already been cut out.
      const reports = lift ? Object.entries(w.clips ?? {}).filter(([,clips]) => clips.includes(p.id+':'+key)).map(([r]) => r) : [];
      const mark = reports.length && control ? ` data-clipped="${escape(reports.join(' '))}"` : '';
      const extra = lift && control ? ` tabindex="0" role="button" aria-label="Lift article: ${escape(label)}${reports.length ? '. Clipped to '+escape(reports.join(', ')) : ''}"` : '';
      return html.replace(/^(\s*<[a-z0-9]+)/i, `$1 data-clip="${key}"${mark}${extra}`);
    },
  };
  const issue = {second:p, notice:p};
  const stacks = (brand.layout ?? [{span:2,items:['lead']},{span:1,items:['second','notice']}]).map(stack => {
    const body = stack.items.map(kind => {
      if (kind==='lead') return lead(p, brand, w, stack.span, next, mark);
      if (kind==='display') {
        const html = displayAd(p, brand);
        mark.piece('display', stack.span, html, 'Advertisement');
        return mark.attach(html, 'display', true);
      }
      if (issue[kind]) {
        const html = items[kind](p);
        mark.piece(kind, stack.span, html, kind==='second' ? p.issue.subhead : p.issue.notice.split(' • ')[0]);
        return mark.attach(html, kind, true);
      }
      return piece(mark, kind, stack.span, next(kind));
    }).join('');
    return `<div class="stack" style="--span:${stack.span}">${body}</div>`;
  }).join('');
  const html = `<article class="newsprint ${brand.style}${lift ? ' liftable' : ''}" lang="en" style="--columns:${brand.columns ?? 3}" data-paper="${p.id}">
      ${nameplate(p, brand, w)}
      <div class="page-grid">${stacks}</div>
      <footer>${escape(brand.publisher)}</footer></article>`;
  return {html, pieces};
}

export function editionPage(w, p, brand, {lift=false}={}) {
  return compose(w, p, brand, lift).html;
}

export { clipKey } from '../clips.js';

// A hand-cut edge: each side wanders a pixel or three, the same way for the same article.
function scissorEdge(seed) {
  let h = 2166136261;
  for (const ch of seed) h = Math.imul(h ^ ch.charCodeAt(0), 16777619) >>> 0;
  const r = () => ((h = Math.imul(h ^ (h >>> 13), 1274126177) >>> 0) % 1000) / 1000;
  const pts = [];
  for (let i = 0; i <= 10; i++) pts.push(`${i*10}% ${(r()*3).toFixed(1)}px`);
  for (let i = 1; i <= 10; i++) pts.push(`calc(100% - ${(r()*3).toFixed(1)}px) ${i*10}%`);
  for (let i = 9; i >= 0; i--) pts.push(`${i*10}% calc(100% - ${(r()*3).toFixed(1)}px)`);
  for (let i = 9; i >= 1; i--) pts.push(`${(r()*3).toFixed(1)}px ${i*10}%`);
  return `polygon(${pts.join(',')})`;
}

// One article cut from its page. The inner sheet keeps the page's width so the
// type matches the page exactly; fitClippings() widens it when that would be too small to read.
export function clipping(w, p, brand, key) {
  const piece = compose(w, p, brand).pieces[key];
  if (!piece) return null;
  const columns = brand.columns ?? 3;
  return {label:piece.label, html:`<div class="clipping ${brand.style}" lang="en" style="--columns:${columns};--span:${piece.span};clip-path:${scissorEdge(p.id+':'+key)}" data-clip-of="${p.id}:${key}">
      <article class="newsprint ${brand.style}" style="--columns:${columns}"><div class="page-grid">
        <div class="clip-piece">${piece.html}</div></div></article>
      <span class="clip-source">${escape(brand.name)} · ${escape(dateOf(w.start+p.day-1))}</span></div>`};
}

// Below this page width the type is too small to read, so the cutting keeps its
// own width and its columns reflow instead.
const READABLE = 900;
export function fitClippings(root) {
  for (const el of root.querySelectorAll('.clipping')) {
    const style = getComputedStyle(el);
    const width = el.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight);
    if (!(width > 0)) continue;
    const columns = Number(el.style.getPropertyValue('--columns'));
    const span = Number(el.style.getPropertyValue('--span'));
    const page = width*columns/span;
    el.classList.toggle('reflow', page<READABLE);
    el.style.setProperty('--page', Math.max(page,READABLE)+'px');
    el.style.setProperty('--piece', width+'px');
  }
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

export function readPress(w, brands, id) {
  if (id==='archive') return backIssues(w,brands);
  const copies = w.papers.filter(p=>p.issue);
  const p = copies.find(p=>String(p.id)===id);
  const brand = brands[p.issue.index];
  const section = (n,label) => {
    const other = copies.find(copy=>copy.day===p.day+n && copy.issue.index===p.issue.index);
    return other ? `<a href="#press/${other.id}">${label}</a>` : '';
  };
  return `<div class="press-reader"><h1 class="sr-only">${escape(brand.name)} · ${dateOf(w.start+p.day-1)}</h1>
    <nav aria-label="Editions">${section(-1,'← Earlier')}<a href="#station">Desk</a><a href="#reports">Register</a>${section(1,'Later →')}</nav>
    <div class="sheet">${editionPage(w,p,brand,{lift:true})}</div>
    <nav aria-label="Other papers">${copies.filter(other=>other.day===p.day && other!==p).map(other=>
      `<a href="#press/${other.id}">${escape(brands[other.issue.index].name)}</a>`).join('')}<a href="#press/archive">Browse back issues</a></nav></div>`;
}
