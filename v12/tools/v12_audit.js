(A) => {
  // v12 consistency audit for one rendered frame. Measures the chrome against the one header spec
  // and the one navigation spec, and checks logo, icons, targets, type, tokens, radii and artwork.
  const doc = document, html = doc.documentElement;
  const dev = html.getAttribute('data-v12-device'), mode = html.getAttribute('data-v12-mode');
  const tier = html.getAttribute('data-v12-tier'), navk = html.getAttribute('data-v12-nav');
  const S = A.spec || {};
  const res = { frame: html.getAttribute('data-v12-frame'), mode, dev, tier, checks: {}, m: {} };
  const fail = (k, msg) => { res.checks[k] = 'FAIL: ' + msg; };
  const pass = (k, msg) => { if (!(k in res.checks)) res.checks[k] = 'ok' + (msg ? ': ' + msg : ''); };
  const shown = (el) => { if (!el || !el.getClientRects().length) return false; const cs = getComputedStyle(el); return cs.display !== 'none' && cs.visibility !== 'hidden' && parseFloat(cs.opacity) > 0.01; };
  const R = (el) => { const b = el.getBoundingClientRect(); return { x: Math.round(b.x), y: Math.round(b.y), w: Math.round(b.width), h: Math.round(b.height), b: Math.round(b.bottom), r: Math.round(b.right) }; };
  const rgb = (c) => { const m = (c || '').match(/rgba?\(([^)]+)\)/); if (!m) return c; const p = m[1].split(/[ ,/]+/).filter(Boolean).map(Number); const hex = '#' + p.slice(0, 3).map(v => Math.round(v).toString(16).padStart(2, '0')).join('').toUpperCase(); return (p.length > 3 && p[3] < 1) ? hex + '@' + p[3] : hex; };
  const T = mode === 'night'
    ? { page: '#262624', surface: '#30302E', text: '#FAF9F5', muted: '#C2C0B6', accent: '#D885A2', soft: '#443138', ink: '#F2B8CB', hair: '#3D3D3A', tile: '#443138', markInk: '#F2B8CB' }
    : { page: '#FAF9F5', surface: '#FFFFFF', text: '#141413', muted: '#5E5D59', accent: '#A8476D', soft: '#F3E4E8', ink: '#7E3150', hair: '#E3E0D7', tile: '#F3E4E8', markInk: '#A8476D' };
  const W = innerWidth, H = innerHeight;
  const big = dev !== 'phone';

  // ---- header ----
  const bars = [...doc.querySelectorAll('.v12-appbar')].filter(shown);
  const sheetHeads = [...doc.querySelectorAll('.v12-sheet-head')].filter(shown);
  const fullsheet = !!doc.querySelector('[data-v12-fullsheet]');
  if (fullsheet) {
    if (bars.length === 0 && sheetHeads.length === 1) pass('header.one', 'full-height sheet head'); else fail('header.one', `bars ${bars.length}, sheet heads ${sheetHeads.length}`);
  } else if (bars.length !== 1) fail('header.one', `${bars.length} app bars`);
  else pass('header.one');
  const bar = bars[0];
  const status = doc.querySelector('.v12-status');
  if (bar) {
    const b = R(bar); res.m.bar = b;
    const railW = parseFloat(getComputedStyle(html).getPropertyValue('--v12-rail-actual')) || 0;
    const wantTop = big ? 0 : 36, wantH = big ? 64 : 56, wantX = big ? railW : 0;
    if (b.y === wantTop && b.h === wantH && b.x === wantX && b.r === W) pass('header.geometry', `${b.x},${b.y} ${b.w}x${b.h}`);
    else fail('header.geometry', `got ${b.x},${b.y} ${b.w}x${b.h}, want ${wantX},${wantTop} ${W - wantX}x${wantH}`);
    if (!big) { if (status && R(status).b === b.y) pass('header.under-status'); else fail('header.under-status', 'bar not directly under the status bar'); }
    if (bar.getAttribute('data-tier') !== tier) fail('header.tier', `bar ${bar.getAttribute('data-tier')} vs frame ${tier}`); else pass('header.tier', tier);
    const cs = getComputedStyle(bar);
    if (rgb(cs.backgroundColor) === T.page) pass('header.background'); else fail('header.background', rgb(cs.backgroundColor));
    const bb = rgb(cs.borderBottomColor); if (cs.borderBottomWidth === '1px' && bb === T.hair) pass('header.hairline'); else fail('header.hairline', cs.borderBottomWidth + ' ' + bb);
    // title
    const t = bar.querySelector('[data-v12-title]');
    if (!t || !t.textContent.trim()) fail('title.text', 'empty');
    else {
      const tc = getComputedStyle(t); const fs = parseFloat(tc.fontSize), fw = tc.fontWeight;
      const want = big ? (tier === 'focus' ? 17 : 21) : ({ hub: 18, detail: 17, focus: 15, sheet: 18 })[tier];
      res.m.title = { text: t.textContent.trim(), fs, fw, family: tc.fontFamily.split(',')[0] };
      if (fs === want && fw === '600' && /Instrument Sans/.test(tc.fontFamily)) pass('title.type', `${fs}/${fw}`); else fail('title.type', `${fs}/${fw} ${tc.fontFamily.split(',')[0]} (want ${want}/600)`);
      if (rgb(tc.color) === T.text) pass('title.colour'); else fail('title.colour', rgb(tc.color));
      if (t.tagName === 'H1') pass('title.h1'); else fail('title.h1', t.tagName);
      if (tier === 'focus') { const tb = R(t); const mid = (tb.x + tb.r) / 2; const bmid = (b.x + b.r) / 2; if (Math.abs(mid - bmid) <= 6) pass('title.centred'); else fail('title.centred', `offset ${Math.round(mid - bmid)}`); }
    }
    const sub = bar.querySelector('[data-v12-sub]');
    if (sub && shown(sub)) { const sc = getComputedStyle(sub); if (parseFloat(sc.fontSize) === 12) pass('title.subline'); else fail('title.subline', sc.fontSize); }
    // lead slot
    const lead = bar.querySelector('[data-v12-lead]');
    const kind = lead ? lead.getAttribute('data-v12-lead') : 'none';
    const wantLead = big && tier === 'hub' ? 'none' : ({ hub: 'mark', detail: 'back', focus: 'close', sheet: 'none' })[tier];
    if (kind === wantLead) pass('lead.kind', kind); else fail('lead.kind', `${kind}, want ${wantLead}`);
    if (lead) { const lb = R(lead); const wantLx = b.x + (big ? 24 : 8); if (lb.x === wantLx && lb.w === 44 && lb.h === 44 && Math.abs((lb.y + lb.h / 2) - (b.y + b.h / 2)) <= 1) pass('lead.position'); else fail('lead.position', `${lb.x},${lb.y} ${lb.w}x${lb.h}`); }
    // actions
    const acts = [...bar.querySelectorAll('.v12-actions > :is(button, a)')].filter(shown);
    const max = ({ hub: 3, detail: 2, focus: 1, sheet: 1 })[tier];
    res.m.actions = acts.map(a => a.getAttribute('aria-label'));
    if (acts.length <= max) pass('actions.count', String(acts.length)); else fail('actions.count', `${acts.length} > ${max}`);
    if (tier === 'hub') { const names = acts.map(a => a.getAttribute('data-v12-action')).join(','); if (names === 'search,inbox,more') pass('actions.hub-set'); else fail('actions.hub-set', names); }
    if (tier === 'detail') { const bad = acts.filter(a => a.getAttribute('data-v12-action') === 'inbox'); if (!bad.length) pass('actions.no-hub-actions'); else fail('actions.no-hub-actions', 'detail bar has Inbox'); }
    const lastAct = acts[acts.length - 1];
    if (lastAct && !lastAct.classList.contains('v12-action-chip')) { const lb = R(lastAct); const wantR = W - (big ? 14 : 8); if (Math.abs(lb.r - wantR) <= 1) pass('actions.trailing-edge'); else fail('actions.trailing-edge', `right ${lb.r}, want ${wantR}`); }
  }

  // ---- picture-header bug: the bar comes first; every picture of the page is inside the clipped viewport under it ----
  const vp = doc.querySelector('.v12-viewport');
  if (vp) {
    const vb = R(vp); res.m.viewport = vb;
    const sub = [...doc.querySelectorAll('.v12-subbar, .v12-fullsheet-top')].filter(shown).map(R);
    const barBottom = Math.max(bar ? R(bar).b : (big ? 0 : 36), ...sub.map(x => x.b));
    if (vb.y >= barBottom) pass('picture.content-below-bar', `viewport top ${vb.y}, chrome bottom ${barBottom}`); else fail('picture.content-below-bar', `viewport top ${vb.y} < chrome bottom ${barBottom}`);
    const ov = getComputedStyle(vp).overflow;
    if (/hidden|clip/.test(ov)) pass('picture.viewport-clips'); else fail('picture.viewport-clips', ov);
    const stray = [...doc.body.children].filter(k => shown(k) && k !== vp && !k.hasAttribute('data-v12-chrome') && !k.matches('.v12-status, .v12-appbar, .v12-subbar, .v12-nav, .v12-rail, .v12-omnibox, .v12-gesture, .v12-sheet-layer, .v12-fullsheet-top'));
    if (!stray.length) pass('picture.nothing-outside-viewport'); else fail('picture.nothing-outside-viewport', stray.slice(0, 3).map(k => k.tagName.toLowerCase() + '.' + String(k.className).split(' ')[0]).join(' '));
    // first painted picture of the page starts under the chrome
    const pics = [...vp.querySelectorAll('img, svg, picture, canvas, figure')].filter(el => shown(el) && !el.closest('[data-v12-retired], [data-v12-hidden], [data-v12-art="removed"]'));
    const firstPic = pics.map(el => el.getBoundingClientRect()).filter(r => r.width > 48 && r.height > 48 && r.bottom > vb.y && r.top < vb.b).sort((a, b) => a.top - b.top)[0];
    if (!firstPic || firstPic.top >= barBottom - 1) pass('picture.below-bar', firstPic ? `first picture at ${Math.round(Math.max(firstPic.top, vb.y))}` : 'no picture in view');
    else fail('picture.below-bar', `picture at ${Math.round(firstPic.top)}`);
  }

  // ---- one logo in one place ----
  const LEGACY = '.v92-brand-mark, .pr-brand-mark, .v91-rail-mark, .v92-rail-mark, .lc-mobile-brand, .lc-brand svg, .br-brand, .v7-welcome-mark, .mn-brand';
  const marks = [...doc.querySelectorAll('svg.v12-mark')].filter(shown);
  const legacy = [...doc.querySelectorAll(LEGACY)].filter(el => shown(el) && !el.closest('[data-v12-retired], [data-v12-hidden]'));
  res.m.marks = marks.map(m => { const r = R(m); return `${m.getAttribute('data-mark') || 'mark'}@${r.x},${r.y}${m.closest('.v12-lockup, .v12-rail-lockup') ? ' lockup' : ''}`; });
  const rail = doc.querySelector('.v12-rail');
  const lockups = marks.filter(m => m.closest('.v12-lockup'));
  let wantMarks;
  if (!big) wantMarks = (tier === 'hub' && !fullsheet) ? 1 : 0;
  else wantMarks = rail && shown(rail) ? 1 : 0;
  const counted = marks.length - lockups.length;
  if (counted === wantMarks && legacy.length === 0) pass('logo.count', `${counted}${lockups.length ? ' + lockup on entry screen' : ''}`);
  else fail('logo.count', `marks ${counted} (want ${wantMarks}), legacy ${legacy.length}`);
  if (counted === 1) {
    const m = marks.find(x => !x.closest('.v12-lockup')); const r = R(m);
    if (!big) { if (m.closest('.v12-appbar') && r.x === 16 && r.w === 28) pass('logo.position', 'hub bar slot 1'); else fail('logo.position', `${r.x},${r.y} ${r.w}`); }
    else { const wantW = dev === 'desktop' ? 40 : 40; if (m.closest('.v12-rail') && r.w === wantW && r.y < 80) pass('logo.position', 'top of rail'); else fail('logo.position', `${r.x},${r.y} ${r.w}`); }
    const rect = m.querySelector('rect'), path = m.querySelector('path');
    const fill = rect ? rgb(getComputedStyle(rect).fill) : '', ink = path ? rgb(getComputedStyle(path).stroke) : '';
    if (fill === T.tile && ink === T.markInk) pass('logo.colours'); else fail('logo.colours', fill + ' / ' + ink);
  }
  if (lockups.length && !A.lockupOk) fail('logo.lockup', 'lockup outside the entry screens');

  // ---- navigation ----
  const navs = [...doc.querySelectorAll('.v12-nav')].filter(shown);
  if (!big) {
    if (navk === 'app' || navk === 'browser') {
      if (navs.length !== 1) fail('nav.one', `${navs.length}`);
      else {
        const n = navs[0]; const nb = R(n); res.m.nav = nb;
        if (nb.x === 12 && nb.r === W - 12 && nb.h === 64 && nb.b === H - 20) pass('nav.geometry'); else fail('nav.geometry', `${nb.x},${nb.y} ${nb.w}x${nb.h}`);
        const items = [...n.querySelectorAll('.v12-nav-item')];
        const order = items.map(i => i.getAttribute('data-v12-nav')).join(',');
        const want = navk === 'app' ? 'today,study,calendar,life,progress' : 'arrow-left,arrow-right,tabs,ask,menu-v';
        if (order === want) pass('nav.order', order); else fail('nav.order', order);
        const cur = items.filter(i => i.getAttribute('aria-current') === 'page');
        if (navk === 'app') {
          if (cur.length === 1 && cur[0].getAttribute('data-v12-nav') === S.hub) pass('nav.active', S.hub); else fail('nav.active', cur.map(c => c.getAttribute('data-v12-nav')).join(',') + ' want ' + S.hub);
          const pill = cur[0] && cur[0].querySelector('.v12-nav-pill');
          if (pill && rgb(getComputedStyle(pill).backgroundColor) === T.soft && rgb(getComputedStyle(cur[0]).color) === T.ink) pass('nav.active-style'); else fail('nav.active-style', pill ? rgb(getComputedStyle(pill).backgroundColor) : 'none');
          const fab = n.querySelector('.v12-fab'); if (fab && R(fab).w === 56 && R(fab).h === 56 && getComputedStyle(fab).borderTopLeftRadius === '18px') pass('nav.fab'); else fail('nav.fab', 'missing or off-spec');
        }
        const barEl = n.querySelector('.v12-nav-bar'); const bcs = getComputedStyle(barEl);
        if (rgb(bcs.backgroundColor) === T.surface && bcs.borderTopLeftRadius === '24px') pass('nav.surface'); else fail('nav.surface', rgb(bcs.backgroundColor) + ' r' + bcs.borderTopLeftRadius);
        const small = items.filter(i => { const r = R(i); return r.w < 44 || r.h < 44; }); if (!small.length) pass('nav.targets'); else fail('nav.targets', `${small.length} under 44`);
        const lab = items.map(i => parseFloat(getComputedStyle(i.querySelector('.v12-nav-label')).fontSize)); if (lab.every(x => x === 12)) pass('nav.labels'); else fail('nav.labels', lab.join(','));
      }
    } else if (navs.length) fail('nav.hidden', 'navigation shown on a screen without it');
    else pass('nav.hidden', 'none on this screen');
  } else {
    if (rail && shown(rail)) {
      const rb = R(rail); const want = dev === 'desktop' ? 240 : 80;
      if (rb.x === 0 && rb.y === 0 && rb.w === want && rb.h === H) pass('rail.geometry', `${rb.w}`); else fail('rail.geometry', `${rb.x},${rb.y} ${rb.w}x${rb.h}`);
      const items = [...rail.querySelectorAll('.v12-rail-item')];
      const order = items.map(i => i.getAttribute('data-v12-nav')).join(',');
      if (order === 'today,study,calendar,life,progress') pass('rail.order'); else fail('rail.order', order);
      const cur = items.filter(i => i.getAttribute('aria-current') === 'page');
      if (S.hub) { if (cur.length === 1 && cur[0].getAttribute('data-v12-nav') === S.hub) pass('rail.active', S.hub); else fail('rail.active', cur.map(c => c.getAttribute('data-v12-nav')).join(',') + ' want ' + S.hub); }
      else if (cur.length === 0) pass('rail.active', 'none (settings stack)'); else fail('rail.active', 'unexpected current item');
      const small = items.filter(i => { const r = R(i); return r.w < 44 || r.h < 44; }); if (!small.length) pass('rail.targets'); else fail('rail.targets', `${small.length} under 44`);
    } else if (navk === 'app' || navk === 'browser') fail('rail.present', 'no rail on a screen that needs one');
    else pass('rail.present', 'no rail on this screen');
    if (navs.length) fail('nav.tablet', 'phone navigation on a large screen');
  }

  // ---- icons and targets in the chrome ----
  const chrome = [...doc.querySelectorAll('.v12-appbar, .v12-nav, .v12-rail, .v12-subbar, .v12-sheet-head, .v12-omnibox')].filter(shown);
  const icons = chrome.flatMap(c => [...c.querySelectorAll('svg')]).filter(shown).filter(s => !s.hasAttribute('data-mark') && !s.closest('.v12-status'));
  const foreign = icons.filter(s => !s.hasAttribute('data-icon') && !s.closest('[data-v12-rescued]'));
  if (!foreign.length) pass('icons.one-set', `${icons.length} icons`); else fail('icons.one-set', `${foreign.length} icons outside the v12 set`);
  const slotIcons = icons.filter(s => s.closest('.v12-slot, .v12-nav-item, .v12-rail-item, .v12-fab') && !s.closest('.v12-omnibox'));
  const offSize = slotIcons.filter(s => { const r = R(s); return r.w !== 22 || r.h !== 22; });
  if (!offSize.length) pass('icons.size', '22 px'); else fail('icons.size', offSize.slice(0, 3).map(s => s.getAttribute('data-icon') + ' ' + R(s).w).join(', '));
  const targets = chrome.flatMap(c => [...c.querySelectorAll('a, button, [role=tab]')]).filter(shown).filter(t => !t.closest('[data-v12-rescued]'));
  const tiny = targets.filter(t => { const r = R(t); if (t.classList.contains('v12-action-chip')) return r.h < 32; if (t.closest('[data-v12-tabs]')) return r.h < 44; return r.w < 44 || r.h < 44; });
  if (!tiny.length) pass('targets.44', `${targets.length} targets`); else fail('targets.44', tiny.slice(0, 4).map(t => (t.getAttribute('aria-label') || t.textContent.trim()).slice(0, 20) + ' ' + R(t).w + 'x' + R(t).h).join('; '));
  const chromeText = chrome.flatMap(c => [...c.querySelectorAll('*')]).filter(el => shown(el) && [...el.childNodes].some(n => n.nodeType === 3 && n.textContent.trim()));
  const smallText = chromeText.filter(el => parseFloat(getComputedStyle(el).fontSize) < 12);
  if (!smallText.length) pass('type.chrome-min-12'); else fail('type.chrome-min-12', smallText.slice(0, 3).map(e => e.textContent.trim().slice(0, 12) + ' ' + getComputedStyle(e).fontSize).join('; '));
  // page text under 12 px (reported, v9.4 content)
  if (vp) {
    let n = 0, sample = '';
    for (const el of vp.querySelectorAll('*')) {
      if (!shown(el)) continue;
      if (![...el.childNodes].some(x => x.nodeType === 3 && x.textContent.trim())) continue;
      const fs = parseFloat(getComputedStyle(el).fontSize);
      if (fs < 12) { const r = el.getBoundingClientRect(); if (r.bottom > 0 && r.top < H && r.width > 0) { n++; if (!sample) sample = el.textContent.trim().slice(0, 24) + ' ' + fs; } }
    }
    res.m.pageSmallText = n;
    res.info = res.info || {}; res.info.pageSmallText = n ? `${n} text runs under 12 px in v9.4 page content (first: ${sample})` : '';
  }

  // ---- tabs: one style, never two rows ----
  const tabRows = [...doc.querySelectorAll('[data-v12-tabs]')].filter(shown);
  const tabBad = [];
  for (const tr of tabRows) {
    const r = R(tr); if (r.h !== 44) tabBad.push('height ' + r.h);
    const items = [...tr.children].filter(c => c.matches('a, button, [role=tab]') && shown(c));
    const fs = items.map(i => parseFloat(getComputedStyle(i).fontSize)); if (fs.some(x => x !== 15)) tabBad.push('label ' + fs.join('/'));
    const act = items.filter(i => i.matches('[aria-current]:not([aria-current="false"]), [aria-selected="true"], .is-active, .active'));
    if (act.length === 1) { const a = getComputedStyle(act[0], '::after'); if (!(a.content && a.content !== 'none' && rgb(a.backgroundColor) === T.accent && a.height === '2.5px')) tabBad.push('active underline'); if (getComputedStyle(act[0]).fontWeight !== '600') tabBad.push('active weight'); }
    else if (items.length) tabBad.push(`${act.length} active`);
  }
  if (!tabRows.length) pass('tabs.style', 'no tab row'); else if (!tabBad.length) pass('tabs.style', `${tabRows.length} row(s)`); else fail('tabs.style', tabBad.slice(0, 3).join('; '));
  const stacked = tabRows.some((a, i) => tabRows.some((b, j) => j > i && Math.abs(R(a).y - R(b).y) < 100 && R(a).x < R(b).r && R(b).x < R(a).r));
  if (!stacked) pass('tabs.single-row'); else fail('tabs.single-row', 'two tab rows stacked');

  // ---- tokens and radii in the chrome ----
  const bodyBg = rgb(getComputedStyle(doc.body).backgroundColor);
  if (bodyBg === T.page) pass('tokens.page'); else fail('tokens.page', bodyBg);
  const actsAll = bar ? [...bar.querySelectorAll('.v12-slot')].filter(shown) : [];
  const offCol = actsAll.filter(a => rgb(getComputedStyle(a).color) !== T.text);
  if (!offCol.length) pass('tokens.bar-icons'); else fail('tokens.bar-icons', offCol.map(a => rgb(getComputedStyle(a).color)).join(','));
  const badge = bar && bar.querySelector('.v12-badge');
  if (badge) { const bc = getComputedStyle(badge); const want = mode === 'night' ? '#141413' : '#FFFFFF'; if (rgb(bc.backgroundColor) === T.accent && rgb(bc.color) === want) pass('tokens.badge'); else fail('tokens.badge', rgb(bc.backgroundColor) + ' ' + rgb(bc.color)); }
  for (const sh of sheetHeads) {
    const c = getComputedStyle(sh); const tt = sh.querySelector('[data-v12-sheet-title]'); const gr = sh.querySelector('.v12-grabber');
    const okGrab = big ? !(gr && shown(gr)) : !!(gr && shown(gr));
    const close = [...sh.querySelectorAll('.v12-actions > *')].filter(shown);
    if (c.height === '56px' && okGrab && tt && tt.textContent.trim() && parseFloat(getComputedStyle(tt).fontSize) === 18 && getComputedStyle(tt).fontWeight === '600' && close.length === 1 && close[0].getAttribute('data-v12-action') === 'close') pass('sheet.head', tt.textContent.trim());
    else fail('sheet.head', `${c.height} grabber ${!!gr} title "${tt ? tt.textContent.trim() : ''}" actions ${close.length}`);
  }
  if (S.sheet && !S.sheet.optional) { if (sheetHeads.length === 1) pass('sheet.present'); else fail('sheet.present', `${sheetHeads.length} sheet heads`); }
  // a sheet is the topmost layer at its own head: above the page, the chrome and the scrim
  for (const pnl of [...doc.querySelectorAll('[data-v12-sheet-panel]')].filter(shown)) {
    const hd = pnl.querySelector('.v12-sheet-head');
    const b = (hd && shown(hd) ? hd : pnl).getBoundingClientRect();
    const x = Math.min(W - 2, Math.max(1, b.x + b.width / 2)), y = Math.min(H - 2, Math.max(1, b.y + Math.min(b.height / 2, 28)));
    const hit = doc.elementFromPoint(x, y);
    if (hit && pnl.contains(hit)) pass('sheet.on-top'); else fail('sheet.on-top', 'covered by ' + (hit ? hit.tagName.toLowerCase() + '.' + String(hit.className).slice(0, 40) : 'nothing'));
  }

  // ---- layers: no full-screen overlay left from v9.4 paints over the page, the chrome or a sheet ----
  {
    const over = [];
    const alpha = (c) => { const m = (c || '').match(/rgba?\(([^)]+)\)/); if (!m) return 0; const p = m[1].split(/[ ,/]+/).filter(Boolean); return p.length > 3 ? parseFloat(p[3]) : 1; };
    for (const el of doc.querySelectorAll('*')) {
      if (el.closest('[data-v12-chrome]')) continue;
      for (const ps of ['::before', '::after']) {
        const cs = getComputedStyle(el, ps);
        if (cs.content === 'none' || cs.content === 'normal' || cs.display === 'none' || cs.position !== 'fixed') continue;
        if (alpha(cs.backgroundColor) <= 0.01 && cs.backgroundImage === 'none' && (cs.backdropFilter || 'none') === 'none') continue;
        if (!(parseInt(cs.zIndex, 10) > 0)) continue;
        const w = parseFloat(cs.width), h = parseFloat(cs.height);
        if (w * h < W * H * 0.5) continue;
        over.push(el.tagName.toLowerCase() + ps + ' z ' + cs.zIndex);
      }
    }
    for (const el of doc.querySelectorAll('body *')) {
      if (el.closest('[data-v12-chrome]') || el.closest('[data-v12-retired], [data-v12-hidden]')) continue;
      const cs = getComputedStyle(el);
      if (cs.position !== 'fixed' || !(parseInt(cs.zIndex, 10) > 60) || !shown(el)) continue;
      if (alpha(cs.backgroundColor) <= 0.01 && cs.backgroundImage === 'none') continue;
      const b = el.getBoundingClientRect();
      if (b.width * b.height >= W * H * 0.5 && !el.matches('[data-v12-sheet], [data-v12-sheet] *')) over.push(el.tagName.toLowerCase() + '.' + String(el.className).slice(0, 30) + ' z ' + cs.zIndex);
    }
    if (!over.length) pass('layers.no-overlay'); else fail('layers.no-overlay', over.slice(0, 3).join(', '));
  }

  // ---- artwork ----
  const ART = /(^|[-_])(art|arts|artwork|illustration|illus|scene|plate|figure|vignette)([-_]|$)/;
  const artEls = [...vp.querySelectorAll('img.v12-art, [data-v12-art="slot"], *')].filter(el => {
    if (!shown(el) || el.closest('[data-v12-retired], [data-v12-hidden], [data-v12-art="removed"], [data-v12-art="blanked"]')) return false;
    if (el.matches('img.v12-art')) return true;
    if (!([...(el.classList || [])].some(c => ART.test(c)) && el.getBoundingClientRect().width >= 48 && el.getBoundingClientRect().height >= 40 && !el.querySelector('img.v12-art'))) return false;
    // decoration only: content that happens to use an art-like class name (a number, an article, a captioned figure) is not art
    const w = doc.createTreeWalker(el, NodeFilter.SHOW_TEXT); let n; while ((n = w.nextNode())) { if (n.textContent.trim() && !(n.parentElement && n.parentElement.closest('svg, .v92-underprint'))) return false; }
    if ((el.matches('figure') && el.querySelector('figcaption')) || el.matches('[role="img"][aria-label]:not([aria-hidden="true"])')
      || el.querySelector('[role="img"][aria-label]:not([aria-hidden="true"]), img[alt]:not([alt=""]), math, .katex, mjx-container')) return false;
    return true;
  });
  const scenes = artEls.filter(el => el.matches('img.v12-art'));
  const legacyArt = artEls.filter(el => !el.matches('img.v12-art') && !el.closest('[data-v12-art="slot"]'));
  res.m.art = { scenes: scenes.map(s => s.getAttribute('data-v12-art-id')), legacy: legacyArt.length };
  if (A.art) { if (scenes.length >= 1) pass('art.placement', scenes.map(s => s.getAttribute('data-v12-art-id')).join(',')); else fail('art.placement', 'allowed placement without its scene'); }
  else if (scenes.length) fail('art.placement', 'scene on a screen that is not a welcome, empty, free-day, end-of-round or milestone state');
  else pass('art.placement', 'none');
  if (legacyArt.length) fail('art.legacy', `${legacyArt.length} v9.4 decorative pictures left`); else pass('art.legacy');
  // behind text: an art box overlapping text that is not inside it
  const textEls = [...vp.querySelectorAll('h1, h2, h3, p, span, a, button, li, label, strong')].filter(el => shown(el) && [...el.childNodes].some(n => n.nodeType === 3 && n.textContent.trim().length > 1));
  const behind = [];
  for (const a of scenes) {
    const ar = a.getBoundingClientRect();
    for (const t of textEls) {
      if (a.contains(t) || t.contains(a)) continue;
      const tr = t.getBoundingClientRect();
      const ox = Math.min(ar.right, tr.right) - Math.max(ar.left, tr.left), oy = Math.min(ar.bottom, tr.bottom) - Math.max(ar.top, tr.top);
      if (ox > 4 && oy > 4) { behind.push(t.textContent.trim().slice(0, 20)); break; }
    }
  }
  if (!behind.length) pass('art.not-behind-text'); else fail('art.not-behind-text', behind.join('; '));
  const inBar = [...doc.querySelectorAll('.v12-appbar img, .v12-nav img, .v12-rail img')].length;
  if (!inBar) pass('art.not-in-bars'); else fail('art.not-in-bars', `${inBar}`);
  // removing decoration never removes content: nothing taken out as art holds words, a labelled image or maths
  const lost = [...vp.querySelectorAll('[data-v12-art="removed"], [data-v12-art="blanked"]')].filter(el => {
    const w = doc.createTreeWalker(el, NodeFilter.SHOW_TEXT); let n;
    while ((n = w.nextNode())) { if (n.textContent.trim() && !(n.parentElement && n.parentElement.closest('svg, .v92-underprint'))) return true; }
    return !!((el.matches('figure') && el.querySelector('figcaption')) || el.matches('[role="img"][aria-label]:not([aria-hidden="true"])')
      || el.querySelector('[role="img"][aria-label]:not([aria-hidden="true"]), img[alt]:not([alt=""]), math, .katex, mjx-container'));
  });
  if (!lost.length) pass('art.content-kept'); else fail('art.content-kept', lost.slice(0, 3).map(el => (el.textContent || '').trim().slice(0, 24)).join('; '));

  // signature for day/night parity
  res.sig = JSON.stringify({ tier, title: res.m.title && res.m.title.text, actions: res.m.actions, nav: navk, marks: res.m.marks.length, tabs: tabRows.length, sheet: sheetHeads.length, scenes: res.m.art.scenes });
  res.fails = Object.entries(res.checks).filter(([k, v]) => v.startsWith('FAIL')).map(([k]) => k);
  return res;
}
