import {stationHours} from '../sim.js';
import {element, stamp} from './paper.js';
import {dateOf} from '../filing-deadline.js';

// F is both a valid pencil entry and the simulation's initial standing grade.
// Store that distinction for undecided forms. Filed forms use the simulation’s saved grade.
let prefix;
export function useMarkStore(saveKey) {
  prefix = saveKey+'/marks/';
}
const memory = new Map();
function mark(key, value) {
  if (value !== undefined) memory.set(key,value);
  try {
    if (value !== undefined) localStorage.setItem(prefix+key,value);
    return localStorage.getItem(prefix+key);
  } catch { return memory.get(key); }
}
export function readCable(id) { return mark('received-cable',id); }
export function hasGrade(agent,subject,letter) {
  return letter !== 'F' || mark(agent+'/'+subject) === 'F';
}
export function recordGrade(control) {
  mark(control.dataset.gradeAgent+'/'+control.dataset.subject,control.value);
}
export function clearMarks() {
  memory.clear();
  try {
    Object.keys(localStorage).filter(k => k.startsWith(prefix)).forEach(k => localStorage.removeItem(k));
  } catch {}
}
export function fillAction(sheet, main, r, fields, remainingHours) {
  const d = r.decision;
  const form = element('form','decision-form');
  Object.assign(form.dataset,{form:'decision',report:r.id});
  const blank = main.querySelector('form[data-form="decision"]');
  const marked = Boolean(d) || hasGrade(r.agentId,r.subject,r.sourceGrade);
  const letter = marked ? r.sourceGrade : null;
  const group = (title,cls) => {
    const field = element('fieldset','');
    const options = element('div',cls);
    field.append(element('legend','',title), options);
    field.disabled = Boolean(d);
    form.append(field);
    return options;
  };
  const choice = (group,cls,name,value,label,checked) => {
    const wrap = element('label',cls);
    const input = element('input','');
    Object.assign(input,{type:'radio',name,value,checked});
    wrap.append(input,element('span','',label));
    group.append(wrap);
    return input;
  };
  const belief = group('Assessment','belief-fields');
  for (const value of ['credit','doubt']) {
    const checked = d ? d.belief === value : blank?.querySelector('input[name=belief]:checked')?.value === value;
    choice(belief,'radio-option','belief',value,value === 'credit' ? 'Credit' : 'Doubt',checked).required = true;
  }
  const grades = group('Source grade · '+r.subject,'grade-choices');
  for (const value of 'ABCDEF') {
    const radio = choice(grades,'grade-choice','grade',value,value,value === letter);
    const option = blank?.querySelector('option[value="'+value+'"]');
    radio.setAttribute('aria-label',option?.textContent || 'Source grade '+value);
    Object.assign(radio.dataset,{gradeAgent:r.agentId,subject:r.subject});
    radio.onchange = () => recordGrade(radio);
  }
  const gradeLabel = main.querySelector('.grading-sheet dd').textContent;
  grades.after(element('small','grade-caption',r.sourceGrade==='F' ? 'F · No record yet' : gradeLabel));
  const disposal = group(d ? 'Disposal' : `Disposal · ${stationHours.filing} h (${remainingHours} left)`,'disposal-boxes');
  if (!remainingHours) disposal.parentElement.disabled = true;
  for (const value of ['send','hold']) {
    const button = element('button','disposal-box');
    button.append(element('span','printed-disposal',value.toUpperCase()));
    Object.assign(button,{type:'submit',name:'disposition',value});
    if (d?.disposition === value) {
      const imprint = stamp(value);
      imprint.setAttribute('aria-hidden','true');
      imprint.classList.add('impressions');
      button.append(imprint);
    }
    const option = element('div','disposal-option');
    const description = element('small','disposal-purpose',value==='send'?'Cable to headquarters':'Keep in station file');
    description.id='disposal-'+value+'-purpose';
    button.setAttribute('aria-describedby',description.id);
    option.append(button,description);
    disposal.append(option);
  }
  if (!d) {
    const send = disposal.querySelector('[value="send"]');
    const reason = element('small','send-reason','Tick an assessment to send.');
    reason.id = 'assessment-required';
    send.setAttribute('aria-describedby','disposal-send-purpose '+reason.id);
    disposal.after(reason);
    const sync = () => {
      send.disabled = !belief.querySelector('input:checked');
      reason.hidden = !send.disabled;
    };
    belief.addEventListener('change',sync);
    sync();
  }
  const initial = element('div','initial-line');
  initial.append(element('span','',d?.belief ? 'Head of station · initials and date' : 'Station initials'),
    element('span','pencil',d?.belief ? 'H.S.   '+dateOf(d.day) : ''));
  const strip = element('footer','registry-entry');
  strip.append(element('h3','','Registry entry'),fields([
    ['Entered',d ? dateOf(d.day) : ''],
    ['Distribution',d ? d.disposition === 'send' ? 'Headquarters and station file' : d.disposition === 'archive' ? 'Closed on event date · station file' : 'Station file only' : '']
  ]));
  if (d?.disposition === 'send') {
    const distribution = strip.querySelector('.entry:last-child dd');
    const crossRef = element('a','typescript',distribution.textContent);
    crossRef.href = '#hq';
    crossRef.setAttribute('aria-label','See headquarters correspondence for '+r.id);
    distribution.replaceChildren(crossRef);
  }
  sheet.append(form,initial,strip);
}
