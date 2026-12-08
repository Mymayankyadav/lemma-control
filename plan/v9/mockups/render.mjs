// Renders every screens/*.html in day and night to png/<name>-day.png and -night.png at deviceScaleFactor 2,
// then writes png/manifest.json for index.html. Usage: node render.mjs [filter]
// Screens set their size with <html data-size="1180x820"> (default 390x844).
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
import { readdirSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
const here = dirname(fileURLToPath(import.meta.url));
const dir = join(here, 'screens'), out = join(here, 'png');
mkdirSync(out, { recursive: true });
const filter = process.argv[2] || '';
const files = readdirSync(dir).filter(f => f.endsWith('.html') && f.includes(filter)).sort();
const browser = await chromium.launch();
const manifest = [];
for (const f of files) {
  const html = readFileSync(join(dir, f), 'utf8');
  const size = (html.match(/data-size="(\d+)x(\d+)"/) || [0, 390, 844]).slice(1).map(Number);
  const title = (html.match(/<title>([^<]*)<\/title>/) || [0, f])[1];
  const caption = (html.match(/<meta name="caption" content="([^"]*)"/) || [0, ''])[1];
  const name = f.replace(/\.html$/, '');
  for (const theme of ['day', 'night']) {
    const page = await browser.newPage({ viewport: { width: size[0], height: size[1] }, deviceScaleFactor: 2 });
    const errors = [];
    page.on('pageerror', e => errors.push(String(e)));
    await page.goto(pathToFileURL(join(dir, f)).href + '?theme=' + theme);
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(150);
    await page.screenshot({ path: join(out, `${name}-${theme}.png`), clip: { x: 0, y: 0, width: size[0], height: size[1] } });
    if (errors.length) console.log(f, theme, errors.join(' | '));
    await page.close();
  }
  manifest.push({ name, title, caption, width: size[0], height: size[1] });
  console.log('rendered', f);
}
await browser.close();
// merge with an existing manifest so filtered runs keep other entries
let all = [];
try { all = JSON.parse(readFileSync(join(out, 'manifest.json'), 'utf8')); } catch {}
const byName = new Map(all.map(m => [m.name, m]));
for (const m of manifest) byName.set(m.name, m);
writeFileSync(join(out, 'manifest.json'), JSON.stringify([...byName.values()].sort((a, b) => a.name.localeCompare(b.name)), null, 1));
