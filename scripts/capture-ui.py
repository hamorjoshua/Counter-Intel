"""Capture each posting and check the mobile layout against a running local server."""
import argparse
import json
from html import escape
from datetime import datetime, timezone
from pathlib import Path
from struct import unpack

from playwright.sync_api import expect, sync_playwright

ROOT = Path(__file__).resolve().parents[1]
UI = ROOT / 'docs' / 'ui'
WIDTH = 390
HEIGHT = 844
# Check every rendered control, including controls below the fold.
# The enclosing radio label accepts the tap on behalf of the native input.
CHECK_LAYOUT = """() => {
  const issues = [];
  if (document.documentElement.scrollWidth > innerWidth) issues.push('horizontal overflow');
  for (const cell of document.querySelectorAll('.cable-counts td')) {
    const number = document.createRange();
    number.selectNodeContents(cell);
    if (number.getClientRects().length > 1) issues.push(['cable count wraps', cell.textContent]);
  }
  if (innerWidth === 390) {
    const items = [...document.querySelector('.station-strip').children];
    const centers = items.map(el => {
      const r = el.getBoundingClientRect();
      return r.top + r.height / 2;
    });
    if (Math.max(...centers) - Math.min(...centers) > 1 ||
        items.some(el => el.matches('span') && el.clientHeight > parseFloat(getComputedStyle(el).lineHeight) + 1)) {
      issues.push('station strip wraps');
    }
  }
  for (const control of document.querySelectorAll('a, button, select, summary, input')) {
    if (control.matches('.skip-link') && document.activeElement !== control) continue;
    const rect = (control.labels?.[0] && control.type === 'radio' ? control.labels[0] : control)
      .getBoundingClientRect();
    if (rect.width && rect.height && (rect.width < 44 || rect.height < 44)) {
      issues.push([control.textContent.trim() || control.name || control.tagName, rect.width, rect.height]);
    }
  }
  for (const control of document.querySelectorAll('[data-form="decision"] input, [data-form="decision"] select, [data-form="decision"] button')) {
    const rect = control.getBoundingClientRect();
    if (rect.top < 0 || rect.bottom > innerHeight) issues.push(['decision below fold', control.outerHTML, rect.bottom]);
  }
  return issues;
}"""


def sweep(page, fixture, route):
    for width in range(360, 431):
        page.set_viewport_size({'width': width, 'height': HEIGHT})
        issues = page.evaluate(CHECK_LAYOUT)
        assert not issues, (fixture, route, width, issues)
    page.set_viewport_size({'width': WIDTH, 'height': HEIGHT})


def capture(browser, args, fixture):
    save = json.loads(fixture.read_text())
    baseline = args.baseline_readme is not None
    target = UI / ('before' if baseline else 'after') / fixture.stem
    target.mkdir(parents=True, exist_ok=True)
    page = browser.new_page(viewport={'width': WIDTH, 'height': HEIGHT}, device_scale_factor=1)
    page.clock.set_fixed_time(datetime(2026, 1, 1, tzinfo=timezone.utc))
    page.goto(args.url)
    page.evaluate("""s => {
      s.savedAt = Date.now();
      localStorage.setItem('counterintel-veyr-station-v1', JSON.stringify(s));
    }""", save)
    page.reload()
    day = page.evaluate("JSON.parse(localStorage.getItem('counterintel-veyr-station-v1')).day")
    assert day == save['day']
    expect(page.locator('h1')).to_have_text('Station desk')
    open_ids = [file['id'] for file in save['files'] if not file.get('decision')]
    assert open_ids
    sector_pin = page.locator('.map-pin').first
    sector = sector_pin.get_attribute('href')
    sector_title = sector_pin.locator('.pin-name').inner_text().strip()
    pages = [
        ('station', '#station', 'Station desk'),
        ('reports', '#reports', 'Report register'),
        ('agents', '#agents', 'Agent files'),
        ('headquarters', '#hq', 'Headquarters'),
        ('agent', '#agent/rook', 'ROOK'),
        ('sector', sector, sector_title),
    ]
    for report_id in (open_ids[:1] if baseline else open_ids):
        # Keep one representative report image. Check the controls on every open file.
        name = 'report' if report_id == open_ids[0] else None
        pages.append((name, '#report/' + report_id, None))
    pages.append(('reference', '#reference', 'Operations manual'))
    for name, route, title in pages:
        page.goto(args.url.rstrip('/') + '/' + route)
        if baseline and name == 'reference':
            # The original interface's reference was the README operations manual.
            source = args.baseline_readme.read_text().split('## Operations manual')[1].split('## Run locally')[0]
            paragraphs = [escape(p).replace('**', '') for p in source.strip().split('\n\n')]
            page.set_content('<meta name="viewport" content="width=device-width"><h1>Operations manual</h1>' +
                             ''.join(f'<p>{p}</p>' for p in paragraphs))
        if title:
            expect(page.locator('h1')).to_have_text(title)
        else:
            expect(page.locator('[data-form="decision"]')).to_have_attribute('data-report', route.split('/')[1])
        page.evaluate('document.fonts.ready')
        page.evaluate('window.scrollTo(0, 0)')
        if name:
            height = page.evaluate('Math.max(innerHeight, document.documentElement.scrollHeight)')
            image = page.screenshot(path=target / (name + '.png'), full_page=True, animations='disabled')
            assert unpack('>II', image[16:24]) == (WIDTH, height), (fixture, name, height)
        if not baseline:
            sweep(page, fixture.stem, route)
    page.close()
    details = 'baseline' if baseline else f'{len(open_ids)} open files checked'
    print(f'{fixture.stem}: 8 full-page captures, {details}', flush=True)


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--url', default='http://localhost:5173')
    parser.add_argument('--chromium', default='/usr/bin/chromium')
    parser.add_argument('--baseline-readme', type=Path,
                        help='Capture the pre-milestone server and use this README as its reference')
    parser.add_argument('--posting', choices=['day-1', 'day-30', 'day-30-competent'])
    args = parser.parse_args()
    with sync_playwright() as playwright:
        browser = playwright.chromium.launch(executable_path=args.chromium)
        postings = [args.posting] if args.posting else ['day-1', 'day-30', 'day-30-competent']
        for posting in postings:
            fixture = UI / 'saves' / (posting + '.json')
            capture(browser, args, fixture)
        browser.close()
