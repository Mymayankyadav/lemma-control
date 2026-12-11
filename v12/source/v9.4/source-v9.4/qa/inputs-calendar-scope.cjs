/* Reproduce the native calendar's outer lexical scope and the viewer's
   start(bundle) closure, including its real bindFrame callback handoff. */
const assert = require('node:assert/strict');
const vm = require('node:vm');
const {routeResolver} = require('./release_checks.cjs');

function calendarScope(deck, context, navigate, developmentModule) {
  const {part} = deck;
  const resolver = routeResolver(deck);
  const frames = new Map(deck.bundle.frames.map(frame => [frame.id, frame]));
  Object.assign(context, {
    bundle: deck.bundle,
    resolveTarget: (element, frame) => frames.get(resolver.source(element, frame)),
    open: async id => navigate(id),
    setAppearance: () => {},
    showError: error => { throw error; }
  });
  const original = part('function bindOriginalFrame(', '\n}') + '\n}';
  vm.runInContext([
    original, part('function bindV4(doc,', '\nconst $=id=>'),
    part('const calendarEditorVisits =', '// Only shared navigation and appearance')
  ].join('\n'), context);
  const source = developmentModule || part('/* Calendar uses the original V9 shells', "\n/* Pad's native detail bar");
  const app = vm.runInContext([
    '(function start(bundle){',
    part(' function bindFrame(doc,f,', ' const navSources ='),
    part(' function shortcut(e)', ' function stepReviewZoom('),
    part('function v92BrandMarkup()', 'function applyV92Integration('),
    part('/* V9.3 owns one Today composition','/* Lemma V9.3 forms.'),
    part('/* Lemma V9.3 forms.', 'function applyV93Forms(') + part('function applyV93Forms(', '\n}') + '\n}',
    source,
    'return {bindFrame,applyV93Shell,applyV93Forms,applyV93Alignment,applyV94Calendar,',
    'selectedDate:()=>V93_CALENDAR.date,selectedRecord:()=>V93_CALENDAR.editing};',
    '})(bundle)'
  ].join('\n'), context);
  assert.equal(vm.runInContext('typeof v94CalendarEditorVisit', context), 'undefined');
  assert.equal(vm.runInContext('typeof applyV94Calendar', context), 'undefined');
  assert.ok(part(' function bindFrame(doc,f,', ' const navSources =').includes(
    "bindCalendarFrame(doc,f,{openTarget,calendarVisit:typeof v94CalendarEditorVisit==='function'?v94CalendarEditorVisit:null})"
  ), 'Calendar caller must pass the viewer-scoped callback to the native binder');
  function mount(doc, frame) {
    const options = {interactive: true, navigate};
    app.bindFrame(doc, frame);
    app.applyV93Shell(doc, frame, options);
    app.applyV93Forms(doc, frame, options);
    app.applyV93Alignment(doc, frame, options);
    app.applyV94Calendar(doc, frame, options);
  }
  return {mount, source, selectedDate:app.selectedDate, selectedRecord:app.selectedRecord};
}

module.exports = {calendarScope};
