# `lemma` work items (OS-L)

Paste into `NEXT.md` with new N numbers; keep the OS-L id in the title.

## OS-L1 Contracts folder and generator

Stage: Foundations · Status: open · Needs: — · Assigned: —
Done = `contracts/` holds JSON Schemas for device commands and results, site recipes, site rules, browser steps and the eight life tools, each with valid and invalid fixtures. `contracts/generate.mjs` writes TypeScript types to `src/contracts/` and Kotlin data classes as a build artifact. Nothing in the app uses them yet.
Tests: tests/unit/contracts/*.test.ts: every valid fixture passes, every invalid one fails, generated TypeScript is up to date.
Scope: contracts/**, src/contracts/** (generated), tests/unit/contracts/**, a `contracts:gen` script in package.json, docs/current/OS-L1.md. Starting point: `templates/contracts/` in this plan.
Not: Runtime use, Supabase changes, Kotlin build wiring.

## OS-L2 Publish the web bundle, contracts and tokens as release assets (Owner `rules:` PR)

Stage: Foundations · Status: open · Needs: OS-L1, OS-L3 · Assigned: —
Done = A `publish-artifacts` workflow (nightly and on dispatch) builds `dist-android/lemma` with `vite build --mode android`, packs the contracts and `LemmaTokens.kt`, writes `SHA256SUMS`, attests build provenance and publishes release `web-YYYY.MM.DD`.
Tests: One dispatch run; `gh attestation verify` of an asset pasted in the PR; existing workflows unchanged.
Scope: .github/workflows/publish-artifacts.yml (from `templates/ci/lemma-publish-artifacts.yml`), scripts/release/pack-artifacts.mjs, docs/current/OS-L2.md.
Not: Android build, signing, Pages or Supabase workflows.

## OS-L3 Kotlin tokens and trust aliases

Stage: Foundations · Status: open · Needs: — · Assigned: —
Done = `scripts/tokens/kotlin.mjs` generates `LemmaTokens.kt` (every role for each theme family and mode, type scale, radii, spacing) from `src/ui/v7/design-tokens.json`. The token file gains role aliases `trust.ai`, `trust.ai-subtle`, `trust.yours`, `trust.yours-subtle`, `trust.blocked`, `trust.blocked-subtle` and `trust.external-chrome` that point at existing roles. No visible change.
Tests: tests/unit/look-0.test.ts gains the alias pairs for all families and high contrast; snapshot test of the generated Kotlin.
Scope: scripts/tokens/kotlin.mjs (from `templates/tokens/kotlin.mjs`), src/ui/v7/design-tokens.json (aliases only), tests, docs/current/OS-L3.md.
Not: New colours, CSS changes, Android code.

## OS-L4 PlatformPort in front of the native bridge

Stage: Foundations · Status: open · Needs: — · Assigned: —
Done = `src/platform/port.ts` defines `PlatformPort` with capability discovery. Existing Capacitor bridge calls (timer, reminders, share, calendar, push, Money intake) go through it with no change in behaviour; the web implementation answers "unsupported" for native-only capabilities.
Tests: Existing unit and e2e suites unchanged; tests/unit/platform/port.test.ts for discovery and unsupported paths.
Scope: src/platform/** (from `templates/contracts/platform-port.ts`), call sites that import the bridge directly, docs/current/OS-L4.md.
Not: New native methods, Android code.

## OS-L5 Remove APK signing from public CI (Owner `rules:` PR)

Stage: Foundations · Status: open · Needs: P2 (you installed the private release over the current app) · Assigned: —
Done = `android.yml` no longer signs or publishes; the keystore and password secrets are deleted from the repository settings; README's install section points to the private release instructions.
Tests: `android.yml` still builds a debug APK on pull requests; a unit test fails if any workflow references signing secrets.
Scope: .github/workflows/android.yml, tests/unit/ci/no-signing-secrets.test.ts, README install section, docs/current/OS-L5.md.
Not: Android source.

## OS-L6 Migration L1: life access tables 🔒

Stage: Life data · Status: open · Needs: N296 merged · Assigned: —
Done = `life_clients`, `life_grants`, `life_grant_uses`, `life_access_requests`, `life_policy` with owner RLS, revokes of browser writes, OAuth-client tokens refused, fixed scope list, expiry bounds, capability-registry entries, and `life_stop_all()`.
Tests: SQL on the Postgres 17 job: RLS per role, revokes, scope and expiry checks, `life_stop_all()` ends everything in one transaction.
Scope: supabase/migrations/*_life_01_access.sql (from `templates/sql/life_01_access.sql`), the registry JSON, supabase/tests/life_01_access.sql, docs/current/OS-L6.md.
Not: Edge Functions, UI.

## OS-L7 Migration L3: life data tables

Stage: Life data · Status: open · Needs: OS-L6 · Assigned: —
Done = `life_sources`, `life_sites`, `life_activity_items`, `life_mail_messages` with dedupe keys and expiry; `life_command` covers owner actions on them.
Tests: SQL: RLS; a notification and a mail about the same order merge by `dedupe_key`; command receipts.
Scope: migration, registry, supabase/tests/life_03_data.sql, docs/current/OS-L7.md.
Not: Sync jobs, UI.

## OS-L8 Migration L4: memories, life proposals, Inbox superset

Stage: Life data · Status: open · Needs: OS-L6 · Assigned: —
Done = `memories`, `life_proposals`, and `inbox_items_v` replaced by a compatible superset of study, money and life rows. The PR carries "Replaces view: inbox_items_v (compatible superset; reviewer verified)".
Tests: SQL: study and money rows unchanged in the view; existing Inbox e2e unchanged; life rows appear.
Scope: migration, registry, supabase/tests/life_04_memory_inbox.sql, Inbox adapter types, docs/current/OS-L8.md.
Not: Memory UI, embeddings.

## OS-L9 Migration L5 and the capture endpoint

Stage: Life data · Status: open · Needs: OS-L6 · Assigned: —
Done = `life_health_daily`, `life_usage_daily`, `life_capture_tokens`. Edge Function `capture` takes text, a URL or a file with a hashed per-device token and creates an Inbox capture item; Settings lists and revokes tokens; docs include the Apple Shortcut.
Tests: SQL; function tests for hashing, revocation and size limits; e2e for the Settings list.
Scope: migration, supabase/functions/capture/**, the Settings section, tests, docs/current/OS-L9.md, docs/guide shortcut page.
Not: Health or usage collection.

## OS-L10 Life hub behind `life`

Stage: Life data · Status: open · Needs: OS-L7, OS-L8 · Assigned: —
Done = Life hub with Activity · Mail · Money · Web · Memory, live and demo adapters, empty states and Needs-you items as in `13-screens.md` (2, 12, 15). The Money tab opens the existing Money screen.
Tests: e2e per tab with demo data; release-audit checks (320 px at 200 % text, contrast); adapter unit tests.
Scope: src/features/life/**, src/data/life/**, src/flags.ts (`life: false`), tests, docs/current/OS-L10.md.
Not: Navigation (OS-L13), MCP, Today.

## OS-L11 Today's Life card and `home_summary.life` (L6)

Stage: Life data · Status: open · Needs: OS-L10 · Assigned: —
Done = `home_summary` gains a `life` key (compatible replacement; Money's key kept). Today shows the Life card (at most four rows) when `life` is on. Money's row moves into it once both are released, never shown twice.
Tests: SQL: both keys survive; e2e: Today stays within 3 API requests and 1,500 DOM nodes with Life on; the card has at most four rows.
Scope: migration (function replacement), Today feature files, tests, docs/current/OS-L11.md.
Not: New data sources.

## OS-L12 `life-sync`: Gmail index, YouTube, arXiv, GitHub

Stage: Life data · Status: open · Needs: OS-L7, D8 · Assigned: —
Done = pg_cron Edge Function: Gmail `gmail.readonly` index rows (snippets of at most 200 characters with addresses and phone numbers redacted; seminars and deadlines extracted), YouTube public search cache, arXiv saved queries, GitHub activity; tokens in Vault; connect and disconnect in Settings › Integrations.
Tests: Recorded API fixtures; redaction tests; quota guard (YouTube's daily search limit).
Scope: supabase/functions/life-sync/**, integrations settings UI, tests, docs/current/OS-L12.md.
Not: Storing mail bodies, IMAP, Swiggy or Zomato.

## OS-L13 Navigation Option A and B behind `osNav`

Stage: Life data · Status: open · Needs: OS-L10, D2 · Assigned: —
Done = With `osNav` on: Today · Study · Calendar · Life · Progress (Study merges Paths and Review; Progress gains a Life segment); Option B selectable in Settings › Beta while testing; the side rail's Library gains Activity, Mail, Memory, Web and Security.
Tests: Release audit (exactly five main links); e2e navigation; geometry at 320, 700 and 1100 px.
Scope: shell navigation files, src/flags.ts (`osNav: false`), tests, docs/current/OS-L13.md.
Not: Screen redesigns.

## OS-L14 Security centre and What it saw

Stage: Life MCP · Status: open · Needs: OS-L6, OS-L16 · Assigned: —
Done = Settings › Connections and security: live session card, connections (revoke, suspend), entry points to site rules and Blocked for AI, What it saw (from `life_grant_uses`, later `life_browser_steps`), this phone, Stop all AI access behind the app lock; screenshots blocked on Android through `PlatformPort`.
Tests: e2e: Stop all from the iPad viewport ends grants (SQL assertion); a What it saw line for every call kind (U10).
Scope: src/features/security/**, tests, docs/current/OS-L14.md.
Not: Editing rules (OS-L19).

## OS-L15 OAuth consent page and Supabase's OAuth server 🔒

Stage: Life MCP · Status: open · Needs: OS-L6, D6 · Assigned: —
Done = `/oauth/consent` shows the authorization request, lets you choose standing scopes (sensitive ones off; `life.browser` on), writes `life_clients` and `life_grants`, and approves or denies through Supabase Auth's OAuth 2.1 server. Money can reuse it for D-MCP-1.
Tests: e2e with a test OAuth client (authorization code with PKCE); SQL: only fixed scopes written.
Scope: src/features/oauth-consent/**, configuration notes in docs/operations, tests, docs/current/OS-L15.md.
Not: MCP tools.

## OS-L16 Life MCP profile: read tools, propose, access 🔒

Stage: Life MCP · Status: open · Needs: OS-L15, OS-L7, OS-L8 · Assigned: —
Done = `/mcp/life` speaks MCP 2026-07-28 (stateless, `server/discover`, `ttlMs`, sorted tools) and 2025-11-25. Tools: `life_context`, `life_search`, `life_get`, `propose`, `access(status, stop)`. Tokens validated including `iss`; grants checked inside the serving transaction; one audit row per call.
Tests: tests/mcp/life: `tools/list` at most 8,000 characters, strict schemas, every error code, RLS refuses OAuth tokens on tables, audit before result.
Scope: supabase/functions/mcp/life-profile.ts and helpers, tests/mcp/life/**, docs/current/OS-L16.md, docs/guide connector setup (with the "Lemma Drive" project advice).
Not: `lookup`, browser tools.

## OS-L17 Migrations L2 and L8: devices, site rules, browser sessions 🔒

Stage: Drive · Status: open · Needs: OS-L6 · Assigned: —
Done = `life_device_keys`, `life_device_commands`, `life_device_results`, `life_site_groups`, `life_site_rules` (owner only, OAuth tokens refused), `life_browser_sessions`, `life_browser_events`, `life_browser_steps` with a check that no `order` or `payment` step can be `allowed`; purge jobs; `life_stop_all()` ends browser sessions.
Tests: SQL: RLS, the check constraint, purges, Stop.
Scope: migrations (from `templates/sql/life_08_browser.sql`), registry, supabase/tests/life_02_devices.sql and life_08_browser.sql, docs/current/OS-L17.md.
Not: Edge Function code.

## OS-L18 `browser_read`, `browser_act` and Drive requests 🔒

Stage: Drive · Status: open · Needs: OS-L16, OS-L17, B14 on canary · Assigned: —
Done = `browser_read` (attach, next, snapshot, tabs, history) and `browser_act` (up to five steps) relay through device commands with 20 s and 25 s waits. `access(request, drive|watch)` creates a request and sends FCM `drive_request`. Attach codes are single-use and expire after 5 minutes. Step budgets. Audit rows written in the releasing transaction.
Tests: tests/mcp with a fake phone: `done`, `refused`, `waiting_for_owner`, `handed_over`, `paused`, `stale_ref`; attach expiry and reuse; Stop mid-session.
Scope: supabase/functions/mcp/browser-*.ts, the push function's message kinds, tests, docs/current/OS-L18.md. Schemas from `templates/contracts/life-tools.schema.json`.
Not: Rule decisions (the phone makes them).

## OS-L19 Site rules editor 🔒

Stage: Drive · Status: open · Needs: OS-L17, A9 · Assigned: —
Done = Settings › Connections and security › Site rules: groups, sites, a decision per class with the four-way control, fixed rows locked, Rules for this session. On Android, loosening goes through `rulesSet` (fingerprint, signed on the phone); on the website and iPad, looser options are disabled.
Tests: e2e on web (tighten only); Android bridge mock (loosen calls `rulesSet`); SQL: web-made rows are flagged unsigned.
Scope: src/features/security/rules/**, tests, docs/current/OS-L19.md.
Not: The rule engine (B11).

## OS-L20 Migration L9, collections and memory categories

Stage: Drive · Status: open · Needs: OS-L8, OS-L17 · Assigned: —
Done = `life_collections`, `life_collection_rows`, `memory_categories`, `memories.category_id`; `collection` proposals in the Inbox; Life › Web lists collections with CSV export; Life › Memory groups by category with "Chats can read this".
Tests: SQL; e2e for saving a collection and turning a category's AI access off; `life_search(category)` respects it.
Scope: migration, src/features/life/web/**, src/features/life/memory/**, the MCP search filter, tests, docs/current/OS-L20.md.
Not: Memory signals on the phone (B21).

## OS-L21 `lookup` and lookup windows

Stage: Unattended · Status: open · Needs: OS-L18, A11 · Assigned: —
Done = MCP `lookup` with sources from `access(status)`; `access(request, lookup)`; approvals through FCM; task handles for slow lookups; budgets.
Tests: tests/mcp with a fake phone: approval timeout, unknown recipe, untrusted envelope present.
Scope: supabase/functions/mcp/lookup.ts, tests, docs/current/OS-L21.md.
Not: Recipes (`lemma-private`).

## OS-L22 Swiggy and Zomato read-only proxy (only if O4 says yes)

Stage: Unattended · Status: blocked · Needs: O4 · Assigned: —
Done = `life-sync` connects as an MCP client, compares `tools/list` with an allowlist of read tools by exact name and schema, refuses anything else, and turns results into `lookup` items.
Tests: Recorded tool lists (a changed tool is refused); result normalisation.
Scope: supabase/functions/life-sync/mcp-proxy/**, tests, docs/current/OS-L22.md.
Not: Cart or order tools, ever.

## OS-L23 Embeddings and blended memory search (L7)

Stage: Memory · Status: open · Needs: OS-L8 · Assigned: —
Done = pgvector column and index on memories; a database webhook calls an Edge Function using Supabase's built-in `gte-small`; `life_search(kinds: memory)` blends text rank and similarity.
Tests: Function test with fixed vectors; ranking test.
Scope: migration, supabase/functions/embed/**, the search query, tests, docs/current/OS-L23.md.
Not: Mail bodies.

## OS-L24 Morning brief and weekly review

Stage: Memory · Status: open · Needs: OS-L11, OS-L12 · Assigned: —
Done = A Today sheet and a weekly page that combine study progress, calendar, deliveries, seminars, sleep and screen time against study, computed by rules (no server model); a chat can write the narrative from `life_context`.
Tests: e2e with demo data; rule unit tests.
Scope: src/features/life/brief/**, src/flags.ts (`lifeBriefing: false`), tests, docs/current/OS-L24.md.
Not: Notifications by default.

## OS-L25 Freeze new features under `android/` (Owner `rules:` PR)

Stage: Android · Status: open · Needs: A1 · Assigned: —
Done = The `scope` workflow rejects pull requests that add features under `android/`; bug fixes pass with a link to the forward-port in `lemma-android`.
Tests: The scope rule's unit test.
Scope: the scope workflow or its configuration, docs/current/OS-L25.md.
Not: Deleting anything.

## OS-L26 Delete `android/` after cutover (Owner `rules:` PR)

Stage: Harden · Status: open · Needs: P6 live for 30 days · Assigned: —
Done = `android/`, `android.yml` and the Android-only tests are removed; `build:android` stays because it builds the web bundle.
Tests: CI green; Pages and Supabase pipelines unchanged.
Scope: the paths above, docs/current/OS-L26.md.
Not: Anything outside Android.
