async (A) => {
  // Lemma v12 frame transform. Runs inside a loaded v9.4 or calendar-v10 frame.
  // 1. retires every v9.4 shell element (status, header, dock, rail, decorative grounds),
  // 2. moves the page into one content viewport between the v12 chrome,
  // 3. inserts the v12 chrome built from one spec (status, app bar, tabs, strip, navigation or rail),
  // 4. moves sheets above the chrome, applies the tab, heading and artwork rules,
  // and returns a report of everything it changed.
  const doc = document, html = doc.documentElement, body = doc.body;
  const R = { retired: [], hidden: [], rescued: [], moved: [], art: [], warnings: [], notes: [] };
  const cls = (el) => (el.className && el.className.baseVal !== undefined) ? el.className.baseVal : (el.className || '');
  const desc = (el) => el.tagName.toLowerCase() + (cls(el) ? '.' + cls(el).trim().split(/\s+/).slice(0, 3).join('.') : '');
  const rect = (el) => { const b = el.getBoundingClientRect(); return [Math.round(b.x), Math.round(b.y), Math.round(b.width), Math.round(b.height)]; };
  const shown = (el) => { if (!el || !el.isConnected) return false; if (!el.getClientRects().length) return false; const cs = getComputedStyle(el); return cs.display !== 'none' && cs.visibility !== 'hidden'; };
  // grid shells: a retired header, rail or bar leaves its track behind; note the track so it can be closed
  const gridNotes = new Map();
  const tracksOf = (v) => (v || '').replace(/\[[^\]]*\]/g, ' ').trim().split(/\s+/).filter(Boolean);
  const noteGrid = (el) => {
    const p = el.parentElement; if (!p || !shown(el)) return;
    const pcs = getComputedStyle(p); if (!pcs.display.includes('grid')) return;
    const pr = p.getBoundingClientRect(), r = el.getBoundingClientRect();
    const axis = (r.height >= pr.height * 0.8 && r.width < pr.width * 0.5) ? 'col' : 'row';
    const T = tracksOf(axis === 'row' ? pcs.gridTemplateRows : pcs.gridTemplateColumns);
    if (!T.length || T[0] === 'none') return;
    const gap = parseFloat(axis === 'row' ? pcs.rowGap : pcs.columnGap) || 0;
    const start = axis === 'row' ? pr.top + (parseFloat(pcs.borderTopWidth) || 0) + (parseFloat(pcs.paddingTop) || 0) - p.scrollTop
                                 : pr.left + (parseFloat(pcs.borderLeftWidth) || 0) + (parseFloat(pcs.paddingLeft) || 0) - p.scrollLeft;
    const off = (axis === 'row' ? r.top : r.left) - start;
    let acc = 0, idx = -1;
    for (let i = 0; i < T.length; i++) { const sz = parseFloat(T[i]) || 0; if (off >= acc - 1.5 && off < acc + Math.max(sz, 1) - 0.5) { idx = i; break; } acc += sz + gap; }
    if (idx < 0) return;
    const key = gridNotes.get(p) || { row: new Set(), col: new Set(), count: {} };
    key[axis].add(idx); key.count[axis] = T.length; gridNotes.set(p, key);
  };
  const retire = (el, why, opts) => { if (!el || el.hasAttribute('data-v12-retired')) return; if (!opts || opts.grid !== false) noteGrid(el); el.setAttribute('data-v12-retired', why || ''); R.retired.push(desc(el) + (why ? ' (' + why + ')' : '')); };
  const closeGridTracks = (vpEl) => {
    for (const [p0, info] of gridNotes) {
      const p = p0 === body ? vpEl : p0;
      if (!p || !p.isConnected) continue;
      for (const axis of ['row', 'col']) {
        if (!info[axis].size) continue;
        const pcs = getComputedStyle(p);
        if (!pcs.display.includes('grid')) continue;
        const prop = axis === 'row' ? 'grid-template-rows' : 'grid-template-columns';
        const T = tracksOf(axis === 'row' ? pcs.gridTemplateRows : pcs.gridTemplateColumns);
        if (T.length !== info.count[axis]) { if (T.length === info.count[axis] - info[axis].size) continue; R.notes.push('grid tracks changed, left as is: ' + desc(p)); continue; }
        const kids = [...p.children].filter(k => shown(k) && !k.hasAttribute('data-v12-retired'));
        const explicit = pcs.gridTemplateAreas !== 'none' || kids.some(k => { const c = getComputedStyle(k); return axis === 'row' ? c.gridRowStart !== 'auto' : c.gridColumnStart !== 'auto'; });
        let list = T.map((t, i) => ({ t, i, px: parseFloat(t) || 0 }));
        if (explicit) list.forEach(x => { if (info[axis].has(x.i)) { x.t = '0px'; x.px = -1; } });
        else list = list.filter(x => !info[axis].has(x.i));
        if (!list.length) continue;
        const big = list.reduce((a, b) => (b.px > a.px ? b : a));
        if (big.px >= 0) big.t = 'minmax(0, 1fr)';
        p.style.setProperty(prop, list.map(x => x.t).join(' '), 'important');
        R.notes.push(`closed ${info[axis].size} empty ${axis === 'row' ? 'row' : 'column'} track(s) in ${desc(p)}`);
      }
    }
  };
  const hide = (el, why) => { if (!el || el.hasAttribute('data-v12-hidden')) return; el.setAttribute('data-v12-hidden', why || ''); R.hidden.push(desc(el) + (why ? ' (' + why + ')' : '')); };
  const isV94 = A.source === 'v9.4';

  // ---- 0. static snapshot: no scripts ----
  const statusTime = (doc.querySelector('.v91-app-status > span') || {}).textContent || '18:02';
  doc.querySelectorAll('script').forEach(s => s.remove());
  doc.querySelectorAll('[autofocus]').forEach(el => el.removeAttribute('autofocus'));

  // ---- 1. body layout (moved onto the viewport) ----
  const bcs = getComputedStyle(body);
  const LAYOUT = ['display', 'flex-direction', 'flex-wrap', 'align-items', 'align-content', 'justify-content', 'justify-items',
    'grid-template-columns', 'grid-template-rows', 'grid-template-areas', 'grid-auto-flow', 'row-gap', 'column-gap'];
  const bodyLayout = {}; for (const p of LAYOUT) bodyLayout[p] = bcs.getPropertyValue(p);

  // ---- 2. find sheets before anything moves ----
  let sheets = [];
  if (A.sheet && A.sheet.sel) {
    for (const sel of A.sheet.sel) { const c = [...doc.querySelectorAll(sel)].filter(shown); if (c.length) { sheets = [c[0]]; break; } }
    if (!sheets.length && !A.sheet.optional) R.warnings.push('sheet not found: ' + A.sheet.sel.join(' | '));
  }

  // ---- 3. old headers: rescue what must stay, then retire ----
  const OLD_HEADERS = ['header.v93-appbar', 'header.v7-hub-bar', 'header.mn-topbar', 'header.pr-topbar', 'header.v91-browser-pagebar',
    'header.v7-detail-header', 'header.v7-immersive-header', 'header.tutor-header', 'header.v7-atlas-bar', '.v7-welcome-head',
    'header.cp-top', '.apphdr', '.lbar', '.br-full-top', 'header.lc-appbar', '.v92-topbar'];
  const oldHeaders = [];
  for (const sel of OLD_HEADERS) doc.querySelectorAll(sel).forEach(el => { if (!oldHeaders.some(h => h.contains(el))) oldHeaders.push(el); });
  const rescueList = [];
  const rescueRow = (hdr, nodes, why) => { if (nodes.length) { rescueList.push({ nodes, why }); R.rescued.push(why + ': ' + nodes.map(desc).join(', ')); } };
  for (const hdr of oldHeaders) {
    // a sheet that keeps its own search row (the desktop Lemma bar) keeps it under the v12 sheet head
    if (A.sheet && A.sheet.keepHeads && sheets.some(sh => sh.contains(hdr))) { R.notes.push('sheet keeps its own row: ' + desc(hdr)); continue; }
    if (A.rescueSearch) { const n = [...hdr.querySelectorAll(A.rescueSearch)].filter(x => !x.closest('[hidden]')); if (n.length) rescueRow(hdr, [n[0]], 'search field'); }
    if (A.rescueTabs) { const n = hdr.querySelector('[role=radiogroup], [role=tablist], .seg, .segmented, .v7-segmented'); if (n) rescueRow(hdr, [n], 'tab group switch'); }
    if (A.fullsheet && hdr.querySelector('input, [role=search], [role=combobox]')) {
      // the search row moves whole (icon, field, clear) into the full-height sheet's top band; its Done gives way to the v12 Close
      hdr.querySelectorAll('a, button').forEach(b => { const t = [b.getAttribute('aria-label'), b.getAttribute('title'), b.textContent].filter(Boolean).join(' '); if (/close|done/i.test(t) && !/clear/i.test(t)) hide(b, 'close is in the v12 sheet head'); });
      hdr.setAttribute('data-v12-search-row', '');
      rescueRow(hdr, [hdr], 'search row');
      continue;
    }
    retire(hdr, 'v9.4 header');
  }
  if (A.money) {
    // Hide moves out of the bar into the page, beside the balances (v11 05).
    const t = doc.querySelector('.mn-mask-toggle');
    if (t) {
      const b = doc.createElement('button'); b.type = 'button'; b.className = 'v12-hide-amounts'; b.setAttribute('aria-pressed', 'false');
      b.innerHTML = '<svg class="v12-icon" data-icon="eye-off" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 3l18 18"/><path d="M10.6 5.1A9.9 9.9 0 0 1 12 5c5 0 8.5 4.5 9.5 7-.4 1-1.2 2.3-2.4 3.5"/><path d="M6.4 6.4C4.4 7.8 3.1 9.8 2.5 12c1 2.5 4.5 7 9.5 7 1.7 0 3.2-.5 4.5-1.3"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/></svg><span>Hide</span>';
      b.setAttribute('aria-label', 'Hide money amounts');
      const anchor = doc.querySelector('main .mn-page-head, main .mn-hero, main .mn-balance, main .mn-overview-head, main h1, main h2');
      if (anchor) { anchor.classList.add('v12-has-hide'); anchor.appendChild(b); R.rescued.push('Hide amounts beside ' + desc(anchor)); }
      else R.warnings.push('money: no anchor for Hide');
    }
  }

  // ---- 4. retire the rest of the v9.4 / v10 shell ----
  const SHELL = ['.v91-app-status', '.v91-app-gesture', '.deck-quiet-ground', '.deck-ground-plane', '.deck-lemma-ground',
    '.v91-workspace-rail', '.v7-pinned-dock.v7-dock', 'aside.mn-rail', 'aside.pr-rail', '.lc-rail', 'nav.lc-mobile-nav', 'header.lc-appbar',
    '.v91-browser-status', '.v91-browser-gesture', 'header.br-desktop-chrome', 'footer.br-phone-chrome', 'nav.v91-browser-tabstrip',
    '.phone > .statusbar', '.phone > .gesture', '.phone > .chrome.v91-browser-toolbar', '.tablet > .tb.v91-browser-toolbar',
    '.tablet > .tabs.v91-browser-tabstrip', '.desk > .statusbar'];
  for (const sel of SHELL) doc.querySelectorAll(sel).forEach(el => retire(el, 'v9.4 shell'));
  doc.querySelectorAll('.v91-workspace').forEach(el => { if (!el.closest('[data-v12-retired]')) retire(el, 'v9.4 dock'); });
  // brand marks and wordmarks left inside page content (one mark per screen, in the bar or rail only)
  let lockupDone = false;
  doc.querySelectorAll('.v92-brand, .v92-brand-mark, .v91-rail-mark, .v92-rail-mark, .lc-mobile-brand, .lc-brand, .br-brand, .pr-brand-mark, .v7-welcome-mark, .v91-brand').forEach(el => {
    if (el.closest('[data-v12-retired]') || el.closest('[data-v12-hidden]')) return;
    hide(el, 'retired brand variant');
  });

  // calendar v10: page heading and toolbar give way to the v12 bar, tabs and strip
  if (A.source === 'calendar-v10') {
    if (A.strip || A.insertTabs) {
      doc.querySelectorAll('.cc-page-heading, .cc-browse-toolbar, header.p10-mast, .p10-mast, header.lc-heading').forEach(el => hide(el, 'calendar heading → v12 bar'));
    } else {
      doc.querySelectorAll('.cc-heading-art, .p10-mast-art, .lc-heading-art').forEach(el => hide(el, 'heading art'));
      const h1 = doc.querySelector('main h1');
      if (h1) {
        if (!A.title) A.title = h1.textContent.trim();
        hide(h1, 'title moved to the bar');
      }
    }
  }

  // ---- 5. the content viewport ----
  const vp = doc.createElement('div'); vp.className = 'v12-viewport'; vp.setAttribute('data-v12-viewport', '');
  for (const n of [...body.childNodes]) vp.appendChild(n);
  body.appendChild(vp);
  for (const p of LAYOUT) vp.style.setProperty(p, bodyLayout[p]);
  html.setAttribute('data-v12', '12.0');
  html.setAttribute('data-v12-device', A.device);
  html.setAttribute('data-v12-mode', A.mode);
  html.setAttribute('data-v12-tier', A.tier);
  html.setAttribute('data-v12-nav', A.nav || 'none');
  html.setAttribute('data-v12-frame', A.frame);
  html.setAttribute('data-v12-show-artwork', 'on');
  if (A.stack) html.setAttribute('data-v12-stack', A.stack);
  const G = A.geom;
  html.style.setProperty('--v12-vp-top', G.top + 'px');
  html.style.setProperty('--v12-vp-bottom', G.bottom + 'px');
  html.style.setProperty('--v12-vp-left', G.left + 'px');
  html.style.setProperty('--v12-rail-actual', G.rail + 'px');
  html.style.setProperty('--v12-bar-left', (A.device === 'phone' ? 0 : G.rail) + 'px');
  html.style.setProperty('--v12-vh1', (innerHeight / 100).toFixed(3) + 'px');
  html.style.setProperty('--v12-vw1', (innerWidth / 100).toFixed(3) + 'px');

  // ---- 6. v12 stylesheet + chrome ----
  const link = doc.createElement('link'); link.rel = 'stylesheet'; link.href = '../styles/v12.css'; link.setAttribute('data-v12', '');
  const loaded = new Promise(res => { link.onload = res; link.onerror = res; });
  doc.head.appendChild(link);
  await loaded;
  closeGridTracks(vp);
  body.insertAdjacentHTML('beforeend', A.chrome);
  const t = doc.querySelector('[data-v12-time]'); if (t) t.textContent = statusTime.trim() || '18:02';
  if (A.title) { const h = doc.querySelector('.v12-appbar [data-v12-title]'); if (h && !h.textContent.trim()) h.textContent = A.title; }
  if (A.webview) {
    // web view context: page title and domain from the page's own address row when it has one
    const ADDR = ['.v91-browser-host', '.v91-browser-location', '.br-address-link', '.v91-address', '.br-address', '.addr', '.omni', '[class*="address"]', '[class*="url"]'];
    let dom = '', query = '';
    const PLACEHOLDER = /\bsearch\b.*\b(address|url)\b|^search or\b|web address|enter (an )?address/i;
    for (const sel of ADDR) {
      for (const a of doc.querySelectorAll(sel)) {
        const c = a.cloneNode(true); c.querySelectorAll('.fav, [class*="favicon"], [class*="fav"], svg, img, [class*="private-chip"]').forEach(x => x.remove());
        const txt = c.textContent.replace(/\s+/g, ' ').trim();
        const m = txt.replace(/^https?:\/\//, '').match(/^([a-z0-9-]+(\.[a-z0-9-]+)+)/i);
        if (m) { dom = m[1].toLowerCase(); break; }
        if (!query && txt && txt.length <= 80 && !PLACEHOLDER.test(txt) && !/^private$/i.test(txt)) query = txt;
      }
      if (dom) break;
    }
    if (A.domain) dom = A.domain;
    if (dom) query = '';
    const ttl = (doc.title || '').split(/[·|–-]/)[0].trim();
    const h = doc.querySelector('.v12-appbar [data-v12-title]'); if (h && !h.textContent.trim()) h.textContent = A.title || ttl || 'Web page';
    const s = doc.querySelector('.v12-appbar [data-v12-sub]');
    if (s) { if (!s.textContent.trim()) { if (dom) s.textContent = dom; else s.remove(); } }
    else if (dom) { const p = doc.createElement('p'); p.className = 'v12-sub'; p.setAttribute('data-v12-sub', ''); p.textContent = dom; const ti = doc.querySelector('.v12-appbar .v12-titles'); ti && ti.appendChild(p); }
    doc.querySelectorAll('[data-v12-omni-text]').forEach(o => {
      if (o.textContent.trim()) return;
      if (dom) o.textContent = dom;
      else if (query) o.textContent = query;
      else { o.textContent = 'Search or type a web address'; o.classList.add('v12-omni-empty'); }
    });
    if (!dom) R.notes.push(query ? 'search results: omnibox shows the query' : 'new tab or page without an address: omnibox shows its empty state');
  }
  // rescued controls sit in one row under the bar, still styled by their original context
  const moveWithContext = (el, host) => {
    const chain = []; let p = el.parentElement;
    while (p && p !== vp && p !== body) { chain.unshift(p); p = p.parentElement; }
    for (const anc of chain) {
      const c = anc.cloneNode(false); c.removeAttribute('id'); c.removeAttribute('data-v12-retired'); c.removeAttribute('data-v12-hidden');
      c.setAttribute('data-v12-context', ''); c.style.setProperty('display', 'contents', 'important'); host.appendChild(c); host = c;
    }
    host.appendChild(el);
  };
  if (rescueList.length && !A.fullsheet) {
    let sb = doc.querySelector('.v12-subbar');
    if (!sb) { sb = doc.createElement('div'); sb.className = 'v12-subbar'; sb.setAttribute('data-v12-chrome', 'subbar'); body.appendChild(sb); }
    for (const r of rescueList) {
      const row = doc.createElement('div'); row.className = 'v12-rescued'; row.setAttribute('data-v12-rescued', r.why); sb.appendChild(row);
      r.nodes.forEach(n => moveWithContext(n, row));
    }
    const sbb = sb.getBoundingClientRect();
    html.style.setProperty('--v12-vp-top', Math.round(sbb.bottom) + 'px');
  }
  // the bar names the place: drop a page kicker or page title that only repeats the bar
  const norm = (x) => (x || '').replace(/&/g, ' and ').replace(/\s+/g, ' ').trim().toLowerCase();
  const barTitle = norm((doc.querySelector('.v12-appbar [data-v12-title]') || {}).textContent);
  const barSub = norm((doc.querySelector('.v12-appbar [data-v12-sub]') || {}).textContent);
  vp.querySelectorAll('header.pr-page-head, .v8-shell-heading, .mn-page-head, .v7-page-head, .v93-page-head, .lc-heading-copy, .p10-mast-copy').forEach(head => {
    if (head.closest('[data-v12-retired]') || head.closest('[data-v12-sheet]')) return;
    head.querySelectorAll('h1, p, .pr-kicker, .v7-eyebrow, .kicker, .eyebrow, .lc-eyebrow, .p10-label').forEach(el => {
      const t = norm(el.textContent);
      if (t && (t === barTitle || (el.tagName !== 'H1' && t === barSub))) hide(el, 'repeats the bar');
    });
  });
  if (A.webview) {
    const h = vp.querySelector('.web h1, .br-page h1, main h1, h1');
    const tt = doc.querySelector('.v12-appbar [data-v12-title]');
    if (h && tt && !A.title) tt.textContent = h.textContent.replace(/\s+/g, ' ').trim();
  }
  const vb = vp.getBoundingClientRect();
  vp.style.setProperty('--v12-vh1', (vb.height / 100).toFixed(3) + 'px');
  vp.style.setProperty('--v12-vw1', (vb.width / 100).toFixed(3) + 'px');
  // grid shells that kept a rail column: one column now
  vp.querySelectorAll('.mn-shell.v8-shell-with-rail, .v8-shell-with-rail, .pr-app.v8-shell-with-rail').forEach(el => el.setAttribute('data-v12-railless', ''));

  // ---- 7. sheets above the chrome ----
  if (sheets.length || A.fullsheet) {
    const layer = doc.createElement('div'); layer.className = 'v12-sheet-layer'; layer.setAttribute('data-v12-chrome', 'sheet-layer');
    layer.style.setProperty('--v12-vh1', (innerHeight / 100).toFixed(3) + 'px');
    layer.style.setProperty('--v12-vw1', (innerWidth / 100).toFixed(3) + 'px');
    body.appendChild(layer);
    if (!A.fullsheet) layer.insertAdjacentHTML('beforeend', '<div class="v12-scrim" aria-hidden="true"></div>');
    for (const el of sheets) {
      const chain = []; let p = el.parentElement;
      while (p && p !== vp) { chain.unshift(p); p = p.parentElement; }
      let host = layer;
      for (const anc of chain) { const c = anc.cloneNode(false); c.removeAttribute('id'); c.setAttribute('data-v12-context', ''); c.style.setProperty('display', 'contents', 'important'); host.appendChild(c); host = c; }
      host.appendChild(el);
      el.setAttribute('data-v12-sheet', '');
      R.moved.push('sheet ' + desc(el));
      // a full-screen overlay (scrim plus panel) holds the actual sheet panel; an opaque sheet is its own panel
      let panel = el;
      const elb = el.getBoundingClientRect();
      const alphaOf = (c) => { if (!c || c === 'transparent') return 0; const m = c.match(/rgba?\(([^)]+)\)/); if (!m) return 1; const v = m[1].split(/[ ,/]+/).filter(Boolean); return v.length > 3 ? parseFloat(v[3]) : 1; };
      const isOverlay = elb.width >= innerWidth * 0.95 && elb.height >= innerHeight * 0.85 && alphaOf(getComputedStyle(el).backgroundColor) < 0.98;
      if (isOverlay) {
        el.style.setProperty('background', 'transparent', 'important'); el.style.setProperty('backdrop-filter', 'none', 'important');
        const kids = [...el.querySelectorAll(':scope > *, :scope > * > *, :scope > * > * > *')].filter(k => shown(k) && !k.matches('.scrim, [class*="scrim"]'));
        let best = null, bestA = 0;
        for (const k of kids) {
          const b = k.getBoundingClientRect(); const kc = getComputedStyle(k);
          if (b.width < 240 || b.height < 80 || b.height >= innerHeight * 0.97 || b.width > innerWidth * 0.995 && b.height > innerHeight * 0.9) continue;
          if (alphaOf(kc.backgroundColor) < 0.9) continue;
          const a = b.width * b.height; if (a > bestA) { best = k; bestA = a; }
        }
        if (best) panel = best;
      }
      panel.setAttribute('data-v12-sheet-panel', '');
      // the sheet's own header row gives way to the v12 sheet head
      const heads = [...panel.querySelectorAll('header, .pr-sheet-head, .v7-sheet-head, .v7-sheet-header, .sheet-head, .sheet-h, .msheet-h, .osheet-h, .sh-head, .pr-overlay-head, .msheet-head, .head, [class*="sheet-head"], [class*="dialog-head"], [class*="modal-head"]')].filter(shown);
      const eb = panel.getBoundingClientRect();
      let head = heads.find(h => { const b = h.getBoundingClientRect(); return b.top - eb.top < 72 && b.height < 120 && !h.contains(panel); });
      const clean = (x) => (x || '').replace(/\s+/g, ' ').trim();
      let title = A.sheet && A.sheet.title;
      const aria = clean(el.getAttribute('aria-label') || panel.getAttribute('aria-label') || '');
      const isClose = (b) => /close|cancel|dismiss|done|back|decide later|not now/i.test([b.getAttribute('aria-label'), b.getAttribute('title'), b.getAttribute('data-action'), b.textContent].filter(Boolean).join(' '));
      if (head) {
        const ht = head.querySelector('h1, h2, h3, h4, [class*="title"], strong');
        const textOnly = () => { const c = head.cloneNode(true); c.querySelectorAll('button, a, select, input, svg').forEach(x => x.remove()); return clean(c.textContent); };
        if (!title) title = (ht && clean(ht.textContent)) || aria || textOnly();
        const keep = [...head.querySelectorAll('button, a, select, input, .btn, [role=button]')].filter(b => shown(b) && !isClose(b) && !b.parentElement.closest('button, a, .btn'));
        head.insertAdjacentHTML('beforebegin', A.sheetHead);
        const vh = head.previousElementSibling;
        if (keep.length) {
          // the row carries more than a title: keep it under the v12 sheet head, without its own close or repeated title
          head.querySelectorAll('button, a').forEach(b => { if (isClose(b)) hide(b, 'close is in the v12 sheet head'); });
          if (ht && clean(ht.textContent) === title) hide(ht, 'title in v12 sheet head');
          head.setAttribute('data-v12-sheet-summary', '');
          R.notes.push('sheet head row kept under the v12 head: ' + keep.map(k => clean(k.getAttribute('aria-label') || k.textContent).slice(0, 30)).join(', '));
        } else {
          retire(head, 'sheet header → v12 sheet head', { grid: false });
        }
        if (vh && title) { const tt = vh.querySelector('[data-v12-sheet-title]'); if (tt) tt.textContent = title; }
      } else {
        const ht = panel.querySelector('h1, h2, h3');
        const htNear = ht && ht.getBoundingClientRect().top - eb.top < 120;
        if (!title) title = (htNear && clean(ht.textContent)) || aria || (ht && clean(ht.textContent)) || '';
        panel.insertAdjacentHTML('afterbegin', A.sheetHead);
        const tt = panel.querySelector('[data-v12-sheet-title]'); if (tt) tt.textContent = title || '';
        if (htNear && clean(ht.textContent) === title) hide(ht, 'title in v12 sheet head');
        // a lone close button near the top of the panel is replaced by the v12 head's close
        [...panel.querySelectorAll('button, a')].filter(b => !b.closest('.v12-sheet-head') && shown(b) && isClose(b) && b.getBoundingClientRect().top - eb.top < 120 && /close|dismiss/i.test(b.getAttribute('aria-label') || '')).forEach(b => hide(b, 'close is in the v12 sheet head'));
        R.notes.push('sheet head inserted at top (no header row found)');
      }
      if (!title) R.warnings.push('sheet head without a title');
      // old scrims for this sheet stay inside the viewport: retire them, the v12 scrim covers the whole screen
      vp.querySelectorAll('.v7-scrim, .v7-sheet-scrim, .pr-overlay-scrim, .scrim, .backdrop, [class*="scrim"]').forEach(s => { if (shown(s)) retire(s, 'old scrim', { grid: false }); });
    }
    if (A.fullsheet) {
      // search takeover: the whole screen is one full-height sheet; its head and search row are fixed chrome above the content
      layer.classList.add('v12-sheet-layer-full');
      vp.setAttribute('data-v12-fullsheet', '');
      html.setAttribute('data-v12-fullsheet', '');
      const top = doc.createElement('div'); top.className = 'v12-fullsheet-top'; top.setAttribute('data-v12-chrome', 'fullsheet-top');
      top.insertAdjacentHTML('afterbegin', A.fullsheetHead);
      body.appendChild(top);
      if (rescueList.length) {
        const row = doc.createElement('div'); row.className = 'v12-rescued v12-rescued-search'; row.setAttribute('data-v12-rescued', 'search field');
        top.appendChild(row);
        rescueList.forEach(r => r.nodes.forEach(n => moveWithContext(n, row)));
      }
      html.style.setProperty('--v12-vp-top', Math.round(top.getBoundingClientRect().bottom) + 'px');
      const vb2 = vp.getBoundingClientRect();
      vp.style.setProperty('--v12-vh1', (vb2.height / 100).toFixed(3) + 'px');
    }
  }

  // ---- 8. tabs and chips: one tab style; filters under tabs are chips ----
  if (A.moneyTabs && !A.moneyTabsOff && A.device !== 'phone' && !vp.querySelector('nav.v8-shell-money-tabs')) {
    // tablet and desktop: Money's sections were links in its own rail; they become the same tab row the phone shows
    const railNav = doc.querySelector('nav.mn-rail-nav');
    const host = vp.querySelector('.mn-content') || vp.querySelector('main.mn-main');
    if (railNav && host) {
      const wrap = doc.createElement('div'); wrap.className = 'v8-shell-tab-scroll'; wrap.setAttribute('data-v12-added', 'money-tabs');
      const nav = doc.createElement('nav'); nav.className = 'v8-shell-money-tabs v8-shell-scroll-tabs'; nav.setAttribute('aria-label', 'Money sections');
      for (const k of railNav.children) { if (k.matches('.mn-rail-divider')) break; if (k.matches('a')) { const c = k.cloneNode(true); c.querySelectorAll('svg, .mn-iconbox, [class*="icon"]').forEach(x => x.remove()); nav.appendChild(c); } }
      wrap.appendChild(nav); host.prepend(wrap);
      R.notes.push('Money section tabs built from the retired Money rail (' + nav.children.length + ' sections)');
    } else R.warnings.push('money tabs: no Money rail links found');
  }
  const TABS = ['nav.v8-shell-money-tabs', 'nav.pr-tabs', 'nav.v7-hub-tabs', 'div.v7-tabs[role=tablist]', 'nav.cp-tabs', 'nav.v7-tabbar'];
  for (const sel of TABS) vp.querySelectorAll(sel).forEach(el => { el.setAttribute('data-v12-tabs', ''); });
  vp.querySelectorAll('nav.mn-tabs').forEach(el => el.setAttribute('data-v12-chips', ''));
  // a page below Money (an account, an entry, a plan) is a detail screen: no section tab row on any device
  let tabRowHidden = false;
  if (A.moneyTabsOff) vp.querySelectorAll('nav.v8-shell-money-tabs').forEach(nav => { hide(nav.closest('.v8-shell-tab-scroll') || nav, 'a page below Money shows no section tabs'); tabRowHidden = true; });
  // a view inside a Money section: that section's tab is the current one
  if (A.moneyTab) vp.querySelectorAll('nav.v8-shell-money-tabs').forEach(nav => {
    let hit = null;
    for (const a of nav.querySelectorAll(':scope > a, :scope > button')) {
      a.removeAttribute('aria-current'); a.setAttribute('data-active', 'false');
      if (!hit && norm(a.textContent) === norm(A.moneyTab)) hit = a;
    }
    if (hit) { hit.setAttribute('aria-current', 'page'); hit.setAttribute('data-active', 'true'); R.notes.push('Money tab marked current: ' + A.moneyTab); }
    else R.warnings.push('money tab not found: ' + A.moneyTab);
  });
  // one current tab, or no tab row: a row where nothing is current belongs to another page and is hidden
  {
    const ACT = '[aria-current]:not([aria-current="false"]), [aria-selected="true"], .is-active, .active';
    vp.querySelectorAll('[data-v12-tabs]').forEach(tr => {
      if (tr.closest('[data-v12-retired], [data-v12-hidden]') || !shown(tr)) return;
      const items = [...tr.children].filter(c => c.matches('a, button, [role=tab]'));
      if (!items.length) return;
      let act = items.filter(i => i.matches(ACT));
      if (!act.length) { const d = items.filter(i => i.matches('[data-active="true"]')); if (d.length === 1) { d[0].setAttribute('aria-current', 'page'); act = d; } }
      if (!act.length) { hide(tr.closest('.v8-shell-tab-scroll') || tr, 'tab row with no current tab'); tabRowHidden = true; return; }
      if (act.length > 1) {
        act.slice(1).forEach(x => { x.removeAttribute('aria-current'); if (x.hasAttribute('aria-selected')) x.setAttribute('aria-selected', 'false'); x.classList.remove('is-active', 'active'); });
        R.notes.push('tab row had ' + act.length + ' current tabs: kept the first');
      }
    });
  }
  {
    const vtop = vp.getBoundingClientRect().top;
    const h = [...vp.querySelectorAll('h1')].find(x => shown(x) && !x.closest('[data-v12-sheet]') && !x.closest('[data-v12-retired]'));
    if (h && norm(h.textContent) === barTitle && h.getBoundingClientRect().top - vtop < 260) hide(h, 'repeats the bar');
  }
  // hub screens: the section tab row sits directly under the bar
  if (A.tier === 'hub') {
    const tabsEl = vp.querySelector('[data-v12-tabs]');
    const head = vp.querySelector('header.pr-page-head');
    if (tabsEl && head && head.compareDocumentPosition(tabsEl) & Node.DOCUMENT_POSITION_FOLLOWING) {
      const parent = head.parentElement; const pcs = getComputedStyle(parent);
      if (!(pcs.display.includes('grid') && pcs.gridTemplateAreas !== 'none')) { head.before(tabsEl); R.notes.push('tab row moved above the page heading'); }
    }
  }
  // tab rows near the viewport edges run edge to edge (their side padding matches the bar's)
  {
    const vb0 = vp.getBoundingClientRect();
    vp.querySelectorAll('[data-v12-tabs]').forEach(tb => {
      if (tb.closest('[data-v12-sheet]') || !shown(tb)) return;
      const b = tb.getBoundingClientRect();
      if (b.top - vb0.top > 320) return;
      const l = Math.round(b.left - vb0.left), r = Math.round(vb0.right - b.right);
      if (l > 0 && l <= 40) tb.style.setProperty('margin-left', -l + 'px', 'important');
      if (r > 0 && r <= 40) tb.style.setProperty('margin-right', -r + 'px', 'important');
      if ((l > 0 && l <= 40) || (r > 0 && r <= 40)) { tb.style.setProperty('width', 'auto', 'important'); tb.style.setProperty('max-width', 'none', 'important'); tb.setAttribute('data-v12-bleed', ''); }
    });
  }
  // a tab row that is the first thing in the page sits directly under the bar (the page's top padding goes above nothing)
  {
    const vb0 = vp.getBoundingClientRect();
    vp.querySelectorAll('[data-v12-tabs]').forEach(tb => {
      if (tb.closest('[data-v12-sheet]') || !shown(tb)) return;
      const host = tb.closest('.v8-shell-tab-scroll') || tb;
      const b = host.getBoundingClientRect(); const t = Math.round(b.top - vb0.top);
      if (t <= 0 || t > 40) return;
      const above = [...vp.querySelectorAll('*')].some(el => {
        if (el === host || el.contains(host) || host.contains(el) || !el.childElementCount && !el.textContent.trim() && !el.matches('img, svg, input, button')) return false;
        if (el.closest('svg') && !el.matches('svg')) return false;
        if (el.childElementCount && !el.matches('svg') && ![...el.childNodes].some(n => n.nodeType === 3 && n.textContent.trim())) return false;
        const r = el.getBoundingClientRect(); return r.width > 0 && r.height > 0 && r.bottom > vb0.top + 1 && r.top < b.top - 1 && shown(el);
      });
      if (above) return;
      const hcs = getComputedStyle(host); const mt = parseFloat(hcs.marginTop) || 0, mb = parseFloat(hcs.marginBottom) || 0;
      host.style.setProperty('margin-top', (mt - t) + 'px', 'important');
      host.style.setProperty('margin-bottom', (mb + t) + 'px', 'important');
      R.notes.push('tab row pulled up under the bar (' + t + ' px; the gap moves below it)');
    });
  }
  // a page whose tab row was hidden keeps a 16 px gap between the bar and its first line
  if (tabRowHidden) {
    const vb0 = vp.getBoundingClientRect();
    let top = Infinity;
    vp.querySelectorAll('h1, h2, h3, p, a, button, span, label, strong, img, svg, input').forEach(el => {
      if (!shown(el) || el.closest('[data-v12-sheet], [data-v12-hidden], [data-v12-retired]')) return;
      const r = el.getBoundingClientRect(); if (r.width > 0 && r.height > 0 && r.bottom > vb0.top) top = Math.min(top, r.top);
    });
    const gap = Math.round(top - vb0.top);
    if (isFinite(gap) && gap < 12) { vp.style.setProperty('padding-top', (16 - Math.max(gap, 0)) + 'px', 'important'); R.notes.push('16 px gap kept above the page after its tab row was hidden'); }
  }
  // a tab row that scrolls sideways shows its current tab
  doc.querySelectorAll('[data-v12-tabs]').forEach(tb => {
    if (!shown(tb)) return;
    const items = [...tb.children].filter(c => c.matches('a, button, [role=tab]') && shown(c));
    const act = items.find(i => i.matches('[aria-current]:not([aria-current="false"]), [aria-selected="true"], .is-active, .active'));
    if (!act || !items.length) return;
    const tr = tb.getBoundingClientRect(), ar = act.getBoundingClientRect();
    const over = ar.right - (tr.right - 16);
    if (over > 0) {
      const first = items[0]; const ml = parseFloat(getComputedStyle(first).marginLeft) || 0;
      first.style.setProperty('margin-left', (ml - Math.ceil(over)) + 'px', 'important');
      R.notes.push('tab row scrolled to show ' + norm(act.textContent).slice(0, 20));
    }
  });
  // ---- 9. headings: the bar title is the page h1 ----
  vp.querySelectorAll('h1').forEach(h => { if (!h.closest('[data-v12-retired]')) { h.setAttribute('role', 'heading'); h.setAttribute('aria-level', '2'); } });

  // ---- 10. artwork ----
  const ART_TOKEN = /(^|[-_])(art|arts|artwork|illustration|illus|scene|plate|figure|vignette)([-_]|$)/;
  // a picture is decoration only when it says nothing: no text outside its SVG, no labelled image, not a captioned figure
  // ('figure' in v7 class names is often a number, 'art' can be an article, a scene panel can hold instructions)
  // (a v9.4 underprint is the hidden glyph behind a subject picture; v9.4 never shows it, so it is not content on the page)
  const textOutsideSvg = (el) => { const w = doc.createTreeWalker(el, NodeFilter.SHOW_TEXT); let n; while ((n = w.nextNode())) { if (n.textContent.trim() && !(n.parentElement && n.parentElement.closest('svg, .v92-underprint'))) return true; } return false; };
  const meaningful = (el) => (el.matches('figure') && !!el.querySelector('figcaption')) || el.matches('[role="img"][aria-label]:not([aria-hidden="true"])')
    || !!el.querySelector('[role="img"][aria-label]:not([aria-hidden="true"]), img[alt]:not([alt=""]), math, .katex, mjx-container');
  const isArt = (el) => ([...(el.classList || [])].some(c => ART_TOKEN.test(c)) || (el.tagName === 'svg' && /experience-illustration/.test(cls(el))))
    && !textOutsideSvg(el) && !meaningful(el);
  const arts = [...vp.querySelectorAll('*')].filter(el => isArt(el) && !el.closest('[data-v12-retired]') && !el.parentElement.closest('[data-v12-art-checked]'))
    .filter(el => { const b = el.getBoundingClientRect(); return b.width >= 28 && b.height >= 24; });
  arts.forEach(el => el.setAttribute('data-v12-art-checked', ''));
  let placed = false;
  const MIN_SLOT = { hero: 160, empty: 120, accent: 72 };
  for (const el of arts) {
    const eb0 = el.getBoundingClientRect();
    if (A.art && !placed && eb0.width >= (MIN_SLOT[A.art.size] || 100)) {
      // allowed placement: the slot shows the catalogue scene
      const img = doc.createElement('img');
      img.className = 'v12-art v12-art-' + A.art.size; img.src = '../assets/art/' + A.art.id + '.svg'; img.alt = '';
      img.setAttribute('data-v12-art-id', A.art.id); img.setAttribute('data-v12-art', 'scene'); img.decoding = 'async';
      el.replaceChildren(img); el.setAttribute('data-v12-art', 'slot'); el.classList.add('v12-art-slot', 'v12-art-slot-' + A.art.size);
      placed = true; R.art.push('placed ' + A.art.id + ' in ' + desc(el));
    } else {
      // climb to the picture's own frame: a box around it that holds nothing else
      let target = el;
      const ea = Math.max(1, eb0.width * eb0.height);
      while (target.parentElement && target.parentElement !== vp && !/^(MAIN|BODY|SECTION|ARTICLE|LI|A|BUTTON)$/.test(target.parentElement.tagName)) {
        const par = target.parentElement;
        const others = [...par.children].filter(k => k !== target && shown(k));
        const pb = par.getBoundingClientRect();
        if (others.length || pb.width * pb.height > ea * 3 || [...par.childNodes].some(n => n.nodeType === 3 && n.textContent.trim())) break;
        target = par;
      }
      const parent = target.parentElement; const pcs = parent ? getComputedStyle(parent) : null;
      const isGrid = pcs && pcs.display.includes('grid');
      const T = isGrid ? tracksOf(pcs.gridTemplateColumns) : [];
      const b0 = rect(target);
      let done = false;
      if (isGrid && T.length > 1) {
        // close the picture's column so the text takes the width; the frame keeps its cell at no size
        const pr = parent.getBoundingClientRect(), tr = target.getBoundingClientRect();
        const gap = parseFloat(pcs.columnGap) || 0;
        const off = tr.left - (pr.left + (parseFloat(pcs.borderLeftWidth) || 0) + (parseFloat(pcs.paddingLeft) || 0));
        let acc = 0, ci = -1;
        for (let i = 0; i < T.length; i++) { const sz = parseFloat(T[i]) || 0; if (off >= acc - 1.5 && off < acc + Math.max(sz, 1) - 0.5) { ci = i; break; } acc += sz + gap; }
        const spans = Math.round(tr.width) >= Math.round((parseFloat(T[ci]) || 0) + gap + 1);
        if (ci >= 0 && !spans) {
          const list = T.map((t, i) => ({ t, i, px: parseFloat(t) || 0 }));
          list[ci].t = '0px'; list[ci].px = -1;
          const big = list.reduce((a, b) => (b.px > a.px ? b : a)); if (big.px >= 0) big.t = 'minmax(0, 1fr)';
          parent.style.setProperty('grid-template-columns', list.map(x => x.t).join(' '), 'important');
          if (T.length === 2) parent.style.setProperty('column-gap', '0px', 'important');
          target.setAttribute('data-v12-art', 'blanked');
          R.art.push('removed ' + desc(target) + ' ' + b0.join(',') + ' (its grid column closed)');
          done = true;
        }
      }
      if (!done) { target.setAttribute('data-v12-art', 'removed'); R.art.push('removed ' + desc(target) + ' ' + b0.join(',')); }
    }
  }
  if (A.art && !placed) {
    // no slot big enough on this page: insert the scene where the state lives
    const STATE = [...vp.querySelectorAll('[class*="empty"], [class*="state"], [class*="zero"], [class*="blank"], [class*="done"], [class*="finish"]')]
      .filter(x => shown(x) && !x.closest('[data-v12-retired], [data-v12-hidden]') && x.getBoundingClientRect().width > 200 && x.getBoundingClientRect().height > 60 && x !== vp && !/(^|\s)(v12-|mn-shell|v7-shell)/.test(cls(x)));
    const mainBody = vp.querySelector('[data-v12-sheet] .v7-sheet-body, .pr-page-body, main section, main, .v91-context-viewport, .lc-page') || vp;
    const host = A.art.first ? (vp.querySelector('main') || mainBody) : ((A.art.size === 'hero' ? null : STATE[0]) || mainBody);
    const fig = doc.createElement('figure'); fig.className = 'v12-art-slot v12-art-slot-' + A.art.size; fig.setAttribute('data-v12-art', 'slot');
    fig.innerHTML = `<img class="v12-art v12-art-${A.art.size}" src="../assets/art/${A.art.id}.svg" alt="" data-v12-art="scene" data-v12-art-id="${A.art.id}" decoding="async">`;
    // after a visible page heading block, otherwise first
    const firstHead = [...host.children].slice(0, 3).find(k => shown(k) && (/head|heading|title|intro|back|crumb|return/.test(cls(k)) || [...k.querySelectorAll('a')].some(a => /^(return|back) to/i.test(a.textContent.trim()))));
    if (A.art.first) host.prepend(fig);
    else if (A.art.size === 'hero' && firstHead) firstHead.after(fig); else host.prepend(fig);
    R.art.push('inserted ' + A.art.id + ' into ' + desc(host));
  }

  if (A.lockupOk && A.lockupHtml) {
    const slot = vp.querySelector('[data-v12-art="slot"]');
    const host = slot || vp.querySelector('main') || vp;
    if (slot) slot.insertAdjacentHTML('beforebegin', A.lockupHtml); else host.insertAdjacentHTML('afterbegin', A.lockupHtml);
    R.notes.push('v12 lockup on the entry screen');
  }
  // ---- 11. Settings › Appearance: Show artwork switch ----
  if (A.showArtworkSwitch) {
    const secs = [...vp.querySelectorAll('section, fieldset, .pr-section')].filter(x => shown(x) && !x.closest('[data-v12-retired], [data-v12-hidden]'));
    const bySec = (re) => { const sec = secs.find(x => { const h = x.querySelector('h2, h3, legend'); return h && re.test(h.textContent); }); return sec ? (sec.querySelector('.pr-card') || sec) : null; };
    const anchor = bySec(/Grounds|Artwork|Illustration/i) || bySec(/Effects|Motion|Reading|Display/i)
      || [...vp.querySelectorAll('section, fieldset, .pr-section, .pr-card')].find(x => /Reduce motion|Motion|Reading|Text size|Density/i.test(x.textContent));
    const row = doc.createElement('div'); row.className = 'v12-setting-row'; row.setAttribute('data-v12-added', 'show-artwork');
    row.innerHTML = '<div class="v12-setting-copy"><span class="v12-setting-label">Show artwork</span><span class="v12-setting-hint">Empty states, first use, free days and milestones only</span></div>'
      + '<button class="v12-switch" type="button" role="switch" aria-checked="true" aria-label="Show artwork"><span></span></button>';
    if (anchor) { anchor.appendChild(row); R.notes.push('Show artwork switch added to ' + desc(anchor)); }
    else { (vp.querySelector('main') || vp).appendChild(row); R.warnings.push('Show artwork: no settings section found; appended to main'); }
  }

  // ---- 12. report geometry ----
  const bar = doc.querySelector('.v12-appbar');
  R.geom = { viewport: rect(vp), bar: bar ? rect(bar) : null, title: A.title || (bar && bar.querySelector('[data-v12-title]') ? bar.querySelector('[data-v12-title]').textContent : '') };
  R.counts = { retired: R.retired.length, hidden: R.hidden.length, art: R.art.length };
  return R;
}
