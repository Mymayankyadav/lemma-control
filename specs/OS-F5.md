# OS-F5 · The Lemma bar: search index, one search, and the phone's browser results

Repo: `lemma` · Lane: roadmap · 🔒 needs two approvals: no

## Current state

Not started. A bundle (Control, 8 Dec 2026, Beta 2): it replaces one PR per member. Published from the v9 plan (lemma-control `plan/v9/06-lemma-bar.md`; images on branch `assets-v9`). Mayank approved D27 (the Lemma bar on Today) on 8 Dec 2026.

## What this task is

One builder builds every member below in this one PR, in this order, with no merge between them. The PR is titled `OS-F5 The Lemma bar: search index, one search, and the phone's browser results` and its body starts with `Task: OS-F5 · Agent: <your name>`. Never open a PR for a single member: `scope` and the gate know the members only through OS-F5.

1. OS-L43 · Search index and `search_everything`: https://github.com/Mymayankyadav/lemma-control/blob/main/specs/OS-L43.md
2. OS-L44 · The Lemma bar: one search for Lemma, Money, the web and commands: https://github.com/Mymayankyadav/lemma-control/blob/main/specs/OS-L44.md
3. OS-L45 · Lemma bar on the phone: tabs, bookmarks, history and web suggestions: https://github.com/Mymayankyadav/lemma-control/blob/main/specs/OS-L45.md

Needs (from outside the bundle): none (A23 is a contract the OS-L45 member builds against; see Order).

## Done

Done = every member's Done, Tests and Not lines, exactly as each member spec states them (copied below; the member spec wins if they differ). A missing member Done line or test blocks the whole bundle, as for any task (RULES.md row 4).

Paths: this PR may change the union of the members' Scopes, plus `docs/current/<member>.md` for each member and `docs/current/OS-F5.md`. `scope` and the gate enforce exactly that union (board/tasks.json).

Order: OS-L43 (the `search_documents` index and `search_everything`: an additive migration that deploys to production, so it gets extra scrutiny), OS-L44 (the Lemma bar behind the new flag `universalSearch`, on OS-L43's RPC), then OS-L45 (the phone's providers on the bridge methods from A23). A23 is built in parallel in lemma-android: build OS-L45 against specs/A23.md and A23's PR and fixtures, keep the bridge calls in one small adapter file, and list in the PR body (`Built against:`) the A23 PR head you used; a continuation only updates the adapter when A23 merges. Reviewers: an unmerged A23 is not a finding.

## How to build a bundle

- One commit or more per member, each message starting with the member ID (for example `OS-L43: …`), so reviewers can follow the parts. Every commit carries `Agent: <your name>`.
- The PR body has one section per member: how each Done line is met and which tests prove it.
- Write one `docs/current/<member>.md` note per member that changes what exists.
- New features stay behind their flags in the default-off state (Build stage), exactly as each member spec names them, and each new flag is `true` in `betaDefaults` in `src/flags.ts` so beta testing devices see it (DECISIONS.md BETA-FLAGS).
- Post Ready only when every member is complete. If your session ends first: push, and write the hand-off note naming the members that are complete and the next one to build; the continuation finishes the rest in this same PR.
- Reviewers: review against every member spec and REVIEW.md. A blocking finding in any member is a blocking finding for the bundle.

## Members

### OS-L43 · Search index and `search_everything`

Done =
- One additive migration `supabase/migrations/<timestamp>_search_01_index.sql` creates `search_documents` as in 06 §5: `id`, `owner_id`, `kind`, `ref_id`, `title`, `body` (at most 2,000 characters), `url`, `host`, `subject_id`, `updated_at`, and a generated `tsv` (`setweight(to_tsvector('simple', title), 'A') || setweight(to_tsvector('simple', body), 'B')`). Indexes: GIN on `tsv`; btree on `(owner_id, kind, updated_at desc)`; unique on `(kind, ref_id)`.
- Owner-only RLS select policy. The migration revokes `insert, update, delete, truncate` on the table from `anon, authenticated` explicitly (bug #1094).
- Kinds: `card`, `concept`, `note`, `source`, `book`, `book_section` (headings only), `task`, `calendar_block`, `deadline`, `project`, `memory`, `collection`, `collection_row` (with `url`), `capture`, `activity`, `mail` (subject and snippet only, as indexed today), `proposal`, `pinned_answer`, `research_report`. Money, browser history, bookmarks and page text of visited sites are not indexed.
- One `security definer` trigger function (fixed `search_path`, execute revoked from `public, anon, authenticated` in the same migration) upserts or deletes the matching row after insert, update or delete on each source table. Triggers are new and additive; no existing row changes. Each trigger does one upsert and nothing else.
- A one-time backfill inserts documents for existing items in batches, and is idempotent (a second run changes nothing).
- RPC `search_everything(q text, kinds text[] default null, lim int default 40)`: security invoker, reads only through RLS, execute granted to `authenticated` only. The query is split on whitespace, each word is quoted safely, and the last word gets `:*`. Ranked by `ts_rank_cd` with title weight plus a recency term. Returns `kind, ref_id, title, snippet (ts_headline), url, host, updated_at, score`.
- A typed client wrapper `src/data/search/searchEverything.ts` for OS-L44, with a demo/offline adapter returning no rows.
- No flag in this task: the flag `universalSearch` is added by OS-L44. Nothing in the app calls the RPC before then.
- No MCP, contract or bridge change; `tools/list` is untouched.

Tests: SQL on the PGlite harness (`tests/mcp/sql/search-index.mjs`) and `supabase/tests/search_01_index.sql`: RLS isolation between two owners, anonymous call fails, an insert from `authenticated` fails (S-14); prefix search on the last word; deleting a source row deletes its document; the backfill is idempotent; hostile query text (quotes, `&`, `:`, `|`, empty) never errors. A timing smoke test of `search_everything` on 50,000 rows is recorded in perf-report and does not block (06 and 07 §4.2). Unit test of the client wrapper.

Paths (member Scope): supabase/migrations/*_search_01_index*.sql, src/data/search/**, docs/v6/capability-registry/**, tests, supabase/tests/search_01_index.sql, docs/current/OS-L43.md.

Not: the Lemma bar UI and flag (OS-L44); phone providers (OS-L45); semantic matches with `gte-small` (later, not in v9's first wave); bookmark sync (D35).

The member spec has the background, Control notes and checks: read specs/OS-L43.md.

### OS-L44 · The Lemma bar: one search for Lemma, Money, the web and commands

Done =
- Behind the new flag `universalSearch`: add it to `FLAG_DEFAULTS` as `false` with a doc comment naming OS-L44, and `true` in `betaDefaults`; extend `tests/unit/flags.test.ts`. With the flag off, `SearchSheet.tsx` behaves exactly as today.
- With the flag on, the sheet opens as the Lemma bar through the same `v7:search` event and Ctrl/Cmd+K: full screen on phones, a centred 640 px panel on wide screens. It keeps combobox and listbox semantics; each group is announced with its count and the answer card is read first.
- Engine in `src/features/search/**`: intent detection (URL, maths, money, command, scope prefix such as `@tabs`), providers in parallel with the budgets of 06 §4, merge and rank (intent rows fixed at the top; +0.3 exact title match; recency up to +0.1 over 30 days; up to +0.15 for items opened from the bar before, device-local), groups ordered by best row, Ask always last. Late rows are added below the visible ones until the next keystroke ("stable results").
- Providers in this task: Go to (OS-L39's rule, kept), Commands (`/task`, `/note`, `/timer`, `/log`, `/review`, `/read`, `/settings …`, each with a preview and Undo), Answers (arithmetic, percentages, units, dates and durations, using the existing safe maths parser, no `eval`), Money (client only, from the Money snapshot via `moneySearchItems` plus a new deterministic intent parser as in 06 §4; masked when amounts are hidden; never sent to the server), Lemma (`search_everything` from OS-L43, 250 ms budget, results stream in), Search the web, Ask (existing `chatLink`; sends only the query), Recents and Pinned (device-local, long-press to pin).
- Rows are 56 px with groups of at most 4 and "Show all N". Keyboard: arrows, Enter, Alt+Enter (web or saved link, falls back to the normal open until OS-L48), Ctrl+Enter searches the web, Tab between scope chips, Esc closes. The action key says Go or Search.
- Empty state: recents, pinned, one true suggestion line, and the hint line.
- Money routes keep `[data-money-search]` scoped behaviour, now with answers; clearing the chip searches everything.
- Settings › Privacy gets Clear search history (recents, pins and open counts).
- Queries are not stored on the server (S-14).

Tests: unit tests for intent detection, the Money parser (spend by category, payee, period; balance; bills; last payment; "can I afford"), the answers parser, ranking and the stable-results rule, flag off/on, and privacy (no query leaves the device for Money; extend `tests/unit/v7/search-privacy.test.tsx`). Extend `tests/unit/v7/search-browser.test.tsx`. Playwright at 390x844 and 1180x820 for open, type, group, Esc, Back restores the query. Screenshot tests in both themes.

Paths (member Scope): src/features/search/**, src/app/v7/SearchSheet.tsx, src/app/v7/searchModel.ts, src/app/v7/moneySearch.ts, src/app/v7/searchIcons.ts, src/app/v7/V7Shell.tsx, src/features/settings/**, src/flags.ts, tests, docs/current/OS-L44.md.

Not: the index and RPC (OS-L43); phone tabs, bookmarks, history and web suggestions (OS-L45); the mini browser behind Alt+Enter (OS-L48); `/research` (OS-L47); the Today bar and the Needs-you list (RC2, D27); the Reader's scoped chip.

The member spec has the background, Control notes and checks: read specs/OS-L44.md.

### OS-L45 · Lemma bar on the phone: tabs, bookmarks, history and web suggestions

Done =
- Behind `universalSearch` (added by OS-L44; no new flag): `src/platform/bridge.ts` and `port.ts` declare `browserSearchLocal({q, limit})`, `browserSuggest({q})`, `browserSettingsOpen()` and the background option of `browserOpenTab({url, background?})`, matching A23's contract fixtures. Each is feature-detected with `platformPort.life.supports(name)`; no call is made when absent. A bridge error or timeout drops that provider's rows silently.
- Browser provider: rows from `browserSearchLocal` (50 ms budget), grouped as Browser, with "Bookmark · on this phone" style secondary lines. Personal tabs, bookmarks and history only; Private is never searched or shown.
- Web suggestions provider: rows from `browserSuggest` (300 ms budget), shown only when the phone's setting Search suggestions is on (the native side obeys it). Core also does not call `browserSuggest` for text that looks like a secret (long digit runs, card or OTP patterns) and has unit tests for that filter.
- Scope chip `@tabs` and the Browser chip use `browserSearchLocal`. On the phone, web-first ranking applies for text that does not look like a Lemma item (06 §3: omnibox default scope). Saved links show bookmarks together with collection rows, captures and web activity as one group with where each was saved.
- A row or footer link "Search settings" calls `browserSettingsOpen()`.
- When the bridge lacks a method the bar shows exactly what OS-L44 shows. Opening a result uses `openBrowser(url)` (OS-L39) and `browserOpenTab` when present.
- No history or bookmark text is sent to the server. Nothing is stored beyond the existing device-local recents.

Tests: unit tests with a fake bridge for present, absent, error and slow providers; the secret filter; Private never requested; stable results when suggestions arrive late; flag off. Extend `tests/unit/platform/port.test.ts` and `tests/unit/platform/browser.test.ts`. A fixture test that parses A23's contract fixtures against the TypeScript types. Cite S-14 (no query on the server).

Paths (member Scope): src/features/search/**, src/platform/bridge.ts, src/platform/port.ts, src/platform/browser.ts, src/app/routes.tsx, tests, docs/current/OS-L45.md.

Not: the native methods, Settings › Browser and the Android shortcut (A23); the omnibox itself (B28); bookmark sync to Supabase (D35, later); the mini browser (OS-L48).

The member spec has the background, Control notes and checks: read specs/OS-L45.md.
