(args) => {
  const q = (s) => document.querySelector(s);
  const txt = (el) => el ? el.textContent.replace(/\s+/g, ' ').trim().slice(0, 120) : null;
  const r = (el) => { if (!el) return null; const b = el.getBoundingClientRect(); return [Math.round(b.x), Math.round(b.y), Math.round(b.width), Math.round(b.height)]; };
  const out = {};
  out.title = txt(q('.lc-app-title'));
  out.heading = txt(q('.cc-page-heading h1, .cc-page-heading h2, .lc-heading'));
  out.headingBox = r(q('.cc-page-heading'));
  out.headingArt = r(q('.cc-heading-art'));
  out.toolbar = r(q('.cc-browse-toolbar'));
  out.toolbarText = txt(q('.cc-browse-toolbar'));
  out.viewSwitch = txt(q('.cc-view-switch'));
  out.dialogs = [...document.querySelectorAll('[role=dialog], dialog, [aria-modal=true], .cc-sheet, .lc-sheet')].map(d => ({cls: d.className && d.className.baseVal === undefined ? d.className : '', box: r(d), text: txt(d)}));
  out.screenLabel = q('main.lc-screen') ? q('main.lc-screen').getAttribute('aria-label') : null;
  out.mobileNav = txt(q('.lc-mobile-nav'));
  out.pageClasses = q('.lc-page') ? q('.lc-page').className : null;
  out.sections = [...document.querySelectorAll('.cc-section > h2, .cc-section h2, .cc-main h2')].slice(0, 5).map(txt);
  out.arts = [...document.querySelectorAll('[class*=art]')].filter(e => { const b = e.getBoundingClientRect(); return b.width > 40 && b.height > 30; }).slice(0, 6).map(e => ({cls: (e.className.baseVal ?? e.className).toString().slice(0, 60), box: r(e)}));
  out.scrollH = document.scrollingElement.scrollHeight;
  return out;
}
