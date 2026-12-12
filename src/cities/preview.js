import { defineCity } from './pack.js';

// Keep preview IDs stable so a debug posting survives a reload.
export function previewCity({ id, epoch, station, district, codename, bio, manual }) {
  const SECTORS = Array.from({ length: 6 }, (_, index) => ({
    id: id + '-sector-' + (index + 1),
    name: district + ' ' + (index + 1),
    shortName: 'District ' + (index + 1),
    description: 'Survey pending.',
  }));
  const AGENTS = SECTORS.map((sector, index) => ({
    id: id + '-agent-' + (index + 1), sectorId: sector.id, codename: codename + ' ' + (index + 1),
    access: sector.name, motive: 'Unknown', handler: 'Unassigned', bio,
  }));
  const pins = [[22, 26], [50, 26], [78, 26], [22, 68], [50, 68], [78, 68]];

  return defineCity({
    id, epoch, station,
    AGENTS, SECTORS, DOSSIERS: [],
    desks: Object.fromEntries(AGENTS.map(agent => [agent.id, ['District', 'Other offices', '']])),
    losses: Object.fromEntries(AGENTS.map(agent => [agent.id, [
      'Contact lost.', 'Contact lost.', 'The inquiry confirmed the referral.', 'The inquiry cleared the agent.',
    ]])),
    pressure: {}, cityLinks: {}, postingsByAgent: new Map(),
    manual: operations => operations.split('## The city and its districts')[0] +
      '## The city and its districts\n\n' + manual,
    art: { pins, foldedPins: pins, aspect: 512 / 353 },
  });
}
