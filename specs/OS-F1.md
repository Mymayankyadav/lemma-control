# OS-F1 · Life data layer: migrations L2 to L5, L8, L9, embeddings and capture 🔒

Repo: `lemma` · Lane: roadmap · 🔒 needs two approvals: yes (OS-L17 is 🔒)

## Current state

Not started. A bundle (Control, 5 Dec 2026, for the beta): it replaces one PR per member.

## What this task is

One builder builds every member below in this one PR, in this order, with no merge between them. The PR is titled `OS-F1 Life data layer: migrations L2 to L5, L8, L9, embeddings and capture 🔒` and its body starts with `Task: OS-F1 · Agent: <your name>`. Never open a PR for a single member: `scope` and the gate know the members only through OS-F1.

1. OS-L7 · Migration L3: life data tables: https://github.com/Mymayankyadav/lemma-control/blob/main/specs/OS-L7.md
2. OS-L8 · Migration L4: memories, life proposals, Inbox superset: https://github.com/Mymayankyadav/lemma-control/blob/main/specs/OS-L8.md
3. OS-L17 · Migrations L2 and L8: devices, site rules, browser sessions 🔒: https://github.com/Mymayankyadav/lemma-control/blob/main/specs/OS-L17.md
4. OS-L9 · Migration L5 and the capture endpoint: https://github.com/Mymayankyadav/lemma-control/blob/main/specs/OS-L9.md
5. OS-L20 · Migration L9, collections and memory categories: https://github.com/Mymayankyadav/lemma-control/blob/main/specs/OS-L20.md
6. OS-L23 · Embeddings and blended memory search (L7): https://github.com/Mymayankyadav/lemma-control/blob/main/specs/OS-L23.md

Needs (from outside the bundle, all merged before this starts): OS-L6.

## Done

Done = every member's Done, Tests and Not lines, exactly as each member spec states them (copied below; the member spec wins if they differ). A missing member Done line or test blocks the whole bundle, as for any task (RULES.md row 4).

Paths: this PR may change the union of the members' Scopes, plus `docs/current/<member>.md` for each member and `docs/current/OS-F1.md`. `scope` and the gate enforce exactly that union (board/tasks.json).

Scope: src/app/BootReady.tsx, src/app/RouteError.tsx, docs/v6/capability-registry/**, tests, docs/current/OS-F1.md.

Order inside the bundle: OS-L7 and OS-L8 first, then OS-L17, OS-L9, OS-L20 and OS-L23 (OS-L20 and OS-L23 build on OS-L8's and OS-L17's tables). Each member's migration is its own new, additive file with its own timestamp (AGENTS.md Safety: no drop, rename, type change, row update, policy alter). This PR deploys to production when it merges: reviewers apply the `supabase/**` scrutiny to every migration.

## How to build a bundle

- One commit or more per member, each message starting with the member ID (for example `OS-L7: …`), so reviewers can follow the parts. Every commit carries `Agent: <your name>`.
- The PR body has one section per member: how each Done line is met and which tests prove it.
- Write one `docs/current/<member>.md` note per member that changes what exists.
- New features stay behind their flags in the default-off state (Build stage), exactly as each member spec names them, and each new flag is `true` in `betaDefaults` in `src/flags.ts` so beta testing devices see it (DECISIONS.md BETA-FLAGS).
- Post Ready only when every member is complete. If your session ends first: push, and write the hand-off note naming the members that are complete and the next one to build; the continuation finishes the rest in this same PR.
- Reviewers: review against every member spec and REVIEW.md. A blocking finding in any member is a blocking finding for the bundle.

## Members

### OS-L7 · Migration L3: life data tables

Done = `life_sources`, `life_sites`, `life_activity_items`, `life_mail_messages` with dedupe keys and expiry; `life_command` covers owner actions on them.

Tests: SQL: RLS; a notification and a mail about the same order merge by `dedupe_key`; command receipts.

Paths (member Scope): supabase/migrations/**, docs/v6/capability-registry/**, supabase/tests/life_03_data.sql, docs/current/OS-L7.md.

Not: Sync jobs, UI.

### OS-L8 · Migration L4: memories, life proposals, Inbox superset

Done = `memories`, `life_proposals`, and `inbox_items_v` replaced by a compatible superset of study, money and life rows. The PR carries "Replaces view: inbox_items_v (compatible superset; reviewer verified)".

Tests: SQL: study and money rows unchanged in the view; existing Inbox e2e unchanged; life rows appear.

Paths (member Scope): supabase/migrations/**, docs/v6/capability-registry/**, supabase/tests/life_04_memory_inbox.sql, Inbox adapter types, docs/current/OS-L8.md.

Not: Memory UI, embeddings.

### OS-L17 · Migrations L2 and L8: devices, site rules, browser sessions 🔒

Done = `life_device_keys`, `life_device_commands`, `life_device_results`, `life_site_groups`, `life_site_rules` (owner only, OAuth tokens refused), `life_browser_sessions`, `life_browser_events`, `life_browser_steps` with a check that no `order` or `payment` step can be `allowed`; purge jobs; `life_stop_all()` ends browser sessions.

Tests: SQL: RLS, the check constraint, purges, Stop.

Paths (member Scope): supabase/migrations/** (from `templates/sql/life_08_browser.sql`), docs/v6/capability-registry/**, supabase/tests/life_02_devices.sql, supabase/tests/life_08_browser.sql, docs/current/OS-L17.md.

Not: Edge Function code.

### OS-L9 · Migration L5 and the capture endpoint

Done = `life_health_daily`, `life_usage_daily`, `life_capture_tokens`. Edge Function `capture` takes text, a URL or a file with a hashed per-device token and creates an Inbox capture item; Settings lists and revokes tokens; docs include the Apple Shortcut.

Tests: SQL; function tests for hashing, revocation and size limits; e2e for the Settings list.

Paths (member Scope): supabase/migrations/**, supabase/functions/capture/**, the Settings section, tests, docs/current/OS-L9.md, docs/guide shortcut page.

Not: Health or usage collection.

### OS-L20 · Migration L9, collections and memory categories

Done = `life_collections`, `life_collection_rows`, `memory_categories`, `memories.category_id`; `collection` proposals in the Inbox; Life › Web lists collections with CSV export; Life › Memory groups by category with "Chats can read this".

Tests: SQL; e2e for saving a collection and turning a category's AI access off; `life_search(category)` respects it.

Paths (member Scope): supabase/migrations/**, src/features/life/web/**, src/features/life/memory/**, the MCP search filter, tests, docs/current/OS-L20.md.

Not: Memory signals on the phone (B21).

### OS-L23 · Embeddings and blended memory search (L7)

Done = pgvector column and index on memories; a database webhook calls an Edge Function using Supabase's built-in `gte-small`; `life_search(kinds: memory)` blends text rank and similarity.

Tests: Function test with fixed vectors; ranking test.

Paths (member Scope): supabase/migrations/**, supabase/functions/embed/**, the search query, tests, docs/current/OS-L23.md.

Not: Mail bodies.

## Notes

- Rules: `RULES.md`. Builder protocol: `roles/BUILDER.md`. Review rubric: `REVIEW.md`.
- Dependencies: only those named in a member spec or approved in `DECISIONS.md` (D5).
- Control, 5 Dec 2026, 15:10 UTC (before Ready, OS-L17): `life_device_keys` must hold the phone's real keys. A5 (lemma-android #7, `docs/current/A5.md`) makes **EC P-256** keys, a `device` key (signs results) and a separate `rules` key (signs policy edits behind the app lock). PR #1987's table accepts only 32-byte keys, which no phone key can match. Before Ready, change the new (unmerged) migration so each row has: the `app_devices` row it belongs to (plan/09: `device_key` links to `app_devices`); `purpose` `device` or `rules`; `algorithm` `p256`; the 33-byte SEC1 compressed point (A5's `p256v1:` form decodes to it); `key_id`, A5's key ID (lowercase SHA-256 hex, as A5 defines it); and for the `rules` key, the phone's `installed_defaults_revision`. Allow one live key per device and purpose. Add the trusted enrollment path: an owner-session RPC (`life_register_device_key`) for the first-party app session only (OAuth-client tokens are refused, OS-L15b). It validates the point is on the curve and is trust-on-first-use per device and purpose. Re-registering the same key may update `installed_defaults_revision`. A different key for the same device and purpose is refused until the owner revokes that device. SQL tests: a valid P-256 key enrolls; an off-curve point, a second key and an OAuth-client token are refused. OS-F3 (OS-L19) verifies policy edits against this row, and AF1 (A6) calls the RPC.
- Control triage, 5 Dec 2026, 17:25 UTC (held after reviews on 3 heads, `5726a2c` last): the findings are real, and these migrations reach production on merge and can never be edited, so OS-F1 may take two more rounds (cap 5). The P-256 key and enrollment change is done; keep it. The continuation fixes every finding of `R-OS-F1-5726a2c-1` and `-2`:
  (1) **L8 step journal:** store the step kind and its redacted description, the rule source and the network-guard counts, so the audit outlives the command purge. Accept an unreported action class (null) as OS-F3's v1 answer says, and keep the fixed-class constraint and its refusal tests for reported classes.
  (2) **L8 site groups:** add editable group membership, as in the L8 template, with an owner-scoped group rule applying to a member site that has no per-site rule.
  (3) **L2 commands and results:** store the command's grant binding and versioned claim state, and the result's signed digest and signature (A5's completion evidence, specs/A6.md), keeping the independent result expiry, with a round-trip SQL test.
  (4) **L9 collections:** approval and CSV keep every declared column's value and type, in column order.
  (5) **L7 mail index:** deleting an activity must not delete its mail index entries; they keep their own expiry or need an explicit mail deletion.
  Reviewers of later heads: block only for a finding in code changed since `5726a2c`, a B5 safety finding, a Done item still unmet, or a schema gap that could only be fixed later by a non-additive migration. Report other points under Notes as bugs.
- Control, 6 Dec 2026, 06:25 UTC: S0 #2004 is fixed on core `main` (rules: PR #2008; the issue closed at 03:19 UTC). The hand-off's last step is due now: `git fetch origin main && git merge origin/main` (no rebase, no force-push), run the SQL gate (`node tests/mcp/sql/oauth-client-realtime.mjs` and the pinned PGlite harness) and the affected tests, push and post Ready.
- Control triage, 6 Dec 2026, 08:15 UTC (after 5 rounds, head `465c53e`; cap now 6): both round-5 reviewers fixed their findings in review (lookup grant and session boundary, 500-row collection drafts, session lifetimes, Watch/Drive grant binding, claim after session end) with SQL regressions. The head now conflicts with `main`. This round has two parts:
  (1) `git fetch origin main && git merge origin/main` (no rebase, no force-push), and resolve the conflicts keeping both sides' intent.
  (2) A schema gap reported by AF2 (lemma-android PR #14), which could only be fixed after merge by a non-additive migration, so it is fixed here in `20261218023000_life_05_capture.sql` (OS-L9). The phone libraries upload through `HealthHost.upsertHealthDay(ownerId, Day(day, steps, sleepMinutes, exerciseMinutes))` and `UsageHost.upsertUsageDay(ownerId, day, rows)` with `Row(dimension CATEGORY|APP, key, minutes)`.
    (a) `life_usage_daily` becomes `(user_id, day, dimension text not null check (dimension in ('category','app')), key text not null check (char_length(btrim(key)) between 1 and 200), minutes integer not null check (minutes between 0 and 1500), updated_at, primary key (user_id, day, dimension, key))`. `key` is the category name, or for `app` the package name of an app the user listed. 1500 allows a 25-hour local day. `exercise_minutes` and `sleep_minutes` in `life_health_daily` also allow 0 to 1500.
    (b) Add two writers for the signed-in first-party owner (`lemma_life.first_party_owner()`; nobody else; execute granted to `authenticated` only):
      - `public.life_upsert_health_day(p_day date, p_steps integer, p_sleep_minutes integer, p_exercise_minutes integer) returns jsonb` upserts the owner's row for that day. A null metric is stored as null.
      - `public.life_upsert_usage_day(p_day date, p_rows jsonb) returns jsonb` replaces the owner's rows for that day in one transaction, with at most 200 rows and no duplicate `(dimension, key)`.
      - Both refuse a day more than 30 days back or more than 1 day ahead, and refuse bad input with SQLSTATE 22023 and nothing written. Direct table writes stay revoked. Add SQL fixtures: owner, another user, anon, bounds, replacement and the 25-hour day.
  Then run the SQL gate and the affected tests, push and post Ready. Change nothing else. The next review pair reviews the whole PR under the 5 Dec bar above.
- Control triage, 6 Dec 2026, 10:50 UTC (after 6 rounds, head `e5db348`; cap now 7): one reviewer approved under the hard stop. The other's only finding was Scope: the first-run fix in `src/app/BootReady.tsx` and `src/app/RouteError.tsx`, which repaired the race that failed `e2e/v7-n157-room.spec.ts` in this PR's fast-gate (it reproduces on the base). Control adds those two files, their test and `docs/v6/capability-registry/**` to OS-F1's Scope (the Scope line above), so that finding is answered. This round: fix the `capability-registry.test.ts` failure on `e5db348` (register the new and changed public columns), run the affected tests, push and post Ready. The next review pair reviews under the hard stop.
