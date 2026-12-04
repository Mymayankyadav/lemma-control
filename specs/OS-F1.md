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
