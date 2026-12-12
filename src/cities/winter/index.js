import agents from './agents.js';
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
  agents,
  station: {
    name: 'Kesselbrück', mapTitle: 'Kesselbrück', handover: 'the duty officer', service: 'Sunday Committee',
    cover: 'Kesselbrück station',
    predecessor: 'Ruth Calder',
    memo: 'Pike has two counts of the families upstairs at the laundry. Both are signed. Read them before you decide how many loaves have gone missing.',
    openingWire: 'CARROW STREET FOR KESSELBRUECK. Take over Winter Relief claims at Badplatz 4. Find out how the Sunday Committee came by the January bread figures three days before the mayor. CORAM.',
  },
  manual: 'The Allied Winter Relief Mission pays for the public bakehouse. The Orangerie has a guarantee of fresh rolls every morning. One van carries both orders. The Sunday Committee, the local Marxist underground, publishes the accounts in The Seventh Day.',
});
