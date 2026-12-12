import { previewCity } from '../preview.js';

export default previewCity({
  id: 'third',
  epoch: Date.UTC(1952, 2, 31), // Preview calendar only. The war chronology is undecided.
  district: 'Quartier', codename: 'CONTACT', bio: 'Member of the local resistance.',
  station: {
    name: 'Occupied Town', mapTitle: 'The occupied town', handover: 'the duty officer',
    service: 'Enemy', cover: 'Safe house',
    predecessor: 'Outgoing head of station',
    memo: 'The resistance brought six district files to the safe house. Each contains the name of a contact. We are waiting for their first reports.',
    openingWire: 'CARROW STREET FOR OCCUPIED TOWN. Take charge of the Bureau safe house. Work with the resistance to get reports out of town. CORAM.',
  },
  manual: 'The Bureau runs this station from a safe house. The six agents belong to the local resistance, one in each district. They report on the occupying forces.\n\nThe townspeople speak French. Shelling and air raids left much of the town in ruins before the occupation.',
});
