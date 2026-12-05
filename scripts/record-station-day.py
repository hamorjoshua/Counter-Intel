"""Record one played station day in the competent day-30 posting."""
import argparse
from datetime import datetime, timezone
import json
from pathlib import Path
import runpy
import time
from playwright.sync_api import expect, sync_playwright

ROOT = Path(__file__).resolve().parents[1]
record_play = runpy.run_path(str(ROOT/'scripts/casefile-capture.py'))['record_play']


def record(browser,url):
    context = browser.new_context(viewport={'width':390,'height':844},device_scale_factor=3)
    page = context.new_page()
    page.clock.set_fixed_time(datetime(2026,1,1,tzinfo=timezone.utc))
    page.goto(url)
    save = json.loads((ROOT/'docs/ui/saves/day-30-competent.json').read_text())
    page.evaluate("""s=>{s.savedAt=Date.now();localStorage.setItem('counterintel-veyr-station-v1',JSON.stringify(s));
        localStorage.setItem('counterintel-stamp-sound','on')}""",save)
    page.reload()
    page.locator('.main-nav').wait_for()
    page.evaluate('document.fonts.ready')

    def hold(ms=950):
        page.wait_for_timeout(ms)

    def visit(name):
        page.locator('.main-nav a[href="#'+name+'"]').click()
        hold()

    def play():
        visit('agents')
        page.locator('.agent-file-link').first.click()
        page.locator('[data-action=meet]').click()
        form = page.locator('.filing-dock')
        form.wait_for()
        rid = form.get_attribute('data-report')
        assert rid not in {r['id'] for r in save['files']}
        hold(1200)
        page.locator('.account-section blockquote').first.scroll_into_view_if_needed()
        hold(1200)
        page.get_by_label('Compare with').select_option('agent-record')
        page.locator('.source-card:visible').evaluate('el => el.scrollIntoView({block:"center"})')
        hold(950)
        form.locator('button[value=send][data-belief=doubt]').click()
        strike_at=time.time()
        expect(page.locator('.filing-receipt')).to_contain_text('Doubted · Sent to HQ')
        hold(1200)
        page.get_by_role('button',name='Advance day').click()
        if page.locator('dialog[open]').count():
            page.get_by_role('dialog').get_by_role('button',name='Advance day').click()
        visit('reports')
        page.locator('[data-value=settled]').click()
        page.locator('.report-row[href="#report/R-031"]').click()
        page.locator('.finding').scroll_into_view_if_needed()
        hold(1800)
        return strike_at

    out = ROOT/'docs/ui/visual-direction/played-day.mp4'
    out.parent.mkdir(exist_ok=True)
    record_play(context,page,play,out)
    context.close()


if __name__ == '__main__':
    cli=argparse.ArgumentParser(description=__doc__)
    cli.add_argument('--url',default='http://localhost:3000')
    with sync_playwright() as p:
        record(p.chromium.launch(executable_path='/usr/bin/chromium'),cli.parse_args().url)
