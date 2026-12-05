import {stationHours} from '../sim.js';
import {hasGrade, recordGrade, readCable} from './action-sheet.js';
import {icon} from '../icons.js';
import {SECTORS} from '../content.js';
import {orders} from './standing-orders.js';
import {dateOf,reportTiming,filingDeadline,lastFilingDay} from '../filing-deadline.js';
import {element, mark, stamp, typePapers} from './paper.js';
import {openDossier, closeFile} from './report-file.js';

// Enhance the station's own rendered forms. Its delegated handlers still own every action.
const orderIds = Object.keys(orders);
let selectedAgent;
let previous;
let previousRoute;
let lastTransmission;
let observer;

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
    if (request) {
      const line = element('a','cable-action',request.id+' · '+(deadline==null?'undated':'due '+dateOf(deadline).slice(0,-5))+' · Open file');
      line.href='#report/'+request.id;
      form.append(line);
      form.dataset.cable = request.id;
    }
    stationReturn.before(form);
    stationReturn.id = 'station-return';
    for (const panel of root.querySelectorAll(':scope > .panel')) {
      if (panel===stationReturn || panel.querySelector('table,.report-row')) continue;
      if (panel.querySelector('.panel-body > p:nth-child(2)')) continue;
      const empty = panel.querySelector('.empty-state,.panel-body > p');
      if (empty) {
        const fold=element('details','register-fold');
        const title=panel.querySelector('h2').textContent;
        const summary=element('summary','',title);
        summary.append(element('span','typescript','Nil'));
        fold.append(summary,...panel.children);
        panel.replaceChildren(fold);
        panel.classList.add('empty-register');
      }
    }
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
    const book = root.querySelector('[data-object="notebook"]');
    if (book && !book.querySelector('.agent-referral') && book.querySelector('.panel-body p')?.textContent.startsWith('No entry')) {
      const fold = element('details','notebook-fold');
      fold.append(element('summary','','Private notebook · No entry'),book.querySelector('.panel-body'));
      book.replaceChildren(fold);
    }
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

    const flagged = Boolean(row.querySelector('strong small'));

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
      if (label==='Contact' && contact==='Available for a meeting') {
        const cell=pair.querySelector('dd');
        if (person.canMeet) {
          const meet=element('button','card-meeting',`Meet · ${stationHours.visit} h`);
          Object.assign(meet.dataset,{action:'meet',value:person.id});
          cell.replaceChildren(meet);
        } else {
          const pending=view.reports.find(r => r.agentId===person.id && !r.decision && !r.answer);
          if (pending && person.canQuestion) {
            const ask=element('button','card-meeting',`Ask about ${pending.id} · ${stationHours.visit} h`);
            Object.assign(ask.dataset,{action:'question',value:pending.id});
            cell.replaceChildren(ask);
          } else cell.textContent='No fresh report available';
        }
      }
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
    const deadline = element('small','typescript',r.decision ? reportTiming(r,view.day) : filingDeadline(r,view.day));
    if (!r.decision && lastFilingDay(r)===view.day) deadline.classList.add('due-ink');
    line.append(deadline);
    if (row.closest('[data-object="routing-slip"]')) line.append(element('small','open-mark','Open file'));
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
    ref.insertAdjacentHTML('afterbegin',icon('book-open'));
    ref.onclick = event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      const key=ref.hash.slice('#reference/'.length);
      const dialog=element('dialog','orders-dialog');
      const title=element('h2','','Standing orders §'+section+' · '+key);
      title.id='standing-order-title';
      dialog.setAttribute('aria-labelledby',title.id);
      const close=element('button','','Close sheet');
      close.onclick=()=>dialog.close();
      dialog.append(title,...orders[key].map(line=>element('p','',line)),close);
      dialog.addEventListener('close',()=>{dialog.remove(); (ref.isConnected ? ref : document.querySelector('.order-ref[href="'+ref.hash+'"]'))?.focus({preventScroll:true});},{once:true});
      document.body.append(dialog);
      dialog.showModal();
    };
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
  main.querySelectorAll('.back-link span[aria-hidden], a:not(.order-ref) svg:not(.pin-name svg)').forEach(el=>el.remove());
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
    else main.prepend(notice);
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
      if (entry.target.dataset.cable) {
        readCable(entry.target.dataset.cable);
        const count = app.querySelector('.main-nav [href="#hq"] .drawer-count');
        count.textContent='0';
        count.setAttribute('aria-label','0 unread cables');
      }
      entry.target.classList.add('stock-loaded');
      observer.unobserve(entry.target);
    }
  });
  main.querySelectorAll('[data-object]').forEach(el => observer.observe(el));
  applyEvents(app,view,route,file);
}

export function confirmAction(question,{title:heading='Referral to headquarters',accept='Sign referral'}={}) {
  const form = element('dialog','referral-dialog');
  form.setAttribute('aria-labelledby','signature-title');
  mark(form,'signed-referral');
  const title = element('h2','',heading);
  title.id = 'signature-title';
  const buttons = element('form','signature-field');
  buttons.method = 'dialog';
  const cancel = element('button','','Cancel');
  cancel.value = 'cancel';
  cancel.autofocus = true;
  const sign = element('button','primary',accept);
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
