/* Quiet Grounds use Lemma's packed SVG paths, fills, clipping and compositions. */
function lemmaGroundName(frame) {
 const original = frame.htmlAttrs?.['data-v7-ground'];
 if (original) return original;
 const { screen, section } = frame;
 const area = frame.uxBaseArea || frame.redesignArea;

 if (area === 'money') {
  if (screen === 'money-v7-hub') return 'coin-stack';
  if (/cash-check|spend|entry-corrected/.test(screen)) return 'receipt-ribbon';
  if (/invest|holding|kite/.test(screen)) return 'terraced-field';
  if (screen.startsWith('money-decision')) return 'waymark';
  return 'cedar-braid';
 }
 if (section === 'Reader') return screen.startsWith('source-') ? 'chamber-sequence' : 'fore-edge';
 if (section === 'Life') {
  if (screen.startsWith('native-')) return '';
  if (/weekly|screen-time/.test(screen)) return 'tidal-almanac';
  if (/health|activity|phone-data/.test(screen)) return 'contour-cairn';
  if (/mail|memory/.test(screen)) return 'counterprint';
  return 'first-terrace';
 }
 if (area === 'browser') {
  if (/private|fullscreen|browser-pip|payment-app/.test(screen)) return '';
  if (/^life-browser$|^browser-open|handoff|^more/.test(screen)) return 'waymark';
  return 'folded-watersheds';
 }
 if (area === 'components') return screen === 'components-today-feedback' ? 'first-terrace' : 'bindery-press';
 if (/^sign-in|oauth-consent/.test(screen)) return 'span-study';
 return 'bindery-press';
}

function lemmaGroundSVG(doc, frameId, name, shape, tone, asset) {
 const variant = asset?.groundVariants?.[`${name}/${shape}-${tone}`];
 if (!variant) return null;
 const [width, height, entries] = variant;
 const namespace = 'http://www.w3.org/2000/svg';
 const svg = doc.createElementNS(namespace, 'svg');
 svg.setAttribute('class', 'deck-lemma-ground');
 svg.setAttribute('data-ground-name', name);
 svg.setAttribute('viewBox', `0 0 ${width} ${height}`);
 svg.setAttribute('preserveAspectRatio', 'xMidYMid slice');
 svg.setAttribute('aria-hidden', 'true');
 svg.setAttribute('focusable', 'false');
 const definitions = doc.createElementNS(namespace, 'defs');
 const clipIds = new Map();

 function appearance(node, opacity, movement, clip) {
  if (opacity !== 1) node.setAttribute('opacity', opacity);
  // The packed CSS transform values use only translate, rotate and scale.
  if (movement) node.setAttribute('transform', movement.replace(/px|deg/g, ''));
  if (clip === null) return;
  if (!clipIds.has(clip)) {
   const id = `${frameId}__v8-ground-clip-${clip}`;
   const clipPath = doc.createElementNS(namespace, 'clipPath');
   const path = doc.createElementNS(namespace, 'path');
   clipPath.id = id;
   path.setAttribute('d', asset.paths[clip]);
   clipPath.append(path);
   definitions.append(clipPath);
   clipIds.set(clip, id);
  }
  node.setAttribute('clip-path', `url(#${clipIds.get(clip)})`);
 }

 function appendLayers(parent, layers) {
  for (const layer of layers) {
   if (layer[0] === 'g') {
    const [, opacity, movement, clip, children] = layer;
    const group = doc.createElementNS(namespace, 'g');
    appearance(group, opacity, movement, clip);
    appendLayers(group, children);
    parent.append(group);
   } else {
    const [, fill, opacity, rule, movement, clip, pathIndex] = layer;
    const path = doc.createElementNS(namespace, 'path');
    path.setAttribute('d', asset.paths[pathIndex]);
    path.setAttribute('fill', fill);
    path.setAttribute('fill-rule', rule);
    if (movement || clip !== null) {
     const group = doc.createElementNS(namespace, 'g');
     appearance(group, 1, movement, clip);
     appearance(path, opacity, '', null);
     group.append(path);
     parent.append(group);
    } else {
     appearance(path, opacity, '', null);
     parent.append(path);
    }
   }
  }
 }

 appendLayers(svg, entries);
 if (clipIds.size) svg.prepend(definitions);
 return svg;
}

function paintLemmaGround(doc, frame, { muted, palette, mode }, readGround) {
 const root = doc.documentElement;
 if (!root.hasAttribute('data-v8-aligned') || (!frame.redesignArea && !frame.uxSuggested)) return false;
 const warm = ['warm-paper', 'warm-graphite', 'warm-graphite-oled'].includes(palette);
 const originalAttrs = frame.htmlAttrs || {};
 const reduced = root.hasAttribute('data-v7-reduce-effects') || Object.hasOwn(originalAttrs, 'data-v7-reduce-effects') ||
  root.dataset.contrast === 'high' || originalAttrs['data-contrast'] === 'high';
 paintLemmaIllustration(doc, frame);

 const old = doc.body.querySelector(':scope > .deck-lemma-ground');
 const ground = muted && warm && !reduced ? frame.v8Ground ?? lemmaGroundName(frame) : '';
 const shape = frame.width > frame.height ? 'wide' : 'portrait';
 const tone = mode === 'night' ? 'dark' : 'light';
 const key = `${ground}/${shape}-${tone}/${palette}`;
 if (ground && old?.dataset.groundVariant === key) return true;
 old?.remove();
 root.removeAttribute('data-v8-ground');
 if (!ground) return true;

 const svg = lemmaGroundSVG(doc, frame.id, ground, shape, tone, readGround(ground, shape, tone));
 if (!svg) return true;
 svg.dataset.groundVariant = key;
 svg.toggleAttribute('data-oled', palette === 'warm-graphite-oled');
 doc.body.prepend(svg);
 root.dataset.v8Ground = ground;
 return true;
}

/* Native line illustration geometry is from src/ui/v7/Illustration.tsx.
   Shield, book and pin extend that same palette and stroke treatment. */
const lemmaLineIllustrations = {
 paths: `<path class="i" d="M83.6 122.7Q98.5 100.3 113.5 100.3T143.3 77.9"/><circle class="i page" cx="83.6" cy="122.7" r="5.6"/><circle class="f" cx="113.5" cy="100.3" r="3.7"/><path class="i" d="M143.3 77.9V51.7"/><path class="f" d="M145.2 51.7 162 58.3 145.2 64.8Z"/>`,
 clock: `<path class="i page" d="M97.6 56.5H142.4C142.4 81.1 124.5 83.3 124.5 90C124.5 96.7 142.4 98.9 142.4 123.5H97.6C97.6 98.9 115.5 96.7 115.5 90C115.5 83.3 97.6 81.1 97.6 56.5Z"/><path class="f" d="M103.2 60.9H136.8C135.4 75.5 124.5 80.6 120 85.5C115.5 80.6 104.6 75.5 103.2 60.9Z"/><path class="i" d="M88.7 52H151.3M88.7 128H151.3"/>`,
 moon: `<g transform="translate(4 -8)"><path class="i page" d="M116 58A30 30 0 0 1 116 118C129.3 98 129.3 78 116 58Z"/><path class="f" d="M94 61C95.8 66.4 97.6 68.2 103 70C97.6 71.8 95.8 73.6 94 79C92.2 73.6 90.4 71.8 85 70C90.4 68.2 92.2 66.4 94 61Z"/><path class="f" d="M100 98C101.2 101.6 102.4 102.8 106 104C102.4 105.2 101.2 106.4 100 110C98.8 106.4 97.6 105.2 94 104C97.6 102.8 98.8 101.6 100 98Z"/><rect class="f" x="115" y="129" width="10" height="10" rx="1.5"/></g>`,
 shield: `<path class="i page" d="M120 48C131 56 142 60 154 62V86C154 108 142 122 120 132C98 122 86 108 86 86V62C98 60 109 56 120 48Z"/><rect class="i" x="106" y="83" width="28" height="23" rx="4"/><path class="i" d="M112 83V77A8 8 0 0 1 128 77V83"/><path class="a" d="M120 93V97"/>`,
 book: `<path class="i page" d="M120 64C106 55 90 55 78 61V116C92 110 108 111 120 120C132 111 148 110 162 116V61C150 55 134 55 120 64ZM120 64V120"/><path class="m" d="M90 74Q101 72 109 76M90 87Q101 85 109 89M90 100Q101 98 109 102M132 87Q141 84 150 86M132 100Q141 97 150 99"/><path class="f" d="M143 56H151V79L147 76 143 79Z"/>`,
 pin: `<rect class="i page" x="83" y="62" width="76" height="55" rx="9"/><path class="m" d="M96 84H129M96 99H141"/><path class="f" d="M142 54L157 69L151 72L148 82L138 72L135 69L145 66Z"/><path class="a" d="M141 77L133 85"/>`,
};

function paintLemmaIllustration(doc, frame) {
 const subjects = {
  'settings-security': ['.pr-empty > .pr-glyph', 'shield'],
  'reader-empty': ['.pr-empty > .pr-glyph', 'book'],
  'components-empty': ['.cp-empty > .cp-empty-art', 'paths'],
  'native-history-empty': ['main .br-inset-wide > .br-favicon', 'clock'],
  'native-ask-pins-empty': ['main .br-inset-wide > .br-favicon', 'pin'],
 };
 const hero = doc.querySelector(':is(.br-newtab, .br-handoff-hero) > .br-home-art');
 const [selector, subject] = subjects[frame.screen] || [];
 const old = selector ? doc.querySelector(selector) : hero;
 if (!old || old.hasAttribute('data-v8-illustration')) return;
 const name = subject || (frame.screen.includes('private') ? 'moon' : 'paths');
 const svg = doc.createElementNS('http://www.w3.org/2000/svg', 'svg');
 svg.setAttribute('data-v8-illustration', name);
 svg.setAttribute('class', hero && old === hero ? 'br-home-art v8-line-illustration' : 'v8-line-illustration');
 svg.setAttribute('viewBox', '0 0 240 180');
 svg.setAttribute('width', '96');
 svg.setAttribute('height', '72');
 svg.setAttribute('aria-hidden', 'true');
 svg.setAttribute('focusable', 'false');
 svg.innerHTML = '<circle class="bg" cx="120" cy="90" r="66"/>' + lemmaLineIllustrations[name];
 old.replaceWith(svg);
}
