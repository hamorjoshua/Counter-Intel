// The station knows how often its document checks agree with a subsequent finding.
// A source's personal statement has no known error rate. The chief assesses it.
export const DOCUMENT_ACCURACY = .72;
export const LIAISON_ACCURACY = .78;
export const CHECK_ACCURACY = .80;

// Each station instrument sees one kind of claim better. Appointments are written
// down before they happen; movements show on the street. A watch posted three or
// more days before the event sees less of the preparations.
export function instrumentAccuracy(instrument, topic, daysToEvent = 2) {
  const strong = instrument === 'registry' ? topic === 'personnel' : topic !== 'personnel';
  return (strong ? .85 : .65) - (instrument === 'watch' && daysToEvent >= 3 ? .10 : 0);
}

export function likelihoodRatio(accuracy, supports) {
  const odds = accuracy / (1 - accuracy);
  return supports ? odds : 1 / odds;
}

// Spyish's prior-odds update. One likelihood contribution per original family.
export function eventConfidence({ prior, sourceRatios }) {
  const base = prior / 100;
  const evidence = Object.values(sourceRatios).reduce((product, ratio) => product * ratio, 1);
  const total = 1 - base + base * evidence;
  return Math.round(100 * base * evidence / total);
}

export function credibilityGrade(confidence, hasIndependentEvidence = true) {
  if (!hasIndependentEvidence) return 6;
  if (confidence >= 85) return 1;
  if (confidence >= 65) return 2;
  if (confidence >= 40) return 3;
  if (confidence >= 20) return 4;
  return 5;
}

export function weighDocuments(prior, readings) {
  const sourceRatios = {};
  for (const { family, accuracy, supports, echo } of readings) {
    if (!echo) sourceRatios[family] = likelihoodRatio(accuracy, supports);
  }
  const confidence = eventConfidence({ prior, sourceRatios });
  return { confidence, credibility: credibilityGrade(confidence, Object.keys(sourceRatios).length > 0) };
}
