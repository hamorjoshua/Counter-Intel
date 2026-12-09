import { relayed } from './relayed.js';
import { extraWithin } from './dossiers-extra.js';
import { questions, pressure } from './personnel-copy.js';
// The first subject is the work the agent does. On the second, even a
// firsthand detail can be a poor guide to what someone else will decide.
const desks = {
  folio: ['Court papers', 'Bench decisions', 'volumes effects blacklists letters petition counsel'],
  rook: ['Pay accounts', 'River assignments', 'paychest auditor widow lampoil stores pilots'],
  seam: ['Household work', 'Residence decisions', 'dining allotment housekeeper clinic porter valises'],
  moth: ['Works orders', 'Appointments', 'furnace presses records examination-records foreman doctor'],
  linnet: ['Words in session', 'Delegation business', 'petitions visitor admission cuttings delegate radio'],
  wick: ['Carriage work', 'Staff and passengers', 'coach fitters prisonvan mailbags saloon surgeon'],
};

export function subjectGrades(id, initial = 'F') {
  const [primary, other] = desks[id];
  return { [primary]: initial, [other]: initial };
}

export function primarySubject(id) {
  return desks[id][0];
}

export function access(dossier) {
  const [near, far, ids] = desks[dossier.agentId];
  const within = ids.split(' ').includes(dossier.id) || extraWithin[dossier.agentId].includes(dossier.id);
  return { subject: within ? near : far, within };
}

export function sourceAccount(dossier, supports, kind) {
  if (kind === 'Relayed') return (dossier.relayed ?? relayed[dossier.id])[supports ? 0 : 1];
  return dossier.testimony[supports ? 'for' : 'against'];
}

const followups = {
  hearing: ['I read the third line back to the clerk before he took the list.', 'I typed the list before anyone sat down.'],
  effects: ['I remember the watch because of the photograph under the lid.', 'I saw the receipts at court. I was not there when the owners came.'],
  dining: ['I know that cloth by the darn at the western end.', 'I counted the covers before the guests arrived.'],
  furnace: ['I tried the oven circuit under load myself.', 'All I signed was the maintenance ticket. The order went through the counting house.'],
  coach: ['I put my thumb on the socket and could still feel the edge under the paint.', 'My shift ended before the shunter came for the coach.'],
  delegate: ['I read his title back to the chair before the secretary wrote it down.', 'I heard what the chair called him. I never saw him cast a vote.'],
  auditor: ['I can still give you the amount of the advance to the pfennig.', 'I was at the wicket when the money went out. I never sat in on the audit.'],
};

export function answerText(dossier, response, kind, firstSupports) {
  const words = questions[dossier.agentId];
  if (response === 'corrected') return words[4] + ' ' + sourceAccount(dossier, !firstSupports, kind);
  if (kind === 'Firsthand' && followups[dossier.id]) return followups[dossier.id][Number(response === 'qualified')];
  return words[(kind === 'Relayed' ? 2 : 0) + Number(response === 'qualified')];
}

export const signs = pressure;
