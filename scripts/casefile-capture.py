"""Capture the real specimen at 390 × 844 and 3 device pixels per CSS pixel."""
import argparse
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
ART = ROOT/'docs/ui/casefile/art'
OUT = ROOT/'docs/ui/casefile/review'
DEFAULT = 'http://localhost:3000/docs/ui/casefile/specimen.html'

def save_image(data,path):
    image=Image.open(BytesIO(data))
    image.save(path,quality=91,method=5)
    return image.size

def contact_sheet():
    names=['manila','bond','carbon','buff','tape','board','clip','staple','flag','drawer','feed','ink','folder-tab','folder-face','folder-fold','cable-strip','drawer-lip','grade-circle']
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

def record(context,page):
    with TemporaryDirectory() as scratch:
        folder=Path(scratch)
        frames=[]
        cdp=context.new_cdp_session(page)
        def frame(event):
            filename=f'frame-{len(frames):04}.jpg'
            (folder/filename).write_bytes(base64.b64decode(event['data']))
            frames.append((filename,event['metadata']['timestamp']))
            cdp.send('Page.screencastFrameAck',{'sessionId':event['sessionId']})
        cdp.on('Page.screencastFrame',frame)
        cdp.send('Page.startScreencast',{'format':'jpeg','quality':92,'maxWidth':1170,'maxHeight':2532,'everyNthFrame':1})
        page.wait_for_timeout(800)
        page.locator('.radio-option').last.click()
        page.wait_for_timeout(800)
        page.locator('.grade-choice').nth(2).click()
        page.wait_for_timeout(850)
        page.locator('button[value="send"]').click()
        strike_ms=round((time.time()-frames[0][1])*1000)
        page.locator('.impressions').wait_for()
        page.wait_for_timeout(1200)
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
                        '-vf','fps=30,pad=ceil(iw/2)*2:ceil(ih/2)*2','-c:v','libx264','-pix_fmt','yuv420p',
                        '-crf','20','-movflags','+faststart',str(OUT/'filing.mp4')],cwd=folder,check=True)

def capture(browser,url):
    OUT.mkdir(exist_ok=True)
    close=OUT/'objects'; close.mkdir(exist_ok=True)
    context=browser.new_context(viewport={'width':390,'height':844},device_scale_factor=3)
    page=context.new_page()
    page.clock.set_fixed_time(datetime(2026,1,1,tzinfo=timezone.utc))
    page.goto(url)
    page.locator('.decision-form').wait_for()
    page.evaluate('document.fonts.ready')
    page.wait_for_timeout(150)
    dims=save_image(page.screenshot(),OUT/'phone.webp')
    assert dims==(1170,2532),dims
    # Scroll real surfaces into range so Chromium resolves the same deferred plates and map.
    for el in page.locator('main [data-object]:visible').all():
        el.scroll_into_view_if_needed()
    page.locator('.map-art').evaluate('(img) => img.decode()')
    page.wait_for_timeout(100)
    page.evaluate('scrollTo(0,0)')
    # Put the fixed tabs at the bottom of the single continuous print exposure.
    css=page.add_style_tag(content='body{position:relative}.main-nav{position:absolute}')
    full=save_image(page.screenshot(full_page=True,timeout=120000),OUT/'full.jpg')
    css.evaluate('(el)=>el.remove()')
    print('Phone',dims,'full page',full,flush=True)
    seen=set()
    for route in ['report/R-002','station','reports','agents','agent/folio','hq','reference']:
        page.goto(url+'#'+route)
        page.locator('main[data-page="'+route.split('/')[0]+'"]').wait_for()
        page.evaluate('document.fonts.ready')
        nav=page.locator('.main-nav')
        active=nav.locator('[aria-current]').inner_text().lower()
        path=close/('tabs-'+active+'.webp')
        # Include the folder above the tab edge so the stock junction is visible.
        b=nav.bounding_box()
        save_image(page.screenshot(clip={'x':0,'y':b['y']-24,'width':390,'height':b['height']+24}),path)
        # Fixed navigation is outside the object and must not cover its lower edge.
        css=page.add_style_tag(content='.main-nav{visibility:hidden}')
        for el in page.locator('main [data-object]:visible').all():
            name=el.get_attribute('data-object')
            if name in seen: continue
            el.scroll_into_view_if_needed()
            page.wait_for_timeout(70)
            rect=el.evaluate('''e => {
                const b=e.getBoundingClientRect(), x=Math.max(0,b.left-3), y=Math.max(0,b.top+scrollY-9);
                return {x,y,width:Math.min(innerWidth,b.right+3)-x,height:b.bottom+scrollY+4-y};
            }''')
            save_image(page.screenshot(full_page=True,clip=rect,timeout=60000),close/(name+'.webp'))
            seen.add(name)
        if route=='report/R-002':
            for el in page.locator('.dossier-folder [data-object]:visible').all():
                el.scroll_into_view_if_needed()
            save_image(page.locator('.dossier-folder').screenshot(),close/'folder-with-sheets.webp')
        css.evaluate('(el)=>el.remove()')
        if route=='agent/folio':
            page.locator('[data-action="refer"]').click()
            dialog=page.get_by_role('dialog')
            save_image(dialog.screenshot(),close/'signed-referral.webp')
            dialog.get_by_role('button',name='Cancel').click()
    page.goto(url+'#hq')
    page.locator('.station-settings summary').click()
    page.get_by_role('button',name='Stamp sound').click()
    page.goto(url+'#report/R-002')
    page.locator('.decision-form').wait_for()
    record(context,page)
    save_image(page.locator('#assessment').screenshot(),close/'filed-action.webp')
    for _ in range(2):
        page.get_by_role('button',name='Advance day').click()
    page.locator('article .finding').wait_for()
    for el in page.locator('article [data-object]:visible').all():
        el.scroll_into_view_if_needed()
    page.wait_for_timeout(300)
    save_image(page.locator('article .finding').screenshot(),close/'file-finding.webp')
    css=page.add_style_tag(content='.proofs{display:none} body{position:relative}.main-nav{position:absolute}')
    page.evaluate('scrollTo(0,0)')
    save_image(page.screenshot(full_page=True),OUT/'settled.jpg')
    css.evaluate('(el)=>el.remove()')
    context.close()
    contact_sheet()
    print('Object plates:',', '.join(sorted(seen)))

if __name__=='__main__':
    parser=argparse.ArgumentParser(description=__doc__);parser.add_argument('--url',default=DEFAULT)
    args=parser.parse_args()
    with sync_playwright() as p:
        capture(p.chromium.launch(executable_path='/usr/bin/chromium'),args.url)
