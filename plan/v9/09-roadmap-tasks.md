# 09 · Roadmap, tasks and decisions

**Lemma v9 plan · 8 December 2026.** This is a proposal for Control. Control alone writes `specs/<ID>.md` and `board/tasks.yaml` (RULES). Draft specs in the lemma-control format are in `specs/`, and a draft board fragment is in `board/tasks-v9.yaml`.

IDs continue from the highest in use (specs digest, 8 Dec):

| Prefix | Repo | IDs |
|---|---|---|
| OS-L43…OS-L49 | `lemma` | 7 tasks |
| B28…B40 | `lemma-browser` | 13 tasks |
| A24…A23 | `lemma-android` | 2 tasks |

The R prefix is reserved for the Owner's redesign tasks, so the non-browser screen proposals are numbered **RC1…** (redesign candidates) for Control to renumber.

All of this is post-beta:
- **Wave 8:** ready once the beta settles.
- **Wave 9:** gated by a decision.

## 1. Owner decisions (proposed: D27–D35)

| ID | Decision asked of Mayank | Recommendation | Unblocks |
|---|---|---|---|
| **D27** | Unfreeze one Today element: a full-width Lemma bar at the top of Today, replacing the search button. The Today-search screen family follows the Lemma bar. | Yes. It is the single change that makes search the front door. | RC2 (Today bar). OS-L44 itself ships without it, because the overlay is not a frozen layout. |
| **D28** | Navigation: make Option B (Browser in the dock: Today · Study · Money · Browser · More, plus Capture) the default, revisiting D2. | Yes. It matches the v8 visual pass, and the browser becomes a first-class place. | RC1 |
| **D29** | Browser components: approve Android Components `feature-readerview` and `feature-pwa`, and GeckoView Translations with its model downloads (Mozilla's servers, per language pair), as approved dependencies and attack surface (extends D5). Zoom and print use GeckoView APIs already present. | Yes, with translation models downloaded only after you tap Translate for a language. | B31 |
| **D30** | QR codes: add `com.google.zxing:core` (encoder only) to lemma-browser for Share › QR code. | Yes. Pure Java, no permissions. Scanning is not planned (use the camera app or Lens). | B31 (QR part only) |
| **D31** | Image provenance: reverse-image engines (Google Lens, Bing, TinEye, Yandex) are allowed in read-only `ai:public` lookups. Uploading a non-public image asks you each time. Face-search engines (PimEyes, FaceCheck.ID and similar) join the never-ask list. Claude never identifies people by face. | Yes | B37 |
| **D32** | Media saving: a new site-rule action `media.save` (Off · Ask · Allow). The default is Ask for sites with a licence hint or archive host (Internet Archive, Wikimedia Commons, NPTEL, MIT OCW, arXiv), and Off elsewhere. No saving of streams or protected media, and no advice on circumventing protection. | Yes | B36 |
| **D33** | Mini browser scope: an in-app floating, docked or bubble window inside Lemma, plus "Open in a separate window" (Android split screen). No draw-over-other-apps permission (plan 08 §11 unchanged). No Private browsing and no Drive inside the mini window; Drive hands off to the full browser. | Yes. Your 8 Dec request may already count. Control records it. | A24, B39, OS-L48 |
| **D34** | Deep research runs in your Claude chat under D25: Lemma pays nothing (D16 stays not taken). Budgets are Quick 10, Standard 30 and Deep 80 pages, with time caps. Reports are written to the Reader. | Yes (confirms D25 for research) | OS-L47, B38 |
| **D35** | Optional bookmark sync to Supabase, so the website and iPad can find bookmarks in the Lemma bar. Opt-in and off by default. History never syncs. | Later (not needed for v9's first wave) | A later task |

## 2. Tasks

Legend:
- 🔒 needs two approvals.
- "Flag" is the core flag. lemma-browser and lemma-android have no flags (canary only until Harden).
- "Needs" lists unmet task dependencies only. The merged foundations are B7, BF1–BF4, B11, B22–B27, A7, A9, AF1, A18–A20, OS-F3, OS-L23, OS-L28, OS-L29–L39.
- Cross-repo contract needs are stacked starts (build against the spec and fixtures, OP10).

### 2.1 Lemma bar (search)

| ID | Repo | Title | 🔒 | Needs | Gate | Wave | Flag |
|---|---|---|---|---|---|---|---|
| OS-L43 | lemma | Search index and `search_everything` | no | – | – | 8 | (used by `universalSearch`) |
| OS-L44 | lemma | The Lemma bar: one search for Lemma, Money, the web and commands | no | OS-L43 | – | 8 | `universalSearch` |
| OS-L45 | lemma | Lemma bar on the phone: tabs, bookmarks, history and web suggestions | no | OS-L44 | – | 8 | `universalSearch` |
| A23 | lemma-android | Bridge for search and Ask: local browser search, suggestions, the Search shortcut and the "Ask Claude" share target | no | B28 | – | 8 | – |

### 2.2 Browser at Chrome parity (`03`)

| ID | Repo | Title | 🔒 | Needs | Gate | Wave |
|---|---|---|---|---|---|---|
| B28 | lemma-browser | Toolbar and omnibox overlay | no | – | – | 8 |
| B29 | lemma-browser | Tab switcher: groups, search, swipe to close, inactive and pinned tabs, Private lock | no | – | – | 8 |
| B30 | lemma-browser | Menu sheet, long-press menus and the selection toolbar | no | B28 | – | 8 |
| B31 | lemma-browser | Page tools: Translate, Reader view, Listen, Zoom, Print/PDF, Add to Home screen, QR | no | B30 | D29, D30 | 9 |
| B32 | lemma-browser | Site information and permissions; Settings › Browser | no | B28 | – | 8 |
| B33 | lemma-browser | Library pages: Bookmarks, Reading list, History, Delete browsing data, Downloads | no | – | – | 8 |
| B40 | lemma-browser | The v8 look for the existing browser surfaces: tokens (`LemmaTokens.kt`), Drive band, approval and payment sheets, memories, fullscreen, PiP and Send to devices (`10`) | **yes** | – | – | 8 |

### 2.3 Browsing with Claude (`04`)

| ID | Repo | Title | 🔒 | Needs | Gate | Wave |
|---|---|---|---|---|---|---|
| OS-L46 | lemma | Co-browsing contracts and MCP: view steps, owner captures, media info, hand-off turns | **yes** | – | – | 8 |
| B34 | lemma-browser | The Companion: Ask sheet and side panel with Live and Hand-off modes | **yes** | B30 (OS-L46 contract: stacked) | – | 8 |
| B35 | lemma-browser | Draw to ask and Claude's marks on the page | **yes** | B34 | – | 8 |
| B36 | lemma-browser | Save options for media and Save this moment | **yes** | B30 | D32 | 9 |
| B37 | lemma-browser | Where is this image from? (provenance helper) | **yes** | B30 | D31 | 9 |
| OS-L47 | lemma | Research runs: tables, MCP ops and the report in the Reader | no | – | D34 | 9 |
| B38 | lemma-browser | Research run view: tab group, progress card and sources | no | B29 (OS-L47 contract: stacked) | D34 | 9 |

OS-L46 also lists captures in **What Claude saw** (core `src/features/security/WhatItSaw.tsx`), with a thumbnail, Pin and Delete for each. This is the owner's view of every capture sent (`04` §2.4).

### 2.4 Mini browser and pop-outs (`05`)

| ID | Repo | Title | 🔒 | Needs | Gate | Wave | Flag |
|---|---|---|---|---|---|---|---|
| B39 | lemma-browser | Mini browser view kit: states, moving tabs between views, Watch pause rules | no | B28 | D33 | 9 | – |
| A24 | lemma-android | Mini browser in the Lemma app: window, dock, bubble and bridge | no | B39 | D33 | 9 | – |
| OS-L48 | lemma | Mini browser in the workspace: Look it up, Check price, links, Send to tutor | no | (A24 contract: stacked) | D33 | 9 | `miniBrowser` |
| OS-L49 | lemma | Website and iPad: Open beside and Pop out (Document Picture-in-Picture) | no | – | – | 8 | `popOut` |

None of these is 🔒, because no Drive or Private browsing runs in the mini window and no new permission is requested. Reviewers check that claim in B39 and A24.

### 2.5 Owner checks after merge (BETA-TESTS lines)

| Task | Owner phone check |
|---|---|
| B28 | Type a site and a search in the omnibox; swipe the address bar to switch tabs; pull to refresh |
| B29 | Make a group of three tabs, close one with a swipe and undo; lock Private tabs and reopen with fingerprint |
| B30 | Long-press a link › Open in mini browser (after B39) or new tab; select text › Make a card |
| B31 | Translate a Hindi page; open Reader view and Listen; save a page as PDF |
| B32 | Turn camera off for a site in Site information; change Address bar to Top |
| B33 | Delete the last hour of browsing; pause and resume a download |
| B40 | Start a Drive task; check the band and Stop; approve a step with the countdown; compare with the v8 images |
| B34 | Ask about a table with Hand-off, then attach Live and ask again |
| B35 | Circle a button and ask; ask Claude to show where, and clear the marks |
| B36 | Open an Internet Archive video › Save options › Save video file; a streaming site says why it can't |
| B37 | Ask where a news photo comes from |
| B38 | Run a Quick research and open the report in the Reader |
| A24 | Open a link from the tutor, dock it, type to the tutor, minimise to a bubble, restore |
| OS-L44 | Search "spent on food in November", "orchid", "/timer 25" |
| OS-L48 | Reader › select a word › Look up |
| OS-L49 | On a laptop, pop out the tutor and browse another site |

## 3. Order and parallelism

```
Wave 8 (no decision needed)
  lemma:          OS-L43 ─► OS-L44 ─► OS-L45        OS-L46 (🔒)        OS-L49
  lemma-browser:  B28 ─► B30 ─► B34 (🔒, vs OS-L46 fixtures) ─► B35 (🔒)
                  B28 ─► B32      B29      B33
  lemma-android:  B28 ─► A23
Wave 9 (after decisions)
  D29/D30 ─► B31      D32 ─► B36      D31 ─► B37
  D34 ─► OS-L47 ─► B38
  D33 ─► B39 ─► A24 ─► OS-L48 (stacked on the A24 contract)
  D27 ─► RC2    D28 ─► RC1
```

The 8 tasks that can start in parallel on day one are B28, B29, B33, OS-L43, OS-L46, OS-L49, and RC tasks that need no decision. That fits the 12-builder cap and the 20-open-PR limit.

## 4. Redesign candidates from the screen review (for Control's R tasks)

These come from `01-screen-review.md`, the per-area reviews and `10-v8-reference.md`. Each family's v8 image is the target, and the review lists its fixes. They are not browser work, and Control turns them into R tasks under REDESIGN-1.

| ID | Area | Change | Gate |
|---|---|---|---|
| RC0 | Foundation | The v8 visual foundation in core, because the current app still has the v7 look: tokens from `v8-reference/visual/*.css`, type scale, Quiet Grounds, the floating dock (Option A, or B after D28), and sheet and snackbar components. This comes first; every other RC builds on it. | – |
| RC1 | Navigation | The dock becomes Today · Study · Money · Browser · More, plus Capture (Option B), with Browser opening the last tab | D28 |
| RC2 | Today | A full-width Lemma bar, and a **Needs you** list (approvals waiting, reviews due, bills, research done) above the calm overview | D27 |
| RC3 | Money | One review sheet (Approve · Edit · Reject with Undo) merging Inbox and To check; Overview and Forecast merged into an answer-first screen with a Balance · Reserve · Safe-to-spend strip; a fast Log sheet | – |
| RC4 | Money | Entries as a dense list with natural-language search (shares the OS-L44 parser); **Check price** on wishlist, decisions, shopping list and Kite basket (needs OS-L48) | OS-L48 for Check price |
| RC5 | Reader | Selection toolbar plus a half-height Ask sheet; answers pinned as margin notes; chrome that collapses on scroll (about 300 px back); real Contents, Marks and Find | – |
| RC6 | Settings | Settings search and a Safety check card; one shared consent component (scope, duration, what it can't do, revoke); Security as the single grants console; auto-save with Undo; Appearance expanded | – |
| RC7 | Life and mail | Swipe Done and Snooze on mail and activity; prefilled task and calendar actions with Undo; skeleton loading | – |
| RC8 | All non-frozen screens | 48 px targets, dock-overlap fixes, removal of preview and sample scaffolding and alias pages, immediate toggles (the cross-cutting items in `01` §2) | – |

## 5. Risks and how the plan handles them

| Risk | Handling |
|---|---|
| A live chat cannot stay attached for long (chat turn limits) | The Companion has an explicit Hand-off mode and shows the true state. The Live mode resumes with "keep watching". |
| GeckoView API gaps (cookie and cache clearing by time range; translation availability by version) | Designed to the engine: "All time only" rows; Translate hidden when the engine reports no support |
| New dependencies need verification metadata (A6, A7, AF1 and BF1 all hit this) | Each spec pre-names the artefacts and their transitive dependencies. They are gated behind D29 and D30. |
| Screenshots in captures could leak secrets | On-phone blurring of classified fields before encoding; never-ask sites can't be captured; tests S-4 and S-5 |
| Annotation could be abused to mislead (fake buttons) | Marks are plain text, never clickable, never over Lemma surfaces or the site chip, always with a visible Clear chip; test S-6 |
| Search index triggers on hot tables | Light trigger functions (one upsert), a batched backfill, and a perf check in the spec's Tests line |

## 6. Ideas parked for a later decision (not planned)

- **Lemma for Chrome:** a desktop extension with a side panel (Companion, Draw to ask, Lemma bar on any site). It needs a new repository and its own review.
- **On-device summaries** with Android's on-device model APIs (no chat needed for short summaries). It is device-limited and adds a dependency.
- **Long screenshots,** a home-screen search widget, history sync, and an extensions store (plan 05 skips add-ons).
