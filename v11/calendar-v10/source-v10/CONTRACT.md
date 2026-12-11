# Lemma Calendar V10 — shared authoring contract

The source deck is retained. New screens mount into the same review viewer. Each of 40 concepts has five materially different variants, each responsive to phone (390×844), tablet (1180×820), desktop (1280×800). Screens 01–14: core.js/core.css. 15–27: planning.js/planning.css. 28–40: connections.js/connections.css. Only edit your owned pair and research files. Root owns foundation, viewer and build.

## Runtime interface

Modules are plain browser JavaScript, no imports and no network. Register once inside an IIFE:

```js
(function(L){
  L.register({
    id:1, slug:'day-plan', title:'Day plan', group:'Calendar essentials',
    route:'/calendar?view=day',
    summary:'A concise description of the user decision.',
    sources:['https://official.example/source'],
    variants:[
      {name:'Time canvas', layout:'Full-height time grid', idea:'What changes in this implementation.', tradeoff:'When to use this and its cost.'},
      // exactly 5 variants, index 0–4, displayed as A–E
    ],
    render(ctx){
      const {v,device,ui,state}=ctx;
      return `<div class="lc-page my-own-layout">${ui.heading('Monday, 9 November','A little structure','Plan around what matters.')}</div>`;
    },
    bind(ctx){
      // optional; events on ctx.root, all dynamic selectors scoped to ctx.root.
      // ctx.doc = iframe document; ctx.root = main content; ctx.win = iframe window.
      // ctx.notify(message, undoFn?) => reversible toast. ctx.redraw() => re-render this screen.
      // ctx.state => per concept/variant state persisted during review, reset by viewer reset.
      // ctx.on(target,type,listener,options) => registered cleanup on unmount.
      // ctx.navigate(conceptId, variantIndex?) => another new concept, same device.
      // ctx.modal(title, html, onBind?) => accessible modal with Escape, focus return.
      // Return optional cleanup function.
    }
  });
})(globalThis.LemmaCalendar10);
```

No fake success for provider actions: label local preview or draft where relevant. No network/data services. Every prominent CTA must change a visible state, open a form, navigate a real concept or show a clearly identified preview. Use your own scoped bind handler when behavior has domain semantics. Native inputs, labels and buttons are preferred. A drag gesture must also have a visible Move to / Schedule / duration control.

## Shared UI helpers (all return HTML strings)

- `ui.icon(name,size=20)` — calendar, grid, list, clock, plus, chevron, left, right, search, check, close, settings, link, bell, more, book, target, spark, leaf, arrow, undo, drag, pin, users, globe, sun, moon, inbox, edit, trash, pause, play, bolt, shield, refresh, download, help, chart, flag.
- `ui.button(label, action, kind='secondary', icon='')` — classes lc-button, is-primary/secondary/quiet; emits data-action. Your bind owns actions.
- `ui.chip(label,tone='berry',icon='')` — semantic small label.
- `ui.heading(title,eyebrow='',description='',actions='')` — page heading with intentional title/action row.
- `ui.field(label,control,help='')` — wrapper; use explicit label for/id in control for real inputs if needed.
- `ui.metric(value,label,tone='berry')` — small metric, not oversized KPI card.
- `ui.art(name='orbit',className='')` — root’s detailed vector artwork. Names orbit, calendar, focus, leaf, time, globe. You may create original inline SVG with your prefix; SVG goes in an explicit-sized holder and never behind reading text.
- `ui.event({title,start,end,kind='study',meta='',id='',compact=false})` — event chip, emits data-event, uses tone classes.
- `ui.segment(items,active=0,action='segment')` — string labels, each button data-action and data-value.
- `ui.avatar(initials,tone='berry')` — avatar circle.
- `ui.miniMonth({selected=9,month='November 2026'}={})` — correct November 2026 42-day Monday-first calendar, clickable cells data-date.
- `ui.empty(title,description,art='calendar',action='')` — contained empty state.

These are optional primitives, not five default page templates. Handcraft the dominant information structure to serve each concept. Do not make every variant the same grid with changed labels.

## Layout and style

App frame provides 64px wide navigation rail on wide screens, a compact top bar and a 64px bottom navigation on phone. Your `<main>` content gets the remaining space with vertical scrolling. On desktop available width is 1216px, height 744px; phone is 390px ×724px. Do not set body/html styles.

Shared token names: `--lc-paper`, `--lc-surface`, `--lc-sunken`, `--lc-ink`, `--lc-muted`, `--lc-line`, `--lc-accent`, `--lc-soft`, `--lc-accent-ink`, `--lc-on-accent`, `--lc-sage`, `--lc-sage-soft`, `--lc-blue`, `--lc-blue-soft`, `--lc-gold`, `--lc-gold-soft`, `--lc-danger`, `--lc-danger-soft`, `--lc-serif`, `--lc-sans`. Warm Paper palette uses #FAF9F5 / white / #141413 / #5E5D59 / #D4D1C9 / #A8476D; mode switches to matching source night tokens. Use these for text and major surfaces. Artwork may add harmonious vivid berry, peach, teal, periwinkle and amber.

`.lc-page` padding 24px 28px wide / 18px 16px phone, max-width none. `.lc-heading` headlines use Newsreader, 34px desktop / 29px phone. `.lc-card` surface border radius 18px, 1px line. `.lc-card-pad` adds 20px padding. `.lc-row` flex align center gap12. `.lc-stack` grid gap16. `.lc-muted`, `.lc-eyebrow`, `.lc-divider`, `.lc-spacer`, `.lc-sr` available. `.lc-button` min height40 (44 touch), `.lc-chip` compact semantic label. All descendants box-sizing border-box and min-width:0 when grid/flex.

Rules: one dominant canvas; secondary panel must support its adjacent task and use at most 24–28% of wide content. No arbitrary two-equal-column dumps. Content-rich purposeful alignment; no massive whitespace under a thin card. On phone genuinely reorder/condense instead of scaling desktop. Weeks show three columns on phone, seven on wide, or a clearly horizontally scrollable timeline. Never force seven squeezed phone columns with unreadable event titles. Denote all-day explicitly; never lay event cards outside the calendar grid. Dense events may elide with full accessible labels. Long body content can scroll, but primary decision/CTA should be visible near top. Avoid overflow:hidden to hide content bugs.

## Content fixtures

This concept deck retains the source demo date: Monday 9 November 2026. Use Asia/Kolkata display label as default (source uses Asia/Kolkata; user’s locale equivalent Asia/Calcutta). Date math must be correct. Main study block 15:00–15:50 Solve analysis problems · Real Analysis. Paths Topology / Linear Algebra, checkpoint CP4 · Compactness. Tuesday 10 Nov original conflict: 15:00–16:00 Other commitment, 15:15–16:00 Project meeting =45min overlap. Monday-start week9–15. Other records may be authored to make designs useful, visibly fixture data. Calendar types Study, Busy, Personal; status Planned, Completed, Missed. Duration25/50/90/120. Do not mix current date Dec10 with this fixture.

## Assigned concepts

01 Day plan, 02 Rolling three days, 03 Week board, 04 Month overview, 05 Agenda, 06 Jump to date, 07 Create a time block, 08 Move a block, 09 Resize duration, 10 Duplicate a block, 11 Delete and undo, 12 Repeat pattern, 13 Recurring edit scope, 14 Block details.

15 Task inbox placement, 16 Morning planning ritual, 17 Provisional timeboxing, 18 Batch study slot, 19 Split a long task, 20 Weekly objective allocation, 21 Energy budget, 22 Protect recurring focus, 23 Replan after interruption, 24 Live focus session, 25 Shutdown and carryover, 26 Estimate vs actual review, 27 Exam study cadence.

28 Resolve conflicts, 29 Find shared time, 30 Scheduling poll, 31 Booking availability, 32 Time-zone comparison, 33 Travel and buffers, 34 Calendar sources and sharing, 35 Sync recovery, 36 Calendar search, 37 Working hours and preferences, 38 Invitation RSVP, 39 Reminders, 40 First-use / empty calendar.

Deliver a first working pass within about20minutes, then refine. Expect several concrete review passes through 07:09UTC. Root maintains browser QA and source deck integration. All agents stay productive on visual/interaction refinement until root releases final.
