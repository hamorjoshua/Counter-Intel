"""Run against a local Vite dev server. Requires Python Playwright and Chromium."""
import argparse
import json
import re
from collections import Counter
from playwright.sync_api import sync_playwright

parser = argparse.ArgumentParser()
parser.add_argument('--url', default='http://localhost:5173')
parser.add_argument('--chromium', default='/usr/bin/chromium')
parser.add_argument('--seeds', nargs='+', type=int, default=[1, 2, 3])
parser.add_argument('--json', action='store_true')
args = parser.parse_args()

# Render the application's own page functions with the public desk. The hook
# exists only in the intercepted local module served to this browser.
hook = """
window.prosePages = desk => {
  view = desk;
  return {header, station, reports: reportsPage, agents: agentsPage, hq: hqPage, sector: sectorPage, agent: agentPage, report: reportPage, settings: stationSettings};
};
"""
play = """async seed => {
  const sim = await import('/src/sim.js');
  let s = sim.newGame(0, seed);
  const seen = new Map(), samples = {};
  const split = new Intl.Segmenter('en', {granularity:'sentence'});
  function visit(key, markup) {
    const box = document.createElement('div');
    box.innerHTML = markup;
    const lines = seen.get(key) ?? new Set();
    for (const node of box.querySelectorAll('p,blockquote,small,dd,span,h1,h2,h3,button,summary,li')) {
      if (node.querySelector('p,blockquote,small,dd,span,h1,h2,h3,button,summary,li')) continue;
      for (const {segment} of split.segment(node.textContent.trim())) {
        const sentence = segment.trim();
        const narrative = node.matches('blockquote, .finding p, .evidence-item p, .claim-text') ||
          (node.matches('p') && node.closest('article .file-section'));
        if ((narrative || sentence.split(/\\s+/).length >= 4) && /[.!?][”’"]?$/.test(sentence)) lines.add(sentence);
      }
    }
    seen.set(key, lines);
  }
  function read() {
    const desk = sim.stationView(s), pages = window.prosePages(desk);
    visit('header', pages.header('station'));
    visit('footer', document.querySelector('footer')?.outerHTML ?? '');
    for (const name of ['station','agents','reports','hq','settings']) visit(name,pages[name]());
    for (const a of desk.agents) {
      visit(a.id,pages.agent(a.id));
      visit(a.sectorId,pages.sector(a.sectorId));
    }
    for (const r of desk.reports) {
      if (!r.outcome || r.outcome.day === desk.day || r.outcome.detail !== samples[r.id]?.finding) {
        const markup = pages.report(r.id);
        visit(r.id,markup);
        const report = document.createElement('div');
        report.innerHTML = markup;
        if (r.outcome) samples[r.id] = {title:r.title,claim:r.claim,account:r.testimony,
          peer:r.peer?.testimony,answer:r.answer?.text,remark:r.remark,meetingRemark:r.answer?.remark,
          petition:r.petition && report.querySelector('.claim-text').parentElement.lastElementChild.textContent,
          documents:[...report.querySelectorAll('.evidence-item')].map(item=>
            item.querySelector('strong').textContent+' · '+item.querySelector('p').textContent),
          agent:r.agentId,kind:r.kind,harm:r.outcome.harm,renewed:r.renewed,finding:r.outcome.detail};
      }
    }
    return desk;
  }
  for (let i=0;i<120;i++) {
    const d = read();
    const question = d.reports.find(r=>!r.decision && !r.answer && d.agents.some(a=>a.id===r.agentId && a.canQuestion));
    if (i%9===0 && question) s=sim.meetAgent(s,question.agentId,question.id);
    if (i===85) s=sim.handleSuspect(sim.noteSuspect(s,'rook'),'rook','refer');
    for (const r of d.reports.filter(r=>!r.decision)) {
      if (i%3===0) s=sim.assessReport(s,r.id,r.supports?'credit':'doubt','send');
    }
    s=sim.advanceDay(s);
  }
  read();
  const counts={};
  for (const lines of seen.values()) for (const line of lines) counts[line]=(counts[line]??0)+1;
  return {counts,samples};
}"""
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=args.chromium)
    page = browser.new_page(service_workers='block')
    def inject(route):
        res = route.fetch()
        route.fulfill(response=res, body=res.text()+hook)
    page.route(re.compile(r'/src/app\.js(?:[?].*)?$'), inject)
    page.goto(args.url)
    page.wait_for_function('typeof prosePages === "function"')
    games = [page.evaluate(play, seed) for seed in args.seeds]
    browser.close()
if args.json:
    print(json.dumps(games, ensure_ascii=False))
else:
    for seed, game in zip(args.seeds, games):
        print(f'Seed {seed}, most frequent sentences across distinct files or pages')
        for line, count in Counter(game['counts']).most_common(10):
            print(f'{count:3}  {line}')
