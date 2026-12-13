import { escape } from '../casefile/paper.js';
import { dateOf } from '../filing-deadline.js';
import './investigation.css';

export function investigationDesk(view, rules, summary=false) {
  const w = view.investigation;
  const date = day => dateOf(w.start + day - 1);
  const button = (kind,value,label) => `<button data-action="investigate" data-value="${kind}/${value}">${escape(label)}</button>`;
  const orders = rules.questions.filter(q => q.opens<=w.day).map(q => {
    const f = w.filings[q.id];
    const result = w.findings[q.id];
    const answer = f ? q.answers[f.answer] ?? 'Held at station' : 'No cable';
    const finding = result ? `<p><strong>Finding · ${escape(q.answers[result.truth])}</strong></p>
      <p>${escape(result.detail)}</p><p>${result.pair ? 'Independent papers '+result.pair.map(n => '№ '+escape(n)).join(' and ') : 'Insufficient independent evidence at filing'} · Trust ${result.delta>0?'+':''}${escape(result.delta)}</p>` : '';
    return `<article><small>${result?'Closed':'Due'} · ${date(q.due)}</small>
      <h3>${q.title}</h3><p>${q.stakes}</p>
      ${f || result ? `<p>Filed · ${date(f?.day ?? q.due)} · ${escape(answer)}</p>${finding}`
        : summary ? '<a href="#reports">Open register</a>' :
        `<div class="dispatch">${q.answers.map((a,i)=>button(q.id,i,a)).join('')}${button(q.id,'hold','Hold')}</div>`}
      ${q.id==='source'?'<a href="#agent/winter-agent-3">CROWN · personnel file</a>':''}</article>`;
  }).join('');
  const heading = `<header><small>Special file · ${w.day>7?'Final return':'Day '+w.day+' of 7'}</small><h2>The winter subscription</h2></header>`;
  if (summary) return `<section class="inquiry">${heading}${orders}</section>`;
  const press = w.day>7 ? '<p>The week has closed. Review the findings alongside the retained papers.</p>' :
    `<p>Keep one edition today. Other editions lapse overnight. Compare the original sources behind each account.</p>
    ${w.day in w.editions ? '<strong>Retained · '+escape(rules.channels[w.editions[w.day]])+'</strong>' :
      '<div class="dispatch">'+rules.channels.map((c,i)=>button('press',i,c)).join('')+'</div>'}
    ${w.day===3 && view.agents[2].canQuestion ? button('interview',0,'Interview CROWN for tomorrow') : ''}`;
  const papers = w.papers.slice().reverse().map(p => `<article>
    <small>№ ${p.id} · ${date(p.day)} · ${escape(p.origin)}</small>
    <h3>${escape(p.title)}</h3><p>${escape(p.text)}</p></article>`).join('');
  return `<div class="inquiry-grid"><section class="inquiry">${heading}
    <article><h3>Press desk</h3>${press}</article>${papers}</section>
    <section class="inquiry"><header><small>Carrow Street · Outgoing</small><h2>Station assessments</h2></header>
    <article>Each cable is final. Headquarters reviews the papers you held when you filed. A correct, corroborated cable earns one trust point. An incorrect cable costs one. Hold to reserve judgment. Findings arrive the morning after each deadline.</article>
    ${orders}</section></div>`;
}
