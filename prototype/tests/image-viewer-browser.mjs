import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)(process.env.PLAYWRIGHT_MODULE || 'playwright');
const browser = await chromium.launch({channel:'chrome'});
try {
 for (const width of [1440,390]) {
  const page = await browser.newPage({viewport:{width,height:900}, reducedMotion:'reduce'});
  const errors=[];
  page.on('pageerror',error=>errors.push(error.message));
  for (const route of ['/photography','/zh/photography']) {
    await page.goto((process.env.TEST_ORIGIN || 'http://localhost:3000') + route, {waitUntil:'domcontentloaded'});
    // Server HTML is visible before the client interaction layer is ready.
    await page.waitForLoadState('networkidle');
    const trigger=page.locator('[data-lightbox-trigger]').first();
    const second=page.locator('[data-lightbox-trigger]').nth(1);
    const initialSrc=await trigger.getAttribute('data-lightbox-src');
    assert.equal(await page.locator('dialog img').count(),0);
    await trigger.scrollIntoViewIfNeeded();
    const scrollBefore=await page.evaluate(()=>scrollY);
    await trigger.focus();
    await page.keyboard.press('Enter');
    const close=page.getByRole('button',{name:route.startsWith('/zh')?'关闭放大图片':'Close enlarged image',exact:true});
    await close.waitFor({state:'visible'});
    assert.ok(await close.evaluate(e=>e===document.activeElement));
    const dialog=page.getByRole('dialog',{name:route.startsWith('/zh')?'图片查看器':'Image viewer'});
    assert.equal(await dialog.locator('img').getAttribute('src'),initialSrc);
    assert.equal(await dialog.locator('[data-lightbox-count]').textContent(),'1 / 7');
    const previous=page.getByRole('button',{name:route.startsWith('/zh')?'上一张图片':'Previous image'});
    const next=page.getByRole('button',{name:route.startsWith('/zh')?'下一张图片':'Next image'});
    assert.equal(await previous.isDisabled(),true);
    await page.keyboard.press('ArrowLeft');
    assert.equal(await dialog.locator('img').getAttribute('src'),initialSrc);
    for(const control of [close,previous,next]) {
      const box=await control.boundingBox(); assert.ok(box.width>=44&&box.height>=44);
    }
    await page.keyboard.press('ArrowRight');
    assert.equal(await dialog.locator('img').getAttribute('src'),await second.getAttribute('data-lightbox-src'));
    await page.keyboard.press('Tab');
    assert.ok(await previous.evaluate(e=>e===document.activeElement));
    await page.keyboard.press('Tab');
    assert.ok(await next.evaluate(e=>e===document.activeElement));
    await page.keyboard.press('Tab');
    assert.ok(await close.evaluate(e=>e===document.activeElement));
    await page.keyboard.press('Shift+Tab');
    assert.ok(await next.evaluate(e=>e===document.activeElement));
    for(let index=2;index<7;index++) await next.click();
    assert.equal(await dialog.locator('[data-lightbox-count]').textContent(),'7 / 7');
    assert.equal(await next.isDisabled(),true);
    await page.keyboard.press('ArrowRight');
    assert.equal(await dialog.locator('[data-lightbox-count]').textContent(),'7 / 7');
    await previous.click();
    assert.equal(await dialog.locator('[data-lightbox-count]').textContent(),'6 / 7');
    await dialog.locator('img').evaluate(image=>image.decode());
    const imageBox=await dialog.locator('img').boundingBox();
    assert.ok(imageBox.x>=0&&imageBox.x+imageBox.width<=width);
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
    assert.equal(await dialog.evaluate(e=>getComputedStyle(e).transitionDuration),'0s');
    await page.keyboard.press('Escape');
    await dialog.waitFor({state:'hidden'});
    assert.ok(await trigger.evaluate(e=>e===document.activeElement));
    assert.equal(await page.evaluate(()=>scrollY),scrollBefore);
    await page.locator('dialog img').waitFor({state:'detached'});
    assert.equal(await page.locator('dialog img').count(),0);
    console.log(width,route+' keyboard image viewer PASS');
  }

  await page.goto((process.env.TEST_ORIGIN || 'http://localhost:3000')+'/photography', {waitUntil:'domcontentloaded'});
  await page.waitForFunction(()=>document.documentElement.dataset.revealReady==='true');
  const singleton=page.locator('[data-lightbox-trigger]').nth(17);
  await singleton.click();
  assert.equal(await page.getByRole('button',{name:'Previous image'}).count(),0);
  assert.equal(await page.getByRole('button',{name:'Next image'}).count(),0);
  await page.keyboard.press('Escape');
  console.log('/photography singleton image viewer PASS');

  for(const route of ['/nature','/knowledge-in-place','/aesop-cultural-collaborations','/zh/nature','/zh/knowledge-in-place','/zh/aesop-cultural-collaborations']) {
    await page.goto((process.env.TEST_ORIGIN || 'http://localhost:3000')+route, {waitUntil:'domcontentloaded'});
    await page.waitForLoadState('networkidle');
    const trigger=page.locator('[data-lightbox-trigger]').first();
    await trigger.click();
    await page.getByRole('dialog',{name:route.startsWith('/zh')?'图片查看器':'Image viewer'}).waitFor({state:'visible'});
    await page.keyboard.press('Escape');
    assert.ok(await trigger.evaluate(e=>e===document.activeElement));
    console.log(width,route+' shared image viewer PASS');
  }
  assert.deepEqual(errors,[]);
  await page.close();
 }
} finally { await browser.close(); }
