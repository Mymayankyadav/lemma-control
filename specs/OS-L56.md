# OS-L56 · Settings: search, Safety check, one consent component, Security as the grants console, auto-save with Undo, and Appearance 🔒

Repo: `lemma` · Lane: roadmap · 🔒 needs two approvals: yes

## Current state

Not started. **Beta 2** (Control, 8 Dec 2026): written by Control from the v9 plan's redesign candidate RC6 (lemma-control `plan/v9/09-roadmap-tasks.md` §4), `01-screen-review.md`, `10-v8-reference.md` and `reviews/settings-security-connections.md`, under REDESIGN-1 (DECISIONS.md). Mayank asked for every v9 feature in one beta, built in parallel (BETA2).

**Targets.** The v8 images are on branch `assets-v9`: `plan/v9/v8-reference/screens/<family>-phone-day.png` and `-night.png` (https://github.com/Mymayankyadav/lemma-control/tree/assets-v9/plan/v9/v8-reference/screens), and the area contact sheets in `areas/`. Families for this task: `settings`, `settings-*` (appearance, reminders, backup, data, delete, capacity, planning, study, study-goal, integrations, beta, advanced, tutor), `settings-security`, `settings-security-granted`, `connections`, `oauth-consent`, `oauth-consent-ready`, `oauth-consent-study`. Precedence (`10` §1): where a v9 document specifies a screen, it wins; otherwise build the v8 image with that family's fixes from `reviews/settings-security-connections.md` (its Improve lines and the area's Top 10). The frozen Today-core and Study layouts (the approved goldens in core's `docs/v7/golden/`) keep their layouts.

🔒 Control, 8 Dec 2026: two approvals, because this task changes the consent and grants screens.

> **Control, 8 Dec 2026 (Beta 2: stacked start):** this task needs OS-L50 (the v8 foundation) in the same repo, so the foreman starts it on OS-L50's branch as soon as OS-L50's PR opens. Use OS-L50's tokens and components (`AppBar`, `Sheet`, `Snackbar` with `useUndo`, `ListRow`, 48 px controls, `Skeleton`, `Banner`, `UniversalBarSlot`, `--dock-safe-area`) and do not restyle what OS-L50 owns. Everything here is behind `v8Look` (added by OS-L50; no new flag unless this spec names one): with it off, the screens are unchanged.

> **Control, 9 Dec 2026 03:30 UTC (answer to the hand-off on PR #2063, "Notes for Control"):** OS-L56 adds **no migrations and no new server commands**; its Scope stays as it is, and grant semantics do not change (see Not). Revoke with Undo: the existing revoke command runs when the 5 s Undo window closes (or at once when the page is hidden or left), and Undo inside the window cancels it before it is sent; the row shows "Revoking…" meanwhile. Revoke all asks for confirmation, runs at once and has no Undo. Right before sending a deferred action, re-read the grant and drop the action if it changed. Where no existing command can revoke a grant exactly (for example an archived Exam grant), show it read-only with where it is managed, and list the gap in `docs/current/OS-L56.md`. Life finalization and Undo checking the suspension and authorization revision inside the write transaction is server work for a later task: file what you reproduced as a `bug` issue with exact steps. When the scoped Done is met, post Ready. Reviewers: the missing server checks are not a finding.

> **Control, 9 Dec 2026 06:45 UTC (triage after three review rounds on PR #2063):** approved once on `51426f5` (R-OS-L56-51426f5-2). Round 3's only finding, the Lemma bar's `/settings privacy` route losing the local search-history control, was fixed in review at `2621c26` with a Chromium regression. Two more reviews of `2621c26`: check that fix and anything the diff since `51426f5` touches; the earlier rounds' findings are settled. The Harden notes in the approval (for example `useDeferredRevocations.ts:85` with service workers blocked) are not merge-blocking.

## Specification (Control, 8 Dec 2026)

The structure of Settings is right, but finding things is slow and consent texts differ from screen to screen (`01` §3 Settings, `reviews/settings-security-connections.md` Top 10 items 1, 3, 4, 5, 7, 8, 9 and 10). The answers to `01` §4 questions 3 and 4 follow the plan's lean (Control, 8 Dec 2026): Security stays its own destination and is the single console for grants, with a Safety check card in Settings.

Done =
- **Settings search** at the top: it finds every row by its label and synonyms, shows the breadcrumb, and opens the row highlighted. Rows show their current value as secondary text.
- **Safety check** card at the top of Settings: connections, sites Claude may use, devices and passkeys, each with its status and one action, read from the existing Security data.
- **One consent component** used by OAuth consent, connections and the website's site-access screens: what it can read, what it can propose, what it cannot do, how long, and how to revoke, with real button labels ("Allow read-only", "Deny"). The meaning of every consent stays as today: on the website, site access can only be seen and revoked, never granted or loosened (D26); OAuth scopes are unchanged.
- **Security** is the console for grants: active grants with expiry, one-tap Revoke with Undo, Revoke all, the audit log and What Claude saw, passkeys. Connections and Integrations link to it instead of keeping parallel lists; duplicate screens (Beta and Advanced, Study and Advanced study, Tutor connector) are merged into one source per concept with links.
- **Auto-save with Undo:** toggles and fields save at once with a "Saved · Undo" snackbar; per-card Save buttons and "preview" pages and wording go. Destructive actions keep a confirmation only when irreversible (Delete account with typed confirmation and data counts).
- **Reminders:** a master switch that disables its dependents, quiet hours, a link to the system notification settings, 3:1 toggle borders.
- **Appearance:** System · Day · Night, colour theme for day and for night (every existing theme), text size to 200 %, reduce motion, high contrast, OS-L50's Muted background switch, with a live preview.
- Number spinners become 48 px steppers, sliders or native pickers; headers are Back + title + breadcrumb eyebrow everywhere.

Tests: unit tests for the search index over every settings row, auto-save and Undo, the consent component's states (every consent screen renders Can read · Can propose · Cannot · Expires · Revoke), that the website offers no grant or loosen action for site access, Revoke with Undo, and the reminders master switch; e2e for search to row, Appearance preview and Delete account's typed confirmation. Every screen this task changes gets Playwright captures at 390x844 and 1180x820, day and night, with `v8Look` on, compared by the reviewer with the v8 image named in Current state (REVIEW.md design rules). Flag off: the existing tests and captures pass unchanged.
Scope: src/features/settings/**, src/features/security/**, src/features/oauth-consent/**, src/app/v7/PageHeaders.tsx, src/app/routes.tsx, tests, docs/current/OS-L56.md
Dependencies: none (no new npm package).
Not: Settings › Browser on the phone (B32, native) and "Open links from Lemma in" (OS-L48); any change to OAuth scopes, grant semantics or the never-ask list; backup and restore internals (P3).

## Notes

- Rules: `RULES.md`. Builder protocol: `roles/BUILDER.md`. Review rubric: `REVIEW.md`.
- No new dependencies.
- Needs: OS-L50 (stacked) · Wave: 8 (Beta 2). 🔒 two approvals.
- owner_after_merge: "Settings: search for “reminders”; read the Safety check; revoke a connection and Undo; change text size and theme in Appearance".
- Check first: every place a consent or grant is shown (`src/features/oauth-consent/**`, `src/features/security/**`, Life's connections), and the tests that pin OAuth consent copy.
- Reviewer focus: consent meaning unchanged; no grant or loosen path on the website; Revoke and Undo really revoke and restore; no preview wording left.
