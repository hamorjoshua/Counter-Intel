import {hasGrade, recordGrade} from './action-sheet.js';
import {SECTORS} from '../content.js';
import {orders} from './standing-orders.js';
import {dateOf,reportTiming,filingDeadline,lastFilingDay} from '../filing-deadline.js';
import {element, mark, stamp, typePapers} from './paper.js';
import {openDossier, closeFile} from './report-file.js';

// Enhance the station's own rendered forms. Its delegated handlers still own every action.
const tabs = ['Desk', 'Register', 'Agents', 'Headquarters'];
const orderIds = Object.keys(orders);
let selectedAgent;
let previous;
let previousRoute;
let lastTransmission;
let observer;

function header(app, route, view) {
  app.querySelector('.manual-link')?.remove();
  const nav = app.querySelector('.main-nav');
  [...nav.children].forEach((a,i) => { a.textContent = tabs[i]; });
  const manual = app.querySelector('.station-strip a[href="#reference"]');
  manual.textContent = 'Standing orders';
  manual.setAttribute('aria-label','Standing orders');
  manual.className = 'binding-tab';
  if (route.page === 'reference') manual.setAttribute('aria-current','page');
  nav.append(manual);
  mark(nav, 'dividers');
  const strip = app.querySelector('.station-strip');
  mark(strip, 'docket');
  const cell = (label, value) => {
    const item = element('span','docket-cell');
    item.append(element('small','',label),element('b','',value));
    return item;
  };
  const advance = strip.querySelector('button');
  const due = view.reports.filter(r => !r.decision).length;
  const date = dateOf(view.day);
  const dateCell = cell(date.slice(0,-5),'Day '+view.day);
  dateCell.querySelector('small').append(element('span','docket-year',date.slice(-5)));
  dateCell.title = date;
  strip.replaceChildren(dateCell,
    cell('Trust',String(Math.round(view.hq.trust)).replace('-','−')),
    cell('Files due',String(due)),advance);
  const cabinet = element('details','cabinet');
  const active = nav.querySelector('[aria-current]');
  const summary = element('summary','cabinet-handle');
  summary.setAttribute('aria-label','Registry cabinet, '+active.textContent);
  summary.append(element('b','drawer-pull',active.textContent));
  nav.before(cabinet);
  cabinet.append(summary,nav);
  const file = view.reports.find(r => route.page === 'report' && r.id === route.value);
  if (active && !active.matches('.binding-tab')) {
    const jacket = element('span','withdrawn-file',file?.id || ({
      '#station':'Desk papers','#reports':'Report register','#agents':'Personnel index','#hq':'Correspondence'
    })[active.hash]);
    jacket.setAttribute('aria-hidden','true');
    active.prepend(jacket);
  }
  cabinet.after(strip);
  cabinet.onkeydown = e => {
    if (e.key === 'Escape') { cabinet.open = false; summary.focus(); }
  };
  for (const a of nav.querySelectorAll('a')) a.onclick = () => { cabinet.open=false; };

}

function gradeFields(root) {
  for (const select of root.querySelectorAll('select[data-grade-agent]')) {
    const group = element('fieldset','grade-fields');
    const legend = element('legend','','Source grade');
    legend.append(element('span','grade-subject typescript',select.dataset.subject));
    const choices = element('div','grade-choices');
    for (const option of select.options) {
      const label = element('label','grade-choice');
      const input = document.createElement('input');
      input.type = 'radio';
      input.name = 'grade-' + select.dataset.gradeAgent + '-' + select.dataset.subject;
      input.value = option.value;
      input.checked = option.selected && hasGrade(select.dataset.gradeAgent,select.dataset.subject,option.value);
      Object.assign(input.dataset,select.dataset);
      input.onchange = () => recordGrade(input);
      input.setAttribute('aria-label', option.textContent);
      label.append(input,element('span','',option.value));
      choices.append(label);
    }
    group.append(legend,choices,element('small','grade-caption typescript',select.selectedOptions[0].textContent));
    select.parentElement.replaceWith(group);
  }
}

function stockRoute(root,page,view) {
  const panelNames = {
    station:['Registry Routing Slip','Sector Survey'],
    agents:['Personnel Card Index'],
    sector:['District Correspondence Register','Personnel Index'],
    agent:['Personal Particulars','Contact History','Current Correspondence','Appointment Book','Source Assessment','Private Notebook'],
    hq:['Station Return','Grade Calibration Schedule','Outgoing Cable Register','Retained Copies'],
  };
  if (panelNames[page]) {
    root.querySelectorAll('.panel-heading h2').forEach((el,i) => {
      if (panelNames[page][i]) el.textContent=panelNames[page][i];
    });
  }
  const officeLine = (parent,office,copy) => {
    const line = element('div','office-line');
    line.append(element('span','typescript',office),element('span','typescript',copy));
    parent.append(line);
  };
  if (page === 'station') {
    const layout = root.querySelector('.desk-layout');
    layout.replaceWith(...layout.querySelectorAll(':scope > section'));
    root.querySelector('.panel-link').remove();
    const survey = root.querySelector('.atlas-heading');
    survey.className = 'panel-heading';
    survey.replaceChildren(element('h2','','Sector Survey'));
    mark(root.querySelector('.panel'),'routing-slip');
    mark(root.querySelector('.map-panel'),'city-plan');
    root.querySelector('.map-caption > span').textContent = 'Veyr · sector boundaries';
    const memo = element('aside','');
    mark(memo,'memorandum');
    memo.append(element('span','letterhead','Handover memorandum'),
      element('p','typescript','Before I left, the eastern service quoted a passage from one of our cables.'),
      element('small','typescript','Outgoing head of station · '+dateOf(1)));
    root.append(memo);
    officeLine(root.querySelector('.panel-heading').parentElement,'Registry / desk copy',dateOf(view.day));
  } else if (page === 'reports') {
    const register = root.querySelector('.panel');
    mark(register,'register');
    const leaf = element('div','register-leaf');
    const selected = register.querySelector('[aria-pressed="true"]');
    leaf.append(element('h2','','Report Register'));
    officeLine(leaf,'Division: '+selected.firstChild.textContent.trim(),dateOf(view.day));
    leaf.append(register.lastElementChild);
    register.prepend(leaf);
  }
  else if (page === 'agents' || page === 'sector') {
    cardIndex(root.querySelector('.agent-list'),view);
  } else if (page === 'hq') {
    const stationReturn = root.querySelector('.panel');
    officeLine(stationReturn,'Station registry',dateOf(view.day));
    const form = element('section','message-form');
    mark(form,'teleprinter');
    const tape = element('p','message-tape');
    const request = view.reports.find(r => r.id === view.hq.requirement?.id);
    const deadline = request && lastFilingDay(request);
    tape.textContent = request ? ('RE '+request.id+' '+request.title+' STOP CABLE STATION ASSESSMENT OF FOLLOWING REPORT'+
      (deadline != null ? ' BY '+dateOf(deadline).replace(/ \d{4}$/,'') : ' ON RECEIPT')+' STOP '+request.claim.replace(/[.!?]$/,'')+' STOP').toUpperCase() : 'NIL REQUESTS STOP';
    const heading = element('h2','','Received message');
    const address = element('div','message-address');
    for (const [label,value] of [['From','Headquarters'],['To','Veyr station'],['Date',dateOf(request?.opened ?? view.day)]]) {
      const line = element('div','');
      line.append(element('small','',label),element('span','typescript',value));
      address.append(line);
    }
    form.append(heading,address,tape);
    stationReturn.before(form);
    mark(stationReturn,'station-return');
    mark(root.querySelector('.queue-panel'),'outgoing');
  } else if (page === 'reference') {
    root.querySelector('h1').textContent = 'Standing orders';
    for (const section of root.querySelectorAll('[id^="manual-"]')) {
      const issued = orders[section.id.slice(7)];
      if (issued) section.replaceChildren(section.querySelector('h2'),...issued.map(line => element('p','',line)));
      mark(section,'manual-page');
    }
  } else if (page === 'agent') {
    mark(root.querySelector('.detail-column .file-sheet'),'handler-sheet');
    mark(root.querySelector('.detail-aside section:last-child'),'notebook');
    mark(root.querySelector('.agent-referral'),'referral');
  }
}

function cardIndex(list,view) {
  if (!list || !list.children.length) return;
  mark(list,'drawer');
  const rows = [...list.children];
  const fan = element('div','card-fan');
  fan.setAttribute('role','group');
  fan.setAttribute('aria-label','Personnel card index');
  fan.style.setProperty('--count',rows.length);
  let current = rows.findIndex(row => row.querySelector('a').hash === selectedAgent);
  if (current < 0) current = 0;
  const show = (index, animate) => {
    rows.forEach((row,i) => {
      row.hidden = i !== index;
      fan.children[i].querySelector('button').setAttribute('aria-pressed',String(i === index));
    });
    if (animate) rows[index].animate([{transform:'translateY(-6px)'},{transform:'none'}],{duration:220});
  };
  rows.forEach((row,i) => {
    mark(row,'agent-card');
    const ref = row.querySelector('a');
    const code = ref.textContent.trim();
    const person = view.agents.find(a => a.id === ref.hash.slice(7));
    const caption = cardNumber(view,person.id);
    row.style.setProperty('--card-n',i);
    row.style.setProperty('--card-count',rows.length);
    row.prepend(element('div','lifted-tab',caption));
    const flagged = Boolean(row.querySelector('strong small'));
    if (flagged) row.querySelector('.lifted-tab').classList.add('flagged');
    row.id = 'card-'+ref.hash.slice(7);
    ref.textContent = code+' · '+caption;
    ref.setAttribute('aria-label','Open personnel file for '+code+', '+caption);
    const flag = row.querySelector('strong small');
    if (flag) flag.replaceWith(stamp('Under review'));
    const body = row.querySelector('.agent-row-main');
    const grades = body.querySelector('table');
    const contact = grades.nextElementSibling.textContent;
    const particulars = element('dl','paper-fields');
    for (const [label,value] of [['Sector',SECTORS.find(s => s.id === person.sectorId)?.name],['Access',person.access],['Handler',person.handler],['Motive',person.motive],['Contact',contact]]) {
      const pair = element('div','entry');
      pair.append(element('dt','',label),element('dd','typescript',value));
      particulars.append(pair);
    }
    body.replaceChildren(body.querySelector('strong'),particulars,element('h3','','Subject grades'),grades);
    if (rows.length === 1) return;
    const leaf = element('div','index-leaf');
    leaf.style.setProperty('--n',i);
    const tab = element('button','index-tab',code);
    tab.type = 'button';
    tab.dataset.value = ref.hash;
    tab.setAttribute('aria-controls',row.id);
    tab.append(element('small','card-number',caption));
    if (flagged) tab.classList.add('flagged');
    tab.setAttribute('aria-label',code+' personnel card'+(flagged?', under review':''));
    tab.addEventListener('click',() => {
      if (tab.getAttribute('aria-pressed') === 'true') return;
      selectedAgent = ref.hash;
      show(i,!matchMedia('(prefers-reduced-motion: reduce)').matches);
      row.classList.add('stock-loaded');
    });
    leaf.append(tab);
    fan.append(leaf);
  });
  if (rows.length > 1) {
    list.prepend(fan);
    show(current,false);
  }
}

function registryEntries(main,view) {
  const files = new Map(view.reports.map(r => [r.id,r]));
  for (const row of main.querySelectorAll('.report-row')) {
    const r = files.get(row.hash.slice(8));
    if (!r) continue;
    const line = element('span','register-entry');
    const head = element('span','entry-docket');
    head.append(element('span','typescript',r.id),element('span','typescript',dateOf(r.opened)));
    line.append(head,element('strong','typescript',r.title),
      element('span','typescript',r.agentId.toUpperCase()+' / '+r.subject));
    if (view.hq.requirement?.id === r.id && !r.decision) line.append(element('small','registry-annotation','HQ calls for cable'));
    line.append(element('small','typescript',r.decision ? reportTiming(r,view.day) : filingDeadline(r,view.day)));
    const state = r.outcome ? (r.outcome.truth?'Confirmed':'Contradicted') : r.decision ? 'Filed' : 'Awaiting decision';
    if (row.closest('[data-object="register"]')) line.append(stamp(state));
    row.replaceChildren(line);
  }
}
function cardNumber(view,id) {
  return 'V.S. '+String(view.agents.findIndex(a => a.id === id)+1).padStart(2,'0');
}
function references(main,view) {
  for (const ref of main.querySelectorAll('a[href^="#reference/"]')) {
    if (ref.closest('.manual-index')) continue;
    if (!ref.closest('.assessment-paper,[data-object="routing-slip"],[data-object="station-return"]') &&
        ref.hash !== '#reference/grades') { ref.remove(); continue; }
    const section = orderIds.indexOf(ref.hash.split('/')[1])+1;
    ref.textContent = 'See S.O. §'+section;
    ref.setAttribute('aria-label','Standing orders, section '+section);
    ref.classList.add('order-ref');
  }
  for (const ref of main.querySelectorAll('a[href^="#agent/"]')) {
    if (ref.matches('.agent-file-link')) continue;
    const id = decodeURIComponent(ref.hash.slice(7));
    ref.textContent = cardNumber(view,id)+' — see personnel index';
    ref.href = '#agents/'+id;
    ref.setAttribute('aria-label','See personnel index card for '+id.toUpperCase());
  }
  for (const ref of main.querySelectorAll('a.text-link[href="#reports/outgoing"]')) {
    ref.textContent = 'Reg. / Outgoing series';
    ref.setAttribute('aria-label','See outgoing division of the report register');
  }
  for (const ref of main.querySelectorAll('a.text-link[href^="#report/"]')) {
    ref.textContent = 'See '+ref.hash.slice(8);
  }
  main.querySelectorAll('.back-link span[aria-hidden], a svg:not(.pin-name svg)').forEach(el=>el.remove());
  for (const page of main.querySelectorAll('section[id^="manual-"]')) {
    const number = orderIds.indexOf(page.id.slice(7))+1;
    page.querySelector('h2').prepend('§'+number+'  ');
  }
}

function unavailableFields(main,view) {
  for (const button of main.querySelectorAll('button:disabled')) {
    if (button.closest('.action-paper')) continue;
    button.classList.add('unavailable');
    const body = button.closest('.panel-body');
    const label = body?.querySelector(':scope > p');
    const reason = button.dataset.action === 'suspect'
      ? view.agents.find(a => a.id === button.dataset.value)?.loss
      : label?.textContent;
    if (!reason) continue;
    const field = element('div','struck-field');
    button.before(field);
    const note = element('small','',reason);
    field.append(button,note);
    if (button.dataset.action === 'meet') label.hidden = true;
  }
}

function inkImpressions(main, route) {
  const impressions = main.querySelectorAll('.stamp,.due-today,.strip-control');
  impressions.forEach((el,i) => {
    const key = [route.page,route.value,el.textContent.trim(),i].join('/');
    let seed = 5381;
    for (const char of key) seed = (Math.imul(seed,33) ^ char.charCodeAt(0)) >>> 0;
    el.style.setProperty('--angle', ((seed % 481)/100-2.4)+'deg');
    el.style.setProperty('--ink-x', (seed % 137)+'px');
    el.style.setProperty('--ink-y', ((seed >>> 9) % 97)+'px');
    el.style.setProperty('--miss', (12+(seed % 70))+'%');
  });
}

const soundKey = document.querySelector('#app').stationFixture ? 'counterintel-specimen-stamp-sound' : 'counterintel-stamp-sound';
let audible = false;
try { audible = localStorage.getItem(soundKey) === 'on'; } catch {}
let strikingFile;
function soundField(main) {
  const settings = main.querySelector('.station-settings');
  if (settings) {
    const toggle = element('button','sound-field','Stamp sound');
    toggle.type = 'button';
    toggle.setAttribute('aria-pressed',String(audible));
    toggle.onclick = () => {
      audible = !audible;
      toggle.setAttribute('aria-pressed',String(audible));
      try { localStorage.setItem(soundKey,audible?'on':'off'); } catch {}
    };
    settings.querySelector('summary').after(toggle);
  }
  const form = main.querySelector('form[data-form="decision"]');
  form?.addEventListener('submit',() => { strikingFile = form.dataset.report; });
}

function applyEvents(app, view, route, r) {
  const routeKey = [route.page,route.value].join('/');
  const motion = (el, effect) => {
    if (el && !matchMedia('(prefers-reduced-motion: reduce)').matches) el.classList.add(effect);
  };
  if (previous) {
    const reports = new Map(previous.reports.map(q => [q.id,q]));
    if (r?.decision && !reports.get(r.id)?.decision) {
      motion(app.querySelector('.impressions'),'strike');
      if (audible && strikingFile === r.id) {
        new Audio(new URL('./art/strike.wav',import.meta.url)).play().catch(() => {});
      }
      strikingFile = undefined;
    }
    if (r?.outcome && !reports.get(r.id)?.outcome) motion(app.querySelector('.finding'),'attach');
    for (const row of app.querySelectorAll('.report-row')) {
      if (!reports.has(row.hash.slice(8))) motion(row,'insert');
    }
  }
  if (route.page === 'agent' && previousRoute !== routeKey) motion(app.querySelector('.file-heading'),'lift');
  const tape = app.querySelector('[data-object="teleprinter"]');
  if (route.page === 'hq' && tape && view.hq.requirement && tape.textContent !== lastTransmission) {
    lastTransmission = tape.textContent;
    const text = document.createRange();
    text.selectNodeContents(tape);
    tape.style.setProperty('--lines', Math.max(1,text.getClientRects().length));
    motion(tape.querySelector('.message-tape'),'transmit');
  }
  previous = view;
  previousRoute = routeKey;
}

export function present({app,route,view,pages,absenceDay,appendProof}) {
  const main = app.querySelector('main');
  main.dataset.page = route.page;
  header(app,route,view);
  const file = route.page === 'report' && view.reports.find(r => r.id === route.value);
  if (file) {
    openDossier(main,file,view);
  } else {
    closeFile();
    if (route.page === 'agents' && route.value) selectedAgent = '#agent/'+route.value;
    stockRoute(main,route.page,view);
    if (route.page === 'station' && new URLSearchParams(location.search).has('proofs')) {
      appendProof?.({main,pages});
    }
  }
  if (absenceDay === view.day) {
    const notice = element('aside','return-notice');
    notice.setAttribute('role','status');
    notice.append(element('h2','','Registry · return from absence'),
      element('p','typescript','Station papers brought forward to '+dateOf(view.day)+'.'));
    if (route.page === 'station') main.prepend(notice);
    else app.querySelector('.main-nav').append(notice);
  }
  gradeFields(main);
  registryEntries(main,view);
  for (const img of main.querySelectorAll('.map-art')) { img.loading='lazy'; img.src=new URL(import.meta.env.BASE_URL+'station-map.svg',document.baseURI).href; }
  references(main,view);

  typePapers(main);
  unavailableFields(main,view);
  inkImpressions(main,route);
  soundField(main);
  observer?.disconnect();
  observer = new IntersectionObserver(entries => {
    for (const entry of entries) if (entry.isIntersecting) {
      entry.target.classList.add('stock-loaded');
      observer.unobserve(entry.target);
    }
  },{rootMargin:'80px'});
  main.querySelectorAll('[data-object]').forEach(el => observer.observe(el));
  applyEvents(app,view,route,file);
}

export function confirmReferral(question) {
  const form = element('dialog','referral-dialog');
  form.setAttribute('aria-labelledby','signature-title');
  mark(form,'signed-referral');
  const title = element('h2','','Referral to headquarters');
  title.id = 'signature-title';
  const buttons = element('form','signature-field');
  buttons.method = 'dialog';
  const cancel = element('button','','Cancel');
  cancel.value = 'cancel';
  cancel.autofocus = true;
  const sign = element('button','primary','Sign referral');
  sign.value = 'signed';
  buttons.append(cancel,sign);
  form.append(title,element('p','',question),buttons);
  document.body.append(form);
  return new Promise(resolve => {
    form.addEventListener('close',() => {
      const signed = form.returnValue === 'signed';
      form.remove();
      resolve(signed);
    },{once:true});
    form.showModal();
  });
}
