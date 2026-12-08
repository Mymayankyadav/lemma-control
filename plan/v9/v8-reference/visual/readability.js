function alignLemmaReadability(doc, frame) {
 if (!doc.documentElement.hasAttribute('data-v8-aligned')) return;
 if (frame.screen === 'browser-open-phone') {
  const prompt = doc.querySelector('.br-address-link[aria-label="Search or enter address"] > span');
  if (prompt) prompt.textContent = 'Search or URL';
 }
 if (doc.documentElement.dataset.v8Area === 'browser') {
  const walk = doc.createTreeWalker(doc.body, 4);
  const matches = [];
  const domain = /(?:[a-z0-9-]+\.)+(?:garden|example|invalid|test|com|org|net)\b/gi;
  let node;
  while ((node = walk.nextNode())) {
   if (node.parentElement.closest('script,style,textarea,option,svg')) continue;
   domain.lastIndex = 0;
   if (domain.test(node.textContent)) matches.push(node);
  }
  for (const text of matches) {
   const fragment = doc.createDocumentFragment();
   let end = 0;
   domain.lastIndex = 0;
   for (const match of text.textContent.matchAll(domain)) {
    fragment.append(doc.createTextNode(text.textContent.slice(end, match.index)));
    const pieces = match[0].split('.');
    pieces.forEach((piece, index) => {
     if (index) fragment.append(doc.createTextNode('.'), doc.createElement('wbr'));
     fragment.append(doc.createTextNode(piece));
    });
    end = match.index + match[0].length;
   }
   fragment.append(doc.createTextNode(text.textContent.slice(end)));
   text.replaceWith(fragment);
  }
 }
 if (['native-imsc-login', 'oauth-consent-ready', 'oauth-consent-study'].includes(frame.screen)) {
  const walk = doc.createTreeWalker(doc.body, 4);
  const matches = [];
  let node;
  while ((node = walk.nextNode())) {
   if (node.parentElement.closest('script,style,textarea,option')) continue;
   if (/(?:student|learner)@example\.invalid/.test(node.textContent)) matches.push(node);
  }
  for (const text of matches) {
   const fragment = doc.createDocumentFragment();
   const pieces = text.textContent.split(/((?:student|learner)@example\.invalid)/);
   pieces.forEach((part, index) => {
    if (index % 2) {
     const identity = doc.createElement('span');
     identity.className = 'v8-readable-identity';
     const [name, host] = part.split('@');
     identity.append(doc.createTextNode(name + '@'), doc.createElement('wbr'), doc.createTextNode(host));
     fragment.append(identity);
    } else fragment.append(doc.createTextNode(part));
   });
   text.replaceWith(fragment);
  }
 }
 for (const table of doc.querySelectorAll('.money-review-counts > table')) {
  const scroll = doc.createElement('div');
  scroll.className = 'v8-native-table-scroll';
  scroll.tabIndex = 0;
  scroll.setAttribute('role', 'region');
  scroll.setAttribute('aria-label', 'Review counts by day. Scroll horizontally to compare subjects.');
  table.before(scroll);
  scroll.append(table);
 }
}
