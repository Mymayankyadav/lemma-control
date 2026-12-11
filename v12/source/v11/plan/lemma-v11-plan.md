# Lemma v11: header, logo, artwork and calendar plan

11 December 2026. Built from the three Drive files: the v9.4 package, the artwork collection and the calendar v10 prototypes.

## In this folder

- `00-overview.png`: all 13 refined screens on one sheet
- `00-header-system.png`: the header and logo system (tiers, sizes, tablet, night, do and don't)
- `00-audit.png`: audit numbers and before/after header rows
- `01-today.png` to `08-settings-appearance.png`: refined app screens (phone, 390 × 844, day)
- `c1-calendar-day.png` to `c5-calendar-new-block-sheet.png`: the calendar picks, refined
- `lemma-mark.svg`: the mark as a path, ready for the app
- `lemma-v11-result-summary.md`

## What I could open, and what I couldn't

- **v9.4 package** (100.5 MB zip): over Drive's 10 MB download limit. I used its companion files in the same folder (README-V9.4.md, v9.4-verification.json, v9.4-space-usage.csv) and the first 1 MB of the review deck (34 v9.4 screens). The "before" pictures are v8 phone renders from the v9 plan package, the newest renders I could open.
- **Artwork** (23 MB zip): over the limit. I read the full catalogue of 1,000 artworks (40 categories × 25, titles and IDs) from lemma-artwork-atlas.pdf, and 28 complete SVGs (L0001 to L0028) from the start of lemma-artwork-gallery.html. The screens use only those 28.
- **Calendar v10** (52 MB zip; 24.7 MB review page titled "40 concepts × 5 alternatives", with a recommended route): over the limit, and the readable first 1 MB holds only the shared base screens. **I could not see any of the 200 alternatives or the recommended route.** The calendar picks come from the restored v9.4 calendar; the readable part of the v10 file holds the same base screens.
- **GitHub** (Mymayankyadav/lemma): not reachable from this session, so the v9.4 deck's theme tokens were the visual reference.
- **Rendering:** screens are drawn from one component kit with Lemma's tokens and fonts (Instrument Sans, Newsreader, IBM Plex Mono, STIX Two Text).

## 1. Audit: why the screens didn't feel like one app

From the v9.4 space-usage ledger: 943 screens (339 phone, 302 tablet, 302 web), day appearance.

1. **14 header components on phone** (13 on tablet and on web). Largest: pr-topbar 105 screens, mn-topbar 67, v91-browser-pagebar 29, v7-detail-header 19, v7-hub-bar 18, v93-appbar 15, apphdr 11, then seven more with 1 to 8 screens each.
2. **47 phone screens have no header:** Browser 29 (it has its own toolbar), Companion 13, Security 5 (sign-in and consent).
3. **The logo is missing on 124 of 339 phone screens (37%)** and 118 of 302 tablet screens. Never in Companion (0 of 14), Mindfulness (0 of 8), Mini browser (0 of 5) or Lemma bar (0 of 5); rarely in Analytics (1 of 12), Reader (5 of 29) and Life (6 of 25); always in Money (67 of 67) and Today (22 of 22).
4. **Three brand variants:** v92 at 24 px (194 phone screens) and 22 px (6), v93 at 24 px (15). The v8 renders also show a dotted-l mark on the Components shell and a serif "Lemma" wordmark in Life's bar.
5. **Five header heights:** 56 px on most screens, 60 (browser chrome on tablet and web), 61 (the v7 hub bar on phone and web), 77 (the same hub bar on tablet) and 64 (one tablet screen).
6. **Five action icon sizes on phone:** 22 px (265 screens), 24 (36), 20 (24), 18 (5), 26 (1). Tablet and web mostly use 24.
7. **Calendar disagrees with itself:** Month hides the title and puts a date picker and view menu in the bar; Day, Week and Agenda show "Calendar" with a segmented Day, Week, Month, Agenda control under the Schedule and Tasks tabs.
8. **Study's bar says "Review"** over an active "Review" tab.
9. **Today, Close the day and the tutor each have their own header** (a hub header with date eyebrow and display title, an immersive header, a tutor header).
10. **Seen in the v8 renders** (the ledger can't show these, so check them on v9.4): three tab styles, pills in Life, underline in Money and a second row of pills in Spend, so Spend stacks three rows of navigation; detail screens with hub actions (Settings has Search, Inbox and Filters); and a page toggle in the bar (Money's Hide).

## 2. What changed in v11

**One AppBar in four tiers.** 56 px high, 8 px side inset, 44 × 44 slots, 22 px icons, hairline below.

- **Hub** (Today, Study, Calendar, Life, Progress): mark 28, title 18/600, then Search, Inbox (with badge), More.
- **Detail** (anything pushed: Money, Inbox, Settings pages, Reader, a path, a card): Back, title 17/600 with an optional 12 px parent line, at most two actions.
- **Focus** (tutor checkpoint, focus timer, review round, Close the day): Close, centred context (15/600 with a 12 px step line), one action. No bottom navigation.
- **Sheet:** grabber, title 18/600, Close.

**One mark, one place.** A 28 px tile (radius 8, accent-soft #F3E4E8) with the script ℓ drawn as an SVG path in accent #A8476D; night is #F2B8CB on #443138. Once per screen: the first slot of the hub bar on phone, the top of the rail on tablet and desktop. Back or Close take that slot on pushed and focus screens. The "Lemma" wordmark appears only in the lockup (welcome, splash, expanded desktop rail, About). The 22 px and v93 variants, any dotted-l mark and wordmarks in bars are retired.

**One tab style:** an underline row, 44 high, 15 px labels, 2.5 px rose underline, counts in a soft pill. Filters under tabs are chips, never a second tab row.

**One calendar control strip** (52 high): date picker, previous, next, Today when you're away from today, view menu. The same in all four views.

**Tablet and desktop:** an 80 px rail with the 40 px mark at its top, and a 64 px top bar (24 px side padding, title 21/600, no mark). This replaces the 77 px tablet hub bar and the 60 px browser chrome. At 1200 px and wider the rail expands to 240 with the lockup.

**Night:** the same component with night tokens (page #262624, text #FAF9F5 and #C2C0B6, accent #D885A2, badge text #141413 on accent).

**Content moved out of bars:** Today's greeting and date are in the page, Money's Hide sits beside the balances, and the bar names the hub while the tab names the section (Study, then Review).

**Screens.** 01 Today (hub; greeting in the page). 02 Today, first use (welcome artwork, three steps). 03 Study, Review (bar says Study, tab says Review). 04 Tutor checkpoint (focus tier, maths in STIX at 18 to 19 px, one writing card). 05 Money (detail; one tab row; Hide in the page). 06 Life, Activity (hub; pill tabs replaced by the underline row). 07 Inbox, empty (detail; artwork empty state). 08 Settings, Appearance (detail with parent line; new Show artwork switch).

**Checks:** every control has a 44 × 44 px hit area or larger (some pills draw at 32 to 36 px inside it), no text under 12 px, maths at 16 px or more.

## 3. Artwork

**Used in the screens:** L0001 Sunlit drafting alcove (welcome, 02), L0008 Tea before the round (review round card, 03), L0009 The correspondence corner (Inbox empty, 07), L0007 The study week in miniature (free day in Agenda, C4).

**Rules**

- In the page body only: welcome and first use, empty states, free days, the end of a round or session, milestones. Never in a bar, behind text or maths, in the tutor while you work, or in Focus.
- Sizes: hero up to 240 × 180 (about a third of the first screen at most); empty state 160 to 200 wide; card accent 96 to 120 wide; 16 px clear space. v9.4 already reserves art slots (mg-art up to 140 × 91 in Money, Today and Analytics; v93-focus-art 86 × 88 on Today; mf-art banners 356 × 134 in Mindfulness; pr-reader-figure 324 × 122 in Reader). Scenes go in slots 96 px wide or more; 32 to 36 px glyph slots stay icons.
- Night: on a #30302E panel at 85% brightness.
- Accessibility: empty alt text when the words beside the art say the same thing; otherwise the atlas alt text.
- Settings, Appearance, Show artwork: on by default. Off hides decorative art; empty states keep their words and button.
- Ship only the SVGs in use (about 40), loaded as images rather than inlined, lazy.

**Placement map** (titles from the atlas; check each by eye once the zip can be opened)

- Welcome and onboarding: 35 Onboarding & support (L0851 The first open door, L0860 The welcome light), or L0001.
- Today: 13 Today & daily rhythm (L0321 One small next step when nothing is due, L0325 The day filed away for Close the day, L0306 Lantern after study in the evening).
- Calendar: 14 Calendar & planning (L0339 Pin the open afternoon or L0341 Space between appointments for free days, L0345 A spare quarter hour beside suggested times, L0348 The month turns over for an empty month).
- Review: 05 Flashcards & recall (L0104 Sorting the review round, L0124 The last card is turned at the end of a round, L0121 A box for tomorrow's cards when nothing is due).
- Inbox and Life mail: 31 Life mail (L0766 Return to the mail index, L0775 The week in the mailbag), or L0009.
- Focus: 37 Focus & deep work (L0901 Amber hourglass to start, L0924 The last page to finish).
- Progress milestones: 39 Botanical milestones (L0951 The first living root, L0975 A garden of small wins).
- Money empty states: 18 Money & accounts (L0450 Accounts in the cabinet, L0449 When the link rests for a paused connection).
- App states: 36 App states & feedback (L0888 A quiet temporary harbor when offline, L0883 A retry at the winch on error, L0885 The connection can return after a sync problem).

## 4. Calendar: picks and why

I could not open the v10 alternatives (see above), so these are the restored v9.4 calendar views, refined to the v11 header. Pick again from the 40 × 5 alternatives once that package can be read; the header system stays the same.

- **C1 Day (time grid), the phone default.** It shows the day against the clock. Suggested times sit inline as dashed blocks with Add, and two chips carry "1 overdue" and "3 good times". At 96 px per hour every block of 30 minutes or more is at least 44 px tall; shorter blocks keep their real length, as in v9.4, and stay reachable from its full-size time-block list. A now line; v9.4's drag, resize and Undo carry over.
- **C2 Week, three days on phone, seven on tablet** (as in v9.4). Seven columns at 390 px leave about 45 px each and the titles become unreadable; three keep them readable. Overlaps cascade (the later block indents 20 px with a page-coloured ring) instead of v9.4's separate lanes, which leave about 50 px per lane at three days. Due items sit in a row above the grid.
- **C3 Month.** The one view that shows rhythm over weeks: logged study as a one-hue green tint, block dots and due diamonds, a legend, and the chosen day's blocks underneath.
- **C4 Agenda.** The best view for reading and for screen readers. An overlap gets "Keep both" and "Move to 15:30" right in the list (44 px buttons); a free day shows L0007 and "Add a block".
- **C5 New time block (sheet).** One sheet for create and edit: native date and time fields, subject chips, a duration hint ("30 min · fits before your 15:00 block"), Repeat.

**Dropped:** Month's hidden title, and the four-way segmented control in Day, Week and Agenda, which takes a row of its own. Every view now keeps "Calendar" in the bar and the same strip under the tabs, with Month's date picker and view menu.

## 5. Build tasks (each sized for one agent session)

S is under half a day, M about a day, L about two days.

1. **V11-01 Tokens (S).** Bar heights (56 phone, 64 tablet and desktop), slot 44, icon 22, title sizes, night tokens including on-accent #141413. Done when the tokens are exported and badge text uses on-accent in both themes.
2. **V11-02 Mark (S).** Add lemma-mark.svg, a mark component (24, 28, 40, 64; day and night) and the lockup; remove the v92 22 px and v93 variants and any wordmark in bars. Done when one mark component is the only logo in use.
3. **V11-03 AppBar (M).** Hub, detail, focus and sheet tiers with 44 px slots and a label on every icon button; unit and visual snapshot tests. Done when all four tiers match 00-header-system.png.
4. **V11-04a Hub screens (M).** Today, Study, Calendar, Life and Progress move to the hub tier; Today's greeting and date move into the page; Study's bar says Study.
5. **V11-04b Money and Settings (M).** Money (mn-topbar, 67 screens) and Settings pages move to the detail tier; Hide moves into the page; detail bars lose hub actions.
6. **V11-04c Remaining product screens (L; split by section if needed).** pr-topbar screens in Reader, Analytics, Mindfulness, Connections and Security move to hub or detail by route, so each gets the mark or Back as the rules say.
7. **V11-04d Focus and headerless screens (M).** Tutor, focus timer, review round and Close the day move to the focus tier; Companion's 13 headerless screens get a detail or focus bar; Security's sign-in and consent screens get a detail bar; Browser keeps its own toolbar and drops its separate brand.
8. **V11-05 Tabs (M).** One underline Tabs component; Life's pills and Spend's second pill row become tabs plus filter chips.
9. **V11-06 Calendar (L).** One control strip for Day, Week, Month and Agenda; Schedule and Tasks tabs; Day at 96 px per hour and Week at three days and 88 px per hour, so blocks of 30 minutes or more are at least 44 px tall (shorter ones keep v9.4's time-block list as their target); cascading overlaps; suggested blocks with Add; the new-block sheet.
10. **V11-07 Tablet and desktop (M).** Navigation rail (80 wide, mark 40) and 64 px top bar; 240 px rail with the lockup at 1200 px and wider; remove the 77 px hub bar and the 60 px chrome.
11. **V11-08 Artwork (M).** A manifest (ID, title, alt, category) for the about 40 SVGs in use; an artwork component (lazy image, hero, empty-state and accent sizes, night dimming, decorative alt); the Show artwork switch; placements from section 3.
12. **V11-09 QA gate (M).** Automated checks: every interactive element has a 44 × 44 hit area or larger; no text under 12 px; maths at 16 px or more; one mark on hub screens and none on detail or focus screens. Re-run the space-usage ledger and expect one header component, one icon size, and only 56 and 64 px bar heights.
13. **V11-10 Calendar re-pick (S to review, M to build).** When the v10 package is available in parts under 10 MB, review the 40 concepts × 5 alternatives against C1 to C5, swap in any better ones and keep the v11 header.

**Order:** 01, 02, 03, 05, then 04a to 04d, 06, 07, 08, 09. 10 waits for a readable v10 package.
