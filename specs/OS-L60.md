# OS-L60 · Site-access epoch and lease for live provenance (B37)

Repo: `lemma` · Lane: roadmap · 🔒 needs two approvals: yes (new migration with owner-readable state that gates what the phone browser may read)

## Current state

Control, 11 Dec 2026. A27's provenance chat (`docs/current/A27-provenance.md` on lemma-android `task/A27-companion-captures`) showed that the phone cannot tell, at the moment B37's synchronous guard callback asks, whether the owner has since tightened a site or group rule or revoked a grant on another device. A grant revocation sets `life_site_grants.revoked_at` but does not advance the rules revision. Control chose the design that keeps the pinned Kit: Core supplies one owner epoch that advances on every change that can narrow access, and a lease RPC that returns a consistent snapshot. The phone (A27) holds the lease in memory, invalidates it the moment Realtime reports a new epoch, and refuses when the lease is stale or Realtime is down.

## Specification

Done =
- **Epoch.** New table `lemma_life.site_access_epochs (user_id uuid primary key references auth.users on delete cascade, epoch bigint not null default 1 check (epoch >= 1), changed_at timestamptz not null default now())`. It revokes insert, update, delete and truncate from `anon, authenticated` (bug #1094). It has one RLS select policy for the owner (`user_id = auth.uid()`), and it is not readable by OAuth-client sessions (follow `oauth_client_realtime_boundary`).
- **Advancing.** The owner's epoch advances (`epoch + 1`, `changed_at = now()`) in the same transaction as each of these, by new `after` triggers that call one new `lemma_life.advance_site_access_epoch(uuid)` function:
  - an insert or update on `lemma_life.rule_policy_revisions`. This already covers site-rule edits, legacy `life_site_rules` writes and group membership edits, which call `lemma_life.advance_rule_edit_revision`;
  - an insert or delete on `public.life_site_groups`, and an update of its `sites`;
  - an insert into `public.life_site_grants`, and an update that sets `revoked_at`;
  - an insert into `public.life_device_keys` with `purpose = 'rules'`, and an update that sets its `revoked_at`.

  The epoch row is created on first advance (`insert … on conflict (user_id) do update`). If MIGRATION-ADDITIVE refuses a needed statement, stop and record the exact statement in `docs/current/OS-L60.md`.
- **Lease RPC.** `public.life_site_access_lease(p_expected_owner uuid, p_device uuid) returns jsonb`:
  - `security definer` with `search_path = ''`;
  - executable by `authenticated` only;
  - it refuses unless `auth.uid() = p_expected_owner`, the session is first-party (not an OAuth client) and `p_device` is the owner's Android device with an active `rules` key.

  It reads one consistent snapshot and returns:
  - `{"owner", "device", "epoch", "revision", "issued_at", "policy", "groups", "grants"}`;
  - `policy` is exactly what `public.life_site_rules_snapshot(p_expected_owner)` returns;
  - `groups` is the owner's `life_site_groups` rows as `{id, sites}`;
  - `grants` holds the owner's grants for that device with `revoked_at is null`, as the columns the owner can already read from the grant mirror;
  - `epoch` is the value read in the same snapshot.

  Register the contract `contracts/v2/site-access-lease.schema.json` with fixtures in `contracts/manifest.json`.
- **Realtime.** The `site_access_epochs` row is in the `supabase_realtime` publication when the publication exists (the same guard as `oauth_client_realtime_subscription`). The owner's first-party session receives `UPDATE` events for its own row only.
- Migrations are additive only. New functions trust provenance settings only for `service_role` (bug #1051).
- `docs/current/OS-L60.md` records the table, the triggers, the RPC, the contract and the Realtime filter A27 uses.

Tests:
- SQL in `tests/mcp/sql/` (the PGlite harness): every advancing case, a change that must not advance (another owner), RLS (another owner cannot read the row; anon cannot), the RPC's refusals and its snapshot consistency;
- a contract test in `tests/unit/contracts/`.

Never delete, skip or loosen a test.

Scope: supabase/migrations/*_os_l60_*.sql, supabase/tests/**, contracts/manifest.json, contracts/v2/site-access-lease.*, src/contracts/index.ts, tests, docs/current/OS-L60*.md
Dependencies: none
Not: the phone side (A27); any change to an existing migration or function body.

## Notes

- Rules: `RULES.md`. Builder protocol: `roles/BUILDER.md`. Review rubric: `REVIEW.md`.
- Wave 9. Review: Claude crew, two reviewers.
- owner_after_merge: "After A27 is in a Canary: block a site from the web while the phone shows its page, and check the photo origin lookup stops"
