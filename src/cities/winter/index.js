import { previewCity } from '../preview.js';

export default previewCity({
  id: 'winter',
  epoch: Date.UTC(1951, 11, 31),
  map: 'kesselbrueck',
  pins: [[23, 49], [24, 16], [70, 19], [76, 49], [71, 80], [20, 78]],
  districts: [
    ['Badplatz', 'The queue for bread winds round the baths.'],
    ['Mühlbogen', 'The mill stands at the bend above the lake.'],
    ['Sonnenrain', 'The Grand Hotel Orangerie overlooks the ice.'],
    ['Eiswiese', 'The wheel at the winter fair turns above the skaters.'],
    ['Waschgrund', 'Sheets from the hotels hang outside the laundry.'],
    ['Satzhof', 'The tram runs past the printing works.'],
  ],
  codename: 'WINTER', bio: 'File pending.',
  station: {
    name: 'Kesselbrück', mapTitle: 'Kesselbrück', handover: 'the duty officer', service: 'Network',
    cover: 'Kesselbrück station',
    predecessor: 'A. Lowther',
    memo: 'Before I left, the underground network quoted a passage from one of our cables.',
    openingWire: 'CARROW STREET FOR KESSELBRÜCK. Station open for inspection. No reports received. CORAM.',
  },
  manual: 'Kesselbrück is a debug preview. Its six districts are awaiting their first reports.',
});
