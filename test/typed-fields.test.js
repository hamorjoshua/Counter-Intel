import test from 'node:test';
import assert from 'node:assert/strict';
import {existsSync} from 'node:fs';
import {readFile} from 'node:fs/promises';
import {createServer} from 'vite';
import {chromium} from 'playwright-core';

test('the casefile specimen retains every saved report’s typed text on every enclosure face', async t => {
  const server = await createServer({server:{host:'127.0.0.1',port:0},logLevel:'error'});
  await server.listen();
  t.after(() => server.close());
  const url = new URL('docs/ui/casefile/specimen.html',server.resolvedUrls.local[0]).href;
  const executablePath = process.env.CHROMIUM_PATH ||
    (existsSync('/usr/bin/chromium') ? '/usr/bin/chromium' : chromium.executablePath());
  const browser = await chromium.launch({executablePath});
  t.after(() => browser.close());
  for (const posting of ['day-1','day-30','day-30-competent']) {
    await t.test(posting, async () => {
      const save = JSON.parse(await readFile(new URL('../docs/ui/saves/'+posting+'.json',import.meta.url)));
      const page = await browser.newPage({reducedMotion:'reduce'});
      try {
        await page.addInitScript({path:'scripts/paper-checks.js'});
        await page.clock.setFixedTime(new Date(save.savedAt));
        await page.goto(url);
        await page.evaluate(s => localStorage.setItem('counterintel-casefile-specimen-v1',JSON.stringify(s)),save);
        await page.reload();
        for (const report of save.files) {
          await page.goto(url+'#report/'+report.id);
          await page.locator('form[data-report="'+report.id+'"]').waitFor();
          await page.evaluate(() => document.fonts.ready);
          for (const width of [360,390,430]) {
            await page.setViewportSize({width,height:844});
            const issues = await page.evaluate(() => checkReportLeaves());
            assert.deepEqual(issues,[],report.id+' at '+width+'px: '+JSON.stringify(issues.slice(0,3)));
          }
          if (report.decision) {
            assert.equal(await page.locator('.grade-choice input:checked').inputValue(),report.decision.sourceGrade);
          }
        }
      } finally {
        await page.close();
      }
    });
  }
});
