export function assignmentsFor({ related, recurring, reversals, cityLinks, relayed }) {
  function canRecur(dossier, facts) {
    return !facts[dossier.id] || recurring.has(dossier.id) || Object.hasOwn(reversals, dossier.id);
  }

  function assignment(files, facts, random, network = {}) {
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

  function dossierCopy(dossier, reversal) {
    if (!reversal) return dossier;
    const [claim, yes, no, forEntry, against, confirmed, contradicted] = reversals[dossier.id];
    return { ...dossier, claim, relayed: relayed[dossier.id + 'Back'], testimony: { for: yes, against: no },
      independent: { for: forEntry, against }, confirmed, contradicted };
  }

  return { canRecur, assignment, dossierCopy };
}
