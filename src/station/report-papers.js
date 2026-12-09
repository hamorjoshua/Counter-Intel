import {dateOf, expectedReturn} from '../filing-deadline.js';
import {photographicPrint} from './presentation.js';

import {escape} from '../casefile/paper.js';
import {credibilityGrade} from '../provenance.js';
import {SECTORS, AGENTS} from '../content.js';

const estimates = ['Highly likely','Likely','An open question','Unlikely','Highly unlikely'];
const direction = supports => supports ? 'Supports claim' : 'Disputes claim';
const ink = supports => `<span class="paper-stamp ${supports ? '' : 'adverse'}">${direction(supports)}</span>`;

function compareLink(key, label) {
  return `<button type="button" class="compare-paper" data-compare="${escape(key)}">${escape(label)}</button>`;
}

// Most papers are printed forms: the typist fills their boxes, the office stamps them, a handler signs.
const cell = (label, value, cls = '') => `<div class="form-cell ${cls}"><span class="form-label">${escape(label)}</span><span class="form-typed">${value}</span></div>`;
const dater = date => `<span class="form-dater">${escape((date ?? '').toUpperCase())}</span>`;
const ruled = (label, body, cls = '') => `<div class="form-cell form-statement ${cls}"><span class="form-label">${escape(label)}</span>${body}</div>`;
const stampBox = (stamp, label = 'Office stamp', cls = 'form-span2') => `<div class="form-cell form-stampbox ${cls}"><span class="form-label">${escape(label)}</span>${stamp}</div>`;
const sheet = cells => `<div class="paper-form">${cells.join('')}</div>`;
const ticks = (options, chosen) => options.map(k => `<span class="form-check"><span class="form-tick" aria-hidden="true">${k === chosen ? 'X' : ''}</span>${escape(k)}</span>`).join('');

function contactForm(a, agent, peer, statement = peer ? 'Statement of witness' : 'Statement of source') {
  const kinds = ['Firsthand','Relayed'];
  const handler = AGENTS.find(person => person.id === agent.id)?.handler ?? '';
  return sheet([
    cell(peer ? 'Witness' : 'Source', escape(agent.codename)), cell('Report no.', escape(a.reportId ?? '')), cell('Date of contact', dater(a.date), 'form-date'),
    cell('Access', kinds.includes(a.kind) ? ticks(kinds, a.kind) : escape(a.kind), 'form-span2 form-access'), cell('Subject', escape(a.subject)),
    ruled(statement, `<blockquote>${escape(a.testimony)}</blockquote>`),
    stampBox(ink(a.supports)),
    `<div class="form-cell form-sign"><span class="form-label">Handler</span><span class="form-hand"><span>${escape(handler)}</span></span></div>`,
  ]);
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
    a = {...a, reportId: r.id, date: dateOf(r.opened)};
    const agent = view.agents.find(person => person.id === a.agentId);
    const name = agent.codename;
    const key = peer ? 'witness' : 'agent';
    add(key,'field-report account-section',peer ? 'Independent witness statement' : 'Field section · Contact report',name+'’s account',
      `${contactForm(a, agent, peer)}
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
  if (r.answer) add('meeting','field-report account-section','Field section · Further statement','Further statement',
    `${contactForm({...r, reportId: r.id, date: dateOf(r.answer.day), testimony: r.answer.text, supports: r.answer.supports}, view.agents.find(person => person.id === r.agentId), false, 'Further statement of source')}<small>Same source as the contact report</small>`);
  if (r.peer) account(r.peer,true);

  const received = [...r.evidence,...r.laterEvidence];
  const original = received.find(e => e.family === r.id+'/document' && !e.echo);
  const recordKey = e => e.family + (e.echo ? '/copy' : '');
  for (const e of received) {
    if (e.instrument === 'watch') { surveillance(e); continue; }
    const liaison = e.family === r.id+'/liaison';
    const watched = e.instrument === 'watch';
    const base = received.find(other => other.family === e.family && !other.echo);
    const copy = e.echo && base ? compareLink(recordKey(base),'Compare original · '+base.source) : '';
    add(recordKey(e),'return-sheet evidence-item '+(e.echo ? 'carbon-copy' : liaison ? 'liaison-wire' : watched ? 'watch-sheet' : 'register-extract'),
      e.echo ? 'Registry carbon' : liaison ? 'Incoming cable · Independent return' : watched ? 'Watch report · Independent observation' : 'Certified extract · Independent record',e.source,
      sheet([
        cell(liaison ? 'From' : 'Record', escape(e.source), 'form-span2'), cell(liaison ? 'Date of cable' : 'Date of entry', dater(dateOf(e.day)), 'form-date'),
        cell('Report no.', escape(r.id)), cell('Received', r.decision ? (e.day > r.decision.day ? 'After filing' : 'Before filing') : 'On file', 'form-span2'),
        ruled(liaison ? 'Text of cable' : e.echo ? 'Entry as copied' : 'Entry', `<p>${escape(e.text)}</p>${e.photograph ? photographicPrint(e.photograph.plate,escape(e.photograph.caption)) : ''}`),
        stampBox(e.echo ? '<span class="paper-stamp adverse">Copy</span>' : ink(e.supports), 'Office stamp', 'form-span3'),
      ])+(copy ? '<footer>'+copy+'</footer>' : ''));
  }

  // The surveillance team files material, not prose: a strip of prints, an aerial
  // frame or a line intercept. The plates are placeholders until the art is made.
  function surveillance(e) {
    const n = Number(r.id.replace(/\D/g,'')) || 1;
    const clock = (h,m) => String(h).padStart(2,'0')+':'+String(m).padStart(2,'0');
    const hour = 7 + (n*5) % 13, minute = (n*17) % 60;
    const seen = dateOf(e.observed ?? e.day-1);
    const place = e.source.replace(/^Surveillance team · /,'');
    const tail = `<div class="paper-byline">Seen ${seen} · filed ${dateOf(e.day)}${r.decision && e.day > r.decision.day ? ' · Received after filing' : ''}</div>${ink(e.supports)}`;
    const m = e.material;
    if (e.medium === 'aerial') {
      add(e.family,'surveillance-paper aerial-paper','Surveillance team · Aerial reconnaissance','Sortie '+(40+n%60)+'/'+(100+(n*7)%900)+' · '+place,
        `<figure class="aerial-frame" data-plate="aerial-${escape(r.dossierId)}"><div class="aerial-print" role="img" aria-label="Aerial photograph of ${escape(place)}, ${escape(m?.mark ?? 'target')} circled">
          <span class="aerial-data">FR ${String((n*37)%1000).padStart(4,'0')} · ${(8+n%5)*1000} FT · ${clock(hour,minute)}</span><i class="aerial-target"></i>${m ? '<span class="aerial-mark">'+escape(m.mark)+'</span>' : ''}<span class="aerial-scale">0 — 100 M</span></div>
          <figcaption><small>Interpreter’s note</small>${escape(m?.note ?? e.text)}</figcaption></figure>${tail}`);
    } else if (e.medium === 'intercept') {
      const lines = m ?? [['MONITOR', e.text]];
      add(e.family,'surveillance-paper intercept-paper','Surveillance team · Line intercept','Tap '+place.slice(0,1)+'-'+(2+n%9)+' · Reel '+(3+n%17),
        `<p class="intercept-head">${clock(hour,minute)} · ${n % 2 ? 'Incoming' : 'Outgoing'} · ${escape(place)} exchange · ${2+n%4} min</p>
          <dl class="intercept-transcript">${lines.map(([who,said]) => `<dt>${escape(who)}</dt><dd>${escape(said)}</dd>`).join('')}</dl>
          <div class="intercept-precis"><small>Monitor’s précis</small><p>${escape(e.text)}</p></div>${tail}`);
    } else {
      const frames = [0,1,2].map(i => 14+(n*3)%20+i);
      const captions = m ?? ['','',''];
      add(e.family,'surveillance-paper contact-paper','Surveillance team · Contact prints','Roll '+(5+n%30)+' · '+place,
        `<figure class="contact-strip" data-plate="street-${escape(r.dossierId)}"><div class="contact-frames">${frames.map((f,i) =>
          `<div class="contact-frame${i === 1 ? ' marked' : ''}" role="img" aria-label="Surveillance photograph, frame ${f}${i === 1 ? ', marked' : ''}"><span>${f}</span></div>`).join('')}</div>
          <span class="contact-edge">KODAK SAFETY FILM · ${clock(hour,minute)}</span>
          ${m ? '<ol class="contact-notes">'+captions.map((c,i) => `<li${i === 1 ? ' class="marked"' : ''}><b>${frames[i]}</b> ${escape(c)}</li>`).join('')+'</ol>' : ''}
          ${m ? '' : '<figcaption>'+escape(e.text)+'</figcaption>'}</figure>${tail}`);
    }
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
    if (view.team.sectorId === r.sectorId && !received.some(e => e.instrument === 'watch') && r.eventDay > view.day) pending.push(expectedReturn(r,'surveillance material',Math.max(view.day, view.team.since)+1));
  }
  const sectorName = (SECTORS.find(s => s.id === r.sectorId) ?? {}).name;
  const team = view.team;
  const watching = team.sectorId === r.sectorId && !team.next;
  const coming = team.next === r.sectorId;
  const watchable = !r.decision && r.eventDay != null && r.eventDay > view.day + 1 && !received.some(e => e.instrument === 'watch');
  const watch = !watchable ? '' : watching ? '<small class="paper-due">The surveillance team is posted in '+escape(sectorName)+'</small>'
    : coming ? '<small class="paper-due">The surveillance team is in '+escape(sectorName)+' tomorrow</small>'
    : '<button type="button" class="compare-paper" data-action="team" data-value="'+escape(r.sectorId)+'">Move the surveillance team to '+escape(sectorName)+' · in place tomorrow</button>';
  const check = r.canCheck ? '<button type="button" class="compare-paper" data-action="check" data-value="'+escape(r.id)+'">Commission a registry check · result tomorrow</button>'
    : !r.decision && !r.checkDue && !received.some(e => e.family === r.id+'/check') && view.checkBusy ? '<small class="paper-due">The registry is engaged on another check today</small>' : '';
  add('estimate','estimate-card',r.decision ? 'Assessment section · At filing' : 'Assessment section · Working file','Station estimate',
    `${sheet([
      cell('Report no.', escape(r.id)), cell('Prior estimate', r.prior+'%'), cell('Local prior', r.localPrior !== r.prior ? r.localPrior+'%' : '—'),
      cell('Assessed likelihood', '<strong class="estimate-reading">'+ticks(estimates, estimates[credibilityGrade(r.confidence)-1])+'</strong>', 'form-span3 form-access form-likelihood'),
      ruled('Remarks', `<p>Before the returns, the station put the chance at ${r.prior}%${r.localPrior !== r.prior ? ', adjusted from '+r.localPrior+'% locally after findings elsewhere in the city' : ''}. ${weight} Weigh the personal testimony separately.</p>`),
    ])}
    ${returns}${check}${watch}${refs.length ? '<footer><small>Related findings</small>'+refs.join('')+'</footer>' : ''}
    ${r.previous && !r.references.includes(r.previous) ? '<footer><small>Previous assignment</small>'+relatedFile(r.previous)+'</footer>' : ''}
    ${pending.length ? '<footer><small>Returns outstanding</small>'+pending.map(line => '<p>'+escape(line)+'</p>').join('')+'</footer>' : ''}`);
  if (r.petitionText) add('petition','welfare-minute','Welfare office · Petition','Request for advice',
    sheet([
      cell('Report no.', escape(r.id)), cell('Received', dater(dateOf(r.opened)), 'form-date form-span2'),
      ruled('Particulars of request', `<p>${escape(r.petitionText)}</p>`),
      ruled('Note for the station', `<p>Without a timely cable, the petitioner will proceed as if the claim is ${r.unaided ? 'true' : 'false'}.</p>`),
    ]));
  if (warnings.length) add('watch','welfare-minute','Station security','Observation minute',sheet([
    cell('Report no.', escape(r.id)), cell('Minute of', dater(dateOf(view.day)), 'form-date form-span2'),
    ruled('Observations', warnings.map(note => {
      const [source, ...details] = note.split(' · ');
      return details.length ? '<p><span class="note-source">'+escape(source)+' · </span>'+escape(details.join(' · '))+'</p>' : '<p>'+escape(note)+'</p>';
    }).join('')),
  ]));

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
