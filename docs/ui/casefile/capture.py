"""Capture the real specimen at 390 × 844 and 3 device pixels per CSS pixel."""
import argparse
import json
import math
from datetime import datetime, timezone
from io import BytesIO
from pathlib import Path
from PIL import Image
from playwright.sync_api import sync_playwright

import runpy

# Keep the exposure, contact-print and synchronized film conventions of round 3.
ROOT = Path(__file__).resolve().parents[3]
previous = runpy.run_path(str(ROOT/'scripts/casefile-capture.py'))
OUT, DEFAULT, save_image, contact_sheet, record = (
    previous[k] for k in ['OUT','DEFAULT','save_image','contact_sheet','record']
)

def capture(browser,url):
    OUT.mkdir(exist_ok=True)
    close=OUT/'objects'
    close.mkdir(exist_ok=True)
    seen=set()
    def open_station():
        ctx=browser.new_context(viewport={'width':390,'height':844},device_scale_factor=3)
        page=ctx.new_page()
        page.clock.set_fixed_time(datetime(2026,1,1,tzinfo=timezone.utc))
        page.goto(url)
        page.locator('.decision-form').wait_for()
        page.evaluate('document.fonts.ready')
        return ctx,page
    def plate(el,name):
        el.scroll_into_view_if_needed()
        page.wait_for_timeout(90)
        save_image(el.screenshot(timeout=60000),close/(name+'.webp'))
        seen.add(name)
    def leaf_by_name(name):
        page.locator('.enclosure-index summary').click()
        page.get_by_role('button',name=name,exact=True).click()
        page.wait_for_timeout(380)
    def current_leaf():
        return page.locator('.paper-bed > section:visible')
    def expose_paper(paper,name):
        plate(paper,name)
    ctx,page=open_station()
    page.wait_for_timeout(170)
    dims=save_image(page.screenshot(),OUT/'phone.webp')
    assert dims==(1170,2532),dims
    plate(page.locator('.dossier-folder'),'folder-with-sheets')
    plate(page.locator('.jacket-head'),'folder')
    plate(page.locator('[data-object=claim]'),'claim')
    frames=[]
    while True:
        paper=current_leaf()
        page.wait_for_timeout(400)
        frames.append(Image.open(BytesIO(page.screenshot())).convert('RGB'))
        face=int(paper.get_attribute('data-face'))
        name=paper.get_attribute('data-object')
        expose_paper(paper,name if face==1 else f'{name}-p{face}')
        if page.locator('.leaf-next').is_disabled(): break
        page.locator('.leaf-next').click()
    w,h=frames[0].size
    contact=Image.new('RGB',(3*w,math.ceil(len(frames)/3)*h),'#423d30')
    for i,frame in enumerate(frames): contact.paste(frame,(i%3*w,i//3*h))
    contact.save(OUT/'full.jpg',quality=88)
    ctx.close()
    ctx,page=open_station()
    for route in ['station','report/R-002','reports','agents','agent/folio','hq','reference']:
        page.goto(url+'#'+route)
        page.locator('main[data-page="'+route.split('/')[0]+'"]').wait_for()
        page.evaluate('document.fonts.ready')
        page.evaluate('scrollTo(0,0)')
        nav=page.locator('.main-nav')
        page.locator('.cabinet summary').click()
        active=nav.locator('[aria-current]').get_attribute('href')[1:]
        key={'reference':'manual','reports':'register','station':'desk','hq':'headquarters'}.get(active,active)
        if route not in ('reports','agent/folio'):
            box=nav.bounding_box()
            save_image(page.screenshot(clip={'x':0,'y':0,'width':390,'height':box['y']+box['height']}),close/('tabs-'+key+'.webp'))
        if key=='desk': plate(nav.locator('.station-strip'),'docket')
        page.locator('.cabinet summary').click()
        for el in page.locator('main [data-object]:visible').all():
            name=el.get_attribute('data-object')
            if name not in seen: plate(el,name)
        if route=='agent/folio':
            page.locator('[data-action="refer"]').click()
            dialog=page.get_by_role('dialog')
            plate(dialog,'signed-referral')
            dialog.get_by_role('button',name='Cancel').click()
    page.goto(url+'?proofs#station')
    page.locator('.proofs').wait_for()
    page.evaluate('document.fonts.ready')
    for el in page.locator('.proofs [data-object]:visible').all():
        plate(el,el.get_attribute('data-object'))
    ctx.close()
    for leafing in (True,False):
        ctx,page=open_station()
        page.goto(url+'#hq')
        page.locator('.station-settings summary').click()
        page.get_by_role('button',name='Stamp sound').click()
        page.goto(url+'#report/R-002')
        page.locator('.decision-form').wait_for()
        record(ctx,page,leafing)
        if leafing:
            ctx.close()
            continue
        expose_paper(current_leaf(),'filed-action')
        for _ in range(2):
            page.locator('.cabinet summary').click()
            page.get_by_role('button',name='Advance day').click()
        leaf_by_name('Headquarters Return')
        expose_paper(current_leaf(),'file-finding')
        save_image(page.screenshot(),OUT/'settled.jpg')
        # The other return in the original review set belongs to its own archived jacket.
        save=json.loads((ROOT/'docs/ui/saves/day-30-competent.json').read_text())
        page.evaluate("""s=>{s.savedAt=Date.now();localStorage.setItem('counterintel-casefile-specimen-v1',JSON.stringify(s))}""",save)
        page.goto(url+'#report/R-030')
        page.reload()
        leaf_by_name('Headquarters Return')
        expose_paper(current_leaf(),'finding')
        ctx.close()
    ctx,page=open_station()
    assert page.locator('#assessment input:checked').count()==0
    page.locator('.radio-option').first.click()
    page.locator('.grade-choice').nth(1).click()
    page.locator('button[value="hold"]').click()
    page.locator('.impressions').wait_for()
    page.reload()
    page.locator('.disposal-box[value=hold] .stamp').wait_for()
    assert page.locator('#assessment input[name=grade]:checked').input_value()=='B'
    expose_paper(current_leaf(),'held-action')
    ctx.close()
    contact_sheet()
    print(f'{len(frames)} page faces, {len(seen)} object proofs, five drawer states and two films.',flush=True)

if __name__=='__main__':
    parser=argparse.ArgumentParser(description=__doc__);parser.add_argument('--url',default=DEFAULT)
    args=parser.parse_args()
    with sync_playwright() as p:
        capture(p.chromium.launch(executable_path='/usr/bin/chromium'),args.url)
