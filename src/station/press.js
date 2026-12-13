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
    }).join('')}</section>`;
}

export function readPress(w,brands,id) {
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
      `<a href="#press/${other.id}">${brands[other.issue.index].name}</a>`).join('')}</nav></div>`;
}

export function editionPage(w,p,brand) {
  return `<article class="newsprint ${brand.style}">${masthead(p,brand,w.start)}
      <div class="columns"><section><h2>${escape(p.title)}</h2>
        ${brand.style==='post'?wheel:''}<p>${escape(p.text)}</p></section>
        <section><h3>${escape(p.issue.subhead)}</h3><p>${escape(p.issue.local)}</p>
          <aside>${escape(p.issue.notice)}</aside></section></div>
      <footer>${brand.publisher}</footer></article>`;
}
