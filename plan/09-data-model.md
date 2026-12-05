# 09 · Data model

All new tables follow the rules Lemma and Money already use: `user_id` on every row, owner-only RLS, explicit `revoke insert, update, delete, truncate … from anon, authenticated` for tables the browser must not write, writes through `security definer` command functions with receipts, provenance trusted only for `service_role`, a capability-registry JSON per table, and migrations that only create things. Names use the `life_` prefix, like Money's `money_`.

## 1. Tables

### Access and audit (mirrors `money_grants` / `money_grant_uses`)

| Table | Key columns | Notes |
|---|---|---|
| `life_clients` | `oauth_client_id`, `display_name`, `first_seen_at`, `last_used_at`, `status` (active · suspended · revoked) | Written by the consent page and the gateway |
| `life_grants` | `token_hash` xor `oauth_client_id`, `kind` (standing · session), `scopes text[]` from a fixed list, `sources text[]`, `purposes text[]`, `requires_phone`, `device_id`, `expires_at` (consent ≤ 180 days, owner link ≤ 30 days, phone session ≤ 60 min), `call_budget`, `calls_used`, `revoked_at`, `version` | Same check style as `money_grants` (fixed scope arrays, expiry bounds) |
| `life_grant_uses` | `grant_id`, `tool`, `source`, `action`, `arguments_sha256`, `result_sha256`, `summary ≤ 200`, `decision` (served · blocked · pending), `reason`, `items`, `bytes`, `redactions`, `flags`, `elapsed_ms`, `device_id` | The audit behind "What it saw"; 180-day retention |
| `life_access_requests` | `client`, `sources`, `actions`, `minutes`, `purpose_untrusted ≤ 200`, `status` (pending · allowed · denied · expired), `decided_via` (phone · app), `expires_at` (10 min) | Approvals |
| `life_policy` | One row per owner: `epoch`, `ai_paused`, `session_max_minutes`, `pause_rules jsonb`, `combine_allowed` | Bumping `epoch` is the kill switch |

Fixed scope list (first version): `life.context`, `life.activity.read`, `life.mail.index`, `life.mail.body`, `life.memory.read`, `life.memory.propose`, `life.collections.read`, `life.web.read`, `life.public.read`, `life.api.read`, `life.propose`, `life.health.read`, `life.usage.read`, `life.browser` (may be attached to Watch and Drive sessions you start; starts nothing by itself).

### Phone commands

| Table | Key columns | Notes |
|---|---|---|
| `life_device_keys` | `device_key` (links to existing `app_devices`), `public_key`, `algorithm`, `revoked_at` | Public keys only |
| `life_device_commands` | `device_key`, `grant_id`, `type` (enum: `recipe.run`, `recipe.follow`, `public.read`, `site.status`, `mail.body`, `health.refresh`, `browser.snapshot`, `browser.act`, `browser.tabs`, `history.search`), `args jsonb`, `nonce`, `issued_by` (`gateway`), `expires_at` (≤ 90 s), `status` (queued · claimed · done · failed · cancelled · expired) | Inserted only by `service_role`; the phone claims with `expectedVersion` |
| `life_device_results` | `command_id`, `result jsonb` (schema-checked), `result_sha256`, `signature`, `bytes`, `flags` | Purged after 7 days (browser results after 1 day); the audit row keeps the summary |

### Browser sessions and rules

| Table | Key columns | Notes |
|---|---|---|
| `life_site_groups` | `id`, `name`, `sites text[]`, `builtin` | Starting groups (Blocked for AI, Commerce, Mail, Social and media), seeded from `lemma-private/rules/default-groups.yaml`; you edit the lists |
| `life_site_rules` | `target` (site or group id), `class` (fixed list from `04-security-model.md` §3), `decision` (allow · ask · block · hand), `scope` (all · session), `session_id`, `made_on` (phone · web), `device_signature`, `version`, `updated_at` | **Owner only.** Written through `life_command` op `rules.set`; RLS refuses OAuth-client tokens and no MCP tool touches it. The phone keeps the effective copy: it accepts a looser row only when it carries this phone's Keystore signature (made on the phone behind the app lock), so a row written on the web or by anyone holding a session token can only tighten (invariant I3) |
| `life_browser_sessions` | `kind` (watch · drive · lookup), `client_id`, `attach_code_hash`, `attach_expires_at`, `task ≤ 200` (your words), `preset`, `overrides jsonb`, `allow_history`, `tabs_max`, `step_budget`, `steps_used`, `started_at`, `ends_at`, `state` (waiting_for_chat · active · paused · handed_over · ended), `pause_reason`, `device_key`, `epoch` | Created only by the phone; the gateway reads it on every call |
| `life_browser_events` | `session_id`, `seq`, `kind` (started · page · owner_message · approval · handover_done · paused · resumed · ended), `payload jsonb ≤ 8 KB`, `created_at` | The queue `browser_read(next)` drains; purged after 1 day |
| `life_browser_steps` | `session_id`, `seq`, `step jsonb` (typed text in sensitive fields never stored), `class`, `decision` (allowed · approved · declined · blocked · handed · refused), `rule_source` (session · site · default · fixed), `url_before`, `url_after`, `requests_held`, `requests_blocked`, `elapsed_ms` | The audit behind "What it saw"; no page text; 180-day retention |

### Collections and memory categories

| Table | Key columns | Notes |
|---|---|---|
| `life_collections` | `name`, `columns jsonb` (name and type per column), `session_id`, `status` (draft · saved · archived), `row_count` | Created by `collect`; becomes `saved` when you approve it in the Inbox, or at once if you turn on "Save Drive collections without asking" |
| `life_collection_rows` | `collection_id`, `data jsonb` (checked against `columns`, ≤ 4 KB), `source_url`, `captured_at`, `untrusted` (always true) | At most 500 rows per collection; exportable as CSV |
| `memory_categories` | `name` (Music, Food, Learning, Shopping, News, Hobbies, plus yours), `icon`, `position`, `ai_visible` | You choose which categories chats may read |
| `memories.category_id` | new nullable column referencing `memory_categories` | Additive; existing rows stay uncategorised |

Browsing history and bookmarks are **not** tables here: they stay in the Room database on the phone (`05-lemma-browser.md` §10).

### Life data

| Table | Key columns | Notes |
|---|---|---|
| `life_sources` | `kind` (gmail · imap · site · mcp · api · device), `name`, `status`, `config jsonb` (non-secret), `vault_secret_id`, `last_sync_at`, `last_error` | Integrations registry |
| `life_sites` | `site`, `origin`, `profile` (`ai:<site>`), `recipe_version`, `connected_at`, `last_login_ok_at` | Lookup sites, registered by the phone when you connect one |
| `life_activity_items` | `source_id`, `kind` (order · delivery · announcement · seminar · deadline · ci · notice), `merchant`, `title ≤ 120`, `status`, `eta_at`, `due_at`, `occurred_at`, `dedupe_key`, `sensitivity`, `expires_at` | From notifications, mail extraction, GitHub, pages; `dedupe_key` merges the same order seen through a notification and a mail |
| `life_mail_messages` | `account`, `message_hash`, `folder`, `from_name`, `from_domain`, `subject ≤ 200`, `snippet ≤ 200` (addresses and phone numbers redacted), `received_at`, `labels`, `extracted jsonb`, `body_state` (device · imported · none) | Index only; bodies are not stored unless imported |
| `memories` | `kind` (preference · fact · goal · context · person · routine), `statement ≤ 500`, `scope` (study · life · all), `sensitivity`, `source` (owner · proposal · import), `provenance jsonb`, `confidence`, `valid_from`, `valid_until`, `status` (active · archived), `embedding vector(384)` (later) | Owned by Lemma, independent of any chat provider |
| `life_proposals` | `kind` (memory · task · calendar_block · deadline · source_import · note · collection), `payload`, `category_id`, `reason`, `evidence`, `status`, `client` (or `phone` for memories proposed from browsing), `decided_at` | Joined into the Inbox through `inbox_items_v` (§3) |
| `life_health_daily` | `day`, `sleep_minutes`, `sleep_start`, `sleep_end`, `steps`, `exercise_minutes`, `source` | Aggregates only |
| `life_usage_daily` | `day`, `category`, `app_label` (only allowlisted apps), `minutes` | Aggregates only |
| `life_capture_tokens` | `token_hash`, `label` ("iPad Shortcuts"), `last_used_at`, `revoked_at` | For the `capture` endpoint |

## 2. Commands (writes)

One command function per domain, following the v6 envelope (`operationId`, `schemaVersion`, `resource`, `operation`, `target`, `expectedVersion`, `patch`):

- `life_command(p jsonb)` for owner actions from the app (connect a site, decide a request, archive a memory, revoke a client, stop all);
- `life_gateway_command(p jsonb)` for the `mcp` function (service role only): record a use, queue a device command, create a request, create a proposal;
- `life_device_command(p jsonb)` for the phone (owner session): claim a command, post a result, post intake batches and aggregates.

All three write receipts to the existing receipt pattern and register their tables in a `life_command_resources` registry (Money keeps its own; neither touches `lemma_command_resources`).

## 3. Inbox

Money created `inbox_items_v` as a union of `proposals` (study) and `money_proposals`. Life adds its own table and a compatible superset of the view:

```sql
create or replace view public.inbox_items_v with (security_invoker=true) as
  select p.id,p.user_id,'study'::text as domain,p.kind,p.status,p.created_at,to_jsonb(p)-'user_id' as item from public.proposals p
  union all
  select p.id,p.user_id,'money',p.kind,p.status,p.created_at,to_jsonb(p)-'user_id' from public.money_proposals p
  union all
  select p.id,p.user_id,'life',p.kind,p.status,p.created_at,to_jsonb(p)-'user_id' from public.life_proposals p;
```

The PR carries `Replaces view: inbox_items_v (compatible superset; reviewer verified)`, the same form AGENTS.md uses for functions.

## 4. Today's request budget

Today may make at most three API requests. Money adds a `money` key to `home_summary`; Life adds a `life` key the same way (compatible function replacement, old keys unchanged), holding at most: active deliveries (3), next seminar or deadline (2), unread important mail count, last night's sleep, and whether an AI session is active.

## 5. Size on the free plan (500 MB per project)

| Data | Estimate per year | Retention |
|---|---|---|
| Activity items | ~7 MB (20 a day) | 1 year, then archived to the backup |
| Mail index | ~10 MB (50 messages a day) | 1 year |
| Grant uses (audit) | ~35 MB (200 calls a day) | 180 days → about 18 MB |
| Device results | ~25 KB per page map; a busy Drive day ~5 MB | 1 day for browser results, 7 days otherwise |
| Browser steps (audit) | ~25 MB (300 steps a day) | 180 days → about 12 MB |
| Collections | ~1 MB | until archived |
| Memories | < 2 MB (with 384-dim embeddings, ~1.5 KB each) | while active |
| Health and usage | < 1 MB | indefinitely |

A weekly job reports database size into Settings › Storage and opens a "Needs you" item at 350 MB. If you ever approach the limit, the options are (a) shorter retention, (b) moving the backup archive out, (c) Supabase Pro.

## 6. Memory search

Phase 2 uses Postgres full-text search on `statement`. Phase 7 adds embeddings: a database webhook calls an Edge Function that runs Supabase's built-in `gte-small` model (`Supabase.ai.Session('gte-small')`, no external API, 384 dimensions) and stores the vector; `life_search(kinds: ["memory"])` blends text rank and cosine similarity. Embeddings are computed only for `memories` and imported pages, never for mail bodies.

## 7. Export, deletion and backup

- **Export:** the existing owner export (N95) gains the life tables (except device results, browser events and secrets). Site rules export with their signatures, so a restore on a new phone asks you to review them before any looser rule applies.
- **Account deletion:** `account-delete` already cascades by `user_id`; the new tables reference `auth.users` with `on delete cascade`.
- **Backup (Supabase Free has none):** `lemma-private/.github/workflows/backup.yml` runs weekly: `pg_dump` of the owner schema with the database URL from an environment secret, encrypted with `age` to your public key, uploaded to your Google Drive (or kept as a private release asset for 90 days). A quarterly restore drill loads it into a local Postgres and runs the SQL test suite.

## 8. Migration order

| # | Migration | Needs |
|---|---|---|
| L1 | `life_01_access`: clients, grants, grant uses, access requests, policy | N296 merged (reuses its patterns) |
| L2 | `life_02_devices`: device keys, device commands, device results | L1 |
| L3 | `life_03_data`: sources, sites, activity items, mail messages | L1 |
| L4 | `life_04_memory_inbox`: memories, life proposals, `inbox_items_v` superset | L1 |
| L5 | `life_05_aggregates`: health daily, usage daily, capture tokens | L1 |
| L6 | `life_06_home_summary`: `life` key in `home_summary` | L3, L4 |
| L7 | `life_07_embeddings`: `vector` column and index on memories (pgvector is available on Supabase) | L4 |
| L8 | `life_08_browser`: site groups, site rules, browser sessions, events, steps; new device command types | L2 |
| L9 | `life_09_collections_categories`: collections, collection rows, memory categories, `memories.category_id`, `collection` proposal kind | L4, L8 |

Skeletons of L1 and L8 with RLS and revokes are in `templates/sql/`.
