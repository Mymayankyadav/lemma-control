# 03 · The browser at Chrome parity

**Lemma v9 plan · 8 December 2026.** This document changes the Browser and Claude screens of the v8 review (61 screen families, 182 device layouts). It keeps plan 05's engine (GeckoView with Mozilla Android Components), the profiles, the rule engine, the guard and every security invariant. What changes is the shell around the page: how it looks, how fast it is, and how close it feels to Chrome, which is the browser you already know.

Read with: `02-chrome-parity.md` (the checklist, one row per Chrome feature, with the task that delivers it), `04-ai-cobrowsing.md` (the AI parts of the browser), `05-mini-browser.md` and `06-lemma-bar.md` (the address bar's engine). Mockups: `mockups/index.html`, screens B01–B15 (and C15 for tablets).

## 1. What is wrong with the v8 browser, in one paragraph

The v8 screens look calm and match Lemma, but they behave like a set of app pages rather than a browser. Typing an address opens a separate "Search the web" page with a Search button, not an overlay with suggestions as you type. The toolbar has Back, Tabs, Ask and More: Forward, Reload, Share and New tab are each two or three taps away. Saving a bookmark opens a form; Chrome stars the page in one tap and offers Edit in a snackbar. Bookmarks, History and Downloads spend about 120 px on a 44 px serif title before the first row. Rows have 20 px pencil and × glyphs instead of 48 px menus. Ask replaces the page with a full-screen form, so you lose the thing you are asking about. Long-press on links and images, text-selection actions, pull to refresh, swipe-to-switch tabs, translate, reader view, listen, zoom and site permissions are missing. None of this needs new security thinking. It needs the shell to behave like a browser. The rest of this document says exactly how.

## 2. Principles (added to plan 12 §1)

1. **Chrome muscle memory first.** Where Chrome has an established gesture, position or name, Lemma uses it, unless a Lemma rule forbids it. You should never have to relearn how to switch tabs.
2. **The page is the screen.** Lemma chrome takes at most 112 px at rest on a 390 × 844 phone and hides on scroll down. Sheets and panels never cover the page fully unless you ask.
3. **One tap for the frequent, one sheet for the rest.** Star, reload, forward, share, new tab, tabs and Ask are one tap. Everything else is in the menu sheet, which is one tap.
4. **Undo instead of confirm.** Closing tabs, deleting history items, removing bookmarks and clearing downloads happen at once with a snackbar Undo (5 s). The only confirmations left are Clear browsing data and Delete file.
5. **Same look.** Warm Paper and Warm Graphite, neutral cards, rose only for actions and state, serif only for page titles inside content (articles, empty states), never for browser chrome.

## 3. Anatomy on a phone

### 3.1 At rest (bottom toolbar, default)

```
┌──────────────────────────────────────────────┐
│ page                                         │  page uses the full height
│                                              │
├──────────────────────────────────────────────┤  2 px load-progress line (rose)
│ [🔒] understory.garden/notes/north… [↻]      │  omnibox pill, 48 px
│  ←      →      ⊞ 3      ✦ Ask      ⋯         │  action row, 56 px
└──────────────────────────────────────────────┘
```

- **Omnibox pill (48 px).** Left: the **site chip** (lock, "Not secure", file, Private mask, or Claude's "C" when the tab is driven). Tap the chip for Site information (§8). Middle: the host in full ink and the path in secondary ink, or your search terms when the page is a results page (Chrome's "query in omnibox"). Right: Reload, which turns into Stop while loading (×). Tap the middle to edit (§4).
- **Action row (56 px, five 64 px targets).** Back · Forward · Tabs (count) · **Ask** · Menu. Long-press Back or Forward shows that tab's history list (Chrome). Forward is visibly disabled when there is nothing forward.
- **Toolbar shortcut (Chrome's adaptive button).** Settings › Browser › Toolbar shortcut replaces Forward with one of: New tab, Share, Voice search, Translate, Listen, Bookmark this page, Draw to ask, Open in mini browser. Default Forward.
- **Address bar position.** Settings › Browser › Address bar: Bottom (default, as v8) or Top (Chrome's default). Top puts the pill under the status bar and keeps the action row at the bottom.
- **Hide on scroll.** Scrolling down slides both rows away. Scrolling up, reaching the end of the page, or tapping the bottom edge brings them back. Reduced motion: they fade instead of sliding.
- **Gestures (Chrome Android).** Swipe left or right on the omnibox switches to the adjacent tab. Swipe up on the toolbar opens the tab switcher. Pull down at the top of the page reloads (Android Components `SwipeRefreshFeature`). The system back gesture goes back in the tab first and leaves the browser only at the start of its history.
- **The workspace dock is not shown in the browser** (v8 pass 12 already removed it). The menu's last row is **Back to workspace**, and the Android back gesture at the start of a tab's history does the same.

### 3.2 Focused (the omnibox overlay)

Tap the pill. The current page dims behind a sheet that rises with the keyboard. The field sits directly above the keyboard (bottom position) and suggestions stack upward from it, nearest first, so the best match is under your thumb. In the Top position the field is at the top and suggestions go downward, like Chrome.

- The field is preselected with the full URL (Chrome). Typing replaces it. A row of **edit actions** sits above the keyboard while the field is focused: Paste and go (when the clipboard holds text), Copy link, Share, Edit URL, Voice, Search image.
- **Inline autocomplete** completes domains and visited URLs in the field itself (selected remainder; Backspace removes it).
- **Scope chips** above the suggestions: All · Tabs · Bookmarks · History · Lemma · Money · Ask. Typing `@tabs `, `@bookmarks `, `@history `, `@lemma `, `@money `, `@ask ` or `/` (commands) selects the same scope (Chrome's @tabs/@bookmarks/@history).
- **Suggestion groups**, in this order when they have results: Clipboard ("Link you copied", "Text you copied", "Image you copied: search or ask"), Switch to tab, Bookmarks and history, **Lemma** (cards, notes, books, sources, tasks, pinned answers, collections), **Money** (answers and entries, masked if amounts are hidden), Search suggestions from your search engine, Answers (calculator, units, dates), **Ask Claude about "…"** (always last-but-visible, with the context chip "with this page" that you can remove). The full engine, ranking and privacy rules are in `06-lemma-bar.md`; the browser is one of its hosts.
- **Enter** goes to the inline completion or the top suggestion. A single word that is a valid host (B18a's rule) navigates; any other phrase searches with your search engine. Ask never happens on Enter; it needs the Ask row or `@ask`.

### 3.3 Loading, errors and offline

- The 2 px progress line is the only loading chrome. A slow page (over 8 s) shows "Still loading · Stop".
- Error pages (no connection, DNS, certificate, blocked by rule, blocked by Safe Browsing) are Lemma pages in the same style with one primary action (Try again, Go back, Open site information) and the technical reason folded under "Details".
- Offline: the omnibox still searches Lemma, tabs, bookmarks and history; web suggestions say "Offline".

### 3.4 New tab page (Chrome's new tab page; mockup B15)

A new tab opens Lemma's new tab page. "+" from the tab switcher or the menu opens it with the omnibox overlay already focused, as Chrome does; Back closes the overlay and shows the page.

- **Search field** under a small "lemma." wordmark. Tapping it opens the overlay (§3.2); the mic starts voice search when the host has registered it.
- **Shortcuts: eight tiles** in two rows of four (four by two in landscape). By default they are your most-visited sites, worked out on the phone from history (B8) and never sent anywhere. Long-press a tile for Edit, Remove, Pin to this place and Open in new tab, Private tab or mini browser. "Add shortcut" asks for a name and an address. Settings › Browser › New tab page offers Most visited, My shortcuts or Hide shortcuts. A removed site does not come back unless you add it.
- **Continue** (at most three rows, hidden when empty): Reading list with its unread count, the latest finished research run (`04-ai-cobrowsing.md` §7) and the latest Drive task that needs you. Hosts can register rows. Each row opens its page.
- **No feed, no news, no sponsored tiles** (Chrome's Discover feed and promoted tiles are Skip in `02-chrome-parity.md`).
- **Private new tab** keeps v8's `native-private-home` content (what Private keeps and does not keep, in purple) and adds the "Lock Private tabs when you leave Lemma" switch (§4.2). It shows no shortcuts and no Continue rows, as Chrome's Incognito page shows none.
- The homepage setting (Settings › Browser › Homepage and new tab) can replace this page with an address or a blank page.

## 4. Tabs

### 4.1 Tab switcher (replaces `native-personal-tabs`, `native-private-tabs`)

- **Header (56 px):** Personal | Private segmented control (Private is purple, as v8), a search field icon, the "+" New tab button, and ⋯ (Select tabs, Close all tabs, Tab groups, Recently closed, Settings).
- **Grid** of two columns on phones (three in landscape), with page thumbnails, favicon, title (2 lines) and host. Swipe a card sideways to close it, with a snackbar "Tab closed · Undo". The × on each card is a 48 px target.
- **List view** toggle (⋯ › Show as list) for many tabs: one-line rows with favicon, title and host.
- **Tab groups (Chrome).** Long-press a card › Add to group, or drag one card onto another. A group has a name and one of eight colours (subject tokens) and collapses to one card with a stack of thumbnails. Claude's Drive sessions create a group "Claude · <task>" with the C badge automatically; a Research run creates "Research · <topic>" (`04-ai-cobrowsing.md` §7).
- **Group menu.** Tap a group's name for Rename, Change colour, Ungroup (its tabs stay open) and Close group (Undo).
- **Search tabs** filters by title and host as you type (Chrome's tab search).
- **Reorder.** Long-press a card and move it to reorder (grid and list). Holding it over another card for half a second groups the two; releasing without moving opens the card menu (Pin, Add to group, Move to Private, Close).
- **Select tabs** mode: tick cards, then Close, Group, Bookmark, Share links, Move to Private (not the reverse) or Send to Lemma web.
- **Recently closed** (⋯) lists the last 25 closed tabs and groups, with Restore.
- **Inactive tabs.** Tabs untouched for 14 days (setting: 7, 14, 21, 30, never) collapse into an "Inactive tabs" card at the top, with Close all inactive. Nothing is closed without you.
- **Pinned tabs.** Long-press › Pin keeps a tab first, small and never inactive.
- **Mini browser tabs** carry a small window badge (they are ordinary Personal tabs shown in the mini browser, `05-mini-browser.md`).

### 4.2 Private tabs

As v8, plus Chrome's **Lock Private tabs when you leave Lemma** (Settings › Browser › Privacy): returning shows a purple lock screen that opens with your fingerprint, face or PIN (androidx.biometric is already approved, A18). Private tabs never reach history, memories, the Lemma bar's Lemma/Money results, Claude, or the mini browser's AI. The Private toolbar keeps New private tab in place of Ask.

## 5. The menu (replaces `native-browser-menu`, `native-private-menu`)

A bottom sheet at half height, scrollable to full. Chrome's order, Lemma's words.

| Part | Contents |
|---|---|
| Icon row (5 × 64 px) | Forward · Bookmark (star; filled when saved; tap toggles with snackbar "Saved to Bookmarks · Edit") · Download page (Save as PDF or offline copy) · Site information · Reload |
| Tabs | New tab · New private tab · Open in mini browser |
| Your browsing | Bookmarks · History · Downloads · Reading list · Recent tabs (closed tabs and tabs sent from Lemma on the iPad or website) |
| This page | Share… · Find in page · Translate… · Listen to this page · Reader view · Zoom (– 100 % +) · Desktop site (switch) · Print or save as PDF · Add to Home screen · Open in app (when an app link exists) |
| With Claude | Ask about this page · Draw to ask · Research this · Watch with Claude · Let Claude drive · Save options (media pages only) · What Claude saw |
| Lemma | Pinned answers · Browsing memories · Drive tasks · Settings · Back to workspace |

The private menu shows the icon row, Tabs, This page and Back to workspace; the With Claude group and the Lemma rows are absent, not disabled.

## 6. Long-press and selection

GeckoView's `ContentDelegate.onContextMenu` gives the element type and its link, image or media source; the shell shows a bottom sheet with a header (thumbnail or link, host) and these rows:

| Target | Actions |
|---|---|
| Link | Open in new tab · Open in new tab in group · Open in private tab · Open in mini browser · Preview (opens the mini browser at half height) · Copy link · Copy link text · Share link · Download link · Ask about this link · Add to Reading list |
| Image | Open image in new tab · Download image · Copy image · Share image · Search with… (Google Lens, Bing, TinEye, Yandex; your default first) · Ask about this image · Find where this image comes from · Save to Lemma (Capture inbox) |
| Video or audio | Picture-in-picture · Ask about this moment · Save this moment (bookmark at 12:31) · Save options… (`04-ai-cobrowsing.md` §6) · Copy media address (only for a direct file) · Loop · Show controls |
| Text selection (floating toolbar, `SelectionActionDelegate`) | Copy · Search · **Ask** · Explain · Translate · Define · Highlight (saves a web highlight to Lemma with the quote and URL) · **Make a card** (opens Lemma's card proposal with the quote and source) · Share · Select all |

Make a card and Highlight are Lemma's strongest link between browsing and study: a definition read on the web becomes a review card with its source in two taps.

## 7. Page tools

| Tool | Behaviour | Engine path |
|---|---|---|
| Find in page | As v8 (count, up, down, close), plus Match case and Whole words in ⋯ | `SessionFinder` |
| Translate | A slim bar offers "Translate from Hindi to English", Always translate this language, Never translate this site. On-device models, downloaded once per language pair; nothing leaves the phone | GeckoView Translations (Firefox's on-device engine) |
| Reader view | Book icon in the omnibox when a page is readable; opens a clean view in Lemma's reading type with size, spacing and Day/Night/Sepia controls. "Send to Reader" adds the article to Lemma's Reader as a source | Android Components `feature-readerview` |
| Listen to this page | Reads Reader view text with Android text-to-speech; a mini player with play/pause, ±15 s, speed (0.8–2×) and the sentence highlighted; continues with the screen off through the media notification | Android `TextToSpeech`, existing media service (B9) |
| Zoom | Page zoom 50–300 % in 10 % steps; Settings › Browser › Accessibility sets default text size and Force enable zoom | GeckoView runtime settings (`fontSizeFactor`, force user-scalable). Per-site memory is app-side: re-applied on tab focus |
| Desktop site | Switch per tab; remembered per site if you choose "Always for this site" | GeckoView user-agent mode |
| Print or save as PDF | Saves a PDF to Downloads or sends it to Android print | `GeckoSession.saveAsPdf`, `PrintDelegate` |
| Share | Android share sheet, plus Copy link, QR code (shown full screen for another phone to scan) and Send to Lemma web | QR needs an encoder: see decision D30 |
| Add to Home screen | A shortcut that opens the site in Lemma's browser; for installable web apps, Install | Android Components `feature-pwa` |
| Open in app | When an app handles the link; asks first (B9); never available to the AI | `feature-app-links` |
| Long screenshot | Not planned at first: Save as PDF covers the need. Revisit if asked | — |

## 8. Site information and permissions (replaces `native-site-info`)

Tapping the site chip opens a sheet:

1. **Connection:** "Connection is secure" with the certificate's issuer and expiry under Details, or a clear warning.
2. **Permissions on this site** as switches with text state (On/Off/Ask): Location, Camera, Microphone, Notifications (shown as "Not supported in Lemma" because website push is skipped), Pop-ups and redirects, Sound, Autoplay, Protected content (DRM), Clipboard. Reset permissions at the end.
3. **Cookies and site data:** "Using 12 MB · 31 cookies" › Clear data for this site (Undo is not possible here, so it confirms once).
4. **Tracking protection:** Standard or Strict, with "Turn off for this site" for pages that break.
5. **Claude on this site:** not on your list / Read only / Everyday / never-ask, with the grant's duration and **Revoke** (plan 19). This row is the only place in the browser chrome where site access appears; changing it to looser still needs the phone and your passkey.

## 9. Library pages: Bookmarks, Reading list, History, Downloads

All four drop the large serif title for a 56 px app bar (Back, title, search, ⋯), which recovers about 64 px, and get 48 px row menus instead of 20 px glyphs.

- **Bookmarks.** Star toggles instantly from the menu. The manager has folders (Mobile bookmarks by default), sort (Newest, Oldest, A–Z, Last opened), Select mode (Move, Delete with Undo, Open all in group), Edit as a sheet, and Import/Export as the standard HTML bookmarks file (so your Chrome bookmarks come with you).
- **Reading list.** As v8 plus Unread/Read filter, swipe to mark read, "Available offline" for saved copies.
- **History.** Grouped by day with search, swipe to delete with Undo, Select mode (Delete with Undo, Open in new tabs), a 48 px row menu (Open in new tab, Open in private tab, Copy link, Delete) and ⋯ › Delete browsing data. Optional grouping by topic ("Orchid care · 6 pages", Chrome's journeys) computed on the phone from titles and hosts, never sent anywhere.
- **Delete browsing data** (replaces `native-history-clear`): time range (Last 15 minutes, Last hour, Last 24 hours, Last 7 days, All time) and types (History, Cookies and site data, Cached images and files, Tabs, Site permissions, Downloads list). History, tabs and downloads honour the time range exactly. Gecko clears cookies and cache only in full or per site, so for a shorter range those two rows say "All time only" and are unticked by default. A Quick delete row (Last 15 minutes) also sits in the menu, as in Chrome.
- **Downloads.** Each row shows progress, paused or failed state, size, source host and time; actions Open, Open with, Share, Show in folder, Delete file (confirms), Remove from list (Undo), Retry for failed downloads. Opening an APK or script file asks once and names the source host; this check is by file type only, because GeckoView has no file-reputation service. Filters: All, Documents, Images, Video, Audio, Other. Running downloads have Pause, Resume and Cancel here and in the notification (Android Components `feature-downloads`). Saved PDFs offer **Add to Reader**.

## 10. Settings › Browser (new section; replaces nothing)

Chrome's grouping, phone-first, every row with its current value shown in secondary text. Searchable from Settings' new search field (`01-screen-review.md`, Settings).

| Group | Rows |
|---|---|
| Basics | Search engine (Google, DuckDuckGo, Bing, Brave, Ecosia, Startpage, custom with %s) · Search suggestions (on/off) · Address bar (Bottom/Top) · Toolbar shortcut · Homepage and new tab (Lemma new tab, a URL, blank) · Default browser (Android role) · Open links from Lemma in (Mini browser, Full browser, Ask each time) |
| Tabs | Tab groups (on) · Inactive tabs after (14 days) · Close tabs after (never) · Lock Private tabs when you leave Lemma |
| Privacy and security | Delete browsing data · Delete browsing data when you leave Lemma (off) · Safe Browsing (Standard/Off) · HTTPS-Only mode (on, with exceptions list) · Tracking protection (Standard/Strict, exceptions) · Third-party cookies (block in Private; allow or block in Personal) · Tell sites not to sell or share data (Global Privacy Control) · Secure DNS (off / automatic / provider) |
| Site settings | Defaults and exceptions for every permission in §8, plus JavaScript, Pop-ups, Ads (Gecko has no ad blocker; Strict tracking protection is the nearest), Storage |
| Passwords and autofill | Fill with your password manager (Android Autofill provider and how to change it) · Addresses (filled by your autofill provider) · Lemma stores no passwords or cards (B10, D22) |
| Downloads | Location (Downloads), Ask where to save (off), Open PDFs in (Lemma Reader / Android viewer) |
| Accessibility | Text size (default 100 %, preview) · Force enable zoom · Reader view suggestion (on) · Show captions where available |
| Languages | Translate pages (offer/always/never), languages you read, downloaded translation models with sizes |
| Media | Autoplay (Block audible / Allow / Block all) · Background play (on) · Picture-in-picture on leave (on) |
| AI in the browser | Default chat (Claude, ChatGPT) · What Ask shares by default (Nothing · Selection · Visible text · Page map) · Screenshots in Ask (off; blurred fields always) · Watch filters · Browser safety (plan 18) · Site access (plan 19) · Media save rules (`04-ai-cobrowsing.md` §6) |
| About | GeckoView version and security patch date ("Updated 2 days ago"), licences |

## 11. Wide screens and the website

- **Android tablet or landscape phone over 700 px:** Chrome's tablet layout: a tab strip above a top toolbar (Back, Forward, Reload, omnibox, star, Ask, Tabs, Menu). The Companion becomes a side panel (`04-ai-cobrowsing.md` §2).
- **iPad and website (no GeckoView).** The Browser destination keeps v8's sidebar (Tabs from your phone, Bookmarks, History, Downloads, Pinned answers, Memories, Drive tasks) with real data synced only where it already syncs. It adds: the Lemma bar at the top (web search opens a new Safari or Chrome tab; Lemma results open in place), **Open beside** for links (a new browser window you can tile next to Lemma), and **Pop out Lemma**: on desktop Chrome and Edge, the Tutor, a note or the timer opens in a small always-on-top Document Picture-in-Picture window that floats over any site you browse (`05-mini-browser.md` §6).

## 12. What each v8 Browser screen becomes

| v8 family | v9 |
|---|---|
| `native-toolbar`, `life-browser`, `native-private-article` | §3 toolbar with site chip, Reload/Stop, Forward, auto-hide and gestures |
| `native-address`, `native-private-search`, `native-search-results`, `native-private-results` | §3.2 omnibox overlay; search results are the search engine's real page; the "Search the web" page is removed |
| `native-personal-tabs`, `native-private-tabs` | §4 tab switcher with groups, search, swipe-close with Undo, reorder; Private lock |
| `native-private-home`, the start of `life-browser` | §3.4 new tab page (Private new tab keeps v8's content and adds the lock switch) |
| `native-browser-menu`, `native-private-menu` | §5 menu sheet |
| `native-find` | §7 Find (kept, plus options) |
| `native-site-info` | §8 site sheet with real permissions |
| `native-bookmarks`, `native-bookmark-*` | §9 Bookmarks with star toggle, sheet editing, import/export |
| `native-history*` | §9 History and Delete browsing data with time range |
| `native-downloads`, `native-download-*` | §9 Downloads with progress and actions; PDF preview pages become the Reader or Android viewer |
| `native-browser-fullscreen`, `native-browser-pip` | Kept; PiP gains "Back to tab" and play/pause; full screen gains rotate-lock |
| `native-ask-*`, `native-ask-pins*` | Companion sheet (`04-ai-cobrowsing.md` §2); Pinned answers become a Companion tab and a Library page |
| `native-drive*`, `native-approval`, `native-payment*`, `native-order-confirmed` | Kept in meaning; calmer band and sheets (`04-ai-cobrowsing.md` §9) |
| `native-browsing-memories`, `native-memory-*` | Kept; snackbars replace the "kept/removed" status pages |
| `browser-open-phone`, `browser-handoff-sent` | Kept; "Send to your devices" from the Share sheet uses the same path |
| `more`, `more-notebook` | Workspace pages (unchanged); More gains "Open browser in mini window" |

The per-screen findings that led here are in `reviews/browser.md`.
