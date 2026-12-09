import { relayed } from './relayed.js';
import { cityLinks } from './city.js';
import { extraRelated } from './dossiers-extra.js';
// The related return bears on the next claim. A minus sign means confirmation
// of the related claim weighs against this one.
const related = {
  hearing: 'counsel', volumes: 'blacklists', petition: 'hearing', furniture: 'volumes', counsel: 'hearing',
  effects: 'volumes', columnist: 'blacklists', asylumjudge: 'petition', blacklists: 'volumes', letters: 'blacklists',
  pilots: 'board', paychest: 'auditor', board: 'pilots', stores: 'lampoil', widow: '-auditor',
  lampoil: 'stores', auditor: 'paychest', 'customs-witness': '-auditor', 'disputed-manifests': 'auditor', 'detention-barge': 'pilots',
  housekeeper: 'clinic', dining: '-clinic', family: 'porter', clinic: 'housekeeper', porter: '-housekeeper',
  allotment: '-clinic', laundress: 'housekeeper', lodger: 'laundress', valises: 'laundress', children: '-family',
  foreman: 'furnace', furnace: 'foreman', apprentice: 'foreman', presses: '-furnace', doctor: 'foreman',
  records: 'foreman', 'works-reader': 'foreman', 'council-secretary': '-foreman', 'censorship-proofs': 'works-reader', 'examination-records': 'doctor',
  delegate: 'visitor', petitions: 'admission', visitor: 'delegate', radio: 'delegate', admission: 'petitions',
  borderboard: 'visitor', refusal: 'delegate', pardon: 'petitions', cuttings: 'admission', lettersdesk: 'petitions',
  escort: '-fitters', saloon: 'fitters', driver: 'escort', coach: 'surgeon', fitters: '-escort',
  prisonvan: 'fitters', 'carriage-guard': 'driver', surgeon: 'coach', mailbags: 'escort', 'witness-coach': 'escort',
  ...extraRelated,
};

// Only a new sitting, shift, consignment or party can raise these questions
// again. A finding about a particular person's fate stays on the books.
const recurring = new Set(('hearing counsel effects letters pilots auditor lampoil dining allotment furnace apprentice ' +
  'delegate petitions radio cuttings escort coach fitters surgeon mailbags').split(' '));

export function canRecur(dossier, facts) {
  return !facts[dossier.id] || recurring.has(dossier.id) || Object.hasOwn(reversals, dossier.id);
}

export function assignment(files, facts, random, network = {}) {
  const available = files.filter(f => canRecur(f, facts));
  const visits = f => facts[f.id]?.count ?? 0;
  const least = Math.min(...available.map(visits));
  const choices = available.filter(f => visits(f) === least);
  const dossier = choices[Math.floor(random * choices.length)];
  const link = related[dossier.id];
  const inverse = link.startsWith('-');
  const neighbor = facts[inverse ? link.slice(1) : link];
  const own = facts[dossier.id];
  let prior = dossier.prior;
  if (neighbor) prior += neighbor.truth !== inverse ? 15 : -15;
  if (own) prior += own.truth ? 10 : -10;
  const [sector, other, sign = 1] = cityLinks[dossier.id] ?? [];
  const across = network[sector]?.facts[other];
  const sectorPrior = Math.min(95, Math.max(5, prior));
  if (across) prior += (across.truth ? 15 : -15) * sign;
  prior = Math.min(95, Math.max(5, prior));
  const reversal = Boolean(own?.truth && Object.hasOwn(reversals, dossier.id));
  if (reversal) prior = 100 - prior;
  return { dossier, prior, localPrior: reversal ? 100 - sectorPrior : sectorPrior, reversal, references: [own, neighbor, across].filter(Boolean).map(f => f.id) };
}

// The first line identifies the person relying on this particular report.
// The second line can follow either a bad cable or the family's unaided choice.
export const cases = {
  hearing: ['A prisoner’s sister needs to deliver his affidavit to the assessor.', 'His sister missed the assessor. The prisoner spent another week on remand.'],
  counsel: ['Two applicants need to know whether to give their papers to Ardesian counsel.', 'The applicants failed to lodge their papers before the hearing closed.'],
  effects: ['A widow needs to collect her husband’s watch.', 'The widow spent her fare on a journey to the wrong counter.'],
  paychest: ['A deckhand needs his wages before the relief office closes.', 'The deckhand missed the payment. His children went a week without their allowance.'],
  auditor: ['A former prisoner has one morning off work to show the auditor his receipts.', 'The former prisoner missed the auditor and lost another shift to settle the account.'],
  pilots: ['A pilot’s widow needs the crew to witness her allowance claim.', 'The widow missed the crew change. Her rent fell due before the claim was heard.'],
  dining: ['A former tenant hopes to put her lodging claim before the commissioners at lunch.', 'The tenant waited at the wrong house. The commissioners left without hearing her claim.'],
  allotment: ['A witness needs her travel allowance from the lodging clerk.', 'The witness missed the clerk and paid for her own bed that night.'],
  children: ['An aunt needs to deliver residence papers before her nieces leave.', 'Their aunt missed the handover. The girls spent the night without their residence papers.'],
  apprentice: ['An apprentice’s mother needs the office taking his indenture to sign for his tools.', 'The office closed before his mother arrived. He borrowed tools for his first shift.'],
  doctor: ['A fitter needs the examining doctor to sign his appeal against discharge.', 'The fitter missed the doctor. The paymaster struck him off the shift.'],
  furnace: ['A grinder needs the office issuing the glass order to certify his hours.', 'The grinder missed the pay clerk and went home without his wages.'],
  petitions: ['A father needs to put a correction beside his daughter’s petition.', 'The father missed the clerk. His daughter’s petition went forward under the wrong name.'],
  borderboard: ['A mother has leave to give evidence about her missing son.', 'The delegates closed her son’s file before she reached the hearing.'],
  pardon: ['The announcer’s sister must deliver his discharge papers to the office hearing his case.', 'His sister arrived after the list closed. She took the discharge papers home.'],
  escort: ['A family needs the person signing the platform receipt to accept release papers.', 'The family missed the handover. Their father spent the night in the receiving compound.'],
  coach: ['A daughter wants to meet the hospital party with her mother’s medicine.', 'The daughter missed the hospital party. Her mother went a night without her medicine.'],
  surgeon: ['A stretcher bearer needs the surgeon to certify his injury.', 'The bearer missed the surgeon and lost his first week of injury pay.'],
};

// A transfer can be proposed again once custody goes back. While it is in
// force, the report concerns its reversal and has its own witnesses and return.
const reversals = {
  volumes: ['The Central Registry will return the remand books to the court.',
    'I typed receipts for six bound volumes. The court librarian left room for a seventh.', 'Brandhof sent us three extracts. I had to type the requests for the rest.',
    'The court binder reserved a trolley for the volumes.', 'The Brandhof binder ordered new straps for the volumes.',
    'The court librarian signed for the books. Counsel consulted them that afternoon.', 'The Brandhof registrar kept the books. Counsel waited for a certified extract.'],
  paychest: ['The waterfront branch will resume payment of quay wages.',
    'The branch sent me a key to the cash drawer again.', 'I drew my change on the inland cashier’s account.',
    'The bank reserved small notes for the waterfront counter.', 'The bank sent the wage packets inland.',
    'The branch paid the quay shift. Nine dockhands drew wages on their way home.', 'The inland clerk paid the shift. The men with river passes sent someone for their wages.'],
  clinic: ['The officers’ sick ward will leave the villa and return to the command hospital.',
    'The hospital sent its own cart for the red-darned linen.', 'I laid clean draw sheets in all six villa rooms.',
    'The supplier booked a collection at the villa.', 'The supplier issued fresh cylinders to the villa nurse.',
    'The nurses took their patients back to the hospital. The villa porter gave two tenants their keys.', 'The nurses kept the ward at the villa. Two tenants renewed their lodging for a month.'],
  records: ['The industrial personnel files will return to the administration offices.',
    'I took the reading lamps off the registry desks. The packing men wanted the tops clear.', 'I fitted a second lamp for the file clerk. She had another reader coming.',
    'The furniture pool sent crates to the factory registry.', 'The furniture pool extended the loan of the registry cabinets.',
    'The clerks took the files back to the offices. Former workers collected their certificates there.', 'The registry stayed at the works. A fitter came to the counting house for his service papers.'],
  borderboard: ['The commissioners will bring the next boundary session back to the hill.',
    'I read the hill address back to the secretary before he signed the notice.', 'The launch master asked how many interpreters to enter on his return.',
    'The drivers booked cars for the hill road.', 'The launch crew booked return fares for the commissioners.',
    'The commissioners sat on the hill. The ushers admitted the families from the institute steps.', 'The commission sat at river headquarters. The ushers took the witness list across by launch.'],
  prisonvan: ['The Lesovian command will withdraw van seventeen from the shared carriage pool.',
    'I took the pool plate off the door. The Lesovian storeman signed for the screws.', 'The Ardesian-side examiner initialled my repair sheet beside the pool number.',
    'The pool office entered a withdrawal against van seventeen.', 'The pool office renewed the joint inspection booking.',
    'The Lesovian crew collected the van. The Ardesian-side examiner struck it from his inspection list.', 'The van stayed in the shared pool. Both examiners signed the brake sheet.'],
};

export function dossierCopy(dossier, reversal) {
  if (!reversal) return dossier;
  const [claim, yes, no, forEntry, against, confirmed, contradicted] = reversals[dossier.id];
  return { ...dossier, claim, relayed: relayed[dossier.id + 'Back'], testimony: { for: yes, against: no },
    independent: { for: forEntry, against }, confirmed, contradicted };
}
