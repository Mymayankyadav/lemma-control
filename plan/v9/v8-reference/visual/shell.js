function alignLemmaShell(doc, frame, originalNavDoc) {
  const root = doc.documentElement;
  if (!root.hasAttribute('data-v8-aligned') || !originalNavDoc) return;

  const mobile = frame.device === 'phone';
  const workspace = [
    ['Today', 'today-after'],
    ['Study', 'review'],
    ['Money', 'money-overview'],
    ['Browser', 'life-browser'],
    ['More', 'more'],
  ];
  const area = root.dataset.v8Area;
  const browserEntry = frame.screen !== 'more' && frame.screen !== 'more-notebook';
  const active = area === 'money' ? 'Money' : area === 'browser' && browserEntry ? 'Browser' : 'More';
  const select = (tag, className) => {
    const element = doc.createElement(tag);
    element.className = className;
    return element;
  };
  function originalIcon(selector) {
    const source = originalNavDoc.querySelector(selector);
    if (!source) return null;
    const icon = doc.importNode(source, true);
    for (const element of [icon, ...icon.querySelectorAll('*')]) {
      element.removeAttribute('id');
      element.removeAttribute('data-name');
    }
    icon.setAttribute('aria-hidden', 'true');
    icon.setAttribute('focusable', 'false');
    return icon;
  }
  function link(label, target, className, icon) {
    const item = select('a', className);
    item.href = '#' + target;
    item.dataset.deckTarget = target;
    item.dataset.v8Target = target;
    item.setAttribute('aria-label', label);
    item.title = label;
    if (icon) item.append(icon);
    const text = select('span', 'v8-shell-label');
    text.textContent = label;
    item.append(text);
    return item;
  }
  function controls(className) {
    const shell = select('div', className);
    const nav = select('nav', 'v8-shell-nav');
    nav.setAttribute('aria-label', 'Main navigation');
    for (const [label, target] of workspace) {
      const icon = originalIcon(`.v7-tabbar [aria-label="${label}"] svg`);
      const item = link(label, target, 'v8-shell-tab', icon);
      if (label === 'Study' && icon) {
        const reference = originalNavDoc.querySelector('.v7-tabbar [aria-label="Study"]');
        const count = reference?.querySelector('.v7-tab-pip');
        if (count?.textContent.trim()) {
          const group = select('span', 'v8-shell-tab-icon');
          const pip = select('span', 'v8-shell-tab-pip');
          pip.setAttribute('aria-hidden', 'true');
          pip.textContent = count.textContent.trim();
          group.append(icon, pip);
          item.prepend(group);
          const description = reference.getAttribute('aria-description');
          if (description) item.setAttribute('aria-description', description);
        }
      }
      if (label === active) item.setAttribute('aria-current', frame.screen === target ? 'page' : 'location');
      nav.append(item);
    }
    const capture = link('Capture', 'today-capture', 'v8-shell-capture', originalIcon('.v7-capture svg'));
    if (mobile) shell.append(nav, capture);
    else shell.append(capture, nav);
    return shell;
  }
  function placeFixedDock(host, previous) {
    const dock = controls('v8-shell-mobile v8-shell-fixed');
    if (previous) previous.replaceWith(dock);
    else host.append(dock);
    const setClearance = () => host.style.setProperty('--v8-shell-clearance', Math.ceil(dock.getBoundingClientRect().height) + 'px');
    setClearance();
    if (doc.defaultView.ResizeObserver) new doc.defaultView.ResizeObserver(setClearance).observe(dock);
  }
  function keepTitleClearance(bar) {
    const scroller = doc.scrollingElement;
    scroller.classList.add('v8-shell-title-scroller');
    const setClearance = () => scroller.style.setProperty('--v8-shell-title-height', Math.ceil(bar.getBoundingClientRect().height) + 'px');
    setClearance();
    if (doc.defaultView.ResizeObserver) new doc.defaultView.ResizeObserver(setClearance).observe(bar);
  }
  function placeContextRail(host, railSelector, areaLabel) {
    const rail = host.querySelector(railSelector);
    if (!rail) return;
    const context = select('div', 'v8-shell-context-scroll');
    context.append(...rail.children);
    const brand = link('Lemma', 'today-after', 'v8-shell-brand', originalIcon('.v7-rail-brand svg'));
    brand.setAttribute('aria-label', 'Lemma home');
    rail.classList.add('v8-shell-shared-rail');
    rail.setAttribute('aria-label', 'Workspace and ' + areaLabel);
    rail.append(brand, controls('v8-shell-rail-content'), context);
    host.classList.add('v8-shell-with-rail');
    const current = context.querySelector('nav [aria-current="page"]');
    if (current) {
      context.scrollTop += Math.max(0, current.getBoundingClientRect().bottom - context.getBoundingClientRect().bottom);
    }
  }
  function labelContext(link, label, name) {
    if (!link) return;
    link.classList.add('v8-shell-context-heading');
    link.textContent = label;
    link.setAttribute('aria-label', name);
  }
  function shellIcon(pathData) {
    const ns = 'http://www.w3.org/2000/svg';
    const icon = doc.createElementNS(ns, 'svg');
    const path = doc.createElementNS(ns, 'path');
    for (const [name, value] of Object.entries({
      width: '20', height: '20', viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor',
      'stroke-width': '1.8', 'stroke-linecap': 'round', 'stroke-linejoin': 'round',
      'aria-hidden': 'true', focusable: 'false',
    })) icon.setAttribute(name, value);
    path.setAttribute('d', pathData);
    icon.append(path);
    return icon;
  }
  function scrollTabs(nav) {
    const wrap = select('div', 'v8-shell-tab-scroll');
    const scroll = select('button', 'v8-shell-tab-scroll-button');
    scroll.type = 'button';
    scroll.hidden = true;
    scroll.append(shellIcon('m9 6 6 6-6 6'));
    nav.replaceWith(wrap);
    wrap.append(nav, scroll);
    nav.classList.add('v8-shell-scroll-tabs');

    const group = nav.getAttribute('aria-label') || 'tabs';
    const active = nav.querySelector('[aria-current]');
    let backward = false;
    const updateButton = () => {
      const atStart = nav.scrollLeft < 2;
      const atEnd = nav.scrollLeft + nav.clientWidth > nav.scrollWidth - 2;
      if (atStart) backward = false;
      else if (atEnd) backward = true;
      const bounds = nav.getBoundingClientRect();
      for (const item of nav.children) {
        const rect = item.getBoundingClientRect();
        const cropped = rect.width <= bounds.width && (rect.left < bounds.left - 1 || rect.right > bounds.right + 1);
        item.toggleAttribute('data-v8-tab-cropped', cropped);
      }
      scroll.toggleAttribute('data-backward', backward);
      const label = 'Scroll ' + group + (backward ? ' left' : ' right');
      scroll.setAttribute('aria-label', label);
      scroll.title = label;
    };
    const reveal = item => {
      if (!item) return;
      const bounds = nav.getBoundingClientRect();
      const rect = item.getBoundingClientRect();
      if (rect.left < bounds.left + 8) nav.scrollLeft += rect.left - bounds.left - 8;
      if (rect.right > bounds.right - 8) nav.scrollLeft += rect.right - bounds.right + 8;
    };
    scroll.addEventListener('click', () => {
      nav.scrollLeft += Math.floor(nav.clientWidth * .75) * (backward ? -1 : 1);
      updateButton();
    });
    nav.addEventListener('scroll', updateButton, { passive: true });
    nav.addEventListener('focusin', event => { reveal(event.target); updateButton(); });
    const initialize = () => {
      scroll.hidden = nav.scrollWidth <= nav.clientWidth + scroll.offsetWidth + 1;
      reveal(active);
      updateButton();
    };
    doc.defaultView.requestAnimationFrame(initialize);
    doc.fonts.ready.then(initialize);
    if (doc.defaultView.ResizeObserver) {
      const observer = new doc.defaultView.ResizeObserver(initialize);
      observer.observe(wrap);
      for (const child of nav.children) observer.observe(child);
    }
    return wrap;
  }
  function moneySearch(host, actions) {
    const destinations = new Map();
    for (const item of host.querySelectorAll('.mn-rail-nav a, .mn-menu-links a, .mn-tabs a, [data-filter-text] a, a[data-filter-text]')) {
      const target = item.dataset.deckTarget;
      const name = item.querySelector('.mn-row-text > strong')?.textContent || item.textContent.trim();
      if (target && name && !destinations.has(target)) {
        const terms = item.closest('[data-filter-text]')?.dataset.filterText || name;
        destinations.set(target, {name, terms: terms.toLocaleLowerCase()});
      }
    }
    const search = select('button', 'mn-iconbutton v8-shell-money-search');
    search.type = 'button';
    search.setAttribute('aria-label', 'Search Money');
    search.setAttribute('aria-haspopup', 'dialog');
    search.title = 'Search Money';
    search.append(shellIcon('M21 21l-4.3-4.3M19 11a8 8 0 1 1-16 0 8 8 0 0 1 16 0Z'));

    const dialog = select('dialog', 'v8-shell-money-search-dialog');
    const header = select('div', 'v8-shell-money-search-head');
    const heading = select('h2', '');
    heading.id = 'v8-money-search-title';
    heading.textContent = 'Search Money';
    const close = select('button', 'mn-iconbutton');
    close.type = 'button';
    close.setAttribute('aria-label', 'Close search');
    close.append(shellIcon('m6 6 12 12M18 6 6 18'));
    header.append(heading, close);

    const field = select('input', 'v8-shell-money-search-field');
    field.type = 'search';
    field.placeholder = 'Search';
    field.setAttribute('aria-label', 'Find a section or item');
    field.autofocus = true;

    const results = select('div', 'v8-shell-money-search-results');
    const empty = select('p', '');
    empty.textContent = 'No matches.';
    empty.setAttribute('role', 'status');
    const options = [...destinations].map(([target, {name, terms}]) => {
      const item = link(name, target, 'mn-nav-link');
      results.append(item);
      return {item, terms: name.toLocaleLowerCase() + ' ' + terms};
    });
    dialog.setAttribute('aria-labelledby', heading.id);
    dialog.append(header, field, results, empty);
    const filter = () => {
      const words = field.value.trim().toLocaleLowerCase().split(/\s+/);
      for (const {item, terms} of options) item.hidden = !words.every(word => terms.includes(word));
      empty.hidden = options.some(({item}) => !item.hidden);
    };
    field.addEventListener('input', filter);
    search.addEventListener('click', () => { filter(); dialog.showModal(); });
    close.addEventListener('click', () => dialog.close());
    dialog.addEventListener('close', () => search.focus());
    actions.insertBefore(search, actions.querySelector('.mn-menu'));
    host.append(dialog);
  }
  function alignMoney(host) {
    const bar = host.querySelector('.mn-topbar');
    const actions = bar?.querySelector('.mn-top-actions');
    const heading = host.querySelector('.mn-heading');
    const primary = host.querySelector('.mn-bottom');
    if (!actions || !heading || !primary) return;

    const sample = actions.querySelector('.mn-demo');
    const context = heading.querySelector('.mn-heading-copy');
    if (sample && context) {
      context.classList.add('v8-shell-money-context');
      context.append(sample);
    }
    bar.classList.add('v8-shell-money-bar');
    const more = actions.querySelector('.mn-menu > summary');
    if (more) more.replaceChildren(shellIcon('M6 12h.01M12 12h.01M18 12h.01'));
    const group = bar.querySelector('.mn-top-main');
    const active = primary.querySelector('[aria-current], [data-active="true"]');
    const section = active?.textContent.trim();
    const title = group.querySelector('.mn-top-title');
    const breadcrumb = title?.querySelector('span')?.textContent.trim();
    const pageTitle = heading.querySelector('h1');
    const barTitle = select('span', 'v8-shell-money-bar-title');
    barTitle.textContent = section && section !== 'Overview' ? section : 'Money';

    if (mobile) {
      const previous = host.querySelector('.mn-back a[data-deck-target]');
      const sectionTarget = active?.dataset.deckTarget;
      const parent = sectionTarget && sectionTarget !== frame.screen && sectionTarget !== 'money-overview'
        ? sectionTarget : 'money-overview';
      const target = previous?.dataset.deckTarget || (frame.screen === 'money-overview' ? 'today-after' : parent);
      const back = link('Back', target, 'mn-iconbutton v8-shell-money-back', shellIcon('m15 18-6-6 6-6'));
      back.querySelector('.v8-shell-label').hidden = true;
      if (previous?.parentElement.matches('.mn-back') && previous.parentElement.children.length === 1) {
        previous.parentElement.remove();
      }
      group.replaceChildren(back, barTitle);
      bar.classList.add('v8-shell-money-bar-mobile');
      host.classList.add('v8-shell-money-mobile');

      const content = host.querySelector('.mn-content');
      primary.classList.replace('mn-bottom', 'v8-shell-money-tabs');
      if (active && !active.hasAttribute('aria-current')) active.setAttribute('aria-current', 'location');
      content.prepend(primary);
      const primaryWrap = scrollTabs(primary);
      const workflow = content.querySelector(':scope > .mn-tabs');
      if (workflow) {
        primaryWrap.after(workflow);
        scrollTabs(workflow);
      }
      placeFixedDock(host);
    } else {
      barTitle.textContent = breadcrumb ? 'Money / ' + breadcrumb : 'Money';
      group.replaceChildren(barTitle);
      for (const workflow of host.querySelectorAll('.mn-content > .mn-tabs')) scrollTabs(workflow);
      labelContext(host.querySelector('.mn-rail .mn-brand'), 'Money', 'Money overview');
      placeContextRail(host, '.mn-rail', 'Money');
    }
    if (mobile && pageTitle?.textContent.trim() === barTitle.textContent) {
      pageTitle.classList.add('v8-shell-sr-only');
    }
    moneySearch(host, actions);
  }
  function alignProductAppBar(host) {
    const bar = host.querySelector('.pr-app-stage > .pr-topbar');
    const heading = host.querySelector('.pr-page-head');
    const actions = bar?.querySelector('.pr-top-actions');
    if (!actions || !heading) return;

    const back = heading.querySelector(':scope > .pr-btn[data-deck-target]');
    const kicker = heading.querySelector('.pr-kicker');
    const home = bar.querySelector('.pr-brand-mobile');
    const context = select('div', 'v8-shell-product-location');
    if (back) {
      const name = back.textContent.trim();
      const icon = shellIcon('m15 18-6-6 6-6');
      back.classList.remove('pr-secondary');
      back.classList.add('pr-quiet', 'pr-icon-btn', 'v8-shell-product-back');
      back.title = name;
      if (!back.hasAttribute('aria-label')) back.setAttribute('aria-label', name);
      back.replaceChildren(icon);
      context.append(back);
      const shortTitle = select('span', 'v8-shell-product-location-title');
      const kickerText = kicker?.textContent.trim();
      const pageTitle = heading.querySelector('h1')?.textContent.trim();
      shortTitle.textContent = frame.screen === 'source-reader' ? 'Reader' : kickerText?.split(' · ').at(-1) || pageTitle;
      context.append(shortTitle);
    } else if (home) {
      context.append(home);
    }
    bar.classList.add('v8-shell-product-bar');
    bar.replaceChildren(context, actions);
    keepTitleClearance(bar);
  }

  // System permission, account-consent and immersive content keep their original scope.
  const headings = doc.querySelectorAll('.mn-heading, .pr-app .pr-page-head, .pr-immersive .pr-page-head, .br-page-header, .cp-intro');
  for (const heading of headings) {
    if (!heading.querySelector('h1') || heading.closest('[data-overlay], [role="dialog"]')) continue;
    heading.classList.add('v8-shell-heading');
    if (heading.matches('.br-page-header')) heading.closest('.br-page')?.classList.add('v8-shell-browser-page');
  }

  const money = doc.querySelector('.mn-shell');
  if (money) {
    alignMoney(money);
    return;
  }

  const browser = doc.querySelector('.br-window');
  if (browser) {
    if (mobile) {
      const dock = controls('v8-shell-mobile v8-shell-flow');
      const previous = browser.querySelector('.br-app-dock');
      if (previous) previous.replaceWith(dock);
      else browser.querySelector('.br-main')?.append(dock);
      browser.querySelector('.br-main > .br-system')?.remove();
      browser.querySelector('.br-phone-chrome .br-home-indicator')?.remove();
    } else {
      browser.querySelector('.br-rail .br-rail-group[aria-label="Workspace"]')?.remove();
      const brand = browser.querySelector('.br-rail .br-brand');
      if (browserEntry) labelContext(brand, 'Browser', 'Browser home');
      else brand?.remove();
      placeContextRail(browser, '.br-rail', 'Browser');
    }
    return;
  }

  const product = doc.querySelector('.pr-app');
  if (product) {
    if (mobile) {
      placeFixedDock(product, product.querySelector('.pr-dock'));
    } else {
      product.querySelector('.pr-rail-primary')?.replaceWith(controls('v8-shell-rail-content'));
      product.classList.add('v8-shell-with-rail');
      const brand = product.querySelector('.pr-rail > .pr-brand');
      const icon = originalIcon('.v7-rail-brand svg');
      if (brand && icon) {
        const name = select('span', 'v8-shell-brand-name');
        name.textContent = 'Lemma';
        brand.replaceChildren(icon, name);
        brand.classList.add('v8-shell-product-brand');
      }
    }
    for (const duplicate of product.querySelectorAll('.pr-top-actions [data-deck-target="today-capture"]')) {
      duplicate.remove();
    }
    alignProductAppBar(product);
    return;
  }

  const components = doc.querySelector('.cp-app');
  if (components) {
    const specimen = components.querySelector('.cp-dock');
    if (mobile && specimen) placeFixedDock(components, specimen);
    if (mobile && !components.classList.contains('cp-shell-mode')) {
      const tabs = components.querySelector('.cp-tabs');
      if (tabs) scrollTabs(tabs);
    }
  }
}
