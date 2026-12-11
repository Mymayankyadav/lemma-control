/* Pad's native detail bar and the following editorial row contain the same
   title. Keep the actual H1 and its reading anchor in the existing bar. */
function applyV94Layout(doc, frame) {
  const family = frame.screen || frame.family;
  if (family !== 'pad' && family !== 'pad-library') return;

  const page = doc.querySelector('main.local-pad-page');
  const bar = page?.querySelector('header.v7-detail-header');
  const title = bar?.querySelector('.v7-detail-title');
  const duplicate = page?.querySelector('header.local-pad-page-header');
  const heading = duplicate?.querySelector('h1[data-reading-anchor]');
  if (!title || !heading || title.textContent.trim() !== heading.textContent.trim()) return;
  if (duplicate.querySelector('a,button,input,select,textarea,[role="button"]')) return;

  // Moving the original nodes preserves both the heading anchor and brand.
  heading.replaceChildren(...Array.from(title.childNodes));
  heading.classList.add(...Array.from(title.classList), 'v94-pad-title');
  title.replaceWith(heading);
  duplicate.remove();
}
