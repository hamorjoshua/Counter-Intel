import { previewCity } from '../preview.js';

export default previewCity({
  id: 'winter',
  epoch: Date.UTC(1951, 11, 31),
  district: 'Winter district', codename: 'WINTER', bio: 'File pending.',
  station: {
    name: 'Winter', mapTitle: 'City of Winter', handover: 'the duty officer', service: 'Network',
    cover: 'Winter station',
    predecessor: 'A. Lowther',
    memo: 'Before I left, the underground network quoted a passage from one of our cables.',
    openingWire: 'CARROW STREET FOR WINTER. Station open for inspection. No reports received. CORAM.',
  },
  manual: 'The winter station is a debug preview. Its six districts are awaiting their first reports.',
});
