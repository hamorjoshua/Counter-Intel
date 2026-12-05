import {dateOf, expectedReturn} from '../filing-deadline.js';
import {photographicPrint} from './presentation.js';

import {escape} from '../casefile/paper.js';
import {credibilityGrade} from '../provenance.js';

const estimates = ['Highly likely','Likely','An open question','Unlikely','Highly unlikely'];
const direction = supports => supports ? 'Supports claim' : 'Disputes claim';
const ink = supports => `<span class="paper-stamp ${supports ? '' : 'adverse'}">${direction(supports)}</span>`;

function compareLink(key, label) {
  return `<button type="button" class="compare-paper" data-compare="${escape(key)}">${escape(label)}</button>`;
}

export function reportPapers(r, view, warnings, grades) {
  const papers = [];
  const tabs = [];
  function add(key, stock, office, title, body, day = r.opened) {
    const index = papers.length;
    const copy = stock.includes('carbon-copy');
    const tabTitle = title.replace('’s record card',' · Record').replace('’s account',' · Account');
    tabs.push(`<button type="button" role="tab" id="enclosure-tab-${index}" aria-controls="enclosure-${index}" data-open-paper="${escape(key)}">
      <span>${escape(tabTitle)}</span>${copy ? '<small>Copy</small>' : ''}${day === view.day ? '<small title="Received today">New</small>' : ''}</button>`);
    papers.push(`<section id="enclosure-${index}" aria-labelledby="enclosure-tab-${index}" class="desk-paper ${stock}" tabindex="-1" data-paper="${escape(key)}" data-title="${escape(title)}">
      <header><small>${escape(office)}</small><h2>${escape(title)}</h2></header>${body}</section>`);
  }

  function account(a, peer) {
    const agent = view.agents.find(person => person.id === a.agentId);
    const name = agent.codename;
    const key = peer ? 'witness' : 'agent';
    add(key,'field-report account-section',peer ? 'Independent witness statement' : 'Field section · Contact report',name+'’s account',
      `<div class="paper-byline">${escape(a.kind)} · ${escape(a.subject)}</div>
      <blockquote>${escape(a.testimony)}</blockquote>${ink(a.supports)}
      <footer>${compareLink(key+'-record','Consult source card')}${!peer && r.peer ? compareLink('witness','Compare witness statement') : ''}
      ${!peer && r.answer ? compareLink('meeting','Read further statement') : ''}
      ${!peer && r.petitionText ? compareLink('petition','Read attached petition') : ''}</footer>
      ${!peer && agent.canQuestion && !r.decision && !r.answer ? '<button class="button" data-action="question" data-value="'+escape(r.id)+'">Question '+escape(name)+'</button>' : ''}`);
    const rows = Object.entries(agent.record.subjects[a.subject] ?? {});
    const letter = peer ? agent.grades[a.subject] : r.sourceGrade;
    add(key+'-record','source-card','Personnel registry · '+a.subject,name+'’s record card',
      `<div class="card-id">${photographicPrint(agent.id,escape(name),true)}
      <p>${peer || !r.decision ? 'Standing grade' : 'Grade at filing'}<br><strong>${escape(letter)} · ${escape(grades[letter])}</strong></p></div>
      ${rows.length ? '<table><caption>Settled accounts on this subject</caption><tbody>'+rows.map(([kind,n]) =>
        '<tr><th scope="row">'+escape(kind)+'</th><td>'+n.correct+' of '+n.total+' borne out</td></tr>').join('')+'</tbody></table>' : '<p>No settled accounts on this subject.</p>'}
      <a class="text-link" href="#agent/${encodeURIComponent(agent.id)}">Review grades in personnel file →</a>`,null);
  }
  account(r,false);
  if (r.answer) add('meeting','field-report','Field section · '+dateOf(r.answer.day),'Further statement',
    `<blockquote>${escape(r.answer.text)}</blockquote>${ink(r.answer.supports)}<small>Same source as the contact report</small>`,r.answer.day);
  if (r.peer) account(r.peer,true);

  const received = [...r.evidence,...r.laterEvidence];
  const original = received.find(e => e.family === r.id+'/document' && !e.echo);
  const recordKey = e => e.family + (e.echo ? '/copy' : '');
  for (const e of received) {
    const liaison = e.family === r.id+'/liaison';
    const base = received.find(other => other.family === e.family && !other.echo);
    const copy = e.echo && base ? compareLink(recordKey(base),'Compare original · '+base.source) : '';
    add(recordKey(e),'return-sheet evidence-item '+(e.echo ? 'carbon-copy' : liaison ? 'liaison-wire' : 'register-extract'),
      e.echo ? 'Registry carbon' : liaison ? 'Incoming cable · Independent return' : 'Certified extract · Independent record',e.source,
      `<div class="paper-byline">${dateOf(e.day)}${r.decision && e.day > r.decision.day ? ' · Received after filing' : ''}</div>
      <p>${escape(e.text)}</p>${e.photograph ? photographicPrint(e.photograph.plate,escape(e.photograph.caption)) : ''}
      ${e.echo ? '<span class="paper-stamp adverse">Copy</span>'+copy : ink(e.supports)}`,e.day);
  }

  function relatedFile(id) {
    const file = view.reports.find(f => f.id === id);
    return `<a class="text-link" href="#report/${encodeURIComponent(id)}">${escape(id)} · ${escape(file?.title ?? 'Earlier file')}</a>`;
  }
  const refs = r.references.map(relatedFile);
  const originals = r.evidence.filter(e => !e.echo);
  const returns = originals.map(e => compareLink(recordKey(e),e.source)).join('');
  let weight = 'No independent document on file.';
  if (originals.length) {
    const movement = r.confidence > r.prior ? 'raised' : r.confidence < r.prior ? 'lowered' : 'sustained';
    weight = (originals.length === 1 ? 'One independent return ' : 'The independent returns ')+movement+' that estimate.';
    if (originals.some(e => e.supports !== originals[0].supports)) weight += ' The records disagree.';
  }
  const pending = [];
  if (!r.decision) {
    if (!original) pending.push(expectedReturn(r,'document return',r.opened+1,true));
    if (original && !received.some(e => e.echo)) pending.push(expectedReturn(r,'sector digest (copy)',original.day+1));
    if (view.day < r.opened+2) pending.push(expectedReturn(r,'liaison return',r.opened+2));
  }
  add('estimate','estimate-card',r.decision ? 'Assessment section · At filing' : 'Assessment section · Working file','Station estimate',
    `<strong class="estimate-reading">${estimates[credibilityGrade(r.confidence)-1]}</strong>
    <p>Before the returns, the station put the chance at ${r.prior}%${r.localPrior !== r.prior ? ', adjusted from '+r.localPrior+'% locally after findings elsewhere in the city' : ''}. ${weight} Weigh the personal testimony separately.</p>
    ${returns}${refs.length ? '<footer><small>Related findings</small>'+refs.join('')+'</footer>' : ''}
    ${r.previous && !r.references.includes(r.previous) ? '<footer><small>Previous assignment</small>'+relatedFile(r.previous)+'</footer>' : ''}
    ${pending.length ? '<footer><small>Returns outstanding</small>'+pending.map(line => '<p>'+escape(line)+'</p>').join('')+'</footer>' : ''}`,null);
  if (r.petitionText) add('petition','welfare-minute','Welfare office · Petition','Request for advice',
    `<p>${escape(r.petitionText)}</p><p>Without a timely cable, the petitioner will proceed as if the claim is ${r.unaided ? 'true' : 'false'}.</p>`);
  if (warnings.length) add('watch','welfare-minute','Station security','Observation minute',warnings.map(w => '<p>'+escape(w)+'</p>').join(''));

  return `<div class="paper-table"><div class="enclosure-index" role="tablist" aria-label="Papers on file">${tabs.join('')}</div>
    <div class="paper-bays"><div class="paper-bay"></div><div class="paper-bay"></div></div>
    <div class="file-copies" hidden>${papers.join('')}</div></div>`;
}

// Opening a tab keeps the last paper alongside it. Cross-references open beside their source.
let reading;
export function comparePapers(app, reportId) {
  const tray = app.querySelector('.file-copies');
  const papers = new Map([...tray.children].map(el => [el.dataset.paper,el]));
  const tabs = [...app.querySelectorAll('[data-open-paper]')];
  const bays = [...app.querySelectorAll('.paper-bay')];
  if (reading?.id !== reportId || reading.keys.some(key => !papers.has(key))) {
    reading = {id:reportId,keys:['agent','estimate']};
  }
  function display() {
    for (const bay of bays) if (bay.firstElementChild) tray.append(bay.firstElementChild);
    bays.forEach((bay,i) => {
      const paper = papers.get(reading.keys[i]);
      paper.setAttribute('role',i ? 'region' : 'tabpanel');
      bay.append(paper);
    });
    for (const tab of tabs) {
      const selected = tab.dataset.openPaper === reading.keys[0];
      tab.setAttribute('aria-selected',String(selected));
      tab.tabIndex = selected ? 0 : -1;
    }
  }
  tabs.forEach((tab,i) => {
    tab.onclick = () => {
      if (tab.dataset.openPaper === reading.keys[0]) return;
      reading.keys = [tab.dataset.openPaper,reading.keys[0]];
      display();
    };
    tab.onkeydown = event => {
      const target = {ArrowLeft:i-1,ArrowRight:i+1,Home:0,End:tabs.length-1}[event.key];
      if (target === undefined) return;
      event.preventDefault();
      const next = tabs[(target+tabs.length)%tabs.length];
      next.focus();
      next.click();
    };
  });
  bays.forEach((bay,i) => {
    bay.onclick = event => {
      const link = event.target.closest('[data-compare]');
      if (!link) return;
      reading.keys[1-i] = link.dataset.compare;
      display();
      const paper = papers.get(link.dataset.compare);
      paper.focus({preventScroll:true});
      paper.scrollIntoView({block:'nearest'});
    };
  });
  display();
}
