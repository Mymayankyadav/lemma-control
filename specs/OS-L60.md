# OS-L60 · Site-access epoch and lease for live provenance (B37)

Repo: `lemma` · Lane: roadmap · 🔒 needs two approvals: yes (new migration with owner-readable state that gates what the phone browser may read)

## Current state

Control, 11 Dec 2026. A27's provenance chat (`docs/current/A27-provenance.md` on lemma-android `task/A27-companion-captures`) showed that the phone cannot tell, at the moment B37's synchronous guard callback asks, whether the owner has since tightened a site or group rule or revoked a grant on another device. A grant revocation sets `life_site_grants.revoked_at` but does not advance the rules revision. Control chose the design that keeps the pinned Kit:
- Core supplies one owner epoch that advances on every change that can narrow access, a lease RPC that returns a consistent snapshot, and a broadcast of each new epoch on the phone's existing private command channel (`life-command:<owner>:<device key>`, which `RealtimeSocket` already joins).
- The phone (A27) holds the lease in memory and invalidates it the moment the channel reports a new epoch. It refuses when the lease is stale or the channel is down.

## Specification

Done =
- **Epoch.** New table `lemma_life.site_access_epochs (user_id uuid primary key references auth.users on delete cascade, epoch bigint not null default 1 check (epoch >= 1), changed_at timestamptz not null default now())`. It lives in the private `lemma_life` schema, which the Data API never exposes. Follow os_l38's pattern for `lemma_life.site_access_requests`: `alter table … enable row level security`, no policies, no grants and no revoke. `scope`'s MIGRATION-ADDITIVE check accepts a revoke only on a new `public` table. Only security-definer functions read the table.
- **Advancing.** The owner's epoch advances (`epoch + 1`, `changed_at = now()`) in the same transaction as each of these, by new `after` triggers that call one new `lemma_life.advance_site_access_epoch(uuid)` function:
  - an insert or update on `lemma_life.rule_policy_revisions`. This already covers site-rule edits, legacy `life_site_rules` writes and group membership edits, which call `lemma_life.advance_rule_edit_revision`;
  - an insert or delete on `public.life_site_groups`, and an update of its `sites`;
  - an insert into `public.life_site_grants`, and an update that sets `revoked_at`;
  - an insert into `public.life_device_keys` with `purpose = 'rules'`, and an update that sets its `revoked_at`.

  The epoch row is created on first advance (`insert … on conflict (user_id) do update`). If MIGRATION-ADDITIVE refuses a needed statement, stop and record the exact statement in `docs/current/OS-L60.md`.
- **Lease RPC.** `public.life_site_access_lease(p_expected_owner uuid, p_phone uuid) returns jsonb`:
  - `security definer`, `search_path = ''`, executable by `authenticated` only;
  - it refuses (raises) unless `lemma_life.first_party_owner()` equals `p_expected_owner` and `p_phone` is that owner's `public.app_devices` row with `platform = 'android'`, an active `rules` key and an active `device` key in `public.life_device_keys`.

  It reads one consistent snapshot (one statement, or `repeatable read` semantics inside the function) and returns
  `{"owner","phone","epoch","revision","issued_at","policy","groups","grants"}`:
  - `epoch` is the owner's current epoch, or 1 when there is no row yet;
  - `revision` is the `revision` field of `policy`;
  - `issued_at` is `statement_timestamp()` as ISO-8601 UTC;
  - `policy` is exactly `public.life_site_rules_snapshot(p_expected_owner)`;
  - `groups` is the owner's `life_site_groups` as `[{id, sites}]`, ordered by id;
  - `grants` is the owner's `life_site_grants` rows for `p_phone` with `revoked_at is null`, with the columns the owner can already select, ordered by id.

  Add `contracts/v2/site-access-lease.schema.json` with valid and invalid fixtures, validated directly by the contract test. Control decision (11 Dec 2026): do not register it in `contracts/manifest.json`. Every manifest entry is generated into `src/contracts/index.ts` and Kotlin, and `contracts/generate.mjs` cannot express the bigint epoch or the camelCase policy snapshot; registering it fails the existing generator tests. Generator support is a later task.
- **Broadcast.** `lemma_life.advance_site_access_epoch` also calls `realtime.send(jsonb_build_object('epoch', <new epoch>), 'site_access_epoch', lemma_life.life_command_topic(<owner>, k.id), true)` for each of the owner's `device` keys with `revoked_at is null`. It calls this only when `to_regprocedure('realtime.send(jsonb,text,text,boolean)')` is not null, so the PGlite harness without Realtime still advances the epoch.
  - The existing `life_command_wake_*` policies already limit that topic to the owning phone.
  - The epoch table is not added to any publication.
- Migrations are additive only. New functions trust provenance settings only for `service_role` (bug #1051).
- `docs/current/OS-L60.md` records the table, the triggers, the RPC, the contract and the `site_access_epoch` broadcast A27 listens for.

Tests:
- SQL tests in the existing harness: every advancing case; a change that must not advance (another owner, a `device` key insert); no direct table access for `anon` or `authenticated`; the RPC's refusals (wrong owner, another owner's phone, no active rules key, revoked device key); the broadcast call when a `realtime.send` stub exists;
- a contract test in `tests/unit/contracts/`.

Never delete, skip or loosen a test.

Scope: supabase/migrations/*_os_l60_*.sql, supabase/tests/**, contracts/manifest.json, contracts/v2/site-access-lease.*, src/contracts/index.ts, tests, docs/current/OS-L60*.md
Dependencies: none
Not: the phone side (A27); any change to an existing migration or function body.

## Notes

- Rules: `RULES.md`. Builder protocol: `roles/BUILDER.md`. Review rubric: `REVIEW.md`.
- Wave 9. Review: Claude crew, two reviewers.
- owner_after_merge: "After A27 is in a Canary: block a site from the web while the phone shows its page, and check the photo origin lookup stops"
