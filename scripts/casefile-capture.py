"""Capture the real specimen at 390 × 844 and 3 device pixels per CSS pixel."""
import argparse
import json
import math
import base64
from datetime import datetime, timezone
from io import BytesIO
from pathlib import Path
import subprocess
import time
from tempfile import TemporaryDirectory
from PIL import Image, ImageDraw, ImageFont
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
ART = ROOT/'src/casefile/art'
OUT = ROOT/'docs/ui/casefile/review'
DEFAULT = 'http://localhost:3000/docs/ui/casefile/specimen.html'

def save_image(data,path):
    image=Image.open(BytesIO(data))
    image.save(path,quality=91,method=5)
    return image.size

def contact_sheet():
    names=['manila','bond','carbon','buff','tape','board','clip','staple','flag','drawer','feed','ink','folder-tab','folder-face','folder-fold','cable-strip','drawer-lip','grade-circle','registry-front']
    sheet=Image.new('RGB',(1080,((len(names)+2)//3)*238),'#f5f1e8')
    draw=ImageDraw.Draw(sheet)
    font=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSansMono.ttf',21)
    for i,name in enumerate(names):
        x,y=i%3*360+12,i//3*238+10
        src=Image.open(ART/(name+'.webp')).convert('RGBA')
        alpha=src.getchannel('A')
        if name in ['clip','staple','flag','drawer','cable-strip','grade-circle','folder-tab','folder-face','folder-fold','drawer-lip']:
            if name=='grade-circle':
                assert alpha.getextrema()[0]==0 and alpha.getextrema()[1]>150
            elif name in ['clip','staple','flag','drawer','cable-strip']:
                assert alpha.getextrema()==(0,255)
            if name in ['clip','staple','flag','drawer','grade-circle']:
                for corner in [(0,0),(src.width-1,0),(0,src.height-1),(src.width-1,src.height-1)]:
                    assert alpha.getpixel(corner)==0
            # Check the extracted matte on alternating light and dark backgrounds.
            for j in range(2):
                draw.rectangle((x+j*168,y,x+(j+1)*168-1,y+177),fill=('#52514a','#faf6ee')[j])
            src.thumbnail((322,172));sheet.paste(src,(x+(336-src.width)//2,y+(178-src.height)//2),src)
        elif name=='ink':
            draw.rectangle((x,y,x+335,y+177),fill='#f8f2df')
            tile=Image.new('RGBA',src.size,'#80291f');tile.putalpha(alpha)
            tile.thumbnail((300,152))
            sheet.paste(tile,(x+(336-tile.width)//2,y+(178-tile.height)//2),tile)
        else:
            for dy in range(0,178,src.height):
                for dx in range(0,336,src.width):
                    piece=src.crop((0,0,min(336-dx,src.width),min(178-dy,src.height)))
                    sheet.paste(piece,(x+dx,y+dy),piece)
        draw.text((x,y+185),name,fill='#292923',font=font)
    sheet.save(OUT/'cutouts.webp',quality=94)

def record_play(context,page,play,destination):
    with TemporaryDirectory() as scratch:
        folder=Path(scratch)
        frames=[]
        cdp=context.new_cdp_session(page)
        def frame(event):
            filename=f'frame-{len(frames):04}.jpg'
            data=base64.b64decode(event['data'])
            # Chromium can deliver an empty frame while the first surface is painted.
            if data.startswith(b'\xff\xd8') and data.endswith(b'\xff\xd9'):
                (folder/filename).write_bytes(data)
                frames.append((filename,event['metadata']['timestamp']))
            cdp.send('Page.screencastFrameAck',{'sessionId':event['sessionId']})
        cdp.on('Page.screencastFrame',frame)
        cdp.send('Page.startScreencast',{'format':'jpeg','quality':92,'maxWidth':1170,'maxHeight':2532,'everyNthFrame':1})
        page.wait_for_timeout(800)
        strike_at=play()
        strike_ms=round((strike_at-frames[0][1])*1000)
        cdp.send('Page.stopScreencast')
        assert len(frames)>3
        lines=[]
        for i,(name,timestamp) in enumerate(frames):
            delay=frames[i+1][1]-timestamp if i+1<len(frames) else 1.2
            lines.extend([f"file '{name}'",f'duration {delay:.4f}'])
        lines.append(f"file '{frames[-1][0]}'")
        (folder/'frames.txt').write_text('\n'.join(lines))
        subprocess.run(['ffmpeg','-loglevel','error','-y','-f','concat','-safe','0','-i','frames.txt',
                        '-i',str(ART/'strike.wav'),'-af',f'adelay={strike_ms},apad','-shortest','-c:a','aac',
                        '-threads','3','-vf','fps=30,scale=780:-2','-c:v','libx264','-pix_fmt','yuv420p',
                        '-crf','20','-movflags','+faststart',str(destination)],cwd=folder,check=True)

def record(context,page,leafing=False):
    def play():
        if leafing:
            while not page.locator('.leaf-next').is_disabled():
                page.locator('.leaf-next').click()
                page.wait_for_timeout(1150)
                paper=page.locator('.paper-bed > section:visible')
                assert paper.evaluate('e=>e.scrollHeight<=e.clientHeight+2'),paper.get_attribute('data-key')
            page.locator('.action-tab').click()
            page.wait_for_timeout(650)
        page.locator('.radio-option').last.click()
        page.wait_for_timeout(800)
        page.locator('.grade-choice').nth(2).click()
        page.wait_for_timeout(850)
        page.locator('button[value="send"]').click()
        strike_at=time.time()
        page.locator('.impressions').wait_for()
        page.wait_for_timeout(1200)
        return strike_at
    record_play(context,page,play,OUT/('leafing.mp4' if leafing else 'filing.mp4'))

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
