export function accountsFor({ desks, extraWithin, questions, followups, relayed }) {
  function subjectGrades(id, initial = 'F') {
    const [primary, other] = desks[id];
    return { [primary]: initial, [other]: initial };
  }

  function primarySubject(id) {
    return desks[id][0];
  }

  function access(dossier) {
    const [near, far, ids] = desks[dossier.agentId];
    const within = ids.split(' ').includes(dossier.id) || (extraWithin[dossier.agentId] ?? []).includes(dossier.id);
    return { subject: within ? near : far, within };
  }

  function sourceAccount(dossier, supports, kind) {
    if (kind === 'Relayed') return (dossier.relayed ?? relayed[dossier.id])[supports ? 0 : 1];
    return dossier.testimony[supports ? 'for' : 'against'];
  }

  function answerText(dossier, response, kind, firstSupports) {
    const words = questions[dossier.agentId];
    if (response === 'corrected') return words[4] + ' ' + sourceAccount(dossier, !firstSupports, kind);
    if (kind === 'Firsthand' && followups[dossier.id]) return followups[dossier.id][Number(response === 'qualified')];
    return words[(kind === 'Relayed' ? 2 : 0) + Number(response === 'qualified')];
  }

  return { subjectGrades, primarySubject, access, sourceAccount, answerText };
}
