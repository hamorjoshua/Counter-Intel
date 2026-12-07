import { advanceDay, meetAgent } from '../src/sim.js';

// A fresh tasking reaches the station the next morning: meet, pass the night, and pick out that report.
export function meetFresh(state, id) {
  const met = meetAgent(state, id);
  if (met === state) return { state, file: null };
  const next = advanceDay(met);
  return { state: next, file: next.files.find(f => f.channel === 'meeting' && f.opened === next.day) ?? null };
}
