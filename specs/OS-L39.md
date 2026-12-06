# OS-L39 · Workspace links and Search "Go to…" open Lemma's browser

Repo: `lemma` · Lane: roadmap · 🔒 needs two approvals: no

## Current state

Not started. Added by Control on 6 Dec 2026: the Core half of A7's "links from the workspace, and Search 'Go to…'" (A7 builds the Android half).

## Specification (Control, 6 Dec 2026, 07:45 UTC)

On the Android app, the Life bridge offers `browserOpen({url?, site?})` (A9's contract; A7 makes it open `BrowserActivity`). Core has no caller yet.

Done =
- A small adapter in `src/platform/browser.ts` reports whether the bridge offers `browserOpen` (feature detection through the platform port; no call when absent) and opens a URL with it.
- **Workspace links:** behind the flag `browserLinks`, a click on an external `http`/`https` link anywhere in the v7 shell opens it in Lemma's browser when the adapter is available. One handler in `V7Shell.tsx`; modifier-clicks, downloads and same-origin links keep their current behaviour. On the web and iPad nothing changes.
- **Search "Go to…":** behind the same flag, when the query is a URL or a bare host name (`arxiv.org`, `https://…`), Search shows a first row "Go to <host>" that opens it through the adapter. The row appears only when the adapter is available.
- Add the flag to `src/flags.ts`, default off, and `true` in `betaDefaults` (DECISIONS.md BETA-FLAGS).

Tests: unit tests for the adapter (present, absent, bridge error), the link handler (external, same-origin, modifier-click, flag off) and the Search row (URL, bare host, ordinary text, adapter absent).
Scope: src/platform/browser.ts, src/platform/bridge.ts, src/platform/port.ts, src/app/v7/V7Shell.tsx, src/app/v7/SearchSheet.tsx, src/flags.ts, tests, docs/current/OS-L39.md.
Not: the Android side (A7); moving the web pin in lemma-android (Control orders it after this merges).

## Notes

- Rules: `RULES.md`. Builder protocol: `roles/BUILDER.md`. Review rubric: `REVIEW.md`.
- No new dependencies.
