"""Exercise live posting routes, evidence, and filing controls across phone sizes."""
import argparse
from datetime import datetime, timezone
from html import escape
import json
from pathlib import Path

from playwright.sync_api import expect, sync_playwright

ROOT = Path(__file__).resolve().parents[1]
UI = ROOT / 'docs/ui'
KEY = 'counterintel-veyr-station-v1'
SIZES = [(320, 568), (360, 640), *((w, 844) for w in range(360, 431)), (430, 932), (761, 800), (1024, 768)]

# The three filing buttons must stay hit-testable while the reader scrolls.
LAYOUT = """() => {
  const issues = [];
  if (document.documentElement.scrollWidth > innerWidth) issues.push('Horizontal overflow');
  for (const el of document.querySelectorAll('main a, .main-nav a, .manual-link, button, .grades label, summary')) {
    if (!el.checkVisibility()) continue;
    const r = el.getBoundingClientRect();
    if (r.width < 43.9 || r.height < 43.9 || r.left < -.5 || r.right > innerWidth + .5)
      issues.push(['Target bounds', el.textContent, r.width, r.height]);
    if (el.closest('.filing-dock') && !el.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2)))
      issues.push(['Obscured filing control', el.textContent]);
  }
  for (const meta of document.querySelectorAll('.account-meta')) {
    const box = meta.closest('.account-section').getBoundingClientRect();
    const range = document.createRange();
    range.selectNodeContents(meta);
    if ([...range.getClientRects()].some(r => r.left < box.left || r.right > box.right))
      issues.push('Account byline exceeds its section');
  }
  const stats = [...document.querySelectorAll('.strip-stat')];
  if (stats.some(el => el.scrollWidth > el.clientWidth + 1)) issues.push('Status figure overflows its column');
  const cells = [...document.querySelector('.station-strip').children].map(el => el.getBoundingClientRect());
  if (cells.some((r,i) => i && (r.left < cells[i-1].right || r.top >= cells[0].bottom || r.bottom > cells[0].bottom + 1)))
    issues.push('Status figures or Advance day do not fit the band');
  return issues;
}"""


def posting(browser, url, name, capture=True):
    save = json.loads((UI / 'saves' / (name + '.json')).read_text())
    page = browser.new_page(viewport={'width': 390, 'height': 844}, has_touch=True, reduced_motion='reduce')
    errors = []
    page.on('pageerror', lambda error: errors.append(str(error)))
    page.clock.set_fixed_time(datetime.fromtimestamp(save['savedAt'] / 1000, timezone.utc))
    page.goto(url)
    page.evaluate('([key,s]) => localStorage.setItem(key,JSON.stringify(s))', [KEY, save])
    page.reload()
    page.locator('main[data-page=station]').wait_for()
    # Use the public station projection as an independent transcript for this posting.
    view = page.evaluate("""async ([key,base]) => {
      const {stationView} = await import(new URL('src/sim.js',base));
      return stationView(JSON.parse(localStorage.getItem(key)));
    }""", [KEY, url.rstrip('/') + '/'])
    assert view['day'] == save['day']
    out = UI / 'visual-direction' / name
    images = []

    def go(route):
        page.goto(url.rstrip('/') + '/#' + route)
        page.wait_for_function("page => document.querySelector('main')?.dataset.page===page",
                               arg=route.split('/')[0])
        page.evaluate('document.fonts.ready')

    def check(label, slug):
        # A failed illustration still occupies its CSS box and passes the geometry sweep.
        bad_images = page.locator('img').evaluate_all("""async images => (await Promise.all(
            images.map(async image => {
                try { await image.decode(); return null; } catch { return image.currentSrc; }
            })
        )).filter(src => src !== null)""")
        assert not bad_images, (name, label, bad_images)
        for width, height in SIZES:
            page.set_viewport_size({'width': width, 'height': height})
            page.evaluate('scrollTo(0,0)')
            assert not (issues := page.evaluate(LAYOUT)), (name, label, width, issues[:3])
            if page.locator('.filing-dock').count():
                page.locator('.paper-table').evaluate('el => el.scrollIntoView({block:"center"})')
                assert not (issues := page.evaluate(LAYOUT)), (name, label, 'reading evidence', width, issues[:3])
        if capture:
            out.mkdir(parents=True, exist_ok=True)
            page.set_viewport_size({'width': 390, 'height': 844})
            page.evaluate('scrollTo(0,0)')
            page.screenshot(path=out / (slug+'.jpg'), full_page=True, quality=85)
            images.append((label, slug))
        assert not errors, errors

    try:
        go('station')
        expect(page.locator('.map-pin')).to_have_count(6)
        check('Desk', 'desk')
        for link in page.locator('.map-pin').evaluate_all("els=>els.map(el=>'sector/'+el.dataset.sector)"):
            go(link)
            check('Sector '+link.split('/')[1], link.replace('/', '-'))
        for group in ['open','pending','settled','outgoing','all']:
            go('reports/'+group)
            check('Register · '+group, 'register-'+group)
        go('agents')
        expect(page.locator('.agent-file-link')).to_have_count(6)
        expect(page.locator('.photo-print')).to_have_count(0)
        check('Agent files', 'agents')
        for agent in view['agents']:
            go('agent/'+agent['id'])
            expect(page.locator('.handler-profile .id-photo figcaption')).to_contain_text(agent['codename'])
            check(agent['codename'], 'agent-'+agent['id'])
        for route in ['hq','reference']:
            go(route)
            check(route, route)
        for r in view['reports']:
            go('report/'+r['id'])
            expect(page.locator('h1')).to_have_text(r['title'])
            expect(page.locator('.claim-text')).to_have_text(r['claim'])
            expect(page.locator('[data-paper=agent] blockquote')).to_have_text(r['testimony'])
            for account in [r.get('peer'),r.get('answer')]:
                if account:
                    expect(page.locator('article')).to_contain_text(account.get('testimony') or account['text'])
            assert page.locator('.evidence-item p').all_text_contents() == [
                e['text'] for e in r['evidence'] + r['laterEvidence']]
            assert page.locator('.evidence-item .case-photo figcaption').all_text_contents() == [
                e['photograph']['caption'] for e in r['evidence'] + r['laterEvidence'] if e.get('photograph')]
            if r.get('outcome'):
                expect(page.locator('.finding')).to_contain_text(r['outcome']['detail'])
            late = r['eventDay'] is not None and view['day'] >= r['eventDay'] - r['reviewDays']
            expect(page.locator('.filing-dock button')).to_have_count(0 if r['decision'] else 1 if late else 3)
            check(r['id']+' · '+r['title'], r['id'])
        if capture:
            links = ''.join(f'<li><a href="{slug}.jpg">{escape(label)}</a></li>' for label,slug in images)
            (out/'index.html').write_text('<!doctype html><html lang="en"><meta charset="utf-8">'
                                          '<title>Station views</title><ul>'+links+'</ul></html>')
    finally:
        page.close()
    print(f"{name}: {len(view['reports'])} files and all station routes at {len(SIZES)} sizes",flush=True)


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--url', default='http://localhost:3000')
    parser.add_argument('--posting', choices=['day-1','day-30','day-30-competent'])
    parser.add_argument('--check-only', action='store_true')
    args = parser.parse_args()
    with sync_playwright() as p:
        browser = p.chromium.launch(executable_path='/usr/bin/chromium')
        for name in ([args.posting] if args.posting else ['day-1','day-30','day-30-competent']):
            posting(browser,args.url,name,not args.check_only)
        browser.close()
