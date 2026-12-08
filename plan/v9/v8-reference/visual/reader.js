/* Reader uses the native immersive header: leave, reading context, one action. */
function alignLemmaReader(doc, frame, originalNavDoc) {
  const root = doc.documentElement;
  if (!root.hasAttribute('data-v8-aligned') || frame.section !== 'Reader') return;
  const workspace = doc.querySelector('.pr-immersive');
  const header = workspace?.querySelector(':scope > .pr-topbar');
  const title = workspace?.querySelector('.pr-page-head h1');
  const back = header?.querySelector(':scope > [data-deck-target]:not(.pr-brand)');
  const home = header?.querySelector('.pr-brand');
  if (!header || !title || !back || !home) return;

  const kicker = workspace.querySelector('.pr-page-head .pr-kicker')?.textContent.trim();
  const contextTitle = kicker && kicker !== 'Reader' ? kicker : title.textContent.trim();
  const subtitle = title.nextElementSibling?.matches('p') ? title.nextElementSibling.textContent.trim() : '';
  const progress = /^(Page|Chapter)\s+\d/i.test(subtitle)
    ? subtitle.split('·').slice(0, 2).map(x => x.trim()).join(' · ') : '';
  const center = doc.createElement('div');
  center.className = 'v8-reader-context';
  const label = doc.createElement('span');
  label.className = 'v8-reader-context-title';
  label.textContent = contextTitle;
  center.append(label);
  if (progress) {
    const detail = doc.createElement('span');
    detail.className = 'v8-reader-progress';
    detail.textContent = progress;
    center.append(detail);
  }

  // Keep the existing Today destination; replace its redundant branding with
  // the same native home icon used by the rest of the app.
  const sourceIcon = originalNavDoc?.querySelector('.v7-tabbar [aria-label="Today"] svg');
  if (!sourceIcon) return;
  const icon = doc.importNode(sourceIcon, true);
  for (const node of [icon, ...icon.querySelectorAll('*')]) {
    node.removeAttribute('id'); node.removeAttribute('data-name');
  }
  icon.setAttribute('aria-hidden', 'true');
  icon.setAttribute('focusable', 'false');
  home.classList.remove('pr-brand');
  home.classList.add('pr-btn', 'pr-quiet', 'pr-icon-btn', 'v8-reader-home');
  home.setAttribute('aria-label', 'Go to Today');
  home.title = 'Go to Today';
  home.replaceChildren(icon);
  const names = {'reader-library':'Back to Library', 'reader-reading':'Back to reading',
    'reader':'Back to reading', 'reader-crash-plan':'Back to crash plan'};
  const backName = names[back.dataset.deckTarget];
  if (backName) { back.setAttribute('aria-label', backName); back.title = backName; }
  header.replaceChildren(back, center, home);
  header.classList.add('v8-reader-header');
  root.setAttribute('data-v8-reader', '');
  const measure = () => root.style.setProperty('--v8-reader-header-height', Math.ceil(header.getBoundingClientRect().height) + 'px');
  measure();
  if (doc.defaultView.ResizeObserver) new doc.defaultView.ResizeObserver(measure).observe(header);
}
