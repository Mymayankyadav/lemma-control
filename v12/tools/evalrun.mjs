// Load frames in Chromium and evaluate a JS function file in each; write JSON lines of results.
// Usage: node evalrun.mjs jobs.json fn.js out.jsonl   (CONC env)
// jobs: [{id, src, w, h}]  fn.js: a JS expression evaluating to an (async) function (args) => result
import { createRequire } from 'module';
import fs from 'fs';
const require = createRequire('/tmp/work/tools/node_modules/');
const { chromium } = require('playwright-core');
const sparticuz = (await import('/tmp/work/tools/node_modules/@sparticuz/chromium/build/index.js')).default;
const exe = await sparticuz.executablePath();
const jobs = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
const fnSrc = fs.readFileSync(process.argv[3], 'utf8');
const outPath = process.argv[4];
const out = fs.createWriteStream(outPath, { flags: 'w' });
const concurrency = Number(process.env.CONC || 4);
const browser = await chromium.launch({ executablePath: exe, args: [...sparticuz.args, '--font-render-hinting=none'], headless: true });
const contexts = new Map();
async function ctxFor(w, h) {
  const key = `${w}x${h}`;
  if (!contexts.has(key)) {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1 });
    await ctx.route('**/*', (route) => {
      const url = route.request().url();
      if (url.startsWith('file://') || url.startsWith('data:')) return route.continue();
      return route.abort();
    });
    contexts.set(key, ctx);
  }
  return contexts.get(key);
}
let n = 0, failed = 0;
const queue = jobs.slice();
async function worker() {
  while (queue.length) {
    const j = queue.shift();
    const ctx = await ctxFor(j.w, j.h);
    const page = await ctx.newPage();
    try {
      await page.goto('file://' + j.src, { waitUntil: 'load', timeout: 60000 });
      await page.evaluate(() => document.fonts && document.fonts.ready);
      if (j.settle) await page.waitForTimeout(j.settle);
      const res = await page.evaluate(`(${fnSrc})(${JSON.stringify(j.args || {})})`);
      out.write(JSON.stringify({ id: j.id, ...res }) + '\n');
    } catch (e) {
      failed++;
      out.write(JSON.stringify({ id: j.id, error: String(e).slice(0, 400) }) + '\n');
    } finally {
      await page.close();
    }
    n++;
    if (n % 100 === 0) console.log(`${n}/${jobs.length} (failed ${failed})`);
  }
}
const t0 = Date.now();
await Promise.all(Array.from({ length: concurrency }, worker));
await browser.close();
out.end();
console.log(`done ${n}, failed ${failed}, ${(Date.now()-t0)/1000}s`);
