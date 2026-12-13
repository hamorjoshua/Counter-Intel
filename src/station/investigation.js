import { escape } from '../casefile/paper.js';
import { dateOf } from '../filing-deadline.js';
import './investigation.css';

export function investigationDesk(view, rules, summary=false,selected) {
  const w = view.investigation;
  const date = day => dateOf(w.start + day - 1);
  const button = (kind,value,label) => `<button data-action="investigate" data-value="${kind}/${value}">${escape(label)}</button>`;
  function citation(id) {
    const paper = w.papers.find(p=>p.id===id);
    return paper?.issue
      ? `<a class="issue-citation" href="#press/${paper.id}">${rules.press[paper.issue.index].name} · ${date(paper.day)}</a>`
      : '№ '+escape(id);
  }
  const orders = rules.questions.filter(q => q.opens<=w.day).sort((a,b)=>Number(b.id===selected)-Number(a.id===selected)).map(q => {
    const f = w.filings[q.id];
    const result = w.findings[q.id];
    const answer = f ? q.answers[f.answer] ?? 'Held at station' : 'No cable';
    const finding = result ? `<p><strong>Finding · ${escape(q.answers[result.truth])}</strong></p>
      <p>${escape(result.detail)}</p><p>${result.pair ? 'Independent papers '+result.pair.map(citation).join(' and ') : 'Insufficient independent evidence at filing'} · Trust ${result.delta>0?'+':''}${escape(result.delta)}</p>` : '';
    return `<article><small>K–0${q.opens} · ${q.agent} · ${date(q.opens)}<br>${result?'Closed':'Due'} · ${date(q.due)}</small>
      <h3>${q.headline}</h3><p><b>${q.claim}</b></p>
      ${summary?'':`<p>${q.account}</p><p><i>${q.stakes}</i></p>`}
      ${q.id==='source' && !result ? '<p>'+q.title+'</p>' : ''}
      ${f || result ? `<p>Filed · ${date(f?.day ?? q.due)} · ${escape(answer)}</p>${finding}`
        : summary ? '<a href="#reports">Open register</a>' :
        `<div class="dispatch">${q.answers.map((a,i)=>button(q.id,i,a)).join('')}${button(q.id,'hold','Hold')}</div>`}
      ${q.id==='source'?'<a href="#agent/winter-agent-3">CROWN · personnel file</a>':''}</article>`;
  }).join('');
  const heading = `<header><small>Special file · ${w.day>7?'Final return':'Day '+w.day+' of 7'}</small><h2>The winter subscription</h2></header>`;
  if (summary) return `<section class="inquiry">${heading}${orders}</section>`;
  const press = `<a href="#station">Read the newspapers on the desk</a>
    ${w.day===3 && view.agents[2].canQuestion ? button('interview',0,'Interview CROWN for tomorrow') : ''}`;
  const papers = w.papers.filter(p=>!p.issue).reverse().map(p => `<article>
    <small>№ ${p.id} · ${date(p.day)} · ${escape(p.origin)}</small>
    <h3>${escape(p.title)}</h3><p>${escape(p.text)}</p></article>`).join('');
  return `<div class="inquiry-grid"><section class="inquiry evidence-file">${heading}
    <article>${press}</article>${papers}</section>
    <section class="inquiry"><header><small>Carrow Street · Outgoing</small><h2>Station assessments</h2></header>
    <article>Each cable is final. Headquarters reviews the papers you held when you filed. A correct, corroborated cable earns one trust point. An incorrect cable costs one. Hold to reserve judgment. Findings arrive the morning after each deadline.</article>
    ${orders}</section></div>`;
}
