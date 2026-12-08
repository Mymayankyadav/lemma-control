function alignLemmaBrowser(doc, frame) {
  const browser = doc.querySelector('.br-window');
  const workspaceScreens = ['more', 'more-notebook'];
  if (!browser || workspaceScreens.includes(frame.screen)) return;

  browser.dataset.v8BrowserSession = '';
  if (frame.screen === 'native-downloads') {
    browser.querySelector('input[aria-label="Search downloads"]')?.setAttribute('placeholder', 'Search');
  }
  const workspaceIcon = browser.querySelector('.v8-shell-nav [data-v8-target="more"] svg');

  function workspaceLink(className) {
    const link = doc.createElement('a');
    link.href = '#more';
    link.dataset.v8Target = 'more';
    link.className = className;
    link.title = 'Back to workspace';
    link.setAttribute('aria-label', 'Back to workspace');
    if (workspaceIcon) link.append(workspaceIcon.cloneNode(true));
    link.append('Back to workspace');
    return link;
  }

  browser.querySelectorAll('.v8-shell-mobile, .br-app-dock').forEach(dock => dock.remove());
  const rail = browser.querySelector('.br-rail');
  const context = rail?.querySelector('.v8-shell-context-scroll');
  if (context) {
    rail.replaceChildren(...context.children);
    rail.classList.remove('v8-shell-shared-rail');
    rail.setAttribute('aria-label', 'Browser navigation');
    browser.classList.remove('v8-shell-with-rail');
  }

  for (const exit of browser.querySelectorAll(':is(.br-rail-bottom, .br-menu) [data-deck-target="more"]')) {
    exit.setAttribute('aria-label', 'Back to workspace');
    const label = exit.querySelector('.br-ellipsis, .br-row-main strong');
    if (label) label.textContent = 'Back to workspace';
    const menuItem = exit.closest('.br-menu li');
    if (menuItem) menuItem.parentElement.prepend(menuItem);
  }

  for (const domain of browser.querySelectorAll('.br-omnibox .br-address-link strong')) {
    const text = domain.textContent;
    const segments = text.split('.');
    if (segments.length < 2) continue;
    domain.replaceChildren(segments[0]);
    for (const segment of segments.slice(1)) {
      domain.append('.', doc.createElement('wbr'), segment);
    }
  }

  const privateMenu = browser.querySelector('.br-private .br-menu .br-actions');
  privateMenu?.prepend(workspaceLink('br-btn br-secondary'));
}
