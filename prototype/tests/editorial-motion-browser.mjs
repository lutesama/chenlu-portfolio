import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

const { chromium } = createRequire(import.meta.url)(process.env.PLAYWRIGHT_MODULE || 'playwright');
const origin = process.env.TEST_ORIGIN || 'http://localhost:3000';
const browser = await chromium.launch({ channel: 'chrome', headless: true });

try {
  for(const width of [1440,390])for(const prefix of ['','/zh']){
    const page=await browser.newPage({viewport:{width,height:900},reducedMotion:width===390?'reduce':'no-preference'});
    await page.goto(origin+prefix+'/',{waitUntil:'networkidle'});
    const links=page.locator('main>section h2>a');
    assert.equal(await links.count(),6);
    assert.equal(await links.locator('svg').count(),0);
    for (const link of await links.all()){
      await link.focus();
      assert.notEqual(await link.evaluate(e=>getComputedStyle(e).outlineStyle),'none');
    }
    const books=page.locator('#knowledge figure');
    assert.equal(await books.count(),4);
    assert.equal(await books.evaluateAll(items=>new Set(items.map(i=>i.offsetTop)).size),width===390?2:1);
    for(const media of await page.locator('[data-reveal]').all()){
      await media.scrollIntoViewIfNeeded();
      await page.waitForFunction(el=>getComputedStyle(el).opacity==='1',await media.elementHandle());
    }
    assert.equal(await page.locator('#nature nav a').count(),4);
    assert.equal(await page.locator('#shaonian img').count(),0);
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
    await page.close();
  }
} finally {await browser.close()}
