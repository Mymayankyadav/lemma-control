# OS-F9 · Phone fixes before release-v2: tutor keyboard, header under the status bar, Needs you and the More sheet

Repo: `lemma` · Lane: roadmap · one approval · builder: Control (`owner-setup-control`)

## Current state

The Owner checked the release-v2 Canary (lemma-android main 6d05950, web-2026.12.13.2 from Core 4cf0140) on his phone with Beta testing on, 13 Dec 2026, and found:
1. The tutor's own keyboard (study session composer, `src/features/tutor/TutorKeyboard.tsx`) is cut off on the right: the top row ends at `i` (no `o`, `p`), the middle row at `k` (no `l`), the third row has no backspace and the enter key is clipped. "This keyboard was supposed to look like Gboard for Android user."
2. On Progress (Log tab) the page header is drawn under the Android status bar: the title collides with the clock and notification icons. Today's header is placed correctly.
3. Today's Needs you rows use outlined "Open" and "Watch" buttons that differ from frame `today-after-phone` ("completely different than v12 screens. Or straight up looks ugly").
4. Today's "…" opens a bottom sheet titled More with one row (Settings) and Cancel, which looks unfinished.

## Specification

Done:
- Tutor keyboard: on a 360–430 px wide phone every key is visible and tappable, in Gboard's layout: `q w e r t y u i o p` / `a s d f g h j k l` (inset half a key) / shift, `z`–`m`, backspace / `?123`, comma, the math key (∀∃), space, period, enter. Keys share the width evenly with Gboard-like gaps and rounded keys in v12 tokens; nothing overflows at 320 px; landscape and tablet keep all keys too. Existing behaviour (notation, writing aid, symbol pages) is kept. When the device keyboard is used instead, nothing changes.
- No page header is drawn under the status bar: every hub, sub-page, tab row and sheet that pins to the top honours the top safe-area inset in the Android app (edge-to-edge WebView) and in a browser. Check every route of the v12 audit list, not only Progress.
- Needs you rows match frame `today-after-phone` (and `-ipad`, `-web`); the frame wins on looks, actions are kept.
- The Today "…" menu becomes what the frames draw (look for it in the v12 frames; if no frame draws it, a v12 menu with the actions Today really has, not a sheet with a single row).
- From the Owner's screen recording (13 Dec 2026, his real account): Study › Review shows "Loading review decks…" then "No cards yet" although Today says "Review 20 cards" and Paths shows 36 overdue: the Review tab shows the due cards. Calendar's Day view finishes loading (no lasting grey skeleton). App start goes splash → a loading state like frame `today-loading` without a full-screen bare skeleton or a long "Finding your next step…".
- Fix any other layout bug of the same kind you find on the way (a header or control under a system bar, clipped controls).
- With `v12Look` off nothing changes. Each fix has a regression test (unit or e2e) that fails without it. Never skip, retry or loosen a test; no new dependencies; never raise the ui-lint ratchet.
- Golden candidates: update only `docs/v7/golden-candidates/v12/**` for changed screens.
- Record in `docs/current/OS-F9.md`.
- PR title `OS-F9 Phone fixes before release-v2`, body line 1 `Task: OS-F9 · Agent: owner-setup-control`.

Frames: lemma-control branch `assets-v12`, `v12/png/<day|night>/` and `v12/frames/`. The Owner's screenshots are attached to the order.

Tests: the affected unit tests and e2e specs, and the fast gate.

Scope: src/**, tests/e2e/**, tests/unit/**, docs/v7/golden-candidates/v12/**, docs/current/OS-F9.md

No skipping, retrying or loosening tests; no new dependencies.
