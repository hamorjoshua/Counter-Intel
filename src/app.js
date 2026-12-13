import {pressRack, readPress, clipping} from './station/press.js';
import {liftArticle} from './station/lift.js';
import {privateNotebook} from './station/notebook.js';
import {escape} from './casefile/paper.js';
import {reportPapers, comparePapers, typed} from './station/report-papers.js';
import {plaqueArt, photographicPrint, presentStation, surveillancePrint, playFileStamp, soundControl, toggleSound} from './station/presentation.js';
import {tradePrint} from './station/trade-prints.js';
import {useMarkStore, clearMarks, readCable} from './casefile/action-sheet.js';
import {confirmAction} from './casefile/present.js';
import operations from '../OPERATIONS.md?raw';
import { dateOf, expectedReturn, filingDeadline, lastFilingDay, reportTiming } from './filing-deadline.js';
import { likelihoodRatio } from './provenance.js';
import { icon } from './icons.js';
import { initialCampaign, pack, station, SECTORS } from './current-city.js';
import { simulationFor } from './sim.js';
import {
  canTakePosting,
  winterPlaytest, CAMPAIGN_KEY, CITIES, POSTING, cityById, nextCity, restoreCampaign, postingReason, stationReady,
  orderPosting, handedOver, closingReport, takePosting,
} from './campaign.js';

const app = document.querySelector('#app');
const fixture = app.stationFixture;
let campaign = initialCampaign;
const {
  newGame, restoreGame, stationView, advanceDay, assessReport, undoFiling,
  meetAgent, commissionCheck, moveTeam, gradeAgent, noteSuspect, handleSuspect,
} = simulationFor(pack);
const { openingWire } = station;
const SAVE_KEY = fixture?.saveKey ?? cityById(campaign.cityId).saveKey;
useMarkStore(SAVE_KEY);
const announcement = document.querySelector('#announcement');
const tabs = [
  ['station', 'Desk'],
  ['reports', 'Register'],
  ['agents', 'Agents'],
  ['hq', 'Headquarters'],
];
const maps = import.meta.glob('./station/art/*.webp', { eager: true, import: 'default', query: '?url' });
const { pins: fixturePins, foldedPins, aspect: PLAN_ASPECT } = pack.art;
const plan = maps['./station/art/' + (fixture ? pack.art.plan : pack.art.folded)];
const titleArt = maps['./station/art/' + pack.art.title];
const pinPositions = fixture ? fixturePins : foldedPins;
const sectorNumbers = ['I', 'II', 'III', 'IV', 'V', 'VI'];
const grades = {
  A: 'Reliable', B: 'Usually reliable', C: 'Fairly reliable',
  D: 'Usually unreliable', E: 'Unreliable', F: 'Insufficient record',
};
const credibilityLabels = {
  1: 'Highly probable', 2: 'Probably true', 3: 'Possibly true',
  4: 'Doubtful', 5: 'Improbable', 6: 'Insufficient evidence',
};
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
const panelTitle = (title, glyph, end = '', print = '') =>
  `<div class="panel-heading"><h2>${fixture ? icon(glyph) : print}${escape(title)}</h2>${end}</div>`;
const empty = message => `<p class="empty-state">${escape(message)}</p>`;

let storageAvailable = true;
let protectedSave = false;
let state;
try {
  const saved = localStorage.getItem(SAVE_KEY);
  try {
    if (!saved) clearMarks();
    state = saved ? restoreGame(saved, Date.now()) : (fixture?.initialState() ?? newGame());
  } catch {
    protectedSave = true;
    state = newGame();
  }
} catch {
  state = newGame();
  storageAvailable = false;
}
let view = stationView(state);
const topicName = topic => ({personnel:'Personnel', strike:'Industrial action', threat:'Public order'})[topic] ?? 'Movement';
let lastRoute;
let reportFilter = 'open';
let rolodexAgent = null;
let wordmarkTaps = [];

function saveCampaign() {
  if (fixture) return;
  try { localStorage.setItem(CAMPAIGN_KEY, JSON.stringify(campaign)); } catch {}
}

// Write the destination before switching the campaign pointer. Restore any
// existing station if the browser runs out of space during the second write.
function storePosting(nextCampaign, nextState) {
  const key = cityById(nextCampaign.cityId).saveKey;
  const previous = localStorage.getItem(key);
  localStorage.setItem(key, JSON.stringify(nextState));
  try {
    localStorage.setItem(CAMPAIGN_KEY, JSON.stringify(nextCampaign));
  } catch (error) {
    if (previous === null) localStorage.removeItem(key);
    else localStorage.setItem(key, previous);
    throw error;
  }
}

// Headquarters reviews the station each time it changes: a posting order, once given, stands until it is taken up.
function reviewPosting() {
  if (fixture) return;
  const next = orderPosting(campaign, view);
  if (next !== campaign) { campaign = next; saveCampaign(); }
}

function save() {
  if (protectedSave) return;
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify(state));
    storageAvailable = true;
  } catch {
    storageAvailable = false;
  }
}

function latestPosting(now) {
  if (protectedSave || !storageAvailable) return state;
  let saved;
  try { saved = localStorage.getItem(SAVE_KEY); }
  catch { storageAvailable = false; return state; }
  if (!saved) return state;
  try { return restoreGame(saved, now); }
  catch { protectedSave = true; return state; }
}

function readRoute() {
  let [page = 'station', value] = location.hash.slice(1).split('/');
  try { value = value && decodeURIComponent(value); } catch { value = undefined; }
  if (!fixture && page === 'agents' && view.agents.some(a => a.id === value)) {
    page = 'agent';
    history.replaceState(null, '', href(page,value));
  }
  if (page==='reports' && value && view.investigation) {
    const file = view.reports.find(r=>r.investigation.key===value);
    if (file) {
      page = 'report';
      value = file.id;
      history.replaceState(null, '', href(page,value));
    }
  }
  if (page==='press' && (!view.investigation || (value!=='archive' && !view.investigation.papers.some(p=>p.issue && String(p.id)===value)))) page='station';
  if (page === 'report' && !view.reports.some(r => String(r.id) === value)) page = 'reports';
  if (page === 'agent' && !view.agents.some(a => String(a.id) === value)) page = 'agents';
  if (page === 'sector' && !getSector(value)) page = 'station';
  if (page === 'posting' && (fixture || !campaign.posting || !(handedOver(campaign, view.day) || value === 'preview'))) page = 'station';
  if (page === 'debug' && fixture) page = 'station';
  if (!['station', 'press', 'sector', 'reports', 'report', 'agents', 'agent', 'hq', 'reference', 'posting', 'debug'].includes(page)) page = 'station';
  return { page, value };
}

function header(page) {
  const active = ({ press:'station', sector: 'station', report: 'reports', agent: 'agents' })[page] || page;
  if (fixture) return `<header class="site-header"><div class="header-inner">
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
  // The whole header is rebuilt on render. Only move tickets when the section changes.
  const previous = app.querySelector('.site-header [aria-current]')?.hash.slice(1);
  const changed = previous && previous !== active;
  return `<a class="skip-link" data-action="skip" href="#desk-content">Skip to desk</a>
    <header class="site-header"><div class="header-inner">
      <a href="#station" class="wordmark" aria-label="Counterintel station desk">
        <span>Counterintel</span>
      </a>
      <nav class="main-nav" aria-label="Station navigation">
        ${tabs.map(([id, title]) => {
          const motion = changed && id === active ? ' lifting' : changed && id === previous ? ' settling' : '';
          return `<a href="#${id}" class="nav-button${motion}" ${id === active ? 'aria-current="page"' : ''}>
            <span aria-hidden="true" class="ticket-art"></span><span>${title}</span></a>`;
        }).join('')}
      </nav>
      <a class="manual-link mechanical-key" data-action="manual" href="#reference" aria-label="Operations manual" title="Operations manual" ${page === 'reference' ? 'aria-current="page"' : ''}><span class="key-cap">${icon('book-open')}</span></a>
    </div></header>`;
}

function pageHeading(title, detail = '') {
  if (!fixture) {
    // Page titles are for screen readers only; the tabs already say where you are.
    return `<h1 class="sr-only" tabindex="-1">${escape(title)}</h1>`;
  }
  return `<div class="${detail ? 'file-heading' : 'sr-only'}"><h1 tabindex="-1">${escape(title)}</h1>${detail ? '<p>' + escape(detail) + '</p>' : ''}</div>`;
}

const trustOnScale = value => Number(value.toFixed(1)).toString().replace('-','−') + ' of ±10';
const dueToday = () => view.reports.filter(r => !r.decision && lastFilingDay(r) === view.day);

function strip() {
  const due = dueToday().length;
  const open = view.reports.filter(r => !r.decision).length;
  if (fixture) return `<div class="station-strip" data-object="docket">
    <span class="docket-cell"><small>${dateOf(view.day).replace(/ (\d{4})$/,'<span class="docket-year"> $1</span>')}</small><b>Day ${view.day}</b></span>
    <a class="docket-cell trust-link" href="#hq/return" aria-label="Station Return, trust ${trustOnScale(view.hq.trust)}"><small>Trust</small><b>${trustOnScale(view.hq.trust)}</b></a>
    <span class="docket-cell docket-files"><b class="${due ? 'due-ink' : ''}">Due today ${due}</b><small>Open ${open}</small></span>
    <button type="button" class="strip-control" data-action="advance" aria-label="Advance day"><span>Advance</span></button></div>`;
  const delta = view.hq.lastTrustEntry?.delta;
  const change = delta == null ? '—' : (delta > 0 ? '+' : '−') + Math.abs(delta);
  return `<div class="station-strip crt-strip"><div class="crt-monitor"><div class="crt-glass strip-glass">
    <div class="strip-stat strip-date"><span>Day</span><b>${view.day}</b><small>${dateOf(view.day)}</small></div>
    <div class="strip-stat strip-trust"><span>HQ trust</span><b>${view.hq.trust}</b>
      <small class="${delta < 0 ? 'trust-loss' : ''}" aria-label="Last trust change: ${delta == null ? 'unrecorded' : change}">${change}</small></div>
    <a class="strip-stat strip-due" href="#reports/open" aria-label="${due} decisions due today, ${open} open">
      <span>Due<span class="due-today-label"> today</span> / open</span><b>${due} / ${open}</b></a>
    ${view.investigation?.debrief ? '<button type="button" class="crt-key" data-action="review-week">Review week</button>' : '<button type="button" class="crt-key" data-action="advance">Advance day</button>'}</div></div></div>`;
}

const manual = pack.manual(operations);
const manualSections = manual.trim().split(/^## /m).slice(1).map(section => {
  const [title, ...paragraphs] = section.trim().split(/\n\s*\n/);
  return {title, id: title.toLowerCase().replace(/^the /, '').split(' ')[0], paragraphs};
});
const help = section => link('reference', section, 'Manual<span class="sr-only"> · ' +
  escape(manualSections.find(item => item.id === section).title) + '</span>', 'text-link');

function referencePage() {
  const contents = manualSections.map(({title,id},i) => link('reference', id,
    `<span class="section-number">§ ${i+1}</span><span>${escape(title)}</span>`, 'text-link')).join('');
  const chapters = manualSections.map(({title,id,paragraphs},i) =>
    `<section id="manual-${id}" class="panel panel-body manual-chapter"><header><span class="section-number">§ ${i+1}</span>
      <h2 tabindex="-1">${escape(title)}</h2></header>${paragraphs.map(p => '<p>'+escape(p).replace(/\*\*(.*?)\*\*/g,'<strong>$1</strong>')+'</p>').join('')}
      ${fixture ? '' : btn('contents','','↑ Contents','text-link contents-return')}</section>`).join('');
  return pageHeading('Operations manual', `Overseas Research Bureau · ${station.name} station`) +
    (fixture ? '' : `<div class="manual-reset">${btn('reset', '', 'Start a new station', 'button')}${link('debug', undefined, 'Debug menu', 'button secondary')}</div>`) +
    `<div class="manual-book"><nav class="manual-index" aria-label="Manual sections"><h2 tabindex="-1">Contents</h2>${contents}</nav>
    <div class="manual-pages">${chapters}</div></div>`;
}

const requested = r => r.id === view.hq.requirement?.id;

function reportRowContent(r, { leadWithDeadline, printout, register, statusFor }) {
  const agent = view.agents.find(a => a.id === r.agentId);
  const timing = printout && !r.decision ? filingDeadline(r, view.day, { compact:true }) : reportTiming(r, view.day);
  const timingText = printout ? timing.split(' · ').map(part => '<span class="print-phrase">·&nbsp;'+escape(part)+'</span>').join(' ') : escape(timing);
  let status = requested(r) && !r.decision ? '<span class="cable-request">HQ request</span>' : '';
  if (register && r.decision && r.decision.disposition !== 'archive') {
    const {belief,disposition} = r.decision;
    status = `<span class="registry-disposition">${disposition === 'hold' ? 'Held at station' : (belief === 'credit' ? 'Credited' : 'Doubted') + ' · Sent'}</span>`;
  }
  if (statusFor) status = statusFor(r);
  return `<span class="report-row-main">
    <small class="registry-line"><span>${escape(ref(r.id))} · ${escape(getSector(r.sectorId).name)}</span>${status}</small>
    <strong>${escape(r.title)}</strong>
    ${leadWithDeadline ? '<span class="report-excerpt">'+escape(r.claim)+'</span>' : ''}
    <small class="row-foot"><span>${escape(agent.codename)}</span><span class="${!r.decision && lastFilingDay(r) <= view.day && lastFilingDay(r) != null ? 'urgent' : ''}">${timingText}</span></small></span>`;
}

function reportRows(reports, { leadWithDeadline = false, register = false, printed = false, statusFor } = {}) {
  const printout = (leadWithDeadline || printed) && !fixture;
  const rows = reports.map(r => link('report', r.id,
    reportRowContent(r, { leadWithDeadline, printout, register, statusFor }) + icon('chevron-right'),
    printout ? 'report-row printed-report' : 'report-row')).join('');
  return printout ? rows : `<div class="report-list">${rows}</div>`;
}

function signs(r) {
  return [r.remark, r.answer?.remark, r.warning && 'Porter’s note · Visitor asking about ' + r.agentId.toUpperCase() + '’s hours'].filter(Boolean);
}

function filingOrder(a,b) {
  return Number(requested(b)) - Number(requested(a)) || (lastFilingDay(a) ?? Infinity) - (lastFilingDay(b) ?? Infinity);
}

// Carrow Street’s first wire to the new head of station. It stays on the wire until the first finding.

function winterBrief(open) {
  const w = view.investigation;
  const exit = winterPlaytest ? '<a class="text-link" href="./">Return to campaign</a>' : '';
  if (w.debrief) {
    const review = view.reports.map(r=>{
      const result = r.investigation.delta;
      const verdict = result>0?'Upheld':result<0?'Overturned':r.decision.disposition==='hold'?'Held':'Lapsed';
      return `<li>${link('report',r.id,r.id+' · '+escape(r.title),'text-link')} <strong>${verdict} · Claim ${r.outcome.truth?"true":"false"}</strong>
        <p>${escape(r.outcome.detail)}</p></li>`;
    }).join('');
    return `<section class="winter-review"><h2>Station review · January Fair</h2>
      <p>${view.hq.correct} upheld · ${view.hq.incorrect} overturned · ${view.reports.length-view.hq.sent} unsent</p>
      <ol>${review}</ol>
      <h3>Personnel · CROWN</h3><p>${escape(w.debrief.crownFinding)}</p>
      <h3>Accounts · Sgt Eder</h3><p>Your assessment · ${({open:'Undecided',trust:'Trust',doubt:'Doubt'})[w.officerNote]}</p>
      <p>${escape(w.debrief.audit)}</p>
      ${btn('reset','','Play a new week','button secondary')} ${exit}</section>`;
  }
  const slips = [];
  function slip(r,key,title) {
    slips.push(`<a class="text-link" href="${href('report',r.id)}/${encodeURIComponent(key)}">${r.id} · ${escape(title)}</a>`);
  }
  for (const r of view.reports) {
    if (r.answer?.day===view.day) slip(r,'meeting','Further statement');
    for (const e of [...r.evidence,...r.laterEvidence]) {
      if (e.day===view.day) slip(r,e.family,e.source+(r.laterEvidence.includes(e)?' · After filing':''));
    }
    for (const p of w.papers) {
      if (p.reportId===r.id && p.kind==='interview' && p.day===w.day) slip(r,'paper-'+p.id,p.title);
    }
  }
  const tip = [
    'Open the ticker report. Use the station brief to post your team or order a check. Lift a story from a newspaper to keep it in the file.',
    'One interview and one registry check per day. Both arrive the next morning.',
    'An officer’s collar number stays with him from case to case. You can mark his reports privately.',
    'Check the dates on your accounts. A change in circumstances can change what a promise is worth.',
    'Compare the council vote with the wording of the motions. A signature can cover more than one expense.',
    'You can still question a source today for tomorrow’s last cable.',
    'Last dispatch. A claim is judged as of the day you filed it.',
  ][w.day-1];
  return `<div class="desk-brief winter-brief"><p>Day ${w.day} of 7 · ${escape(tip)}</p>
    ${slips.length?`<div class="winter-mail"><strong>Received today</strong>${slips.join('')}</div>`:''}
    ${open.length?'':'<p>No reports awaiting a decision.</p>'}${exit}</div>`;
}

function deskBrief(open) {
  if (view.investigation) return winterBrief(open);
  const lessons = [
    'Read the claim, then credit or doubt it. Cable your judgement to headquarters or hold it at the station.',
    'Trace each account to its origin. A sector digest can repeat a document already on your desk.',
    'Check the filing date before waiting for another account. Headquarters needs time to act.',
    'Open a finding in the register to compare your judgement with what happened.'
  ];
  const order = open[0];
  let next = 'No decisions outstanding. Advance the day for further reports.';
  if (order) {
    const label = requested(order) ? 'HQ request' : 'Next decision';
    const [deadline, late] = filingDeadline(order, view.day, { compact:true }).split(' · ');
    const when = deadline[0].toLowerCase() + deadline.slice(1);
    next = link('report', order.id, `<strong>${label}:</strong> <u>${escape(order.title)}</u> <span class="print-phrase">—&nbsp;${escape(when)}</span>${late ? ' <span class="print-phrase">·&nbsp;'+escape(late)+'</span>' : ''}`, 'next-decision');
  }
  return `<div class="desk-brief"><p>${next}</p>
    ${lessons[view.day-1] ? '<p>'+lessons[view.day-1]+'</p>' : ''}</div>`;
}

// Today's three bookings, written into tomorrow's page of the station planner.
function bookingSlip() {
  const b = view.bookings;
  const agentName = id => view.agents.find(a => a.id === id).codename;
  const sectorName = id => SECTORS.find(s => s.id === id).name;
  const date = new Date(pack.epoch + (view.day + 1) * 86400000);
  const weekday = date.toLocaleDateString('en-GB', {weekday: 'long', timeZone: 'UTC'});
  const month = date.toLocaleDateString('en-GB', {month: 'long', year: 'numeric', timeZone: 'UTC'});
  const title = id => view.reports.find(r => r.id === id)?.title;
  const i = b.interview, reg = b.registry;
  const lines = [
    ['Interview', i && [agentName(i.agentId), 'Interview with ' + agentName(i.agentId) + (i.reportId ? ' regarding ' + i.reportId + ' · ' + title(i.reportId) : ' · a new report')]],
    ['Registry', reg && [reg, 'Registry inquiry regarding ' + reg + ' · ' + title(reg)]],
  ];
  return `<section class="planner-page" aria-label="Booked for tomorrow, ${escape(weekday)} ${date.getUTCDate()} ${escape(month)}">
    <header class="planner-date"><span class="planner-weekday">${escape(weekday.slice(0, 3))}</span><span class="planner-day">${date.getUTCDate()}</span></header>
    <ol class="planner-lines">${lines.map(([slot, entry]) => `<li><span class="planner-slot">${slot}</span>${entry
      ? `<span class="planner-mark"><button type="button" class="planner-entry" data-action="planner-note" aria-expanded="false">${escape(entry[0])}</button><span class="planner-note" role="status" hidden>${escape(entry[1]).replace(/R-\d+/g, '<span class="nowrap">$&</span>')}</span></span>`
      : '<span class="planner-entry"><span class="sr-only">Open</span></span>'}</li>`).join('')}</ol></section>`;
}

const northMark = '<span class="north-mark" aria-label="North at top">N<svg aria-hidden="true" viewBox="0 0 16 20"><path d="M8 1 15 19l-7-5-7 5z" fill="none" stroke="currentColor"/><path d="M8 1v13l-7 5z" fill="currentColor"/></svg></span>';
function stationPage() {
  const open = view.reports.filter(r => !r.decision).sort(filingOrder);
  const warnings = new Set(view.reports.filter(r => !r.outcome && signs(r).length).map(r => r.sectorId));
  const returns = new Set(view.reports.filter(r => r.outcome && r.outcome.day >= view.day-1).map(r => r.sectorId));
  const latest = view.reports.filter(r => r.outcome).sort((a,b) => b.outcome.day - a.outcome.day)[0];
  return `${pageHeading('Station desk')}
    <div class="desk-layout">${view.investigation ? '<div class="winter-tray">' : ''}<section class="panel routing-panel">
      ${panelTitle('Incoming reports', 'layers', '<span class="section-meta">'+countLabel(open.length,'file')+'</span>')}
      ${deskBrief(open)}
      ${open.length ? reportRows(open, {leadWithDeadline:true}) : ''}
      ${link('reports', 'all', 'Open register '+icon('arrow-right'), 'panel-link')}</section>
    ${view.investigation ? pressRack(view.investigation,pack.investigation.press)+'</div>' : ''}
    <section class="panel map-panel${fixture ? '' : ' tacked-panel'}"><div class="atlas-heading"><div>${fixture || !titleArt
      ? `<span class="eyebrow">Sector survey</span><h2>${escape(station.mapTitle)}</h2>`
      : `<h2 class="map-title"><img src="${titleArt}" alt="${escape(station.mapTitle)}" width="1200" height="267" decoding="sync"></h2>`}</div>
      ${fixture ? northMark : ''}</div>
      <div class="sector-map${fixture ? '' : ' tacked-map'}" ${fixture ? '' : `style="aspect-ratio:${PLAN_ASPECT}"`}>${plan ? `<img class="map-art" src="${plan}" alt="" decoding="sync" fetchpriority="high">` : '<div class="map-art" style="background:#c4ccad"></div>'}${fixture ? '' : northMark}
        ${SECTORS.map((sector, i) => {
          const first = open.find(r => r.sectorId === sector.id);
          const warning = warnings.has(sector.id);
          const returned = returns.has(sector.id);
          const team = !fixture && view.team.sectorId === sector.id;
          const arriving = !fixture && view.team.next === sector.id;
          return `<a href="${fixture && first ? href('report', first.id) : href('sector', sector.id)}" data-sector="${sector.id}" class="map-pin${first ? ' has-reports' : ''}${returned ? ' has-return' : ''}${team ? ' has-team' : ''}" aria-label="Open ${fixture && first ? first.id + ' in sector' : 'sector'} ${sectorNumbers[i]}, ${escape(sector.name)}${first ? ', reports awaiting decision' : ''}${returned ? ', recent finding' : ''}${warning ? ', warning signs' : ''}${team ? ', surveillance team posted'+(view.team.next ? ', leaving tonight' : '') : ''}${arriving ? ', surveillance team arrives tomorrow' : ''}" style="left:${pinPositions[i][0]}%;top:${pinPositions[i][1]}%">
            <span class="pin-code">${sectorNumbers[i]}${returned ? '<i class="return-dot" aria-hidden="true"></i>' : ''}${team ? '<i class="team-mark" aria-hidden="true">'+icon('camera')+'</i>' : ''}</span><span class="pin-name">${escape(sector.name)}${warning ? ' '+icon('triangle-alert') : ''}</span></a>`;
        }).join('')}${fixture ? '' : teamRoute()}
      </div>
    </section>
    <aside class="city-news">${fixture ? '' : postingCable()}${latest ? findingNotice(latest, 'desk-finding-title')
      // The predecessor's handover note is a plain typed office memorandum, signed in his own hand.
      : `<section class="plain-memo" aria-labelledby="handover-title"><h2 id="handover-title" class="pm-title">Memorandum</h2>
        <dl class="pm-head"><dt>To:</dt><dd>Head of Station</dd><dt>From:</dt><dd>${escape(station.predecessor)}</dd><dt>Date:</dt><dd>${dateOf(1)}</dd><dt>Subject:</dt><dd>Handover</dd></dl>
        <p class="pm-body">${escape(station.memo)}</p>
        <span class="pm-sign">${escape(station.predecessor)}</span></section>`}</aside></div>`;
}

// The framed pictures hang on a picture wire from a nail: the wire runs up from behind the frame's top rail.
const bannerHanger = '<span class="banner-hanger" aria-hidden="true"><svg viewBox="0 0 100 100" preserveAspectRatio="none"><path class="wire-shadow" d="M0 100 L50 3 L100 100"/><path class="wire" d="M0 100 L50 0 L100 100"/><path class="wire-twist" d="M0 100 L50 0 L100 100"/></svg><i class="banner-nail"></i></span>';
function sectorPage(id) {
  const sector = getSector(id);
  const assigned = view.agents.filter(a => a.sectorId === id);
  const reports = view.reports.filter(r => r.sectorId === id || assigned.some(a => a.id === r.peer?.agentId));
  const latest = reports.filter(r => r.sectorId === id && r.outcome).sort((a,b) => b.outcome.day - a.outcome.day)[0];
  const finding = latest ? findingNotice(latest, 'sector-finding-title') : '';
  const i = SECTORS.indexOf(sector);
  const districtHeading = `<header class="framed-banner">${bannerHanger}<div class="sr-only"><span class="plaque-eyebrow"><span>${station.name} ·</span> <span>Sector ${sectorNumbers[i]}</span></span>
    <h1 class="sr-only" tabindex="-1">${escape(sector.name)}</h1></div>${plaqueArt('sector-'+sector.id, '', escape(sector.name))}</header>${teamKey(sector)}`;
  // Parked (see docs/design/parked.md): the sector description, set beneath the plaque as
  // <p class="plaque-caption">${escape(sector.description)}</p>, is held back until we decide where it belongs.
  return `${fixture ? pageHeading(sector.name,'Sector '+sectorNumbers[i]+' · '+sector.description) : districtHeading}
    ${finding}<div class="detail-grid">${fixture ? `<section class="panel file-sheet">${panelTitle('Sector reporting', 'file-text', help('city'))}
    ${reports.length ? reportRows(reports) : empty('No reports received')}
    </section>` : sectorRegister(reports, assigned[0])}${fixture ? `<section class="panel side-sheet">${panelTitle('Agent files', 'users-round')}${agentList(assigned)}</section>` : `<div class="sector-cards">${assigned.map(loneCard).join('')}</div>`}</div>`;
}

// A location with claims awaiting a decision says so before anything else on its page.
// The sector's reporting is a registry form: unfiled reports first, in filing order, then those already filed,
// each a stapled tractor-feed leaf lying on the form.
function sectorRegister(reports, agent) {
  const open = reports.filter(r => !r.decision).sort(filingOrder);
  const filed = reports.filter(r => r.decision);
  return bureauForm('sector-form', 'sector-register-title', `${station.name} Station · Registry`, 'Sector Reporting', 'Form R 5',
    bfCell('Reports received', String(reports.length), 'bf-tally') + bfCell('Awaiting decision', String(open.length), 'bf-tally') + bfCell('Filed', String(filed.length), 'bf-tally') + sampleReport(agent),
    (open.length ? '<p class="bf-section">Awaiting decision</p>' + tornLeaves(open) : '')
    + (filed.length ? '<p class="bf-section">Filed</p>' + tornLeaves(filed) : ''));
}

// While a move is ordered, a pencilled arrow runs from the team's post to its next one.
function teamRoute() {
  const { sectorId, next } = view.team;
  if (!next) return '';
  const [x1, y1] = pinPositions[SECTORS.findIndex(s => s.id === sectorId)];
  const [x2, y2] = pinPositions[SECTORS.findIndex(s => s.id === next)];
  const ax = x1 * PLAN_ASPECT, bx = x2 * PLAN_ASPECT, len = Math.hypot(bx - ax, y2 - y1);
  const trim = t => [ax + (bx - ax) * t, y1 + (y2 - y1) * t];
  const [sx, sy] = trim(9 / len), [ex, ey] = trim(1 - 9 / len);
  const [mx, my] = [(sx + ex) / 2 - (ey - sy) * .18, (sy + ey) / 2 + (ex - sx) * .18];
  const angle = Math.atan2(ey - my, ex - mx);
  const head = [-.5, .5].map(d => [ex - 4.2 * Math.cos(angle + d), ey - 4.2 * Math.sin(angle + d)]);
  const f = n => n.toFixed(1);
  return `<svg class="team-route" viewBox="0 0 ${f(100 * PLAN_ASPECT)} 100" preserveAspectRatio="none" aria-hidden="true">
    <path class="route-line" d="M${f(sx)} ${f(sy)} Q${f(mx)} ${f(my)} ${f(ex)} ${f(ey)}"/>
    <path class="route-head" d="M${f(head[0][0])} ${f(head[0][1])} L${f(ex)} ${f(ey)} L${f(head[1][0])} ${f(head[1][1])}"/></svg>`;
}

// Only the booked key stays down. The other keys are disabled but remain raised.
function dispatchKey(action, value, label, available, pressed) {
  return `<button type="button" class="dispatch-key" data-action="${action}" data-value="${escape(value)}"
    aria-pressed="${pressed}" ${available ? '' : 'disabled'}><span>${escape(label)}</span></button>`;
}

function teamKey(sector) {
  const { sectorId, next } = view.team;
  return `<div class="meeting-signs team-signs" role="group" aria-label="Surveillance team">
    ${dispatchKey('team', sector.id, 'Send surveillance team', !next && sectorId !== sector.id, next === sector.id)}</div>`;
}

function reportsPage(filter) {
  const types = [['open', 'Awaiting decision', r => !r.decision], ['pending', 'Filed', r => r.decision && !r.outcome], ['settled', 'Findings', r => r.outcome], ['outgoing', 'Outgoing cables', r => r.decision?.disposition === 'send'], ['all', 'All reports', () => true]];
  const groups = types.map(([key, name, match]) => ({key, name, reports: view.reports.filter(match)}));
  const group = groups.find(item => item.key === filter) ?? groups.find(item => item.key === reportFilter);
  reportFilter = group.key;
  const labels = {open:'Open',pending:'Filed',settled:'Findings',outgoing:'Cables',all:'All'};
  const reports = group.key === 'open' ? group.reports.sort(filingOrder) : group.reports;
  const tabs = `<div class="filter-bar" role="group" aria-label="Filter reports">
    ${groups.map(g => `<button type="button" class="filter-button ${g.key === reportFilter ? 'active' : ''}" data-action="filter" data-value="${g.key}" aria-label="${g.name}, ${countLabel(g.reports.length,'file')}" aria-pressed="${g.key === reportFilter}">${fixture ? g.name : labels[g.key]} <span>${g.reports.length}</span></button>`).join('')}</div>`;
  if (fixture) return `${pageHeading('Report register')}
    <section class="panel register-panel">${tabs}
    ${reports.length ? reportRows(reports,{register:true}) : empty('No entries in this section.')}</section>`;
  // The register is a stack of manila folders, one per section, filed like the Rolodex: the open folder stands in
  // front and the others step back behind it, each a layer further back. The folders' tabs are typed labels and
  // carry nothing else; each folder holds a registry form with its entries stapled in on tractor feed.
  const front = groups.indexOf(group);
  const folderTabs = `<div class="folder-tabs" role="group" aria-label="Filter reports">
    ${groups.map((g, slot) => `<button type="button" class="folder-tab" style="--slot:${slot};--depth:${(slot - front + groups.length) % groups.length}" data-action="filter" data-value="${g.key}" aria-label="${g.name}, ${countLabel(g.reports.length,'file')}" aria-pressed="${g === group}"><span>${labels[g.key]}</span></button>`).join('')}</div>`;
  return `${pageHeading('Report register')}
    <section class="register-folder folder-stack" aria-label="${escape(group.name)}">${folderTabs}
    <div class="folder-body">${registerForm(group.key, reports)}</div></section>`;
}

// Each section of the register is printed on its own registry form: printed tallies, then the entries stapled in.
function registerForm(key, reports) {
  const count = (label, n, cls = 'bf-tally') => bfCell(label, String(n), cls);
  const leaves = list => list.length ? tornLeaves(list, {register:true}) : '';
  const forms = {
    all: () => bureauForm('register-form', 'register-title', `${station.name} Station · Registry`, 'General Register', 'Form R 1',
      count('Received', reports.length) + count('Awaiting decision', reports.filter(r => !r.decision).length) + count('Findings', reports.filter(r => r.outcome).length),
      leaves(reports)),
    open: () => bureauForm('register-form', 'register-title', `${station.name} Station · Registry`, 'Awaiting Decision', 'Form R 2',
      count('Reports', reports.length) + count('Due today', reports.filter(r => lastFilingDay(r) === view.day).length) + count('HQ requests', reports.filter(requested).length),
      leaves(reports)),
    pending: () => bureauForm('register-form', 'register-title', `${station.name} Station · Registry`, 'Reports Filed', 'Form R 4',
      count('Filed', reports.length) + count('Cabled', reports.filter(r => r.decision?.disposition === 'send').length) + count('Held at station', reports.filter(r => r.decision?.disposition !== 'send').length),
      leaves(reports)),
    settled: () => bureauForm('register-form', 'register-title', `${station.name} Station · Registry`, 'Register of Findings', 'Form R 6',
      count('Findings', reports.length) + count('Confirmed', reports.filter(r => r.outcome.truth).length) + count('Contradicted', reports.filter(r => !r.outcome.truth).length),
      leaves(reports)),
    outgoing: () => bureauForm('register-form', 'register-title', `${station.name} Station · Cipher Office`, 'Outgoing Cables', 'Form C 9',
      count('Cables sent', reports.length) + count('Awaiting finding', reports.filter(r => !r.outcome).length) + count('Findings', reports.filter(r => r.outcome).length),
      leaves(reports)),
  };
  return forms[key]();
}

function judgementReview(r) {
  const d = r.decision;
  const truth = r.outcome.truth;
  const upheld = r.outcome.upheld ?? ((d?.belief === 'credit') === truth);
  const verdict = d?.exactAssessment ? 'You reported “'+d.exactAssessment+'”. The finding '+(upheld?'upheld':'overturned')+' your judgement.'
    : d?.belief ? 'You '+(d.belief === 'credit' ? 'credited' : 'doubted')+' the claim. The finding '+(upheld ? 'upheld' : 'overturned')+' your judgement.' : 'The file closed without a station judgement.';
  if (r.investigation) {
    const {pair,delta} = r.investigation;
    const cite = id => {
      const paper = view.investigation.papers.find(p=>p.id===id);
      if (!paper) return 'archived record';
      return paper.issue ? link('press',id,escape(pack.investigation.press[paper.issue.index].name)+' · '+dateOf(view.investigation.start+paper.day-1),'text-link issue-citation') : escape(paper.title);
    };
    return `<p>${escape(verdict)} Trust ${delta>0?'+':''}${escape(delta)}</p>
      ${pair ? '<p>Independent papers · '+pair.map(cite).join(' and ')+'</p>' : ''}`;
  }
  let delivery = 'The station sent no cable.';
  if (r.eventDay == null && d?.disposition === 'send') delivery = 'Your assessment went to headquarters.';
  else if (d?.acted) delivery = (d.belief === 'credit') === truth
    ? 'HQ acted on sound advice in time. That counted in the station’s favour.'
    : 'HQ acted on the wrong advice. That counted against the station.';
  else if (d?.disposition === 'send') delivery = 'The cable missed the event. HQ could no longer act on it.';
  else if (d?.priority) delivery = 'HQ requested this file. Leaving the request unanswered cost the station trust.';
  const cues = [];
  const compare = (name, supports) => cues.push(name+(supports === truth ? ' was borne out.' : ' pointed the other way.'));
  const agent = id => view.agents.find(a => a.id === id).codename;
  compare(agent(r.agentId)+'’s original account', r.supports);
  if (r.answer && r.answer.day <= (d?.day ?? r.outcome.day)) compare(agent(r.agentId)+'’s follow-up', r.answer.supports);
  if (r.peer) compare(agent(r.peer.agentId)+'’s independent account', r.peer.supports);
  for (const e of r.evidence) {
    if (e.echo) cues.push(e.source+' repeated an earlier record.');
    else cues.push(e.source+' '+(e.supports === truth ? 'anticipated the finding' : 'gave a misleading indication')+' · '+e.text);
  }
  return `<p><strong>${escape(verdict)}</strong> ${escape(delivery)}</p><p class="finding-label">Evidence on file</p><ul>${cues.map(cue => '<li>'+escape(cue)+'</li>').join('')}</ul>
    ${r.laterEvidence.length ? '<small>Received after filing · '+escape(r.laterEvidence.map(e => e.source).join(', '))+'</small>' : ''}`;
}

function outcomeText(r) {
  if (!r.outcome) return '';
  return `<section class="file-section finding"><span class="eyebrow">Finding received · Day ${r.outcome.day}</span>
    <h2 class="finding-verdict"><span class="paper-stamp ${r.outcome.truth ? '' : 'adverse'}">${r.outcome.truth ? 'Claim confirmed' : 'Claim contradicted'}</span></h2><p>${escape(r.outcome.detail)}</p>${judgementReview(r)}</section>`;
}

function pastFilingDeadline(report, day) {
  const deadline = lastFilingDay(report);
  return deadline !== null && day > deadline;
}

function decisionPanel(r, a) {
  if (r.decision?.disposition === 'archive') return '<div class="panel-body"><h3>Archived on the event date</h3><p>No cable sent</p></div>';
  if (r.decision) {
    const {day, belief, disposition} = r.decision;
    const release = day + (r.decision.delay ?? 0);
    const reply = r.investigation ? 'Cable received by headquarters' : view.day < release ? 'Under review until ' + dateOf(release) + '.' :
      r.decision.acted ? 'Cable acted upon' : 'Cable released after the event';
    return `<div class="panel-body"><h3>${disposition === 'send' ? 'Sent to headquarters' : 'Held at station'}</h3>
      ${disposition === 'send' && r.eventDay ? '<p>' + reply + '</p>' : ''}
      ${fields([['Filed', 'Day ' + day], ['HQ request at filing', r.decision.priority ? 'Requested' : 'Unrequested'], ...(belief ? [['Station judgment', belief === 'credit' ? 'Claim credited' : 'Claim doubted']] : []),
        ...(disposition === 'send' && r.outcome && r.decision.forecast != null ?
          [['Source grade at filing', r.sourceGrade], ['Grade contribution to trust', Number(r.decision.gradeAdjustment.toFixed(2))]] : []),
        ...(disposition === 'send' && r.decision.gradeBasis ? [['HQ assessment of source grade', r.decision.gradeBasis]] : []), ...(r.outcome && belief ? [['Station assessment', (r.outcome.upheld ?? ((belief === 'credit') === r.outcome.truth)) ? 'Upheld' : 'Overturned']] : [])])}
      <p>${r.outcome ? 'Finding attached' : `Finding due · Day ${escape(r.matureDay)}`}</p>
      ${link('hq', undefined, `HQ correspondence ${icon('arrow-right')}`, 'text-link')}</div>`;
  }
  const late = pastFilingDeadline(r, view.day);
  const cableButton = (belief, verdict) => `<button class="button primary" type="submit" value="send" data-belief="${belief}"
    aria-label="Cable HQ that the claim is ${verdict}">Cable · ${verdict}</button>`;
  return `<form class="decision-form ${fixture ? 'panel-body' : 'filing-dock'}" data-form="decision" data-report="${escape(r.id)}" aria-label="File assessment for ${escape(r.id)}">
    ${fixture ? gradeSelect(a,r.subject) : ''}
    <div class="dock-heading"><span class="eyebrow">${late ? 'Deadline passed' : requested(r) ? 'Cable HQ · Requested' : 'Cable HQ'}</span><span>${escape(r.id)}${late ? '' : ' · '+escape(filingDeadline(r,view.day))}</span></div>
    <div class="filing-options">
      ${late ? `<div class="expired-filing"><p id="filing-closed">HQ can no longer act on this report.${requested(r) ? ' The unanswered HQ request costs 1 trust.' : ''}</p>
        <button class="button" type="submit" value="hold" aria-describedby="filing-closed">Hold at station</button></div>` :
        `<div class="filing-choices">
          ${cableButton('credit', 'true')}
          ${cableButton('doubt', 'false')}
          <button class="button hold-report" type="submit" value="hold" aria-label="Hold at station">Hold</button>
        </div>`}
    </div>
  </form>`;
}

function accountHeader(agent, account, label, showManual = false) {
  return `<div class="account-byline">
    <span class="eyebrow">${label}</span><header class="file-section-heading"><h2>${link('agent',agent.id,
      escape(agent.codename)+' '+icon('arrow-up-right'),'source-link')}</h2>${showManual ? help('questioning') : ''}</header>
    <p class="account-meta">${escape(account.subject)} · ${escape(account.kind)} · ${account.supports ? 'Supports' : 'Disputes'}</p>
    </div>`;
}

function reportPage(id) {
  const r = view.reports.find(r => String(r.id) === id);
  const a = view.agents.find(a => a.id === r.agentId);
  const heading = `<header class="file-heading report-heading"><div class="file-index"><span class="eyebrow">${escape(r.id)} · ${escape(getSector(r.sectorId).name)}</span>
    ${requested(r) && !r.decision ? '<span class="request-mark">HQ request</span>' : ''}</div>
    <h1 tabindex="-1">${escape(r.title)}</h1><p>${topicName(r.topic)} · Received ${dateOf(r.opened)}</p></header>`;
  if (!fixture) {
    return `${heading}<article class="panel file-sheet report-folder">
      ${bureauForm('claim-form', 'claim-title', `${station.name} Station · Registry`, 'Claim Under Review', 'Form R 3',
        bfCell('Report no.', ref(r.id)) + bfCell('Sector', getSector(r.sectorId).name) + bfCell('Date of event', r.eventDay ? dateOf(r.eventDay) : '—'),
        `<div class="torn-leaves"><div class="tractor-feed torn-leaf"><div class="report-row printed-report">${reportRowContent(r, { leadWithDeadline:true, printout:true })}</div></div></div>`)}
      ${outcomeText(r)}${reportPapers(r, view, signs(r), grades)}
      <section id="assessment" aria-label="Station assessment">${decisionPanel(r,a)}</section></article>`;
  }
  const received = [...r.evidence, ...r.laterEvidence];
  const original = received.find(e => e.family === r.id + '/document' && !e.echo);
  const evidence = received.map(e => {
    const paper = e.echo ? 'carbon' : e.family === r.id + '/liaison' ? 'wire' : 'record';
    return `<li class="evidence-item${e.echo ? ' copied-record' : ''} evidence-${paper}"><span class="evidence-head"><strong>${escape(e.source)}</strong><small class="evidence-kind">${r.decision && e.day > r.decision.day ? 'Received after filing · ' : ''}${e.echo ? 'Copy' : 'Independent record'} · ${e.supports ? 'Supports' : 'Disputes'}</small></span>
      <p>${escape(e.text)}</p>
      <small class="evidence-origin">Day ${e.day} · ${e.echo ? 'Copied from ' + escape(original?.source || 'original record') : 'Document accuracy · ' + Math.round(e.accuracy * 100) + '%'}</small></li>`;
  }).join('');
  const estimate = fields([
    ['Prior used for document estimate', r.prior + '%' + (r.prior === r.localPrior ? ' · local prior' : ' with city findings · ' + r.localPrior + '% locally')],
    ...(r.evidence.length ? [['Claim probability from document odds', documentOdds(r)]] : []),
  ]);
  return `${heading}
  <article class="panel file-sheet">
    <section class="file-section claim-section"><span class="eyebrow">Reported claim${r.eventDay ? ' · Event ' + dateOf(r.eventDay) : ''}</span><p class="claim-text">${escape(r.claim)}</p>
    </section><section id="assessment" aria-label="Station assessment">${decisionPanel(r, a)}</section>
    <section class="file-section account-section">${accountHeader(a,r,'Source account',true)}<blockquote>${escape(r.testimony)}</blockquote>
      ${a.canQuestion && r.askInTime ? btn('question', r.id, 'Question '+escape(a.codename)) : ''}
      ${r.answer ? `<div class="meeting-addendum"><span class="eyebrow">Meeting note · ${dateOf(r.answer.day)}</span>
        <h3>${escape(a.codename)} · ${r.answer.supports ? 'Supports' : 'Disputes'}</h3><blockquote>${escape(r.answer.text)}</blockquote></div>` : ''}</section>
    ${r.peer ? `<section class="file-section account-section">${accountHeader(view.agents.find(a => a.id === r.peer.agentId),r.peer,'Independent account')}<blockquote>${escape(r.peer.testimony)}</blockquote></section>` : ''}
    <section class="file-section"><header class="file-section-heading"><h2>Documentary evidence</h2>${help('reports')}</header><ul class="evidence-list">${evidence}</ul>
      ${!original ? '<p>' + expectedReturn(r, 'document return', r.opened + 1, true) + '</p>' : ''}
      ${original && !received.some(e => e.echo) ? '<p>' + expectedReturn(r, 'sector digest', original.day + 1) + '</p>' : ''}
      ${view.day < r.opened + 2 ? '<p>' + expectedReturn(r, 'liaison return', r.opened + 2) + '</p>' : ''}</section>
    <section class="file-section"><h2>What’s at stake</h2>
      ${r.petitionText ? '<p>' + escape(r.petitionText) + ' Without a cable, the petitioner will act as if the claim is ' + (r.unaided ? 'true' : 'false') + '.</p>' : '<p>No petition on file</p>'}</section>
    ${outcomeText(r)}
    <section class="panel side-sheet grading-sheet">${panelTitle('Grading sheet', 'layers', help('grades'))}<div class="panel-body">${fields([
      ['Source reliability', r.sourceGrade + ' · ' + grades[r.sourceGrade]],
      ['Information credibility', r.credibility + ' · ' + credibilityLabels[r.credibility]],
    ])}${estimate}<p>Related findings · ${r.references.length ? r.references.map(id => { const ref = view.reports.find(f => f.id === id); return link('report', id, escape(ref ? id + ' · ' + getSector(ref.sectorId).name + ' · ' + ref.title : id), 'text-link'); }).join(' · ') : 'None on file'}</p>
    ${r.previous ? '<p>Previous assignment · ' + link('report', r.previous, escape(r.previous), 'text-link') + '</p>' : ''}
    ${link('agent', a.id, `Review ${escape(a.codename)}’s record ${icon('arrow-right')}`, 'text-link')}</div></section>
    <section class="file-section"><header class="file-section-heading"><h2>Signs and warnings</h2>${help('exposure')}</header>${signs(r).map(line => '<p>' + escape(line) + '</p>').join('') || '<p>None on file</p>'}</section></article>`;
}

function documentOdds(r) {
  const ratios = new Map(r.evidence.filter(e => !e.echo).map(e => [e.family, likelihoodRatio(e.accuracy, e.supports)]));
  return [r.prior + '/' + (100 - r.prior), ...Array.from(ratios.values(), n => n.toFixed(2))].join(' × ') + ' → ' + r.confidence + '%';
}

// The grader rings the letter in pen: a quick loop, never closed neatly, its start overrunning the end.
const RINGS = [
  'M38 7C52 9 59 19 55 30C51 40 36 45 22 41C10 37 4 27 8 17C12 8 24 4 37 6C44 7 49 10 52 14',
  'M22 8C35 2 54 7 57 21C60 34 46 44 30 44C15 44 5 36 5 25C5 15 13 8 25 6C32 5 38 6 43 9',
  'M45 10C55 17 57 30 47 38C37 46 18 45 10 36C3 28 6 15 17 9C27 4 41 4 48 9C51 11 53 14 54 17',
];
function penRing(seed) {
  let h = 2166136261;
  for (const ch of seed) h = Math.imul(h ^ ch.charCodeAt(0), 16777619) >>> 0;
  const tilt = (h % 17) - 8, sx = 1 + (h >>> 5) % 9 / 60, dx = ((h >>> 9) % 5) - 2;
  return `<svg class="bf-ring" viewBox="0 0 62 48" aria-hidden="true" style="transform:translateX(${dx}px) rotate(${tilt}deg) scaleX(${sx.toFixed(2)})"><path d="${RINGS[h % RINGS.length]}"/></svg>`;
}

function gradeSelect(a, subject) {
  if (!fixture) {
    const selected = a.grades[subject];
    // Firsthand tallies come before relayed ones.
    const order = kind => kind === 'Firsthand' ? 0 : kind === 'Relayed' ? 1 : 2;
    const reads = Object.entries(a.record.subjects[subject] ?? {}).filter(([,n]) => n.total).sort(([x],[y]) => order(x) - order(y));
    const returns = reads.length ? reads.map(([kind,n]) => '<span class="bf-line">'+typed(kind+' · '+n.correct+' of '+n.total+' borne out')+'</span>').join('') : '<span class="bf-line">'+typed('No settled accounts')+'</span>';
    // A row of the grading form: the subject typed in, the printed scale with the clerk's X in one box, the tally beside it.
    return `<fieldset class="bf-cell bf-span3 bf-grade"><legend class="bf-label">Subject</legend>
      <span class="bf-typed bf-subject">${typed(subject)}</span>
      <div class="bf-scale" role="radiogroup" aria-label="Reliability · ${escape(subject)}">
      ${Object.entries(grades).map(([g,label]) => `<label class="bf-box"><input type="radio" name="grade-${a.id}-${escape(subject)}"
        data-grade-agent="${a.id}" data-subject="${escape(subject)}" value="${g}" aria-label="${g} · ${label}" ${g === selected ? 'checked' : ''}><b>${g}</b>${penRing(subject + g)}</label>`).join('')}
      </div><span class="bf-label bf-sublabel">Settled accounts</span><span class="bf-typed bf-returns">${returns}</span></fieldset>`;
  }
  return `<label class="select-label">Standing grade · ${escape(subject)}
    <select data-grade-agent="${a.id}" data-subject="${escape(subject)}">
    ${Object.entries(grades).map(([g,label]) => `<option value="${g}" ${g === a.grades[subject] ? 'selected' : ''}>${g} · ${label}</option>`).join('')}</select></label>`;
}

function availability(a) {
  if (a.loss) return 'Lost · ' + a.loss;
  if (a.suspended) return 'Contact suspended';
  if (a.metToday) return a.reportDue ? 'Met today · report arrives tomorrow' : 'Met today · statement arrives tomorrow';
  if (view.desk.interview) return 'Today’s interview is spent';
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
      <small class="person-access">${escape(a.access)} · ${escape(getSector(a.sectorId).name)}</small>
      <table class="subject-grades"><caption>Subject grades<span class="sr-only"> for ${escape(a.codename)}</span></caption>
        <thead class="sr-only"><tr><th>Subject</th><th>Grade</th><th>Record</th></tr></thead>
        <tbody>${assessments.join('')}</tbody></table>
      <small class="contact-status ${a.canQuestion ? 'contact-open' : ''}">${escape(availability(a))}</small>
      ${[...new Set(recent)].map(line => '<small>' + escape(line) + '</small>').join('')}</div></article>`;
  }).join('')}</div>`;
}

// The station network is a Rolodex: one card stands at the front and every agent's tab shows above it.
function rolodex(selected) {
  const a = view.agents.find(agent => agent.id === selected) ?? view.agents[0];
  rolodexAgent = a.id;
  // Each card behind the front one stands one layer further back, counting round the drum from the front card.
  const front = view.agents.indexOf(a);
  const tabs = view.agents.map((agent, slot) => `<button type="button" class="rolodex-tab" style="--slot:${slot % 6};--depth:${Math.min(5, (slot - front + view.agents.length) % view.agents.length)}" data-action="rolodex" data-value="${escape(agent.id)}" aria-pressed="${agent.id === a.id}" aria-controls="rolodex-card">${escape(agent.codename)}</button>`).join('');
  return `<section class="rolodex" aria-label="Station network · ${countLabel(view.agents.length, 'agent')}">
    <div class="rolodex-tabs" role="group" aria-label="Agent cards">${tabs}</div>
    ${personnelCard(a, 'rolodex-card')}</section>`;
}

// The review stamp is struck across the card wherever the hand came down: its own angle and place for each agent,
// over whatever is typed beneath. It takes no room on the card.
function reviewStamp(id) {
  let h = 2166136261;
  for (const ch of id) h = Math.imul(h ^ ch.charCodeAt(0), 16777619) >>> 0;
  const pick = (lo, hi, shift) => lo + ((h >>> shift) % 1000) / 1000 * (hi - lo);
  return `<span class="paper-stamp adverse rolodex-review" style="--x:${pick(4, 46, 0).toFixed(1)}%;--y:${pick(22, 62, 10).toFixed(1)}%;--turn:${pick(-14, 9, 20).toFixed(1)}deg">Under review</span>`;
}

// One agent's personnel card, as it stands in the Rolodex.
function personnelCard(a, id = '') {
  // Printed like the registry's record card: a typed cryptonym on the printed head, typed entries against printed captions.
  const assessments = Object.entries(a.grades).map(([subject, letter]) => {
    const total = Object.values(a.record.subjects[subject] || {}).reduce((sum,k) => sum + k.total, 0);
    return `<dd class="card-grade"><span class="card-box" aria-label="Grade ${letter}">${typed(letter)}</span><span>${typed(subject)}<small class="card-note">${typed(grades[letter] + (letter === 'F' && total >= 3 ? ' · ready to grade' : ''))}</small></span></dd>`;
  });
  const recent = [...new Set(view.reports.filter(r => r.agentId === a.id && !r.outcome).flatMap(signs))];
  return `<article class="rolodex-card" style="--slot:${view.agents.indexOf(a) % 6}" ${id ? 'id="'+id+'"' : ''} aria-label="${escape(a.codename)}">
      <h2 class="sr-only">${escape(a.codename)}</h2>
      <div class="card-head"><div class="card-print"><small>Station network</small><b>Personnel card</b></div></div>
      <div class="card-subject"><i>Access</i><span>${typed(a.access)}</span></div>
      <div class="card-subject"><i>Sector</i><span>${typed(getSector(a.sectorId).name)}</span></div>
      <div class="card-id">${photographicPrint(a.id, '', true)}
        <dl class="card-fields">
          <div><dt>Standing grades</dt>${assessments.join('')}</div>
          <div class="card-handler"><dt>Handler</dt><dd>${typed(a.handler)}</dd></div>
          ${recent.length ? `<div><dt>Remarks</dt>${recent.map(line => '<dd>'+typed(line)+'</dd>').join('')}</div>` : ''}
        </dl></div>
      ${a.suspicion ? reviewStamp(a.id) : ''}
      <div class="card-foot"><small>Card ${typed(String(view.agents.indexOf(a) + 1))} of ${typed(String(view.agents.length))}</small>
        ${link('agent', a.id, 'Open personnel file ' + icon('arrow-right'), 'rolodex-open')}</div>
    </article>`;
}

// A card drawn from the Rolodex on its own: its tab at its station, nothing behind it.
const loneCard = a => `<section class="rolodex rolodex-lone" aria-label="${escape(a.codename)} · personnel card">
  <div class="rolodex-tabs"><span class="rolodex-tab" aria-hidden="true" style="--slot:${view.agents.indexOf(a) % 6}">${escape(a.codename)}</span></div>
  ${personnelCard(a)}</section>`;

function agentsPage() {
  const underReview = view.agents.find(a => a.id === view.suspect);
  return `${pageHeading('Agent files')}
    ${fixture ? `<section class="panel personnel-index">${panelTitle('Station network', 'users-round', `<span class="section-meta">${countLabel(view.agents.length, 'agent')}</span>`)}${agentList(view.agents)}</section>` : rolodex(rolodexAgent)}
    ${fixture ? `<aside class="panel notebook-slip" aria-label="Private notebook"><h2>Private notebook</h2>
      ${underReview ? link('agent',underReview.id,escape(underReview.codename)+' · Under review '+icon('arrow-right'),'text-link') : '<p class="typescript">No agent under review</p>'}</aside>`
    : privateNotebook(view)}`;
}

// Parked (see docs/design/parked.md): the agent's access line, set beneath the header plaque as
// <p class="plaque-caption">${escape(a.access)}</p>, is held back until we decide where it belongs.
function agentPage(id) {
  const a = view.agents.find(a => a.id === id);
  const reports = view.reports.filter(r => r.agentId === a.id || r.peer?.agentId === a.id);
  const settledReports = reports.filter(r => r.outcome);
  const booked = view.bookings.interview;
  const interview = !fixture && booked?.agentId === a.id ? booked : null;
  // A booked question is no longer askable, but its key must stay in place until tomorrow.
  const openQuestions = reports.filter(r => r.agentId === a.id && (r.askInTime || r.id === interview?.reportId));
  const meetingDetail = escape(availability(a));
  const breakdown = Object.entries(a.record.subjects).flatMap(([subject, kinds]) =>
    Object.entries(kinds).map(([kind, count]) => [subject + ' · ' + kind, count.correct + ' of ' + count.total + ' borne out']));
  const profile = `<section class="panel file-sheet handler-profile">${panelTitle('Handler’s file', 'users-round')}
    <div class="panel-body"><div class="identity-record">${fixture ? '' : photographicPrint(a.id, 'ID photograph · '+escape(a.codename), true)}
      ${fields([['Sector', getSector(a.sectorId).name], ['Handler', a.handler], ['Motive on file', a.motive], ['Closest access', a.primarySubject]])}</div>
    <p>${escape(a.bio)}</p></div></section>`;
  // The personnel papers are the Bureau's own printed forms, in the field forms' house style:
  // one green print ink on cream bond, boxed cells, typed entries and a printer's imprint at the foot.
  const fileCode = 'P-' + String(view.agents.indexOf(a) + 1).padStart(2, '0');
  const cell = bfCell;
  const verdict = r => {
    if (r.investigation) return '';
    const held = (r.agentId === a.id ? r.supports : r.peer.supports) === r.outcome.truth; return `<span class="record-verdict ${held ? 'borne-out' : 'contradicted'}">Account ${held ? 'borne out' : 'contradicted'}</span>`; };
  const record = fixture ? `<section class="panel file-sheet">${panelTitle('Reporting record', 'archive')}<div class="panel-body">
    ${fields([['Settled reports', a.record.total], ['Accounts borne out', a.record.correct], ['Accounts contradicted', a.record.total - a.record.correct]])}
    ${breakdown.length ? fields(breakdown) : ''}
    </div>
    ${settledReports.length ? `<div class="record-list">${settledReports.map(r => link('report', r.id,
      `<div><small>Day ${r.opened} · ${escape(r.topic)}</small><strong>${escape(r.title)}</strong><small>${reportTiming(r, view.day)}</small></div>${verdict(r)}`, 'record-row')).join('')}</div>` : ''}
    </section>`
    // The record form carries the totals; the settled reports' tractor-feed leaves lie on it below them.
    : `<div class="record-stack">${bureauForm('record-form', 'record-title', `${station.name} Station · Personnel Registry`, 'Record of Reporting', 'Form P 6',
      `${['Settled reports', 'Borne out', 'Contradicted'].map((label, i) => `<div class="bf-cell bf-tally"><span class="bf-label">${label}</span><span class="bf-typed">${typed(String([a.record.total, a.record.correct, a.record.total - a.record.correct][i]))}</span></div>`).join('')}`,
      settledReports.length ? `<div class="record-leaves">${tornLeaves(settledReports, {statusFor: verdict})}</div>` : '')}</div>`;
  const unsettled = reports.filter(r => !r.outcome);
  // A Bureau form with the separated tractor-feed leaves lying on it, each led by its claim as on the desk.
  const reportsPanel = fixture ? `<section class="panel file-sheet">${panelTitle('Unsettled reports', 'file-text')}
    ${unsettled.length ? reportRows(unsettled) : empty('No open reports')}</section>`
    : bureauForm('unsettled-form', 'unsettled-title', `${station.name} Station · Personnel Registry`, 'Unsettled Reports', 'Form P 7',
      bfCell('Reports awaiting a finding', String(unsettled.length), 'bf-tally bf-span3') + sampleReport(a), unsettled.length ? tornLeaves(unsettled, {leadWithDeadline:true}) : '');
  const dossier = bureauForm('particulars-form', 'handler-file-title', `${station.name} Station · Personnel Registry`, 'Personal Particulars', 'Form P 1',
    `${cell('Cryptonym', a.codename)}${cell('File no.', fileCode)}${cell('Sector', getSector(a.sectorId).name)}
    <div class="bf-cell bf-photo"><span class="bf-label">Photograph</span>${photographicPrint(a.id, '', true)}</div>
    <div class="bf-stack">${cell('Handler', a.handler)}${cell('Motive on file', a.motive)}${cell('Closest access', a.primarySubject)}</div>
    <div class="bf-cell bf-span3"><span class="bf-label">Background</span><p class="bf-typed bf-statement">${typed(a.bio)}</p></div>`);
  const worksheet = bureauForm('grading-form', 'assessment-title', `${station.name} Station · Assessment Section`, 'Source Grading', 'Form P 3',
    `${cell('Source', a.codename, 'bf-span2')}${cell('File no.', fileCode)}
    ${Object.keys(a.grades).map(subject => gradeSelect(a, subject)).join('')}
    <div class="bf-cell bf-span3 bf-key"><span class="bf-label">Reliability of source</span><span class="bf-keys">${Object.entries(grades).map(([g,label]) => `<span><b>${g}</b> ${escape(label)}</span>`).join('')}</span></div>`);
  const appointment = fixture ? `<section class="panel side-sheet appointment">${panelTitle('Agent meeting', 'clock-3', help('questioning'), tradePrint(a.id))}<div class="panel-body"><p class="contact-status ${a.canQuestion ? 'contact-open' : ''}">${meetingDetail}</p>
      ${fixture ? btn('meet', a.id, `Meet ${escape(a.codename)} ${icon('arrow-right')}`, 'button primary', !a.canMeet)
        : btn('meet', a.id, '<span>Meet ' + escape(a.codename) + '</span>' + icon('arrow-right'), 'question-key', !a.canMeet)}
      ${openQuestions.map(r => fixture ? btn('question', r.id, 'Ask about ' + escape(r.id) + ' · ' + escape(r.title), 'button secondary', !a.canQuestion)
        : btn('question', r.id, '<span>Ask about ' + escape(r.id) + ' · ' + escape(r.title) + '</span>' + icon('arrow-right'), 'question-key', !a.canQuestion)).join('')}</div></section>`
    : `<div class="meeting-signs" role="group" aria-label="Agent meeting · ${meetingDetail}">
      ${dispatchKey('meet', a.id, 'Meet with ' + a.codename, a.canMeet, interview?.reportId === null)}
      ${openQuestions.map(r => dispatchKey('question', r.id, 'Ask about ' + r.id, a.canQuestion, r.id === interview?.reportId)).join('')}</div>`;
  const assessment = `<section class="panel side-sheet">${panelTitle('Your source assessment', 'clipboard-list', help('grades'))}<div class="panel-body"><p>Grade this agent separately on each subject. Revise the letter when the settled accounts change your opinion. HQ weighs sent cables by the grade and judges it against the eventual finding.</p>
      ${Object.keys(a.grades).map(subject => gradeSelect(a, subject)).join('')}
      </div></section>`;
  const watchful = a.suspicion && !a.loss;
  const notebook = fixture ? `<section class="panel side-sheet notebook-slip">${panelTitle('Private notebook', 'file-search', help('exposure'))}<div class="panel-body">
      <p>${a.suspicion ? 'Under review' : 'No entry for this agent'}</p>
      ${btn('suspect', a.id, a.suspicion ? 'Clear suspicion' : 'Mark for review', 'button secondary', Boolean(a.loss && !a.suspicion))}
      ${watchful ? btn(a.suspended ? 'resume' : 'suspend', a.id, a.suspended ? 'Resume contact' : 'Suspend contact', 'button secondary') +
        `<div class="agent-referral"><p>Referral permanently ends contact with ${escape(a.codename)}.</p>
          ${btn('refer', a.id, 'Refer to headquarters and withdraw agent', 'button referral-button')}</div>` : ''}</div></section>`
    : privateNotebook(view, a);
  if (fixture) return `${pageHeading(a.codename,a.access)}
    <div class="detail-grid"><div class="detail-column">${profile}${record}${reportsPanel}</div>
    <aside class="detail-aside">${appointment}${assessment}${notebook}</aside></div>`;
  return `<div class="dossier-page"><header class="framed-banner">${bannerHanger}<div class="sr-only"><span class="plaque-eyebrow"><span>Agent file ·</span> <span>${escape(getSector(a.sectorId).name)}</span></span>
    <h1 class="sr-only" tabindex="-1">${escape(a.codename.charAt(0) + a.codename.slice(1).toLowerCase())}</h1></div>${plaqueArt('agent-'+a.id, '', escape(a.codename))}</header>
    <div class="personnel-work">${appointment}${dossier}</div><div class="personnel-work">${worksheet}${record}</div>
    <div class="personnel-work">${notebook}${reportsPanel}</div></div>`;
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
  const request = view.reports.find(r => r.id === hq.requirement?.id);
  const cableTitle = request ? request.title : 'No active request';
  const cableState = !request ? 'Line clear' : !request.decision ? 'Assessment requested' :
    request.decision.disposition === 'send' ? 'Cable filed' : 'Held at station';
  const requestStamp = !request ? '' : `<span class="paper-stamp ${request.decision ? '' : 'adverse'}">${escape(cableState)}</span>`;
  const cable = fixture ? `<section class="hq-cable"><header class="wire-heading"><div><span class="eyebrow">Correspondence</span>
    <h2>Headquarters wire</h2><span class="wire-address">Carrow Street → ${station.name} station</span></div>
    </header>${view.reports.some(r => r.outcome) ? '' : `<div class="wire-message"><div class="registry-line"><span>${dateOf(1)}</span><strong class="wire-state">Opening wire</strong></div>
    <p>${openingWire}</p></div>`}<div class="wire-message"><div class="registry-line">
    <span>${dateOf(request?.opened ?? view.day)}</span><strong class="wire-state${request && !request.decision ? ' cable-request' : ''}">${cableState}</strong></div>
    <h3>${escape(cableTitle)}</h3>${request ? '<p>'+escape(request.claim)+'</p>'+link('report',request.id,'Open '+escape(request.id)+' '+icon('arrow-right'),'text-link') : ''}</div></section>`
    : `<section class="hq-wire" aria-label="Headquarters wire">
      ${view.investigation ? '' : view.reports.some(r => r.outcome) ? '' : telegram('wire-opening', 1, 1, openingWire, 'ROUTINE', '')}
      ${view.investigation ? '' : request ? telegram('wire-request', request.opened, 1 + request.opened, `Carrow Street for ${station.name}. Assess `+ref(request.id)+', '+request.title+'. '+request.claim+' Coram.', 'IMMEDIATE', requestStamp,
          link('report', request.id, 'Open '+escape(ref(request.id))+' '+icon('arrow-right'), 'tg-link'))
        : telegram('wire-clear', view.day, 1 + view.day, `Carrow Street for ${station.name}. Nothing further. Coram.`, 'ROUTINE', '<span class="paper-stamp">Line clear</span>')}</section>`;
  if (!fixture) {
    // The two HQ ledgers come in over the wire and show on a 1951 phosphor display.
    const trust = Math.max(-10, Math.min(10, hq.trust));
    const lastChange = hq.lastTrustEntry ? 'Last change '+(hq.lastTrustEntry.delta>0?'+':'−')+Math.abs(hq.lastTrustEntry.delta)+' after '+escape(hq.lastTrustEntry.cause) : view.day===1?'Opening balance':'Previous change unrecorded';
    const readout = rows => `<dl class="crt-readout">${rows.map(([label, value]) => `<div><dt>${escape(label)}</dt><dd>${escape(String(value))}</dd></div>`).join('')}</dl>`;
    const assessment = `<p class="crt-label" id="crt-trust-label">Station trust</p>
      <div class="crt-scale" role="meter" aria-labelledby="crt-trust-label" aria-valuemin="-10" aria-valuemax="10" aria-valuenow="${trust}" aria-valuetext="${trustOnScale(hq.trust)}" style="--at:${(trust + 10) / 20}">
        <span class="crt-trace"></span><span class="crt-blip"></span></div>
      <div class="crt-scale-marks" aria-hidden="true"><span>−10</span><span>0</span><span>+10</span></div>
      <p class="crt-value">${trustOnScale(hq.trust)}</p>
      ${readout([['Last entry', lastChange.replace(/^Last change /, '')], ...counts])}`;
    const calibration = graded.length ? Object.entries(hq.grades).filter(([g]) => graded.some(r => r.sourceGrade === g)).map(([g,n]) => {
      const forecast = graded.find(r => r.sourceGrade === g && r.decision.forecast != null)?.decision.forecast;
      return `<p class="crt-label">Filed grade ${g}</p>${readout([['Source forecast', grades[g] + (forecast == null ? '' : ' · ' + Math.round(100 * forecast) + '%')],
        ...(n.total ? [['Accounts borne out', n.correct + ' of ' + n.total], ['Cables upheld', n.cablesCorrect + ' of ' + n.total]] : [['Scored findings', 'None yet']])])}`;
    }).join('') : '<p class="crt-line">No graded cables on record.</p>';
    const monitor = (id, title, unit, body) => `<section class="crt-monitor" aria-labelledby="${id}"><div class="crt-glass">
        <header class="crt-head"><h2 id="${id}">${escape(title)}</h2>${help(unit)}</header>${body}</div>
      </section>`;
    return `${pageHeading('Headquarters')}${cable}<div class="hq-ledgers">
      ${monitor('crt-assessment', 'Reporting assessment', 'headquarters', assessment)}
      ${monitor('crt-calibration', 'Grade calibration', 'grades', calibration + (ungraded ? `<p class="crt-line">Ungraded (F) · ${countLabel(ungraded, 'cable')}</p>` : ''))}
    </div><div class="hq-dispatch">
      ${bureauForm('dispatch-form', 'outgoing-title', `${station.name} Station · Cipher Office`, 'Register of Outgoing Cables', 'Form C 9',
        bfCell('Cables sent', String(hq.sent), 'bf-tally') + bfCell('Awaiting findings', String(hq.pending), 'bf-tally') + bfCell('Findings received', String(hq.correct+hq.incorrect), 'bf-tally'),
        (pending.length ? '<p class="bf-section">Awaiting findings</p>' + tornLeaves(pending) : '')
        + (settled.length ? '<p class="bf-section">Latest findings</p>' + tornLeaves(settled.slice(0, 10)) : '')
        + (settled.length > 10 ? link('reports', 'outgoing', 'All outgoing cables in the Report <span class="nowrap">register'+icon('arrow-right')+'</span>', 'folder-link') : ''))}
      ${bureauForm('dispatch-form', 'copies-title', `${station.name} Station · Registry`, 'Station Copies Held', 'Form R 3',
        bfCell('Reports held at station', String(hq.held), 'bf-tally bf-span3'), held.length ? tornLeaves(held) : '')}</div>`;
  }
  return `${pageHeading('Headquarters')}<div class="hq-ledgers">
    <section class="panel">${panelTitle('Reporting assessment', 'radio', help('headquarters'))}<div class="panel-body">
      ${fields([['Station trust',trustOnScale(hq.trust)]])}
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
    </div>${fixture ? `<div class="hq-dispatch"><section class="panel queue-panel">${panelTitle('Outgoing cables', 'radio', `<span class="section-meta">${sent.length}</span>`)}
      ${pending.length ? '<h3 class="panel-body">Awaiting findings</h3>' + reportRows(pending) : ''}
      ${settled.length ? '<h3 class="panel-body">Latest findings</h3>' + reportRows(settled.slice(0, 10)) : ''}
      ${settled.length > 10 ? '<div class="panel-body">' + link('reports', 'outgoing', 'All outgoing cables in the Report register', 'text-link') + '</div>' : ''}
      ${sent.length ? '' : empty('No outgoing cables')}</section>
    <section class="panel queue-panel">${panelTitle('Station copies', 'archive', `<span class="section-meta">${held.length}</span>`)}
      ${held.length ? reportRows(held) : empty('No reports held')}</section></div>` : `<div class="hq-dispatch">
      ${dispatchFolder('Outgoing cables', sent.length, 'cable', `
        ${pending.length ? '<h3 class="folder-subhead">Awaiting findings</h3>' + printout(pending) : ''}
        ${settled.length ? '<h3 class="folder-subhead">Latest findings</h3>' + printout(settled.slice(0, 10)) : ''}
        ${settled.length > 10 ? link('reports', 'outgoing', 'All outgoing cables in the Report <span class="nowrap">register'+icon('arrow-right')+'</span>', 'folder-link') : ''}
        ${sent.length ? '' : printout([], 'No outgoing cables')}`)}
      ${dispatchFolder('Station copies', held.length, 'copy', printout(held, 'No reports held'))}</div>`}`;
}

// Headquarters dispatch: each queue is a manila folder holding tractor-fed entries.
// The Bureau's own printed forms: one green print ink on cream bond, boxed cells, typed entries, a printer's imprint.
const bfCell = (label, value, cls = '') => `<div class="bf-cell ${cls}"><span class="bf-label">${label}</span><span class="bf-typed">${typed(value)}</span></div>`;
// Only empty preview packs get layout copy. It never enters the station ledger.
function sampleReport(agent) {
  if (view.investigation) {
    const report = view.reports.find(r=>r.investigation?.subjectId===agent?.id);
    return report ? link('report',report.id,'Personnel allegation · '+escape(report.title),'bf-link') : '';
  }
  if (!agent || pack.DOSSIERS.length || cityById(pack.id).open) return '';
  return `<div class="bf-cell bf-span3"><span class="bf-label">Sample report · ${escape(agent.codename)} · ${escape(agent.primarySubject)}</span>
    <p class="bf-typed bf-statement" lang="zxx">${typed('Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.')}</p></div>`;
}

const bureauForm = (cls, id, org, name, no, body, after = '', imprint = 'Carrow Street Press · 5m · 3/50') => `<section class="bureau-form ${cls}" aria-labelledby="${id}">
  <header class="bf-head"><div><small>${org}</small><h2 id="${id}">${name}</h2></div><span class="bf-no">${no}</span></header>
  <div class="bf-grid">${body}</div>${after}<div class="bf-imprint">${imprint}</div></section>`;
// Headquarters' finding comes back on Carrow Street's own stationery, printed in its navy ink.
function findingNotice(r, id) {
  const confirmed = r.outcome.truth;
  return bureauForm('finding-notice', id, 'Overseas Research Bureau · Carrow Street', 'Notice of Finding', 'Form F 2',
    bfCell('Report no.', ref(r.id)) + bfCell('Sector', getSector(r.sectorId).name) + bfCell('Date of finding', dateOf(r.outcome.day))
    + `<div class="bf-cell bf-span3"><span class="bf-label">Finding</span><p class="bf-typed bf-statement">${typed(r.outcome.detail)}</p></div>`
    + `<div class="bf-cell bf-span3 bf-stampbox"><span class="bf-label">Claim</span><span class="paper-stamp ${confirmed ? '' : 'adverse'}">${confirmed ? 'Claim confirmed' : 'Claim contradicted'}</span></div>`,
    link('report', r.id, 'Open '+escape(ref(r.id))+' · '+escape(r.title)+' '+icon('arrow-right'), 'bf-link'), 'Carrow Street Press · 2m · 6/50');
}

// Headquarters' telegrams come off the cipher room's teleprinter: capitals on gummed tape, cut into strips of about
// one line and pasted onto Carrow Street's navy-printed telegram blank, as the Liaison Mission's cables are on theirs.
function telegram(id, day, serial, text, precedence, stamp, extra = '') {
  const words = text.toUpperCase().replace(/[’‘]/g, "'").replace(/\.(\s+|$)/g, (m, gap) => gap ? ' STOP ' : '').trim() + ' ENDS';
  const lines = [];
  for (const word of words.split(' ')) {
    const last = lines.at(-1);
    if (last && (last + ' ' + word).length <= 26) lines[lines.length - 1] = last + ' ' + word; else lines.push(word);
  }
  const dtg = String(18 + day).padStart(2, '0') + String(8 + serial % 9).padStart(2, '0') + String(serial * 7 % 6 * 10).padStart(2, '0') + 'Z NOV 51';
  return `<section class="hq-telegram" aria-labelledby="${id}">
    <div class="tg-class">Secret</div>
    <header class="tg-head"><div><small>Overseas Research Bureau</small><h2 id="${id}">Cypher Telegram</h2></div><span>Form T 1</span></header>
    <div class="tg-strip"><span><i>Precedence</i>${precedence}</span><span><i>Date–time group</i>${dtg}</span><span><i>No.</i>CS/${String(400 + serial * 13)}</span></div>
    <div class="tg-strip tg-route"><span><i>From</i>CARROW STREET</span><span><i>To</i>${station.name.toUpperCase()}</span><span><i>Groups</i>GR ${words.split(' ').length}</span></div>
    <div class="tg-text"><i>Text</i><p>${lines.map((line, i) => `<span class="tg-tape" style="--tilt:${[-.4,.3,-.2,.5,-.5,.2][i % 6]}deg;--shift:${[0,2,-1,1,3,-1][i % 6]}px">${escape(line)}</span>`).join('')}</p></div>
    ${stamp ? `<div class="tg-foot">${stamp}</div>` : ''}
    <div class="tg-class">Secret</div>
  </section>${extra}`;
}

const tornLeaves = (reports, options = {}) => '<div class="torn-leaves">' + reports.map(r => '<div class="tractor-feed torn-leaf">' + reportRows([r], {printed:true, ...options}) + '</div>').join('') + '</div>';
const printout = (reports, none = '') => `<div class="tractor-feed">${reports.length ? reportRows(reports, { printed:true }) : empty(none)}</div>`;
const dispatchFolder = (title, count, unit, body) => `<section class="manila-folder dispatch-folder" aria-label="${escape(title)}">
  <header class="folder-head"><h2>${escape(title)}</h2><span class="folder-count" aria-label="${countLabel(count, unit)}">${count}</span></header>${body}</section>`;

function stationSettings() {
  return `<details class="station-settings"><summary>Station file settings</summary>${fixture ? '' : soundControl()}<p>A new station replaces every report, agent grade and notebook entry on this device. The new network has its own source records.</p>
    ${btn('reset', '', 'Replace file and start a new station')}</details>`;
}

const postingReasons = { mole: `${station.service} source caught`, deadline: 'End of tour', recall: 'Recalled to Carrow Street' };

// Headquarters' posting order comes by cable like any other: it stands on the desk until the station is handed over,
// and then carries the way to the closing report.
function postingCable() {
  const order = campaign.posting;
  if (!order) return '';
  const caught = view.agents.find(a => a.referral === 'confirmed');
  const by = dateOf(order.leaveDay);
  const transfer = nextCity(order.cityId) ? ' You are posted to a new station.' : '';
  const text = {
    mole: `Carrow Street for ${station.name}. Your referral of ${caught?.codename ?? `the ${station.service} source`} is confirmed.${transfer} Hand over ${station.name} by ${by} and send your closing report. Coram.`,
    deadline: `Carrow Street for ${station.name}. Your tour at ${station.name} ends.${transfer} Hand over by ${by} and send your closing report. Coram.`,
    recall: `Carrow Street for ${station.name}. You are recalled to Carrow Street pending review. Hand the station to ${station.handover} by ${by} and send your closing report. Coram.`,
  }[order.reason];
  const done = handedOver(campaign, view.day);
  const left = order.leaveDay - view.day;
  return telegram('wire-posting', order.ordered, 40 + order.ordered, text, order.reason === 'recall' ? 'IMMEDIATE' : 'PRIORITY',
    `<span class="paper-stamp${order.reason === 'recall' ? ' adverse' : ''}">${done ? 'Station handed over' : 'Posting order'}</span>`,
    `<p class="posting-due">${done ? link('posting', undefined, 'Read the closing report '+icon('arrow-right'), 'posting-link')
      : 'Handover ' + escape(by) + ' · ' + countLabel(left, 'day') + ' to finish filings in progress'}</p>`);
}

// Handed over at last, the station sees the whole picture: who the Directorate ran, the cable record, how each agent
// ended. The city is never reopened, so what was missed stays missed.
function postingPage(value) {
  const report = closingReport(state, view, campaign);
  const city = cityById(report.cityId);
  const next = nextCity(report.cityId);
  const item = text => `<li>${typed(text)}</li>`;
  const sources = report.moles.map(m => `${m.codename} · ${m.caught ? 'referred and confirmed' : 'never caught'}${m.successor ? ' · turned during your tour' : ''}`);
  const agents = report.agents.map(a => `${a.codename}${a.directorate ? ` (${station.service})` : ''} · ${a.standing} · ${a.correct} of ${countLabel(a.total, 'account')} borne out`);
  const form = bureauForm('closing-report', 'closing-title', 'Overseas Research Bureau · Carrow Street', 'Closing Report', 'Form S 9',
    bfCell('Station', city.name) + bfCell('Tenure', `Day 1 to day ${report.lastDay}`) + bfCell('Posting', postingReasons[report.reason] ?? 'Not yet ordered')
    + `<div class="bf-cell bf-span3"><span class="bf-label">${station.service} source</span><ul class="bf-list">${sources.length ? sources.map(item).join('') : item("None")}</ul></div>`
    + bfCell('Cables sent', String(report.cables.sent), 'bf-tally') + bfCell('Borne out', String(report.cables.correct), 'bf-tally') + bfCell('Contradicted', String(report.cables.incorrect), 'bf-tally')
    + `<div class="bf-cell bf-span3"><span class="bf-label">The network at handover</span><ul class="bf-list">${agents.map(item).join('')}</ul></div>`
    + bfCell('Standing with headquarters', trustOnScale(report.trust)) + (next ? bfCell('Carried to the next station', trustOnScale(report.carried)) : '') + bfCell('Held at station', String(report.cables.held)),
    `<div class="posting-take">${canTakePosting(campaign) ? btn('take-posting', '', 'Take up the posting to ' + escape(next.name), 'button')
      : `<p>${next ? escape(next.name) + ' is not yet open. ' + escape(city.name) + ' stays in your hands until it is.' : 'This was the last station.'}</p>`}</div>`,
    'Carrow Street Press · 1m · 9/51');
  return `${pageHeading('Closing report')}${value === 'preview' && !handedOver(campaign, view.day) ? '<p class="storage-notice">Debug preview: the station has not been handed over.</p>' : ''}<div class="closing-page">${form}</div>`;
}

// Testing only: reached at #debug, or by tapping the wordmark five times in quick succession.
let debugReveal = false;
function debugPage() {
  const mole = view.agents.find(a => a.id === state.doubleAgent);
  const reason = postingReason(view);
  const row = (label, value) => `<div><dt>${escape(label)}</dt><dd>${value}</dd></div>`;
  const ops = list => `<div class="debug-ops">${list.map(([op, label]) => btn('debug', op, escape(label))).join('')}</div>`;
  const agents = view.agents.map(a => `<li>${escape(a.codename)} · ${a.record.total} settled · ${a.loss ? 'lost' : a.suspended ? 'suspended' : 'active'}${a.referral ? ' · referral ' + a.referral : ''}${a.record.total >= POSTING.readyFindings || a.loss ? ' ✓' : ''}</li>`).join('');
  return `${pageHeading('Debug')}<section class="panel debug-page" aria-label="Debug menu">
    <h2>Debug</h2>
    <h3>Station</h3>
    <dl class="debug-facts">
      ${row('City', escape(cityById(campaign.cityId).name) + ' · ' + escape(SAVE_KEY))}
      ${row('Day', String(view.day) + ' · ' + escape(dateOf(view.day)))}
      ${row('Trust', escape(trustOnScale(view.hq.trust)))}
      ${row(`${station.service} source`, debugReveal ? escape(mole?.codename ?? 'None') + (state.handler?.successor ? ' (successor)' : '') : '<i>hidden</i>')}
      ${row('Ready for posting', stationReady(view) ? 'Yes' : 'No')}
    </dl>
    <ul class="debug-list">${agents}</ul>
    ${ops([['reveal', debugReveal ? 'Hide source' : 'Reveal source'], ['advance-1', 'Advance 1 day'], ['advance-5', 'Advance 5 days'], ['advance-deadline', 'Advance to day ' + POSTING.deadlineDay], ['refer-mole', 'Refer the source now']])}
    <div class="debug-ops"><label>Trust <input id="debug-trust" type="number" min="-10" max="10" step="0.5" value="${view.hq.trust}"></label>${btn('debug', 'trust', 'Set trust')}</div>
    <h3>Posting</h3>
    <dl class="debug-facts">
      ${row('Order', campaign.posting ? escape(postingReasons[campaign.posting.reason]) + ' · ordered day ' + campaign.posting.ordered + ' · handover day ' + campaign.posting.leaveDay : 'None')}
      ${row('Due now', reason ? escape(postingReasons[reason]) : 'No')}
    </dl>
    ${ops([['post-mole', 'Order: source caught'], ['post-deadline', 'Order: end of tour'], ['post-recall', 'Order: recall'], ['handover', 'Hand over today'], ['clear-posting', 'Clear order'], ['report', 'Open closing report']])}
    <h3>Cities</h3>
    <ul class="debug-list">${CITIES.map(c => `<li>${escape(c.name)} · ${c.open ? 'open' : c.pack ? 'debug preview' : 'not built'}${c.id === campaign.cityId ? ' · current' : ''}${campaign.closed.some(r => r.cityId === c.id) ? ' · closed' : ''}</li>`).join('')}</ul>
    ${ops(CITIES.filter(c => c.pack && c.id !== campaign.cityId).map(c => ['city:' + c.id, 'Start in ' + c.name]))}
    <h3>Saves</h3>
    ${ops([['export', 'Export saves'], ['import', 'Import saves'], ['reset-city', 'New station in this city'], ['reset-campaign', 'Reset whole campaign']])}
    <textarea id="debug-save" class="debug-save" rows="5" spellcheck="false" aria-label="Save data"></textarea>
  </section>`;
}

async function debugAction(op) {
  const advance = n => { let next = state; for (let i = 0; i < n; i++) next = advanceDay(next); return next; };
  const setPosting = reason => {
    campaign = orderPosting({...campaign, posting: null}, view, reason);
    campaign.posting.debug = true;
    saveCampaign();
    render();
  };
  const box = app.querySelector('#debug-save');
  switch (op) {
    case 'reveal': debugReveal = !debugReveal; render(); break;
    case 'advance-1': update(advance(1), 'Advanced one day.'); break;
    case 'advance-5': update(advance(5), 'Advanced five days.'); break;
    case 'advance-deadline': update(advance(Math.max(0, POSTING.deadlineDay - state.day)), 'Advanced to the deadline.'); break;
    case 'refer-mole': {
      const id = state.doubleAgent;
      if (!id || state.network[id].loss) break;
      const suspected = state.suspect === id ? state : noteSuspect(state, id);
      update(handleSuspect(suspected, id, 'refer'), 'Source referred.');
      break;
    }
    case 'trust': {
      const value = Number(app.querySelector('#debug-trust')?.value);
      if (!Number.isFinite(value)) break;
      const next = structuredClone(state);
      next.trust = Math.max(-10, Math.min(10, value));
      update(next, 'Trust set.');
      break;
    }
    case 'post-mole': setPosting('mole'); break;
    case 'post-deadline': setPosting('deadline'); break;
    case 'post-recall': setPosting('recall'); break;
    case 'handover':
      if (campaign.posting) { campaign = {...campaign, posting: {...campaign.posting, leaveDay: view.day}}; saveCampaign(); render(); }
      break;
    case 'clear-posting': campaign = {...campaign, posting: null}; saveCampaign(); render(); break;
    case 'report':
      if (!campaign.posting) setPosting('deadline');
      location.hash = '#posting/preview';
      break;
    // Jump straight to another city, skipping the posting. An existing save there is kept; otherwise a fresh station opens.
    case op.startsWith('city:') && op: {
      const target = cityById(op.slice(5));
      if (!target?.pack || target.id === campaign.cityId) break;
      const next = {...campaign, cityId: target.id, preview: !target.open, posting: null};
      try {
        const saved = localStorage.getItem(target.saveKey);
        storePosting(next, saved ? JSON.parse(saved) : simulationFor(target.pack).newGame());
      } catch { announcement.textContent = 'Could not open ' + target.name + '.'; break; }
      location.hash = '#station';
      location.reload();
      break;
    }
    case 'export': box.value = JSON.stringify({campaign, station: state}); box.select(); announcement.textContent = 'Saves exported.'; break;
    case 'import':
      try {
        const data = JSON.parse(box.value);
        const imported = restoreCampaign(JSON.stringify(data.campaign));
        const target = cityById(imported.cityId);
        if (!data.station || imported.cityId !== data.campaign?.cityId) throw new Error('Invalid campaign');
        const restored = simulationFor(target.pack).restoreGame(JSON.stringify(data.station));
        storePosting(imported, restored);
        if (target.saveKey !== SAVE_KEY) {
          location.reload();
          break;
        }
        campaign = imported;
        protectedSave = false;
        update(restored, 'Saves imported.');
      } catch { announcement.textContent = 'Those saves could not be read.'; }
      break;
    case 'reset-city':
      clearMarks();
      protectedSave = false;
      campaign = {...campaign, posting: null};
      saveCampaign();
      update(newGame(), 'New station file opened.');
      break;
    case 'reset-campaign':
      if (!await confirmAction('This deletes every city save and the campaign file on this device.', {title: 'Reset the campaign?', accept: 'Reset campaign'})) break;
      clearMarks();
      try { for (const city of CITIES) localStorage.removeItem(city.saveKey); localStorage.removeItem(CAMPAIGN_KEY); } catch {}
      location.hash = '#station';
      location.reload();
      break;
  }
}

// Fetch each filed surveillance print once, so the installed game has it offline before the paper is opened.
const fetchedPrints = new Set();
function fetchSurveillancePrints() {
  for (const r of view.reports) for (const e of [...r.evidence, ...(r.laterEvidence ?? [])]) {
    if (e.instrument !== 'watch' || e.medium === 'intercept') continue;
    const url = surveillancePrint(r.print, e.medium === 'aerial' ? 'aerial' : 'street', e.supports, e.plate);
    if (!url || fetchedPrints.has(url)) continue;
    fetchedPrints.add(url);
    fetch(url).catch(() => fetchedPrints.delete(url));
  }
}

function render(initial = false) {
  const route = readRoute();
  const detail = ['press', 'report', 'sector', 'agent', 'reference', 'posting', 'debug'].includes(route.page) ||
    (route.page === 'hq' && route.value === 'return') ||
    (fixture && route.page === 'agents' && route.value);
  if (initial && detail && performance.getEntriesByType('navigation')[0]?.type === 'navigate') {
    // Give a fresh deep link a desk entry. Reloads and history traversals
    // already have their own history, including the actual originating screen.
    const detailUrl = location.href;
    history.replaceState(null, '', href('station'));
    history.pushState(null, '', detailUrl);
  }
  const previousFocus = document.activeElement;
  const samePage = location.hash === lastRoute;
  const pages = {press:id=>readPress(view.investigation,pack.investigation.press,id), station: stationPage, reports: reportsPage, agents: agentsPage, hq: hqPage, reference: referencePage, sector: sectorPage, agent: agentPage, report: reportPage, posting: postingPage, debug: debugPage};
  const storageMessage = protectedSave ? '<p class="storage-notice" role="alert">The saved station could not be read. This session is temporary. To replace the saved file, open Station file settings under Headquarters.</p>'
    : storageAvailable ? '' : '<p class="storage-notice" role="alert">This browser cannot save the station. Keep this tab open to continue playing.</p>';
  const scrollTop = samePage ? window.scrollY : 0;
  app.innerHTML = `${header(route.page)}${fixture ? '' : '<div class="station-pages">'}<main class="shell" id="desk-content" tabindex="-1">${fixture ? '' : strip() + '<div class="planner-row">' + btn('back', '', '<span class="key-cap">'+icon('arrow-left')+'Back</span>', 'back-block mechanical-key', !detail) + bookingSlip() + '</div>'}${storageMessage}${detail && fixture ? btn('back', '', 'Back', 'back-link') : ''}${pages[route.page](route.value)}${route.page === 'hq' ? stationSettings() : ''}</main>${fixture ? '' : '</div>'}`;
  (fixture?.present ?? presentStation)({app, route, view, pages, appendProof:fixture?.appendProof});
  if (!fixture && route.page === 'report') comparePapers(app, route.value, !samePage && view.investigation ? location.hash.split('/')[2] : null);
  if (scrollTop) window.scrollTo(0, scrollTop);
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
    const identity = el => [el.tagName, el.id, el.getAttribute('href'), el.dataset.action, el.dataset.value, el.dataset.belief, el.dataset.gradeAgent, el.dataset.subject, el.name, el.tagName === 'SELECT' ? '' : el.value].join('|');
    const found = [...controls].find(el => identity(el) === identity(previousFocus));
    if (found && !found.disabled) found.focus({preventScroll: true});
  }
  lastRoute = location.hash;
  if (!fixture) fetchSurveillancePrints();
}

// Lift an article off the open page and offer it to the reports still taking clippings.
function liftFromPage(article) {
  const w = view.investigation;
  const p = w?.papers.find(p => String(p.id) === article.closest('[data-paper]')?.dataset.paper);
  if (!p) return;
  const key = article.dataset.clip;
  const cut = clipping(w, p, pack.investigation.press[p.issue.index], key);
  if (!cut) return;
  const id = p.id + ':' + key;
  const reports = view.reports.filter(r => r.investigation).map(r => {
    const clips = w.clips?.[r.id] ?? [];
    const filed = r.decision || r.outcome;
    const state = filed ? 'locked' : clips.includes(id) ? 'clipped' : 'open';
    const note = filed ? 'Filed · closed to clippings' : state === 'clipped' ? 'Already clipped here'
      : clips.length ? clips.length + (clips.length === 1 ? ' clipping' : ' clippings') : 'No clippings yet';
    return {id: r.id, title: r.title, state, note};
  });
  liftArticle({source: article, html: cut.html, label: cut.label, reports, onClip: report => {
    const next = pack.investigation.order(state, 'clip', {report, clip: id});
    if (next !== state) update(next, 'Clipped to ' + report + '.');
  }});
}

app.addEventListener('keydown', event => {
  const article = event.target.closest?.('.liftable [data-clip][role="button"]');
  if (!article || !['Enter', ' '].includes(event.key)) return;
  event.preventDefault();
  liftFromPage(article);
});

function update(next, message) {
  state = next;
  view = stationView(state);
  save();
  reviewPosting();
  render();
  if (message) announcement.textContent = message;
}

app.addEventListener('click', async event => {
  if (event.target.closest('.trust-link') && location.hash==='#hq/return') {
    app.querySelector('#station-return')?.scrollIntoView();
    app.querySelector('#station-return h2')?.focus({preventScroll:true});
  }
  for (const open of app.querySelectorAll('.planner-entry[aria-expanded="true"]')) {
    if (open.parentElement.contains(event.target)) continue;
    open.setAttribute('aria-expanded', 'false');
    open.nextElementSibling.hidden = true;
  }
  if (!fixture && event.target.closest('.wordmark')) {
    const now = Date.now();
    wordmarkTaps = [...wordmarkTaps.filter(t => now - t < 2500), now];
    if (wordmarkTaps.length >= 5) {
      event.preventDefault();
      wordmarkTaps = [];
      location.hash = '#debug';
      return;
    }
  }
  const article = event.target.closest('.liftable [data-clip]');
  if (article && !event.target.closest('a')) { liftFromPage(article); return; }
  const control = event.target.closest('[data-action]');
  if (!control) return;
  const {action, value} = control.dataset;
  switch (action) {
    case 'manual':
    case 'back': {
      // Keep native link behaviour for new tabs and modified clicks.
      if (action === 'manual' && (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey)) return;
      // Changing the route replaces the button, so let the key spring up first.
      const key = control.querySelector('.key-cap');
      if (key && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
        event.preventDefault();
        if (key.getAnimations().length) return;
        const release = key.animate([
          {transform:'var(--key-down)', boxShadow:'var(--key-shadow)', offset:0},
        ], {duration: 115, easing: 'cubic-bezier(.2, .85, .35, 1.45)'});
        await release.finished;
        if (!control.isConnected) return;
        if (action === 'manual') location.hash = control.hash;
      }
      if (action === 'back') history.back();
      break;
    }
    case 'planner-note': {
      const shown = control.getAttribute('aria-expanded') === 'true';
      control.setAttribute('aria-expanded', String(!shown));
      control.nextElementSibling.hidden = shown;
      break;
    }
    case 'undo-filing': {
      const now = Date.now();
      const current = latestPosting(now);
      const next = undoFiling(current, value, Number(control.dataset.enteredAt), now);
      if (next !== current) {
        update(next, 'Filing withdrawn. The report is open for assessment.');
        app.querySelector('.filing-dock button')?.focus({preventScroll:true});
      } else {
        state = current;
        view = stationView(state);
        render();
      }
      break;
    }
    case 'contents': {
      const contents = app.querySelector('.manual-index');
      contents.querySelector('h2').focus({preventScroll:true});
      contents.scrollIntoView();
      history.replaceState(null,'',href('reference'));
      lastRoute = location.hash;
      break;
    }
    case 'sound':
      toggleSound(control);
      break;
    case 'skip':
      event.preventDefault();
      app.querySelector('main').focus();
      break;
    case 'rolodex':
      rolodexAgent = value;
      render();
      break;
    case 'filter':
      reportFilter = value;
      history.replaceState(null, '', href('reports', value));
      lastRoute = location.hash;
      render();
      break;
    case 'unclip': {
      const [report, clip] = value.split('|');
      if (view.investigation) update(pack.investigation.order(state,'unclip',{report,clip}), 'Clipping removed from '+report+'.');
      break;
    }
    case 'review-week':
      if (location.hash==='#station') app.querySelector('.winter-review')?.scrollIntoView({block:'center'});
      else location.hash = '#station';
      break;
    case 'officer':
      if (view.investigation) update(pack.investigation.order(state,'officer',value),'Private assessment updated across police reports.');
      break;
    case 'interview-crown': {
      if (view.investigation) update(pack.investigation.order(state,'interview'), 'Interview booked for tomorrow.');
      break;
    }
    case 'advance': {
      const due = dueToday();
      const day = state.day;
      if (due.length) control.classList.add('afterglow');
      if (due.length && !await confirmAction('Due today: '+due.map(r => r.id+' · '+r.title).join('; ')+'. Advance with these papers unfiled?', {title:'Advance the station day?',accept:'Advance day'})) break;
      if (state.day!==day) break;
      update(advanceDay(state));
      // The new day replaces the monitor. Finish a quick tap's glow on the new key.
      if (!due.length) app.querySelector('.crt-key')?.classList.add('afterglow');
      const notice = document.createElement('p');
      notice.className = 'return-notice';
      const received = view.reports.filter(r => r.opened === view.day).length;
      const findings = view.reports.filter(r => r.outcome?.day === view.day).length;
      notice.textContent = `Day ${view.day} begins · ${dateOf(view.day)} · ${countLabel(received, 'new report')} · ${countLabel(findings, 'finding')}`;
      (app.querySelector('.planner-row') ?? app.querySelector('.station-strip')).after(notice);
      announcement.textContent = notice.textContent;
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
      const confirmed = fixture?.confirmReferral ? await fixture.confirmReferral(question) : true;
      if (confirmed) {
        update(handleSuspect(state, value, action), 'Agent withdrawn.');
      }
      break;
    }
    case 'suspect': {
      const clear = view.suspect === value;
      update(noteSuspect(state, clear ? null : value), 'Private notebook updated.');
      app.querySelector('.review-mark')?.classList.add(clear ? 'erased' : 'just-marked');
      break;
    }
    case 'question': {
      const file = view.reports.find(r => r.id === value);
      if (!file) break;
      const next = meetAgent(state, file.agentId, value);
      if (next === state) break;
      update(next, 'Meeting recorded. ' + view.agents.find(a=>a.id===file.agentId).codename + '’s further statement arrives tomorrow.');
      break;
    }
    case 'team': {
      const next = moveTeam(state, value);
      if (next === state) break;
      update(next, 'Surveillance team ordered to ' + getSector(value).name + '. In place tomorrow.');
      break;
    }
    case 'check': {
      const next = commissionCheck(state, value);
      if (next === state) break;
      update(next, 'Registry check commissioned. The result arrives tomorrow.');
      break;
    }
    case 'meet': {
      const next = meetAgent(state, value);
      if (next === state) break;
      update(next, 'Meeting recorded. ' + value.toUpperCase() + '’s report arrives tomorrow.');
      break;
    }
    case 'debug':
      await debugAction(value);
      break;
    case 'take-posting': {
      const {campaign: next, moved, next: city} = takePosting(campaign, closingReport(state, view, campaign));
      if (!moved) { announcement.textContent = (city ? city.name + ' is not yet open.' : 'This was the last station.'); break; }
      const fresh = simulationFor(city.pack).newGame();
      fresh.trust = next.carried.trust;
      try {
        if (restoreCampaign(localStorage.getItem(CAMPAIGN_KEY)).cityId !== campaign.cityId) {
          location.reload();
          break;
        }
        storePosting(next, fresh);
        clearMarks(city.saveKey);
      } catch {
        announcement.textContent = 'Could not save the new posting.';
        break;
      }
      campaign = next;
      location.hash = '#station';
      location.reload();
      break;
    }
    case 'reset':
      if (!await confirmAction('This replaces the current station on this device, including every report, agent grade and notebook entry. This cannot be undone.',
        {title:'Start a new station?',accept:'Replace station file'})) break;
      clearMarks();
      protectedSave = false;
      reportFilter = 'open';
      if (campaign.posting) { campaign = {...campaign, posting: null}; saveCampaign(); }
      update(newGame(), 'New station file opened.');
      location.hash = '#station';
      break;
  }
});

app.addEventListener('change', event => {
  const control = event.target;
  if (control.dataset.gradeAgent) update(gradeAgent(state, control.dataset.gradeAgent, control.dataset.subject, control.value), 'Source grade recorded.');
});

app.addEventListener('submit', event => {
  event.preventDefault();
  const form = event.target;
  if (form.dataset.form !== 'decision') return;
  const report = view.reports.find(r => String(r.id) === form.dataset.report);
  if (!report || report.decision) return;
  const belief = event.submitter?.dataset.belief ?? null;
  const disposition = event.submitter?.value;
  const now = Date.now();
  const current = latestPosting(now);
  const currentView = stationView(current);
  const currentReport = currentView.reports.find(r => r.id === report.id);
  const expiredCable = disposition === 'send' && currentReport && pastFilingDeadline(currentReport, currentView.day);
  const next = expiredCable ? current : assessReport(current, report.id, belief, disposition, fixture ? undefined : now);
  if (next === current) {
    state = current;
    view = currentView;
    render();
    return;
  }
  if (!fixture) playFileStamp(disposition);
  const filed = disposition === 'send' ? 'Assessment sent to headquarters.' : 'Assessment held at station.';
  update(next, fixture ? filed : filed+' Undo is available for eight seconds.');
  const receipt = app.querySelector('.receipt-mark, #assessment h3');
  receipt?.classList.add('just-filed');
  receipt?.setAttribute('tabindex','-1');
  receipt?.focus({preventScroll:true});
});

window.addEventListener('hashchange', () => render());
window.addEventListener('storage', event => {
  if (!fixture && event.key === CAMPAIGN_KEY) {
    const next = restoreCampaign(event.newValue);
    if (next.cityId !== campaign.cityId) {
      location.reload();
      return;
    }
    campaign = next;
    render();
    return;
  }
  if (event.key !== SAVE_KEY || !event.newValue) return;
  try {
    const saved = localStorage.getItem(SAVE_KEY);
    if (!saved) return;
    state = restoreGame(saved, Date.now());
    view = stationView(state);
    protectedSave = false;
    render();
  } catch {
    protectedSave = true;
    render();
  }
});

save();
reviewPosting();
render(true);
