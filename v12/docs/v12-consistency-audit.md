# Lemma v12: consistency audit

Every v12 frame was loaded in Chromium at its device size and measured against one header spec, one navigation spec and the v12 design language (`v12-spec.md`). Frames audited: **2078** (742 phone, 668 tablet, 668 desktop; day and night). Frames passing every check: **2078**. Frames that failed to load: 0.

Tiers: detail 1510, focus 288, hub 270, sheet 10.

## 1. What was checked, and the result

| Group | Check | Rule | Pass | Fail |
|---|---|---|---|---|
| Header | `header.one` | exactly one app bar (or one sheet head on a full-height sheet) | 2078 | 0 |
| Header | `header.geometry` | bar at y 36, 56 high, full width (phone); y 0, 64 high, from the rail edge (tablet, desktop) | 2068 | 0 |
| Header | `header.under-status` | phone bar sits directly under the 36 status bar | 732 | 0 |
| Header | `header.tier` | bar tier matches the screen tier | 2068 | 0 |
| Header | `header.background` | bar background is the page token | 2068 | 0 |
| Header | `header.hairline` | 1 px hairline under the bar in the hairline token | 2068 | 0 |
| Header | `title.type` | title size and weight for the tier (18/17/15 phone, 21 or 17 large), Instrument Sans 600 | 2068 | 0 |
| Header | `title.colour` | title in the text token | 2068 | 0 |
| Header | `title.h1` | bar title is the screen h1 | 2068 | 0 |
| Header | `title.centred` | focus titles centred on the bar | 288 | 0 |
| Header | `title.subline` | parent or step line is 12 px | 1696 | 0 |
| Header | `lead.kind` | lead slot is mark (phone hub), Back (detail), Close (focus), none (sheet, large hub) | 2068 | 0 |
| Header | `lead.position` | lead slot 44 x 44 at the bar inset, vertically centred | 1890 | 0 |
| Header | `actions.count` | at most 3 (hub), 2 (detail), 1 (focus, sheet) actions | 2068 | 0 |
| Header | `actions.hub-set` | hub actions are exactly Search, Inbox, More | 270 | 0 |
| Header | `actions.no-hub-actions` | detail bars never carry Inbox | 1510 | 0 |
| Header | `actions.trailing-edge` | last action 8 (phone) or 14 (large) from the right edge | 1368 | 0 |
| Picture-header rule | `picture.content-below-bar` | page viewport starts at or below the bottom of the bar and its rows | 2078 | 0 |
| Picture-header rule | `picture.viewport-clips` | page viewport clips, so nothing paints above or behind the bar | 2078 | 0 |
| Picture-header rule | `picture.nothing-outside-viewport` | every visible element is chrome or inside the page viewport | 2078 | 0 |
| Picture-header rule | `picture.below-bar` | the first picture in view starts below the bar | 2078 | 0 |
| Logo | `logo.count` | one mark per screen (phone hubs, tablet and desktop rail), no legacy brand marks | 2078 | 0 |
| Logo | `logo.position` | mark at x 16 in the phone hub bar, or at the top of the rail | 1252 | 0 |
| Logo | `logo.colours` | mark tile and ink tokens | 1252 | 0 |
| Navigation (phone) | `nav.geometry` | floating bar 12 from the sides, 20 from the bottom, 64 high | 538 | 0 |
| Navigation (phone) | `nav.order` | Today, Study, Calendar, Life, Progress (browser: Back, Forward, Tabs, Ask, Menu) | 538 | 0 |
| Navigation (phone) | `nav.active` | exactly one current item, the screen's hub | 456 | 0 |
| Navigation (phone) | `nav.active-style` | current item: accent-soft pill, accent-ink | 456 | 0 |
| Navigation (phone) | `nav.fab` | Capture FAB 56 x 56, radius 18 | 456 | 0 |
| Navigation (phone) | `nav.surface` | bar in the surface token, radius 24 | 538 | 0 |
| Navigation (phone) | `nav.targets` | items at least 44 x 44 | 538 | 0 |
| Navigation (phone) | `nav.labels` | labels 12 px | 538 | 0 |
| Navigation (phone) | `nav.hidden` | no bottom navigation on focus, settings, sign-in, reader, pad and full-height sheet screens | 204 | 0 |
| Rail (tablet, desktop) | `rail.geometry` | rail at x 0, full height, 80 (tablet) or 240 (desktop) wide | 1160 | 0 |
| Rail (tablet, desktop) | `rail.order` | rail items Today, Study, Calendar, Life, Progress | 1160 | 0 |
| Rail (tablet, desktop) | `rail.active` | exactly one current rail item (none in the Settings stack) | 1160 | 0 |
| Rail (tablet, desktop) | `rail.targets` | rail items at least 44 x 44 | 1160 | 0 |
| Rail (tablet, desktop) | `rail.present` | rail present on app and browser screens, absent on focus, sign-in, reader and pad screens | 176 | 0 |
| Icons, targets, type | `icons.one-set` | every chrome icon is from the v12 set | 2078 | 0 |
| Icons, targets, type | `icons.size` | chrome icons drawn at 22 px | 2078 | 0 |
| Icons, targets, type | `targets.44` | chrome targets at least 44 (chips 32 visual minimum, tabs 44 high) | 2078 | 0 |
| Icons, targets, type | `type.chrome-min-12` | no chrome text under 12 px | 2078 | 0 |
| Tabs | `tabs.style` | tab rows 44 high, 15 px labels, one current tab with a 2.5 accent underline and 600 weight | 2078 | 0 |
| Tabs | `tabs.single-row` | never two tab rows stacked | 2078 | 0 |
| Tokens | `tokens.page` | page background is the page token | 2078 | 0 |
| Tokens | `tokens.bar-icons` | bar icons in the text token | 2078 | 0 |
| Tokens | `tokens.badge` | badge in accent with on-accent text | 270 | 0 |
| Sheets | `sheet.head` | sheet head 56 high, grabber on phone only, title 18/600, Close only | 142 | 0 |
| Sheets | `sheet.present` | screens defined with a sheet show exactly one sheet head | 68 | 0 |
| Sheets | `sheet.on-top` | a sheet is the topmost layer at its head (above the page, the chrome and the scrim) | 132 | 0 |
| Layers | `layers.no-overlay` | no full-screen overlay left from v9.4 paints over the page, the chrome or a sheet (one v12 scrim, under the sheet) | 2078 | 0 |
| Artwork | `art.placement` | catalogue scenes only on allowed placements, and present there | 2078 | 0 |
| Artwork | `art.legacy` | no v9.4 decorative picture left in the page | 2078 | 0 |
| Artwork | `art.not-behind-text` | no scene overlaps text | 2078 | 0 |
| Artwork | `art.not-in-bars` | no picture in a bar, navigation or rail | 2078 | 0 |
| Artwork | `art.content-kept` | nothing removed as decoration holds words, a labelled image or maths | 2078 | 0 |
| Day and night | `parity` | same tier, title, actions, navigation, marks, tab rows, sheet heads and scenes in both modes | 1039 | 0 |

## 2. Open failures

None. Every audited frame passes every check.

## 3. What v12 changed to make the app consistent

Measured from the generator reports for 2078 frames.

- **Headers.** 14 different v9.4 header components were replaced by the one v12 app bar: `div.apphdr`, `header.br-full-top`, `header.cp-top`, `header.lc-appbar`, `header.mn-topbar`, `header.pr-topbar`, `header.tutor-header`, `header.v7-atlas-bar`, `header.v7-detail-header`, `header.v7-hub-bar`, `header.v7-immersive-header`, `header.v7-welcome-head`, `header.v91-browser-pagebar`, `header.v93-appbar`.
- **Navigation and shell.** 24 different v9.4 shell parts (status bars, docks, rails, browser chrome, decorative grounds) were replaced by the v12 status bar, bottom navigation, rail and browser band: `aside.br-rail`, `aside.cp-rail`, `aside.lc-rail`, `aside.mn-rail`, `aside.pr-rail`, `div.chrome`, `div.deck-ground-plane`, `div.deck-quiet-ground`, `div.gesture`, `div.side`, `div.statusbar`, `div.tabs`, `div.tb`, `div.v7-pinned-dock`, `div.v91-app-gesture`, `div.v91-app-status`, `div.v91-browser-gesture`, `div.v91-browser-status`, `div.v91-workspace`, `footer.br-phone-chrome`, `header.br-desktop-chrome`, `nav.lc-mobile-nav`, `nav.v91-browser-tabstrip`, `svg.deck-lemma-ground`.
- **Elements retired** (kept in the DOM, never shown): v9.4 shell 5224, v9.4 header 1708, v9.4 dock 360, sheet header → v12 sheet head 110, old scrim 26.
- **Elements hidden**: repeats the bar 712, retired brand variant 270, title moved to the bar 192, heading art 120, calendar heading → v12 bar 114, a page below Money shows no section tabs 100, close is in the v12 sheet head 18, tab row with no current tab 12, title in v12 sheet head 6.
- **Controls rescued from old headers** (into the row under the bar, or the top band of the full-height Lemma bar; Money's Hide goes beside the page heading): Hide amounts beside h1.v92-native-title.v12-has-hide 392, search row 10, Hide amounts beside h1.v12-has-hide 6, Hide amounts beside h1.v8-shell-sr-only.v92-native-title.v12-has-hide 4, tab group switch 2, search field 2.
- **Artwork**: removed 3494, inserted 96, placed 12 (scenes placed or inserted on allowed placements; every other v9.4 decorative picture removed).
- **Layout repairs** recorded by the generator: closed N empty row track(s) in div.mn-shell.vN-shell-with-rail (268), closed N empty column track(s) in div.mn-shell.vN-shell-with-rail (268), closed N empty column track(s) in div.lc-app (160), closed N empty row track(s) in div.mn-shell.vN-shell-money-mobile (134), tab row pulled up under the bar (N px; the gap moves below it) (122), closed N empty row track(s) in div.pr-app-stage (114), N px gap kept above the page after its tab row was hidden (100), closed N empty column track(s) in div.pr-app.vN-app (76), Money section tabs built from the retired Money rail (N sections) (68), Money tab marked current (66), tab row moved above the page heading (54), new tab or page without an address (52), sheet head inserted at top (no header row found) (16), closed N empty row track(s) in main.vN-focus.vN-subject-N (12).

## 4. Fixed while auditing

Each item was found by the audit or by looking at rendered frames, fixed in the generator (`v12_transform.js`, `v12.css`, `v12_map.py`), regenerated and checked again in a render.

The first audit of all 2078 frames (after the earlier rounds below had been fixed on a 372-frame sample) found 280 failures in 280 frames: `tabs.style` 260 (tab rows with nothing current), `title.centred` 18 (focus titles off centre) and `art.not-behind-text` 2 (a picture running under a heading). After those fixes every frame was regenerated and audited again with no failures. Reviewing the rendered boards then showed content removed as decoration; the new check `art.content-kept` found it in 130 frames, which were fixed and regenerated. Reviewing the previews once more showed sheets dimmed under a second scrim; the new checks `sheet.on-top` and `layers.no-overlay` found the old layer in 42 frames (the 30 Capture and Morning brief frames and the 12 New path and Prepare for an exam frames), which were fixed with the desktop Lemma bar (2 frames). The final audit of all 2078 frames, with all 56 checks, has no failures.

**Header**

- **Header under the picture (the known bug).** Screens that open with a picture (Review results, Sign in, Welcome, close of day, milestones) drew the v9.4 hero art first and the header under it. v12 removes the v9.4 header from the page and draws one app bar at the top of every frame; the picture is placed inside the scrolling page under the bar, or removed where the screen has no art slot. Checked by `picture.content-below-bar` and `picture.below-bar` on every frame.
- **Sheet heads without a title.** Browser menu, Site information, Delete browsing data and the Claude companion sheet had untitled heads. Titles now come from the map, then the old head's heading, then its label.
- **Sheet heads that kept old controls.** Where an old sheet head held real controls (for example Details on Site information), the row is kept under the v12 sheet head and only its close button is hidden, so there is exactly one Close.
- **Translucent sheet panels.** Some v9.4 sheets were a full-screen translucent scrim with the panel inside it; the page heading showed through. The panel is now found by size and opacity, not by position.
- **Focus titles too long for the bar** (browser menu) now truncate inside the centred title block.
- **Web view titles and domains.** The domain line under a web view title came from the wrong element on some pages (for example `Chearthside.in`) or fell back to a made-up address. Domains now come from the page's own address row in a fixed order, then from the map for pages that only show the site as a heading; search results show the query and new tabs show the empty omnibox, `Search or type a web address`.
- **Lemma bar full sheet** was pushed down by art and hid its keyboard. Art removed; the head and search row sit in one fixed band at the top. The search row now moves whole, so the field keeps its box, search icon and clear button (at first only the input moved and the field lost its box); its Done gives way to the v12 Close (10 frames).
- **Focus titles off centre** (checkpoint tutor, 18 frames): the timer chip is wider than Close, so the title block sat 14 to 19 px left of centre. The focus bar is now a three-column grid and the title is centred on the bar.
- **Reader search and marks** were mapped as sheets, but v9.4 shows those panels inside the page; the frames keep the reader's detail bar and the audit no longer expects a sheet (24 frames).

**Sheets and layers**

- **Sheets dimmed under a second scrim** (found while reviewing the rendered previews; 30 frames: Capture task, block, card and thought and the Morning brief, on every device). The v9.4 snapshots drew the scrim of an open modal dialog as a full-screen layer above every other layer, so the v12 sheet, bars and navigation sat under that scrim as well as the v12 one. That old layer is now switched off; the v12 sheet layer draws the one scrim, under the sheet. Two new audit checks, `sheet.on-top` and `layers.no-overlay`, verify on every frame that the sheet is the top layer and that no full-screen overlay from v9.4 is left.
- **New path and Prepare for an exam** were left as v9.4 dialogs inside the page, under the bottom navigation, with the old head (12 frames). They are now v12 sheets: v12 sheet head, above the navigation, one scrim.
- **Lemma bar on desktop** had become a full-width takeover with no rail and with the search field taken out of the palette (2 frames). It is now the command palette as a v12 dialog over Today (rail, bar and page behind the scrim), with its own search row under the sheet head and Close in place of Done.

**Navigation**

- **Rail broken on v7 tablet and desktop pages.** A v7 page rule styled every `nav[aria-label="Main navigation"]` as a 56 px bar, which squashed the v12 rail. Both v12 navigations are now labelled `Primary` and the rail's height is set explicitly.
- **Money section tabs missing on tablet and desktop.** v9.4 showed Money sections in a side list there; v12 shows the same tab row under the bar on every device (built from that list), with the same current tab as the phone.
- **Tab rows cut off** (Study `Library`): the row scrolls so the current tab is always in view.
- **Tab rows with nothing current** (260 frames in the first full audit: 53 Money families and two component pages). v9.4 showed the Money section row on pages that belong to no section. v12 now has three kinds of Money screen: a section (its tab current), a view inside a section (`Spend · Bills`, `Invest · Goals`: the section's tab current) and a page below Money (an account, an entry, a plan: its own title, parent Money, no tab row). Any other row with nothing current is not shown.
- **Hidden rows still showing.** A tab row marked hidden still showed, because the v12 tab style forced `display: flex`. Hidden and retired elements now win over every v12 display rule.
- **Gap above tab rows.** A tab row that opens a page now sits directly under the bar (the page's top padding moves below it), and a page whose tab row was removed keeps a 16 px gap under the bar.
- **Desktop rail count badge** moved to a fixed position at the right of the row.
- **Tab count** in the browser band raised from 11.5 px to 12 px, and the omnibox to a 44 px target.

**Layout**

- **Blank pages and gaps under the bar.** v9.4 grids reserved a row or column for the old header, dock or rail (for example `56px 604px`, Money's explicit `grid-row: 2`, the calendar rail column). When those parts are retired, their grid tracks are now closed so the page fills the viewport.
- **Blank space where art was removed** (Security settings, milestone cards): removal climbs to the picture's own frame and closes its grid column, so text fills the width.
- **Page background on v7 pages** stayed `#F8F5ED` in day mode; it is now the v12 page token in both modes.
- **Frames are static.** A sheet's entry fade (120 ms) could leave the sheet half transparent at the moment a frame was captured or measured; transitions are now off in every frame, and every frame was rendered and audited again.

**Artwork**

- **Content removed as decoration** (found while reviewing the rendered boards, 130 frames). The artwork rule matched class names, and v9.4 uses "figure" for numbers ("19 reviews" on Close the day, "33 days" and "100%" on card and review summaries, goal minutes and the week's focused time on Progress), "art" for the reader article on Reader and Listen, a "figure" element for the captioned maths diagrams in the Reader, and a "scene" panel that holds the mindful setup instructions. Those were removed or replaced by a scene. Decoration is now only a picture that says nothing (no words outside its SVG, no labelled image, no caption, no maths); every affected frame was regenerated, and a new audit check, `art.content-kept`, verifies on every frame that nothing removed as decoration holds words, a labelled image or maths.
- **Scenes that replaced numbers.** On Close the day, Review and the Study workspace the scene had been placed in the element holding the day's figure. Close the day and the review results now insert their scene above the page content; the Review hub and Study workspace have no scene (they are not welcome, empty, free-day or end-of-round screens).
- **Sign in keeps its opening picture**, now under the bar: catalogue scene L0851 (the checklist's suggestion) is the first thing in the page.

- **Show artwork setting** is anchored in Settings > Appearance next to the grounds and artwork choices.
- **Art in the Lemma bar's empty state** removed (it sat behind the search field).
- **Art slot taller than its frame** (calendar first-use state): the v9.4 slot capped its height at 135 px while the v12 hero is 180, so the picture ran under the heading. Slots now take the picture's height.
- Art placements are limited to welcome, empty states, free days and the review/close-of-day hero, never behind text or maths and never in bars, which `art.placement`, `art.not-behind-text` and `art.not-in-bars` check.


## 5. Observations not changed

- v9.4 page content uses text under 12 px (meta lines, chart labels) on 370 frames. The v12 chrome never does; page typography is left to the screen builds.
