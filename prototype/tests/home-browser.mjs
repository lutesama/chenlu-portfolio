// Run against a local dev server; PLAYWRIGHT_MODULE may point to an existing runtime.
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { mkdtemp } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
const { chromium } = createRequire(import.meta.url)(process.env.PLAYWRIGHT_MODULE || 'playwright');
const origin = process.env.TEST_ORIGIN || 'http://localhost:3000';
const englishRoutes = ['/', '/interviewing-ai-manovich', '/shaonian', '/nature', '/knowledge-in-place', '/platforms-fandom-public-knowledge', '/aesop-cultural-collaborations', '/about', '/publications', '/photography'];
const routes = [...englishRoutes, ...englishRoutes.map(route=>route==='/'?'/zh':'/zh'+route)];
const screenshots = await mkdtemp(path.join(tmpdir(), 'portfolio-ia-'));
const browser = await chromium.launch({channel: 'chrome', headless: true});
try {
  for (const width of [1440, 390]) {
    const sharedHeaderGeometry={};
    const page = await browser.newPage({viewport: {width, height: 900}, reducedMotion: 'reduce'});
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    for (const route of routes) {
      const zh=route==='/zh'||route.startsWith('/zh/');
      const base=zh?(route.slice(3)||'/'):route;
      const navigation=zh?[['/zh#selected','案例'],['/zh/publications','文章与出版'],['/zh/photography','摄影'],['/zh/about','关于'],[base,'英文']]:[['/#selected','Cases'],['/publications','Publications'],['/photography','Photography'],['/about','About'],[base==='/'?'/zh':'/zh'+base,'CN']];
      if(base!=='/')navigation.unshift([zh?'/zh':'/','Chen Lu']);
      assert.equal((await page.goto(origin + route, {waitUntil:'domcontentloaded'})).status(), 200, route);
      await page.evaluate(() => document.fonts.ready);
      assert.equal(await page.evaluate(() => document.fonts.status), 'loaded', route + ' fonts');
      assert.equal(await page.locator('html').getAttribute('lang'),zh?'zh-CN':'en',route+' language');
      await page.evaluate(()=>Promise.all([...document.images].map(img=>{img.loading='eager';return img.decode()})));
      await page.evaluate(() => scrollTo(0, 0));
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false, route + ' overflow');
      assert.deepEqual(await page.locator('[data-site-header] a').evaluateAll(links => links.map(a => [a.getAttribute('href'), a.textContent])), navigation);
      assert.equal(await page.locator('[data-language-switch] [aria-current="true"]').innerText(),zh?'中文':'EN');
      assert.equal((await page.locator('[data-language-switch]').innerText()).replace(/\s/g,''),zh?'英文/中文':'EN/CN');
      assert.equal(await page.locator('[data-site-header] .brand').count(),base==='/'?0:1);
      const geometry=await page.locator('[data-site-header]').evaluate(header=>{
        const rect=e=>{const r=e.getBoundingClientRect();return [r.x,r.y,r.width,r.height];};
        return [rect(header),...Array.from(header.querySelector('nav').children,e=>[...rect(e),getComputedStyle(e).fontSize,getComputedStyle(e).lineHeight])];
      });
      sharedHeaderGeometry[zh]??=geometry;
      assert.deepEqual(geometry,sharedHeaderGeometry[zh],route+' stationary shared navigation across routes');
      assert.deepEqual(geometry[0],sharedHeaderGeometry[false][0],route+' stable header shell across languages');
      assert.deepEqual(geometry.at(-1),sharedHeaderGeometry[false].at(-1),route+' stable language-switch position');
      assert.equal(await page.locator('[data-site-header] nav').evaluate(e=>getComputedStyle(e).gap),width===1440?'32px':'14px');
      if (width === 390 && base !== '/') {
        const rows = await page.locator('[data-site-header] a').evaluateAll(links => links.map(a => {
          const r = a.getBoundingClientRect(); return {top: r.top, bottom: r.bottom};
        }));
        assert.ok(rows.slice(1).every(r => r.top >= rows[1].top), route + ' reachable wrapping mobile nav');
        assert.ok(rows[0].bottom <= rows[1].top, route + ' brand above navigation');
      }
      // Reach every header link, including the language switch, with the keyboard.
      await page.evaluate(() => { document.activeElement.blur(); window.scrollTo(0, 0); });
      await page.goto(origin + route, {waitUntil:'domcontentloaded'});
      const focused = [];
      for (let step = 0; step < 8 && focused.length < navigation.length; step++) {
        await page.keyboard.press('Tab');
        const item = await page.evaluate(() => {
          const a = document.activeElement;
          if (!a.closest('[data-site-header]')) return null;
          const style = getComputedStyle(a), rect = a.getBoundingClientRect();
          return {href: a.getAttribute('href'), outline: style.outlineStyle, height: rect.height, left: rect.left, right: rect.right};
        });
        if (item) {
          assert.notEqual(item.outline, 'none', route + ' focus');
          assert.ok(item.height >= 44 && item.left >= 0 && item.right <= width, route + ' tap target');
          focused.push(item.href);
        }
      }
      assert.deepEqual(focused, navigation.map(([href]) => href), route + ' keyboard order');
      assert.ok(await page.locator('[data-reveal]').evaluateAll(items => items.every(e => getComputedStyle(e).opacity === '1' && getComputedStyle(e).transform === 'none')), route + ' reduced motion');
      for (const a of await page.locator('a[href^="#"], a[href="/#selected"]').all()) {
        const href = await a.getAttribute('href');
        if (href.startsWith('#')) assert.equal(await page.locator(href).count(), 1);
      }
      if (base === '/') {
        assert.equal(await page.locator('#writing, #photography').count(), 0);
        assert.equal(await page.locator('main>section h2>a').count(), 6);
        assert.equal(await page.locator('#nature h2>a, #knowledge h2>a, #platforms h2>a, #aesop h2>a').count(), 4);
      }
      if(base==='/publications'){
        assert.equal(await page.locator('#books li').count(),6);
        assert.equal(await page.locator('main section:is(#art,#science,#platforms,#place) > ul > li').count(),21);
      }
      if(base==='/photography') assert.equal(await page.locator('main [data-lightbox-trigger]').count(),27);
      if(base==='/knowledge-in-place'){
        assert.equal(await page.locator('article button').count(),4);
        assert.equal(await page.locator('section[aria-labelledby="related-heading"] li a').count(),3);
      }
      if(base==='/aesop-cultural-collaborations'){
        assert.equal(await page.locator('#paw img').count(),4);
        assert.equal(await page.locator('#teachers figure figcaption').count(),6);
      }
      await page.evaluate(()=>Promise.all([...document.images].map(img=>{img.loading='eager';return img.decode()})));
      await page.evaluate(() => { document.activeElement.blur(); scrollTo(0, 0); });
      await page.waitForTimeout(150);
      await page.screenshot({path: path.join(screenshots, (route === '/' ? 'home' : route.slice(1).replaceAll('/','-')) + '-' + width + '.png'), fullPage: true});
      await page.locator('[data-site-header] a').last().click();
      await page.waitForURL(origin+navigation.at(-1)[0]);
      assert.equal(await page.locator('html').getAttribute('lang'),zh?'en':'zh-CN',route+' switched document language');
      console.log(width, route, 'PASS');
    }
    assert.deepEqual(errors, []);
    // Verify the new pages' existing one-time reveal behavior with normal motion too.
    await page.emulateMedia({reducedMotion: 'no-preference'});
    for (const route of ['/publications', '/photography','/zh/publications','/zh/photography']) {
      await page.goto(origin + route, {waitUntil:'domcontentloaded'});
      for (const group of await page.locator('[data-reveal]').all()) {
        await group.scrollIntoViewIfNeeded();
        await page.waitForFunction(element => getComputedStyle(element).opacity === '1', await group.elementHandle());
        assert.equal(await group.evaluate(e => getComputedStyle(e).opacity), '1');
      }
    }
    await page.close();
  }
  console.log('Screenshots:', screenshots);
} finally {
  await browser.close();
}
