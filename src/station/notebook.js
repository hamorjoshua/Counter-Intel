import {escape} from '../casefile/paper.js';
import {dateOf} from '../filing-deadline.js';
import lettering from './art/notebook/manifest.json';

const sheets = import.meta.glob('./art/notebook/*.webp', {eager:true, import:'default', query:'?url'});
const months = {Jan:'i', Feb:'ii', Mar:'iii', Apr:'iv', May:'v', Jun:'vi', Jul:'vii', Aug:'viii', Sep:'ix', Sept:'ix', Oct:'x', Nov:'xi', Dec:'xii'};

function ink(key, alt = lettering[key].text) {
  const {heightEm, belowBaselineEm} = lettering[key];
  return `<img src="${sheets['./art/notebook/'+key+'.webp']}" alt="${escape(alt)}" draggable="false"
    style="height:${heightEm}em;transform:translateY(${belowBaselineEm}em)">`;
}

function notebookHead(day) {
  const [d, m, y] = dateOf(day).split(' ');
  const date = [d, months[m], y.slice(-2)].join('.');
  const figures = value => [...String(value)].map(c => ink(c === '.' ? 'period' : c, '')).join('');
  return `<div class="notebook-head" aria-hidden="true"><span>No.<b>${figures(day)}</b></span><span>Date<b>${figures(date)}</b></span></div>`;
}

function indexEntry(agent) {
  if (!agent) return `<p class="ink-line">${ink('no-agent')}</p>`;
  const name = lettering[agent.id]?.text === agent.codename ? ink(agent.id) : escape(agent.codename);
  return `<a href="#agent/${encodeURIComponent(agent.id)}" class="notebook-entry ink-line" aria-label="${escape(agent.codename)} · under review">
    ${name}${ink('dot','')}${ink('under-review-lower')}${ink('arrow','')}</a>`;
}

function agentEntry(agent) {
  const id = escape(agent.id);
  const marked = agent.suspicion;
  const watchful = marked && !agent.loss;
  const action = agent.suspended ? 'resume' : 'suspend';
  return `<p class="ink-line">${ink(marked ? 'under-review' : 'no-entry')}</p>
    <button type="button" class="review-mark ink-line" data-action="suspect" data-value="${id}"
      aria-pressed="${marked}" ${agent.loss && !marked ? 'disabled' : ''} ${marked ? 'title="Clear suspicion"' : ''}>
      <span class="review-box">${ink('box','')}${ink('tick','')}</span>${ink('mark-for-review')}
    </button>
    ${watchful ? `<button type="button" class="contact-action ink-line" data-action="${action}" data-value="${id}">
      ${ink('arrow','')}${ink(action+'-contact')}</button>
    <div class="agent-referral">
      <p id="referral-warning"><span class="ink-line">${ink('referral-permanently')}</span>
        <span class="ink-line">${ink('ends-contact')}</span></p>
      <button type="button" class="refer-action" data-action="refer" data-value="${id}" aria-describedby="referral-warning">
        <span class="ink-line">${ink('arrow','')}${ink('refer-to-headquarters')}</span>
        <span class="ink-line">${ink('and-withdraw-agent')}${ink('underline','')}</span>
      </button>
    </div>` : ''}`;
}

export function privateNotebook(view, agent) {
  const entry = agent ? agentEntry(agent) : indexEntry(view.agents.find(a => a.id === view.suspect));
  return `<section class="panel notebook-slip private-notebook" aria-labelledby="notebook-label">
    <h2 class="sr-only" id="notebook-label">Private notebook</h2>${notebookHead(view.day)}
    <div class="notebook-lines">${entry}</div></section>`;
}
