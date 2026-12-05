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
            await page.locator('[data-open-paper="agent-record"]').click();
            await page.getByRole('link',{name:/Review grades/}).click();
            await page.locator('.grade-field').filter({hasText:'Standing grade · Court papers'}).locator('input[value="C"]').check();
            await page.goBack();
          }
          await page.locator('[data-open-paper="R-002/document"]').click();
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
  await t.test('after the deadline only Hold is available', async () => {
    const page = await browser.newPage({viewport:{width:320,height:568}});
    try {
      await page.clock.setFixedTime(new Date(save.savedAt));
      await page.goto(url);
      await page.evaluate(([key,save]) => localStorage.setItem(key,JSON.stringify({...save,trust:-6})),[key,save]);
      await page.reload();
      await page.locator('.report-row[href="#report/R-002"]').click();
      const dock = page.locator('.filing-dock');
      assert.equal(await dock.getByRole('button').count(),1);
      assert.match(await dock.innerText(),/HQ can no longer act/);
      await dock.getByRole('button',{name:'Hold at station'}).click();
      await page.locator('.filing-receipt').waitFor();
      const order = await page.evaluate(key => JSON.parse(localStorage.getItem(key)).files.find(f => f.id === 'R-002').decision,key);
      assert.equal(order.belief,null);
      assert.equal(order.disposition,'hold');
      assert.equal(order.acted,false);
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
      assert.match(await page.locator('.desk-brief').innerText(), /true or false, or hold/);
      assert.equal(await page.locator('.routing-panel a[href="#report/R-002"]').count(),1);
      await page.locator('.report-row[href="#report/R-002"]').click();
      assert.match(await page.locator('.estimate-card:visible').innerText(), /Before the returns/);
      await page.locator('[data-open-paper="agent-record"]').click();
      assert.match(await page.locator('.source-card:visible').innerText(), /No settled accounts/);
      await page.locator('[data-open-paper="R-002/document"]').click();
      assert.match(await page.locator('.return-sheet:visible').innerText(), /Bar association expenses/);
      assert.equal(await page.locator('.carbon-copy').count(),0);
      await page.locator('button[value=send][data-belief=doubt]').click();
      for (let day = 1; day < 3; day++) {
        await page.getByRole('button',{name:'Advance day'}).click();
        const dialog = page.getByRole('dialog');
        if (await dialog.isVisible()) await dialog.getByRole('button',{name:'Advance day'}).click();
      }
      assert.match(await page.locator('.return-notice').innerText(), /Day 3 begins/);
      const finding = page.locator('.finding');
      assert.match(await finding.innerText(), /You doubted the claim/);
      assert.match(await finding.locator('ul').innerText(), /Bar association expenses/);
      assert.doesNotMatch(await finding.locator('ul').innerText(), /Sector digest|Western liaison desk/);
      assert.match(await finding.locator('small').innerText(), /Received after filing.*Sector digest/);
      const copyTab = page.locator('[data-open-paper="R-002/document/copy"]');
      assert.match(await copyTab.innerText(),/copy/i);
      await copyTab.click();
      await page.getByRole('button',{name:'Compare original · Bar association expenses'}).click();
      assert.equal(await page.locator('.paper-bay').nth(1).locator('.desk-paper').getAttribute('data-paper'),'R-002/document');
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
