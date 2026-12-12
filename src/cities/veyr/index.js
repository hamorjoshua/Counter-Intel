import { defineCity } from '../pack.js';
import { AGENTS, DOSSIERS, SECTORS } from './content.js';
import * as accounts from './accounts.js';
import * as assignments from './assignments.js';
import * as city from './city.js';
import * as continuations from './continuations.js';
import * as events from './events.js';
import * as personnel from './personnel-copy.js';
import { petitions as petitionCopy, replacementCosts, officeFindings, arrived } from './finding-copy.js';
import { relayed } from './relayed.js';
import { surveillanceCopy } from './surveillance-copy.js';
import { watchLines } from './watch-copy.js';
import { extraWithin, extraWatchLines, extraSurveillance } from './dossiers-extra.js';

export default defineCity({
  id: 'veyr',
  epoch: Date.UTC(1951, 10, 18),
  AGENTS, DOSSIERS, SECTORS,
  ...accounts, ...assignments, ...city, ...continuations, ...events, ...personnel,
  petitionCopy, replacementCosts, officeFindings, arrived, relayed, extraWithin,
  watchLines: { ...watchLines, ...extraWatchLines },
  surveillanceCopy: { ...surveillanceCopy, ...extraSurveillance },
  successorFinding: id => id === 'seam' ? ' The inquiry found her son’s residence permit among the Directorate papers.' :
    ' The inquiry found Directorate pay vouchers in the agent’s name.',
  station: {
    name: 'Veyr', handover: 'Ward', service: 'Directorate',
    cover: 'Restitution Branch', mapTitle: 'City of Veyr', predecessor: 'A. Lowther',
    memo: 'Before I left, the Lesovian Directorate quoted a passage from one of our cables.',
    openingWire: 'CARROW STREET FOR VEYR. You take over the station today under Restitution Branch cover at Hallergasse 9. Ward, Reiss and Vale hand you six agents in Lesovian-run offices, and the Lesovian Directorate has turned one of them. CORAM.',
  },
  manual: operations => operations,
  art: {
    plan: 'veyr.webp', folded: 'veyr-folded.webp', title: 'veyr-title.webp', aspect: 512 / 353,
    pins: [[50, 48], [49, 13], [20, 33], [81, 32], [20, 75], [71, 79]],
    foldedPins: [[50, 48], [49, 18], [21, 35], [80, 34], [21, 71], [70, 74]],
  },
});
