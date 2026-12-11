(args) => {
  const de = document.documentElement;
  const attrs = {}; for (const a of de.attributes) if (a.name.startsWith('data-')) attrs[a.name] = a.value;
  const q = s => Array.from(document.querySelectorAll(s));
  const vis = el => { const r = el.getBoundingClientRect(); const cs = getComputedStyle(el); return r.width > 0 && r.height > 0 && cs.visibility !== 'hidden' && cs.display !== 'none' && r.bottom > 0 && r.top < innerHeight; };
  const cls = el => (typeof el.className === 'string' ? el.className : (el.getAttribute('class') || '')).trim().replace(/\s+/g, '.');
  const desc = el => { const r = el.getBoundingClientRect(); const cs = getComputedStyle(el); return { sel: el.tagName.toLowerCase() + (cls(el) ? '.' + cls(el) : ''), role: el.getAttribute('role'), label: el.getAttribute('aria-label'), text: (el.innerText || '').trim().replace(/\s+/g, ' ').slice(0, 90), x: Math.round(r.x), y: Math.round(r.y), w: Math.round(r.width), h: Math.round(r.height), pos: cs.position }; };
  const headers = q('header, [role=banner], .apphdr, .lbar').filter(vis).map(desc);
  const fixed = [];
  for (const el of q('body *')) { const p = getComputedStyle(el).position; if ((p === 'fixed' || p === 'sticky') && vis(el)) fixed.push(desc(el)); }
  const tabs = q('[role=tablist]').filter(vis).map(el => ({ ...desc(el), tabs: Array.from(el.querySelectorAll('[role=tab]')).map(t => ({ t: (t.innerText || t.getAttribute('aria-label') || '').trim().replace(/\s+/g, ' ').slice(0, 30), s: t.getAttribute('aria-selected') })) }));
  const brands = q('[class*=brand], [class*=logo], [class*=-mark], [aria-label="Lemma home"]').filter(vis).map(desc);
  const art = q('img, svg, [class*=art], [class*=illus], [class*=figure], [class*=hero]').filter(el => { const r = el.getBoundingClientRect(); return r.width >= 64 && r.height >= 48 && vis(el) && !el.closest('svg svg'); }).map(desc).slice(0, 12);
  const h1 = q('h1').filter(vis).map(desc);
  const navs = q('nav').filter(vis).map(desc);
  const dlg = q('dialog[open], [role=dialog]').filter(vis).map(desc);
  return { attrs, title: document.title, headers, fixed: fixed.slice(0, 30), tabs, brands, art, h1, navs, dlg };
}
