import { accountsFor } from '../accounts.js';
import { assignmentsFor } from '../assignments.js';
import { cityFor } from '../city.js';
import { eventsFor } from '../events.js';
import { watchFor } from '../watch-copy.js';

// Build the indexes and reporting rules once per pack, independent of the active save.
export function defineCity(data) {
  // A station under construction can have agents before it has any files.
  const content = {
    claims: {}, laterReadings: {}, thirdReading: {}, witnesses: {}, cases: {}, petitions: {},
    petitionCopy: {}, extraWithin: {}, followups: {}, relayed: {}, questions: {}, recurring: new Set(),
    related: {}, reversals: {}, offices: {}, receipts: {}, officeFindings: {}, arrived: {},
    replacementCosts: {}, accounts: {}, harmed: {}, surveillanceCopy: {}, watchLines: {},
    ...data,
  };
  return {
    ...content,
    ...accountsFor(content),
    ...assignmentsFor(content),
    ...cityFor(content),
    ...eventsFor(content),
    ...watchFor(content),
  };
}
