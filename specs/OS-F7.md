# OS-F7 · The v12 look: tokens, mark, one app bar, navigation, tabs, screens, calendar strip and artwork

Repo: `lemma` · Lane: roadmap · 🔒 needs two approvals: no

## Current state

In progress. It replaces the V11 bundle and keeps its members. Control builds it on the V11 branch.
- Mayank, 11 Dec 2026 17:58 UTC: "start working on the new ui look fix everything in one pr per repo".
- Mayank, 12 Dec 2026: "Yes go ahead build v12 on the v11 branch".

The v12 design package is the source:
- The spec is `v12/docs/v12-spec.md` and the plan is `v12/docs/v12-plan.md`.
- The frames are in `v12/frames/<day|night>/` and the renders in `v12/png/<day|night>/`.
- All of it is on branch `assets-v12`: https://github.com/Mymayankyadav/lemma-control/tree/assets-v12/v12

## What this task is

One builder builds every member below in this one PR, with no merge between them. The PR is titled `OS-F7 The v12 look: tokens, mark, one app bar, navigation, tabs, screens, calendar strip and artwork`, and its body starts with `Task: OS-F7 · Agent: <your name>`. (The bundle was first filed as V12; CI's titles take `OS-F<n>` bundle ids, so it is OS-F7. Its record stays `docs/current/V12.md`.) Never open a PR for a single member.

Members (each spec as written, with the readings below): V11-01, V11-02, V11-03, V11-05, V11-04a, V11-04b, V11-04c, V11-04d, V11-06, V11-07, V11-08, V11-09. Each is at `specs/<id>.md`.

Readings for every member:
- `v11Look` means `v12Look`.
- `assets-v11/v11/screens` means `assets-v12/v12/png` and `v12/frames`.
- `docs/v7/golden-candidates/v11/` means `docs/v7/golden-candidates/v12/`.
- Where a member spec and the v12 spec differ, the v12 spec wins.
- V11-09's checks run with v12's numbers: 44 targets, chips 36 visual with a 44 hit area, text 12 or more, maths 16 or more, bars 56 or 64, icons 22, and the mark only in the phone hub bar or the rail.

Needs: none from outside the bundle.

## Done

Done = every member's Done, Tests and Not lines, read as above. Everything is behind `v12Look`, which works only with `v8Look`. It is off by default and on for Beta testing. With it off nothing changes.

Also in this PR (Owner's Canary walk, 11 Dec 2026), with `v12Look` on: the Welcome sheet's Continue reads as enabled. That means a filled accent button, text on the accent, and 4.5:1 or better.

End-to-end specs that test the v8 look with Beta testing on pin `-v12Look`, as OS-L50 pinned `-v8Look`. No assertion changes.

The tutor's focus bar has one action (Owner, 12 Dec 2026: "Move Pop out into the session sheet"). With `v12Look` on, Pop out Tutor is not in the bar: it is an item in the study session sheet that the timer chip opens (for an exam tutor, in the menu its More opens), with the same name and behaviour. The bar keeps Close, the centred context over its step line, and that one action. `tests/e2e/v12-tutor.spec.ts` covers the v12 pop-out through the sheet; `tests/e2e/popout.spec.ts`, which tests the v7 tutor's pop-out with Beta testing on, pins `-v12Look` like the specs above.

Paths: the union of the members' Scopes, plus the paths below. `scope` and the gate enforce that union (board/tasks.json).

Scope: docs/current/V12.md, docs/v7/golden-candidates/v12/**
Not: the browser's and the Android app's native chrome (their own tasks); V11-10 (the calendar re-pick).

## Notes

- Superseded: the V11 bundle (`specs/V11.md`). Its members carry over unchanged.
- Review rubric: `REVIEW.md`. Reviewers compare the golden candidates with the same-named renders in `assets-v12/v12/png/` and check that the flag being off changes nothing.
