// All choices and measurements go through the same desk the player sees.
import { newGame, stationView, advanceDay, assessReport, meetAgent, noteSuspect, handleSuspect } from '../src/sim.js';

const strategies = ['Always wait', 'File at once', 'Meet constantly', 'First statistical suspect', 'Never act'];
const runs = 12;
const days = 120;
const results = [];
for (const strategy of strategies) {
  const totals = { archived: 0, wrongCables: 0, lost: 0, innocentReferrals: 0, casesLost: 0, casesReopened: 0 };
  for (let seed = 1; seed <= runs; seed++) {
    let state = newGame(0, seed);
    let referred = false;
    for (let day = 0; day < days; day++) {
      let desk = stationView(state);
      if (strategy === 'Meet constantly') {
        for (const agent of desk.agents.filter(a => a.canMeet)) state = meetAgent(state, agent.id);
        desk = stationView(state);
      }
      if (strategy === 'First statistical suspect' && !referred) {
        const suspect = desk.agents.filter(a => a.record.total >= 2 && a.record.correct < a.record.total)
          .sort((a, b) => a.record.correct / a.record.total - b.record.correct / b.record.total)[0];
        if (suspect) {
          state = handleSuspect(noteSuspect(state, suspect.id), suspect.id, 'refer');
          referred = true;
        }
      }
      for (const file of desk.reports.filter(f => !f.decision)) {
        const untilLiaison = desk.day < file.opened + 2;
        if (untilLiaison && (strategy === 'Always wait' ||
          (strategy !== 'File at once' && desk.day + 1 < file.eventDay))) continue;
        const supports = file.confidence > 75 ? true : file.confidence < 25 ? false : file.supports;
        state = assessReport(state, file.id, supports ? 'credit' : 'doubt', 'send');
      }
      state = advanceDay(state);
    }
    const desk = stationView(state);
    totals.archived += desk.reports.filter(r => r.decision?.disposition === 'archive').length;
    totals.wrongCables += desk.hq.incorrect;
    totals.lost += desk.agents.filter(a => a.loss).length;
    totals.innocentReferrals += desk.agents.filter(a => a.loss?.includes('employer dismissed')).length;
    totals.casesLost += desk.reports.filter(r => r.outcome?.harm).length;
    totals.casesReopened += desk.reports.filter(r => r.renewed).length;
  }
  results.push({ strategy, ...totals });
}
console.log(`Totals over ${runs} shared seeds, ${days} days each.`);
console.table(results);
console.log([
  'Always wait leaves short-notice events in the archive.',
  'Filing on receipt commits the desk before later independent returns arrive.',
  'Frequent meetings reduce the number of sources left to report.',
  'An early referral costs a sector even when the inquiry clears the source.',
  'Without intervention, a source can send families back to the wrong desk on successive dates.',
].join('\n'));
