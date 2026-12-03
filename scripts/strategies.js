// Strategy decisions, including the inquiry result, use the public desk.
import { newGame, stationView, advanceDay, assessReport, meetAgent, gradeAgent, noteSuspect, handleSuspect } from '../src/sim.js';

const strategies = ['Always wait', 'File at once', 'Meet constantly', 'Fair detective', 'Never act',
  'Hold everything', 'Send only when confident', 'Read the source', 'Question at meetings', 'Take fresh reports', 'Watch for pressure'];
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

// This is the simulated player's estimate. The station never assigns odds
// to a person's words. A repeat account revises a reading only once.
function readSource(file, agent) {
  const close = file.subject === agent.primarySubject;
  const direct = file.kind === 'Firsthand';
  const experience = agent.record.subjects[file.subject]?.[file.kind];
  const starting = direct ? (close ? .94 : .72) : .54;
  let reliability = (starting * 8 + (experience?.correct ?? 0)) / (8 + (experience?.total ?? 0));
  if (file.answer?.response === 'qualified') reliability = .5 + (reliability - .5) / 2;
  if (file.answer?.response === 'corrected') reliability = Math.max(reliability, .78);
  const supports = file.answer?.supports ?? file.supports;
  const weight = reliability / (1 - reliability);
  return file.confidence / (100 - file.confidence) * (supports ? weight : 1 / weight) >= 1;
}

function pressureSuspect(desk, since) {
  const candidates = [];
  for (const agent of desk.agents.filter(a => !a.loss)) {
    const files = desk.reports.filter(r => r.agentId === agent.id && r.opened > since);
    const signs = files.filter(r => r.remark || r.answer?.remark).length;
    const petitions = files.filter(r => r.petition && r.outcome);
    const routine = files.filter(r => !r.petition && r.outcome);
    const rate = group => (1 + group.filter(r => r.supports !== r.outcome.truth).length) / (3 + group.length);
    const excess = rate(petitions) - rate(routine);
    if (signs >= 2 && petitions.length >= 2 && routine.length >= 2 && excess > .18) {
      candidates.push({ id: agent.id, score: excess });
    }
  }
  return candidates.sort((a, b) => b.score - a.score)[0]?.id;
}

const results = [];
for (const strategy of strategies) {
  const totals = { petitions: 0, harms: 0, wrongCables: 0, expired: 0, lost: 0, confirmed: 0, cleared: 0 };
  const standings = [];
  for (let seed = 1; seed <= runs; seed++) {
    let state = newGame(0, seed);
    let lastReferral = 0;
    const reads = ['Read the source', 'Question at meetings', 'Take fresh reports', 'Watch for pressure'].includes(strategy);
    for (let day = 0; day < days; day++) {
      let desk = stationView(state);
      if (strategy === 'Meet constantly') {
        for (const agent of desk.agents.filter(a => a.canMeet)) state = meetAgent(state, agent.id);
        desk = stationView(state);
      }
      if (['Question at meetings', 'Take fresh reports'].includes(strategy) && day % 8 === 0) {
        const candidates = desk.reports.filter(f => !f.decision && !f.answer && f.petition &&
          desk.agents.some(a => a.id === f.agentId && a.canMeet && a.canQuestion));
        // Give the disputed account the first available appointment.
        const file = candidates.find(f => f.evidence.length && f.supports !== (f.confidence >= 50)) ?? candidates[0];
        if (file) state = meetAgent(state, file.agentId, strategy === 'Question at meetings' ? file.id : null);
        desk = stationView(state);
      }
      if (['Fair detective', 'Watch for pressure'].includes(strategy) && day >= 60) {
        const inquiryConfirmed = desk.agents.some(a => a.referral === 'confirmed');
        const id = !lastReferral ? suspect(desk) :
          strategy === 'Watch for pressure' && inquiryConfirmed ? pressureSuspect(desk, lastReferral) : null;
        if (id) {
          state = handleSuspect(noteSuspect(state, id), id, 'refer');
          lastReferral = desk.day;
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
        const supports = reads ? readSource(file, desk.agents.find(a => a.id === file.agentId)) : file.confidence > 75 ? true : file.confidence < 25 ? false : file.supports;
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
