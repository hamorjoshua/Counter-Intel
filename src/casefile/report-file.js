import {fillAction} from './action-sheet.js';
import {dateOf, lastFilingDay, filingDeadline} from '../filing-deadline.js';
import {SECTORS} from '../content.js';
import {element, mark, seedOf, stamp, typed} from './paper.js';

const entry = (label,value) => {
  const line = element('div','entry');
  line.append(element('dt','',label),element('dd','typescript',value));
  return line;
};
function fields(pairs) {
  const dl = element('dl','paper-fields');
  dl.append(...pairs.map(pair => entry(...pair)));
  return dl;
}
const paragraph = text => element('p','typescript',text);
// Transcription into the station copy retains the substance of each account.
function testimony(text) {
  const readings = [
    ['You only bother with a second one if you are staying.', 'A second one means she is staying.'],
    ['You do not put starch in hospital linen.', 'We never starch hospital linen.'],
    ['It means you are the subject of the questions.', 'It means the person addressed is under questioning.'],
    ['You could not print it', 'No printer could set it'],
    ['You could walk under', 'I could walk under'],
    ['Stores can tell you', 'Stores can say'],
    ['I can tell you', 'I can say'],
    ['I gave you the reading', 'I gave the reading'],
    ['I should give you the sense', 'I should give the sense'],
    ['You have his word for it.', 'That was his account.'],
    ['I have given you', 'I have given'],
    ['I can still give you', 'I can still give']
  ];
  for (const [spoken,entry] of readings) text = text.replace(spoken,entry);
  return element('blockquote','typescript','“'+text+'”');
}
function sign(name,copy) {
  const end = element('footer','attestation');
  end.append(typed(name),element('small','',copy));
  return end;
}
function ref(href,text) {
  const a = element('a','paper-ref',text);
  a.href = href;
  a.setAttribute('aria-label',text);
  return a;
}
function documentLeaf(key,object,model,title,office,reference,day) {
  const sheet = element('section','registry-paper '+model);
  mark(sheet,object);
  sheet.dataset.key = key;
  sheet.dataset.ref = reference;
  sheet.id = 'leaf-'+key;
  sheet.setAttribute('aria-label',title);
  const seed = seedOf(reference+key);
  sheet.style.setProperty('--crop-x',seed % 311+'px');
  sheet.style.setProperty('--crop-y',(seed >>> 8) % 203+'px');
  sheet.style.setProperty('--crease', (23 + seed % 48)+'%');
  const head = element('header','paper-head');
  const dateline = element('div','dateline');
  dateline.append(typed(reference),typed(dateOf(day)));
  head.append(element('div','letterhead',office),element('h2','',title),dateline);
  sheet.append(head);
  return sheet;
}

function makePapers(main,r,view) {
  const papers = [];
  const add = (key,object,model,title,office,suffix,day=r.opened) => {
    const sheet = documentLeaf(key,object,model,title,office,r.id+suffix,day);
    if (key!=='action') {
      const banner=element('details','proposition-banner');
      const label=element('summary','','Proposition');
      label.append(element('span','banner-claim',r.claim));
      banner.append(label);
      banner.open=true;
      sheet.querySelector('.paper-head').append(banner);
    }
    papers.push(sheet);
    return sheet;
  };
  const agent = id => view.agents.find(a => a.id === id);
  const source = agent(r.agentId);
  const d = r.decision;
  const action = add('action','action-form','action-paper','Report Action Sheet','Veyr station  /  Registry','');
  action.id = 'assessment';
  const fileBy=lastFilingDay(r);
  action.querySelector('.paper-head').append(element('div','action-particulars','Source: '+source.codename+' · '+r.subject),
    element('div','action-particulars','Last day to file '+(fileBy===null?'undated':dateOf(fileBy).slice(0,-5))));
  const claim = element('div','allegation');
  mark(claim,'claim');
  claim.append(element('h3','','Proposition reported'),paragraph(r.claim));
  action.append(claim);
  fillAction(action,main,r,fields);

  const welfare = add('welfare','petition','welfare-paper','Welfare Office Minute','Welfare office  /  Veyr','/W');
  welfare.append(fields([['To','Head of station'],['Re',r.title]]));
  if (r.petitionText === 'Two applicants need to know whether to give their papers to western counsel.') {
    welfare.append(paragraph('Two applicants have asked me whether they should entrust their papers to western counsel.'),
      paragraph(r.unaided ? 'Unless I hear otherwise, they mean to keep the papers back.' : 'Unless I hear otherwise, they mean to give the solicitor their papers.'));
  } else if (r.petitionText) {
    welfare.append(paragraph(r.petitionText),paragraph('Pending station advice, I understand the petitioner will proceed on the assumption that the report is '+(r.unaided ? 'correct.' : 'mistaken.')));
  } else welfare.append(paragraph('I have received no petition in this matter.'));
  welfare.append(sign('W.O.','Welfare officer · station copy'));

  function contact(person,account,second) {
    const key = second ? 'second' : 'contact';
    const sheet = add(key,second?'witness':'carbon-account','contact-paper'+(second?' second-carbon':''),'Contact Report','Veyr station  /  Field section',second?'/C.2':'/C.1');
    sheet.dataset.tab = 'Contact Report · '+person.codename;
    sheet.append(element('p','subject-line typescript','Meeting with '+person.codename+', '+dateOf(r.opened)),
      fields([['Subject',account.subject],['Means of knowledge',account.kind]]),
      testimony(account.testimony),sign(person.handler,'Reporting officer · station carbon'));
    sheet.append(ref('#agent/'+person.id,person.codename+'’s card'));
    if (!second) {
      const question = main.querySelector('[data-action="question"]');
      if (question) { question.textContent = 'Requisition for further statement'; sheet.append(question); }

      if (r.answer) {
        const slip = add('addendum','meeting-answer','addendum-paper','Addendum to Contact Report','Field section','/C.1a',r.answer.day);
        slip.append(fields([['Attached to',r.id+'/C.1'],['Source',person.codename]]),
          testimony(r.answer.text),sign(person.handler,'Reporting officer · station carbon'));
      }
    }
  }
  contact(source,r,false);
  if (r.peer) contact(agent(r.peer.agentId),r.peer,true);

  const evidence = [...r.evidence,...r.laterEvidence];
  const original = evidence.find(e => e.family === r.id+'/document' && !e.echo);
  for (const [i,e] of evidence.entries()) {
    const ledger = e.source === 'Bar association expenses';
    const sheet = add('record-'+seedOf([e.family,e.source,e.day,e.echo].join('/')),'documents',ledger ? 'ledger-paper' : e.echo ? 'copy-paper' : 'extract-paper',
      ledger ? 'Expense Ledger' : e.echo ? 'Registry Copy' : 'Certified Extract',ledger ? 'Veyr Bar Association' : 'Registry  /  Certified copies','/E.'+(i+1),e.day);
    sheet.dataset.tab = ledger ? 'Expense Ledger' : sheet.getAttribute('aria-label')+' · '+(i+1);
    sheet.append(fields([['Register',e.source],['Extract for',r.id]]));
    if (ledger) {
      const table = element('table','ledger-entries');
      const head = table.createTHead().insertRow();
      for (const name of ['Account','Particulars']) head.append(element('th','',name));
      const row = table.createTBody().insertRow();
      row.append(element('td','typescript','Western solicitor'),element('td','typescript',e.text));
      sheet.append(table);
    } else {
      const entryText=e.echo && original ? original.text : e.text;
      sheet.append(element('p','operative-entry typescript',entryText));
    }
    if (e.echo) {
      if (e.text!==original?.text && !/^(Digest extract|Registry copy) · /.test(e.text)) sheet.append(paragraph(e.text));
      sheet.append(paragraph('Copied from '+(original?.source || 'the originating record')+'.'));
    }
    sheet.append(sign('Registry','Certified station copy · enclosure '+(i+1)));
  }

  const assess = add('assessment-form','grading-sheet','assessment-paper','Source Assessment','Veyr station  /  Assessment section','/A',d?.day ?? view.day);
  const values = [...main.querySelectorAll('.grading-sheet dd')].map(el => el.textContent);
  assess.append(fields([['Source',source.codename+' / '+r.subject],['Standing grade',values[0]],['Credibility',values[1]],['Prior estimate',values[2]]]));
  if (values[3]) assess.append(fields([['Document odds at assessment',values[3].replace('→','=')]]));
  const judgement = supports => supports ? 'bears out the proposition' : 'weighs against the proposition';
  assess.append(paragraph(source.codename+'’s statement '+judgement(r.supports)+'.'));
  if (r.answer) assess.append(paragraph('Further statement of '+dateOf(r.answer.day)+' '+judgement(r.answer.supports)+'.'));
  if (r.peer) assess.append(paragraph(agent(r.peer.agentId).codename+'’s independent statement '+judgement(r.peer.supports)+'.'));
  for (const [i,e] of evidence.entries()) {
    assess.append(paragraph('E.'+(i+1)+' '+judgement(e.supports)+'. '+(e.echo ? 'Duplicate. No separate weight.' : 'Estimated reliability '+Math.round(e.accuracy*100)+'%.')+(d && e.day>d.day?' Received after disposal.':'')));
  }
  if (d?.gradeBasis) assess.append(paragraph('Headquarters on the source grade: '+d.gradeBasis+'.'));
  if (d?.forecast != null && r.outcome) assess.append(fields([['Grade adjustment',String(Number(d.gradeAdjustment.toFixed(2)))]]));
  if (r.outcome && d?.belief) assess.append(paragraph('The return '+((d.belief === 'credit') === r.outcome.truth ? 'upholds' : 'overturns')+' the station assessment.'));
  const related = new Set([r.previous,...r.references].filter(Boolean));
  for (const id of related) assess.append(ref('#report/'+id,'See '+id));

  assess.append(ref('#agent/'+source.id,source.codename+'’s card'),sign('H.S.','Assessing officer · retained copy'));

  assess.append(ref('#reference/grades','See S.O. §3'));

  const bring = add('registry','bring-forward','registry-slip','Bring-forward Slip','Station registry','/B',view.day);
  const deadline = lastFilingDay(r);
  bring.append(fields([['Time allowed for review',r.reviewDays ? r.reviewDays+' day'+(r.reviewDays>1?'s':'') : 'On receipt'],['Last day to file',deadline==null?'Undated':dateOf(deadline)],['Event',r.eventDay==null?'Undated':dateOf(r.eventDay)],['Headquarters finding',r.matureDay==null?'Date pending':dateOf(r.matureDay)]]));
  function due(name,day,provisional=false) {
    const date = dateOf(day).replace(/ \d{4}$/,'');
    bring.append(paragraph(name+(provisional ? ' expected ' : ' due ')+date+
      (deadline!=null && day>deadline ? ' — after filing date' : '')));
  }
  if (!original) due('Documentary return',r.opened+1,true);
  if (original && !evidence.some(e => e.echo)) due('Sector digest',original.day+1);
  if (view.day < r.opened+2) due('Liaison return',r.opened+2);
  if (d?.disposition === 'send' && r.eventDay) bring.append(paragraph(view.day < d.day+(d.delay??0) ? 'Under review until '+dateOf(d.day+d.delay)+'.' : d.acted ? 'Headquarters acted on the cable.' : 'Cable released after the event.'));
  bring.append(sign('Registry','Copy to head of station'));

  const warn = add('security','warning-slip','watch-paper','Observation Minute','Station security','/S',view.day);
  if (r.remark) warn.append(paragraph(r.remark),sign(source.handler,'Case officer · original observation'));
  if (r.answer?.remark) warn.append(paragraph(r.answer.remark),sign(source.handler,'Meeting entry · '+dateOf(r.answer.day)));
  if (r.warning) warn.append(paragraph('A visitor has been asking about '+source.codename+'’s hours.'),sign('Porter','Lodged with station security'));
  if (!r.remark && !r.answer?.remark && !r.warning) warn.append(paragraph('No observation lodged against this file.'),sign('Registry','Nil return · station security'));
  if (r.outcome) {
    const ret = add('return','finding','return-paper finding','Headquarters Return','Headquarters  /  Correspondence','/HQ',r.outcome.day);
    ret.append(fields([['To','Veyr station'],['Subject',r.title]]),stamp(r.outcome.truth?'Confirmed':'Contradicted'),paragraph(r.outcome.detail),sign('H.Q.','Communications office · attach to '+r.id));
  }
  return papers;
}

let openFile, activeKey, openFace = 0, fileObserver;
export function closeFile() {
  openFile = activeKey = undefined;
  openFace = 0;
  fileObserver?.disconnect();
}

export function openDossier(main,r,view) {
  const papers = makePapers(main,r,view);
  fileObserver?.disconnect();
  if (openFile !== r.id) { activeKey = 'action'; openFace = 0; }
  openFile = r.id;
  const folder = element('article','dossier-folder reader');
  folder.setAttribute('aria-label','Registry file '+r.id);
  const cover = element('header','file-heading jacket-head');
  mark(cover,'folder');
  const index = element('div','jacket-index');
  const reference = ref('#reports','Reg. / '+r.id);
  reference.setAttribute('aria-label','See report register, '+r.id);
  index.append(reference);
  const face = element('div','jacket-face');
  const title = element('h1','typescript',r.title);
  title.tabIndex = -1;
  const sector = SECTORS.find(s => s.id === r.sectorId);
  face.append(title);
  const docket = element('div','jacket-docket');
  docket.append(typed((sector?.name || r.sectorId)+' / '+dateOf(r.opened)),stamp('Confidential'));
  face.append(docket);
  cover.append(index,face);
  const tabs = element('div','enclosure-tabs');
  const pin = element('button','action-tab','Action sheet');
  pin.setAttribute('aria-controls','assessment');
  const list = element('details','enclosure-index');
  const summary = element('summary','','Enclosures · '+(papers.length-1));
  const choices = element('div','enclosure-choices');
  const sides = element('div','enclosure-sides');
  const menu = element('div','enclosure-menu');
  menu.append(sides,choices);
  list.append(summary,menu);
  tabs.append(pin,list);
  const frame = element('div','paper-bed');
  const edges = element('div','stack-edges');
  edges.setAttribute('aria-hidden','true');
  frame.append(edges,...papers);
  const folio = element('span','folio-count');
  folio.setAttribute('aria-live','polite');
  tabs.append(folio);
  folder.append(cover,tabs,frame);
  main.querySelectorAll(':scope > :not(.station-strip):not(.storage-notice)').forEach(el => el.remove());
  main.append(folder);

  let active = -1;
  let faces = [];
  function compose(paper) {
    if (paper === papers[0]) return [[]];
    // Keep the running head on the reverse. Break between entries or paragraphs.
    const blocks = [...paper.children].filter(el => !el.matches('.paper-head,.folio-count'));
    const inset = parseFloat(getComputedStyle(paper).marginTop) || 0;
    paper.style.setProperty('--paper-limit',(frame.clientHeight-inset-8)+'px');
    blocks.forEach(el => { el.hidden = true; });
    const pages = [[]];
    for (const block of blocks) {
      let face = pages.at(-1);
      block.hidden = false;
      if (face.length && paper.scrollHeight > paper.clientHeight+1) {
        face.forEach(el => { el.hidden = true; });
        face = [];
        pages.push(face);
      }
      face.push(block);
    }
    return pages;
  }
  function turn(i,animate=true,targetFace=0) {
    if (!papers[i]) return;
    list.open = false;
    const old = active, oldFace = openFace;
    active = i;
    activeKey = papers[i].dataset.key;
    papers.forEach((el,j) => {
      el.hidden = i !== j;
      choices.children[j].setAttribute('aria-pressed',String(i===j));
    });
    const paper = papers[i];

    faces = compose(paper);
    openFace = targetFace<0 ? faces.length-1 : Math.min(targetFace,faces.length-1);
    faces.forEach((blocks,j) => blocks.forEach(el => { el.hidden = j!==openFace; }));
    paper.dataset.face = openFace+1;
    paper.dataset.faces = faces.length;
    paper.scrollTop = 0;
    pin.setAttribute('aria-pressed',String(i===0));

    const side = faces.length > 1 ? ' · '+(openFace+1)+'/'+faces.length : '';
    folio.textContent = 'Sheet '+(i+1)+' of '+papers.length;
    folio.title=paper.getAttribute('aria-label')+side;
    sides.replaceChildren();
    if (faces.length > 1) faces.forEach((_,n) => {
      const item = element('button','',paper.getAttribute('aria-label')+' · page '+(n+1));
      item.setAttribute('aria-pressed',String(openFace===n));
      item.onclick = () => { turn(i,true,n); summary.focus({preventScroll:true}); };
      sides.append(item);
    });
    edges.replaceChildren();
    for (let j=papers.length-1;j>i;j--) {
      const edge = element('i','paper-edge');
      edge.style.setProperty('--depth',(j-i));
      edge.style.setProperty('--edge-stock',['#d5c59e','#eae4d2','#b5c0be'][j%3]);
      edges.append(edge);
    }
    if (animate && (old !== i || openFace !== oldFace) && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      paper.getAnimations().filter(a => !a.animationName).forEach(a => a.cancel());
      const forward = old<i || (old===i && oldFace<openFace);
      paper.style.transformOrigin = forward ? 'left center' : 'right center';
      paper.animate([{transform:'perspective(1000px) rotateY('+(forward?-57:57)+'deg)',filter:'brightness(.83)'},{transform:'none',filter:'brightness(1)'}],{duration:340,easing:'cubic-bezier(.18,.62,.22,1)'});
    }
  }
  papers.forEach((paper,i) => {
    const item = element('button','',paper.dataset.tab || paper.getAttribute('aria-label'));
    item.setAttribute('aria-controls',paper.id);
    item.onclick = () => { turn(i); summary.focus({preventScroll:true}); };
    choices.append(item);
  });
  function step(direction) {
    const to = openFace+direction;
    if (to>=0 && to<faces.length) turn(active,true,to);
    else turn(active+direction,true,direction<0 ? -1 : 0);
  }
  pin.onclick = () => turn(0);
  folder.onkeydown = e => {
    if (list.open || e.target.closest('input,select,textarea') || e.altKey || e.ctrlKey) return;
    if (['ArrowLeft','ArrowRight'].includes(e.key)) { e.preventDefault(); step(e.key==='ArrowLeft'?-1:1); }
  };
  folder.addEventListener('click',e => { if (!list.contains(e.target)) list.open = false; });
  list.addEventListener('keydown',e => { if (e.key==='Escape') { list.open=false; summary.focus(); } });
  let start, turnedByPointer = false;
  frame.addEventListener('click',e => {
    if (turnedByPointer && e.detail) { e.preventDefault(); e.stopPropagation(); }
  },true);
  frame.onpointerdown = e => {
    turnedByPointer = false;
    const control = e.target.closest('button,input,a,label,select,summary');
    start = e.isPrimary && e.button===0 && (!control || control.closest('.proposition-banner'))
      ? [e.clientX,e.clientY,Boolean(control)] : null;
  };
  frame.onpointercancel = () => { start = null; };
  frame.onpointerup = e => {
    if (!start) return;
    const [x,y,onControl] = start; start = null;
    const dx = e.clientX-x, dy = e.clientY-y;
    if (Math.abs(dx)>45 && Math.abs(dx)>1.35*Math.abs(dy)) {
      turnedByPointer = true;
      step(dx<0?1:-1);
    } else if (!onControl && Math.abs(dx)+Math.abs(dy)<12) {
      const b = frame.getBoundingClientRect();
      if (x>b.right-32 || x<b.left+32) {
        turnedByPointer = true;
        step(x>b.right-32 ? 1 : -1);
      }
    }
  };
  turn(Math.max(0,papers.findIndex(p => p.dataset.key===activeKey)),false,openFace);
  const reflow = () => {
    if (frame.isConnected && !list.open) turn(active,false,openFace);
  };
  for (const paper of papers) {
    paper.querySelector('.proposition-banner')?.addEventListener('toggle',()=>{ if (!paper.hidden) reflow(); });
  }
  fileObserver = new ResizeObserver(reflow);
  fileObserver.observe(frame);
  document.fonts.ready.then(reflow);
  cover.title = filingDeadline(r,view.day);
}
