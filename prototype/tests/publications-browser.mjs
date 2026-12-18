import {readFile} from 'node:fs/promises';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

const { chromium } = createRequire(import.meta.url)(process.env.PLAYWRIGHT_MODULE || 'playwright');
const origin = process.env.TEST_ORIGIN || 'http://localhost:3000';
const browser = await chromium.launch({ channel: 'chrome', headless: true });

try {
  for(const width of [1440,390])for(const prefix of ['','/zh']){
    const page=await browser.newPage({viewport:{width,height:900},reducedMotion:width===390?'reduce':'no-preference'});
    await page.goto(origin+prefix+'/publications',{waitUntil:'networkidle'});
    assert.equal(await page.locator('#books li').count(),6);
    const rows=page.locator('main section:is(#art,#science,#platforms,#place)>ul>li');
    assert.equal(await rows.count(),21);
    for(const row of await rows.all())assert.ok(await row.locator('a, details summary').count()>0);
    const pdfs=await page.locator('main a[href$=".pdf"]').evaluateAll(items=>items.map(i=>i.getAttribute('href')));
    assert.ok(pdfs.some(h=>h.endsWith('ian-cheng.pdf')));
    for(const href of new Set(pdfs)){
      if(!href.startsWith('/'))continue;
      const response=await page.request.get(origin+href);
      assert.equal(response.status(),200);
      assert.match(response.headers()['content-type'],/application\/pdf/);
      assert.deepEqual(await response.body(),await readFile(new URL('../public'+href,import.meta.url)));
    }
    await page.locator('[data-language-switch] a').click();
    await page.waitForURL(origin+(prefix?'':'/zh')+'/publications');
    assert.equal(await page.locator('h1').innerText(),prefix?'Writing & Publications':'文章与出版');
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
    await page.close();
  }
} finally {await browser.close()}
