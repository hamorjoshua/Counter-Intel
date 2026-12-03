import './style.css';
import { icon } from './icons.js';
import { SECTORS } from './content.js';
import {
  newGame, restoreGame, stationView, catchUp, advanceDay, assessReport,
  meetAgent, gradeAgent, noteSuspect, handleSuspect,
} from './sim.js';

const SAVE_KEY = 'counterintel-veyr-station-v1';
const app = document.querySelector('#app');
const announcement = document.querySelector('#announcement');
const tabs = [
  ['station', 'Station desk', 'landmark'],
  ['reports', 'Reports', 'file-text'],
  ['agents', 'Agents', 'users-round'],
  ['hq', 'Headquarters', 'radio'],
];
const pinPositions = [[45, 50], [53, 19], [20, 41], [78, 48], [21, 76], [61, 77]];
const sectorNumbers = ['I', 'II', 'III', 'IV', 'V', 'VI'];
const dayLabel = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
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
const dateOf = day => dayLabel.format(new Date(Date.UTC(1951, 10, 19 + Number(day) - 1)));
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
try {
  const saved = localStorage.getItem(SAVE_KEY);
  try {
    state = saved ? restoreGame(saved, Date.now()) : newGame();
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
function requirementText() {
  const request = view.hq.requirement;
  return request ? `Headquarters requests a cable on ${escape(request.title.toLowerCase())} before ${dateOf(request.day)} (${escape(request.id)}).` :
    'Headquarters has no outstanding request.';
}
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
  if (!['station', 'sector', 'reports', 'report', 'agents', 'agent', 'hq'].includes(page)) page = 'station';
  return { page, value };
}

function header(page) {
  const active = ({ sector: 'station', report: 'reports', agent: 'agents' })[page] || page;
  return `<a class="skip-link" data-action="skip" href="#desk-content">Skip to desk</a>
    <header class="site-header"><div class="header-inner">
      <a href="#station" class="wordmark" aria-label="Counterintel station desk">
        <span class="wordmark-icon">${icon('radar')}</span><span>Counterintel</span>
      </a>
      <nav class="main-nav" aria-label="Station navigation">
        ${tabs.map(([pageId, title, glyph]) => `<a href="#${pageId}" class="nav-button ${pageId === active ? 'active' : ''}" ${pageId === active ? 'aria-current="page"' : ''}>${icon(glyph)}<span>${title}</span></a>`).join('')}
      </nav>
      <span class="station-status">${icon('radio')} Veyr station</span>
    </div></header>`;
}

function pageHeading(kicker, title, description) {
  return `<div class="page-heading"><div><span class="eyebrow">${escape(kicker)}</span>
    <h1 tabindex="-1">${escape(title)}</h1><p>${escape(description)}</p></div>
    <div class="day-controls"><span class="station-date">${icon('calendar-days')} ${dateOf(view.day)} <span class="day-number">· Day ${view.day}</span></span>
      ${btn('advance', '', `Advance day ${icon('skip-forward')}`, 'button secondary advance-day')}
    </div></div>`;
}

function reportStatus(r) {
  if (r.outcome) return r.outcome.truth ? 'Claim confirmed' : 'Claim contradicted';
  if (r.decision?.disposition === 'archive') return 'Archived';
  if (!r.decision) return 'Awaiting decision';
  return r.decision.disposition === 'send' ? 'Sent to HQ' : 'Held at station';
}

function grade(r) {
  const value = `${r.sourceGrade}${r.credibility}`;
  return `<span class="grade" title="Source reliability ${r.sourceGrade}, information credibility ${r.credibility}" aria-label="Source reliability ${r.sourceGrade}, information credibility ${r.credibility}">${escape(value)}</span>`;
}
function reportRows(reports, showStatus = false) {
  return `<div class="report-list">${reports.map(r => {
    const agent = view.agents.find(a => a.id === r.agentId);
    return link('report', r.id, `<span class="file-number">${escape(ref(r.id))}</span>
      <span class="report-row-main"><small>${escape(getSector(r.sectorId).name)}${showStatus ? ' · ' + reportStatus(r) : ''}</small>
        <strong>${escape(r.title)}</strong>${!r.decision && r.eventDay ? '<small>Cable before ' + dateOf(r.eventDay) + '</small>' : ''}</span><span class="row-source">${escape(agent.codename)}</span>${grade(r)}${icon('chevron-right')}`, 'report-row');
  }).join('')}</div>`;
}

function station() {
  const open = view.reports.filter(r => !r.decision);
  const waiting = view.reports.filter(r => r.decision && !r.outcome);
  const activeAgents = view.agents.filter(a => a.status === 'active').length;
  const latest = view.reports.filter(r => r.outcome).sort((a, b) => b.outcome.day - a.outcome.day)[0];
  const next = open[0];
  const sectorsWithOpenFiles = new Set(open.map(report => report.sectorId));
  return `${pageHeading('Western service / Veyr', 'Station desk', 'Review incoming reports and decide what headquarters should hear.')}
  <div class="overview-grid">
    <section class="panel map-panel">${panelTitle('Sector map', 'map-pin', '<span class="section-meta">City of Veyr</span>')}
      <div class="sector-map"><img class="map-art" src="${import.meta.env.BASE_URL}station-map.svg" alt="">
        ${SECTORS.map((s, i) => `<a href="${href('sector', s.id)}" class="map-pin${sectorsWithOpenFiles.has(s.id) ? ' has-reports' : ''}" aria-label="Open sector ${sectorNumbers[i]}, ${escape(s.name)}${sectorsWithOpenFiles.has(s.id) ? ', reports awaiting decision' : ''}" style="left:${pinPositions[i][0]}%;top:${pinPositions[i][1]}%">
          <span class="pin-code">${sectorNumbers[i]}</span><span class="pin-name">${escape(s.name)}</span></a>`).join('')}
      </div><div class="map-caption"><span>${icon('map-pin')} Select a sector to read its file</span><span class="map-key">Red pins · Reports awaiting decision</span></div>
    </section>
    <section class="panel briefing-panel">${panelTitle('Station memorandum', 'file-text')}
      <div class="briefing-body"><span class="briefing-date">Registry to head of station</span>
        <h3>Reporting priorities</h3>
        <p>${requirementText()} Record what you believe before filing each report.</p>
        <p>Before your predecessor left, the eastern service quoted a passage from one of our cables. Compare each agent’s account with the findings as they come in.</p>
        <dl class="desk-stats"><div><dt>Awaiting decision</dt><dd>${open.length}</dd></div><div><dt>Awaiting outcome</dt><dd>${waiting.length}</dd></div><div><dt>Active agents</dt><dd>${activeAgents}</dd></div></dl>
      </div><div class="briefing-footer">${next ? link('report', next.id, `Open latest report ${icon('arrow-right')}`, 'button primary') :
        link('agents', undefined, `Review agent files ${icon('arrow-right')}`, 'button primary')}</div>
    </section>
  </div>
  <section class="panel queue-panel">${panelTitle('Incoming reports', 'layers', link('reports', undefined, `Report register ${icon('arrow-right')}`, 'text-link'))}
    ${open.length ? reportRows(open.slice(0, 4)) : empty('The desk is clear. Meet an available agent or advance the day for fresh reporting.')}
  </section>
  ${latest ? `<section class="panel queue-panel">${panelTitle('Latest finding', 'archive')}${reportRows([latest], true)}</section>` : ''}`;
}

function sectorPage(id) {
  const sector = getSector(id);
  const assigned = view.agents.filter(a => a.sectorId === id);
  const reports = view.reports.filter(r => r.sectorId === id || assigned.some(a => a.id === r.peer?.agentId));
  return `${back('station', 'Station desk')}${pageHeading('Sector ' + sectorNumbers[SECTORS.indexOf(sector)], sector.name, sector.description)}
    <div class="detail-grid"><section class="panel file-sheet">${panelTitle('Sector reporting', 'file-text')}
    ${reports.length ? reportRows(reports, true) : empty('The station has received no reporting from this sector.')}
    </section><section class="panel side-sheet">${panelTitle('Agent files', 'users-round')}${agentList(assigned)}</section></div>`;
}

function reportsPage() {
  const types = [['open', 'Awaiting decision', r => !r.decision], ['pending', 'Filed', r => r.decision && !r.outcome], ['settled', 'Outcomes', r => r.outcome], ['all', 'All reports', () => true]];
  const groups = types.map(([key, name, match]) => ({key, name, reports: view.reports.filter(match)}));
  const group = groups.find(item => item.key === reportFilter);
  return `${pageHeading('Station registry', 'Report register', 'Read testimony, trace supporting material and file your assessment.')}
    <section class="panel"><div class="filter-bar" role="group" aria-label="Filter reports">
    ${groups.map(g => `<button type="button" class="filter-button ${g.key === reportFilter ? 'active' : ''}" data-action="filter" data-value="${g.key}" aria-pressed="${g.key === reportFilter}">${g.name} <span>${g.reports.length}</span></button>`).join('')}</div>
    ${group.reports.length ? reportRows(group.reports, true) : empty('There are no reports under this heading.')}</section>`;
}

function outcomeText(r) {
  if (!r.outcome) return '';
  return `<section class="file-section finding"><span class="eyebrow">Finding received · Day ${r.outcome.day}</span>
    <h2>${r.outcome.truth ? 'Claim confirmed' : 'Claim contradicted'}</h2><p>${escape(r.outcome.detail)}</p></section>`;
}

function decisionPanel(r) {
  if (r.decision?.disposition === 'archive') return '<div class="panel-body"><h3>Archived on the event date</h3><p>The station sent no assessment before the event.</p></div>';
  if (r.decision) {
    const {day, belief, disposition} = r.decision;
    const release = day + (r.decision.delay ?? 0);
    const reply = view.day < release ? 'Headquarters has the cable under review until ' + dateOf(release) + '.' :
      r.decision.acted ? 'Headquarters acted on the cable.' : 'The event had already taken place when headquarters released the cable.';
    return `<div class="panel-body"><h3>${disposition === 'send' ? 'Sent to headquarters' : 'Held at station'}</h3>
      ${disposition === 'send' && r.eventDay ? '<p>' + reply + '</p>' : ''}
      ${fields([['Filed', 'Day ' + day], ['HQ requirement at filing', r.decision.priority ? 'In scope' : 'Outside request'], ['Station judgment', belief === 'credit' ? 'Claim credited' : 'Claim doubted'],
        ...(disposition === 'send' && r.outcome && r.decision.forecast != null ?
          [['Source grade at filing', r.sourceGrade], ['Grade contribution to trust', Number(r.decision.gradeAdjustment.toFixed(2))]] : []),
        ...(disposition === 'send' && r.decision.gradeBasis ? [['HQ assessment of source grade', r.decision.gradeBasis]] : []), ...(r.outcome ? [['Station assessment', (belief === 'credit') === r.outcome.truth ? 'Upheld' : 'Overturned']] : [])])}
      <p>${r.outcome ? 'The finding is attached to the report.' : `A finding is due on day ${escape(r.matureDay)}.`}</p>
      ${link('hq', undefined, `HQ correspondence ${icon('arrow-right')}`, 'text-link')}</div>`;
  }
  return `<form class="decision-form panel-body" data-form="decision" data-report="${escape(r.id)}">
    <fieldset><legend>How do you judge the claim?</legend>
      ${[['credit','Credit the claim'],['doubt','Doubt the claim']].map(([value,label]) =>
        `<label class="radio-option"><input type="radio" name="belief" value="${value}" required ${draftBelief.get(r.id) === value ? 'checked' : ''}> ${label}</label>`).join('')}</fieldset>
    <p>Send your judgment to headquarters or file it here. Filing seals the assessment. ${r.eventDay ? `The event takes place on ${dateOf(r.eventDay)}. The return is due the following day.` : "A finding follows two days later."}</p>
    <p class="requirement-note">${requirementText()} ${r.reviewDays ? 'Allow ' + countLabel(r.reviewDays, 'day') + ' for headquarters review at this grade.' : 'Headquarters can act on receipt at this grade.'}</p>
    <div class="action-stack"><button class="button primary" type="submit" name="disposition" value="send">${icon('radio')} Send to HQ</button>
      <button class="button secondary" type="submit" name="disposition" value="hold">${icon('archive')} Hold at station</button></div>
  </form>`;
}

function reportPage(id) {
  const r = view.reports.find(r => String(r.id) === id);
  const a = view.agents.find(a => a.id === r.agentId);
  const evidence = [...r.evidence, ...r.laterEvidence].map(e => `<li class="evidence-item"><span class="evidence-head"><strong>${escape(e.source)}</strong><small>${r.decision && e.day > r.decision.day ? 'Received after filing · ' : ''}${e.echo ? 'Copy' : 'Independent record'} · ${e.supports ? 'Supports' : 'Disputes'}</small></span>
      <p>${escape(e.text)}</p><small class="evidence-origin">Day ${e.day} · ${e.echo ? 'Copied from ' + escape(r.evidence.find(original => original.family === e.family && !original.echo)?.source || 'original record') : 'Document accuracy · ' + Math.round(e.accuracy * 100) + '%'}</small></li>`).join('');
  return `${back('reports', 'Report register')}${pageHeading('Field report / ' + ref(r.id), r.title, getSector(r.sectorId).name + ' · ' + topicName(r.topic) + ' · Received day ' + r.opened)}
  <div class="detail-grid"><article class="panel file-sheet">
    ${panelTitle('Report file', 'file-text', grade(r))}
    <section class="file-section"><span class="eyebrow">Claim under assessment${r.eventDay ? ' · ' + dateOf(r.eventDay) : ''}</span><p class="claim-text">${escape(r.claim)}</p>
      ${r.previous ? '<p>Previous assignment · ' + link('report', r.previous, escape(r.previous), 'text-link') + '</p>' : ''}
      ${r.petitionText ? '<p>' + escape(r.petitionText) + (r.renewed ? ' The papers have come back after the earlier loss.' : '') + ' Without a cable in time, the petitioner will proceed on the assumption that the claim is ' + (r.unaided ? 'true.' : 'false.') + '</p>' : ''}</section>
    <section class="file-section"><span class="eyebrow">Agent testimony</span><h2>${link('agent', a.id, escape(a.codename) + ' ' + icon('arrow-up-right'), 'source-link')}</h2>
      <p>${escape(r.subject)} · ${escape(r.kind)}</p><blockquote>${escape(r.testimony)}</blockquote>
      ${r.remark ? '<p>' + escape(r.remark) + '</p>' : ''}
      ${r.answer ? `<h3>Asked at the meeting · Day ${r.answer.day}</h3><blockquote>${escape(r.answer.text)}</blockquote>
        <p>${escape(a.codename)} now ${r.answer.supports ? 'supports' : 'disputes'} the claim. Both accounts come from the same source.</p>
        ${r.answer.remark ? '<p>' + escape(r.answer.remark) + '</p>' : ''}` : ''}${r.warning ? '<p>The porter said a plain-clothes visitor had asked when the agent last signed in.</p>' : ''}<small>In the original account, ${a.codename} ${r.supports ? 'supports' : 'disputes'} the claim.</small></section>
    ${r.peer ? `<section class="file-section"><h2>Independent account · ${link('agent', r.peer.agentId, escape(r.peer.agentId.toUpperCase()), 'source-link')}</h2>
      <p>${escape(r.peer.subject)} · ${escape(r.peer.kind)} · ${r.peer.supports ? 'Supports' : 'Disputes'} the claim</p><blockquote>${escape(r.peer.testimony)}</blockquote></section>` : ''}
    <section class="file-section"><h2>Documentary evidence</h2><ul class="evidence-list">${evidence}</ul>
      ${!r.evidence.length && !r.laterEvidence.length ? '<p>Independent records have yet to arrive.</p>' : ''}</section>
    ${outcomeText(r)}</article>
    <aside class="detail-aside"><section class="panel side-sheet">${panelTitle('Station assessment', 'clipboard-list')}${decisionPanel(r)}</section>
    <section class="panel side-sheet grading-sheet">${panelTitle('Grading sheet', 'layers')}<div class="panel-body">${fields([
      ['Source reliability', r.sourceGrade + ' · ' + grades[r.sourceGrade]],
      ['Information credibility', r.credibility + ' · ' + credibilityLabels[r.credibility]],
      ['Prior plausibility', r.localPrior === r.prior ? r.prior + '%' : r.localPrior + '% locally · ' + r.prior + '% with city findings'], ['Claim probability from documents', r.confidence + '%'],
    ])}<p>The desk starts from the dossier and its related findings.${r.references.length ? ' The estimate takes account of ' + r.references.map(id => { const ref = view.reports.find(f => f.id === id); return link('report', id, escape(ref ? id + ' · ' + getSector(ref.sectorId).name + ' · ' + ref.title : id), 'text-link'); }).join(' and ') + '.' : ''} Independent records update that estimate. Copies share their original’s weight. You judge the agent’s testimony separately.</p>
    ${link('agent', a.id, `Review ${escape(a.codename)}’s record ${icon('arrow-right')}`, 'text-link')}</div></section></aside>
  </div>`;
}

function agentList(agents) {
  return `<div class="agent-list">${agents.map(a => link('agent', a.id,
    `<span class="agent-monogram" aria-hidden="true">${escape(a.codename.slice(0, 1))}</span>
      <span class="agent-row-main"><strong>${escape(a.codename)}</strong><small>${escape(a.access)}</small></span>
      <span class="agent-row-sector">${escape(getSector(a.sectorId).name)}</span>
      <span class="agent-grade grade" aria-label="${escape(Object.entries(a.grades).map(([s,g]) => s + ' ' + g).join(', '))}">${Object.values(a.grades).join(' / ')}</span>
      ${icon('chevron-right')}`, 'agent-row')).join('')}</div>`;
}

function agentsPage() {
  const suspect = view.agents.find(a => a.suspicion);
  return `${pageHeading('Network registry', 'Agent files', 'Review access, testimony and past findings before grading a source.')}
    <section class="panel">${panelTitle('Station network', 'users-round', `<span class="section-meta">${countLabel(view.agents.length, 'agent')}</span>`)}${agentList(view.agents)}</section>
    <section class="panel notebook">${panelTitle('Private notebook', 'file-search')}<div class="panel-body">
      ${suspect ? `<p>You have marked ${link('agent', suspect.id, escape(suspect.codename), 'text-link')} for review.</p>` :
        '<p>You can mark one agent for review in their file. Only the head of station sees this entry.</p>'}</div></section>`;
}

function agentPage(id) {
  const a = view.agents.find(a => a.id === id);
  const reports = view.reports.filter(r => r.agentId === a.id || r.peer?.agentId === a.id);
  const settledReports = reports.filter(r => r.outcome);
  const openQuestions = reports.filter(r => r.agentId === a.id && !r.decision && !r.answer);
  const meetingDetail = a.loss ? escape(a.loss) : a.suspended ? 'Contact is suspended.' :
    a.metToday ? 'Today’s meeting has taken place.' : a.status === 'resting' ? 'The agent is stood down today.' :
    'Ask about an open file or take a fresh report. Either visit can draw attention.';
  const breakdown = Object.entries(a.record.subjects).flatMap(([subject, kinds]) =>
    Object.entries(kinds).map(([kind, count]) => [subject + ' · ' + kind, count.correct + ' of ' + count.total + ' borne out']));
  return `${back('agents', 'Agent files')}${pageHeading('Agent personnel file', a.codename, a.access)}
    <div class="detail-grid"><div class="detail-column"><section class="panel file-sheet">${panelTitle('Handler’s file', 'users-round')}
    <div class="panel-body">${fields([['Sector', getSector(a.sectorId).name], ['Handler', a.handler], ['Motive on file', a.motive], ['Closest access', a.primarySubject], ['Meeting status', a.metToday ? 'Met today' : a.status]])}
    <p>${escape(a.bio)}</p></div></section>
    <section class="panel file-sheet">${panelTitle('Reporting record', 'archive')}<div class="panel-body">
    ${fields([['Settled reports', a.record.total], ['Accounts borne out', a.record.correct], ['Accounts contradicted', a.record.total - a.record.correct]])}
    ${breakdown.length ? fields(breakdown) : ''}
    <p>Compare the agent’s own words with each finding, including reports you held at station.</p></div>
    ${settledReports.length ? `<div class="record-list">${settledReports.map(r => link('report', r.id,
      `<div><small>Day ${r.opened} · ${escape(r.topic)}</small><strong>${escape(r.title)}</strong></div><span>${(r.agentId === a.id ? r.supports : r.peer.supports) === r.outcome.truth ? 'Borne out' : 'Contradicted'}</span>`, 'record-row')).join('')}</div>` : ''}
    </section><section class="panel file-sheet">${panelTitle('Unsettled reports', 'file-text')}
    ${reports.some(r => !r.outcome) ? reportRows(reports.filter(r => !r.outcome), true) : empty('No outstanding reports from this agent.')}</section></div>
    <aside class="detail-aside"><section class="panel side-sheet">${panelTitle('Agent meeting', 'clock-3')}<div class="panel-body"><p>${meetingDetail}</p>
      ${btn('meet', a.id, `Meet ${escape(a.codename)} ${icon('arrow-right')}`, 'button primary', !a.canMeet)}
      ${openQuestions.map(r => btn('question', r.id, 'Ask about ' + escape(r.id) + ' · ' + escape(r.title), 'button secondary', !a.canQuestion)).join('')}</div></section>
    <section class="panel side-sheet">${panelTitle('Your source assessment', 'clipboard-list')}<div class="panel-body">
      ${Object.entries(a.grades).map(([subject, letter], i) => `<label class="select-label" for="agent-grade-${i}">${escape(subject)}</label>
        <select id="agent-grade-${i}" data-grade-agent="${escape(a.id)}" data-subject="${escape(subject)}">
        ${Object.entries(grades).map(([g, label]) => `<option value="${g}" ${g === letter ? 'selected' : ''}>${g} · ${label}</option>`).join('')}</select>`).join('')}
      <p>Each grade applies to open reports on its subject. The cable keeps the grade you sent.</p>
      </div></section><section class="panel side-sheet">${panelTitle('Private notebook', 'file-search')}<div class="panel-body">
      <p>${a.suspicion ? 'You have marked this agent for review.' : 'Record one agent you suspect of reporting under direction. You can revise this entry.'}</p>
      ${btn('suspect', a.id, a.suspicion ? 'Clear suspicion' : 'Mark for review', 'button secondary', Boolean(a.loss && !a.suspicion))}
      ${a.suspicion && !a.loss ? `<p>Suspending contact stops meetings and routine reports. A referral ends contact permanently.</p>
      ${btn(a.suspended ? 'resume' : 'suspend', a.id, a.suspended ? 'Resume contact' : 'Suspend contact')}
      ${btn('refer', a.id, 'Refer to headquarters and withdraw agent')}` : ''}</div></section></aside></div>`;
}

function hqPage() {
  const sent = view.reports.filter(r => r.decision?.disposition === 'send');
  const held = view.reports.filter(r => r.decision?.disposition === 'hold');
  return `${pageHeading('Station correspondence', 'Headquarters', 'The desk judges each cable against the finding that follows.')}
    <section class="panel hq-summary">${panelTitle('Reporting assessment', 'radio')}<div class="panel-body">
      <p class="requirement-note">${requirementText()}</p>
      ${fields([['Ordinary review', view.hq.reviewDays ? countLabel(view.hq.reviewDays, 'day') : 'On receipt'], ['Station trust', view.hq.trust], ['Sent to HQ', view.hq.sent], ['Judgment upheld', view.hq.correct], ['Judgment overturned', view.hq.incorrect],
         ['Awaiting finding', view.hq.pending], ['Held at station', held.length], ['Accurate priority cables', view.hq.responsive], ['True priority claims held', view.hq.withheldPriority]])}</div></section>
    <section class="panel">${panelTitle('Findings since subject grading began', 'archive')}<div class="panel-body">
      ${Object.values(view.hq.grades).some(g => g.total) ? fields(Object.entries(view.hq.grades).filter(([,n]) => n.total)
        .map(([g,n]) => [g + ' · ' + n.total + ' settled', n.correct + ' accounts borne out · ' + n.cablesCorrect + ' cable judgments upheld'])) : 'Awaiting graded cable findings.'}</div></section>
    <section class="panel queue-panel">${panelTitle('Outgoing cables', 'radio')}
      ${sent.length ? reportRows(sent, true) : empty('Your first assessment sent to headquarters will appear here.')}</section>
    <section class="panel queue-panel">${panelTitle('Station copies', 'archive')}
      ${held.length ? reportRows(held, true) : empty('Assessments held at station will appear here.')}</section>`;
}

function stationSettings() {
  return `<details class="station-settings"><summary>Station file settings</summary><p>A new station replaces every report, agent grade and notebook entry on this device. The new network has its own source records.</p>
    ${btn('reset', '', 'Replace file and start a new station')}</details>`;
}

function render(initial = false) {
  const route = readRoute();
  const previousFocus = document.activeElement;
  const samePage = location.hash === lastRoute;
  const pages = {station, reports: reportsPage, agents: agentsPage, hq: hqPage, sector: sectorPage, agent: agentPage, report: reportPage};
  const storageMessage = protectedSave ? '<p class="storage-notice" role="alert">The saved station could not be read. This session is temporary. To replace the saved file, open Station file settings under Headquarters.</p>'
    : storageAvailable ? '' : '<p class="storage-notice" role="alert">This browser cannot save the station. Keep this tab open to continue playing.</p>';
  app.innerHTML = `${header(route.page)}<main class="shell" id="desk-content" tabindex="-1">${storageMessage}${pages[route.page](route.value)}${route.page === 'hq' ? stationSettings() : ''}</main>
    <footer class="site-footer"><span>${icon('landmark')} Veyr station</span><span>One day every 90 seconds · Cables are due before the event</span></footer>`;
  document.title = app.querySelector('h1').textContent + ' · Counterintel';
  if (!samePage && !initial) {
    window.scrollTo(0, 0);
    app.querySelector('h1').focus({preventScroll: true});
  } else if (samePage && previousFocus !== document.body) {
    const controls = app.querySelectorAll('a,button,select,input,summary,h1,main');
    const identity = el => [el.tagName, el.id, el.getAttribute('href'), el.dataset.action, el.dataset.value, el.name, el.value].join('|');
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

function tick() {
  if (document.hidden) return;
  const next = catchUp(state, Date.now());
  if (next !== state) update(next, 'A new station day has begun.');
}

app.addEventListener('click', event => {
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
      render();
      break;
    case 'advance':
      update(advanceDay(state), 'Advanced one station day.');
      break;
    case 'resume':
    case 'suspend':
    case 'refer':
      update(handleSuspect(state, value, action), 'Agent file updated.');
      break;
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
  app.querySelector('.detail-aside h2')?.setAttribute('tabindex', '-1');
  app.querySelector('.detail-aside h2')?.focus({preventScroll: true});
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
