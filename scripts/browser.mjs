import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { mkdir } from 'node:fs/promises';
import { chromium } from 'playwright';
import AxeBuilder from '@axe-core/playwright';
const server = spawn(process.execPath, ['node_modules/astro/astro.js', 'preview', '--host', '127.0.0.1', '--port', '4321'], { stdio: 'inherit' });
const base = 'http://127.0.0.1:4321';
let browser;
try {
  let ready = false;
  for (let i=0;i<60;i++) {
    try { if ((await fetch(base)).ok) {ready=true;break;} } catch {}
    await new Promise(r=>setTimeout(r,500));
  }
  assert.ok(ready,'Preview server not available');
  await mkdir('qa-screenshots',{recursive:true});
  browser = await chromium.launch();
  for (const [name,width,height] of [['desktop',1440,1000],['mobile',390,844],['small-mobile',320,720]]) {
    const context = await browser.newContext({viewport:{width,height},deviceScaleFactor:1});
    const page = await context.newPage();
    const errors=[];
    page.on('pageerror', e=>errors.push(e.message));
    for (const route of ['/','/knowledge/','/science/','/history/','/lifestyle/','/education/','/guides/','/search/','/about/','/editorial-policy/','/privacy/']) {
      const response=await page.goto(base+route);
      assert.equal(response?.status(),200,route);
      await page.evaluate(()=>document.fonts.ready);
      assert.equal(await page.locator('h1').count(),1,route);
      assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth <= innerWidth+1),name+' horizontal overflow '+route);
      if (route === '/') {
        const nav = page.locator('nav[aria-label="मुख्य मेनू"]');
        for (const link of await nav.getByRole('link').all()) {
          const box = await link.boundingBox();
          assert.ok(box && box.x >= 0 && box.x+box.width <= width+1, name+' hidden menu link');
        }
      }
      const {violations}=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21aa']).analyze();
      assert.deepEqual(violations.map(v=>({id:v.id,nodes:v.nodes.map(n=>n.target)})),[],name+' accessibility '+route);
      if (['/','/science/','/search/'].includes(route)) await page.screenshot({path:'qa-screenshots/'+name+'-'+(route==='/'?'home':route.split('/')[1])+'.png',fullPage:true});
    }
    await page.goto(base+'/');
    await page.getByRole('link',{name:'विषय देखें'}).click();
    assert.match(page.url(),/#topics$/);
    await page.locator('nav[aria-label="मुख्य मेनू"]').getByRole('link',{name:'विज्ञान',exact:true}).click();
    assert.match(page.url(),/science\/$/);
    await page.getByRole('link',{name:'खोजें'}).click();
    await page.getByRole('searchbox').fill('विज्ञान');
    assert.match(await page.locator('#result-count').innerText(),/कोई लेख नहीं मिला/);
    assert.deepEqual(errors,[],name+' browser errors');
    await context.close();
  }
  console.log('Browser checks passed at 1440, 390 and 320 pixels.');
} finally {
  await browser?.close();
  server.kill('SIGTERM');
}
