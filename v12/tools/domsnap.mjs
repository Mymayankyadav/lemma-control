// Print a mounted page's DOM outline (after scripts run): node domsnap.mjs <file> <w> <h> <depth> [rootSelector]
import { createRequire } from 'module';
const require = createRequire('/tmp/work/tools/node_modules/');
const { chromium: pwc } = require('playwright-core');
const chromium = (await import('/tmp/work/tools/node_modules/@sparticuz/chromium/build/index.js')).default;
const [file, w, h, depth, rootSel] = process.argv.slice(2);
const browser = await pwc.launch({ executablePath: await chromium.executablePath(), args: chromium.args, headless: true });
const page = await browser.newPage({ viewport: { width: +w, height: +h } });
await page.route('**/*', r => (r.request().url().startsWith('file:') || r.request().url().startsWith('data:')) ? r.continue() : r.abort());
await page.goto('file://' + file, { waitUntil: 'load' });
await page.waitForTimeout(300);
const out = await page.evaluate(([depth, rootSel]) => {
  const lines = [];
  const lab = (el) => { let s = el.tagName.toLowerCase(); const c = (el.className && el.className.baseVal !== undefined) ? el.className.baseVal : el.className; if (c) s += '.' + c.trim().split(/\s+/).slice(0, 3).join('.');
    for (const a of ['role', 'aria-label', 'hidden', 'aria-current', 'aria-selected']) if (el.hasAttribute(a)) s += `[${a}=${(el.getAttribute(a) || '').slice(0, 28)}]`;
    const t = [...el.childNodes].filter(n => n.nodeType === 3).map(n => n.textContent.trim()).join(' ').trim(); if (t) s += ` "${t.slice(0, 40)}"`;
    const b = el.getBoundingClientRect(); s += ` @${Math.round(b.x)},${Math.round(b.y)} ${Math.round(b.width)}x${Math.round(b.height)}`; return s; };
  const walk = (el, d) => { if (['SCRIPT', 'STYLE', 'svg'].includes(el.tagName)) { if (el.tagName === 'svg') lines.push('  '.repeat(d) + lab(el)); return; } lines.push('  '.repeat(d) + lab(el)); if (d < depth) { const k = [...el.children]; k.slice(0, 12).forEach(c => walk(c, d + 1)); if (k.length > 12) lines.push('  '.repeat(d + 1) + `... (+${k.length - 12})`); } };
  walk(document.querySelector(rootSel || 'body'), 0); return lines.join('\n');
}, [+depth, rootSel]);
console.log(out);
await browser.close();
