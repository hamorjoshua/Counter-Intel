import { previewCity } from '../preview.js';

export default previewCity({
  id: 'third',
  epoch: Date.UTC(1952, 2, 31),
  map: 'courlevin',
  pins: [[16, 46], [82, 46], [48, 45], [17, 16], [77, 17], [48, 15]],
  districts: [
    ['La Gare', 'The booking hall survived the air raid. The goods yard did not.'],
    ['Les Soies', 'Rain falls through the broken roof of the Vautrin Silk Works.'],
    ['Les Halles', 'Orsannais colours hang over the market. Army trucks cross the bridge below.'],
    ['Les Écoles', 'Families queue in the playground to claim their places on the roll.'],
    ['La Carrière', 'The quarrymen have opened a dispensary beside Saint-Loup.'],
    ['Les Vergers', 'Under the bluff the apricots are flowering. Families from the south bank sleep in the cooperative hall.'],
  ],
  codename: 'CONTACT', bio: 'Member of the local resistance.',
  station: {
    name: 'Courlevin', mapTitle: 'Courlevin', handover: 'the duty officer',
    service: 'Territorial Service', cover: 'Safe house',
    predecessor: 'Julian Marr',
    memo: 'The resistance brought six district files to the safe house. Each contains the name of a contact. We are waiting for their first reports.',
    openingWire: 'CARROW STREET FOR COURLEVIN. Take over the Bureau safe house at Maison Béraud. Establish which buildings the occupying army has taken over and where the tenants went. Check their names against the first roll. CORAM.',
  },
  manual: 'The Bureau runs this station from a safe house. The six agents belong to the local resistance, one in each district. They report on the occupying forces.\n\nCourlevin is a French-speaking town in Ehrenmark. Six weeks ago Orsanne bombed the railway and silk mill, shelled the southern approach and sent its army across the bridge. The occupiers are drawing up the electoral roll. Find out whose names are missing.',
});
