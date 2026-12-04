"""Record one played station day in the competent day-30 posting."""
from casefile_controls import swipe_forward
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

    def drawer(name):
        page.locator('.main-nav a[href="#'+name+'"]').click()
        hold()

    def play():
        drawer('agents')
        page.locator('.agent-row:visible .agent-file-link').click()
        hold()
        page.locator('[data-action=meet]').click()
        page.locator('.action-paper').wait_for()
        rid = page.locator('.decision-form').get_attribute('data-report')
        assert rid not in {r['id'] for r in save['files']}
        hold(1300)
        for _ in range(3):
            swipe_forward(page)
            hold(1200)
        page.locator('.action-tab').click()
        hold(600)
        page.locator('.radio-option').last.click()
        hold(550)
        page.locator('.grade-choice').nth(2).click()
        hold(550)
        page.locator('button[value=send]').click()
        strike_at=time.time()
        expect(page.locator('.registry-entry')).to_contain_text('Headquarters and station file')
        hold(1200)
        page.get_by_role('button',name='Advance day').click()
        if page.locator('dialog[open]').count(): page.get_by_role('dialog').get_by_role('button',name='Advance day').click()
        drawer('reports')
        page.locator('[data-value=settled]').click()
        hold()
        page.locator('.report-row[href="#report/R-031"]').click()
        hold()
        page.locator('.enclosure-index summary').click()
        hold(550)
        page.get_by_role('button',name='Headquarters Return').click()
        expect(page.locator('.return-paper')).to_be_visible()
        hold(1800)
        return strike_at

    out = ROOT/'docs/ui/casefile/rollout/played-day.mp4'
    out.parent.mkdir(exist_ok=True)
    record_play(context,page,play,out)
    context.close()


if __name__ == '__main__':
    cli=argparse.ArgumentParser(description=__doc__)
    cli.add_argument('--url',default='http://localhost:3000')
    with sync_playwright() as p:
        record(p.chromium.launch(executable_path='/usr/bin/chromium'),cli.parse_args().url)
