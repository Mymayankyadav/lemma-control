# OS-L40 · Approval key registration on the existing phone 🔒

Repo: `lemma` · Lane: roadmap · 🔒 needs two approvals: yes

## Current state

Not started. Added by Control on 6 Dec 2026: the Core half of A18's "registered with `app_devices` beside A5's keys" (lemma-android `docs/current/A18.md`, "app_devices registration contract for Core").

## Specification (Control, 6 Dec 2026, 07:55 UTC)

A18's approval key belongs to the phone that A5 already registered (`app_devices`, N160). Today `register_app_device` would make it a second device that accepts commands nobody polls, and OS-L17's registry accepts only `device` and `rules`. This task adds a separate record that is never a command target.

Done =
- **One new additive migration:**
  - Table `public.app_device_approval_keys`: `id` uuid primary key; `user_id` uuid not null, references `auth.users` on delete cascade; `device_id` uuid not null; foreign key (`user_id`, `device_id`) to `app_devices` (`user_id`, `id`) on delete cascade; `approval_key` text not null, checked as `p256v1:` plus unpadded base64url of a 33-byte SEC1 compressed P-256 key; `revision` bigint not null, above 0; `created_at`; `retired_at` timestamptz, nullable.
  - At most one active key per device (a partial unique index where `retired_at is null`), and `unique (device_id, revision)`.
  - RLS on, with an owner select policy. Revoke `insert, update, delete, truncate` from `anon, authenticated` (AGENTS.md, bug #1094).
- **RPC** `public.register_app_device_approval(p_device_id uuid, p_device_key text, p_approval_key text, p_revision bigint) returns jsonb`: `security definer`, `set search_path = ''`, with the same authenticated-owner check as `register_app_device`.
  - The device must be the caller's, and its `device_key` must equal `p_device_key`.
  - `p_revision` must be the active revision plus one (1 when none). Otherwise it raises `stale approval enrollment`. Repeating the current revision with the same key returns the existing receipt (a safe retry).
  - In one transaction it retires the active key and inserts the new one.
  - It returns `{enrollment_id, device_id, revision, approval_key, created_at}`.
  - Revoke it from `public, anon, service_role` and grant it to `authenticated`.
- Device discovery and command delivery do not change: an approval key never appears as a device or a command target.

Tests: SQL tests in the pinned PGlite harness: first enrollment; rotation to revision 2; stale and skipped revisions refused; a safe retry; another owner's device, a wrong device key and a malformed key refused; no direct writes for `anon` or `authenticated`; device discovery unchanged.
Scope: supabase/migrations/**, tests, docs/current/OS-L40.md.
Not: the Android client (A18); verifying approval signatures (B25, A19); OS-L17's registry.

## Notes

- Migrations are additive only and reach production on merge (AGENTS.md "Safety"): one new file; never edit an existing migration.
- No new dependencies.
