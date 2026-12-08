# 05 · The mini browser: browse without leaving your work

**Lemma v9 plan · 8 December 2026.** You asked for a browser you can open from inside Lemma while you keep reading or chatting with the tutor: a sub-screen or floating window you can move. This is it.

Mockups: `mockups/index.html`, screens M1–M8.

## 1. Where it fits

| You are… | What you do | What happens |
|---|---|---|
| Talking with the tutor and unsure about a term | Tap **Look it up** on a message, or tap a link in an answer | The mini browser opens **docked** under the chat with a search for the term. You keep typing to the tutor above it. |
| Reading a book in the Reader | Select a phrase › **Look up**; tap a reference or DOI | Docked under the page (phone) or **beside** it (tablet, wide screens) |
| Comparing a supply or product price | Money › Wishlist or Shopping list › **Check price** | The mini browser opens with your shopping sites' search for the item. You can ask Claude to compare in the Companion. |
| Searching in the Lemma bar | Long-press a web result › **Open in mini browser** (or Alt+Enter with a keyboard) | Floating window over the current screen |
| In the full browser and want to go back to work | Menu › **Open in mini browser** | The tab moves into the mini window and the workspace returns |
| Watching a lecture while taking notes | Start the video, then minimise the window to the corner | The video keeps playing in a small window over the notes |

Settings › Browser › **Open links from Lemma in**: Mini browser (default) · Full browser · Ask each time.

## 2. The four states

```
 Bubble                Floating window                Docked (phone)          Full
 ┌───┐                 ┌───────────────────────┐      ┌───────────────┐       the normal
 │ 🌐│ C               │ ▣ wikipedia.org  ⤢ ✕  │      │ Tutor chat    │       browser
 └───┘                 │ ← ⟳  [omnibox]   ✦  ⋯ │      │ …             │       (03)
 56 px, at a            │ page                  │      ├══════ ⋮ ══════┤ ← drag
 screen edge,           │                       │      │ ▣ page title ⤢│   divider
 draggable              │                       │      │ page          │
                        └───────────────────────┘      └───────────────┘
```

### 2.1 Floating window

- Default: the full width minus 16 px margins and 46 % of the height, above the dock and the keyboard.
- Drag the title strip to move it. It snaps to the top or bottom edge, and on wide screens to the corners.
- Drag the bottom-right grip to resize it. Minimum 280 × 220 px. Three quick sizes are in ⋯: Small, Medium, Large.
- **The title strip (44 px):**
  - favicon and host
  - ⤢ Expand: to docked, or to full on a second tap
  - ✕ Close
  - The whole strip is the drag handle.
- **The toolbar inside (48 px):**
  - Back
  - Reload
  - the omnibox (tap to type; the full overlay of `03` §3.2 opens at the window's width)
  - ✦ Ask
  - ⋯ (Open in full browser, Dock, Minimise, Size, Desktop site, Find in page, Share, Close)
- The page renders at the window's real width. Under 340 px wide, the browser sets a 360 px layout width and scales it to fit, so mobile sites don't break.
- **Fling** the window to a side edge to minimise it to a bubble. Drag it onto the **✕ target** that appears at the bottom while dragging to close it.

### 2.2 Bubble

- A 56 px circle with the page's favicon, a progress ring while loading, and the C badge when Claude is attached.
- Tap it to restore. Drag it along the edges. Long-press for: Restore · Play/Pause (media) · Close.
- Media keeps playing. Watch pauses while the window is a bubble, because you are not watching the page (B14's rule).

### 2.3 Docked

- **On phones**, the workspace takes the top part and the mini browser the bottom part. A divider snaps to 35 / 50 / 65 %, and its grip is 48 px tall.
- **On tablets, foldables and landscape phones**, they sit side by side (Lemma 60 %, browser 40 %, divider adjustable).
- The workspace really is resized (the Lemma WebView's frame shrinks), so nothing hides under the browser and no special layout is needed in each screen.
- **When the keyboard opens for the workspace** (you type to the tutor), the docked browser collapses to a 48 px strip with the page title and comes back when the keyboard closes. When you type in the browser's omnibox, the workspace keeps its height and the browser grows over it while you type.

### 2.4 Full

Moves the same tab into the full browser (`03`), with history and scroll position intact. Back to workspace, or ⋯ › Open in mini browser, moves it back.

## 3. Tabs and profiles

- The mini browser shows **Personal** tabs. They are ordinary tabs in your tab switcher, with a small window badge. History, bookmarks, logins and downloads are shared with the full browser.
- It keeps up to 5 tabs. A tab count in the window's toolbar opens a compact list. When a sixth arrives, the oldest moves to the full browser's tab list, so nothing is lost.
- **Private browsing is not offered in the mini browser.** Private tabs run in their own process (`:lemma_private`), with a lock and separate storage. Opening a link from a Private tab stays in Private.
- **Claude driving is not offered in the mini browser.** Drive runs in its guarded process (`GuardedDriveActivity`, `:lemma_drive`) with the full band, approvals and pause rules. In the mini browser, **Let Claude drive** opens the full Drive view for that task, and you come back when it is done or stopped. This keeps every Drive safeguard unchanged (B14, B24, B25). It is also why no new 🔒 semantics are needed.
- **The Companion works in the mini browser** in both Live and Hand-off modes. It opens as a strip under the window (floating) or in the browser half (docked). If the workspace is the Tutor, **Ask** offers "Ask the tutor here" and "Ask Claude about this page".
- **Send to tutor / Send to notes:** a button in ⋯ (and a chip in the Tutor's composer while the mini browser is open) adds the page as context: title, URL and selection. You review it before sending. Nothing is shared automatically.

## 4. Behaviour rules

1. **One mini browser.** Opening another link from Lemma adds a tab to it.
2. **It never covers system bars, the Lemma dock's Capture button or any approval sheet.** Lemma's approval and payment sheets are full height and above everything. The mini window hides behind them.
3. **It survives navigation inside Lemma.** It stays open as you move between Today, Reader and Tutor. Closing Lemma or locking the phone keeps the tab, and the window reopens as a bubble next time (setting: Restore mini browser, on).
4. **Media:** leaving Lemma while a video plays in the mini browser starts system picture-in-picture (B9 behaviour). Audio continues in the media notification.
5. **Watch** (Claude answers while you browse) works in floating and docked states. It pauses in the bubble state and when you leave Lemma or lock the phone.
6. **Downloads** go to the same Downloads list. A snackbar in the window says "Downloaded · Open".
7. **Accessibility:**
   - Every gesture has a menu equivalent: ⋯ › Move to top or bottom (or left and right on wide screens), Make bigger or smaller, Dock, Minimise, Full screen.
   - TalkBack exposes these as custom actions on the window.
   - Keyboard: Ctrl+Shift+M shows or hides the mini browser, Ctrl+Shift+F swaps focus between the workspace and the browser, and Esc minimises.
   - Reduced motion: windows move without animation.
   - All targets are at least 48 px.

## 5. Android implementation (A24, B39)

- **Process:** the Personal browser runtime already runs in the app's main process (lemma-browser `BrowserRuntime`; only Private, Drive and recipe lookups use their own processes). The mini browser is therefore a native layer in Lemma's main activity. It holds a `GeckoView` from the browser kit (`MiniBrowserView`, B39), placed above the Capacitor WebView, and it shares the same `GeckoRuntime` and sessions. Moving a tab between the mini window and the full browser releases the `GeckoSession` from one `GeckoView` and attaches it to the other, so the page is never reloaded.
- **No new permissions.** This is not a system overlay. Plan 08 §11 ("overlay, draw over other apps: never requested") stays true. Outside Lemma, the options are system picture-in-picture for media and Android split screen: ⋯ › **Open in a separate window** launches the full browser adjacent to Lemma with `FLAG_ACTIVITY_LAUNCH_ADJACENT` (D33).
- **Bridge** (A24; bridgeVersion +1; contract fixtures as in A9):
  - `browserPeek({url, mode: 'float'|'dock'|'bubble'|'full', from: 'tutor'|'reader'|'money'|'search'|'today'|'other'}) → {shown, tabId}`
  - `browserPeekSet({mode, size?})`, `browserPeekClose()`
  - event `browserPeekState({mode, tabId, title, url, loading, claude: 'none'|'watch'})`, which the web app uses to show "Send to tutor" chips and to restore focus
  - `browserPeekContext() → {title, url, selection?}`, only after you tap Send to tutor or notes
- **Docked layout:** the native side changes the WebView's frame. The web app sees an ordinary resize, plus a CSS variable `--lemma-peek` (`dock-bottom`, `dock-side` or `none`) for fine adjustments. Core screens need no per-screen work beyond keeping the focused element in view (OS-L48).
- **Canary only** until Harden, like A7.

## 6. Website and iPad (no GeckoView)

The website and the iPad cannot embed arbitrary sites: most sites refuse to be framed. Instead of a broken iframe, v9 does two honest things:

1. **Open beside.** Links from Lemma open in a separate browser window placed beside Lemma's window on desktop: `window.open` with position and size, plus the Window Management API where allowed, for a second screen. On iPad, links open in Safari, and Lemma shows "Drag a link to the side of the screen to read it next to Lemma" once.
2. **Pop out Lemma.** On desktop Chrome and Edge (Document Picture-in-Picture), the Tutor chat, the current note, the timer and Reader Ask can pop out into a small always-on-top window that floats over any site you browse in Chrome. That is the same idea in reverse: Lemma floats over the web. Other browsers get a small ordinary popup window. Flag `popOut` (OS-L49).

**A later idea, not planned:** a *Lemma for Chrome* extension with a side panel. It would bring the Companion, Draw to ask and the Lemma bar to desktop Chrome itself. It needs a new repository and its own security review. It is listed for a later decision in `09-roadmap-tasks.md` §6.

## 7. What changes in core screens

| Screen | Change |
|---|---|
| Tutor (`/p/:slug/tutor` and checkpoint tutor) | **Look it up** on messages; links open in the mini browser; a **Send page to tutor** chip while it is open |
| Reader | Selection toolbar **Look up**; references and DOIs open docked beside the page; "Open in mini browser" on links |
| Money | **Check price** on wishlist, decisions, shopping list and Kite basket items (search on the sites you choose in Money settings) |
| Lemma bar | "Open in mini browser" on web results |
| Today, notes, cards, sources | Links open in the mini browser |
| Settings › Browser (row in core) | Opens the browser's own settings (native, `03` §10) |

All of these are behind the core flag `miniBrowser` (default off, on in beta defaults). They fall back to today's `openBrowser(url)` when the bridge lacks `browserPeek`.
