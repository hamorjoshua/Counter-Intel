export function cityFor({ DOSSIERS, cityLinks, offices, receipts, destinationOffice, replacementCosts, officeFindings, arrived }) {
  // A paperwork trail can be followed from either office. The sign on an
  // assignment link affects its prior, not whether the two offices share work.
  const dossiers = new Map(DOSSIERS.map(d => [d.id, d]));
  const neighbors = new Map();
  for (const [id, [, other]] of Object.entries(cityLinks)) {
    if (!neighbors.has(id)) neighbors.set(id, new Set());
    if (!neighbors.has(other)) neighbors.set(other, new Set());
    neighbors.get(id).add(other);
    neighbors.get(other).add(id);
  }

  const routes = [];
  for (const [first, links] of neighbors) {
    for (const second of links) {
      routes.push([first, second]);
      for (const third of neighbors.get(second)) {
        if (dossiers.get(third).sectorId !== dossiers.get(first).sectorId) routes.push([first, second, third]);
      }
    }
  }

  function cityService(day) {
    return { nextDay: day + 4, active: null, started: 0, disrupted: 0, completed: 0, abandoned: 0 };
  }

  function validService(service, files) {
    const count = n => Number.isInteger(n) && n >= 0;
    if (![service.nextDay, service.completed, service.disrupted, service.started, service.abandoned].every(count)) return false;
    const op = service.active;
    if (service.started !== service.completed + service.disrupted + service.abandoned + Number(Boolean(op))) return false;
    if (op === null) return true;
    if (!op || !Array.isArray(op.route) || !routes.some(path => path.join('/') === op.route.join('/')) ||
        !count(op.since) || !Array.isArray(op.files) || op.files.length >= op.route.length) return false;
    const exists = id => files.some(f => f.id === id);
    return (op.pending === null || exists(op.pending)) && op.files.every(exists) &&
      (op.fallback === null || neighbors.get(op.route.at(-2)).has(op.fallback));
  }

  function nextStep(service) {
    const op = service.active;
    return op ? op.route[op.files.length] : null;
  }

  function beginPlan(service, day, random, eligible) {
    const choices = routes.filter(path => path.every(eligible));
    if (service.active || day < service.nextDay || !choices.length) return;
    const route = choices[Math.floor(random() * choices.length)];
    const sectors = route.map(id => dossiers.get(id).sectorId);
    const alternatives = [...neighbors.get(route.at(-2))].filter(id => id !== route.at(-1) && eligible(id) &&
      !sectors.slice(0, -1).includes(dossiers.get(id).sectorId));
    const fallback = alternatives.length ? alternatives[Math.floor(random() * alternatives.length)] : null;
    service.active = { route: [...route], files: [], fallback, pending: null, since: day };
    service.started++;
  }

  function closePlan(state, result) {
    const service = state.service;
    const op = service.active;
    const endpoint = offices[op.route.at(-1)];
    for (const id of op.files) {
      const file = state.files.find(f => f.id === id);
      const cost = replacementCosts[file.dossierId];
      let text;
      if (result === 'completed') {
        const person = state.network[dossiers.get(file.dossierId).agentId];
        if (file.petition) {
          file.harmFromTransfer = !file.harm;
          file.harm = true;
          const latest = person.facts[file.dossierId];
          if (latest?.id === file.id) latest.harm = true;
        }
        text = file.dossierId === op.route.at(-1) ? endpoint[1] :
          arrived[file.dossierId].replace('@', destinationOffice(op.route.at(-1)));
        if (file.petition) text = text.slice(0, -1) + ', and ' + cost + '.';
      } else if (result === 'disrupted') {
        text = officeFindings[file.dossierId][2];
      } else {
        text = officeFindings[file.dossierId][3];
      }
      (file.cityReturns ??= []).push({ day: state.day, text, exposed: result === 'completed' });
    }
    if (result === 'completed') {
      state.attention = Math.min(4, state.attention + 2);
      state.trust = Math.max(-10, state.trust - 2);
    }
    service[result]++;
    service.active = null;
    service.nextDay = state.day + 7;
  }

  function settleStep(state, file) {
    const op = state.service.active;
    op.pending = null;
    op.since = state.day;
    if (!file?.truth) {
      const retry = op.files.length === op.route.length - 1 && op.fallback;
      if (file) file.cityFinding = { day: state.day, text: retry ?
        officeFindings[file.dossierId][1] + ' The inquiry passed to ' + offices[retry][0] + '.' :
        officeFindings[file.dossierId][1] };
      if (retry) {
        op.route[op.files.length] = retry;
        op.fallback = null;
      } else closePlan(state, 'abandoned');
      return;
    }
    op.files.push(file.id);
    if (file.decision?.acted && file.decision.belief === 'credit') closePlan(state, 'disrupted');
    else if (op.files.length === op.route.length) closePlan(state, 'completed');
    else {
      const next = nextStep(state.service);
      const text = receipts[file.dossierId + '/' + next] ?? officeFindings[file.dossierId][0].replace('@', offices[next][0]);
      file.cityFinding = { day: state.day, text };
    }
  }

  // Older saves kept the wording of a return as it was received. Its destination
  // and date are still evidence, so retain both when rewording a printed form.
  function reviseFiledReturn(file) {
    const words = officeFindings[file.dossierId];
    if (!words) return;
    const trail = file.cityFinding;
    if (trail) {
      if (trail.text.startsWith('A duplicate receipt went to ')) {
        trail.text = words[0].replace('@', trail.text.slice('A duplicate receipt went to '.length, -1));
      } else if (trail.text.startsWith('The clerk returned the unsigned request and sent a copy to ')) {
        trail.text = words[1] + ' The inquiry passed to ' + trail.text.split('sent a copy to ')[1];
      } else if (trail.text.startsWith('The expected papers never arrived.')) trail.text = words[1];
    }
    for (const entry of file.cityReturns ?? []) {
      const old = entry.text;
      const destination = old.match(/^The receipt from (.+?) listed these papers among the enclosures\./);
      if (destination) entry.text = arrived[file.dossierId].replace('@', destination[1]);
      else if (old.startsWith('Headquarters intervened.')) entry.text = words[2];
      else if (old.startsWith('The local office closed the transfer file.')) entry.text = words[3];
      if (old.includes('The petitioner had to buy a certified replacement')) {
        const original = entry.text.split(' The petitioner had to buy')[0];
        entry.text = original.slice(0, -1) + ', and ' + replacementCosts[file.dossierId] + '.';
      }
    }
  }

  return { cityService, validService, nextStep, beginPlan, closePlan, settleStep, reviseFiledReturn };
}
