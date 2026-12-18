import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

const { chromium } = createRequire(import.meta.url)(process.env.PLAYWRIGHT_MODULE || 'playwright');
const origin = process.env.TEST_ORIGIN || 'http://localhost:3000';
const browser = await chromium.launch({ channel: 'chrome', headless: true });

try {
  for(const width of [1440,390])for(const prefix of ['','/zh']){
    const page=await browser.newPage({viewport:{width,height:900},reducedMotion:width===390?'reduce':'no-preference'});
    for(const route of ['/publications','/knowledge-in-place','/nature']){
      await page.goto(origin+prefix+route,{waitUntil:'networkidle'});
      const links=page.locator('main a[target="_blank"]');
      if(route!='/nature') assert.ok(await links.count()>0);
      for(const link of await links.all()){
        assert.match(await link.getAttribute('rel')||'',/noreferrer/);
        assert.ok(await link.getAttribute('href'));
      }
      const link=route==='/nature'?page.locator('main>nav a').nth(1):links.first();
      await link.focus();
      assert.notEqual(await link.evaluate(e=>getComputedStyle(e).outlineStyle),'none');
      const box=await link.boundingBox();
      await link.hover();
      assert.equal((await link.boundingBox()).width,box.width);
      if(route==='/nature'){
        await link.click();
        await page.waitForURL(origin+prefix+'/nature/field-notes#project-content');
        await page.waitForFunction(()=>Math.abs(document.querySelector('main>nav').getBoundingClientRect().top)<1);
        assert.equal(await link.getAttribute('aria-current'),'page');
      }
    }
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
    await page.close();
  }
} finally {await browser.close()}
