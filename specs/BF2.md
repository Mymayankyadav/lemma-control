# BF2 · Page maps, step runner and driving 🔒

Repo: `lemma-browser` · Lane: roadmap · 🔒 needs two approvals: yes (B12, B14, B15 is 🔒)

## Current state

Not started. A bundle (Control, 5 Dec 2026, for the beta): it replaces one PR per member.

## What this task is

One builder builds every member below in this one PR, in this order, with no merge between them. The PR is titled `BF2 Page maps, step runner and driving 🔒` and its body starts with `Task: BF2 · Agent: <your name>`. Never open a PR for a single member: `scope` and the gate know the members only through BF2.

1. B12 · Page maps and redaction 🔒: https://github.com/Mymayankyadav/lemma-control/blob/main/specs/B12.md
2. B14 · Step runner, tabs and pause 🔒: https://github.com/Mymayankyadav/lemma-control/blob/main/specs/B14.md
3. B15 · Driving band, approval sheet, Your turn 🔒: https://github.com/Mymayankyadav/lemma-control/blob/main/specs/B15.md

Needs (from outside the bundle, all merged before this starts): B4, B3, B11.

## Done

Done = every member's Done, Tests and Not lines, exactly as each member spec states them (copied below; the member spec wins if they differ). A missing member Done line or test blocks the whole bundle, as for any task (RULES.md row 4).

Paths: this PR may change the union of the members' Scopes, plus `docs/current/<member>.md` for each member and `docs/current/BF2.md`. `scope` and the gate enforce exactly that union (board/tasks.json).

Order: B12 (page maps and redaction), B14 (step runner, on B12's page maps and B3's trusted input), then B15 (driving band, approval sheet, Your turn). This bundle is on the beta's critical path: AF1 and OS-F4 wait for it.

## How to build a bundle

- One commit or more per member, each message starting with the member ID (for example `B12: …`), so reviewers can follow the parts. Every commit carries `Agent: <your name>`.
- The PR body has one section per member: how each Done line is met and which tests prove it.
- Write one `docs/current/<member>.md` note per member that changes what exists.
- No feature flags in this repo unless a member spec names one: these features reach testers in the beta app (DECISIONS.md BETA-FLAGS).
- Post Ready only when every member is complete. If your session ends first: push, and write the hand-off note naming the members that are complete and the next one to build; the continuation finishes the rest in this same PR.
- Reviewers: review against every member spec and REVIEW.md. A blocking finding in any member is a blocking finding for the bundle.

## Members

### B12 · Page maps and redaction 🔒

Done = The extension builds page maps with element refs, roles, names, states, `autocomplete` and `type`, form actions; removes hidden and zero-width text; masks sensitive fields; caps maps at about 6,000 tokens; supports `sinceLast`, viewport, page and element scope, and an optional blurred screenshot.

Tests: Fixtures with hidden text, password and card fields, shadow DOM and iframes; the size cap.

Paths (member Scope): guard-extension/pagemap/**, agent/PageMapper.kt, sanitiser/**, tests.

Not: Classification (B16).

### B14 · Step runner, tabs and pause 🔒

Done = `StepRunner` performs navigate, back, forward, reload, tab open, switch and close, click, type, select, check, scroll and download through trusted input; refuses typing into sensitive fields; pauses on your touch, key press, keyboard, leaving, locking or picture-in-picture; session state machine; up to 8 tabs per session.

Tests: Pause before the next step after a touch (U5); each step type on fixtures.

Paths (member Scope): agent/**, tests.

Not: Band and sheets (B15).

### B15 · Driving band, approval sheet, Your turn 🔒

Done = Native band (driving, waiting for you, your turn, you are driving), approval sheet with element crop and exact fields, 400 ms tap guard, 2-minute timeout counted as Block, Your-turn prompt with highlight, blocked toast, "C" tab badges; colours and type from `LemmaTokens`; as in `mockups/03`–`06`.

Tests: Screenshot tests in both themes; TalkBack labels; timeout.

Paths (member Scope): approvals-ui/**, tests.

Not: Workspace screens.

## Notes

- Rules: `RULES.md`. Builder protocol: `roles/BUILDER.md`. Review rubric: `REVIEW.md`.
- Dependencies: only those named in a member spec or approved in `DECISIONS.md` (D5).
- Control triage, 5 Dec 2026, 14:20 UTC (after 3 review rounds, head `3657b2d`): the findings are real, and BF2 may take two more rounds (cap 5). The continuation fixes all six findings of `R-BF2-3657b2d-1` and `R-BF2-3657b2d-2`, each with the fixture the reviewer named: (1) the screenshot covers the full painted extent of editable regions or is suppressed; (2) native input is bound to the verified live target, with a layout-change fixture; (3) the request preview keeps JSON scalar types; (4) an approved POST answered with a redirect records the write as sent and judges the redirect under its own policy; (5) visually hidden text (same foreground and background) stays out of both maps; (6) request-bound approvals prove redaction of the target crop, so unrelated page content cannot suppress a valid approval. Reviewers of later heads: block only for a finding in code changed since `3657b2d`, a B5 safety finding, or a Done item still unmet. Put other edge cases under Notes as bug reports for Harden (the feature stays behind its flag, default off).

- Control triage, 5 Dec 2026, 19:55 UTC (round 5, head `62ef9fd`): the continuation fixed the three findings on `7e746d8` (a proved backdrop before hiding same-colour text, contained motion in the crop proof, delivery reported before the confirmation GET). For this round and later ones, a finding where Lemma is stricter than needed (visible text left out of a map, a crop proof refused, an approval aborted because a proof fails) is a Note with its steps for Harden, unless it breaks a listed fixture or the main flow of mockups 03–06 on an ordinary page. A finding where something leaks or misfires stays blocking: hidden or masked content in a map, screenshot, preview or audit row; input reaching a control other than the verified one; a write recorded wrongly (sent as failed, or failed as sent).
- Control triage, 5 Dec 2026, 21:59 UTC (after round 5, head `62ef9fd`; cap now 6): all three findings stay blocking under the 19:55 rule, because each one leaks or misfires. The continuation fixes them with the fixtures the reviewers named: (1) the backdrop proof counts only paint that overlaps the text's own box, so a shadow, filter or generated decoration elsewhere on the page no longer voids it; add the disjoint-shadow card beside the layered-heading fixture and keep the transparent-frame and layered-background cases visible; (2) the original write counts as delivered once its response status arrives, whatever happens to the body afterwards; a delayed and an interrupted 200 or 201 response in the held-request fixture are audited as sent, and the guard post-check still runs; (3) the held-request preview and its release apply the page's known credential values, as the page map does: such a value is masked in the preview, and a request carrying one is refused. Round 6 reviewers check these three and the main flow of mockups 03–06; a new finding is blocking only if it leaks or misfires as defined at 19:55.
- Control triage, 6 Dec 2026, 03:08 UTC (after round 6, head `38d4aa5`; cap now 7): round 6 confirmed the three round-5 fixes (receipts at 200 and 201 before the body, known credentials masked and refused in assembled fields). Its three new findings stay blocking under the 19:55 rule, and the continuation fixes them: (1) **the backdrop proof fails closed.** Two rounds in a row found paint the proof misjudged (a transformed card's shadow, a descendant inside a disjoint overflow clip). Stop refining the geometry: if any paint that might overlap the text's box comes from a transform, a shadow, a filter, a clip or generated content that the proof cannot bound exactly, the backdrop counts as unproven and same-colour text stays hidden (out of both maps and out of names that reference it). Visible text left out in those cases is a Note (stricter than needed), not a finding. Keep the scaled-card-with-shadow and clipped-descendant fixtures, and the visible layered-heading and transparent-frame cases. (2) A confirmed write is audited as sent even when its guard post-check is still pending at the step deadline; the post-check stays required before any further input. (3) The link approval sheet shows a screened display address (the map's credential screening); the exact URI stays only in the guard.
- Control, 6 Dec 2026, 03:17 UTC: cap 8. If the fix from `C-BF2-8` does not pass review, the next continuation is BF2's last review cycle and runs on GPT-6.2 Astra Max with the thoroughness line (foreman/SPEC.md, "Last review cycle"; Mayank, 6 Dec 2026).
- Control triage, 6 Dec 2026, 06:15 UTC (after round 8, head `78d13e5`; cap now 9): the Astra cycle (`C-BF2-9`) fixed round 7. Round 8's two findings stay blocking under the 19:55 rule: one misfires into a sensitive field, one leaks text nobody can see to the AI. Both fixes fail closed. (1) **No AI text lands in a field that is sensitive when the edit lands.** Re-check eligibility after the page's `beforeinput` handlers in a way that does not depend on the page letting the event propagate. When eligibility changed or cannot be confirmed, cancel or revert the edit before any page `input` listener sees it, and fail the step as a sensitivity refusal. The fixture asserts what `R-BF2-78d13e5-1` asked: zero value change and zero input events on both editors when the field turns into an OTP field during `beforeinput` (the GeckoView behaviour the builder observed in Firefox 145). (2) **Text counts only where a person could see it.** Fixed-position text (itself or through a fixed ancestor) counts only where its box meets the viewport; other text only inside the document's scrollable extent. The same rule applies to text used for a control's name. Fixture: fixed text beyond the right edge and beyond the bottom edge, beside ordinary text below the fold that stays in the map. The next continuation is BF2's last review cycle (Astra Max, thorough). If its fix does not pass, Control takes BF2 to Mayank.
- Control, 6 Dec 2026, 09:35 UTC (answers the hand-off: the self-review found that a nested document replacement removes the capture listeners, then the page re-enables the original editor, and native input reaches it; `GeckoEditorTest.test_reenabled_editor_after_nested_reopens_receives_no_native_input` fails for input and textarea). This is H3 (a sensitive-input guarantee) and blocks. Do not try to out-race each replacement trick: fail closed. Before every native input dispatch, the native driver requires fresh proof that the guard is live on the exact document and element it is about to type into. For example, a per-step nonce that the guard's capture listener on the current document echoes back, checked natively, plus a check that the element's document is the one the guard attached to. If the document was replaced, the listener is gone, the element moved to another document, or the proof is missing or stale, dispatch nothing and fail the step as a sensitivity refusal. The guard can re-attach for the next step. Then the failing test passes because no native input is sent: zero value change and zero input events on both editors. Keep every earlier fail-closed fixture green. This round is the fix plus the self-review loop in BUILDER.md, nothing else.
- Control, 6 Dec 2026, 15:21 UTC (head `5a47d52`; Mayank: a new chat on GPT-6.2 Astra Max takes over; the previous chat stops): since round 8 (05:30 UTC) the builder's self-review has run ten rounds, and each finds another hostile-page edge case, so the loop does not end. This round replaces the open-ended self-review for BF2. (1) Merge origin/main (no rebase, no force-push): BF1 and BF3 merged, and `testing/src/main/java/org/lemma/browser/testing/FixtureServer.java` and its `fixtureTest` conflict; keep both sides' fixtures. (2) Keep every correction already pushed. Finish a half-done correction only if it closes a fail-open path. (3) Run one fresh whole-diff self-review and fix only fail-open findings, each with a regression test. A path is fail-open when AI text or native input can reach a field that is sensitive at that moment, or page text nobody can see reaches the AI. A guard that refuses, stops or hands over to the user fails closed and does not block. Record every other finding under "Known gaps (Harden)" in docs/current/BF2.md with its reproduction. (4) Run the suites that work, push, add `ready` and post Ready. Round 9's reviewer applies the hard stop.
- Control, 6 Dec 2026, 19:47 UTC: CI fix round. PR #11 has three approvals at 32a88cc, but the first full-e2e run on this branch failed 4 of the BF2 emulator tests in `FixtureTest`: `testBf2HeldGeckoRequestApprovals` (the CLICK step failed before approval), `testBf2TrustedStepsAndOwnerPause` (a required value was null), and `testBf2WarmGraphiteApprovalScreenshotAndTalkBack` and `testBf2WarmPaperApprovalScreenshotAndTalkBack` (a null `toString()`). Log: https://github.com/Mymayankyadav/lemma-browser/actions/runs/47689701803/job/146209198856. These tests never ran before. Fix the code, or a genuinely wrong fixture setup, so all four pass. Never loosen, skip or delete them. Check first whether 32a88cc (glyph visibility proofs in `page-map.js`) now rejects the fixture's click targets. If the cause is a real fail-closed refusal of a visible target, fix the proof, not the test. Push, then post Ready. Reviewers then re-review only the diff since 32a88cc under the hard stop.
  - Control, 6 Dec 2026, 20:28 UTC: once lemma-browser rules PR #22 has merged, verify the fix before Ready. Push, then put `Emulator tests: FixtureTest#testBf2HeldGeckoRequestApprovals, FixtureTest#testBf2TrustedStepsAndOwnerPause, FixtureTest#testBf2WarmGraphiteApprovalScreenshotAndTalkBack, FixtureTest#testBf2WarmPaperApprovalScreenshotAndTalkBack` in the PR body and add the `e2e-check` label (roles/BUILDER.md). When those pass, remove that line from the body, add `e2e-check` once more for the full run, then post Ready. Until #22 merges, Control starts the full run on the fix head.
- Control, 6 Dec 2026, 20:40 UTC: full-e2e on 00a3b19 (approved twice) now passes the two Warm screenshot and TalkBack tests. Two still fail. `testBf2HeldGeckoRequestApprovals` fails with `ExecutionException: IllegalStateException: Check failed.`, and `testBf2TrustedStepsAndOwnerPause` fails with `NoSuchElementException` at `Bf2DriveFixture.run$target` (Bf2DriveFixture.kt:648). Log: https://github.com/Mymayankyadav/lemma-browser/actions/runs/47697122776/job/146232571160 (the instrumentation job). Fix only these two. The same rules apply: never loosen a test, and verify with the emulator check before Ready.
- Control, 6 Dec 2026, 21:40 UTC: final rounds for reviewers. From now on, a BF2 reviewer does not push fixes. Post `Approve` or `Rework` with the exact blocking finding. A reviewer's fix (32a88cc) was never run on the emulator and likely caused the CLICK failures. Review only the diff since 00a3b19, the last head approved twice, under the hard stop (H1–H4). Before approving, confirm that `full-e2e` on the head is green or still pending; if it failed, post `Rework` naming the failing tests.
