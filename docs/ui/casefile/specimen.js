import firstDay from '../saves/day-1.json';
import {meetAgent, noteSuspect} from '../../../src/sim.js';
import {appendProof} from './proofs.js';

import {present,confirmAction as confirmReferral} from '../../../src/casefile/present.js';

const app = document.querySelector('#app');
app.stationFixture = {
  present, confirmReferral,
  saveKey: 'counterintel-casefile-specimen-v1',
  initialState() {
    const station = structuredClone(firstDay);
    station.savedAt = Date.now();
    return noteSuspect(meetAgent(station, 'folio', 'R-002'), 'folio');
  },
  appendProof,
};
if (!location.hash) history.replaceState(null, '', '#report/R-002');
await import('../../../src/app.js');
