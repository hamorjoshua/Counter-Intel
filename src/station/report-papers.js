import {dateOf, expectedReturn} from '../filing-deadline.js';
import {photographicPrint} from './presentation.js';

import {escape} from '../casefile/paper.js';
import {credibilityGrade} from '../provenance.js';
import {SECTORS} from '../content.js';

const estimates = ['Highly likely','Likely','An open question','Unlikely','Highly unlikely'];
const direction = supports => supports ? 'Supports claim' : 'Disputes claim';
const ink = supports => `<span class="paper-stamp ${supports ? '' : 'adverse'}">${direction(supports)}</span>`;

function compareLink(key, label) {
  return `<button type="button" class="compare-paper" data-compare="${escape(key)}">${escape(label)}</button>`;
}

export function reportPapers(r, view, warnings, grades) {
  const papers = [];
  function add(key, stock, office, title, body, {cardAgent, date} = {}) {
    const tag = cardAgent ? 'a' : 'section';
    const navigation = cardAgent ? `href="#agent/${encodeURIComponent(cardAgent.id)}" aria-label="Open ${escape(cardAgent.codename)}’s personnel file"` : 'tabindex="-1"';
    // A record card is a Rolodex card: its tab carries the agent's name, cut at a place of its own.
    const slot = cardAgent ? Math.max(0, view.agents.findIndex(person => person.id === cardAgent.id)) % 6 : 0;
    const tab = cardAgent ? `<span class="card-tab" style="--slot:${slot}">${escape(cardAgent.codename)}</span>` : '';
    papers.push(`<${tag} class="desk-paper ${stock}" ${navigation} data-paper="${escape(key)}" data-title="${escape(cardAgent ? cardAgent.codename+'’s record card' : title)}">
      ${tab}<header><div class="paper-index"><small>${escape(office)}</small>
        ${date ? '<small>'+escape(date)+'</small>' : ''}</div><h2>${escape(title)}</h2></header>${body}</${tag}>`);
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
      ${!peer && r.petitionText ? compareLink('petition','Read attached petition') : ''}
      ${!peer && agent.canQuestion && r.askInTime ? '<button type="button" class="compare-paper" data-action="question" data-value="'+escape(r.id)+'">Question '+escape(name)+' · statement tomorrow</button>' : ''}
      ${!peer && r.answerDue ? '<small class="paper-due">Further statement expected tomorrow</small>' : ''}</footer>`);
    const rows = Object.entries(agent.record.subjects[a.subject] ?? {});
    const letter = peer ? agent.grades[a.subject] : r.sourceGrade;
    add(key+'-record','source-card','Personnel registry · '+a.subject,'Record card',
      `<div class="card-id">${photographicPrint(agent.id,'',true)}
        <dl class="card-fields">
          <div><dt>${peer || !r.decision ? 'Standing grade' : 'Grade at filing'}</dt>
            <dd class="card-grade"><strong>${escape(letter)}</strong> ${escape(grades[letter])}</dd></div>
          <div><dt>Accounts on this subject</dt>
            ${rows.length ? rows.map(([kind,n]) => '<dd>'+escape(kind)+' · '+n.correct+' of '+n.total+' borne out</dd>').join('') : '<dd>No settled accounts.</dd>'}</div>
        </dl></div>`, {cardAgent: agent});
  }
  account(r,false);
  if (r.answer) add('meeting','field-report','Field section','Further statement',
    `<blockquote>${escape(r.answer.text)}</blockquote>${ink(r.answer.supports)}<small>Same source as the contact report</small>`, {date: dateOf(r.answer.day)});
  if (r.peer) account(r.peer,true);

  const received = [...r.evidence,...r.laterEvidence];
  const original = received.find(e => e.family === r.id+'/document' && !e.echo);
  const recordKey = e => e.family + (e.echo ? '/copy' : '');
  for (const e of received) {
    const liaison = e.family === r.id+'/liaison';
    const watched = e.instrument === 'watch';
    const base = received.find(other => other.family === e.family && !other.echo);
    const copy = e.echo && base ? compareLink(recordKey(base),'Compare original · '+base.source) : '';
    add(recordKey(e),'return-sheet evidence-item '+(e.echo ? 'carbon-copy' : liaison ? 'liaison-wire' : watched ? 'watch-sheet' : 'register-extract'),
      e.echo ? 'Registry carbon' : liaison ? 'Incoming cable · Independent return' : watched ? 'Watch report · Independent observation' : 'Certified extract · Independent record',e.source,
      `<div class="paper-byline">${dateOf(e.day)}${r.decision && e.day > r.decision.day ? ' · Received after filing' : ''}</div>
      <p>${escape(e.text)}</p>${e.photograph ? photographicPrint(e.photograph.plate,escape(e.photograph.caption)) : ''}
      ${e.echo ? '<span class="paper-stamp adverse">Copy</span>'+copy : ink(e.supports)}`);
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
    if (r.checkDue) pending.push(expectedReturn(r,'registry check',r.checkDue));
  }
  const strong = r.topic === 'personnel' ? 'registry' : 'watch';
  const sectorName = (SECTORS.find(s => s.id === r.sectorId) ?? {}).name;
  const canWatch = !r.decision && !view.desk.watch && (r.eventDay == null || r.eventDay > view.day + 1);
  const instruments = '<p class="instrument-note">'+(strong === 'registry'
    ? 'An appointment is written down before it happens: the registry reads it well, the surveillance team poorly.'
    : 'A movement shows on the street: the surveillance team sees it well, the registry poorly.')+'</p>';
  const watch = canWatch ? '<button type="button" class="compare-paper" data-action="watch" data-value="'+escape(r.sectorId)+'">Post the surveillance team in '+escape(sectorName)+' · log tomorrow</button>' : '';
  const check = r.canCheck ? '<button type="button" class="compare-paper" data-action="check" data-value="'+escape(r.id)+'">Commission a registry check · result tomorrow</button>'
    : !r.decision && !r.checkDue && !received.some(e => e.family === r.id+'/check') && view.checkBusy ? '<small class="paper-due">The registry is engaged on another check today</small>' : '';
  add('estimate','estimate-card',r.decision ? 'Assessment section · At filing' : 'Assessment section · Working file','Station estimate',
    `<strong class="estimate-reading">${estimates[credibilityGrade(r.confidence)-1]}</strong>
    <p>Before the returns, the station put the chance at ${r.prior}%${r.localPrior !== r.prior ? ', adjusted from '+r.localPrior+'% locally after findings elsewhere in the city' : ''}. ${weight} Weigh the personal testimony separately.</p>
    ${returns}${!r.decision ? instruments : ''}${check}${watch}${refs.length ? '<footer><small>Related findings</small>'+refs.join('')+'</footer>' : ''}
    ${r.previous && !r.references.includes(r.previous) ? '<footer><small>Previous assignment</small>'+relatedFile(r.previous)+'</footer>' : ''}
    ${pending.length ? '<footer><small>Returns outstanding</small>'+pending.map(line => '<p>'+escape(line)+'</p>').join('')+'</footer>' : ''}`);
  if (r.petitionText) add('petition','welfare-minute','Welfare office · Petition','Request for advice',
    `<p>${escape(r.petitionText)}</p><p>Without a timely cable, the petitioner will proceed as if the claim is ${r.unaided ? 'true' : 'false'}.</p>`);
  if (warnings.length) add('watch','welfare-minute','Station security','Observation minute',warnings.map(note => {
    const [source, ...details] = note.split(' · ');
    return details.length ? '<p><span class="note-source">'+escape(source)+' · </span>'+escape(details.join(' · '))+'</p>' : '<p>'+escape(note)+'</p>';
  }).join(''));

  return `<div class="paper-table"><div class="paper-bays">${['Read paper','Compare with'].map((label,i) =>
    '<div class="paper-bay"><div class="paper-pick"><label for="paper-'+i+'">'+label+'</label><select id="paper-'+i+'"></select></div></div>').join('')}</div>
    <div class="file-copies" hidden>${papers.join('')}</div></div>`;
}

// Keep the pair under examination when a day advances or a filing is undone.
let reading;
export function comparePapers(app, reportId) {
  const tray = app.querySelector('.file-copies');
  const papers = new Map([...tray.children].map(el => [el.dataset.paper,el]));
  const picks = [...app.querySelectorAll('.paper-bay select')];
  if (reading?.id !== reportId) reading = {id:reportId, keys:['agent','estimate']};
  function display() {
    picks.forEach((select,i) => {
      const paper = papers.get(reading.keys[i]);
      select.value = paper.dataset.paper;
      const bay = select.closest('.paper-bay');
      const old = bay.querySelector('.desk-paper');
      if (old && old !== paper) tray.append(old);
      bay.append(paper);
    });
  }
  function choose(i,key) {
    if (key === reading.keys[1-i]) reading.keys[1-i] = reading.keys[i];
    reading.keys[i] = key;
    display();
  }
  picks.forEach((select,i) => {
    for (const [key,el] of papers) select.add(new Option(el.dataset.title,key));
    select.onchange = () => choose(i,select.value);
    select.closest('.paper-bay').onclick = event => {
      const link = event.target.closest('[data-compare]');
      if (link) {
        choose(1-i,link.dataset.compare);
        const paper = papers.get(link.dataset.compare);
        paper.focus({preventScroll:true});
        paper.scrollIntoView({block:'nearest'});
      }
    };
  });
  if (reading.keys.some(key => !papers.has(key))) reading.keys = ['agent','estimate'];
  display();
}
