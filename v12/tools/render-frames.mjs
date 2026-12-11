// Render static HTML frames to images with the pre-installed Playwright Chromium.
// Usage: node render.mjs jobs.json
// jobs.json: [{ "src": "/abs/frame.html", "out": "/abs/out.png", "w": 390, "h": 844, "scale": 2, "type": "png" }]
// Network is blocked: only file:// requests are allowed.
import { createRequire } from 'module';
import fs from 'fs';
import path from 'path';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');

const jobs = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
const concurrency = Number(process.env.CONC || 6);
const browser = await chromium.launch();
const contexts = new Map();
async function ctxFor(w, h, scale) {
  const key = `${w}x${h}@${scale}`;
  if (!contexts.has(key)) {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: scale, javaScriptEnabled: true });
    await ctx.route('**/*', (route) => {
      const url = route.request().url();
      if (url.startsWith('file://') || url.startsWith('data:')) return route.continue();
      return route.abort();
    });
    contexts.set(key, ctx);
  }
  return contexts.get(key);
}
let done = 0, failed = 0;
const queue = jobs.slice();
async function worker() {
  while (queue.length) {
    const j = queue.shift();
    if (j.skipExisting !== false && fs.existsSync(j.out)) { done++; continue; }
    const ctx = await ctxFor(j.w, j.h, j.scale || 1);
    const page = await ctx.newPage();
    try {
      await page.goto('file://' + j.src, { waitUntil: 'load', timeout: 60000 });
      await page.evaluate(() => document.fonts && document.fonts.ready);
      if (j.waitFor) await page.waitForFunction(j.waitFor, null, { timeout: 15000 }).catch(() => {});
      await page.waitForTimeout(j.settle || 150);
      fs.mkdirSync(path.dirname(j.out), { recursive: true });
      const opts = { path: j.out, type: j.type || 'png', fullPage: !!j.fullPage };
      if (opts.type === 'jpeg') opts.quality = j.quality || 85;
      await page.screenshot(opts);
      done++;
    } catch (e) {
      failed++;
      console.error('FAIL', j.src, String(e).slice(0, 200));
    } finally {
      await page.close();
    }
    if ((done + failed) % 50 === 0) console.log(`${done + failed}/${jobs.length} (failed ${failed})`);
  }
}
await Promise.all(Array.from({ length: concurrency }, worker));
await browser.close();
console.log(`done ${done}, failed ${failed}, total ${jobs.length}`);
