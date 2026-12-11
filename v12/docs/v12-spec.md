# Lemma v12: header, navigation and design-language spec

Status: v12 mockup system, built from the v9.4 frame package, the v11 organisation scheme and the
calendar v10 recommended picks. Every v12 frame is assembled from the components in this document
and nothing else, and every frame was measured against it (see `v12-consistency-audit.md`).

Phone first. Frame sizes: phone 390 x 844, tablet 1180 x 820, desktop 1280 x 800. Day and night.

---

## 0. Frame anatomy (read this before coding from a frame)

Each frame is one static HTML file: `frames/<day|night>/<frame-id>.html`, sharing `frames/styles/`
(v9.4 and calendar styles, plus `v12.css`) and `frames/assets/art/` (catalogue scenes).

```
<html data-v12="12.0" data-v12-device="phone|tablet|desktop" data-v12-mode="day|night"
      data-v12-tier="hub|detail|focus|sheet" data-v12-nav="app|browser|none"
      data-v12-stack="settings|reader|pre|pad" data-v12-frame="<frame-id>" data-v12-show-artwork="on">
<body>
  div.v12-viewport            page content (the v9.4 / v10 screen); starts under the chrome, clips
  div.v12-status              phone status bar (36)
  header.v12-appbar           the one app bar: data-tier, data-lead = mark|back|close|none
  div.v12-subbar              rows under the bar: tab row, calendar strip, browser row, rescued controls
  nav.v12-nav                 phone bottom navigation (data-kind="app") or browser toolbar (data-kind="browser")
  div.v12-omnibox             phone browser address pill (browser screens only)
  nav.v12-rail                tablet rail (80) or desktop rail (240)
  div.v12-gesture             phone home indicator
  div.v12-sheet-layer         scrim + the open sheet or dialog, with div.v12-sheet-head
  div.v12-fullsheet-top       head + search row of a full-height sheet (Lemma bar)
```

Every chrome part carries `data-v12-chrome`. Old v9.4 chrome stays in the DOM for traceability,
marked `data-v12-retired="<reason>"` (never shown). Page text that only repeated the bar is marked
`data-v12-hidden`. Removed v9.4 pictures are `data-v12-art="removed|blanked"`; catalogue scenes are
`img.v12-art[data-v12-art-id]` inside `[data-v12-art="slot"]`. Build the chrome from this spec; build
the page body from the content inside `.v12-viewport`.

---

## 1. Tokens

| Token | Day | Night | Use |
|---|---|---|---|
| page | #FAF9F5 | #262624 | screen, bars, rail |
| surface | #FFFFFF | #30302E | cards, sheets, nav bar |
| sunken | #F0EEE6 | #1F1E1D | omnibox, count pills |
| border | #D4D1C9 | #50504D | outlined controls, chips |
| hairline | #E3E0D7 | #3D3D3A | bar bottom line, rail edge, row dividers |
| text | #141413 | #FAF9F5 | titles, icons in bars |
| muted | #5E5D59 | #C2C0B6 | parent line, inactive tabs and nav labels |
| tertiary | #6C6B66 | #9C9A92 | disabled browser controls |
| accent | #A8476D | #D885A2 | badge, FAB, tab underline, primary buttons |
| accent-soft | #F3E4E8 | #443138 | active nav pill, active rail row, calendar view pill, chips on |
| accent-ink | #7E3150 | #F2B8CB | active nav label and icon |
| on-accent | #FFFFFF | #141413 | text and icons on accent |
| mark tile / mark ink | #F3E4E8 / #A8476D | #443138 / #F2B8CB | the logo |
| scrim | rgb(20 20 19 / .36) | rgb(0 0 0 / .52) | behind sheets and dialogs |

The v9.4 colour variables (`--v91-*`) are re-pointed to these tokens inside the viewport, so page
content and chrome draw from one table in both modes.

## 2. Typography

Fonts: Instrument Sans (UI), Newsreader (display and page headings), IBM Plex Mono (timers, numbers
in chips), STIX Two (maths). All bundled in `styles/fonts.css`.

| Role | Size / line | Weight | Font |
|---|---|---|---|
| Hub title (phone) | 18 / 24 | 600 | UI |
| Detail title (phone) | 17 / 22 | 600 | UI |
| Focus title (phone) | 15 / 20, centred | 600 | UI |
| Sheet title | 18 / 24 | 600 | UI |
| Top bar title (tablet, desktop) | 21 / 28 (focus: 17 / 22) | 600 | UI |
| Parent or step line | 12 / 16 | 400, muted | UI |
| Tab label | 15 / 20 (current: 600, text colour) | 500 | UI |
| Nav and rail label | 12 / 14 (current: 600, accent-ink) | 500 | UI |
| Desktop rail label | 15 | 500 (current 600) | UI |
| Badge and counts | 12 / 18 | 700 (counts 600) | UI |
| Timer chip | 13 | 500 | Mono |
| Lockup wordmark | 30 (desktop rail 24) | 500 | Display |

No chrome text is under 12 px.

## 3. Spacing, radii, elevation

Bar side inset 8 (phone) / 24 (tablet, desktop); slot 44 x 44; icon 22; gaps 4.
Radii: 8, 12, 16, 20, 24, pill. Bar and rail: no radius. Nav bar 24. FAB 18. Sheet top corners 24.
Shadows: nav `0 2px 9px / .09, 0 6px 18px / .05`; sheet `0 -6px 24px / .12` (night stronger).

## 4. Icon set

One set, 24-unit grid, drawn at 22 px in every bar, row, navigation item and rail (16 in chips,
18 in the omnibox), stroke 2, round caps and joins, `currentColor`. Names (`data-icon`):
today, study, calendar, life, progress, search, inbox, more, back, close, plus, timer, filter, edit,
check, share, hint, eye-off, settings, site, tabs, arrow-left, arrow-right, ask, menu-v, bookmark,
reload, help, trash, download, lock, undo, list, map, chevron-down, chevron-left, chevron-right.
No other icon appears in the chrome.

## 5. The logo: one mark, one place

Mark: 28-unit rounded tile (radius 8) in mark-tile with the script lemma in mark-ink.

| Where | Size | Position |
|---|---|---|
| Phone, hub screens only | 28 | first slot of the app bar (slot at x 8, mark at x 16, centred on the bar) |
| Tablet, every screen with the rail | 40 | top of the rail (12 from the top, centred) |
| Desktop, every screen with the rail | 40 + wordmark | lockup at the top of the 240 rail |
| Welcome (entry screen) | 48 + wordmark | lockup above the welcome scene, in the page |

Detail, focus and sheet screens on phone show no mark. Tablet and desktop top bars never show the
mark (it lives in the rail). Every v9.4 brand mark and wordmark inside page content is hidden.

## 6. The header system: one bar, four tiers

Phone: the bar is fixed at y 36 under the 36 status bar, 56 high, full width, page colour, 1 px
hairline at the bottom. Tablet and desktop: the top bar is fixed at y 0, 64 high, starting at the
rail's right edge (80 or 240), 24 side padding.

Slots (left to right): lead slot (44), titles (flex, ellipsis), actions (44 each). The last action
sits 8 from the right edge on phone, 14 on tablet and desktop.

| Tier | Lead | Title | Second line | Actions | Used for |
|---|---|---|---|---|---|
| Hub | mark (phone only) | 18/600, left | none | exactly Search, Inbox (badge), More | Today, Study, Calendar, Life, Progress |
| Detail | Back | 17/600, left | parent, 12 muted, under the title | at most 2, never Inbox | every screen below a hub, Settings stack, Reader, Money, sign-in and consent |
| Focus | Close | 15/600, centred | step or context line, 12 muted, centred | at most 1 (timer chip, Undo, Site information or More) | review rounds, tutor, focus timers, mindful player, welcome steps, close the day, browser web views |
| Sheet | none (grabber on phone) | 18/600, left | none | Close only | bottom sheets, dialogs, full-height Lemma bar |

Rules:
- One bar per screen. A page heading that only repeats the bar title (or the parent line) is hidden.
- Detail bars lose hub actions; Money's Hide moves into the page beside the balances.
- Browser web views use the focus bar: Close, page title over the domain, Site information.
- A focus bar keeps its title centred on the bar: lead, titles and actions sit in a three-column grid
  (1fr, auto, 1fr), so a wide timer chip or a missing action never pushes the title off centre.
- Titles never wrap: one line with ellipsis.
- Web views: the second line is the page's domain. Search results show the query in the omnibox and
  no second line; a new tab or a page without an address shows the omnibox empty state,
  "Search or type a web address", in muted text.

## 7. Rows under the bar (one stack, in this order)

1. Tab row: underline row 44 high, 16 side padding (24 on tablet and desktop), 20 gap (28 on tablet
   and desktop), labels 15/500 muted; the current tab is text colour, 600, with a 2.5 accent
   underline. Counts in a soft pill (sunken, 12/600). Scrolls sideways; the current tab is always in
   view. Hubs: the tab row sits directly under the bar. One tab row per screen, never two.
   One current tab, or no tab row: a row where nothing is current belongs to another page and is
   not shown. A tab row that is the first thing on a page sits directly under the bar; the page's
   top padding goes below it. A page whose tab row is not shown keeps 16 between the bar and its
   first line.
2. Chips: filters under a tab row are 36 pills (44 hit), surface with border; on = accent-soft,
   accent-ink, 600. Never a second tab row.
3. Calendar control strip (52): date picker (17/600 with chevron), previous and next (44 slots),
   gap, view pill (accent-soft, 14/600, "Day / 3 days / Week / Month / Agenda"). Shared by Day A,
   Three days A, Week A, Month A, Agenda C and Create A.
4. Browser row (tablet and desktop, 52): Back, Forward (disabled), Reload, omnibox (40 high pill
   with lock and domain), Tabs, Ask, Menu.
5. Rescued controls: a control that lived in an old header (a search field, a tab-group switch) is
   moved into a row here, never left in a second header.

### Money's three kinds of screen

| Kind | Bar | Tab row (Overview, Spend, Invest, Decisions, Stock) |
|---|---|---|
| A section (Overview, Spend, Invest, Decisions, Stock, and the unavailable state) | detail: Money, parent Life | shown, that section current |
| A view inside a section (Spend > Bills, Invest > Goals, Decisions > Wishlist, Stock > Use first, ...) | detail: Money, parent Life | shown, the section current; the view is a chip under it |
| A page below Money (an account, an entry, a plan, a receipt, Money settings, ...) | detail: the page's own title, parent Money | not shown |

The same three kinds apply on phone, tablet and desktop. On tablet and desktop, v9.4 listed the
sections in a Money side rail; v12 retires that rail and shows the same tab row as the phone.

## 8. Navigation

### Phone: bottom navigation (app screens)

- Floating bar: left and right 12, bottom 20, height 64; surface, hairline border, radius 24, nav
  shadow. Five equal columns, then the Capture FAB 8 to the right.
- Order: Today, Study, Calendar, Life, Progress. Exactly one is current: the hub the screen belongs to.
- Item: 56 high; pill 48 x 28 holding the 22 icon; label 12/500 muted under it.
- Current: pill accent-soft, icon and label accent-ink, label 600.
- Badge: Today carries the due count (18 high, accent, on-accent 12/700, 2 px ring in surface).
- Capture FAB: 56 x 56, radius 18, accent, plus icon in on-accent.
- Hidden on focus screens, the Settings stack, sign-in and consent, the Reader, Pad and full-height
  sheets (content then runs to the 18 gesture area).

### Phone: browser screens

The browser toolbar takes the navigation band: same position, size, radius and item style, with
Back, Forward (disabled when there is no history), Tabs (count), Ask, Menu. The omnibox pill sits
8 above it: 48 high, sunken, lock 18, domain 15/500, Reload slot 44.

### Tablet: rail 80

Fixed at the left, full height, page colour, hairline right edge. From the top: mark (40) in a 56
home tile, Capture (56 FAB), then the five items (72 x 64; pill 56 x 32; label 12/500). Current:
accent-soft pill, accent-ink, 600. Badge on Today.

### Desktop: rail 240

Lockup (mark 40 + "Lemma" 24 Newsreader), Capture as a 48 high accent button with its label, then
the five items as 48 rows (icon 24, label 15/500); current row accent-soft, label 600; the Today
count sits at the row's right end.

### When the rail shows

On tablet and desktop the rail shows on app and browser screens and in the Settings stack (no
current item there). It is hidden on focus screens, sign-in and consent, the Reader and Pad.

## 9. Sheets and dialogs

- Phone: bottom sheet over a full-screen scrim (the scrim also covers the bars). Head: 56, grabber
  (36 x 4) at the top centre, title 18/600 left, Close right. Top corners 24.
- Tablet and desktop: the same content as a dialog; the same head without the grabber.
- When a sheet's own header row carried more than a title and a close (for example a site row
  with Details), that row stays under the v12 head without its close.
- Full-height sheet (Lemma bar search): the head and the search field are fixed at the top under the
  status bar; results run below; no app bar and no navigation. The search row is the full field (box,
  search icon, clear) at the 16 inset; Close in the head replaces the old Done.
- On desktop the Lemma bar is not full height: it is the command palette as a dialog over the current
  hub (Today in the frame), with the rail and bar behind the scrim. Its search row stays in the dialog
  under the head; Close replaces the old Done.
- One scrim per screen: the v12 scrim, drawn in the sheet layer under the sheet. The sheet is the top
  layer; nothing else (no old modal scrim, no page layer) paints over the sheet, the bars or the
  navigation.

## 10. Artwork

Artwork comes only from the catalogue (`assets/art/L####.svg`, 4:3) and only in the page body:

| Placement | Size | Frames |
|---|---|---|
| Welcome, sign-in and first use | hero 240 | welcome, sign-in (the scene opens the page, under the bar), today-first-use |
| Empty states | empty 180 | today-empty, today-error, money-unavailable, reader-empty, native history and pins empty, not-found, components empty and error |
| Free day | hero | calendar empty (cal10-40) |
| End of round or session | hero 240 | review-done, review-round-complete, close-day |
| Milestones | hero | v92-goals-milestones, v92-mindful-reflection |

Never in a bar, a rail, a navigation band or a sheet head; never behind text or maths; never in
the tutor or a running focus timer. Every other v9.4 decorative picture (grounds, card thumbnails,
subject pictures in list rows, heading art) is removed and its grid column closed so text takes the
width. Decoration means a picture that says nothing: an element that holds words, a labelled image,
a captioned figure or maths is content and stays, whatever its class name (v9.4 used "figure" for
numbers such as "19 reviews", and "art" for a reader article). Night: scenes sit on
the surface panel at 85% brightness. Settings > Appearance > Grounds has a "Show artwork" switch
("Empty states, first use, free days and milestones only"); off removes every scene.

## 11. The picture-header rule (the known bug)

On screens that open with a picture (Review results, Sign in, Welcome, Close the day, empty
states) the header used to sit below the picture. Sign in keeps its opening picture: the scene is
the first thing in the page, directly under the bar. In v12 the bar is fixed chrome drawn at the top
(phone y 36 under the status bar; tablet and desktop y 0). All page content, pictures included,
lives in the viewport that starts at the bottom of the bar (and of any tab row or strip) and
clips, so no picture can sit above or behind the bar.

## 12. Accessibility minimums

Targets 44 x 44 (chips 36 visual / 44 hit; tabs 44 high). Chrome text 12 px or larger. One h1
per screen: the bar title (page headings become level 2). Badges carry their count in the
accessible name ("Today, 23 due"; "Inbox, 6 waiting"). Disabled browser controls use
`aria-disabled`. Tokens keep text at 4.5:1 on page and surface in both modes.

## 13. Calendar

Calendar is a hub (Schedule and Tasks tabs). Schedule uses the v10 recommended picks: Day A,
Three days A, Week A, Month A, Agenda C, Create A, all under one control strip (section 7.3).
Other calendar v10 screens are detail screens (Back, title, parent Calendar) or, for a live focus
session, the focus tier with the timer chip. The v9.4 calendar families are superseded by these
picks (see the coverage sheet).

## 14. Day and night

Every frame exists in both modes with identical structure: same tier, title, actions, navigation,
tab rows, sheet heads and artwork placements; only tokens change.
