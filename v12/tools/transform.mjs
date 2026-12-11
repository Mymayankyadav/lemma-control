// Run the v12 transform over jobs: node transform.mjs jobs.json transform.js report.jsonl stylesDir
// Styles are served from the rewritten v12 styles dir so the page lays out as it will in the output.
import { createRequire } from 'module';
import fs from 'fs';
import path from 'path';
const require = createRequire('/tmp/work/tools/node_modules/');
const { chromium } = require('playwright-core');
const sparticuz = (await import('/tmp/work/tools/node_modules/@sparticuz/chromium/build/index.js')).default;
const [jobsFile, fnFile, reportFile, stylesDir] = process.argv.slice(2);
const jobs = JSON.parse(fs.readFileSync(jobsFile, 'utf8'));
const fnSrc = fs.readFileSync(fnFile, 'utf8');
const conc = Number(process.env.CONC || 4);
const browser = await chromium.launch({ executablePath: await sparticuz.executablePath(), args: [...sparticuz.args, '--font-render-hinting=none'], headless: true });
const out = fs.createWriteStream(reportFile, { flags: process.env.APPEND ? 'a' : 'w' });
const ctxs = new Map();
async function ctx(w, h) {
  const k = `${w}x${h}`;
  if (!ctxs.has(k)) {
    const c = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1 });
    await c.route('**/*', async (route) => {
      const url = route.request().url();
      if (url.startsWith('data:')) return route.continue();
      if (!url.startsWith('file://')) return route.abort();
      const p = decodeURIComponent(new URL(url).pathname);
      if (p.endsWith('.css')) {
        const alt = path.join(stylesDir, path.basename(p));
        if (fs.existsSync(alt)) return route.fulfill({ status: 200, contentType: 'text/css', body: fs.readFileSync(alt) });
      }
      return route.continue();
    });
    ctxs.set(k, c);
  }
  return ctxs.get(k);
}
let i = 0, done = 0, failed = 0;
const t0 = Date.now();
async function worker() {
  while (i < jobs.length) {
    const job = jobs[i++];
    const c = await ctx(job.w, job.h);
    const page = await c.newPage();
    try {
      await page.goto('file://' + job.src, { waitUntil: 'load', timeout: 60000 });
      await page.evaluate(() => document.fonts.ready);
      await page.waitForTimeout(job.settle || 120);
      const rep = await page.evaluate(`(${fnSrc})(${JSON.stringify(job.args)})`);
      const htmlText = await page.evaluate(() => '<!doctype html>\n' + document.documentElement.outerHTML + '\n');
      fs.mkdirSync(path.dirname(job.out), { recursive: true });
      fs.writeFileSync(job.out, htmlText);
      out.write(JSON.stringify({ id: job.id, ...rep }) + '\n');
      done++;
    } catch (e) {
      failed++;
      out.write(JSON.stringify({ id: job.id, error: String(e).slice(0, 500) }) + '\n');
    } finally {
      await page.close();
    }
    if ((done + failed) % 100 === 0) console.error(`progress ${done + failed}/${jobs.length} ${((Date.now() - t0) / 1000).toFixed(0)}s`);
  }
}
await Promise.all(Array.from({ length: conc }, worker));
out.end();
await browser.close();
console.log(`done ${done}, failed ${failed}, ${((Date.now() - t0) / 1000).toFixed(1)}s`);
