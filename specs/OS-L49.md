# OS-L49 · Website and iPad: Open beside and Pop out (Document Picture-in-Picture)

Repo: `lemma` · Lane: roadmap · 🔒 needs two approvals: no

## Current state

Not started. **Beta 2** (Control, 8 Dec 2026): published from the v9 plan. The plan's documents are in lemma-control `plan/v9/` on main (`00-brief.md` to `10-v8-reference.md`, `reviews/`, `mockups/` sources); the mockup renders and the v8 reference images are on the `assets-v9` branch under the same paths (https://github.com/Mymayankyadav/lemma-control/tree/assets-v9/plan/v9). Section references such as `03 §3.1` or `08 §5` and mockup IDs such as `B15` point there. Mayank approved D27 to D34 on 8 Dec 2026 and asked for every v9 feature in one beta, built in parallel.

> **Control, 8 Dec 2026 22:30 UTC:** OS-L51 sends the Browser destination's saved and recent links through one adapter, `src/features/browser-hub/openBeside.ts`, now in this Scope. If OS-L51 has merged before this task, wire that adapter to your shared Open beside handler (Open beside with `popOut` on, a new tab with it off) and test both. Change nothing else in `browser-hub`. If OS-L51 has not merged, leave the file alone: OS-L51's continuation wires it.

## Specification (v9 plan, 8 Dec 2026)

The website and the iPad cannot embed arbitrary sites, because most refuse to be framed. Instead of a broken iframe, v9 does two honest things (05 §6): links open beside Lemma, and the Owner can pop out the Tutor, a note, the timer or the Reader's Ask into a small always-on-top window that floats over any site browsed in Chrome or Edge. This task is web only and needs no Android work.

Done =
- Behind the new flag `popOut`: `FLAG_DEFAULTS` false with a doc comment naming OS-L49, `true` in `betaDefaults`, extended `tests/unit/flags.test.ts`. With it off, nothing changes.
- **Open beside** (desktop): external links from Lemma open with `window.open` placed beside Lemma's window with a set size, using the Window Management API where permitted for a second screen; if the API or permission is absent, a plain new window. Modifier-clicks and same-origin links keep their behaviour.
- **iPad:** links open in Safari as today, and Lemma shows once the hint "Drag a link to the side of the screen to read it next to Lemma" (dismissed state stored on the device).
- **Pop out:** entry points on the Tutor chat, the current note, the timer and Reader Ask. On browsers with Document Picture-in-Picture the view moves into that window, stays in sync with the main window (same account session, no second login), and returns when the window closes or Pop in is chosen. Other browsers get a small ordinary popup window with the same view. Where neither is available the entry point is hidden.
- The pop-out window shows no Money amounts when Money is locked or amounts are hidden; it follows the app's theme and the reduced-motion preference.
- No new permission prompt beyond what the browser itself shows for Window Management; the app does not request it at load.

Tests: unit tests with fake `documentPictureInPicture` and `window.open` for: API present, absent (popup fallback), blocked popup, Window Management present and absent; flag off; iPad hint shows once; closing returns the view. Playwright at 1180x820 for the popup fallback (Document PiP is not available in the test browser, so it is covered by the fake).
Scope: src/features/popout/**, src/features/browser-hub/openBeside.ts, src/app/v7/V7Shell.tsx, src/features/tutor/**, src/features/reader/ask/**, src/features/focus/**, src/features/settings/**, src/flags.ts, tests, docs/current/OS-L49.md
Dependencies: none (no new npm package).
Not: the Android mini browser (A24, OS-L48); a Lemma for Chrome extension (not planned, 09 §6); any new core route for the pop-out content beyond what the existing views already render.

## Notes

- Rules: `RULES.md`. Builder protocol: `roles/BUILDER.md`. Review rubric: `REVIEW.md`.
- No new dependencies.
- Needs: none · Gate: none · Wave: 8 (Beta 2).
- owner_after_merge: "On a laptop, pop out the tutor and browse another site".
- Check first: where the current note and the timer live in `src/features` (the timer may be under `focus` or `time-log`, the note under `pad` or the tutor). Adjust the Scope with Control if an entry point needs a different folder rather than editing outside it.
- Check: the popped window needs the same stores and Supabase session as the main window. If a view cannot be shared without a refactor, drop that entry point and say so in `docs/current/OS-L49.md`.
- Reviewer focus: feature detection for every API; the flag-off path is unchanged; no data shown in the pop-out that the main window would hide; no focus or keyboard trap.
