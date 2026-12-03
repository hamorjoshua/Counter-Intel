import {clearMarks} from './action-sheet.js';
import firstDay from '../saves/day-1.json';
import {meetAgent, noteSuspect} from '../../../src/sim.js';
import {present, confirmReferral} from './present.js';
import {appendProof} from './proofs.js';

const app = document.querySelector('#app');
app.stationPresentation = {
  saveKey: 'counterintel-casefile-specimen-v1',
  initialState() {
    clearMarks();
    const station = structuredClone(firstDay);
    station.savedAt = Date.now();
    return noteSuspect(meetAgent(station, 'folio', 'R-002'), 'folio');
  },
  render: present,
  confirmReferral,
  appendProof,
};
if (!location.hash) history.replaceState(null, '', '#report/R-002');
await import('../../../src/app.js');
