// Exercise production Link hydration: direct-route tests cannot catch broken dynamic imports.
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)(process.env.PLAYWRIGHT_MODULE || 'playwright');
const origin = process.env.TEST_ORIGIN || 'http://localhost:3000';
const browser = await chromium.launch({ channel: 'chrome', headless: true });
try {
  for (const width of [1440, 390]) {
    const page = await browser.newPage({ viewport: { width, height: 900 } });
    const errors = [];
    const networkErrors = [];
    page.on('pageerror', error => errors.push(error.message));
    page.on('console', message => { if (message.type() === 'error') networkErrors.push(message.text()); });
    page.on('requestfailed', request => { if (['document', 'fetch', 'script'].includes(request.resourceType())) networkErrors.push([request.url(), request.failure()?.errorText]); });
    for (const prefix of ['', '/zh']) {
      await page.goto(origin + (prefix || '/'), { waitUntil: 'domcontentloaded' });
      await page.evaluate(() => document.fonts.ready);
      assert.equal(await page.evaluate(() => document.fonts.status), 'loaded');
      await page.waitForFunction(() => document.documentElement.dataset.revealReady === 'true');
      await page.evaluate(() => { window.__navigationCheck = true; });
      for (const slug of ['about', 'publications', 'photography']) {
        const route = prefix + '/' + slug;
        const ready = await page.evaluate(() => ({ reveal: document.documentElement.dataset.revealReady, navigation: typeof window[Symbol.for('vinext.navigationRuntime')]?.functions.navigate }));
        await page.locator(`[data-site-header] a[href="${route}"]`).click();
        await page.waitForURL(origin + route, { timeout: 30000, waitUntil: 'domcontentloaded' });
        if (await page.evaluate(() => window.__navigationCheck) !== true) console.error('Client navigation diagnostic', { route, ready, errors, networkErrors });
        assert.equal(await page.evaluate(() => window.__navigationCheck), true, 'client navigation must not reload');
        assert.equal(await page.locator('h1').count(), 1);
        // Image decoding is covered separately; navigation needs page markup,
        // not the load event of every in-flight photograph on a cold connection.
        assert.equal((await page.reload({ waitUntil: 'domcontentloaded' })).status(), 200);
        if (slug === 'photography') {
          await page.waitForFunction(() => document.documentElement.dataset.revealReady === 'true');
        }
        await page.evaluate(() => { window.__navigationCheck = true; });
        console.log(width, route, 'client navigation and hard refresh PASS');
      }
      await page.locator(`[data-site-header] a[href="${prefix || '/'}#selected"]`).click();
      await page.waitForURL(origin + (prefix ? prefix + '#selected' : '/#selected'), { waitUntil: 'domcontentloaded' }).catch(async error => {
        console.error('Cases navigation diagnostic', {width, prefix, url:page.url(), errors, state:await page.evaluate(() => ({ready:document.readyState, reveal:document.documentElement.dataset.revealReady, marker:window.__navigationCheck, title:document.title}))});
        throw error;
      });
      assert.equal(await page.evaluate(() => window.__navigationCheck), true);
      for (const slug of ['nature', 'knowledge-in-place', 'platforms-fandom-public-knowledge', 'aesop-cultural-collaborations']) {
        const route = prefix + '/' + slug;
        await page.goto(origin + route, { waitUntil: 'domcontentloaded' });
        assert.equal((await page.reload({ waitUntil: 'domcontentloaded' })).status(), 200);
        await page.waitForLoadState('networkidle');
        await page.evaluate(() => { window.__navigationCheck = true; });
        await page.locator(`[data-site-header] a[href="${prefix}/about"]`).click();
        await page.waitForURL(origin + prefix + '/about', { waitUntil: 'domcontentloaded' });
        await page.locator('[data-site-header] .brand').click();
        await page.waitForURL(origin + (prefix || '/'), { waitUntil: 'domcontentloaded' });
        assert.equal(await page.evaluate(() => window.__navigationCheck), true);
        console.log(width, route, 'case header and brand navigation PASS');
      }
    }
    assert.deepEqual(errors, []);
    await page.close();
  }
} finally {
  await browser.close();
}
