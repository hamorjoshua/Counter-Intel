// The first subject is the work the agent does. On the second, even a
// firsthand detail can be a poor guide to what someone else will decide.
const desks = {
  folio: ['Court papers', 'Bench decisions', 'volumes effects blacklists letters petition counsel', 'another typist',
    'I had the sheet on my desk. I read it again before it went upstairs.'],
  rook: ['Pay accounts', 'River assignments', 'paychest auditor widow lampoil stores pilots', 'the relief cashier',
    'I checked the entry against the counterfoil we keep at the quay.'],
  seam: ['Household work', 'Residence decisions', 'dining allotment housekeeper clinic porter valises', 'the afternoon maid',
    'I went through the linen room again when the housekeeper changed shifts.'],
  moth: ['Works orders', 'Appointments', 'furnace presses records examination-records foreman doctor', 'the other maintenance man',
    'I looked at the work ticket again. I kept my own half.'],
  linnet: ['Words in session', 'Delegation business', 'petitions visitor admission cuttings delegate radio', 'the relief interpreter',
    'I asked for the words a second time before I put my pencil down.'],
  wick: ['Carriage work', 'Staff and passengers', 'coach fitters prisonvan mailbags saloon surgeon', 'the other carriage examiner',
    'I went back to the same carriage before the foreman signed it out.'],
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
  const within = ids.split(' ').includes(dossier.id);
  return { subject: within ? near : far, within };
}

export function sourceAccount(dossier, supports, kind) {
  const line = dossier.testimony[supports ? 'for' : 'against'];
  return kind === 'Relayed' ? 'I had it from ' + desks[dossier.agentId][3] + '. Their words were “' + line + '”' : line;
}

export function answerText(dossier, response, kind, firstSupports) {
  const id = dossier.agentId;
  if (response === 'qualified') return kind === 'Relayed' ? 'That was how it was told to me. I never saw it myself.' :
    'I can answer for what I saw. I may have read too much into it.';
  if (response === 'corrected') {
    const revised = sourceAccount(dossier, !firstSupports, kind);
    return 'I gave you the wrong reading the first time. ' + revised;
  }
  return kind === 'Relayed' ? 'I asked ' + desks[id][3] + ' again. That is still their account.' : desks[id][4];
}

export const signs = {
  rook: ['He asked whether the fee could be paid before the rent fell due.', 'He counted out two tram fares before he put his pay away.'],
  wick: ['He brought his pension book. The entry for last month was still blank.', 'He asked whether the railway fund had written about his pension.'],
  seam: ['She asked if the residence office would keep her son’s papers overnight.', 'She had folded her son’s renewal notice into her pay envelope.'],
};
