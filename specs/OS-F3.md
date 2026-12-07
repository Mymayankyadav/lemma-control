# OS-F3 · Life MCP profile, Security centre, site rules, browser tools and lookup 🔒

Repo: `lemma` · Lane: roadmap · 🔒 needs two approvals: yes (OS-L16, OS-L19, OS-L18 are 🔒)

## Current state

Not started. A bundle (Control, 5 Dec 2026, for the beta): it replaces one PR per member. Control, 5 Dec 2026 (for the 8 Dec beta): OS-F4's members OS-L18 and OS-L21 are folded in, so the MCP browser tools and `lookup` are built in this PR too; OS-F4 is parked.

## What this task is

One builder builds every member below in this one PR, in this order, with no merge between them. The PR is titled `OS-F3 Life MCP profile, Security centre, site rules, browser tools and lookup 🔒` and its body starts with `Task: OS-F3 · Agent: <your name>`. Never open a PR for a single member: `scope` and the gate know the members only through OS-F3.

1. OS-L16 · Life MCP profile: read tools, propose, access 🔒: https://github.com/Mymayankyadav/lemma-control/blob/main/specs/OS-L16.md
2. OS-L14 · Security centre and What it saw: https://github.com/Mymayankyadav/lemma-control/blob/main/specs/OS-L14.md
3. OS-L19 · Site rules editor 🔒: https://github.com/Mymayankyadav/lemma-control/blob/main/specs/OS-L19.md
4. OS-L18 · `browser_read`, `browser_act` and Drive requests 🔒: https://github.com/Mymayankyadav/lemma-control/blob/main/specs/OS-L18.md
5. OS-L21 · `lookup` and lookup windows: https://github.com/Mymayankyadav/lemma-control/blob/main/specs/OS-L21.md

Needs (from outside the bundle, all merged before this starts): OS-L15, OS-L7, OS-L8, OS-L6, OS-L17.

Phone and browser sides (Control, 5 Dec 2026): A9 (the bridge), B14 (the step runner) and A11 (the phone's lookup service) are built in parallel in their own repos. Build against what is fixed already, not against their code: core `contracts/v1/` (`browser-act`, `browser-read`, `browser-step`, `device-command`, `device-result`, `lookup`, `site-rule` and their fixtures), the bridge methods listed in `specs/A9.md` (OS-L19 calls `rulesSet` through a bridge mock), and a fake phone in `tests/mcp` (OS-L18, OS-L21). Do not change a contract to suit this PR; a contract that cannot express what a Done line needs is a `Spec question`.

## Done

Done = every member's Done, Tests and Not lines, exactly as each member spec states them (copied below; the member spec wins if they differ). A missing member Done line or test blocks the whole bundle, as for any task (RULES.md row 4).

Paths: this PR may change the union of the members' Scopes, plus `docs/current/<member>.md` for each member and `docs/current/OS-F3.md`. `scope` and the gate enforce exactly that union (board/tasks.json).

Scope: supabase/migrations/*_life_mcp_*.sql, supabase/functions/mcp/index.ts, supabase/functions/mcp/life-*.ts, supabase/functions/push/**, src/features/settings/v7/SettingsV7.tsx, src/platform/bridge.ts, src/platform/port.ts, contracts/v2/device-lookup-command.schema.json, contracts/v2/device-lookup-command.fixtures.json, contracts/manifest.json, src/contracts/index.ts, docs/guide/**, docs/current/OS-F3.md.

Order: OS-L16 first (the Life MCP profile, on OS-L15's OAuth server), then OS-L14 (Security centre and What it saw) and OS-L19 (site rules editor, inside the Security centre), then OS-L18 (browser_read, browser_act, Drive requests, on OS-L16's profile) and OS-L21 (`lookup`, reusing OS-L18's device-command relay). OS-L15 records the Supabase OAuth server settings the Owner applies; OS-L16 tests run against the same local configuration.

## How to build a bundle

- One commit or more per member, each message starting with the member ID (for example `OS-L16: …`), so reviewers can follow the parts. Every commit carries `Agent: <your name>`.
- The PR body has one section per member: how each Done line is met and which tests prove it.
- Write one `docs/current/<member>.md` note per member that changes what exists.
- New features stay behind their flags in the default-off state (Build stage), exactly as each member spec names them, and each new flag is `true` in `betaDefaults` in `src/flags.ts` so beta testing devices see it (DECISIONS.md BETA-FLAGS).
- Post Ready only when every member is complete. If your session ends first: push, and write the hand-off note naming the members that are complete and the next one to build; the continuation finishes the rest in this same PR.
- Reviewers: review against every member spec and REVIEW.md. A blocking finding in any member is a blocking finding for the bundle.

## Members

### OS-L16 · Life MCP profile: read tools, propose, access 🔒

Done = `/mcp/life` speaks MCP 2026-07-28 (stateless, `server/discover`, `ttlMs`, sorted tools) and 2025-11-25. Tools: `life_context`, `life_search`, `life_get`, `propose`, `access(status, stop)`. Tokens validated including `iss`; grants checked inside the serving transaction; one audit row per call.

Tests: tests/mcp/life: `tools/list` at most 8,000 characters, strict schemas, every error code, RLS refuses OAuth tokens on tables, audit before result.

Paths (member Scope): supabase/functions/mcp/life-profile.ts and helpers, tests/mcp/life/**, docs/current/OS-L16.md, docs/guide connector setup (with the "Lemma Drive" project advice).

Not: `lookup`, browser tools.

### OS-L14 · Security centre and What it saw

Done = Settings › Connections and security: live session card, connections (revoke, suspend), entry points to site rules and Blocked for AI, What it saw (from `life_grant_uses`, later `life_browser_steps`), this phone, Stop all AI access behind the app lock; screenshots blocked on Android through `PlatformPort`.

Tests: e2e: Stop all from the iPad viewport ends grants (SQL assertion); a What it saw line for every call kind (U10).

Paths (member Scope): src/features/security/**, tests, docs/current/OS-L14.md.

Not: Editing rules (OS-L19).

### OS-L19 · Site rules editor 🔒

Done = Settings › Connections and security › Site rules: groups, sites, a decision per class with the four-way control, fixed rows locked, Rules for this session. On Android, loosening goes through `rulesSet` (fingerprint, signed on the phone); on the website and iPad, looser options are disabled.

Tests: e2e on web (tighten only); Android bridge mock (loosen calls `rulesSet`); SQL: web-made rows are flagged unsigned.

Paths (member Scope): src/features/security/rules/**, tests, docs/current/OS-L19.md.

Not: The rule engine (B11).

### OS-L18 · `browser_read`, `browser_act` and Drive requests 🔒

Done = `browser_read` (attach, next, snapshot, tabs, history) and `browser_act` (up to five steps) relay through device commands with 20 s and 25 s waits. `access(request, drive|watch)` creates a request and sends FCM `drive_request`. Attach codes are single-use and expire after 5 minutes. Step budgets. Audit rows written in the releasing transaction.

Tests: tests/mcp with a fake phone: `done`, `refused`, `waiting_for_owner`, `handed_over`, `paused`, `stale_ref`; attach expiry and reuse; Stop mid-session.

Paths (member Scope): supabase/functions/mcp/browser-*.ts, the push function's message kinds, tests, docs/current/OS-L18.md. Schemas from `templates/contracts/life-tools.schema.json`.

Not: Rule decisions (the phone makes them).

### OS-L21 · `lookup` and lookup windows

Done = MCP `lookup` with sources from `access(status)`; `access(request, lookup)`; approvals through FCM; task handles for slow lookups; budgets.

Tests: tests/mcp with a fake phone: approval timeout, unknown recipe, untrusted envelope present.

Paths (member Scope): supabase/functions/mcp/lookup.ts, tests, docs/current/OS-L21.md.

Not: Recipes (`lemma-private`).

## Notes

- Rules: `RULES.md`. Builder protocol: `roles/BUILDER.md`. Review rubric: `REVIEW.md`.
- Dependencies: only those named in a member spec or approved in `DECISIONS.md` (D5).
- Control, 5 Dec 2026 (OS-L19): a loosening change made on the phone arrives from `rulesSet` with a `org.lemma.browser.rules/policy-edit/v1` statement and signature (specs/A9.md). Store both with the change; a loosening without a statement that verifies against the device's registered rules key is flagged unsigned, like a web-made row. Tightening needs neither.
- Control, 5 Dec 2026, 15:10 UTC: answers to PR #1991's hand-off. Apply the verified integration patch to the branch.
  - **Scope.** The bundle's own `Scope:` line above adds what the hand-off named: the five `*_life_mcp_*.sql` migrations, `mcp/index.ts` and `mcp/life-*.ts` (including `life-rules-edge.ts`), the push function's message kinds, `SettingsV7.tsx`, `src/platform/{bridge,port}.ts`, the connector guide, and the lookup command contract below. OS-L15c also edits `mcp/index.ts` (only its three browser routes); whichever merges second merges main.
  - **Replaced functions.** Replacing `lemma_life.stop_all()` compatibly is allowed: add the PR body line `Replaces function: lemma_life.stop_all (reviewer verified signature and behaviour)`. Do the same for `lemma_life.scope_max(text)` (next point).
  - **Lookup window length (OS-L21).** The plan says 15, 30 or 60 minutes, 30 by default (plan/02 §4.4, plan/04). Replace `lemma_life.scope_max` compatibly so `life.lookup` allows 60 minutes; every other scope keeps its bound. The MCP tool offers 15, 30 and 60.
  - **Lookup transport (OS-L21, A11).** Lookups travel as device commands, so A6's checks (expiry, nonce, session, grant, policy epoch) cover them. Add `contracts/v2/device-lookup-command.schema.json` and its fixtures, following `v2/device-tab-command`: `kind: lookup`, `protocol_version: 2`, the v1 envelope fields, `args` = the v1 `LookupInput`, and a result whose payload is the v1 `LookupResult`. Register it in `contracts/manifest.json` and regenerate `src/contracts/index.ts` (`npm run contracts:gen`). This is additive: no v1 file changes. AF1 (A11) claims and completes it through A6 (specs/AF1.md).
  - **OS-L18 wire questions.** (1) The browser tools offer only what v1 can carry: navigation by snapshot target (no navigation by URL), click, fill text, select (opaque `option_ref`), scroll, read, next, tabs and history. Leave options v1 cannot carry out of the tool schemas, so `tools/list` never offers them, and list them in `docs/current/OS-L18.md` as contracts 1.1 follow-ups after the beta. (2) Client identity on attach: no contract change. The server binds the `attach_ref` to the requesting client and grant. An unfamiliar client can attach only after the owner approves its `drive_request` on the phone (the push carries the client label). (3) Action class in results: the server's step journal records the step kind it sent and the outcome; the phone's classifier keeps the class on the phone for the beta (journal `action_class` null). This is also a 1.1 follow-up.
  - **Secure window and app lock (OS-L14).** The phone methods `setSecureWindow({enabled})` and `confirmAppLock()` are built in lemma-android task A16. Until the host reports them, the Security centre must not throw: show screen protection as "Update the app", and refuse actions that need the app lock with the same message (deny by default).
  - **Rules key enrollment (OS-L19).** OS-F1 (OS-L17) adds the trusted enrollment path: `life_device_keys` holds A5's P-256 keys with a purpose (`device` or `rules`) and the installed defaults revision, written by an owner-session RPC (specs/OS-F1.md). Verify policy-edit statements against the phone's enrolled `rules` key and that revision. With no enrolled rules key, a loosening stays unsigned (the current behaviour).

- Control, 6 Dec 2026, 19:40 UTC: answers to the two `Spec question` verdicts on PR #1991 at 8715c42 (orders R-OS-F3-c898f3f-1 and -2). One bounded fix round, then Ready.
  1. **Life token audience (OS-L16). Not blocking.** For the beta, keep OS-L15's GoTrue issuer and its `aud: authenticated`. The Life resource is bound through the client: `/mcp/life` serves a token only with the pinned `iss`, `aud: authenticated` and a `client_id` that holds an active Life grant, checked in the serving transaction. Another client's valid token gets no Life data. Add a test that a valid token whose client has no Life grant is refused. RFC 8707 resource indicators, or a signed resource claim through an issuer hook, are a follow-up after the beta: record this in `docs/current/OS-L16.md`.
  2. **Expected session on phone edits (OS-L19). Not blocking.** There is no A9 contract change for the beta. Keep the preflight. After `rulesSet` returns, compare the session the result reports with the session the editor showed. On any difference, show an error, refresh and never report success. The versioned expected-session field is a contracts 1.1 follow-up with A9: record it in `docs/current/OS-L19.md`.
  3. **Policy revision (OS-L19). Fix in this round.** Core stops deriving its own next revision. It stores the revision the phone publishes: from the verified statement for a signed loosening, or from the native result for a phone-only tightening. Core accepts a signed loosening when its statement verifies against the enrolled `rules` key and its revision is strictly greater than the last revision Core stored. Each statement can then be used once, and phone-only tightenings in between do not block a later loosening. Tests: tighten on the phone, then loosen; two signed edits in a row; a replayed older statement is refused.
  4. **Watch and Drive length (OS-L18).** Watch and Drive grants stay at 15 minutes for the beta, the existing scope bound. The tool schema offers `minutes` only as an optional 15, as this branch already does. Control has corrected `plan/templates/contracts/life-tools.schema.json`, its `access.request_drive` fixture and plan/06 to match (commit 52596ba). Longer sessions come after the beta. `life.lookup` keeps 15, 30 or 60 minutes (the 5 Dec note).
  5. **Fix round.**
     - Fix the B1 findings: the PL/pgSQL `attachment_version` ambiguity in the browser enqueue, and the `Asia/Calcutta` alias (use `canonicalZone` for the audit RPC parameter).
     - Fix the B3 findings:
       - the Havana fold fixture uses the 2020-11-01 transition;
       - the History fixture asserts `served` on the grant receipt and `refused` on the call detail, with the payload withheld;
       - the Lookup origin case supplies the site label;
       - the mounted site-rules tests wait for the rendered inputs and their updated state.
     - Fix every `fast-gate` failure from c898f3f: unit `site-rules` and `what-it-saw`, and SQL `life-mcp.mjs`.
     - Run those suites, push and post Ready. Do at most one self-review round. Anything that does not block goes under "Notes for Harden". Reviewers apply the hard stop: block only on H1–H4.
- Control, 7 Dec 2026, 04:14 UTC: answer to the `Spec question` by codex-R-OS-F3-4f4ed8c-2 on PR #1991 at 4f4ed8c (the policy revision, OS-L19). This replaces point 3 of the 6 Dec 19:40 note.
  - A9's revisions are fresh and never reused, but not ordered. Core does not compare revisions by order.
  - Core accepts a signed loosening when its statement verifies against the enrolled `rules` key and its revision has never been accepted before for that key. Store every accepted revision per key under a unique constraint on (key, revision), in a new additive table or column. Record the revision of a phone-only tightening the same way.
  - A replay of any earlier statement is refused, whatever its value. No A9 or AF1 contract change for the beta. Monotonic revisions are a follow-up for contracts 1.1: record it in `docs/current/OS-L19.md`.
  - Tests:
    - two consecutive phone-signed loosenings with unordered revisions (the A9 fixture's `aaaa…` then `0000…0005`) both succeed;
    - replaying either statement is refused;
    - a phone-only tightening between them does not block the next loosening.
  - Everything else at 4f4ed8c stands: the other reviewer approved it. This fix round changes only this point and its tests. Post Ready after it, with at most one self-review round, under the hard stop.
- Control, 7 Dec 2026, 05:07 UTC: answer to the `Spec question` by codex-R-OS-F3-cf5746b-1 at cf5746b (phone-only tightening revisions). Accept the reviewer's proposed fix.
  - A9's reply to a tightening carries no phone identity or revision, and the A9 contract stays unchanged for the beta. A phone-only tightening's revision therefore stays local to the phone: Core does not record it, and does not need to, because a tightening only restricts.
  - Core keeps single-use receipts for signed revisions only: a signed loosening is accepted once per (rules key, revision), whatever the order, and a replay is refused.
  - When a bridge reply does carry `phoneId` and `policyRevision`, record it as before.
  - One regression covers it: A9's fixed-shape tightening reply (`ok`, `applied`, `changes` only), then a new signed loosening, which succeeds, then a replay of that statement, which is refused.
  - This replaces the "record the revision of a phone-only tightening" sentence of the 04:14 note. Everything else stands. This fix round changes only this point and its test; then post Ready under the hard stop.
