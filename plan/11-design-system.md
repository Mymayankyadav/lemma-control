# 11 · Design system: keeping the look you like

**Rule: no new design language.** Every new surface (Life hub, Security centre, site rules, approvals, the browser's chrome and driving band, Android notifications) is built from the v7 Constellation kit and the palette generated from `src/ui/v7/design-tokens.json`. The mockups in `mockups/` load the real `tokens.css` and the real font files from your repo, so what you see there is what the components will look like.

## 1. What carries over unchanged

| Foundation | Value (Warm Paper · Warm Graphite) |
|---|---|
| Page | `#FAF9F5` · `#262624` (graph-paper ground, 24 px grid in `paper.line`) |
| Raised surface | `#FFFFFF` · `#30302E` |
| Text | primary `#141413` · `#FAF9F5`; secondary `#5E5D59` · `#C2C0B6`; tertiary `#73726C` · `#9C9A92` |
| Action (rose) | `#A8476D` (hover `#8F3A5B`) · `#D885A2` (hover `#E3A0B8`); text on action `#FFFFFF` · `#141413` |
| Selection | `#F3E4E8` / fg `#7E3150` · `#443138` / fg `#F2B8CB` |
| Status | success `#597A3C` · `#8BAF78`; warning `#935F04` · `#E0A84F`; danger `#C54435` · `#F17059`; info `#2B5C85` · `#96BDE6` |
| Type | Newsreader (Display 44, Title 32, Headline 26, Subhead 20); Instrument Sans (Lead 19, Body 16, Supporting 14, Caption 12); STIX Two for maths and glyphs; IBM Plex Mono |
| Space | 4, 8, 12, 16, 20, 24, 32, 40, 48, 56, 64, 80; page margin 16 |
| Shape | radii 4, 8, 12, 16, 24, round; buttons 48 (44 small, 36 compact); touch 44; chips 28–32 |
| Depth | three shadows (Day: soft drop; Night: inner highlight + drop); no box inside a box |
| Motion | `src/ui/v7/motion.ts` durations (≤ 400 ms in ordinary use), all with reduced-motion variants; haptics behind your setting |
| Themes | Warm Paper, Warm Graphite, Warm Graphite OLED, Catppuccin Latte and Latte Dark, each with high contrast; Beta testing surfaces |

## 2. What colour means (and the new meanings)

v7's rule stays: subject colours identify subjects (always with their glyph), rose means "you can act", status colours mean state, everything else is neutral, and hues 330°–30° are reserved for actions and errors. The Personal OS adds four meanings **without adding colours**:

| New meaning | Token alias (added to `design-tokens.json` as roles) | Built from | Always paired with |
|---|---|---|---|
| **AI is present** (reading, watching or driving) | `trust.ai`, `trust.ai-subtle` | `status.info`, `status.info-subtle` | the eye glyph and words ("Claude is driving", "Claude is watching", "reading"); never colour alone (Analysis's sky blue is near it, so the glyph is mandatory) |
| **Your turn** (a step only you may do) | `trust.yours`, `trust.yours-subtle` | `action.primary`, `selection.bg` | the hand glyph and the words "Your turn"; rose because you are the one who acts |
| **Blocked for your safety** | `trust.blocked`, `trust.blocked-subtle` | `status.warning`, `status.warning-subtle` | the shield glyph; amber, not red, because nothing failed |
| **Outside Lemma** (the open web) | `trust.external-chrome` | `surface.sunken` + `border.subtle` | the origin in IBM Plex Mono; no tint on the page itself |

Life sources (orders, mail, money, health, web) are **not** subjects: they get neutral tiles (`surface.muted`) with a line glyph, never a hue. Service names (Zepto, Amazon) appear as plain text. No brand logos anywhere.

## 3. Type on new screens

| Use | Role |
|---|---|
| Hub titles (Life, Study) | Display on Today; Title on other hubs (as v7) |
| Detail titles (Security, What it saw, Site rules) | Title in the content; 16/600 in the sticky bar |
| Card headings | Supporting 14/600 in `text.primary` |
| Origins, handles, recipe ids, element refs | IBM Plex Mono 13 |
| Numbers (ETA, minutes, prices, counts) | Instrument Sans, tabular figures |
| Browser chrome (toolbar, tabs, band) | Instrument Sans 14–16; no Newsreader inside the browser except the answer panel's title |

## 4. New components

Web components are built from existing kit parts (`Sheet`, `Disclosure`, `Segmented`, `StatusDisplay`, `RowMenu`, chips and buttons). Browser components are native and drawn from `LemmaTokens`.

### In the workspace (React)

| Component | Anatomy | States |
|---|---|---|
| **AI status chip** (header) | 32 px pill: eye glyph, client name, what it is doing, minutes left; `trust.ai-subtle` fill, `trust.ai` text | hidden · reading · watching · driving · paused · ending (< 2 min) |
| **Lookup approval sheet** | Title "Claude wants to read"; one row per source with glyph and plain action ("Search products and prices"); fixed "Never" row; duration 15 · 30 · 60 min; primary Allow, secondary Deny, link "Allow once" | default · needs unlock · expired |
| **Site rules editor** | Search field; site and group list; per site a list of action classes, each with a four-way segmented control (Allow · Ask · Block · Your turn) in the kit's edged-segment style; fixed classes show a lock and no control; a "Stricter than default" marker | viewing · editing · needs your phone (web and iPad: looser options disabled) · saved ∎ |
| **Activity row** | 64 px: neutral glyph tile, title (merchant + status), secondary line (ETA or time), trailing status chip | in progress · needs you · done · stale |
| **Connection row** | Client name, scopes as a short sentence, last used, chevron to "What it saw" | active · suspended · revoked |
| **Step row** (What it saw) | Time, plain sentence, decision chip (Allowed · You allowed · Blocked · Your turn), site in mono | — |
| **Collection card** | Name, row count, columns preview (first three), source sites, Save / Discard | draft · saved |
| **Memory category chips** | Neutral chip with glyph (music note, fork, book, bag, newspaper, star) and count | normal · hidden from AI (eye-off glyph) |
| **Untrusted block** | Content quoted from outside Lemma: 3 px left rule in `border.default`, caption "From flipkart.com" | — |
| **Stop all AI access** | Full-width `status.danger-solid` button in the Security centre only; confirmation sheet with app lock | idle · stopping · stopped (∎ proof mark and "Everything is off") |
| **Sensitivity mark** | Small lock glyph after private fields; tap explains who can see it | — |

### In the browser (native)

| Component | Anatomy | States |
|---|---|---|
| **Toolbar with Ask bar** | Bottom, 56 px: origin or query field, tabs count, menu. Typing shows two kinds of suggestion: sites (history, bookmarks) and **Ask** (sparkle glyph, "Ask Claude: …") | idle · typing · attached chat (field placeholder "Ask Claude about this page") |
| **Origin bar** | 36 px above the page: lock or warning glyph, registrable domain in mono, profile chip ("Private", "Lookup · Zepto") | secure · not secure · private · lookup profile |
| **Driving band** | 48 px above the toolbar: eye glyph, "Claude is driving", your task in one line, minutes left, **Take over** (secondary) and **Stop** (danger outline); a 2 px `trust.ai` hairline around the page edge | driving · waiting for you · your turn · you are driving · ended |
| **Watching band** | 40 px: eye glyph, "Claude is watching", hidden-count chip, Stop | watching · paused |
| **Action approval sheet** | Title "Claude wants to tap **Create account**"; site in mono; crop of the element; for submissions, the exact fields to be sent (sensitive ones masked); buttons **Allow once** (primary), **Block** (secondary); link "Allow on this site for this session" or "Always block here"; 2-minute ring | default · confirm with app lock (`send`, `account.create`, if set) · timed out (counts as Block) |
| **Your-turn prompt** | Rose-outlined highlight around the element; card above the keyboard: hand glyph, "Your turn: place the order", one line why ("Orders always come back to you"), **Give back to Claude** after you finish | waiting · done |
| **Blocked toast** | Amber, shield glyph, "Blocked by your rule · cart on amazon.in" with "Change" (opens the rule; loosening asks for the app lock) | — |
| **Tab badges** | Small "C" in a `trust.ai-subtle` circle on tabs Claude opened; tab tray groups them under the task | — |
| **Answer panel** | Rises above the toolbar: Newsreader 20 title, body in Instrument Sans 16, sources as chips; Pin, Copy, Dismiss | short · expanded · streaming dots |
| **Hidden-results chip** | Floating 32 px chip on results pages: "7 hidden · Show" | collapsed · showing (hidden items dimmed with a strike-through label "Hidden by Claude") |
| **Session setup sheet** | Task field (prefilled from the chat's request), preset segmented (Research · Shopping · Errands · Custom), length, "Allow history search" switch (off), attach line with Open Claude and Copy | — |

## 5. Native surfaces use the same tokens

`scripts/tokens/kotlin.mjs` (new, in `lemma`) turns `design-tokens.json` into `LemmaTokens.kt`: every role colour for each theme family and mode, the type scale, radii and spacing. `lemma-android` and `lemma-browser` pin that artifact. A generated example from today's tokens is in `templates/tokens/LemmaTokens.kt`.

- **Browser chrome, driving band, approval sheet, Your-turn prompt:** Jetpack Compose (D4) or Views styled from `LemmaTokens`; follows the app's theme choice (read from the same preference the web app saves) and the system Day/Night.
- **Fonts:** Android cannot use the web's WOFF2 files. Bundle TTF builds of Instrument Sans, Newsreader and IBM Plex Mono (all SIL OFL, already licensed for the web app), subset to Latin, as font resources.
- **Notifications:** use the existing ℓ small icon, `colour` = action rose, and short copy; the lookup notification is ongoing and silent with one Stop action; the Drive request is a normal-priority notification with two actions.

## 6. Copy for the new screens

Same rules as `COPY.md`: titles of four words or fewer, helpers of one short sentence, no internal terms.

| Where | Text |
|---|---|
| Life hub, empty | "Nothing to track yet" · "Turn on order updates" |
| Promise line (setup sheet, Security centre) | "Claude can browse for you. Payments, orders and passwords always come back to you." |
| Driving band | "Claude is driving · Compare kettle prices · 23 min" · "Take over" · "Stop" |
| You touched the page | "You are driving" · "Give back" · "Stop" |
| Action approval | "Claude wants to tap Create account" · "Allow once" · "Block" |
| Send approval | "Claude wants to send this email" (recipients, subject and body shown in full) |
| Your turn | "Your turn: place the order" · "Orders always come back to you." · "Give back to Claude" |
| Blocked toast | "Blocked by your rule · cart on amazon.in" |
| Drive request notification | "Claude wants to drive your browser" · "Compare kettle prices…" · actions "Choose rules", "Not now" |
| Lookup approval title | "Claude wants to read" |
| Lookup notification | "Claude can read Zepto, Amazon · 23 min left" · action "Stop" |
| Needs you | "Zepto needs you to sign in again" |
| Stop confirmation | "Stop all AI access?" · "Chats lose access until you allow them again." |
| After stop | "Everything is off ∎" |
| What it saw (rows) | "18:03 · Tapped Add to cart on flipkart.com · You allowed it" · "18:04 · Proceed to checkout · Your turn" |
| Memory proposal | "Music · lo-fi and Arijit Singh" · "Seen in 14 videos this week" · "Keep" · "Edit" · "Not me" |

## 7. Accessibility

- Every new state carries a glyph and words; colour alone never means anything.
- The AI chip and bands have screen-reader labels ("Claude is driving your browser. Task: compare kettle prices. 23 minutes left. Take over, button. Stop, button.").
- When Claude pauses for you (approval, your turn, you touched the page), TalkBack announces it once and the phone gives one short haptic (behind your haptics setting).
- Targets ≥ 44 px; Stop is one tap from the driving band and two from any workspace screen (chip → sheet → Stop).
- The approval sheet's buttons never move while it is open and do not respond for the first 400 ms, so a tap meant for the page cannot approve something by accident.
- Text scales to 200 % without horizontal scrolling at 320 px (the existing release-audit rule).
- Reduced motion turns the AI chip's slow pulse into a static dot.
- All four colour families and their high-contrast variants must resolve every new alias; the existing token contrast test (`tests/unit/look-0.test.ts`) gains the new pairs.
