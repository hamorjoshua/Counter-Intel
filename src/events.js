export function eventsFor({ accounts, harmed, postingsByAgent }) {
  function eventCopy(file, dossier) {
    const p = postingsByAgent.get(dossier.agentId);
    const next = 1 - file.from;
    const personnel = dossier.topic === 'personnel';
    const assign = place => personnel ? 'was assigned to ' + place : 'was at ' + place;
    return {
      ...dossier, harmed: harmed[dossier.agentId][file.truth ? next : file.from], title: 'The ' + p.occasion,
      claim: 'For the ' + p.occasion + ' on day ' + file.eventDay + ', the ' + p.item + ' will ' +
        (personnel ? 'go to ' : 'move to ') + p.places[next] + '.',
      relayed: [accounts[dossier.agentId][next], accounts[dossier.agentId][file.from]],
      testimony: { for: p.testimony[next], against: p.testimony[file.from] }, origin: p.origin,
      independent: { for: p.readings[next], against: p.readings[file.from] },
      echo: 'The district clerk copied the entry from the ' + p.origin.toLowerCase() + '.',
      confirmed: 'The ' + p.item + ' ' + assign(p.places[next]) + '. The ' + p.witness + ' signed the change in the register.',
      contradicted: 'The ' + p.item + ' ' + assign(p.places[file.from]) + ' again. The ' + p.witness + ' entered the old assignment on the new sheet.',
    };
  }

  return { eventCopy };
}
