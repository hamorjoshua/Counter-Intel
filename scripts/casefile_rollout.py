"""Exercise the live routes at 360–430 CSS pixels and make 3× review exposures."""
import argparse
from datetime import datetime, timezone
from html import escape
import json
from pathlib import Path

from playwright.sync_api import sync_playwright, expect

ROOT = Path(__file__).resolve().parents[1]
UI = ROOT / 'docs/ui'
OUT = UI / 'casefile/rollout'
WIDTH, HEIGHT = 390, 844
KEY = 'counterintel-veyr-station-v1'


def posting(browser, url, name, capture=True):
    save = json.loads((UI / 'saves' / (name + '.json')).read_text())
    target = OUT / name
    if capture:
        target.mkdir(parents=True, exist_ok=True)
    page = browser.new_page(viewport={'width': WIDTH, 'height': HEIGHT}, device_scale_factor=3,
                            reduced_motion='reduce')
    errors = []
    page.on('pageerror', lambda error: errors.append(str(error)))
    page.add_init_script(path=ROOT / 'scripts/paper-checks.js')
    page.clock.set_fixed_time(datetime(2026, 1, 1, tzinfo=timezone.utc))
    page.goto(url)
    page.evaluate("""([key,s]) => {
      s.savedAt=Date.now(); localStorage.setItem(key,JSON.stringify(s));
    }""", [KEY, save])
    page.reload()
    page.locator('.cabinet').wait_for()
    assert page.evaluate("key=>JSON.parse(localStorage.getItem(key)).day", KEY) == save['day']
    prints = []

    def go(route):
        page.goto(url.rstrip('/') + '/#' + route)
        page.wait_for_function("route=>document.querySelector('main')?.dataset.page === route",
                               arg=route.split('/')[0])
        page.evaluate('document.fonts.ready')

    def check(label, filename):
        # Check every integer width, then expose the normal 390px phone.
        for width in range(360, 431):
            page.set_viewport_size({'width': width, 'height': HEIGHT})
            problems = page.evaluate('checkStationLayout()')
            assert not problems, (name, label, width, problems[:4])
        page.set_viewport_size({'width': WIDTH, 'height': HEIGHT})
        if capture:
            page.evaluate('scrollTo(0,0)')
            page.screenshot(path=target / (filename+'.jpg'), full_page=True, quality=86,
                            animations='disabled')
        prints.append((label,filename))
        assert not errors, errors

    go('station')
    check('Desk','desk')
    for group in ['open','pending','settled','outgoing','all']:
        go('reports/'+group)
        check('Register · '+group,'register-'+group)
    go('agents')
    ids = page.locator('.index-tab').evaluate_all("els=>els.map(e=>e.dataset.value.slice(7))")
    for agent in ids:
        go('agents/'+agent)
        check(agent.upper()+' · index card','card-'+agent)
        go('agent/'+agent)
        check(agent.upper()+' · handler’s file','handler-'+agent)
    go('station')
    sectors = page.locator('.map-pin').evaluate_all("els=>els.map(e=>e.hash.slice(1))")
    for route in sectors:
        go(route)
        check(page.locator('h1').inner_text(),'sector-'+route.split('/')[1])
    go('hq')
    check('Headquarters','headquarters')
    page.locator('.station-settings summary').click()
    check('Station file settings','settings')
    go('reference')
    check('Standing orders','orders')
    # Photograph every file in each posting and each distinct kind of enclosure.
    photographed = set()
    for report in save['files']:
        rid = report['id']
        go('report/'+rid)
        expect(page.locator('.decision-form')).to_have_attribute('data-report',rid)
        if not report.get('decision'):
            page.set_viewport_size({'width':360,'height':640})
            assert not (issues := page.evaluate('checkStationLayout()')), (name,rid,'short phone',issues[:4])
        check(rid+' · '+page.locator('h1').inner_text(),rid)
        for width in (360,390,430):
            page.set_viewport_size({'width': width,'height': HEIGHT})
            issues = page.evaluate('checkReportLeaves()')
            assert not issues, (name,rid,width,issues[:4])
        for leaf in page.locator('.registry-paper:not(.action-paper)').all():
            model = leaf.get_attribute('class').replace('stock-loaded','').strip()
            if model in photographed:
                continue
            photographed.add(model)
            key = leaf.get_attribute('id')
            page.locator('.enclosure-index summary').click()
            page.locator('.enclosure-menu [aria-controls="'+key+'"]').click()
            check(rid+' · '+leaf.get_attribute('aria-label'),rid+'-'+key)
    go('station')
    page.locator('.cabinet-handle').click()
    check('Registry cabinet','cabinet')
    go('agent/'+(save.get('suspect') or 'folio'))
    if not page.locator('[data-action=refer]').count():
        page.locator('[data-action=suspect]').click()
    page.locator('[data-action=refer]').click()
    check('Referral for signature','referral')
    page.get_by_role('button',name='Cancel').click()
    page.evaluate("""key=>{const s=JSON.parse(localStorage.getItem(key));s.savedAt=Date.now()-180000;
       localStorage.setItem(key,JSON.stringify(s));}""",KEY)
    page.goto(url.rstrip('/')+'/#station')
    page.reload()
    page.locator('.return-notice').wait_for()
    check('Return from absence','return-notice')
    if capture:
        links = '\n'.join(f'<li><a href="{slug}.jpg">{escape(label)}</a></li>' for label,slug in prints)
        (target/'index.html').write_text(f'<!doctype html><html lang="en"><meta charset="utf-8">'
            f'<meta name="viewport" content="width=device-width,initial-scale=1"><title>{name} · case file</title>'
            f'<main><h1>{name} · review exposures</h1><ul>{links}</ul></main></html>\n')
    page.close()
    print(f'{name}: {len(prints)} views × 71 widths', flush=True)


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
