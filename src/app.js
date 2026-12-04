import {present, confirmAction} from './casefile/present.js';
import {useMarkStore, clearMarks, readCable} from './casefile/action-sheet.js';
import manual from '../OPERATIONS.md?raw';
import { dateOf, expectedReturn, lastFilingDay, reportTiming } from './filing-deadline.js';
import { likelihoodRatio } from './provenance.js';
import { icon } from './icons.js';
import { SECTORS } from './content.js';
import {
  newGame, restoreGame, stationView, catchUp, advanceDay, assessReport,
  meetAgent, gradeAgent, noteSuspect, handleSuspect,
} from './sim.js';

const app = document.querySelector('#app');
const fixture = app.stationFixture;
const SAVE_KEY = fixture?.saveKey ?? 'counterintel-veyr-station-v1';
useMarkStore(SAVE_KEY);
const announcement = document.querySelector('#announcement');
const tabs = [
  ['station', 'Desk', 'landmark'],
  ['reports', 'Register', 'file-text'],
  ['agents', 'Agents', 'users-round'],
  ['hq', 'Headquarters', 'radio'],
];
const pinPositions = [[45, 50], [53, 19], [20, 41], [78, 48], [21, 76], [61, 77]];
const sectorNumbers = ['I', 'II', 'III', 'IV', 'V', 'VI'];
const grades = {
  A: 'Reliable', B: 'Usually reliable', C: 'Fairly reliable',
  D: 'Usually unreliable', E: 'Unreliable', F: 'Insufficient record',
};
const credibilityLabels = {
  1: 'Highly probable', 2: 'Probably true', 3: 'Possibly true',
  4: 'Doubtful', 5: 'Improbable', 6: 'Insufficient evidence',
};
const escape = value => String(value ?? '').replace(/[&<>"']/g, c => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
}[c]));
const getSector = id => SECTORS.find(sector => sector.id === id);
const ref = id => String(id).toUpperCase();
const href = (name, id) => '#' + name + (id === undefined ? '' : '/' + encodeURIComponent(String(id)));
const link = (name, id, body, classes = '') =>
  `<a class="${classes}" href="${href(name, id)}">${body}</a>`;
const btn = (action, value, body, classes = 'button secondary', disabled = false) =>
  `<button type="button" data-action="${action}" data-value="${escape(value)}" class="${classes}" ${disabled ? 'disabled' : ''}>${body}</button>`;
const countLabel = (n, singular, plural = singular + 's') => `${n} ${n === 1 ? singular : plural}`;
const fields = pairs => `<dl class="field-grid">${pairs.map(([label, value]) =>
  `<div><dt>${escape(label)}</dt><dd>${escape(value)}</dd></div>`).join('')}</dl>`;
const panelTitle = (title, glyph, end = '') =>
  `<div class="panel-heading"><h2>${icon(glyph)}${escape(title)}</h2>${end}</div>`;
const back = (name, title) => link(name, undefined, `<span aria-hidden="true">←</span> ${escape(title)}`, 'back-link');
const empty = message => `<p class="empty-state">${escape(message)}</p>`;

let storageAvailable = true;
let protectedSave = false;
let state;
let absenceDay;
try {
  const saved = localStorage.getItem(SAVE_KEY);
  try {
    if (!saved) clearMarks();
    state = saved ? restoreGame(saved, Date.now()) : (fixture?.initialState() ?? newGame());
    if (saved && state.day > JSON.parse(saved).day) absenceDay = state.day;
  } catch {
    protectedSave = true;
    state = newGame();
  }
} catch {
  state = newGame();
  storageAvailable = false;
}
let view = stationView(state);
const topicName = topic => topic === 'personnel' ? 'Personnel' : 'Movement';
let lastRoute;
let reportFilter = 'open';
const draftBelief = new Map();

function save() {
  if (protectedSave) return;
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify(state));
    storageAvailable = true;
  } catch {
    storageAvailable = false;
  }
}

function readRoute() {
  let [page = 'station', value] = location.hash.slice(1).split('/');
  try { value = value && decodeURIComponent(value); } catch { value = undefined; }
  if (page === 'report' && !view.reports.some(r => String(r.id) === value)) page = 'reports';
  if (page === 'agent' && !view.agents.some(a => String(a.id) === value)) page = 'agents';
  if (page === 'sector' && !getSector(value)) page = 'station';
  if (!['station', 'sector', 'reports', 'report', 'agents', 'agent', 'hq', 'reference'].includes(page)) page = 'station';
  return { page, value };
}

function header(page) {
  const active = ({ sector: 'station', report: 'reports', agent: 'agents' })[page] || page;
  return `<a class="skip-link" data-action="skip" href="#desk-content">Skip to desk</a>
    <header class="site-header"><div class="header-inner">
      ${strip()}
      <nav class="main-nav" data-object="dividers" aria-label="Station navigation">
        ${tabs.map(([id,title]) => {
          const count = id === 'reports' ? dueToday().length : id === 'hq' ? Number(Boolean(view.hq.requirement && readCable()!==view.hq.requirement.id)) : null;
          const desc = id === 'reports' ? 'files due today' : 'unread cables';
          return `<a href="#${id}" ${id === active ? 'aria-current="page"' : ''}><span>${title}</span>${count===null ? '' : `<small class="drawer-count" aria-label="${count} ${desc}">${count}</small>`}</a>`;
        }).join('')}
        <a href="#reference" class="binding-tab" aria-label="Standing orders" ${active==='reference'?'aria-current="page"':''}>Standing orders</a>
      </nav>
    </div></header>`;
}

function pageHeading(title, detail = '') {
  return `<div class="${detail ? 'file-heading' : 'sr-only'}"><h1 tabindex="-1">${escape(title)}</h1>${detail ? '<p>' + escape(detail) + '</p>' : ''}</div>`;
}

const trustOnScale = value => Number(value.toFixed(1)).toString().replace('-','−') + ' of ±10';
const dueToday = () => view.reports.filter(r => !r.decision && lastFilingDay(r) === view.day);

function strip() {
  const due = dueToday().length;
  const open = view.reports.filter(r => !r.decision).length;
  return `<div class="station-strip" data-object="docket">
    <span class="docket-cell"><small>${dateOf(view.day).replace(/ (\d{4})$/,'<span class="docket-year"> $1</span>')}</small><b>Day ${view.day}</b></span>
    <a class="docket-cell trust-link" href="#hq/return" aria-label="Station Return, trust ${trustOnScale(view.hq.trust)}"><small>Trust</small><b>${trustOnScale(view.hq.trust)}</b></a>
    <span class="docket-cell docket-files"><b class="${due ? 'due-ink' : ''}">Due today ${due}</b><small>Open ${open}</small></span>
    <button type="button" class="strip-control" data-action="advance" aria-label="Advance day"><span>Advance</span></button></div>`;
}

const manualSections = manual.trim().split(/^## /m).slice(1).map(section => {
  const [title, ...paragraphs] = section.trim().split(/\n\s*\n/);
  return {title, id: title.toLowerCase().replace(/^the /, '').split(' ')[0], paragraphs};
});
const help = section => link('reference', section, 'How this works<span class="sr-only"> · ' +
  escape(manualSections.find(item => item.id === section).title) + '</span>', 'text-link');

function referencePage() {
  return pageHeading('Operations manual', 'Veyr station') +
    '<nav class="manual-index" aria-label="Manual sections">' + manualSections.map(section => link('reference', section.id, escape(section.title), 'text-link')).join('') + '</nav>' + manualSections.map(({title, id, paragraphs}) =>
    `<section id="manual-${id}" class="panel panel-body"><h2 tabindex="-1">${escape(title)}</h2>
    ${paragraphs.map(p => '<p>' + escape(p).replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') + '</p>').join('')}</section>`).join('');
}

const requested = r => r.id === view.hq.requirement?.id;

function reportRows(reports, { leadWithDeadline = false } = {}) {
  return `<div class="report-list">${reports.map(r => {
    const agent = view.agents.find(a => a.id === r.agentId);
    const timing = reportTiming(r, view.day);
    const deadline = leadWithDeadline ? `<strong class="due-deadline${lastFilingDay(r) === view.day ? ' due-today' : ''}">${timing}</strong>` : '';
    return link('report', r.id, `<span class="report-row-main">${deadline}<strong>${escape(r.title)} · ${escape(agent.codename)}</strong>
      <small>${escape(ref(r.id))} · ${escape(getSector(r.sectorId).name)}${leadWithDeadline ? '' : ' · ' + timing}${r.decision ? '' : ' · Awaiting decision'} · Source ${r.sourceGrade} · Info ${r.credibility}${requested(r) ? ' · HQ request' : ''}</small></span>`, 'report-row');
  }).join('')}</div>`;
}

function signs(r) {
  return [r.remark, r.answer?.remark, r.warning && 'Porter’s note · Visitor asking about ' + r.agentId.toUpperCase() + '’s hours'].filter(Boolean);
}

function station() {
  const open = view.reports.filter(r => !r.decision).sort((a,b) =>
    Number(requested(b)) - Number(requested(a)) || (lastFilingDay(a) ?? Infinity) - (lastFilingDay(b) ?? Infinity));

  const warnings = new Set(view.reports.filter(r => !r.outcome && signs(r).length).map(r => r.sectorId));
  return `${pageHeading('Station desk')}
    <section class="panel">${panelTitle('Due', 'layers', help('cables'))}
    ${open.length ? reportRows(open, { leadWithDeadline: true }) : empty('No reports awaiting judgment')}</section>
    <section class="panel map-panel">${panelTitle('Sector map', 'map-pin', '<span class="section-meta">City of Veyr</span>')}
      <div class="sector-map"><img class="map-art" src="${import.meta.env.BASE_URL}station-map.svg" alt="">
        ${SECTORS.map((s,i) => {
          const files = open.filter(r => r.sectorId===s.id);
          const first = files[0];
          const label = first ? 'Open '+first.id+', '+s.name+', '+countLabel(files.length,'pending file') : 'Open '+s.name+' sector';
          return `<a href="${first ? href('report',first.id) : href('sector',s.id)}" data-sector="${s.id}" class="map-pin${first?' has-reports':''}" aria-label="${escape(label)}${warnings.has(s.id)?', warning signs':''}" style="left:${pinPositions[i][0]}%;top:${pinPositions[i][1]}%">
            <span class="pin-code">${sectorNumbers[i]}${files.length>1?`<small class="pin-count">${files.length}</small>`:''}</span><span class="pin-name">${escape(s.name)}${warnings.has(s.id)?' '+icon('triangle-alert'):''}</span></a>`;
        }).join('')}
      </div><div class="map-caption"><span>Veyr · sector boundaries</span><span class="map-key">Red pins · pending files</span>${warnings.size?`<span class="map-warning">${icon('triangle-alert')} Warning signs · ${countLabel(warnings.size,'sector')}</span>`:''}</div>
    </section>`;
}

function sectorPage(id) {
  const sector = getSector(id);
  const assigned = view.agents.filter(a => a.sectorId === id);
  const reports = view.reports.filter(r => r.sectorId === id || assigned.some(a => a.id === r.peer?.agentId));
  return `${back('station', 'Station desk')}${pageHeading(sector.name, 'Sector ' + sectorNumbers[SECTORS.indexOf(sector)] + ' · ' + sector.description)}
    <div class="detail-grid"><section class="panel file-sheet">${panelTitle('Sector reporting', 'file-text', help('city'))}
    ${reports.length ? reportRows(reports) : empty('No reports received')}
    </section><section class="panel side-sheet">${panelTitle('Agent files', 'users-round')}${agentList(assigned)}</section></div>`;
}

function reportsPage(filter) {
  const types = [['open', 'Awaiting decision', r => !r.decision], ['pending', 'Filed', r => r.decision && !r.outcome], ['settled', 'Findings', r => r.outcome], ['outgoing', 'Outgoing cables', r => r.decision?.disposition === 'send'], ['all', 'All reports', () => true]];
  const groups = types.map(([key, name, match]) => ({key, name, reports: view.reports.filter(match)}));
  const group = groups.find(item => item.key === filter) ?? groups.find(item => item.key === reportFilter);
  reportFilter = group.key;
  return `${pageHeading('Report register')}
    <section class="panel"><div class="filter-bar" role="group" aria-label="Filter reports">
    ${groups.map(g => `<button type="button" class="filter-button ${g.key === reportFilter ? 'active' : ''}" data-action="filter" data-value="${g.key}" aria-pressed="${g.key === reportFilter}">${g.name} <span>${g.reports.length}</span></button>`).join('')}</div>
    ${group.reports.length ? reportRows(group.reports) : empty('There are no reports under this heading.')}</section>`;
}

function outcomeText(r) {
  if (!r.outcome) return '';
  return `<section class="file-section finding"><span class="eyebrow">Finding received · Day ${r.outcome.day}</span>
    <h2>${r.outcome.truth ? 'Claim confirmed' : 'Claim contradicted'}</h2><p>${escape(r.outcome.detail)}</p></section>`;
}

function decisionPanel(r, a) {
  if (r.decision?.disposition === 'archive') return '<div class="panel-body"><h3>Archived on the event date</h3><p>No cable sent</p></div>';
  if (r.decision) {
    const {day, belief, disposition} = r.decision;
    const release = day + (r.decision.delay ?? 0);
    const reply = view.day < release ? 'Under review until ' + dateOf(release) + '.' :
      r.decision.acted ? 'Cable acted upon' : 'Cable released after the event';
    return `<div class="panel-body"><h3>${disposition === 'send' ? 'Sent to headquarters' : 'Held at station'}</h3>
      ${disposition === 'send' && r.eventDay ? '<p>' + reply + '</p>' : ''}
      ${fields([['Filed', 'Day ' + day], ['HQ request at filing', r.decision.priority ? 'Requested' : 'Unrequested'], ['Station judgment', belief === 'credit' ? 'Claim credited' : 'Claim doubted'],
        ...(disposition === 'send' && r.outcome && r.decision.forecast != null ?
          [['Source grade at filing', r.sourceGrade], ['Grade contribution to trust', Number(r.decision.gradeAdjustment.toFixed(2))]] : []),
        ...(disposition === 'send' && r.decision.gradeBasis ? [['HQ assessment of source grade', r.decision.gradeBasis]] : []), ...(r.outcome ? [['Station assessment', (belief === 'credit') === r.outcome.truth ? 'Upheld' : 'Overturned']] : [])])}
      <p>${r.outcome ? 'Finding attached' : `Finding due · Day ${escape(r.matureDay)}`}</p>
      ${link('hq', undefined, `HQ correspondence ${icon('arrow-right')}`, 'text-link')}</div>`;
  }
  return `<form class="decision-form panel-body" data-form="decision" data-report="${escape(r.id)}">
    <fieldset><legend>How do you judge the claim?</legend>
      ${[['credit','Credit the claim'],['doubt','Doubt the claim']].map(([value,label]) =>
        `<label class="radio-option"><input type="radio" name="belief" value="${value}" required ${draftBelief.get(r.id) === value ? 'checked' : ''}> ${label}</label>`).join('')}</fieldset>
    ${gradeSelect(a, r.subject)}
    <p>${r.eventDay ? `Finding due ${dateOf(r.eventDay + 1)}` : "Finding due in two days"}</p>
    <p class="requirement-note">${requested(r) ? 'HQ request · ' : ''}${r.reviewDays ? 'Review · ' + countLabel(r.reviewDays, 'day') : 'Review · On receipt'}</p>
    <div class="action-stack"><button class="button primary" type="submit" name="disposition" value="send">${icon('radio')} Send to HQ</button>
      <button class="button secondary" type="submit" name="disposition" value="hold">${icon('archive')} Hold at station</button></div>
  </form>`;
}

function reportPage(id) {
  const r = view.reports.find(r => String(r.id) === id);
  const a = view.agents.find(a => a.id === r.agentId);
  const received = [...r.evidence, ...r.laterEvidence];
  const original = received.find(e => e.family === r.id + '/document' && !e.echo);
  const evidence = received.map(e => `<li class="evidence-item"><span class="evidence-head"><strong>${escape(e.source)}</strong><small>${r.decision && e.day > r.decision.day ? 'Received after filing · ' : ''}${e.echo ? 'Copy' : 'Independent record'} · ${e.supports ? 'Supports' : 'Disputes'}</small></span>
      <p>${escape(e.text)}</p><small class="evidence-origin">Day ${e.day} · ${e.echo ? 'Copied from ' + escape(original?.source || 'original record') : 'Document accuracy · ' + Math.round(e.accuracy * 100) + '%'}</small></li>`).join('');
  return `${back('reports', 'Report register')}${pageHeading(r.title, ref(r.id) + ' · ' + getSector(r.sectorId).name + ' · ' + topicName(r.topic) + ' · Received day ' + r.opened)}
  <article class="panel file-sheet">
    <section class="file-section"><span class="eyebrow">Claim under assessment${r.eventDay ? ' · Event ' + dateOf(r.eventDay) : ''} · ${reportTiming(r, view.day)}</span><p class="claim-text">${escape(r.claim)}</p>
    </section><section id="assessment">${decisionPanel(r, a)}</section>
    <section class="file-section"><h2>What’s at stake</h2>
      ${r.petitionText ? '<p>' + escape(r.petitionText) + ' Without a cable, the petitioner will act as if the claim is ' + (r.unaided ? 'true' : 'false') + '.</p>' : '<p>No petition on file</p>'}</section>
    <section class="file-section"><span class="eyebrow">Source account</span><header class="file-section-heading"><h2>${link('agent', a.id, escape(a.codename) + ' ' + icon('arrow-up-right'), 'source-link')}</h2>${help('questioning')}</header>
      <p>${escape(r.subject)} · ${escape(r.kind)}</p><blockquote>${escape(r.testimony)}</blockquote>
      ${a.canQuestion && !r.decision && !r.answer ? btn('question', r.id, 'Question the agent about this report') : ''}
      ${r.answer ? `<h3>Asked at the meeting · Day ${r.answer.day}</h3><blockquote>${escape(r.answer.text)}</blockquote>
        <p>Meeting account · ${escape(a.codename)} · ${r.answer.supports ? 'Supports' : 'Disputes'}</p>` : ''}<small>First account · ${a.codename} · ${r.supports ? 'Supports' : 'Disputes'}</small></section>
    ${r.peer ? `<section class="file-section"><h2>Independent account · ${link('agent', r.peer.agentId, escape(r.peer.agentId.toUpperCase()), 'source-link')}</h2>
      <p>${escape(r.peer.subject)} · ${escape(r.peer.kind)} · ${r.peer.supports ? 'Supports' : 'Disputes'} the claim</p><blockquote>${escape(r.peer.testimony)}</blockquote></section>` : ''}
    <section class="file-section"><header class="file-section-heading"><h2>Documentary evidence</h2>${help('reports')}</header><ul class="evidence-list">${evidence}</ul>
      ${!original ? '<p>' + expectedReturn(r, 'document return', r.opened + 1, true) + '</p>' : ''}
      ${original && !received.some(e => e.echo) ? '<p>' + expectedReturn(r, 'sector digest', original.day + 1) + '</p>' : ''}
      ${view.day < r.opened + 2 ? '<p>' + expectedReturn(r, 'liaison return', r.opened + 2) + '</p>' : ''}</section>
    ${outcomeText(r)}
    <section class="panel side-sheet grading-sheet">${panelTitle('Grading sheet', 'layers', help('grades'))}<div class="panel-body">${fields([
      ['Source reliability', r.sourceGrade + ' · ' + grades[r.sourceGrade]],
      ['Information credibility', r.credibility + ' · ' + credibilityLabels[r.credibility]],
      ['Prior used for document estimate', r.prior + '%' + (r.prior === r.localPrior ? ' · local prior' : ' with city findings · ' + r.localPrior + '% locally')],
      ...(r.evidence.length ? [['Claim probability from document odds', documentOdds(r)]] : []),
    ])}<p>Related findings · ${r.references.length ? r.references.map(id => { const ref = view.reports.find(f => f.id === id); return link('report', id, escape(ref ? id + ' · ' + getSector(ref.sectorId).name + ' · ' + ref.title : id), 'text-link'); }).join(' · ') : 'None on file'}</p>
    ${r.previous ? '<p>Previous assignment · ' + link('report', r.previous, escape(r.previous), 'text-link') + '</p>' : ''}
    ${link('agent', a.id, `Review ${escape(a.codename)}’s record ${icon('arrow-right')}`, 'text-link')}</div></section>
    <section class="file-section"><header class="file-section-heading"><h2>Signs and warnings</h2>${help('exposure')}</header>${signs(r).map(line => '<p>' + escape(line) + '</p>').join('') || '<p>None on file</p>'}</section></article>`;
}

function documentOdds(r) {
  const ratios = new Map(r.evidence.filter(e => !e.echo).map(e => [e.family, likelihoodRatio(e.accuracy, e.supports)]));
  return [r.prior + '/' + (100 - r.prior), ...Array.from(ratios.values(), n => n.toFixed(2))].join(' × ') + ' → ' + r.confidence + '%';
}

function gradeSelect(a, subject) {
  return `<label class="select-label">Standing grade · ${escape(subject)}
    <select data-grade-agent="${a.id}" data-subject="${escape(subject)}">
    ${Object.entries(grades).map(([g,label]) => `<option value="${g}" ${g === a.grades[subject] ? 'selected' : ''}>${g} · ${label}</option>`).join('')}</select></label>`;
}

function availability(a) {
  if (a.loss) return 'Lost · ' + a.loss;
  if (a.suspended) return 'Contact suspended';
  if (a.metToday) return 'Met today';
  if (a.status === 'resting') return 'Resting today';
  return a.canQuestion ? 'Available for a meeting' : 'Unavailable today';
}

function agentList(agents) {
  return `<div class="agent-list">${agents.map(a => {
    const assessments = Object.entries(a.grades).map(([subject, letter]) => {
      const total = Object.values(a.record.subjects[subject] || {}).reduce((sum,k) => sum + k.total, 0);
      return `<tr><th scope="row">${escape(subject)}</th><td>${letter}</td><td>${letter === 'F' && total >= 3 ? 'Ready to grade' : ''}</td></tr>`;
    });
    const recent = view.reports.filter(r => r.agentId === a.id && !r.outcome).flatMap(signs);
    return `<article class="agent-row"><div class="agent-row-main">
      <strong>${link('agent', a.id, escape(a.codename), 'agent-file-link')}${a.suspicion ? '<small> · Under review</small>' : ''}</strong>
      <small>${escape(a.access)} · ${escape(getSector(a.sectorId).name)}</small>
      <table class="subject-grades"><caption class="sr-only">Subject grades for ${escape(a.codename)}</caption>
        <thead class="sr-only"><tr><th>Subject</th><th>Grade</th><th>Record</th></tr></thead>
        <tbody>${assessments.join('')}</tbody></table>
      <small>${escape(availability(a))}</small>
      ${[...new Set(recent)].map(line => '<small>' + escape(line) + '</small>').join('')}</div></article>`;
  }).join('')}</div>`;
}

function agentsPage() {
  return `${pageHeading('Agent files')}
    <section class="panel">${panelTitle('Station network', 'users-round', `<span class="section-meta">${countLabel(view.agents.length, 'agent')}</span>`)}${agentList(view.agents)}</section>
    ${view.suspect ? '' : '<aside class="panel notebook-slip" aria-label="Private notebook"><h2>Private notebook</h2><p class="typescript">No agent under review</p></aside>'}`;
}

function agentPage(id) {
  const a = view.agents.find(a => a.id === id);
  const reports = view.reports.filter(r => r.agentId === a.id || r.peer?.agentId === a.id);
  const settledReports = reports.filter(r => r.outcome);
  const openQuestions = reports.filter(r => r.agentId === a.id && !r.decision && !r.answer);
  const meetingDetail = escape(availability(a));
  const breakdown = Object.entries(a.record.subjects).flatMap(([subject, kinds]) =>
    Object.entries(kinds).map(([kind, count]) => [subject + ' · ' + kind, count.correct + ' of ' + count.total + ' borne out']));
  return `${back('agents', 'Agent files')}${pageHeading(a.codename, a.access)}
    <div class="detail-grid"><div class="detail-column"><section class="panel file-sheet">${panelTitle('Handler’s file', 'users-round')}
    <div class="panel-body">${fields([['Sector', getSector(a.sectorId).name], ['Handler', a.handler], ['Motive on file', a.motive], ['Closest access', a.primarySubject]])}
    <p>${escape(a.bio)}</p></div></section>
    <section class="panel file-sheet">${panelTitle('Reporting record', 'archive')}<div class="panel-body">
    ${fields([['Settled reports', a.record.total], ['Accounts borne out', a.record.correct], ['Accounts contradicted', a.record.total - a.record.correct]])}
    ${breakdown.length ? fields(breakdown) : ''}
    <p>Filed and held reports</p></div>
    ${settledReports.length ? `<div class="record-list">${settledReports.map(r => link('report', r.id,
      `<div><small>Day ${r.opened} · ${escape(r.topic)}</small><strong>${escape(r.title)}</strong><small>${reportTiming(r, view.day)}</small></div><span>Account ${(r.agentId === a.id ? r.supports : r.peer.supports) === r.outcome.truth ? 'borne out' : 'contradicted'}</span>`, 'record-row')).join('')}</div>` : ''}
    </section><section class="panel file-sheet">${panelTitle('Unsettled reports', 'file-text')}
    ${reports.some(r => !r.outcome) ? reportRows(reports.filter(r => !r.outcome)) : empty('No open reports')}</section></div>
    <aside class="detail-aside"><section class="panel side-sheet">${panelTitle('Agent meeting', 'clock-3', help('questioning'))}<div class="panel-body"><p>${meetingDetail}</p>
      ${btn('meet', a.id, `Meet ${escape(a.codename)} ${icon('arrow-right')}`, 'button primary', !a.canMeet)}
      ${openQuestions.map(r => btn('question', r.id, 'Ask about ' + escape(r.id) + ' · ' + escape(r.title), 'button secondary', !a.canQuestion)).join('')}</div></section>
    <section class="panel side-sheet">${panelTitle('Your source assessment', 'clipboard-list', help('grades'))}<div class="panel-body">
      ${Object.keys(a.grades).map(subject => gradeSelect(a, subject)).join('')}
      </div></section><section class="panel side-sheet">${panelTitle('Private notebook', 'file-search', help('exposure'))}<div class="panel-body">
      <p>${a.suspicion ? 'Under review' : 'No entry for this agent'}</p>
      ${btn('suspect', a.id, a.suspicion ? 'Clear suspicion' : 'Mark for review', 'button secondary', Boolean(a.loss && !a.suspicion))}
      ${a.suspicion && !a.loss ? `
      ${btn(a.suspended ? 'resume' : 'suspend', a.id, a.suspended ? 'Resume contact' : 'Suspend contact')}
      <div class="agent-referral"><p>Referral permanently ends contact with ${escape(a.codename)}.</p>
      ${btn('refer', a.id, 'Refer to headquarters and withdraw agent', 'button referral-button')}</div>` : ''}</div></section></aside></div>`;
}

function hqPage() {
  const sent = view.reports.filter(r => r.decision?.disposition === 'send');
  const pending = sent.filter(r => !r.outcome);
  const settled = sent.filter(r => r.outcome).sort((a, b) => b.outcome.day - a.outcome.day || b.decision.day - a.decision.day);
  const held = view.reports.filter(r => r.decision?.disposition === 'hold');
  const hq = view.hq;
  const counts = [['Cables proved right', hq.correct], ['Cables proved wrong', hq.incorrect],
    ['Requested cables acted on in time and proved right', hq.responsive],
    ['Requested reports held at station whose claims proved true', hq.withheldPriority]].filter(([, n]) => n);
  // Early cables can have a filed letter without a numeric forecast.
  const graded = sent.filter(r => r.decision.sourceGrade && r.decision.sourceGrade !== 'F');
  const ungraded = sent.filter(r => r.decision.sourceGrade === 'F').length;
  const review = ['Cables acted on at receipt', 'One day of review', 'Two days of review'][hq.reviewDays];
  return `${pageHeading('Headquarters')}
    <section class="panel">${panelTitle('Reporting assessment', 'radio', help('headquarters'))}<div class="panel-body">
      <p>Station trust ${trustOnScale(hq.trust)} · ${review}</p>
      <p class="trust-entry">${hq.lastTrustEntry ? 'Last change '+(hq.lastTrustEntry.delta>0?'+':'−')+Math.abs(hq.lastTrustEntry.delta)+' after '+escape(hq.lastTrustEntry.cause) : view.day===1?'Opening balance':'Previous change unrecorded'}</p>
      ${counts.length ? `<table class="cable-counts" aria-label="Cable record"><tbody>${counts.map(([label,n]) =>
        `<tr><th scope="row">${label}</th><td>${n}</td></tr>`).join('')}</tbody></table>` : ''}</div></section>
    <section class="panel">${panelTitle('Grade calibration', 'archive', help('grades'))}<div class="panel-body">
      ${graded.length ? Object.entries(hq.grades).filter(([g]) => graded.some(r => r.sourceGrade === g)).map(([g,n]) => {
        const forecast = graded.find(r => r.sourceGrade === g && r.decision.forecast != null)?.decision.forecast;
        return `<table class="calibration"><caption>Filed grade ${g}</caption><tbody>
          <tr><th scope="row">Source forecast</th><td>${grades[g]}${forecast == null ? '' : ' · ' + Math.round(100 * forecast) + '%'}</td></tr>
          ${n.total ? `<tr><th scope="row">Accounts borne out</th><td>${n.correct} of ${n.total}</td></tr>
          <tr><th scope="row">Cables upheld</th><td>${n.cablesCorrect} of ${n.total}</td></tr>` : '<tr><td colspan="2">No scored findings yet</td></tr>'}
          </tbody></table>`;
      }).join('') : '<p>No graded cables on record.</p>'}
      ${ungraded ? `<p>Ungraded (F) · ${countLabel(ungraded, 'cable')}</p>` : ''}</div></section>
    <section class="panel queue-panel">${panelTitle('Outgoing cables', 'radio', `<span class="section-meta">${sent.length}</span>`)}
      ${pending.length ? '<h3 class="panel-body">Awaiting findings</h3>' + reportRows(pending) : ''}
      ${settled.length ? '<h3 class="panel-body">Latest findings</h3>' + reportRows(settled.slice(0, 10)) : ''}
      ${settled.length > 10 ? '<div class="panel-body">' + link('reports', 'outgoing', 'All outgoing cables in the Report register', 'text-link') + '</div>' : ''}
      ${sent.length ? '' : empty('No outgoing cables')}</section>
    <section class="panel queue-panel">${panelTitle('Station copies', 'archive', `<span class="section-meta">${held.length}</span>`)}
      ${held.length ? reportRows(held) : empty('No reports held')}</section>`;
}

function stationSettings() {
  return `<details class="station-settings"><summary>Station file settings</summary><p>A new station replaces every report, agent grade and notebook entry on this device. The new network has its own source records.</p>
    ${btn('reset', '', 'Replace file and start a new station')}</details>`;
}

function render(initial = false) {
  const route = readRoute();
  const previousFocus = document.activeElement;
  const samePage = location.hash === lastRoute;
  const pages = {station, reports: reportsPage, agents: agentsPage, hq: hqPage, reference: referencePage, sector: sectorPage, agent: agentPage, report: reportPage};
  const storageMessage = protectedSave ? '<p class="storage-notice" role="alert">The saved station could not be read. This session is temporary. To replace the saved file, open Station file settings under Headquarters.</p>'
    : storageAvailable ? '' : '<p class="storage-notice" role="alert">This browser cannot save the station. Keep this tab open to continue playing.</p>';
  app.innerHTML = `${header(route.page)}<main class="shell" id="desk-content" tabindex="-1">${storageMessage}${pages[route.page](route.value)}${route.page === 'hq' ? stationSettings() : ''}</main>
    <footer class="site-footer"><span>${icon('landmark')} Veyr station</span></footer>`;
  present({app, route, view, pages, absenceDay, appendProof:fixture?.appendProof});
  document.title = app.querySelector('h1').textContent + ' · Counterintel';
  if (!samePage && (!initial || route.value && ['hq','reference'].includes(route.page))) {
    window.scrollTo(0, 0);
    const section = route.page === 'reference' && document.getElementById('manual-' + route.value);
    const destination = section || (route.page==='hq' && route.value==='return' && app.querySelector('#station-return'));
    const heading = destination ? destination.querySelector('h2') : app.querySelector('h1');
    heading.tabIndex = -1;
    heading.focus({preventScroll: true});
    if (destination) destination.scrollIntoView();
  } else if (samePage && previousFocus !== document.body) {
    const controls = app.querySelectorAll('a,button,select,input,summary,h1,main');
    const identity = el => [el.tagName, el.id, el.getAttribute('href'), el.dataset.action, el.dataset.value, el.dataset.gradeAgent, el.dataset.subject, el.name, el.tagName === 'SELECT' ? '' : el.value].join('|');
    const found = [...controls].find(el => identity(el) === identity(previousFocus));
    if (found && !found.disabled) found.focus({preventScroll: true});
  }
  lastRoute = location.hash;
}

function update(next, message) {
  state = next;
  view = stationView(state);
  save();
  render();
  if (message) announcement.textContent = message;
}

let wasHidden = false;
function tick() {
  if (document.hidden) { wasHidden = true; return; }
  const next = catchUp(state, Date.now());
  if (wasHidden && next.day > state.day) absenceDay = next.day;
  wasHidden = false;
  if (next !== state) update(next, 'A new station day has begun.');
}

app.addEventListener('click', async event => {
  if (event.target.closest('.trust-link') && location.hash==='#hq/return') {
    app.querySelector('#station-return')?.scrollIntoView();
    app.querySelector('#station-return h2')?.focus({preventScroll:true});
  }
  const control = event.target.closest('[data-action]');
  if (!control) return;
  const {action, value} = control.dataset;
  switch (action) {
    case 'skip':
      event.preventDefault();
      app.querySelector('main').focus();
      break;
    case 'filter':
      reportFilter = value;
      history.replaceState(null, '', href('reports', value));
      lastRoute = location.hash;
      render();
      break;
    case 'advance': {
      const due = dueToday();
      const day = state.day;
      if (due.length && !await confirmAction('Due today: '+due.map(r => r.id+' · '+r.title).join('; ')+'. Advance with these papers unfiled?', {title:'Advance the station day?',accept:'Advance day'})) break;
      if (state.day!==day) break;
      update(advanceDay(state), 'Advanced one station day.');
      break;
    }
    case 'resume':
    case 'suspend':
      update(handleSuspect(state, value, action), 'Agent file updated.');
      break;
    case 'refer': {
      const agent = view.agents.find(a => a.id === value);
      if (!agent?.suspicion || agent.loss) break;
      const question = `Refer ${agent.codename} to headquarters and permanently withdraw the agent?`;
      const confirmed = await confirmAction(question);
      if (confirmed) {
        update(handleSuspect(state, value, action), 'Agent withdrawn.');
      }
      break;
    }
    case 'suspect':
      update(noteSuspect(state, view.suspect === value ? null : value), 'Private notebook updated.');
      break;
    case 'question': {
      const file = view.reports.find(r => r.id === value);
      if (!file) break;
      const next = meetAgent(state, file.agentId, value);
      if (next === state) break;
      update(next, 'Meeting recorded.');
      if (view.reports.find(r => r.id === value).answer) location.hash = href('report', value);
      break;
    }
    case 'meet': {
      const next = meetAgent(state, value);
      if (next === state) break;
      update(next, 'Meeting recorded.');
      if (view.agents.find(a => a.id === value).loss) break;
      location.hash = href('report', view.reports[0].id);
      break;
    }
    case 'reset':
      clearMarks();
      absenceDay = undefined;
      protectedSave = false;
      draftBelief.clear();
      reportFilter = 'open';
      update(newGame(), 'New station file opened.');
      location.hash = '#station';
      break;
  }
});

app.addEventListener('change', event => {
  const control = event.target;
  if (control.dataset.gradeAgent) update(gradeAgent(state, control.dataset.gradeAgent, control.dataset.subject, control.value), 'Source grade recorded.');
  if (control.name === 'belief') {
    const report = view.reports.find(r => String(r.id) === control.form.dataset.report);
    if (report) draftBelief.set(report.id, control.value);
  }
});

app.addEventListener('submit', event => {
  event.preventDefault();
  const form = event.target;
  if (form.dataset.form !== 'decision') return;
  const report = view.reports.find(r => String(r.id) === form.dataset.report);
  if (!report || report.decision) return;
  const belief = new FormData(form).get('belief');
  const disposition = event.submitter?.value;
  const next = assessReport(state, report.id, belief, disposition);
  if (next === state) return;
  draftBelief.delete(report.id);
  update(next, disposition === 'send' ? 'Assessment sent to headquarters.' : 'Assessment held at station.');
  app.querySelector('#assessment h3')?.setAttribute('tabindex', '-1');
  app.querySelector('#assessment h3')?.focus({preventScroll: true});
});

window.addEventListener('hashchange', () => render());
window.addEventListener('pageshow', tick);
document.addEventListener('visibilitychange', tick);
window.addEventListener('storage', event => {
  if (event.key !== SAVE_KEY || !event.newValue) return;
  try {
    state = restoreGame(event.newValue, Date.now());
    view = stationView(state);
    protectedSave = false;
    render();
  } catch {
    protectedSave = true;
    render();
  }
});

save();
render(true);
setInterval(tick, 1500);
