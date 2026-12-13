import { defineCity } from './pack.js';

// Keep preview IDs stable so a debug posting survives a reload.
export function previewCity({ id, epoch, station, districts, map, pins, agents, manual, investigation }) {
  const SECTORS = districts.map(([name, description], index) => ({
    id: id + '-sector-' + (index + 1),
    name, shortName: name, description,
  }));
  const AGENTS = agents.map(({ subjects, ...agent }, index) => ({
    id: id + '-agent-' + (index + 1), sectorId: SECTORS[index].id, ...agent,
  }));

  return defineCity({
    id, epoch, station, investigation,
    AGENTS, SECTORS, DOSSIERS: [],
    legacySubjects: ['District', 'Other offices'],
    desks: Object.fromEntries(AGENTS.map((agent, i) => [agent.id, [...agents[i].subjects, '']])),
    losses: Object.fromEntries(AGENTS.map(agent => [agent.id, [
      'Contact lost.', 'Contact lost.', 'The inquiry confirmed the referral.', 'The inquiry cleared the agent.',
    ]])),
    pressure: {}, cityLinks: {}, postingsByAgent: new Map(),
    manual: operations => operations.split('## The city and its districts')[0] +
      '## The city and its districts\n\n' + manual,
    art: {
      plan: map + '.webp', folded: map + '-folded.webp', title: map + '-title.webp',
      pins, foldedPins: pins, aspect: 3 / 2,
    },
  });
}
