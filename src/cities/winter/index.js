import { week } from './week.js';
import agents from './agents.js';
import { previewCity } from '../preview.js';

export default previewCity({
  id: 'winter', investigation: week,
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
    memo: 'Read the subscriptions from the fair. The printers at Satzhof post tram results in the window. Watch the Orangerie if you want to know who leaves with the subscriber list.',
    openingWire: 'CARROW STREET FOR KESSELBRUECK. Take over Winter Relief claims at Badplatz 4. Report on the strike vote and the threat to the January Fair. CORAM.',
  },
  manual: 'The Allied Winter Relief Mission pays for the public bakehouse. The Orangerie has a guarantee of fresh rolls every morning. One van carries both orders. The Sunday Committee, the local Marxist underground, publishes the accounts in The Seventh Day.',
});
