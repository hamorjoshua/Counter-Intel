import { defineCity } from '../pack.js';

// A debug posting exercises the full station lifecycle before the dossiers are written.
const SECTORS = Array.from({ length: 6 }, (_, index) => ({
  id: 'winter-sector-' + (index + 1),
  name: 'Winter district ' + (index + 1),
  shortName: 'District ' + (index + 1),
  description: 'Survey pending.',
}));
const AGENTS = SECTORS.map((sector, index) => ({
  id: 'winter-agent-' + (index + 1), sectorId: sector.id, codename: 'WINTER ' + (index + 1),
  access: sector.name, motive: 'Unknown', handler: 'Unassigned', bio: 'File pending.',
}));
const pins = [[22, 26], [50, 26], [78, 26], [22, 68], [50, 68], [78, 68]];

export default defineCity({
  id: 'winter',
  epoch: Date.UTC(1951, 11, 31),
  AGENTS, SECTORS, DOSSIERS: [],
  desks: Object.fromEntries(AGENTS.map(agent => [agent.id, ['District', 'Other offices', '']])),
  losses: Object.fromEntries(AGENTS.map(agent => [agent.id, [
    'Contact lost.', 'Contact lost.', 'The inquiry confirmed the referral.', 'The inquiry cleared the agent.',
  ]])),
  pressure: {}, cityLinks: {}, postingsByAgent: new Map(),
  station: {
    name: 'Winter', handover: 'the duty officer', adversary: 'the underground network', service: 'Network',
    cover: 'Winter station',
    openingWire: 'CARROW STREET FOR WINTER. Station open for inspection. No reports received. CORAM.',
  },
  manual: operations => operations.split('## The city and its districts')[0] +
    '## The city and its districts\n\nThe winter station is a debug preview. Its six districts are awaiting their first reports.',
  art: { pins, foldedPins: pins, aspect: 512 / 353 },
});
