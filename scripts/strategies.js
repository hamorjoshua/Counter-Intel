// Strategy decisions, including the inquiry result, use the public desk.
import { newGame, stationView, advanceDay, assessReport, meetAgent, gradeAgent, gradeCredit, noteSuspect, handleSuspect } from '../src/sim.js';

const informationStrategies = ['Documents alone', 'Read the desk', 'Wait for liaison', 'Question without papers', 'Question selectively', 'Question constantly'];
const strategies = process.env.INFORMATION_RUN === '1' ? informationStrategies : ['Always wait', 'File at once', 'Meet constantly', 'Fair detective', 'Never act',
  'Hold everything', 'Send only when confident', 'Read the source', 'Question at meetings', 'Take fresh reports', 'Watch for pressure',
  'Everyone A', 'Everyone F', 'Grade once', 'Regrade each file', 'Grade once with suspicion', 'Two firsthand errors', 'Two firsthand errors (all A)', 'Sector desk', 'Read across sectors', 'Cross-checking detective', ...informationStrategies];
const runs = 24;
const firstSeed = Number(process.env.FIRST_SEED ?? 1);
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
function readingOdds(file, agent) {
  const close = file.subject === agent.primarySubject;
  const direct = file.kind === 'Firsthand';
  const experience = agent.record.subjects[file.subject]?.[file.kind];
  const starting = direct ? (close ? .87 : .71) : .54;
  const reliability = (starting * 8 + (experience?.correct ?? 0)) / (8 + (experience?.total ?? 0));
  let weight = reliability / (1 - reliability);
  // Revise the weight of the original account. Even a correction can be
  // outweighed by a strong record or by an independent enclosure.
  if (file.answer?.response === 'confirmed') weight *= 3;
  if (file.answer?.response === 'qualified') weight *= .75;
  if (file.answer?.response === 'corrected') weight /= 4;
  return file.supports ? weight : 1 / weight;
}

function sourceOdds(file, agent, desk, across, localOnly) {
  let odds = file.confidence / (100 - file.confidence) * readingOdds(file, agent);
  if (localOnly) {
    odds *= (file.localPrior / (100 - file.localPrior)) / (file.prior / (100 - file.prior));
  }
  if (across && file.peer) odds *= readingOdds(file.peer, desk.agents.find(a => a.id === file.peer.agentId));
  return odds;
}

function crossSuspect(desk) {
  const scores = [];
  for (const agent of desk.agents.filter(a => !a.loss)) {
    const pairs = desk.reports.filter(r => r.peer && r.outcome && r.peer.supports !== r.supports &&
      (r.agentId === agent.id || r.peer.agentId === agent.id));
    const wrong = pairs.filter(r => (r.agentId === agent.id ? r.supports : r.peer.supports) !== r.outcome.truth).length;
    if (wrong >= 2) scores.push({ id: agent.id, score: (wrong + 1) / (pairs.length + 3) });
  }
  return scores.sort((a,b) => b.score - a.score)[0]?.id;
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

function recordGrade(agent, subject) {
  const counts = Object.values(agent.record.subjects[subject] ?? {});
  const n = counts.reduce((sum, count) => sum + count.total, 0);
  if (n < 3) return 'F';
  const right = counts.reduce((sum, count) => sum + count.correct, 0);
  const starting = agent.primarySubject === subject ? .82 : .55;
  const rate = (right + 6 * starting) / (n + 6);
  return rate >= .9 ? 'A' : rate >= .75 ? 'B' : rate >= .58 ? 'C' : rate >= .4 ? 'D' : 'E';
}

function warningSubject(desk) {
  const pressure = pressureSuspect(desk, 0);
  const id = pressure ?? suspect(desk);
  if (!id) return null;
  const agent = desk.agents.find(a => a.id === id);
  const disputed = desk.reports.find(r => r.agentId === id && r.petition && r.outcome &&
    r.supports !== r.outcome.truth && (pressure || (r.kind === 'Firsthand' && r.subject === agent.primarySubject)));
  if (!disputed || !'ABC'.includes(agent.grades[disputed.subject])) return null;
  return { id, subject: disputed.subject };
}

const paired = new Map();
const verified = [];
const warningReturns = { contradicted: 0, borneOut: 0, extraTrustOnContradictions: 0 };
const results = [];
for (const strategy of strategies) {
  const totals = { petitions: 0, harms: 0, wrongCables: 0, expired: 0, lost: 0, confirmed: 0, cleared: 0, started: 0, disrupted: 0, completed: 0, abandoned: 0 };
  const information = { correct: 0, settled: 0, actionable: 0, questioned: 0, answerCorrect: 0, overruled: 0, overrideCorrect: 0, improved: 0, worsened: 0 };
  const comparesInformation = informationStrategies.includes(strategy);
  const withoutPapers = strategy === 'Question without papers';
  const standings = [];
  const shapesPerGame = [];
  for (let seed = firstSeed; seed < firstSeed + runs; seed++) {
    let state = newGame(0, seed);
    const shapes = new Set();
    const lastVisit = new Map();
    const revisions = new Map();
    let lastReferral = 0;
    let warning = null;
    const across = (comparesInformation && strategy !== 'Documents alone') || ['Read across sectors', 'Cross-checking detective'].includes(strategy);
    const reads = across || strategy === 'Sector desk' || ['Read the source', 'Question at meetings', 'Take fresh reports', 'Watch for pressure', 'Everyone A', 'Everyone F',
      'Grade once', 'Regrade each file', 'Grade once with suspicion', 'Two firsthand errors', 'Two firsthand errors (all A)'].includes(strategy);
    for (let day = 0; day < days; day++) {
      let desk = stationView(state);
      if (withoutPapers || strategy === 'Question selectively' || strategy === 'Question constantly') {
        const reckless = strategy === 'Question constantly';
        for (const agent of desk.agents.filter(a => a.canQuestion)) {
          if (!reckless && desk.day - (lastVisit.get(agent.id) ?? -Infinity) <= 6) continue;
          const files = desk.reports.filter(f => f.agentId === agent.id && !f.decision && !f.answer);
          const candidates = files.map(file => ({
            file, odds: withoutPapers ? readingOdds(file, agent) : sourceOdds(file, agent, desk, true, false)
          })).sort((a, b) => Math.abs(Math.log(a.odds)) - Math.abs(Math.log(b.odds)));
          // Wait for free evidence until HQ needs the filing today. Visit
          // only if an answer could plausibly reverse the balance.
          const choice = candidates.find(({ file, odds }) => reckless || (
            !file.warning && desk.day + file.reviewDays === file.eventDay - 1 &&
            odds > 1 / 3 && odds < 3));
          if (!choice) continue;
          state = meetAgent(state, agent.id, choice.file.id);
          lastVisit.set(agent.id, desk.day);
        }
        desk = stationView(state);
      }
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
      if (strategy === 'Cross-checking detective' && !lastReferral && day >= 60) {
        const id = crossSuspect(desk);
        if (id) {
          state = handleSuspect(noteSuspect(state, id), id, 'refer');
          lastReferral = desk.day;
        }
      }
      if (strategy.startsWith('Two firsthand errors')) {
        for (const agent of desk.agents.filter(a => !a.loss)) {
          const count = agent.record.subjects[agent.primarySubject]?.Firsthand;
          if (count && count.total - count.correct >= 2) {
            state = handleSuspect(noteSuspect(state, agent.id), agent.id, 'refer');
          }
        }
      }
      if (strategy === 'Grade once with suspicion' && !warning) warning = warningSubject(desk);
      for (const agent of desk.agents) {
        for (const [subject, current] of Object.entries(agent.grades)) {
          let grade;
          if (strategy === 'Everyone A' || strategy === 'Two firsthand errors (all A)') grade = 'A';
          else if (strategy === 'Everyone F') grade = 'F';
          else if (strategy.startsWith('Grade once')) {
            grade = current === 'F' ? recordGrade(agent, subject) : current;
            if (warning?.id === agent.id && warning.subject === subject) {
              if (!warning.day) {
                warning.day = desk.day;
                warning.original = grade;
                grade = 'ABCDE'['ABCDE'.indexOf(grade) + 1];
              } else if (!warning.closed) {
                const returns = desk.reports.filter(f => f.agentId === agent.id && f.subject === subject &&
                  f.decision?.disposition === 'send' && f.decision.day >= warning.day && f.outcome);
                if (returns.length >= 2 && returns.slice(0, 2).every(f => f.supports === f.outcome.truth)) {
                  grade = warning.original;
                  warning.closed = true;
                }
              }
            }
          } else if (strategy === 'Regrade each file') continue;
          else {
            const { correct, total } = agent.record;
            grade = total < 4 ? 'F' : correct / total >= .8 ? 'B' : 'C';
          }
          state = gradeAgent(state, agent.id, subject, grade);
        }
      }
      desk = stationView(state);
      for (const file of desk.reports.filter(f => !f.decision && strategy !== 'Never act')) {
        const agent = desk.agents.find(a => a.id === file.agentId);
        const candidate = strategy === 'Regrade each file' ?
          gradeAgent(state, agent.id, file.subject, recordGrade(agent, file.subject)) : state;
        const reviewDays = candidate === state ? file.reviewDays :
          stationView(candidate).reports.find(r => r.id === file.id).reviewDays;
        if (desk.day < file.opened + 2 && (strategy === 'Always wait' || strategy === 'Wait for liaison' ||
          (!['File at once', 'Hold everything'].includes(strategy) && desk.day + 1 + reviewDays < file.eventDay))) continue;
        let supports = file.supports;
        if (strategy === 'Documents alone') supports = file.confidence >= 50;
        else if (withoutPapers) supports = readingOdds(file, agent) >= 1;
        else if (reads) supports = sourceOdds(file, agent, desk, across, strategy === 'Sector desk') >= 1;
        else if (file.confidence > 75 || file.confidence < 25) supports = file.confidence > 75;
        if (file.answer && comparesInformation) {
          const original = { ...file, answer: null };
          const originalOdds = withoutPapers ? readingOdds(original, agent) : sourceOdds(original, agent, desk, across, false);
          if ((originalOdds >= 1) !== supports) revisions.set(file.id, supports);
        }
        const confident = file.confidence >= 75 || file.confidence <= 25;
        const hold = strategy === 'Hold everything' || (strategy === 'Send only when confident' && !confident);
        state = assessReport(candidate, file.id, supports ? 'credit' : 'doubt', hold ? 'hold' : 'send');
      }
      const starts = state.service.started;
      state = advanceDay(state);
      if (state.service.started > starts) shapes.add(state.service.active.route.join('/'));
    }
    const desk = stationView(state);
    shapesPerGame.push(shapes.size);
    if (process.env.SHOW_SHAPES === '1') console.log(strategy, 'seed', seed, 'launch routes', [...shapes]);
    information.correct += desk.hq.correct;
    information.settled += desk.hq.correct + desk.hq.incorrect;
    for (const file of desk.reports.filter(f => f.outcome)) {
      if (file.decision?.acted && (file.decision.belief === 'credit') === file.outcome.truth) information.actionable++;
      if (file.answer && file.decision?.disposition === 'send') {
        information.questioned++;
        if (file.answer.supports === file.outcome.truth) information.answerCorrect++;
        const verdict = file.decision.belief === 'credit';
        if (verdict !== file.answer.supports) {
          information.overruled++;
          if (verdict === file.outcome.truth) information.overrideCorrect++;
        }
      }
      if (revisions.has(file.id)) {
        if (revisions.get(file.id) === file.outcome.truth) information.improved++;
        else information.worsened++;
      }
    }
    totals.started += state.service.started;
    totals.abandoned += state.service.abandoned;
    totals.disrupted += state.service.disrupted;
    totals.completed += state.service.completed;
    standings.push(desk.hq.trust);
    const harms = desk.reports.filter(f => f.outcome?.harm).length;
    if (strategy === 'Grade once') paired.set(seed, { trust: desk.hq.trust, harms });
    if (warning?.day) {
      for (const f of desk.reports.filter(f => f.agentId === warning.id && f.subject === warning.subject &&
        f.outcome && f.decision.disposition === 'send' && f.decision.day >= warning.day &&
        f.decision.sourceGrade !== warning.original)) {
        if (f.supports === f.outcome.truth) warningReturns.borneOut++;
        else {
          warningReturns.contradicted++;
          warningReturns.extraTrustOnContradictions += f.decision.gradeAdjustment - gradeCredit(warning.original, false);
        }
      }
    }
    // Identity is used only for retrospective evaluation of a paired run.
    if (strategy === 'Grade once with suspicion' && warning?.id === state.doubleAgent) {
      const baseline = paired.get(seed);
      verified.push({ seed, trustDelta: Number((desk.hq.trust - baseline.trust).toFixed(2)), harmsDelta: harms - baseline.harms });
    }
    totals.expired += desk.reports.filter(r => r.decision?.disposition === 'archive').length;
    totals.wrongCables += desk.hq.incorrect;
    totals.lost += desk.agents.filter(a => a.loss).length;
    totals.confirmed += desk.agents.filter(a => a.referral === 'confirmed').length;
    totals.cleared += desk.agents.filter(a => a.referral === 'cleared').length;
    totals.petitions += desk.reports.filter(r => r.petition && r.outcome).length;
    totals.harms += desk.reports.filter(r => r.outcome?.harm).length;
  }
  const resolved = totals.disrupted + totals.completed + totals.abandoned;
  results.push({ strategy, ...totals,
    ...(comparesInformation && { ...information,
      cableAccuracy: (100 * information.correct / information.settled).toFixed(1) }),
    shapesMean: (shapesPerGame.reduce((sum, count) => sum + count, 0) / runs).toFixed(2),
    shapesRange: Math.min(...shapesPerGame) + '–' + Math.max(...shapesPerGame),
    disruptionPct: (100 * totals.disrupted / resolved).toFixed(1), harmPct: (100 * totals.harms / totals.petitions).toFixed(1),
    trustMean: (standings.reduce((a, b) => a + b, 0) / runs).toFixed(1),
    trustRange: Math.min(...standings).toFixed(1) + ' to ' + Math.max(...standings).toFixed(1) });
}
console.log(`Totals over shared seeds ${firstSeed}–${firstSeed + runs - 1}, ${days} days each. Trust is measured on the last day.`);
console.table(results);

if (strategies !== informationStrategies) {
  console.log('Correctly suspected sources, paired with grade-once on the same seeds:');
  console.table(verified);

  console.log('Downgraded accounts and additional grade credit on subsequent contradictions:', warningReturns);
}
