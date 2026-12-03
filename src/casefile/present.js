import manual from '../../OPERATIONS.md?raw';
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
const orderIds = [...manual.matchAll(/^## (.+)$/gm)].map(([,title]) =>
  title.toLowerCase().replace(/^the /,'').split(' ')[0]);
let selectedAgent;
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
  filing.firstChild.textContent = r.id;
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

  const jacket = element('div','dossier-folder');
  const face = element('div','folder-face');
  const back = main.querySelector('.back-link');
  back.textContent = 'Report register';
  cover.before(jacket);
  jacket.append(cover,file);
  filing.append(back);
  face.append(cover.querySelector('h1'),filing.querySelector('.stamp'),detail,cover.querySelector('.timing'));
  cover.append(face);
  const options = decision.querySelectorAll('.radio-option');
  if (options.length) {
    const ticks = element('div','belief-fields');
    options[0].before(ticks);
    ticks.append(...options);
  }
  const actionSheet = element('div','action-sheet');
  claim.before(actionSheet);
  actionSheet.append(claim,decision);
  for (const button of decision.querySelectorAll('[name="disposition"]')) {
    button.replaceChildren(stamp(button.textContent.trim()));
  }
}

function stockRoute(root,page) {
  if (page === 'station') {
    mark(root.querySelector('.panel'),'routing-slip');
    mark(root.querySelector('.map-panel'),'city-plan');
    mark(root.querySelector(':scope > p.panel-body'),'memorandum');
  } else if (page === 'reports') {
    const register = root.querySelector('.panel');
    mark(register,'register');
    const leaf = element('div','register-leaf');
    const selected = register.querySelector('[aria-pressed="true"]');
    leaf.append(element('h2','',selected.firstChild.textContent.trim()),register.lastElementChild);
    register.prepend(leaf);
  }
  else if (page === 'agents' || page === 'sector') {
    cardIndex(root.querySelector('.agent-list'));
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

function cardIndex(list) {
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
    const leaf = element('div','index-leaf');
    leaf.style.setProperty('--n',i);
    const tab = element('button','index-tab',code);
    tab.type = 'button';
    tab.dataset.value = ref.hash;
    const flagged = Boolean(row.querySelector('strong small'));
    if (flagged) tab.classList.add('flagged');
    tab.setAttribute('aria-controls','card-'+ref.hash.slice(7));
    row.id = 'card-'+ref.hash.slice(7);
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
  list.prepend(fan);
  show(current,false);
}

function references(main) {
  for (const ref of main.querySelectorAll('a[href^="#reference/"]')) {
    if (ref.closest('.manual-index')) continue;
    const section = orderIds.indexOf(ref.hash.split('/')[1])+1;
    ref.textContent = 'Standing orders §'+section;
    ref.classList.add('order-ref');
  }
  for (const ref of main.querySelectorAll('a[href^="#agent/"]')) {
    ref.textContent = decodeURIComponent(ref.hash.slice(7)).toUpperCase()+'’s card';
  }
  for (const ref of main.querySelectorAll('a.text-link[href^="#report/"]')) {
    ref.textContent = 'See '+ref.textContent.trim();
  }
  main.querySelectorAll('.back-link span[aria-hidden], a svg:not(.pin-name svg)').forEach(el=>el.remove());
  for (const page of main.querySelectorAll('section[id^="manual-"]')) {
    const number = orderIds.indexOf(page.id.slice(7))+1;
    page.querySelector('h2').prepend('§'+number+'  ');
  }
}

function unavailableFields(main,view) {
  for (const button of main.querySelectorAll('button:disabled')) {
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

const soundKey = 'counterintel-specimen-stamp-sound';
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
        new Audio(new URL('../../docs/ui/casefile/art/strike.wav',import.meta.url)).play().catch(() => {});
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
  references(main);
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
