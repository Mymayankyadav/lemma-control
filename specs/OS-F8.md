# OS-F8 · v12 parity on the web: every screen as its frame

Repo: `lemma` · Lane: roadmap · one approval · builder: Control (`owner-setup-control`); the code comes from the main-chat helper for this repo

## Current state

Owner, 12 Dec 2026: "Figure out way to fix everything by tommorow. Maybe all issues fixed in one pr each repo. I don't see a reason why this should take weeks. I suggest do all the task one and verify them in single emulator run. Optimize the way". So the v12 parity tasks of `parity/v12.md` section 4 ship as one PR per repo; the member specs (`specs/VPnn.md`) keep the detail.

Members: VP01 core chrome, VP10 Today, VP11 search, VP12 Study hub, VP13 Path, VP14 round and tutor, VP15 Reader, VP16 Life and Progress, VP17 Settings, VP18 Money, VP19 calendar, VP20 calendar new screens, VP21 Goals & habits, VP22 Mindful.

## Specification

Done:
- **Parity:** every frame of the member tasks' families in `parity/v12.md` (lemma-control branch `assets-v12`, `v12/png/<day|night>/`) matches its real screen with Beta testing on, day and night, at every size the family has (phone 390×844, tablet 1180×820, desktop 1280×800). The PR body has the side-by-side pairs (frame and the screen on the PR head, same scale) and one difference list in which every item is fixed, filed (outside Scope), or real content only (page text, counts, times). The reviewer requests changes for an unexplained difference.
- **Every layout or UI bug** seen on the way is fixed too (Owner, 12 Dec 2026): text cut off or overlapping, controls off screen or under the gesture bar, blank or covering panels, wrong scroll, night colours, targets under 44×44, missing or wrong TalkBack names.
- **Decisions** (Owner and Control, 12 Dec 2026): the frame wins on looks; where frame and app disagree on behaviour, keep the behaviour, match the look and list it. Desktop is 1280×800. No Components page. Mindful and Goals & habits are built as drawn but non-functional ("Coming soon": no data, no writes, no tables or migrations). The calendar is built as the picks' frames. Today's body is redesigned to its frames.
- With `v12Look` off nothing changes. Tests for what changed; never skip, retry or loosen a test, never raise a lint ratchet; no new dependencies; no migrations.
- Record in `docs/current/OS-F8.md`.
- Verification: Playwright Chromium on the PR head, flags `v8Look,v12Look`, Beta on, the demo data, every route, sheet and menu of the members, day and night, at the three sizes. The core e2e and design-lint gates pass.
- PR title `OS-F8 v12 parity on the web`, body line 1 `Task: OS-F8 · Agent: owner-setup-control`.

Tests: typecheck, lint, the affected unit and e2e tests, `tests/e2e/v12-*.spec.ts`, the UI gates.

Scope: src/**, public/artwork/v12/**, tests/e2e/**, tests/unit/**, docs/v7/golden-candidates/v12/**, docs/current/OS-F8.md

Not: `supabase/**` (no migrations), `docs/v7/golden/`.

No skipping, retrying or loosening tests; no new dependencies.

## Method (Owner, 12 Dec 2026)
Work in passes, not screen by screen:
1. Compare first: screenshot every screen this task covers (day and night, each device size) and set each next to its v12 frame. Write one gap list of every difference, with its frame id and screenshot, before changing any code.
2. Fix pass: fix everything on the gap list in one pass.
3. Re-check: build again, screenshot again, compare again, and write the remaining list.
4. Repeat 2 and 3 until what remains is small: the same layout, structure, components, colours, type and spacing as the frame, give or take a few pixels. Push after each pass. The PR body lists each pass, its gap count and the remaining list.
Not gaps (Owner, 12 Dec 2026): different data or content (names, numbers, dates, text length, how many items), anything the platform draws (status bar, keyboard, system sheets), and Mindful and Goals staying "Coming soon". Many frames have their own rendering or layout bugs (clipped or overlapping text, misaligned items, broken spacing, missing icons): do not copy those. Follow the frame's evident intent and note each such frame in the remaining list as "frame bug".
