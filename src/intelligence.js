// An observation belongs to its original source, even when several papers print it.
// A finding needs two distinct origins covering the two parts of the question.
export function evidencePair(papers, [first, second]) {
  for (const a of papers.filter(p => p.facts.includes(first))) {
    const b = papers.find(p => p.origin !== a.origin && p.facts.includes(second));
    if (b) return [a.id, b.id];
  }
  return null;
}

export function positionOn(history, day) {
  return history.findLast(entry => entry.day <= day)?.position ?? 'independent';
}

export function assess(papers, question, filing, truth) {
  const pair = evidencePair(papers.filter(p => p.day <= filing.day && p.id <= filing.lastPaper && (!p.expires || p.expires >= filing.day)), question.requires);
  const held = filing.answer === 'hold';
  const correct = filing.answer === 'doubt' ? truth !== question.positive : filing.answer === truth;
  const delta = held ? 0 : !correct ? -1 : pair ? 1 : 0;
  return { ...filing, truth, pair, delta };
}
