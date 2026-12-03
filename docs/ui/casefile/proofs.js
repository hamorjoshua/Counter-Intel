import archive from '../saves/day-30-competent.json';
import {stationView} from '../../../src/sim.js';
import {element,mark,stamp,stockRoute} from '../../../src/casefile/present.js';

const returned = stationView(archive).reports.find(r => r.outcome && r.title !== 'Admission of counsel');

export function appendProof({main,pages,view,outcomeText}) {
  const proofs = element('aside','proofs');
  proofs.setAttribute('aria-label','Case file specimen sheets');
  proofs.append(element('h2','divider-title','Station papers'));
  const sample = (route, html, selector) => {
    const group = element('div','');
    group.innerHTML = html;
    stockRoute(group,route);
    const objects = group.querySelectorAll(selector);
    proofs.append(...objects);
  };
  const finding = element('div','');
  finding.innerHTML = outcomeText(returned);
  finding.firstChild.prepend(element('small','file-ref',returned.id+' · '+returned.title));
  const filed = element('section','return-file');
  filed.append(element('h3','',returned.id+' · '+returned.title),element('p','',returned.claim),finding.firstChild);
  proofs.append(filed);
  sample('station',pages.station(),':scope > [data-object]');
  const drawer = element('section','');
  drawer.innerHTML = pages.agents();
  stockRoute(drawer,'agents');
  const list = drawer.querySelector('.agent-list');
  proofs.append(list);
  sample('hq',pages.hq(),'[data-object="teleprinter"]');
  sample('reports',pages.reports(),'[data-object="register"]');
  sample('reference',pages.reference(),'[data-object="manual-page"]:first-of-type');
  const proof = element('section','stamp-sheet');
  mark(proof,'imprint-sheet');
  proof.append(element('h2','','File stamps'));
  for (const word of ['Confidential','File today','Awaiting decision','Filed','Not available','Too late','Credited','Doubted','Sent','Held','Confirmed','Contradicted']) proof.append(stamp(word));
  const pencil = element('span','pencil','doubt');
  proof.append(pencil);
  proofs.append(proof);
  const meeting = element('section','');
  meeting.innerHTML = pages.agent('folio');
  const unavailable = meeting.querySelector('[data-action="meet"]:disabled');
  if (unavailable) {
    const section = unavailable.closest('section');
    mark(section, 'meeting-field');
    proofs.append(section);
  }
  const blank = element('section','');
  blank.innerHTML = pages.hq();
  const empty = blank.querySelector('.queue-panel .empty-state');
  if (empty) {
    const section = empty.closest('section');
    mark(section,'empty-file');
    proofs.append(section);
  }
  main.append(proofs);
}
