import {dateOf, lastFilingDay} from '../filing-deadline.js';

// Enhance the station's own rendered forms. Its delegated handlers still own every action.
const element = (tag, cls, text) => {
  const el = document.createElement(tag);
  el.className = cls;
  if (text !== undefined) el.textContent = text;
  return el;
};
const stamp = text => element('span', 'stamp', text);
const mark = (el, name) => { if (el) el.dataset.object = name; };
const tabs = ['Desk', 'Register', 'Agents', 'Headquarters'];
let previous;
let previousRoute;
let lastTransmission;
let observer;

function header(app, route, view) {
  const nav = app.querySelector('.main-nav');
  [...nav.children].forEach((a,i) => { a.textContent = tabs[i]; });
  const manual = app.querySelector('.station-strip a');
  manual.textContent = 'Manual';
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
  strip.replaceChildren(cell(dateOf(view.day),'Day '+view.day),
    cell('Trust',String(Math.round(view.hq.trust)).replace('-','−')+' of ±10'),
    cell('Files due',String(due)),advance);
}

function gradeFields(root) {
  for (const select of root.querySelectorAll('select[data-grade-agent]')) {
    const group = element('fieldset','grade-fields');
    const legend = element('legend','',select.parentElement.firstChild.textContent.trim());
    const choices = element('div','grade-choices');
    for (const option of select.options) {
      const label = element('label','grade-choice');
      const input = document.createElement('input');
      input.type = 'radio';
      input.name = 'grade-' + select.dataset.gradeAgent + '-' + select.dataset.subject;
      input.value = option.value;
      input.checked = option.selected;
      Object.assign(input.dataset,select.dataset);
      input.setAttribute('aria-label', option.textContent);
      label.append(input,element('span','',option.value));
      choices.append(label);
    }
    group.append(legend,choices,element('small','grade-caption',select.selectedOptions[0].textContent));
    select.parentElement.replaceWith(group);
  }
}

function dossier(main, r, view) {
  const cover = main.querySelector('.file-heading');
  mark(cover,'folder');
  const filing = element('div','file-id');
  filing.append(element('span','', 'Case file / '+r.id),stamp('Confidential'));
  cover.prepend(filing);
  const detail = cover.querySelector('p');
  detail.textContent = detail.textContent.slice(detail.textContent.indexOf(' · ')+3);
  const file = main.querySelector('article.file-sheet');
  const claim = file.firstElementChild;
  mark(claim,'claim');
  const timing = claim.querySelector('.eyebrow');
  const [label,...dates] = timing.textContent.split(' · ');
  timing.replaceChildren(element('span','',label),element('small','timing',dates.join(' · ')));
  cover.append(timing.querySelector('.timing'));
  if (lastFilingDay(r) !== null) cover.querySelector('.timing').title = 'Filing deadline · '+dateOf(lastFilingDay(r));
  const decision = file.querySelector('#assessment');
  mark(decision,'action-form');
  if (r.decision) {
    const imprints = element('div','impressions');
    if (r.decision.disposition === 'archive') imprints.append(stamp('Too late'));
    else imprints.append(stamp(r.decision.belief === 'credit' ? 'Credited' : 'Doubted'),
      stamp(r.decision.disposition === 'send' ? 'Sent' : 'Held'));
    decision.prepend(imprints);
  } else if (lastFilingDay(r) !== null && lastFilingDay(r) < view.day) {
    cover.append(stamp('Too late'));
  }
  mark(decision.nextElementSibling,'petition');
  const account = decision.nextElementSibling.nextElementSibling;
  mark(account,'carbon-account');
  if (r.answer) {
    const note = element('section','answer-slip');
    const title = account.querySelector('h3');
    const answer = title.nextElementSibling;
    title.before(note);
    note.append(title,answer,answer.nextElementSibling);
    mark(note,'meeting-answer');
  }
  if (r.peer) mark(account.nextElementSibling,'witness');
  mark(file.querySelector('.evidence-list').closest('section'),'documents');
  mark(file.querySelector('.grading-sheet'),'grading-sheet');
  mark(file.lastElementChild,'warning-slip');
  mark(file.querySelector('.finding'),'finding');
}

function stockRoute(root,page) {
  if (page === 'station') {
    mark(root.querySelector('.panel'),'routing-slip');
    mark(root.querySelector('.map-panel'),'city-plan');
    mark(root.querySelector(':scope > p.panel-body'),'memorandum');
  } else if (page === 'reports') mark(root.querySelector('.panel'),'register');
  else if (page === 'agents' || page === 'sector') {
    mark(root.querySelector('.agent-list'),'drawer');
    for (const row of root.querySelectorAll('.agent-row')) {
      mark(row,'agent-card');
      if (row.querySelector('strong small')) row.classList.add('flagged');
    }
  } else if (page === 'hq') {
    mark(root.querySelector('.panel-body p:nth-child(2)'),'teleprinter');
    mark(root.querySelector('.panel'),'station-return');
    mark(root.querySelector('.queue-panel'),'outgoing');
  } else if (page === 'reference') {
    root.querySelectorAll('[id^="manual-"]').forEach(s => mark(s,'manual-page'));
  } else if (page === 'agent') {
    mark(root.querySelector('.detail-column .file-sheet'),'handler-sheet');
    mark(root.querySelector('.detail-aside section:last-child'),'notebook');
    mark(root.querySelector('.agent-referral'),'referral');
  }
}

function applyEvents(app, view, route, r) {
  const routeKey = [route.page,route.value].join('/');
  const motion = (el, effect) => {
    if (el && !matchMedia('(prefers-reduced-motion: reduce)').matches) el.classList.add(effect);
  };
  if (previous) {
    const reports = new Map(previous.reports.map(q => [q.id,q]));
    if (r?.decision && !reports.get(r.id)?.decision) motion(app.querySelector('.impressions'),'strike');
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
    motion(tape,'transmit');
  }
  previous = view;
  previousRoute = routeKey;
}

export function present({app,route,view,pages,outcomeText}) {
  const main = app.querySelector('main');
  main.dataset.page = route.page;
  header(app,route,view);
  const file = route.page === 'report' && view.reports.find(r => r.id === route.value);
  if (file) {
    dossier(main,file,view);
    app.stationPresentation.appendProof?.({main,pages,view,outcomeText});
  } else stockRoute(main,route.page);
  gradeFields(main);
  for (const row of main.querySelectorAll('[data-object="register"] .report-row')) {
    const r = view.reports.find(file => file.id === row.hash.slice(8));
    if (r) row.append(stamp(r.outcome ? (r.outcome.truth ? 'Confirmed' : 'Contradicted') : r.decision ? 'Filed' : 'Awaiting decision'));
  }
  for (const finding of main.querySelectorAll('.finding')) {
    mark(finding,'finding');
    finding.prepend(stamp(finding.querySelector('h2').textContent.includes('confirmed') ? 'Confirmed' : 'Contradicted'));
  }
  for (const img of main.querySelectorAll('.map-art')) { img.loading='lazy'; img.src=new URL('/station-map.svg', location.origin).href; }
  for (const el of main.querySelectorAll('button:disabled')) el.classList.add('unavailable');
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
export {element, mark, stamp, stockRoute};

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
