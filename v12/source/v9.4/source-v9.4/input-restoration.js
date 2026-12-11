/* Keep the original Tutor and study-field nodes so their editing, focus and
   save handlers survive the visual restoration. */
const v94BoundTutorEditors = new WeakSet();

function v94TutorText(editor) {
  // Read once at Save. Native innerText preserves the rendered line and
  // paragraph breaks of a rich editable without changing its selection.
  const rendered = editor.innerText;
  if (typeof rendered === 'string') return rendered;

  function blockBreaks(node) {
    return node.localName === 'p' ? 2 : node.localName === 'div' ? 1 : 0;
  }
  function read(node) {
    if (node.nodeType === 3) return node.textContent;
    if (node.localName === 'br') return '\n';
    const children = [...node.childNodes].filter(child => child.nodeType === 1 || child.nodeType === 3);
    // An empty editing block contains one caret-positioning BR. The sibling
    // block boundaries preserve the blank paragraph.
    if (blockBreaks(node) && children.length === 1 && children[0].localName === 'br') return '';
    let value = '';
    let previousBreaks = 0;
    for (const [index, child] of children.entries()) {
      const breaks = blockBreaks(child);
      if (index) value += '\n'.repeat(Math.max(previousBreaks, breaks));
      value += read(child);
      previousBreaks = breaks;
    }
    return value;
  }
  return read(editor);
}

function applyV94Inputs(doc, frame, options = {}) {
  const family = frame.screen || frame.family;

  if (family === 'tutor-checkpoint') {
    const start = doc.querySelector('.tutor-start-actions button.v7-primary');
    if (start) start.setAttribute('data-deck-target', 'tutor-reading');
    return;
  }

  if (family === 'paths' || family === 'cards') {
    const wrapper = doc.querySelector('.v93-search-field[data-v93-form="study-search"]');
    const search = wrapper?.querySelector('input[type="search"]');
    if (search) {
      if (!search.getAttribute('aria-label') && !search.getAttribute('aria-labelledby')) {
        search.setAttribute('aria-label', wrapper.querySelector('.v93-field-label').textContent.trim());
      }
      wrapper.before(search);
      wrapper.remove();
    }
    return;
  }

  if (family === 'focus-running' || family === 'focus-paused') {
    const label = doc.querySelector('form.v7-focus-thought > label.v93-field-label');
    if (label) {
      label.classList.remove('v93-field-label');
      label.classList.add('v7-sr-only');
    }
    return;
  }

  if (family !== 'tutor-reading' && family !== 'tutor-exam') return;
  const composer = doc.querySelector('form.composer');
  const editor = composer?.querySelector('.tutor-answer-editor[contenteditable="true"]');
  if (!editor) return;

  // A general-purpose field rule in V9.3 sets a border and 100% width on
  // this margin-bearing grid child. Let the original Tutor kit size it.
  if (composer.getAttribute('data-v93-form') === 'tutor-answer') {
    composer.removeAttribute('data-v93-form');
  }
  const caption = editor.previousElementSibling;
  if (caption?.classList.contains('v93-field-label') &&
      caption.id === 'v93-' + frame.id + '-answer-label') {
    const nameIds = (editor.getAttribute('aria-labelledby') || '').split(/\s+/)
      .filter(id => id && id !== caption.id);
    if (nameIds.length) {
      editor.setAttribute('aria-labelledby', nameIds.join(' '));
    } else {
      editor.removeAttribute('aria-labelledby');
      if (!editor.getAttribute('aria-label')) editor.setAttribute('aria-label', caption.textContent.trim());
    }
    caption.remove();
  }

  const syncPlaceholder = () => editor.toggleAttribute('data-empty', !editor.textContent.trim());
  syncPlaceholder();
  if (options.interactive === false || v94BoundTutorEditors.has(editor)) return;
  v94BoundTutorEditors.add(editor);
  // These frozen review frames have no custom keyboard controller. Let the
  // platform provide a keyboard when the field or its keyboard button is used.
  editor.setAttribute('inputmode', 'text');
  const receipt = composer.querySelector('.v93-form-message[role="status"]');
  editor.addEventListener('input', () => {
    syncPlaceholder();
    if (receipt && !receipt.hidden) {
      receipt.textContent = '';
      receipt.hidden = true;
    }
  });
  composer.querySelector('button[aria-label="Use device keyboard"]')
    ?.addEventListener('click', () => editor.focus());
}
