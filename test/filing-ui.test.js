import test from 'node:test';
import assert from 'node:assert/strict';
import {existsSync} from 'node:fs';
import {readFile} from 'node:fs/promises';
import {createServer} from 'vite';
import {chromium} from 'playwright-core';

const key = 'counterintel-veyr-station-v1';

test('the reader can file each verdict with one tap while reading its evidence', async t => {
  const server = await createServer({server:{host:'127.0.0.1',port:0},logLevel:'error'});
  await server.listen();
  t.after(() => server.close());
  const url = server.resolvedUrls.local[0];
  const executablePath = process.env.CHROMIUM_PATH ||
    (existsSync('/usr/bin/chromium') ? '/usr/bin/chromium' : chromium.executablePath());
  const browser = await chromium.launch({executablePath});
  t.after(() => browser.close());
  const save = JSON.parse(await readFile(new URL('../docs/ui/saves/day-1.json',import.meta.url)));
  await t.test('Advance day glows while held and advances only on release', async () => {
    const page = await browser.newPage({viewport:{width:390,height:844},hasTouch:true});
    try {
      await page.goto(url);
      const button = page.locator('.crt-key');
      const day = page.locator('.strip-date b');
      const glow = () => button.evaluate(el => getComputedStyle(el,'::before').opacity);
      const box = await button.boundingBox();
      const client = await page.context().newCDPSession(page);
      const press = () => client.send('Input.dispatchTouchEvent', {
        type:'touchStart', touchPoints:[{x:box.x + box.width/2, y:box.y + box.height/2}],
      });
      await press();
      assert.equal(await glow(),'1');
      await client.send('Input.dispatchTouchEvent',{type:'touchCancel',touchPoints:[]});
      assert.equal(await glow(),'0');
      assert.equal(await day.textContent(),'1');
      await press();
      await page.waitForTimeout(500);
      assert.equal(await glow(),'1');
      assert.equal(await day.textContent(),'1');
      await client.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
      await page.locator('.return-notice').waitFor();
      await page.waitForFunction(() => getComputedStyle(document.querySelector('.crt-key'),'::before').opacity === '0');
      assert.equal(await day.textContent(),'2');
    } finally {
      await page.close();
    }
  });
  await t.test('the private notebook keeps one review mark and follows the agent across files', async () => {
    const page = await browser.newPage({viewport:{width:320,height:640},hasTouch:true});
    page.setDefaultTimeout(6000);
    try {
      await page.goto(url+'#agent/linnet');
      const book = page.getByRole('region',{name:'Private notebook'});
      const mark = book.getByRole('button',{name:'Mark for review'});
      const checkInk = async () => {
        await book.locator('img').evaluateAll(images => Promise.all(images.map(img => img.decode())));
        assert.ok(await book.evaluate(el => el.scrollWidth <= el.clientWidth));
      };
      await mark.tap();
      await book.getByRole('button',{name:'Suspend contact'}).tap();
      await page.reload();
      assert.equal(await mark.getAttribute('aria-pressed'),'true');
      await checkInk();
      await book.getByRole('button',{name:'Resume contact'}).tap();
      await page.goto(url+'#agents');
      const entry = book.getByRole('link',{name:'LINNET · under review'});
      await entry.waitFor();
      await checkInk();
      await entry.tap();
      await mark.tap();
      assert.equal(await mark.getAttribute('aria-pressed'),'false');
      assert.equal(await book.getByRole('button').count(),1);
      await page.goto(url+'#agents');
      await book.getByAltText('No agent under review').waitFor();
    } finally {
      await page.close();
    }
  });
  await t.test('a held buzzer latches only on release and locks only its own daily choice', async () => {
    const page = await browser.newPage({viewport:{width:320,height:640},hasTouch:true,reducedMotion:'reduce'});
    page.setDefaultTimeout(6000);
    try {
      await page.addInitScript(([key,save]) => {
        if (!localStorage.getItem(key)) localStorage.setItem(key, JSON.stringify(save));
      }, [key,save]);
      await page.goto(url+'#agent/rook');
      const meet = page.locator('[data-action="meet"]');
      const ask = page.locator('[data-action="question"][data-value="R-001"]');
      const team = page.locator('[data-action="team"]');
      const position = button => button.evaluate(el => getComputedStyle(el,'::after').backgroundPositionY);
      await ask.evaluate(el => el.scrollIntoView({block:'center'}));
      const box = await ask.boundingBox();
      const client = await page.context().newCDPSession(page);
      const press = () => client.send('Input.dispatchTouchEvent', {
        type:'touchStart', touchPoints:[{x:box.x + box.width/2, y:box.y + box.height/2}],
      });
      const up = await position(ask);
      await press();
      const down = await position(ask);
      assert.notEqual(down,up);
      assert.ok(await meet.isEnabled());
      await client.send('Input.dispatchTouchEvent',{type:'touchCancel',touchPoints:[]});
      assert.equal(await position(ask),up);
      await press();
      await client.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
      await page.locator('[data-action="question"][aria-pressed="true"]:disabled').waitFor();
      await page.reload();
      assert.equal(await position(ask),down);
      assert.equal(await position(meet),up);
      assert.ok(await meet.isDisabled());
      await page.goto(url+'#agent/folio');
      await page.locator('[data-action="meet"][data-value="folio"]:disabled').waitFor();
      assert.equal(await position(meet),up);

      await page.goto(url+'#sector/terminus');
      await team.focus();
      await page.keyboard.down('Enter');
      assert.equal(await position(team),down);
      assert.ok(await team.isEnabled());
      await page.keyboard.up('Enter');
      assert.ok(await team.isDisabled());
      await page.reload();
      assert.equal(await position(team),down);
      for (const id of ['glassworks','hill']) {
        await page.goto(url+'#sector/'+id);
        await page.locator('[data-action="team"][data-value="'+id+'"]:disabled').waitFor();
        assert.equal(await position(team),up);
      }
      await page.locator('.crt-key').tap();
      if (await page.locator('dialog[open]').count()) await page.getByRole('dialog').getByRole('button',{name:'Advance day'}).tap();
      await page.locator('.return-notice').waitFor();
      assert.ok(await team.isEnabled());
      await page.goto(url+'#agent/rook');
      await meet.tap();
      assert.equal(await position(meet),down);
      assert.ok(await meet.isDisabled());
    } finally {
      await page.close();
    }
  });
  for (const disposition of ['send','hold']) {
    for (const belief of disposition === 'hold' ? [null] : ['credit','doubt']) {
      await t.test(belief ? 'cable '+belief : 'hold without a verdict', async () => {
        const page = await browser.newPage({viewport:{width:360,height:640},hasTouch:true});
        try {
          await page.clock.setFixedTime(new Date(save.savedAt));
          await page.goto(url);
          await page.evaluate(([key,save]) => localStorage.setItem(key,JSON.stringify(save)),[key,save]);
          await page.reload();
          await page.locator('.report-row[href="#report/R-002"]').tap();
          const verdict = page.locator(belief ? `button[value="send"][data-belief="${belief}"]` : 'button[value="hold"]');
          const grade = disposition === 'hold' ? 'F' : 'C';
          if (grade === 'C') {
            await page.getByLabel('Compare with').selectOption('agent-record');
            await page.getByRole('link',{name:/Open .+ personnel file/}).click();
            await page.locator('.bf-grade').filter({hasText:'Court papers'}).locator('input[value="C"]').check();
            await page.goBack();
          }
          await page.getByLabel('Compare with').selectOption('R-002/document');
          const evidence = page.locator('.evidence-item:visible p').first();
          await evidence.evaluate(el => el.scrollIntoView({block:'center'}));
          const before = await evidence.boundingBox();
          const control = await verdict.boundingBox();
          assert.ok(before.y >= 0 && before.y + before.height <= control.y);
          assert.ok(control.y + control.height <= 640);
          await verdict.tap();
          await page.locator('.filing-receipt').waitFor();
          const decision = await page.evaluate(key =>
            JSON.parse(localStorage.getItem(key)).files.find(f => f.id === 'R-002').decision,key);
          assert.equal(decision.belief,belief);
          assert.equal(decision.disposition,disposition);
          assert.equal(decision.sourceGrade,grade);
          await page.reload();
          assert.equal(await page.locator('.filing-dock button').count(),0);
          assert.ok((await page.locator('.receipt-mark').textContent()).includes(disposition === 'hold' ? 'Held at station' : belief === 'credit' ? 'Credited' : 'Doubted'));
          await page.locator('.filing-receipt a').tap();
          assert.notEqual(new URL(page.url()).hash,'#report/R-002');
          await page.locator('.filing-dock').waitFor();
        } finally {
          await page.close();
        }
      });
    }
  }
  await t.test('low standing never closes the cable keys: a cable filed before the event counts at once', async () => {
    const page = await browser.newPage({viewport:{width:320,height:568}});
    try {
      await page.clock.setFixedTime(new Date(save.savedAt));
      await page.goto(url);
      await page.evaluate(([key,save]) => localStorage.setItem(key,JSON.stringify({...save,trust:-6})),[key,save]);
      await page.reload();
      await page.locator('.report-row[href="#report/R-002"]').click();
      const dock = page.locator('.filing-dock');
      await dock.getByRole('button',{name:'Hold at station'}).waitFor();
      assert.equal(await dock.getByRole('button').count(),3);
      assert.doesNotMatch(await dock.innerText(),/HQ can no longer act/);
      await dock.getByRole('button',{name:/Cable.*true/i}).click();
      await page.locator('.filing-receipt').waitFor();
      const order = await page.evaluate(key => JSON.parse(localStorage.getItem(key)).files.find(f => f.id === 'R-002').decision,key);
      assert.equal(order.disposition,'send');
      assert.equal(order.delay,0);
      assert.equal(order.acted,true);
    } finally {
      await page.close();
    }
  });
  await t.test('installed phone pins the header and seats the filing bar and receipt at the foot of the scrolling report', async () => {
    const page = await browser.newPage({viewport:{width:390,height:844}});
    try {
      const client = await page.context().newCDPSession(page);
      await page.addInitScript(() => Object.defineProperty(navigator,'standalone',{value:true}));
      await client.send('Emulation.setSafeAreaInsetsOverride',{insets:{top:47,bottom:34}});
      await page.clock.setFixedTime(new Date(save.savedAt));
      await page.goto(url);
      await page.evaluate(([key,save]) => localStorage.setItem(key,JSON.stringify({...save,trust:-6})),[key,save]);
      await page.reload();
      await page.locator('.report-row[href="#report/R-002"]').click();
      for (const selector of ['.filing-dock','.filing-receipt']) {
        const bar = page.locator(selector);
        await bar.waitFor();
        await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
        const rect = await bar.boundingBox();
        assert.equal(rect.y + rect.height,844);
        const end = await page.locator('main').evaluate(el => el.lastElementChild.getBoundingClientRect().bottom);
        assert.ok(end <= rect.y + 1,'the end of the report scrolls clear of the bar');
        const controls = await bar.locator(selector === '.filing-dock' ? '.filing-choices' : '.text-link').boundingBox();
        assert.ok(rect.y + rect.height - (controls.y + controls.height) <= 8 + 34);
        if (selector === '.filing-dock') await bar.getByRole('button',{name:'Hold at station'}).click();
      }
      const receipt = page.locator('.filing-receipt');
      await receipt.evaluate(el => el.replaceChildren());
      assert.equal(await receipt.boundingBox(),null);
      await page.locator('.main-nav a[href="#station"]').click();
      await page.locator('.next-decision').waitFor();
      assert.equal(await page.locator('.filing-dock,.filing-receipt,.site-footer').count(),0);
      assert.equal(await page.locator('.shell').evaluate(el => getComputedStyle(el).paddingBottom),'0px');
      await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
      assert.equal(Math.round((await page.locator('.site-header').boundingBox()).y),0,'the header stays pinned while the page scrolls');
    } finally {
      await page.close();
    }
  });
  await t.test('the return distinguishes evidence at filing from later arrivals', async () => {
    const page = await browser.newPage({viewport:{width:360,height:640}});
    try {
      await page.clock.setFixedTime(new Date(save.savedAt));
      await page.goto(url);
      await page.evaluate(([key,save]) => localStorage.setItem(key,JSON.stringify(save)),[key,save]);
      await page.reload();
      assert.match(await page.locator('.next-decision').innerText(), /^(HQ request|Next decision): .+ —\s+file/i);
      await page.locator('.report-row[href="#report/R-002"]').click();
      assert.match(await page.locator('.estimate-card:visible').innerText(), /Before the returns/);
      await page.getByLabel('Compare with').selectOption('agent-record');
      assert.match(await page.locator('.source-card:visible').innerText(), /No settled accounts/);
      await page.getByLabel('Compare with').selectOption('R-002/document');
      assert.match(await page.locator('.return-sheet:visible').innerText(), /Bar Association expenses/);
      assert.equal(await page.locator('.carbon-copy').count(),0);
      await page.locator('button[value=send][data-belief=doubt]').click();
      for (let day = 1; day < 3; day++) {
        await page.getByRole('button',{name:'Advance day'}).click();
        const dialog = page.getByRole('dialog');
        if (await dialog.isVisible()) await dialog.getByRole('button',{name:'Advance day'}).click();
      }
      assert.match(await page.locator('.return-notice').textContent(), /Day 3 begins/);
      const finding = page.locator('.finding');
      assert.match(await finding.innerText(), /You doubted the claim/);
      assert.match(await finding.locator('ul').innerText(), /Bar Association expenses/);
      assert.doesNotMatch(await finding.locator('ul').innerText(), /Sector digest|Liaison Mission/);
      assert.match(await finding.locator('small').innerText(), /Received after filing.*Sector digest/);
      await page.getByLabel('Read paper').selectOption('R-002/document/copy');
      await page.getByRole('button',{name:'Compare original · Veyr Bar Association expenses'}).click();
      assert.equal(await page.getByLabel('Compare with').inputValue(),'R-002/document');
      assert.equal(await page.locator('.desk-paper:visible').count(),2);
    } finally {
      await page.close();
    }
  });
  await t.test('an accidental row can be corrected on the saved receipt', async () => {
    const page = await browser.newPage({viewport:{width:320,height:568},hasTouch:true});
    try {
      await page.clock.install({time:new Date(save.savedAt)});
      await page.clock.pauseAt(new Date(save.savedAt+1000));
      await page.goto(url);
      await page.evaluate(([key,save]) => localStorage.setItem(key,JSON.stringify(save)),[key,save]);
      await page.reload();
      await page.locator('.report-row[href="#report/R-002"]').tap();
      await page.clock.fastForward(10 * 60 * 60 * 1000);
      await page.reload();
      assert.match(await page.locator('.strip-date').innerText(), /day\s+1/i);
      assert.equal(await page.locator('.filing-stakes').count(),0);
      await page.locator('button[value=hold]').tap();
      await page.reload();
      await page.getByRole('button',{name:'Undo filing R-002'}).tap();
      assert.equal(await page.locator('.filing-dock button').count(),3);
      await page.locator('button[value=send][data-belief=doubt]').tap();
      await page.clock.fastForward(8001);
      assert.equal(await page.getByRole('button',{name:'Undo filing R-002'}).count(),0);
      await page.reload();
      assert.equal(await page.getByRole('button',{name:'Undo filing R-002'}).count(),0);
      assert.equal(await page.locator('.receipt-mark').innerText(),'DOUBTED · SENT TO HQ');
    } finally {
      await page.close();
    }
  });

});
