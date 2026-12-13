import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import { createServer } from 'vite';
import { chromium } from 'playwright-core';

async function startBrowser(t) {
  const server = await createServer({ server: { host: '127.0.0.1', port: 0 }, logLevel: 'error' });
  await server.listen();
  t.after(() => server.close());
  const url = server.resolvedUrls.local[0];
  const executablePath = process.env.CHROMIUM_PATH ||
    (existsSync('/usr/bin/chromium') ? '/usr/bin/chromium' : chromium.executablePath());
  const browser = await chromium.launch({ executablePath });
  t.after(() => browser.close());
  return { browser, url };
}

test('forced postings carry standing through winter to the occupied town and stop there', async t => {
  const { browser, url } = await startBrowser(t);
  const page = await browser.newPage();
  page.setDefaultTimeout(6000);
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto(url + '#debug');
  const debug = action => page.locator(`[data-action="debug"][data-value="${action}"]`).click();
  await page.locator('#debug-trust').fill('4');
  await debug('trust');
  await debug('post-deadline');
  await debug('handover');
  await debug('report');
  await page.locator('[data-action="take-posting"]').click();
  await page.locator('[data-sector="winter-sector-1"]').waitFor();
  assert.equal(await page.locator('[data-sector]').count(), 6);
  const save = city => page.evaluate(id => JSON.parse(localStorage.getItem('counterintel-' + id + '-station-v1')), city);
  assert.match(await page.locator('main').textContent(), /1 Jan 1952/);
  const winter = await save('winter');
  assert.equal(winter.day, 1);
  assert.equal(winter.trust, 2);
  assert.deepEqual(winter.files, []);
  assert.equal((await save('veyr')).trust, 4);
  await page.locator('[data-action="advance"]').click();
  await page.waitForFunction(() => JSON.parse(localStorage.getItem('counterintel-winter-station-v1')).day === 2);
  await page.reload();
  await page.locator('[data-sector="winter-sector-1"]').waitFor();
  const winterDayTwo = await save('winter');
  assert.equal(winterDayTwo.day, 2);
  for (const route of ['sector/winter-sector-1', 'agents', 'agent/winter-agent-1', 'hq', 'reference', 'reports']) {
    await page.goto(url + '#' + route);
    await page.locator(`main[data-page="${route.split('/')[0]}"]`).waitFor();
    assert.doesNotMatch(await page.locator('main').textContent(), /Veyr|Lesovian|undefined/i);
    assert.equal(await page.locator('img[src="undefined"]').count(), 0);
  }
  await page.goto(url + '#debug');
  await debug('post-deadline');
  await debug('handover');
  await debug('report');
  await page.locator('[data-action="take-posting"]').click();
  await page.locator('[data-sector="third-sector-1"]').waitFor();
  assert.equal(await page.locator('[data-sector]').count(), 6);
  const town = await save('third');
  assert.equal(town.day, 1);
  assert.equal(town.trust, Math.round(winterDayTwo.trust * 50) / 100);
  assert.deepEqual(town.files, []);
  assert.equal((await save('winter')).day, 2);
  const campaign = await page.evaluate(() => JSON.parse(localStorage.getItem('counterintel-campaign-v1')));
  assert.deepEqual(campaign.closed.map(report => report.cityId), ['veyr', 'winter']);
  await page.reload();
  await page.locator('[data-sector="third-sector-1"]').waitFor();
  assert.match(await page.locator('main').textContent(), /resistance.*safe house/i);
  for (const [route, expected] of [
    ['agent/third-agent-1', /member of the local resistance/i],
    ['hq', /Bureau safe house/i],
    ['reference', /six agents belong to the local resistance/i],
  ]) {
    await page.goto(url + '#' + route);
    await page.locator(`main[data-page="${route.split('/')[0]}"]`).waitFor();
    const text = await page.locator('main').textContent();
    assert.match(text, expected);
    assert.doesNotMatch(text, /Veyr|Winter|Lesovian|undefined/i);
  }
  await page.goto(url + '#debug');
  await debug('post-deadline');
  await debug('handover');
  await debug('report');
  await page.locator('.posting-take').waitFor();
  assert.match(await page.locator('.posting-take').textContent(), /last station/);
  assert.equal(await page.locator('[data-action="take-posting"]').count(), 0);
  assert.deepEqual(errors, []);
});

test('detail screens use the same history as the browser', async t => {
  const { browser, url } = await startBrowser(t);
  const save = JSON.parse(await readFile(new URL('../docs/ui/saves/day-1.json', import.meta.url)));
  const context = await browser.newContext({ viewport: { width: 360, height: 640 }, hasTouch: true });
  context.setDefaultTimeout(6000);
  context.setDefaultNavigationTimeout(6000);
  await context.addInitScript(posting => {
    const key = 'counterintel-veyr-station-v1';
    if (!localStorage.getItem(key)) localStorage.setItem(key, JSON.stringify({ ...posting, savedAt: Date.now() }));
  }, save);

  const page = await context.newPage();
  const back = page.getByRole('button', { name: 'Back', exact: true });
  async function backTo(hash) {
    await back.tap();
    await page.waitForURL(url + hash);
    await page.locator('main[data-page="' + hash.slice(1).split('/')[0] + '"]').waitFor();
  }
  await page.goto(url + '#station');
  await page.locator('a[href^="#sector/"]').first().tap();
  await page.locator('main[data-page="sector"]').waitFor();
  // A held touch must depress only the cap, even before a browser synthesizes a click.
  const touch = await context.newCDPSession(page);
  const manual = page.getByRole('link', { name: 'Operations manual', exact: true });
  for (const key of [back, manual]) {
    const cap = key.locator('.key-cap');
    const bezel = await key.boundingBox();
    const raised = await cap.boundingBox();
    const point = {x:bezel.x + bezel.width/2, y:bezel.y + bezel.height/2};
    await touch.send('Input.dispatchTouchEvent', {type:'touchStart', touchPoints:[point]});
    assert.ok((await cap.boundingBox()).y > raised.y);
    assert.deepEqual(await key.boundingBox(), bezel);
    await touch.send('Input.dispatchTouchEvent', {type:'touchCancel', touchPoints:[]});
    assert.deepEqual(await cap.boundingBox(), raised);
  }
  await touch.detach();
  const sector = page.url();
  await manual.tap();
  await page.waitForURL(url + '#reference');
  await backTo(new URL(sector).hash);
  await backTo('#station');

  for (const source of ['#station', '#reports/all', '#agent/folio', '#hq']) {
    if (source === '#reports/all') {
      await page.locator('.main-nav a[href="#reports"]').tap();
      await page.locator('button[data-action="filter"][data-value="all"]').tap();
    } else {
      await page.goto(url + source);
    }
    await page.locator('main a[href^="#report/"]').first().tap();
    await page.locator('main[data-page="report"]').waitFor();
    const reportUrl = page.url();
    await page.reload();
    await backTo(source);
    await page.goForward();
    assert.equal(page.url(), reportUrl);
    await page.goBack();
    assert.equal(page.url(), url + source);
  }

  await page.locator('a[href="#reference/headquarters"]').tap();
  await backTo('#hq');

  await page.goto(url + '#report/R-002');
  await page.locator('button[value="send"][data-belief="credit"]').tap();
  const nextFile = page.locator('.filing-receipt a');
  await nextFile.tap();
  assert.notEqual(page.url(), url + '#report/R-002');
  await backTo('#report/R-002');
  await page.getByLabel('Compare with').selectOption('agent-record');
  await page.getByRole('link', { name: /Open .+ personnel file/ }).tap();
  await backTo('#report/R-002');

  for (const traverse of ['control', 'browser']) {
    const direct = await context.newPage();
    await direct.goto(url + '#report/R-001');
    await direct.getByRole('button', { name: 'Back', exact: true }).waitFor();
    await direct.reload();
    if (traverse === 'control') await direct.getByRole('button', { name: 'Back', exact: true }).tap();
    else await direct.goBack();
    await direct.waitForURL(url + '#station');
    await direct.locator('main[data-page="station"]').waitFor();
    await direct.goForward();
    await direct.locator('main[data-page="report"]').waitFor();
    await direct.close();
  }

  await page.goto(url + '#reference');
  const savedPosting = () => page.evaluate(() => localStorage.getItem('counterintel-veyr-station-v1'));
  const beforeReset = await savedPosting();
  const start = page.getByRole('button', {name:'Start a new station'});
  await start.tap();
  const confirmation = page.getByRole('dialog', {name:'Start a new station?'});
  await confirmation.getByRole('button', {name:'Cancel'}).tap();
  assert.equal(await savedPosting(), beforeReset);
  await start.tap();
  await confirmation.getByRole('button', {name:'Replace station file'}).tap();
  await page.waitForURL(url + '#station');
  assert.notEqual((JSON.parse(await savedPosting())).seed, JSON.parse(beforeReset).seed);
});

test('winter desk delivers all three newspapers and retains reports, cables and findings through day eight', async t => {
  const { browser, url } = await startBrowser(t);
  const page = await browser.newPage({viewport:{width:375,height:800}});
  page.setDefaultTimeout(4500);
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto(url+'#debug');
  await page.locator('[data-value="city:winter"]').click();
  await page.locator('[data-sector="winter-sector-1"]').waitFor();
  await page.goto(url+'#reports');
  // A report keeps every edition in the DOM until the hash change renders the reader.
  const edition = page.locator('main[data-page="press"] article.newsprint');
  for (let day=1; day<=7; day++) {
    await page.goto(url+'#station');
    const copies = page.locator('.winter-tray .press-rack a');
    await copies.first().waitFor();
    assert.equal(await copies.count(),3);
    if ([1,2,7].includes(day)) {
      if (day===7) await page.setViewportSize({width:1280,height:900});
      await page.getByRole('link',{name:'Browse back issues'}).click();
      const archive = page.locator('.press-index');
      await archive.waitFor();
      assert.equal(await archive.locator('.newsprint').count(),3*(day-1));
      assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
      if (day===1) await archive.getByText(/tomorrow/).waitFor();
      else {
        assert.match(await archive.locator('h2').first().innerText(),new RegExp((day-1)+' JAN 1952','i'));
        await archive.locator('.post').last().click();
        await edition.getByText('Children ride free as fair opens').waitFor();
        const lead = await edition.locator('.lead-copy').boundingBox();
        const local = await edition.locator('.local-copy').boundingBox();
        assert.ok(local.y < lead.y + lead.height); // a page keeps its columns at every width
        assert.ok((await edition.locator('.display-ad svg').boundingBox()).height>30);
        await page.getByRole('link',{name:'Browse back issues'}).click();
      }
      await archive.getByText('← Desk').click();
      await copies.first().waitFor();
      if (day===7) await page.setViewportSize({width:375,height:800});
    }
    if (day===3) {
      await page.locator('.winter-mail a').filter({hasText:'Surveillance · Eiswiese'}).click();
      await page.locator('.paper-bay .contact-sheet[style]').waitFor();
      await page.goBack();
      await copies.first().waitFor();
    }
    if (day<=3) assert.equal(await page.locator('.winter-tray .report-row').count(),day);
    if (day<=3) {
      // Lift the Post's lead and give it to today's report.
      await copies.nth(1).click();
      await edition.waitFor();
      assert.equal(await edition.locator('[data-clipped]').count(),0);
      await edition.locator('[data-clip="lead"][role="button"]').click();
      await page.locator('.lift-report[data-report="K-0'+day+'"]').click();
      await page.locator('.lift-overlay').waitFor({state:'detached'});
      await edition.locator('[data-clip="lead"][data-clipped="K-0'+day+'"]').waitFor();
      await page.goto(url+'#station');
      await copies.first().waitFor();
      await page.locator('.winter-tray .report-row').last().click();
      await page.waitForURL(url+'#report/K-0'+day);
      await page.locator('.file-spread .paper-table').waitFor();
      assert.equal(await page.locator('.paper-bay > .desk-paper').count(),2);
      assert.match(await page.locator('.paper-bay').first().innerText(), /Contact Report/i);
      assert.equal(await page.locator('.desk-paper.register-extract').count(),0);
      if (day===1) {
        const gate = page.locator('.watch-order [data-value="winter-sector-4"]');
        if (await gate.count()) await gate.click();
        await page.locator('[data-action="question"][data-value="K-01"]').first().click();
        await page.locator('.paper-bay [data-action="check"]').click();
        await page.getByText('Registry extract expected tomorrow').waitFor();
      }
      if (day===3) await page.locator('[data-action="interview-crown"]').click();
      // Only the clipping reaches the file, not the editions it was cut from.
      assert.equal(await page.locator('.file-copies .newsprint:not(.clipping .newsprint), .paper-bay .newsprint:not(.clipping .newsprint)').count(),0);
      const clip = await page.locator('#paper-1 option[value^="clip-"]').getAttribute('value');
      await page.selectOption('#paper-1',clip);
      const cutting = page.locator('.paper-bay .clipping.post .lead');
      await cutting.waitFor();
      assert.equal(await cutting.locator('.deck').count(),1);
      assert.ok(await cutting.locator('.lead-copy p').count()>=4);
      await page.locator('.paper-bay [data-action="unclip"]').waitFor();
      assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
      await page.goBack();
    }
    await copies.nth((day-1)%3).click();
    await edition.waitFor();
    assert.equal(await edition.locator('.press-notice').count(),1);
    assert.equal(await edition.locator('.page-grid .display-ad').count(),1);
    assert.match(await edition.locator('.folio').innerText(),new RegExp(' '+day+' January 1952','i'));
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
    if (day===2) {
      await page.getByText('← Earlier').click();
      await page.getByText('Children ride free as fair opens').waitFor();
    }
    await page.locator('.press-reader a[href="#reports"]').click();
    await page.locator('.register-folder').waitFor();
    const filing = {4:['K-01','[data-belief="credit"]'],6:['K-02','[data-belief="doubt"]'],7:['K-03','.hold-report']}[day];
    if (filing) {
      const [id,key] = filing;
      await page.locator('.register-folder a[href="#report/'+id+'"]').first().click();
      if (day===4) {
        await page.selectOption('#paper-0','K-01/police');
        const police = page.locator('.paper-bay .police-report');
        await police.getByText('Otto Eder',{exact:true}).waitFor();
        assert.match(await police.innerText(),/Eiswiese/);
        await police.getByRole('button',{name:'Doubt'}).click();
        await police.locator('[aria-pressed=true][data-value=doubt]').waitFor();
        assert.equal(await police.locator('.paper-stamp').count(),0);
        assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
        await page.selectOption('#paper-0','meeting');
        await page.selectOption('#paper-1','K-01/document');
        await page.locator('.paper-bay .register-extract').waitFor();
        await page.selectOption('#paper-0','witness');
        await page.selectOption('#paper-1','K-01/liaison');
        await page.locator('.paper-bay .liaison-wire').getByText(/JAN 52/).waitFor();
        assert.equal(await page.locator('.paper-bay .paper-stamp').count(),0);
      }
      await page.locator('.filing-dock '+key).click();
      if (day===4) {
        await page.locator('.undo-filing').click();
        await page.locator('.filing-dock '+key).click();
      }
      await page.locator('.receipt-mark').waitFor();
    }
    await page.reload();
    await page.locator(filing?'.receipt-mark':'.register-folder').waitFor();
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
    await page.locator('[data-action="advance"]').first().click();
  }
  await page.locator('.finding').waitFor();
  await page.getByText('Review week',{exact:true}).click();
  await page.locator('.winter-review').getByText(/Your assessment · Doubt/).waitFor();
  assert.equal(await page.locator('.winter-review li').count(),3);
  await page.goto(url+'#reports/settled');
  await page.locator('.register-folder').waitFor();
  assert.equal(await page.locator('.register-folder .report-row').count(),3);
  await page.locator('.register-folder a[href="#report/K-01"]').first().click();
  // Newspapers inform the verdict but are never cited as corroboration.
  await page.getByText(/The finding (upheld|overturned) your judgement\. Trust [+-]?\d/).first().waitFor();
  assert.equal(await page.locator('.issue-citation').count(),0);
  assert.deepEqual(errors,[]);
});

test('the winter playtest resumes separately from the campaign',async t=>{
  const {browser,url} = await startBrowser(t);
  const page = await browser.newPage({viewport:{width:375,height:800}});
  page.setDefaultTimeout(6000);
  await page.goto(url+'#station');
  await page.locator('.routing-panel').waitFor();
  const campaign = ()=>page.evaluate(()=>Object.entries(localStorage).filter(([k])=>k.startsWith('counterintel-')));
  const before = await campaign();
  await page.goto(url+'?playtest=winter#station');
  await page.getByText(/Day 1 of 7/).waitFor();
  await page.locator('[data-action="advance"]').click();
  await page.getByText(/Day 2 of 7/).waitFor();
  await page.reload();
  await page.getByText(/Day 2 of 7/).waitFor();
  assert.deepEqual(await campaign(),before);
  await page.getByText('Return to campaign').click();
  await page.locator('.routing-panel').waitFor();
  assert.equal(await page.locator('.winter-tray').count(),0);
});
