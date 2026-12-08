# 07 · Architecture, contracts and data

**Lemma v9 plan · 8 December 2026.** This document says how the v9 features fit the existing system, and what each repository adds. Names follow the current code: `src/platform/bridge.ts`, `port.ts`, `supabase/functions/mcp/*`, `contracts/v1` and `contracts/v2`, lemma-browser modules, and lemma-android hosts. Where an assumption needs checking by the builder, it is marked **Check**.

## 1. The pieces

```
 Claude chat (your Claude app) ──MCP──► Supabase Edge  /mcp/life  (browser_read · browser_act · research · lookup …)
                                          │ audit rows, grants, tables (owner RLS)
                                          ▼
                     device relay (life-device-edge, FCM) ◄──────────────► lemma-android
                                                                            ├─ MainActivity: Capacitor WebView (core web app)
                                                                            │    └─ MiniBrowserLayer (A24) ─ GeckoView ─┐
                                                                            ├─ BrowserActivity (A7): full browser ──────┤ same process,
                                                                            │    Companion · marks · tools (lemma-browser) │ same GeckoRuntime,
                                                                            ├─ PrivateTabsActivity  (:lemma_private)      │ Personal sessions
                                                                            └─ GuardedDriveActivity (:lemma_drive)        ┘ move between views
 core web app (React) ◄── PlatformPort / LemmaLifePlugin bridge ──► android host
   Lemma bar (OS-L44/45) · mini browser adapters (OS-L48) · pop-out (OS-L49) · research pages (OS-L47)
```

- **Personal browsing** runs in the main app process (lemma-browser `BrowserRuntime`). So the mini browser (A24, B39), the full browser and the Lemma bar's local search all share one runtime and one Room database.
- **Private, Drive and recipe lookups** keep their own processes. Nothing in v9 moves them.
- **Claude never talks to the phone directly.** Every request goes through `/mcp/life`, where grants are checked in the same transaction and an audit row is written before results reach the chat. Commands to the phone go through the device relay (20 s and 25 s waits, existing).

## 2. Contracts (v2 extensions, `contracts/v2/*.schema.json`, fixtures, manifest)

All new schemas are added to `contracts/manifest.json` as protocolVersion 2 extensions and generated into `src/contracts/index.ts` (`npm run contracts:gen`). Kotlin classes are a build artefact for lemma-browser and lemma-android. Owner: **OS-L46**, except the research schema in **OS-L47**.

### 2.1 `browser-view-step.schema.json` (view class: changes what you see, never the page)

```jsonc
{ "oneOf": [
  { "kind": "say", "text": "≤ 4000 chars", "refs": [{ "n": 1, "element_id": "pm:…", "quote": "≤ 200" }] },
  { "kind": "annotate", "marks": [ /* 1–12 */
      { "type": "box|underline|arrow|pin|label",
        "target": { "element_id": "pm:…" } /* or */ { "capture_id": "uuid", "rect": { "x":0,"y":0,"w":0,"h":0 } },
        "n": 1, "label": "plain text ≤ 80" } ] },
  { "kind": "clear_marks" },
  { "kind": "highlight|dim|hide", "element_ids": ["pm:…"] /* ≤ 50 */, "reason": "≤ 80" },
  { "kind": "scroll_to", "element_id": "pm:…" }
]}
```

Fixtures must include these invalid cases:
- a label over 80 characters
- 13 marks
- a URL or markup in a label
- a mark targeting a secure field (rejected by the phone, with result `refused:secure_field`)
- `annotate` sent to a Lookup session

### 2.2 `owner-capture.schema.json` (what you chose to share)

```jsonc
{ "capture_id": "uuid", "session_id": "uuid", "tab_ref": "opaque",
  "kind": "selection|element|image|video_moment|area|page|file",
  "url": "https://…", "title": "≤ 300", "created_at": "iso", "expires_at": "iso (+24 h unless pinned)",
  "text": "≤ 8000", "outline": "cleaned HTML ≤ 16 KB (allowlist below)", "element_ids": ["pm:…"],
  "image": { "blob": "storage path", "mime": "image/jpeg|image/png", "width": "≤ 1600", "height": "≤ 1600", "bytes": "≤ 1048576",
             "redactions": [{ "rect": {…}, "reason": "password|otp|pin|card|payment" }] },
  "video": { "time_s": 751, "duration_s": 3120, "captions": [{ "t": 740, "text": "…" }] /* ≤ 60 lines */ },
  "strokes": { "count": 3, "labels": ["this one?"] },
  "private": false }
```

**Outline allowlist:** `h1–h6, p, ul, ol, li, table, thead, tbody, tr, th, td, a[href], code, pre, figure, figcaption, img[alt]`, and text. Everything else is dropped:
- attributes other than those listed
- scripts and styles
- event handlers
- hidden elements
- form controls (labels are kept)

Sanitising happens on the phone (the existing `sanitiser` module). The server validates the result again.

### 2.3 `media-info.schema.json`

```jsonc
{ "media": [{ "element_id": "pm:…", "kind": "video|audio", "title": "…", "duration_s": 3120, "current_s": 751,
  "source": "direct|stream|protected|unknown",
  "site_download_links": [{ "element_id": "pm:…", "text": "Download MP4" }],
  "licence": { "kind": "cc|public_domain|archive_host|none", "label": "CC BY 4.0", "url": "…" },
  "captions": [{ "lang": "en", "kind": "captions|subtitles" }], "app_link": true }] }
```

- A direct media URL is never sent to the chat. Saving is a phone action, gated by the `media.save` rule (B36).
- The chat only learns `source` and the options.

### 2.4 `handoff-turn.schema.json`

```jsonc
{ "code": "QX7-K2P", "question": "≤ 2000", "capture_ids": ["uuid"], "url": "…", "title": "…",
  "state": "open|claimed|answered|expired", "expires_at": "iso (+15 min)" }
```

- The code is a lookup key, not a credential. Only an MCP call authenticated as the owner, with a grant, can read the turn.
- Codes are single use, rate limited and stored hashed (pattern of `browser_attach_codes`).

### 2.5 `research-run.schema.json` (OS-L47)

```jsonc
{ "run_id": "uuid", "question": "≤ 1000", "sub_questions": ["≤ 300"], "depth": "quick|standard|deep",
  "budget": { "pages": 10|30|80, "minutes": 5|15|45 }, "prefer": ["origin"], "avoid": ["origin"], "visible": true,
  "state": "planned|running|paused|stopped|done|failed",
  "sources": [{ "url": "…", "title": "…", "used_for": "≤ 120", "status": "read|skipped|quarantined", "quotes": [{ "text": "≤ 500", "fragment": "#:~:text=…" }] }],
  "report": { "reader_ref": "…", "format": "markdown" } }
```

## 3. MCP: `/mcp/life` changes

The tools/list stays within its 8,000-character budget (test). New text is compact and states the boundaries.

| Tool | Change | Task |
|---|---|---|
| `browser_act` | Accepts the view steps of §2.1 in **attached Watch or Live sessions**, at most 5 steps per call (as now). The rule engine classifies them `view` (no approval). The steps are audited. Rejected in Lookups and in Drive approval waits. | OS-L46 |
| `browser_read` | New ops: `capture` {capture_id}, which returns the capture JSON plus an MCP **image** content item (JPEG, ≤ 1 MB) when present; `captures` {since?}, a list without images; `turn` {code}, the hand-off question and its capture list, marking the turn claimed; `media_info` {tab?}. Each read writes the audit row first ("audit before result"). | OS-L46 |
| `research` (new tool) or `lookup` ops | `start`, `plan`, `status`, `add_source`, `note`, `report`, `finish`, `stop`. Lookups are read-only in `ai:public` within the run's budget. `report` writes Markdown to the Reader (§4.3). | OS-L47 |
| Descriptions | The media boundary ("never save streams or protected media; suggest legitimate options only") and the people boundary ("never identify people by face; quote sources only; no personal profiles") are stated in the tool descriptions and the connector instructions. | OS-L46, OS-L47 |

**Image content.** The current tools return JSON text. OS-L46 adds MCP `image` content items, base64 JPEG, to `browser_read op=capture` only. **Check:** the MCP SDK version used by `life-edge.ts` supports image content in tool results; if not, return a short-lived signed URL as a fallback.

## 4. Data (additive migrations; owner RLS; writes revoked from `anon, authenticated` where browsers must not write)

### 4.1 OS-L46: captures and hand-off turns

- **`life_owner_captures`**
  - Columns: `id uuid pk`, `owner_id`, `session_id`, `kind`, `url`, `title`, `text`, `outline`, `meta jsonb` (≤ 8 KB: element ids, video time, stroke labels, redaction rects), `image_path` (storage object), `pinned bool default false`, `created_at`, `expires_at`.
  - Owner select policy. Inserts come from the phone path (device-signed endpoint). Revoke writes from `anon, authenticated`.
- **Storage bucket `owner-captures`** (private). A pg_cron job, created in the same migration, deletes expired, unpinned captures and their objects every hour. This deletes rows of the new table only.
- **`browser_handoff_turns`**
  - Columns: `id`, `owner_id`, `code_hash`, `question`, `capture_ids uuid[]`, `url`, `title`, `state`, `expires_at`, `claimed_at`, `answered_at`.
  - Revoke writes. Created through a security-definer function called by the phone path.
- **Site rule action `media.save`.** **Check:** whether `life_site_rules` constrains action names in SQL. If it does, the change needs an Owner `rules:` PR, because altering a constraint is not additive. If validation is only in the JSON schema (`rules/site-rules.schema.json`, contracts `site-rule`), add the value there (v2 extension).

### 4.2 OS-L43: search

- `search_documents`, its triggers, the backfill and `search_everything`, exactly as `06` §5.
- Tests (SQL, PGlite harness): RLS isolation between two owners; prefix search; deleting a source row deletes its document; the backfill is idempotent; a timing smoke test of `search_everything` on 50,000 rows, recorded in perf-report and not blocking.

### 4.3 OS-L47: research

- **`life_research_runs`:** `id`, `owner_id`, `question`, `sub_questions jsonb`, `depth`, `budget jsonb`, `prefer text[]`, `avoid text[]`, `visible`, `state`, `report_md`, `reader_ref`, `created_at`, `updated_at`.
- **`life_research_sources`:** `id`, `run_id`, `url`, `title`, `used_for`, `status`, `quotes jsonb`, `fetched_at`.
- Revoke writes from `anon, authenticated`. Writes come through the MCP tool (service role, provenance settings per bug #1051).
- **The report in the Reader:** a Markdown document on a "Research" shelf. **Check:** whether `reader-import` accepts Markdown. If not, OS-L47 adds a Markdown importer inside `supabase/functions/reader-import/**` that splits by headings into `reader_sections`.

## 5. Phone: lemma-browser modules (no flags; canary)

| Module (proposed path) | Contents | Task |
|---|---|---|
| `browser-shell/omnibox/**` | Toolbar, omnibox overlay, suggestion providers interface (`SuggestionProvider` for history, bookmarks, tabs, clipboard, search engine, Lemma host provider), gestures | B28 |
| `browser-shell/tabs/**` | Switcher, groups (Room tables, additive), inactive and pinned tabs, recently closed, Private lock (androidx.biometric, approved A18) | B29 |
| `browser-shell/menu/**` | Menu sheet, context menus (`ContentDelegate.onContextMenu`), selection actions (`SelectionActionDelegate`), host hooks `MakeCard`, `Highlight` and `SaveToLemma` (via the bridge to core) | B30 |
| `browser-shell/pagetools/**` | Translate (GeckoView Translations), Reader view (`feature-readerview`), Listen (Android `TextToSpeech`), zoom, print and PDF (`saveAsPdf`, `PrintDelegate`), Add to Home screen (`feature-pwa`), QR (ZXing) | B31 |
| `browser-shell/siteinfo/**`, `browser-shell/settings/**` | Site information sheet; native Settings › Browser | B32 |
| `browser-shell/library/**` | Bookmarks (import and export of the HTML format), history topics, Delete browsing data (`StorageController.clearData` / `clearDataFromHost`), downloads UI | B33 |
| `browser-shell/companion/**` | Companion sheet and panel, captures (`GeckoView.capturePixels` plus redaction from page-map rects), hand-off and live state, the share-target entry | B34 |
| `browser-shell/marks/**` | Draw overlay (Canvas), marks layer (native view above GeckoView, anchored by page-map element rects; re-anchors on scroll and layout) | B35 |
| `browser-shell/media/**` | `media_info` step, Save options sheet, captions to text, Save this moment | B36 |
| `browser-shell/provenance/**` | Image search by URL, upload consent, EXIF reader with GPS stripped, result card | B37 |
| `browser-shell/research/**` | Research tab group, progress card, sources list | B38 |
| `browser-shell/mini/**` | `MiniBrowserView`, `MiniBrowserController` (states, session transfer, Watch pause rules) | B39 |
| `guard-extension/pagemap/**` | **Check:** page-map elements include bounding rects (BF2). If not, B34 adds rects (read-only). | B34 |
| `rules/**` | `media.save` action and defaults | B36 |

No module injects scripts or CSS that change the DOM. Element picking and marks use page-map rects and native drawing.

## 6. Host bridge: lemma-android (A24, A23) and core adapters

| Method or event | Direction | Purpose | Task |
|---|---|---|---|
| `browserPeek({url, mode, from})` | web → native | Open the mini browser (float, dock, bubble or full) | A24 |
| `browserPeekSet({mode, size?})`, `browserPeekClose()` | web → native | Change state or close | A24 |
| `browserPeekState` | native → web (event) | `{mode, tabId, title, url, loading, claude}` for chips and layout | A24 |
| `browserPeekContext()` | web → native | Title, URL and selection, only after you tap Send to tutor or Send to notes | A24 |
| `browserSearchLocal({q, limit})` | web → native | Tabs, bookmarks and history from Room. Personal only. | A23 |
| `browserSuggest({q})` | web → native | Search-engine suggestions, fetched natively; obeys the setting and the secret filter | A23 |
| `browserSettingsOpen()` | web → native | Opens native Settings › Browser | A23 |
| `browserOpenTab({url, background?})` | web → native | Opens a full-browser tab (existing `browserOpen`, plus a background option) | A23 |
| Share target "Ask Claude" | Android intent | `ACTION_SEND` with text or images from any app opens the Companion in Hand-off with the attachment (re-encoded, EXIF stripped) | A23 |
| Launcher shortcut "Search Lemma" | Android | Opens the Lemma bar | A23 |

- Each bridge task increments `bridgeVersion` and adds contract fixtures (A9 pattern).
- Core feature-detects with `platformPort.life.supports('browserPeek')` and falls back to `openBrowser(url)`.
- Android picks up core web changes only after Control moves the web pin (A3).

## 7. Core web (lemma)

| Area | Paths (proposed) | Flag | Task |
|---|---|---|---|
| Lemma bar | `src/features/search/**`, `src/app/v7/SearchSheet.tsx` (switches to the bar when the flag is on), `searchModel.ts`, `moneySearch.ts` (intent parser), `src/platform/bridge.ts` / `port.ts` (A23 methods) | `universalSearch` | OS-L44, OS-L45 |
| Mini browser adapters | `src/features/mini/**`, `src/platform/*`, Tutor, Reader and Money link sites, `V7Shell.tsx` `openWorkspaceBrowserLink` | `miniBrowser` | OS-L48 |
| Pop-out | `src/features/popout/**` (Document Picture-in-Picture with a popup fallback), Tutor, Note, Timer and Reader Ask entry points | `popOut` | OS-L49 |
| Research pages | `src/features/research/**` (Life › Research list, run page, Needs-you item), Reader shelf | `researchRuns` | OS-L47 |

Each new flag is added to `FLAG_DEFAULTS` as `false` and to `betaDefaults` as `true`, and is covered in `tests/unit/flags.test.ts`.

## 8. Three flows, step by step

**A. Ask with a drawing (Hand-off).**
1. You draw and tap Ask.
2. The phone captures and redacts the area.
3. The phone uploads the capture through the device-signed path, which creates the `life_owner_captures` row and its object.
4. The phone creates the hand-off turn and gets the code.
5. Android opens your chat app with "Answer my Lemma browser question: QX7-K2P".
6. Claude calls `browser_read op=turn`. The audit row is written, and Claude gets the question and capture ids.
7. Claude calls `browser_read op=capture`, writes the audit row, and receives the image content.
8. Claude answers in the chat and optionally calls `browser_act say` and `annotate`.
9. The phone shows the answer and the marks.

**B. Live marks.** The chat is attached (existing `attach` code). You ask in the Companion, which creates an `owner_message` event with the capture ids. The chat's `browser_read next` returns it. The chat replies with `say` and `annotate`. The phone validates each mark (target exists, not a secure field, at most 12) and draws it.

**C. Lemma bar query.**
1. Keystroke.
2. Intent detection (client).
3. Parallel providers: Money (client), `search_everything` (RPC), `browserSearchLocal` and `browserSuggest` (bridge, phone only).
4. Merge, keeping rows stable under your finger.
5. Render groups.
6. Enter opens the result. Web results open in the mini browser or the full browser by your setting.
