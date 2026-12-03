// Strategy decisions, including the inquiry result, use the public desk.
import { newGame, stationView, advanceDay, assessReport, meetAgent, gradeAgent, noteSuspect, handleSuspect } from '../src/sim.js';

const strategies = ['Always wait', 'File at once', 'Meet constantly', 'Fair detective', 'Never act',
  'Hold everything', 'Send only when confident'];
const runs = 24;
const days = 120;

function suspect(desk) {
  const scores = [];
  for (const agent of desk.agents.filter(a => !a.loss)) {
    const records = desk.reports.filter(r => r.agentId === agent.id && r.outcome);
    const petitions = records.filter(r => r.petition);
    const routine = records.filter(r => !r.petition);
    if (petitions.length < 2 || routine.length < 3) continue;
    const errorRate = sample => (1 + sample.filter(r => r.supports !== r.outcome.truth).length) / (3 + sample.length);
    scores.push({ id: agent.id, score: errorRate(petitions) - errorRate(routine) });
  }
  scores.sort((a, b) => b.score - a.score);
  return scores[0]?.score >= .15 ? scores[0].id : null;
}

const results = [];
for (const strategy of strategies) {
  const totals = { petitions: 0, harms: 0, wrongCables: 0, expired: 0, lost: 0, confirmed: 0, cleared: 0 };
  const standings = [];
  for (let seed = 1; seed <= runs; seed++) {
    let state = newGame(0, seed);
    let referred = false;
    for (let day = 0; day < days; day++) {
      let desk = stationView(state);
      if (strategy === 'Meet constantly') {
        for (const agent of desk.agents.filter(a => a.canMeet)) state = meetAgent(state, agent.id);
        desk = stationView(state);
      }
      if (strategy === 'Fair detective' && !referred && day >= 60) {
        const id = suspect(desk);
        if (id) {
          state = handleSuspect(noteSuspect(state, id), id, 'refer');
          referred = true;
        }
      }
      for (const agent of desk.agents) {
        const { correct, total } = agent.record;
        const grade = total < 4 ? 'F' : correct / total >= .8 ? 'B' : 'C';
        state = gradeAgent(state, agent.id, grade);
      }
      desk = stationView(state);
      for (const file of desk.reports.filter(f => !f.decision)) {
        if (desk.day < file.opened + 2 && (strategy === 'Always wait' ||
          (!['File at once', 'Hold everything'].includes(strategy) && desk.day + 1 + file.reviewDays < file.eventDay))) continue;
        const supports = file.confidence > 75 ? true : file.confidence < 25 ? false : file.supports;
        const confident = file.confidence >= 75 || file.confidence <= 25;
        const hold = strategy === 'Hold everything' || (strategy === 'Send only when confident' && !confident);
        state = assessReport(state, file.id, supports ? 'credit' : 'doubt', hold ? 'hold' : 'send');
      }
      state = advanceDay(state);
    }
    const desk = stationView(state);
    standings.push(desk.hq.trust);
    totals.expired += desk.reports.filter(r => r.decision?.disposition === 'archive').length;
    totals.wrongCables += desk.hq.incorrect;
    totals.lost += desk.agents.filter(a => a.loss).length;
    totals.confirmed += desk.agents.filter(a => a.referral === 'confirmed').length;
    totals.cleared += desk.agents.filter(a => a.referral === 'cleared').length;
    totals.petitions += desk.reports.filter(r => r.petition && r.outcome).length;
    totals.harms += desk.reports.filter(r => r.outcome?.harm).length;
  }
  results.push({ strategy, ...totals, harmPct: (100 * totals.harms / totals.petitions).toFixed(1),
    trustMean: (standings.reduce((a, b) => a + b, 0) / runs).toFixed(1),
    trustRange: Math.min(...standings).toFixed(1) + ' to ' + Math.max(...standings).toFixed(1) });
}
console.log(`Totals over ${runs} shared seeds, ${days} days each. Trust is measured on the last day.`);
console.table(results);
