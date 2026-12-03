import {element, stamp} from './paper.js';
import {dateOf} from '../filing-deadline.js';

// F is both a valid pencil entry and the simulation's initial standing grade.
// Store that distinction with the posting, including a snapshot at filing.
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
export function fillAction(sheet, main, r, fields) {
  const d = r.decision;
  const form = element('form','decision-form');
  Object.assign(form.dataset,{form:'decision',report:r.id});
  const blank = main.querySelector('form[data-form="decision"]');
  const filedKey = [r.id,r.opened,r.title].join('/');
  const hasMark = d ? r.sourceGrade !== 'F' || mark(filedKey) === 'F' :
    hasGrade(r.agentId,r.subject,r.sourceGrade);
  const letter = hasMark ? r.sourceGrade : null;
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
    const radio = choice(grades,'grade-choice','grade',value,value,d?.disposition !== 'archive' && value === letter);
    const option = blank?.querySelector('option[value="'+value+'"]');
    radio.setAttribute('aria-label',option?.textContent || 'Source grade '+value);
    Object.assign(radio.dataset,{gradeAgent:r.agentId,subject:r.subject});
    radio.onchange = () => recordGrade(radio);
  }
  const disposal = group('Disposal','disposal-boxes');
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
    disposal.append(button);
  }
  form.onsubmit = () => mark(filedKey,form.querySelector('input[name=grade]:checked')?.value || 'blank');
  const initial = element('div','initial-line');
  initial.append(element('span','','Head of station · initials and date'),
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
