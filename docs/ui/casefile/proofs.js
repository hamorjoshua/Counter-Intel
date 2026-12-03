import {element,mark,stamp} from '../../../src/casefile/paper.js';

export function appendProof({main,pages}) {
  const proofs = element('aside','proofs');
  proofs.setAttribute('aria-label','Case file specimen sheets');
  proofs.append(element('h2','divider-title','Station papers'));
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
