import {dateOf, expectedReturn} from '../filing-deadline.js';
import {photographicPrint, surveillancePrint} from './presentation.js';

import {escape} from '../casefile/paper.js';
import {credibilityGrade} from '../provenance.js';
import { clipping, fitClippings } from './press.js';
import { pack, station, AGENTS } from '../current-city.js';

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
const ticks = (options, chosen) => options.map(k => `<span class="form-check"><span class="form-tick" aria-hidden="true">${k === chosen ? '<b>X</b>' : ''}</span><span class="form-option">${escape(k)}</span></span>`).join('');

// Typewritten text: each struck letter sits a hair off the line and takes ink unevenly.
// Small, narrow type faces (stops, commas, e, o) strike harder and print darker than wide ones (m, w).
// With restrike, one letter of a longer passage was struck twice and prints heavier.
const DENSE = new Set('.,;:eoacs'), WIDE = new Set('mwMW');
export function typed(text, {restrike = false} = {}) {
  let h = 2166136261;
  const chars = [...String(text ?? '')];
  let again = -1;
  if (restrike && chars.length > 40) {
    for (const ch of chars) h = Math.imul(h ^ ch.charCodeAt(0), 16777619) >>> 0;
    if (h % 3 === 0) { again = 10 + h % (chars.length - 20); while (again < chars.length && !/[a-z]/i.test(chars[again])) again++; }
    h = 2166136261;
  }
  return chars.map((ch, i) => {
    h = Math.imul(h ^ ch.charCodeAt(0), 16777619) >>> 0;
    if (ch === ' ') return ' ';
    const k = (h >>> 3) % 9;
    const cls = [k < 3 ? '' : 'j'+k, DENSE.has(ch) ? 'jd' : WIDE.has(ch) ? 'jw' : '', i === again ? 'restruck' : ''].filter(Boolean).join(' ');
    return cls ? `<span class="${cls}">${escape(ch)}</span>` : escape(ch);
  }).join('');
}

// Dates arrive in the hand of whoever handled the paper: typed, stamped or written.
const ROMAN = {Jan:'i',Feb:'ii',Mar:'iii',Apr:'iv',May:'v',Jun:'vi',Jul:'vii',Aug:'viii',Sep:'ix',Oct:'x',Nov:'xi',Dec:'xii'};
const handDate = date => { const [d, m, y] = String(date ?? '').split(' '); return `<span class="hand-date">${escape(d+'.'+(ROMAN[m] ?? m)+'.'+String(y).slice(2))}</span>`; };

const hand = text => `<span class="form-hand"><span>${escape(text)}</span></span>`;
const serial = (r, mod, base = 0) => base + ((Number(r.id.replace(/\D/g,'')) || 1) * 37) % mod;

// Teleprinter tape comes off the machine as one ribbon; the clerk cuts it into strips of about one line.
function tapeStrips(words, width = 26) {
  const lines = [];
  for (const word of words.split(' ')) {
    const last = lines.at(-1);
    if (last && (last + ' ' + word).length <= width) lines[lines.length - 1] = last + ' ' + word;
    else lines.push(word);
  }
  return lines;
}

// A cipher telegram: precedence and routing strips, the decrypt pasted on in teleprinter tape.
function cableForm(e, r) {
  const [day,month,year] = dateOf(e.day).toUpperCase().split(' ');
  const dtg = String(day).padStart(2,'0') + String(9 + serial(r, 9)).padStart(2,'0') + String(serial(r, 6) * 10).padStart(2,'0') + 'Z '+month+' '+year.slice(-2);
  const words = e.text.toUpperCase().replace(/[’‘]/g,"'").replace(/\.(\s+|$)/g, (m, gap) => gap ? ' STOP ' : '').trim() + ' ENDS';
  return `<div class="cable-form">
    <div class="cable-class">Secret</div>
    <div class="cable-strip"><span><i>Precedence</i>PRIORITY</span><span><i>Date–time group</i>${dtg}</span><span><i>Serial</i>LM/${String(serial(r, 900, 100))}</span></div>
    <div class="cable-strip cable-route"><span><i>From</i>${escape(e.source.toUpperCase())}</span><span><i>To</i>${station.cover.toUpperCase()} ${station.name.toUpperCase()}</span><span><i>Groups</i>GR ${words.split(' ').length}</span></div>
    <div class="cable-text"><i>Text</i><p>${tapeStrips(words).map((line, i) => `<span class="cable-tape" style="--tilt:${[-.4,.3,-.2,.5,-.5,.2][i % 6]}deg;--shift:${[0,2,-1,1,3,-1][i % 6]}px">${escape(line)}</span>`).join('')}</p></div>
    <div class="cable-foot">${r.investigation ? dater(dateOf(e.day)) : ink(e.supports)}<span class="cable-recd"><i>Time recd</i>${handDate(dateOf(e.day))} <span class="hand-date">${String(9 + serial(r, 8)).padStart(2,'0')}${String(serial(r, 5) * 10 + 5).padStart(2,'0')}</span></span></div>
    <div class="cable-class">Secret</div>
  </div>`;
}

// The Magistrat's archive seal, struck in violet ink.
const archiveSeal = `<svg class="archive-seal" viewBox="0 0 100 100" aria-hidden="true"><defs><path id="seal-ring" d="M50,50 m-36,0 a36,36 0 1,1 72,0 a36,36 0 1,1 -72,0"/></defs>
  <circle cx="50" cy="50" r="47" fill="none" stroke="currentColor" stroke-width="2.4"/><circle cx="50" cy="50" r="27" fill="none" stroke="currentColor" stroke-width="1.2"/>
  <text font-size="10.5" letter-spacing="1.6"><textPath href="#seal-ring">MAGISTRAT ${station.name.toUpperCase()} · ARCHIV ·</textPath></text>
  <text x="50" y="47" text-anchor="middle" font-size="9">REG.</text><text x="50" y="60" text-anchor="middle" font-size="9">1949</text></svg>`;

function policeForm(e) {
  return sheet([
    cell('Occurrence no.',typed(e.number)),cell('Date',typed(dateOf(e.observed))),cell('Time',typed(e.time)),
    cell('Place of occurrence',typed(e.place),'form-span3'),
    ruled('Statement of reporting officer',`<blockquote>${typed(e.text)}</blockquote>`),
    cell('Rank and name',typed('Sgt '+e.officer),'form-span2'),cell('Collar no.',typed(e.badge)),
    stampBox(dater(dateOf(e.day)),'Received at station','form-span1'),
    `<div class="form-cell form-sign form-span2"><span class="form-label">Signed</span>${hand(e.officer)}</div>`,
  ]);
}

// A certified extract: a fill-in certificate above one ruled line of the register, sealed and signed.
function extractForm(e, r) {
  const entry = serial(r, 800, 100);
  return `<div class="extract-form">
    <p class="extract-cert">Certified a true extract from the <span class="fill">${escape(e.source)}</span>, entry no. <span class="fill">${entry}</span>, taken for file <span class="fill">${escape(r.id)}</span>.</p>
    <table class="extract-ledger"><thead><tr><th>No.</th><th>Date</th><th>Particulars</th></tr></thead>
      <tbody><tr><td>${typed(entry)}</td><td>${typed(dateOf(e.day).replace(/ \d{4}$/,''))}</td><td>${typed(e.text)}</td></tr></tbody></table>
    ${e.photograph ? photographicPrint(e.photograph.plate,escape(e.photograph.caption)) : ''}
    <span class="registry-no" aria-hidden="true">${String((serial(r, 97, 3) * 4129 + 18233) % 90000 + 1000).padStart(5,'0')}</span>
    <div class="extract-foot"><div class="extract-seal">${r.investigation ? dater(dateOf(e.day)) : ink(e.supports)}</div>
      <div class="extract-sign">${hand('pp. Registrar')}<span>Certifying officer</span></div>${archiveSeal}</div>
  </div>`;
}

// A duplicated digest: the third carbon of five, with its distribution ticked off.
function digestForm(e, r, base) {
  const n = serial(r, 60, 20);
  return `<div class="digest-form">
    <div class="digest-head"><span>${typed(`${station.name.toUpperCase()} DISTRICT DIGEST`)}</span><span>${typed('No. '+n+'   Copy 3 of 5')}</span></div>
    <div class="digest-rule" aria-hidden="true">${'='.repeat(60)}</div>
    <div class="digest-dist">${typed('Distribution:')} ${['Station','Registry','Liaison','Carrow Street'].map(k => `<span class="digest-tick">${typed('['+(k === 'Registry' ? 'X' : ' ')+'] '+k)}</span>`).join(' ')}</div>
    <div class="digest-rule" aria-hidden="true">${'-'.repeat(60)}</div>
    <ol class="digest-items" start="${serial(r, 9, 2)}"><li>${typed(e.text)}</li></ol>
    <div class="digest-source">${typed('Drawn from: '+(base?.source ?? 'register'))} · <span class="nowrap">${typed(dateOf(e.day))}</span></div>
    <span class="paper-stamp adverse">Copy</span>
  </div>`;
}

// A minute sheet: feint-ruled foolscap with a red margin for minute numbers. Each minute is typed
// on the rules and closed with the writer's initials and date, as the file passes desk to desk.
function minuteSheet(file, subject, minutes, initials, date) {
  return `<div class="minute-form">
    <div class="minute-ref"><i>File no.</i><b>${typed(file)}</b></div>
    <div class="minute-cols" aria-hidden="true"><span>No.</span><span>Minute</span></div>
    <div class="minute-body">
      <p class="minute-subject">${typed(subject.toUpperCase())}</p>
      ${minutes.map((html, i) => `<div class="minute-entry"><span class="minute-no">${i+1}.</span><p>${html}</p></div>`).join('')}
      <div class="minute-sig">${hand(initials)}${handDate(date)}</div>
    </div>
  </div>`;
}

function contactForm(a, agent, peer, statement = peer ? 'Statement of witness' : 'Statement of source', remarks = '') {
  const kinds = ['Firsthand','Relayed'];
  const handler = AGENTS.find(person => person.id === agent.id)?.handler ?? '';
  return sheet([
    cell(peer ? 'Witness' : 'Source', typed(agent.codename)), cell(remarks ? 'Ref. report' : 'Report no.', typed(a.reportId ?? '')), cell('Date of contact', typed(a.date)),
    cell('Access', kinds.includes(a.kind) ? ticks(kinds, a.kind) : escape(a.kind), 'form-span2 form-access'), cell('Subject', typed(a.subject)),
    ruled(statement, `<blockquote>${typed(a.testimony)}</blockquote>`),
    stampBox(a.investigation ? dater(a.date) : ink(a.supports)),
    `<div class="form-cell form-sign"><span class="form-label">Handler</span><span class="form-hand"><span>${escape(handler)}</span></span></div>`,
    remarks ? cell('Remarks', typed(remarks), 'form-span3') : '',
  ]);
}

export function reportPapers(r, view, warnings, grades) {
  const papers = [];
  function add(key, stock, office, title, body, {cardAgent, date, form, bare, xref} = {}) {
    const tag = cardAgent ? 'a' : 'section';
    const navigation = cardAgent ? `href="#agent/${encodeURIComponent(cardAgent.id)}" aria-label="Open ${escape(cardAgent.codename)}’s personnel file"` : 'tabindex="-1"';
    // A record card is a Rolodex card: its tab carries the agent's name, cut at a place of its own.
    const slot = cardAgent ? Math.max(0, view.agents.findIndex(person => person.id === cardAgent.id)) % 6 : 0;
    const tab = cardAgent ? `<span class="card-tab" style="--slot:${slot}">${escape(cardAgent.codename)}</span>` : '';
    papers.push(`<${tag} class="desk-paper ${stock}" ${navigation}${cardAgent ? ` style="--slot:${slot}"` : ''} data-paper="${escape(key)}" data-title="${escape(cardAgent ? cardAgent.codename+'’s record card' : title)}">
      ${tab}${form ? `<header class="form-header"><div class="form-org"><small>${escape(form.org)}</small><h2>${escape(form.name)}<span class="sr-only"> · ${escape(title)}</span></h2></div><span class="form-no">${escape(form.no)}</span></header>`
        : bare ? `<h2 class="sr-only">${escape(title)}</h2>`
        : `<header><div class="paper-index"><small>${escape(office)}</small>
        ${date ? '<small>'+escape(date)+'</small>' : ''}</div><h2>${escape(title)}</h2></header>`}${body}${form?.imprint ? '<div class="form-imprint">'+escape(form.imprint)+'</div>' : ''}${xref?.trim() ? '<div class="paper-xref">'+xref+'</div>' : ''}</${tag}>`);
  }

  function account(a, peer) {
    a = {...a, investigation:r.investigation, reportId: r.id, date: dateOf(r.opened)};
    const agent = view.agents.find(person => person.id === a.agentId);
    const name = agent.codename;
    const key = peer ? 'witness' : 'agent';
    add(key,'field-report account-section',peer ? 'Independent witness statement' : 'Field section · Contact report',name+'’s account',
      contactForm(a, agent, peer), {xref: `${compareLink(key+'-record','Consult source card')}${!peer && r.peer ? compareLink('witness','Compare witness statement') : ''}
      ${!peer && r.answer ? compareLink('meeting','Read further statement') : ''}
      ${!peer && r.petitionText ? compareLink('petition','Read attached petition') : ''}
      ${!peer && agent.canQuestion && r.askInTime ? '<button type="button" class="compare-paper" data-action="question" data-value="'+escape(r.id)+'">Question '+escape(name)+' · statement tomorrow</button>' : ''}
      ${!peer && r.answerDue ? '<small class="paper-due">Further statement expected tomorrow</small>' : ''}`, form: {org: `Overseas Research Bureau · ${station.name}`, name: peer ? 'Witness Statement' : 'Contact Report', no: peer ? 'FS 7a' : 'Form FS 7', imprint: 'Carrow Street Press · 5m · 3/50'}});
    const rows = Object.entries(agent.record.subjects[a.subject] ?? {});
    const letter = peer ? agent.grades[a.subject] : r.sourceGrade;
    add(key+'-record','source-card','Personnel registry · '+a.subject,'Record card',
      `<div class="card-head"><div class="card-print"><small>Personnel registry</small><b>Record card</b></div><span class="card-crypt">${typed(name.toUpperCase())}</span></div>
      <div class="card-subject"><i>Subject</i><span>${typed(a.subject)}</span></div>
      <div class="card-id">${photographicPrint(agent.id,'',true)}
        <dl class="card-fields">
          <div><dt>${peer || !r.decision ? 'Standing grade' : 'Grade at filing'}</dt>
            <dd class="card-grade"><span class="card-box">${typed(letter)}</span><span>${typed(grades[letter])}</span></dd></div>
          <div><dt>Accounts on this subject</dt>
            ${rows.length ? rows.map(([kind,n]) => '<dd>'+typed(kind+' · '+n.correct+' of '+n.total+' borne out')+'</dd>').join('') : '<dd>'+typed('No settled accounts.')+'</dd>'}</div>
        </dl></div>`, {cardAgent: agent, bare: true});
  }
  account(r,false);
  if (r.investigation) {
    const w = view.investigation;
    const subject = view.agents.find(a=>a.id===r.investigation.subjectId);
    const interview = subject && r.investigation.interview && subject.canQuestion
      ? '<button type="button" class="compare-paper" data-action="interview-crown">Interview CROWN · statement tomorrow</button>' : '';
    const tasks = r.watchOptions.map(({sectorId,days,lead})=>{
      const sector = pack.SECTORS.find(s=>s.id===sectorId);
      const posted = view.team.sectorId===sectorId;
      const arriving = view.team.next===sectorId;
      const today = days.includes(w.day);
      const next = days.includes(w.day+1);
      const status = posted && today ? 'Watching today' : posted && view.team.next ? 'Leaving tonight' : arriving ? 'Ordered for tomorrow' :
        posted ? 'In place' : !next ? (today ? 'Too late to move' : 'Later this week') :
        view.team.next ? 'Team committed' : '';
      const action = status ? `<small>${status}</small>` :
        `<button type="button" class="compare-paper" data-action="team" data-value="${sectorId}">Post team tomorrow</button>`;
      return `<div class="watch-order"><a class="text-link" href="#sector/${sectorId}">${escape(sector.name)}</a> · ${days.map(d=>dateOf(w.start+d-1).split(' ').slice(0,2).join(' ')).join(' / ')}<br>${escape(lead)} ${action}</div>`;
    }).join('');
    const personnel = subject ? `<a class="text-link" href="#agent/${subject.id}">Open ${subject.codename}’s personnel file</a>` : '';
    const check = r.canCheck ? `<button type="button" class="compare-paper" data-action="check" data-value="${escape(r.id)}">Commission a registry check · result tomorrow</button>`
      : r.checkDue ? '<small class="paper-due">Registry extract expected tomorrow</small>'
      : !r.decision && view.checkBusy && !r.evidence.some(e=>e.instrument==='registry') ? '<small class="paper-due">Registry engaged today</small>' : '';
    add('estimate','estimate-card','Assessment section','Station brief',
      minuteSheet(r.id,r.title,[typed(r.investigation.stakes),
        typed(r.watchLead),
        ...(r.liaisonDue ? [typed('Liaison telegram due '+dateOf(r.liaisonDue)+'.')] : []),
        typed('Check where each account originated. Two papers may be quoting the same witness.'),
        typed('Lift an article from the newspapers and drag it onto this report to compare it here.')],
        'H. of S.',dateOf(r.opened)),
      {form:{org:station.name+' Station · Assessment Section',name:'Minute Sheet',no:'Form G 4'},xref:check+interview+personnel+tasks});

    // Newspapers reach a file only as the player's own clippings, newest first.
    // An open file can lose a clipping; a filed one keeps what it was filed with.
    const open = !r.decision && !r.outcome;
    for (const id of (w.clips?.[r.id] ?? []).slice().reverse()) {
      const [paperId, piece] = id.split(':');
      const p = w.papers.find(p => String(p.id)===paperId && p.issue);
      const brand = p && pack.investigation.press[p.issue.index];
      const cut = p && clipping(w,p,brand,piece);
      if (!cut) continue;
      add('clip-'+id,'clip-copy','',dateOf(w.start+p.day-1)+' · '+brand.name+(cut.label ? ' · '+cut.label : ''),cut.html,
        {bare:true,xref:`<a class="text-link" href="#press/${p.id}">Open full edition</a>${open ? `<button type="button" class="compare-paper" data-action="unclip" data-value="${escape(r.id+'|'+id)}">Remove clipping</button>` : ''}`});
    }
    for (const p of w.papers.slice().reverse()) {
      const date = dateOf(w.start+p.day-1);
      const late = p.id>r.investigation.lastPaper ? 'After filing · ' : '';
      const key = 'paper-'+p.id;
      if (p.reportId!==r.id) continue;
      if (p.kind==='interview') {
        const source = view.agents.find(a=>a.codename==='CROWN');
        add(key,'field-report account-section','Field section',late+date+' · '+p.title,
          contactForm({investigation:true,reportId:'K-03',date:dateOf(w.start+p.day-2),
            kind:'Firsthand',subject:'Tenancies',testimony:p.text},source,false,'Statement of source','Received '+date),
          {form:{org:'Overseas Research Bureau · '+station.name,name:'Supplementary Statement',no:'FS 7b'}});
      }
    }
  }
  if (r.answer) add('meeting','field-report account-section','Field section · Further statement','Further statement',
    `${contactForm({...r, reportId: r.id, date: dateOf(r.answer.day), testimony: r.answer.text, supports: r.answer.supports}, view.agents.find(person => person.id === r.agentId), false, 'Further statement of source', 'Supplements contact report '+r.id+'. Same source.')}`, {form: {org: `Overseas Research Bureau · ${station.name}`, name: 'Supplementary Statement', no: 'FS 7b', imprint: 'Carrow Street Press · 5m · 3/50'}});
  if (r.peer) account(r.peer,true);

  const received = [...r.evidence,...r.laterEvidence];
  const original = received.find(e => e.family === r.id+'/document' && !e.echo);
  const recordKey = e => e.family + (e.echo ? '/copy' : '');
  for (const e of received) {
    if (e.instrument === 'police') {
      const late = r.laterEvidence.includes(e) ? 'After filing · ' : '';
      const note = view.investigation.officerNote;
      const rating = `<div class="officer-note">Private assessment · Sgt Eder
        ${[['trust','Trust'],['open','Undecided'],['doubt','Doubt']].map(([key,label])=>
          `<button type="button" data-action="officer" data-value="${key}" aria-pressed="${note===key}" ${view.investigation.debrief?'disabled':''}>${label}</button>`).join('')}</div>`;
      add(e.family,'police-report','Borough police',late+e.source+' · '+dateOf(e.day),policeForm(e),
        {xref:rating,form:{org:station.name+' Borough Police · Duty Office',name:'Police Report',no:'Form P 6'}});
      continue;
    }
    if (e.instrument === 'watch') { surveillance(e); continue; }
    const liaison = e.family === r.id+'/liaison' || e.family.startsWith(r.id+'/liaison/');
    const watched = e.instrument === 'watch';
    const base = received.find(other => other.family === e.family && !other.echo);
    const copy = e.echo && base ? compareLink(recordKey(base),'Compare original · '+base.source) : '';
    add(recordKey(e),'return-sheet evidence-item '+(e.echo ? 'carbon-copy' : liaison ? 'liaison-wire' : watched ? 'watch-sheet' : 'register-extract'),
      e.echo ? 'Registry carbon' : liaison ? 'Incoming cable · Independent return' : watched ? 'Watch report · Independent observation' : 'Certified extract · Independent record',(r.investigation && r.laterEvidence.includes(e) ? 'After filing · ' : '')+e.source,
      liaison ? cableForm(e, r) : e.echo ? digestForm(e, r, base) : extractForm(e, r),
      liaison ? {form: {org: 'Military Liaison Mission · Signals', name: 'Cipher Telegram', no: 'Army Form C 2128', imprint: 'Wt. 3741 · 50m pads · 8/50'}}
      : e.echo ? {bare: true, xref: copy}
      : {form: {org: `Magistrat of ${station.name} · Records Office`, name: 'Certified Extract', no: 'Form R 12', imprint: 'Magistrat Printing Office · 2/49'}});
  }

  // The surveillance team files material, not prose: a strip of prints, an aerial
  // frame or a line intercept. The picture shows the claim as it is: supported when true, disputed when false.
  function surveillance(e) {
    const n = Number(r.id.replace(/\D/g,'')) || 1;
    const clock = (h,m) => String(h).padStart(2,'0')+':'+String(m).padStart(2,'0');
    const hour = 7 + (n*5) % 13, minute = (n*17) % 60;
    const seen = dateOf(e.observed ?? e.day-1);
    const place = e.source.replace(/^Surveillance(?: team)? · /,'');
    const late = r.decision && e.day > r.decision.day;
    const filed = typed(dateOf(e.day)) + (late ? ' <span class="sv-late">After filing</span>' : '');
    const strip = fields => `<div class="sv-strip" style="--cols:${fields.length % 3 ? 2 : 3}">${fields.map(([label, value]) => `<span><i>${escape(label)}</i><b>${value}</b></span>`).join('')}</div>`;
    const teamHand = text => `<span class="sv-typed">${typed(text)}</span>`;
    const foot = who => `<div class="sv-foot">${r.investigation ? dater(dateOf(e.day)) : ink(e.supports)}<span class="sv-sign"><i>${escape(who)}</i>${teamHand('Obs. '+(2+n%4))}</span></div>`;
    const header = (name, no) => ({form: {org: `${station.name} Station · Surveillance Section`, name, no, imprint: 'Carrow Street Press · 5m · 3/50'}});
    const m = e.material;
    const printStyle = kind => { const url = surveillancePrint(r.print, kind, e.supports, e.plate); return url ? ` style="--sv-print:url('${url}')"` : ''; };
    if (e.medium === 'log') {
      add(e.family,'surveillance-paper','Surveillance team',e.source,
        strip([['Post',typed(place)],['Observed',teamHand(seen)],['Filed',filed]])+
        ruled('Observation',typed(e.text))+foot('Observer'),header('Surveillance Log','Form SV 2'));
    } else if (e.medium === 'aerial') {
      const sortie = (40+n%60)+'/'+(100+(n*7)%900);
      add(e.family,'surveillance-paper aerial-paper','Surveillance team · Aerial reconnaissance','Sortie '+sortie+' · '+place,
        `${strip([['Sortie', typed(sortie)], ['Print', typed(String((n*37)%1000).padStart(4,'0'))], ['Scale', typed('1:'+(8+n%5)+'000')], ['Area', typed(place)], ['Cover', teamHand(seen.replace(/ \d{4}$/,''))], ['Filed', filed]])}
        <figure class="aerial-frame"><div class="aerial-print${e.plate?' wide-frame':''}" role="img" aria-label="Aerial photograph of ${escape(place)}"${printStyle('aerial')}>
          <i class="fiducial tl"></i><i class="fiducial tr"></i><i class="fiducial bl"></i><i class="fiducial br"></i>
          <span class="aerial-scale">0 — 100 M</span><span class="aerial-north" aria-hidden="true">N<b>↑</b></span></div>
          <span class="aerial-data">FR ${String((n*37)%1000).padStart(4,'0')} · ${(8+n%5)*1000} FT · ${clock(hour,minute)}</span>
          <figcaption><i>Interpretation</i><span class="sv-typed sv-note">${typed(m?.note ?? e.text)}</span></figcaption></figure>
        ${foot('Interpreter')}`, header('Photographic Interpretation Report', 'Form PI 1'));
    } else if (e.medium === 'intercept') {
      const lines = m ?? [['MONITOR', e.text]];
      const tap = place.slice(0,1)+'-'+(2+n%9), reel = String(3+n%17);
      add(e.family,'surveillance-paper intercept-paper','Surveillance team · Line intercept','Tap '+tap+' · Reel '+reel,
        `${strip([['Tap', typed(tap)], ['Reel', typed(reel)], ['Time', typed(clock(hour,minute))], ['Call', typed(n % 2 ? 'Incoming' : 'Outgoing')], ['Exch.', typed(place)], ['Dur.', typed((2+n%4)+' min')]])}
          <dl class="intercept-transcript">${lines.map(([who,said]) => `<dt>${typed(who.toUpperCase()+':')}</dt><dd>${typed(said, {restrike: true})}</dd>`).join('')}</dl>
          <div class="intercept-end" aria-hidden="true">${typed('— END OF EXTRACT —')}</div>
          <div class="intercept-precis"><i>Monitor’s précis</i><span class="sv-typed sv-note">${typed(e.text)}</span></div>
          <div class="sv-dates">${strip([['Recorded', teamHand(seen.replace(/ \d{4}$/,''))], ['Filed', filed]])}</div>
          ${foot('Monitor')}`, header('Line Monitoring Transcript', 'Form LM 6'));
    } else {
      const frames = [0,1,2].map(i => 14+(n*3)%20+i);
      const captions = m ?? ['','',''];
      const roll = String(5+n%30);
      add(e.family,'surveillance-paper contact-paper','Surveillance team · Contact prints','Roll '+roll+' · '+place,
        `${strip([['Post', typed(place)], ['Roll', typed(roll)], ['Observed', teamHand(seen.replace(/ \d{4}$/,''))], ['Filed', filed]])}
        <figure class="contact-strip"><div class="contact-sheet"${printStyle('street')}><div class="contact-frames">${frames.map((f,i) =>
          `<div class="contact-frame${i === 1 ? ' marked' : ''}" role="img" aria-label="Surveillance photograph, frame ${f}${i === 1 ? ', marked' : ''}"><span>${f}</span></div>`).join('')}</div>
          <span class="contact-edge">KODAK SAFETY FILM · 5062</span></div>
          ${m ? '' : '<figcaption class="sv-typed sv-note">'+typed(e.text)+'</figcaption>'}</figure>
        ${m ? `<table class="sv-log"><thead><tr><th>Frame</th><th>Time</th><th>Observation</th></tr></thead><tbody>${captions.map((c,i) => {
          const [, time, said] = String(c).match(/^(\d{1,2}[:.]\d{2})\s*[—–-]\s*(.*)$/) ?? [null, '', c];
          return `<tr><td>${teamHand(String(frames[i]))}</td><td>${teamHand(time)}</td><td>${teamHand(said)}</td></tr>`;
        }).join('')}</tbody></table>` : ''}
        ${foot('Observer')}`, header('Surveillance Log', 'Form SV 2'));
    }
  }

  if (r.investigation) return comparisonTable(papers);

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
  const check = r.canCheck ? '<button type="button" class="compare-paper" data-action="check" data-value="'+escape(r.id)+'">Commission a registry check · result tomorrow</button>'
    : !r.decision && !r.checkDue && !received.some(e => e.family === r.id+'/check') && view.checkBusy ? '<small class="paper-due">The registry is engaged on another check today</small>' : '';
  add('estimate','estimate-card',r.decision ? 'Assessment section · At filing' : 'Assessment section · Working file','Station estimate',
    minuteSheet(r.id, r.title, [
      typed(`Before the returns, the station put the chance at ${r.prior}%${r.localPrior !== r.prior ? ', adjusted from '+r.localPrior+'% locally after findings elsewhere in the city' : ''}. ${weight}`, {restrike: true}),
      typed('Weigh the personal testimony separately.'),
      typed('Assessment: ')+'<span class="estimate-reading minute-assess">'+typed(estimates[credibilityGrade(r.confidence)-1].toUpperCase())+'</span>.',
    ], 'H. of S.', dateOf(r.decision ? r.decision.day : view.day)), {xref: `${returns}${check}${refs.length ? '<footer><small>Related findings</small>'+refs.join('')+'</footer>' : ''}
    ${r.previous && !r.references.includes(r.previous) ? '<footer><small>Previous assignment</small>'+relatedFile(r.previous)+'</footer>' : ''}
    ${pending.length ? '<footer><small>Returns outstanding</small>'+pending.map(line => '<p>'+escape(line)+'</p>').join('')+'</footer>' : ''}`, form: {org: `${station.name} Station · Assessment Section`, name: 'Minute Sheet', no: 'Form G 4', imprint: 'Carrow Street Press · 20m · 1/50'}});
  if (r.petitionText) add('petition','welfare-minute','Welfare office · Petition','Request for advice',
    `<ol class="questionnaire">
      <li><span class="q">Matter on which advice is sought</span><span class="a">${typed(r.id+' · '+r.title)}</span></li>
      <li><span class="q">Particulars</span><span class="a">${typed(r.petitionText)}</span></li>
      <li><span class="q">Date received</span><span class="a stamp-box">${dater(dateOf(r.opened))}</span></li>
    </ol>
    <span class="registry-no" aria-hidden="true">${String((serial(r, 89, 5) * 7919 + 40213) % 90000 + 1000).padStart(5,'0')}</span>
    <div class="office-use"><i>For office use only</i><p>Without a timely cable, the petitioner will proceed as if the claim is ${r.unaided ? 'true' : 'false'}.</p></div>`,
    {form: {org: `Magistrat of ${station.name} · Welfare Office`, name: 'Request for Advice', no: 'Form W 3', imprint: 'Magistrat Printing Office · 1/51'}});
  if (warnings.length) add('watch','welfare-minute','Station security','Observation minute',minuteSheet(r.id, r.title, warnings.map(note => {
      const [source, ...details] = note.split(' · ');
      return details.length ? '<span class="note-source">'+typed(source.toUpperCase()+':')+'</span> '+typed(details.join(' · ')) : typed(note);
    }), 'S.O.', dateOf(view.day)), {form: {org: `${station.name} Station · Security Section`, name: 'Minute Sheet', no: 'Form G 4', imprint: 'Carrow Street Press · 20m · 1/50'}});

  return comparisonTable(papers);
}

function comparisonTable(papers) {
  // The pickers sit on the desk; only the two papers under comparison lie in the open manila folder.
  return `<div class="paper-table"><div class="paper-picks">${['Read paper','Compare with'].map((label,i) =>
    '<div class="paper-pick"><label for="paper-'+i+'">'+label+'</label><select id="paper-'+i+'"></select></div>').join('')}</div>
    <div class="paper-folder"><div class="paper-bays"><div class="paper-bay"></div><div class="paper-bay"></div></div></div>
    <div class="file-copies" hidden>${papers.join('')}</div></div>`;
}

// Keep the pair under examination when a day advances or a filing is undone.
let reading;
export function comparePapers(app, reportId, incoming) {
  const tray = app.querySelector('.file-copies');
  const papers = new Map([...tray.children].map(el => [el.dataset.paper,el]));
  const picks = [...app.querySelectorAll('.paper-pick select')];
  const bays = [...app.querySelectorAll('.paper-bay')];
  if (reading?.id !== reportId) reading = {id:reportId, keys:['agent','estimate']};
  const delivery = incoming && [...papers.keys()].find(key=>encodeURIComponent(key)===incoming);
  if (delivery) reading = {id:reportId, keys:['agent',delivery]};
  function display() {
    picks.forEach((select,i) => {
      const paper = papers.get(reading.keys[i]);
      select.value = paper.dataset.paper;
      const bay = bays[i];
      const old = bay.querySelector('.desk-paper');
      if (old && old !== paper) tray.append(old);
      bay.append(paper);
    });
    fitClippings(app.querySelector('.paper-bays'));
  }
  function choose(i,key) {
    if (key === reading.keys[1-i]) reading.keys[1-i] = reading.keys[i];
    reading.keys[i] = key;
    display();
  }
  picks.forEach((select,i) => {
    for (const [key,el] of papers) select.add(new Option(el.dataset.title,key));
    select.onchange = () => choose(i,select.value);
    bays[i].onclick = event => {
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
