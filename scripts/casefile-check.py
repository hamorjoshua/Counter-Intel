"""Sweep the specimen and exercise its filing, motion and persistence with Chromium."""
import argparse
from datetime import datetime, timezone
from playwright.sync_api import sync_playwright, expect

DEFAULT = 'http://localhost:3000/docs/ui/casefile/specimen.html'
LAYOUT = """() => {
  const errors = [];
  if (document.documentElement.scrollWidth > innerWidth) errors.push('horizontal overflow');
  const box = el => el.getBoundingClientRect();
  const overlap = (a,b) => Math.min(a.right,b.right)-Math.max(a.left,b.left) > 1 &&
    Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top) > 1;
  for (const el of document.querySelectorAll('a,button,summary,label:has(input)')) {
    if (el.closest('.sr-only') || el.matches('.skip-link') || !el.checkVisibility()) continue;
    const r = box(el);
    if (r.width < 43.99 || r.height < 43.99 || r.left < -.5 || r.right > innerWidth+.5)
      errors.push(['target',el.textContent.trim(),r.x,r.width,r.height]);
  }
  for (const sel of ['.main-nav a','.map-pin','.pin-name','.station-strip > *','.grade-choice','.radio-option']) {
    const groups = new Map();
    for (const el of document.querySelectorAll(sel)) {
      const parent = sel === '.pin-name' ? el.closest('.sector-map') : el.parentNode;
      const siblings = groups.get(parent) || [];
      if (siblings.some(other => overlap(box(el),box(other)))) errors.push(['overlap',sel,el.textContent]);
      siblings.push(el); groups.set(parent,siblings);
    }
  }
  const indexTabs=[...document.querySelectorAll('.index-tab')];
  if (indexTabs.some((a,i) => indexTabs.slice(i+1).some(b=>overlap(box(a),box(b))))) errors.push('index tabs collide');
  for (const ref of document.querySelectorAll('.order-ref')) {
    if (!/^See S.O. §[1-7]$/.test(ref.textContent.trim()) || ref.parentElement.querySelectorAll('.order-ref').length!==1)
      errors.push(['standing orders reference',ref.textContent]);
  }
  const plates = [...document.querySelectorAll('main [data-object]')];
  for (const plate of plates) {
    const shape = getComputedStyle(plate);
    const rect = box(plate);
    if (shape.perspective !== 'none' || !new DOMMatrix(shape.transform === 'none' ? undefined : shape.transform).is2D)
      errors.push(['projection',plate.dataset.object]);
    if (rect.width > innerWidth || rect.left < -.5 || rect.right > innerWidth+.5)
      errors.push(['plate bounds',plate.dataset.object]);
    const sibling = plate.nextElementSibling;
    if (sibling?.dataset.object && overlap(rect,box(sibling))) {
      // Papers in the dossier lap at their blank edges. Text and action fields must stay clear.
      const lap = rect.bottom - box(sibling).top;
      if (plate.parentElement.matches('article.file-sheet') && lap <= 6) {
        const text = document.createRange();
        text.selectNodeContents(plate);
        if ([...text.getClientRects()].some(r => r.height && r.bottom > box(sibling).top + .5))
          errors.push(['overprinted edge',plate.dataset.object]);
      } else errors.push(['unexpected overlap',plate.dataset.object,sibling.dataset.object]);
    }
  }
  for (const map of document.querySelectorAll('.sector-map')) {
    const r = box(map);
    if (Math.abs(r.width/r.height - 900/420) > .01) errors.push('survey projection');
  }
  const nav = box(document.querySelector('.main-nav'));
  const reader=document.querySelector('.reader');
  if (reader && document.documentElement.scrollHeight>innerHeight+1) errors.push('report exceeds viewport');
  const action=document.querySelector('#assessment');
  if (action && !action.hidden && document.querySelector('.action-stack') && box(document.querySelector('.action-stack')).bottom>box(action).bottom+1) errors.push('disposal below paper edge');
  for (const el of document.querySelectorAll('.decision-form label,.decision-form button')) {
    if (el.checkVisibility() && box(el).bottom > innerHeight+.5) errors.push(['decision obscured',el.textContent,box(el).bottom,nav.top]);
  }
  for (const el of document.querySelectorAll('main *,header *')) {
    if (el.matches('svg,svg *') || !el.checkVisibility() || !el.textContent.trim()) continue;
    if (parseFloat(getComputedStyle(el).fontSize)<13) errors.push(['type size',el.tagName]);
  }
  return errors;
}"""

def check(browser,url):
    page = browser.new_page(viewport={'width':390,'height':844})
    page.clock.set_fixed_time(datetime(2026,1,1,tzinfo=timezone.utc))
    failures = []
    page.on('pageerror',lambda e: failures.append(str(e)))
    page.goto(url)
    expect(page.locator('.decision-form')).to_be_visible()
    page.evaluate('document.fonts.ready')
    routes = ['report/R-002','station','reports','agents','agent/folio','sector/aldtor','hq','reference','report/R-001','report/R-003']
    for route in routes:
        page.goto(url+'#'+route)
        page.wait_for_function("p => document.querySelector('main').dataset.page === p",arg=route.split('/')[0])
        page.evaluate('scrollTo(0,0)')
        for width in range(360,431):
            page.set_viewport_size({'width':width,'height':844})
            problems = page.evaluate(LAYOUT)
            assert not problems,(route,width,problems)
    for width,height in [(360,640),(375,667),(360,740),(430,932),(1024,768)]:
        page.set_viewport_size({'width':width,'height':height})
        assert not page.evaluate(LAYOUT),(width,height,page.evaluate(LAYOUT))
        assert page.locator('.main-nav').is_visible()
    page.set_viewport_size({'width':390,'height':844})
    page.goto(url+'#report/R-002')
    paper = page.locator('.paper-bed > section:visible')
    expect(page.locator('.main-nav a[aria-current]')).to_have_attribute('href','#reports')
    expect(paper).to_have_attribute('data-key','action')
    edges=page.locator('.paper-edge').count()
    page.locator('.action-tab').press('ArrowRight')
    expect(paper).to_have_attribute('data-key','welfare')
    assert page.locator('.paper-edge').count()==edges-1
    # Pointer events on real sheet edges and a horizontal drag use the same turn as touch.
    bed=page.locator('.paper-bed').bounding_box()
    x,y=bed['x']+bed['width']-6,bed['y']+60
    page.mouse.click(x,y)
    expect(paper).to_have_attribute('data-key','contact')
    page.mouse.move(x-50,y+35);page.mouse.down();page.mouse.move(x-175,y+37,steps=6);page.mouse.up()
    expect(paper).to_have_attribute('data-key','addendum')
    page.locator('.action-tab').click()
    expect(paper).to_have_attribute('data-key','action')
    page.locator('.enclosure-index summary').click()
    page.get_by_role('button',name='Expense Ledger').click()
    expect(paper).to_contain_text('Bar association expenses')
    page.locator('.action-tab').press('ArrowLeft')
    expect(paper).to_have_attribute('data-key','second')
    page.locator('.enclosure-index summary').click()
    page.get_by_role('button',name='Source Assessment',exact=True).click()
    turns=int(paper.get_attribute('data-faces'))
    assert turns>=2
    for face in range(1,turns+1):
        expect(paper).to_have_attribute('data-face',str(face))
        assert paper.evaluate('e=>e.scrollHeight<=e.clientHeight+2')
        page.locator('.action-tab').press('ArrowRight')
    expect(paper).to_have_attribute('data-key','registry')
    page.locator('.action-tab').press('ArrowLeft')
    expect(paper).to_have_attribute('data-key','assessment-form')
    expect(paper).to_have_attribute('data-face',str(turns))
    page.goto(url+'#agents')
    tabs=page.locator('.index-tab')
    expect(tabs).to_have_count(6)
    for tab in tabs.all():
        code=tab.text_content().replace('V.S.',' · V.S.')
        tab.click()
        card=page.locator('.agent-row:visible')
        expect(card).to_have_count(1)
        expect(card.locator('a')).to_have_text(code)
        expect(card.locator('tbody tr')).to_have_count(2)
        assert tab.get_attribute('aria-controls') == card.get_attribute('id')
    page.goto(url+'#reports')
    for tab in page.locator('.filter-button').all():
        name=tab.get_attribute('data-value')
        tab.click()
        expect(page.locator('.filter-button[aria-pressed=true]')).to_have_attribute('data-value',name)
    for reduce in (False,True):
        ctx=browser.new_context(viewport={'width':390,'height':844}, reduced_motion='reduce' if reduce else 'no-preference')
        p=ctx.new_page()
        p.clock.set_fixed_time(datetime(2026,1,1,tzinfo=timezone.utc))
        p.goto(url)
        p.evaluate("""() => { window.events=[]; document.addEventListener('animationstart',e=>events.push(e.animationName)); }""")
        p.evaluate(r'''() => {
            window.strikes=0;
            HTMLMediaElement.prototype.play=function(){ if(/\/strike(?:-[^/.]+)?\.wav$/.test(this.src)) strikes++; return Promise.resolve(); };
        }''')
        if reduce:
            p.goto(url+'#hq')
            p.locator('.station-settings summary').click()
            toggle=p.get_by_role('button',name='Stamp sound')
            expect(toggle).to_have_attribute('aria-pressed','false')
            toggle.click()
            p.goto(url+'#report/R-002')
            p.evaluate('events.length=0')
        p.locator('.radio-option').last.click()
        p.locator('.grade-choice').nth(2).click()
        expect(p.locator('[name="belief"]:checked')).to_have_value('doubt')
        p.locator('[value="send"]').click()
        expect(p.locator('.impressions')).to_have_text('send')
        p.wait_for_timeout(320)
        assert p.evaluate('strikes') == int(reduce)
        assert p.evaluate("events.filter(e=>e==='strike').length") == int(not reduce)
        p.locator('.main-nav a[href="#hq"]').click()
        p.locator('[data-object="teleprinter"]').wait_for()
        p.wait_for_timeout(520)
        assert p.evaluate("events.filter(e=>e==='feed').length")==int(not reduce)
        p.goto(url+'#report/R-002')
        p.locator('.strip-control').click()
        if p.locator('dialog[open]').count(): p.get_by_role('dialog').get_by_role('button',name='Advance day').click()
        p.locator('.strip-control').click()
        if p.locator('dialog[open]').count(): p.get_by_role('dialog').get_by_role('button',name='Advance day').click()
        expect(p.locator('#assessment')).to_be_visible()
        p.locator('.enclosure-index summary').click()
        p.get_by_role('button',name='Headquarters Return').click()
        expect(p.locator('article .finding')).to_be_visible()
        p.wait_for_timeout(250)
        assert p.evaluate("events.filter(e=>e==='attach').length")==int(not reduce)
        assert p.evaluate("events.filter(e=>e==='strike').length")==int(not reduce)
        p.reload()
        expect(p.locator('.impressions')).to_have_text('send')
        assert p.evaluate("localStorage.getItem('counterintel-veyr-station-v1')") is None
        ctx.close()
    held=browser.new_page(viewport={'width':390,'height':844})
    held.goto(url)
    expect(held.locator('.grade-choice input:checked')).to_have_count(0)
    held.locator('.radio-option').first.click()
    held.locator('[value="hold"]').click()
    expect(held.locator('.impressions')).to_have_text('hold')
    expect(held.locator('#assessment')).to_contain_text('Station file only')
    expect(held.locator('.grade-choice input:checked')).to_have_value('F')
    held.reload()
    expect(held.locator('.grade-choice input:checked')).to_have_value('F')
    held.close()
    # A clock tick can deliver days in a batch. A repaint on the same day must be quiet.
    timed=browser.new_page(viewport={'width':390,'height':844})
    timed.clock.install(time=datetime(2026,1,1,tzinfo=timezone.utc))
    timed.goto(url+'#station')
    timed.locator('[data-object="routing-slip"]').wait_for()
    timed.clock.fast_forward(91000)
    expect(timed.locator('.docket-cell').first).to_contain_text('Day 2')
    assert timed.locator('.report-row.insert').count() > 0
    timed.clock.fast_forward(180000)
    expect(timed.locator('.docket-cell').first).to_contain_text('Day 4')
    timed.goto(url+'#report/R-002')
    expect(timed.locator('.registry-entry')).to_contain_text('Closed on event date')
    timed.close()
    page.goto(url+'#agent/folio')
    page.locator('[data-action="refer"]').click()
    page.get_by_role('button',name='Cancel').click()
    expect(page.locator('[data-action="refer"]')).to_be_visible()
    page.locator('[data-action="refer"]').click()
    page.get_by_role('button',name='Sign referral').click()
    expect(page.get_by_role('dialog')).to_have_count(0)
    expect(page.locator('[data-action="refer"]')).to_have_count(0)
    # Exercise the new phone actions against a fresh posting.
    phone=browser.new_page(viewport={'width':390,'height':844},reduced_motion='reduce')
    phone.clock.install(time=datetime(2026,1,1,tzinfo=timezone.utc))
    phone.goto(url+'#station')
    nav=phone.locator('.main-nav')
    expect(nav.locator('a')).to_have_count(5)
    expect(nav.locator('[href="#reports"] .drawer-count')).to_have_text('1')
    expect(nav.locator('[href="#hq"] .drawer-count')).to_have_text('1')
    expect(phone.locator('.docket-files')).to_contain_text('Due today 1')
    expect(phone.locator('.docket-files')).to_contain_text('Open 3')
    phone.locator('.strip-control').click()
    expect(phone.get_by_role('dialog')).to_contain_text('R-002 · Admission of counsel')
    phone.get_by_role('button',name='Cancel').click()
    expect(phone.locator('.docket-cell').first).to_contain_text('Day 1')
    phone.locator('.map-pin.has-reports[data-sector=aldtor]').click()
    expect(phone.locator('#assessment')).to_contain_text('Source: FOLIO')
    expect(phone.locator('#assessment')).to_contain_text('Last day to file 19 Nov')
    expect(phone.locator('.grade-caption')).to_have_text('F · No record yet')
    expect(phone.locator('button[value=send]')).to_be_disabled()
    expect(phone.locator('.send-reason')).to_be_visible()
    phone.locator('.radio-option').first.click()
    phone.locator('.radio-option').last.click()
    expect(phone.get_by_role('radio',name='Credit',exact=True)).not_to_be_checked()
    expect(phone.locator('button[value=send]')).to_be_enabled()
    phone.locator('.enclosure-index summary').click()
    phone.get_by_role('button',name='Source Assessment',exact=True).click()
    heading=phone.locator('.paper-bed > section:visible')
    expect(phone.locator('.enclosure-index summary')).to_have_text('Enclosures · 8')
    summary=heading.locator('.proposition-banner summary')
    expect(summary).to_contain_text('The eastern prosecutor')
    summary.click()
    expect(summary.locator('.banner-claim')).to_be_hidden()
    summary.click()
    while heading.locator('.order-ref:visible').count()==0:
        assert int(heading.get_attribute('data-face')) < int(heading.get_attribute('data-faces'))
        phone.locator('.action-tab').press('ArrowRight')
    face=heading.get_attribute('data-face')
    heading.locator('.order-ref').click()
    expect(phone.get_by_role('dialog')).to_contain_text('Standing orders §3')
    phone.keyboard.press('Escape')
    expect(heading).to_have_attribute('data-face',face)
    expect(heading.locator('.order-ref')).to_be_focused()
    phone.locator('.trust-link').click()
    expect(phone.locator('#station-return h2')).to_be_focused()
    nav.locator('[href="#hq"]').click()
    expect(nav.locator('[href="#hq"] .drawer-count')).to_have_text('0')
    phone.locator('.cable-action').click()
    expect(phone.locator('form[data-report="R-002"]')).to_be_visible()
    phone.reload()
    expect(nav.locator('[href="#hq"] .drawer-count')).to_have_text('0')
    nav.locator('[href="#agents"]').click()
    for tab in phone.locator('.index-tab').all():
        tab.click()
        meet=phone.locator('.agent-row:visible [data-action=meet]')
        if meet.count():
            meet.click()
            break
    expect(phone.locator('main')).to_have_attribute('data-page','report')
    phone.locator('.strip-control').click()
    expect(phone.get_by_role('dialog')).to_be_visible()
    phone.clock.fast_forward(91000)
    expect(phone.locator('.docket-cell').first).to_contain_text('Day 2')
    phone.get_by_role('dialog').get_by_role('button',name='Advance day').click()
    expect(phone.locator('.docket-cell').first).to_contain_text('Day 2')
    phone.close()
    assert not failures,failures
    print('Passed 710 route/width checks, filing, save isolation, reload and motion checks.')

if __name__=='__main__':
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--url',default=DEFAULT)
    args=parser.parse_args()
    with sync_playwright() as p:
        browser=p.chromium.launch(executable_path='/usr/bin/chromium')
        check(browser,args.url)
