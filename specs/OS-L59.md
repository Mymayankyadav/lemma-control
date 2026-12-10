# OS-L59 · Companion relay and capture prefill in core 🔒

Repo: `lemma` · Lane: roadmap · 🔒 needs two approvals: yes (new migrations deploy to production on merge; the signed device upload path and the chat relay)

## Current state

Built 10 Dec 2026 by three chats (chat-590141#s8nx, chat-590142#k7pm, chat-590143#v4qd) on branches `task/OS-L59-owner-message`, `task/OS-L59-delivery` and `task/OS-L59-capture-prefill`, from a prompt Control wrote (Mayank, 10 Dec: "Give me prompts for remaining coding tasks"). Control merges the three into one PR branch.

Why: Beta 2's Companion (B34, B35) cannot reach Claude in the app. On core main, `public.life_browser_events` allows kind `owner_message`, but only `service_role` may insert and nothing writes it, and `browser_read op=next` returns only step results. The 9 Dec notes in specs/A24.md and specs/B34.md deferred the Core `owner_message` writer and its delivery to "a later task"; this is that task's core half (A27 is the app half). A26's Make a card and Save to notes also need routes that open a prefilled draft.

## Specification

Done =
- **Owner message (contract A).** The signed cobrowse upload (`supabase/functions/mcp/life-device-cobrowse.ts`, domain `lemma.cobrowse-upload.v2\0`, the existing envelope, frame and P-256 verification) accepts a third variant `{kind:'owner_message', message:{text, capture_ids}}`: text of 1 to 2,000 code points, 0 to 4 capture ids. The upload's id is the event id. It is accepted only for an active session this device and owner own with a chat attached now; capture ids must be this owner's eligible captures in the same session. It inserts one `life_browser_events` row of kind `owner_message` (payload at most 8 KB) and returns 204. An exact signed retry returns 204 without a second row or sequence. Malformed or badly signed input returns 400; authorization or commit failures 409. Contract `contracts/v2/owner-message.*` with fixtures, registered in `contracts/manifest.json`.
- **Delivery (contract B).** `browser_read {op:'next', session}` on an attached session returns pending owner messages first, as `{status:'done', session, payload:{kind:'owner_messages', messages:[{id, seq, text, capture_ids, created_at}]}, untrusted:true}`, in seq order, at most 20 per call, each delivered once per attachment (a server-side cursor per owner, session and attachment version). With none pending, `next` behaves exactly as before. A test shows a v2 `say` view step reaches the enrolled phone's command-claim path with its text intact.
- **Capture prefill (contract C).** `#/cards?new=1&front=&back=&source=&title=` opens a prefilled card draft in the legacy, v6 and v7 editors; `#/notes/new?text=&source=&title=` opens a prefilled quick note in the existing Notebook/Quick capture composer. Nothing saves until the owner taps Save. Sources must be absolute http(s) URLs; oversized text is shortened at a code-point boundary with a visible notice.
- Migrations are additive only (new tables revoke browser writes; new functions are `security definer`, `search_path = ''`, executable by `service_role` only, and trust provenance settings only for `service_role`).
- `docs/current/OS-L59.md` (and the per-part notes) record the contracts, the routes and their limits.

Tests: SQL in `supabase/tests/cobrowse_01.sql` and `tests/mcp/sql/cobrowse.mjs`; MCP tests in `tests/mcp/life/*.test.mjs`; contract tests in `tests/unit/contracts/`; route tests in `tests/unit/capture/`. Never delete, skip or loosen a test.
Scope: contracts/manifest.json, contracts/v2/owner-message.*, src/contracts/index.ts, supabase/functions/mcp/browser-cobrowse-wire.ts, supabase/functions/mcp/life-device-cobrowse.ts, supabase/functions/mcp/browser-relay.ts, supabase/functions/mcp/browser-wire.ts, supabase/migrations/*_os_l59_*.sql, supabase/tests/cobrowse_01.sql, src/app/App.tsx, src/app/v7/QuickCaptureSheet.tsx, src/features/capture/**, src/features/cards/**, tests, docs/current/OS-L59*.md
Dependencies: none
Not: the phone's transport and signer (A27); the Kit's hand-off entry point (B41); any change to existing migrations or functions.

## Notes

- Rules: `RULES.md`. Builder protocol: `roles/BUILDER.md`. Review rubric: `REVIEW.md`.
- Wave 9 (Beta 2 completion). Review: Claude crew, two reviewers. `supabase/**` gets the additional scrutiny AGENTS.md describes: read both migrations line by line.
- Reviewer focus: the owner-message writer's authorization (enrolled key, Stop generation, active session, the attached chat resolved server-side, capture ownership), replay safety (the digest receipt), and that delivery cannot leak another owner's or another attachment's messages.
- owner_after_merge: "After A27 is in a Canary: attach a chat to the Companion and send it a message"
