/* V9.4 keeps the existing application shell and restores its control geometry. */
function applyV94Shell(doc, frame, options = {}) {
  const root = doc.documentElement;
  root.setAttribute('data-v94', '');
  root.dataset.designEdition = '9.4';
  root.dataset.v94Restoration = 'inputs-calendar-space';
  for (const card of doc.querySelectorAll('.v93-empty-home')) {
    const art = card.querySelector(':scope > div');
    if (art) art.setAttribute('data-v94-empty-art', '');
    const action = card.querySelector('a[data-v93-route^="today-capture-"]');
    if (action) action.setAttribute('data-v94-capture-action', '');
  }
}
