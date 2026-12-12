# v12 parity job — owner's brief (Mayank, 12 Dec 2026, verbatim)

Workflow (owner): Opus max helper (main chat) does the coding and work; threads push, run CI and fetch results; Lemma Control (Resume work session) does merging, PRs, board, reviewers.

Goal: every screen of Lemma, on the web and in the Android app, matches its v12 frame exactly, with Beta testing on, day and night, at phone size, plus tablet and desktop where a frame exists. Work across all three repos until nothing is left.

Reference: lemma-control branch assets-v12.
- The frames are v12/png/<day|night>/*.png, and v12/frames/ has the HTML of each.
- The rules are v12/docs/v12-spec.md: tokens, type, spacing, icons, the app bar, navigation, sheets and artwork.
- The frame is right. Where the frame and the spec disagree, ask Control; don't guess.

Who owns what:
- Web screens (Today, Study, Calendar, Life, Progress, Money, Reader, Settings, sheets, the tutor, sign-in) → core lemma. Core's v12 work is PR #2171. Until it merges, branch from its branch ccr-ea8ecf45-ypiz5j; after that, from main.
- Browser screens (toolbar, address sheet, tab switcher, menus, site info, downloads, find, private browsing, Ask panels) → lemma-browser, the browser kit.
- App-only screens (launcher entry, share screens, mini browser, session pane, Watch/Drive, Phone data, Health, IMSC) → lemma-android.
- The web build the app carries is moved only by Control, after #2171 is released. Until then, check web screens in the browser, not in the app.

Step 1: map every screen.
- List every frame in v12/png against the real screen and route that should look like it.
- Also list every real screen, menu, sheet and drawer that has no frame.
- Send this map to Control first. Control keeps it in lemma-control as parity/v12.md and files a board task for each group of fixes. Work only on filed tasks, one helper and one branch per task.

Step 2, for each task, repeat until no difference is left:
1. Capture the screens on your branch's head:
   - Web: Playwright in Chromium at 390x844 (1180x820 and 1440x900 where a frame exists), flags v8Look,v12Look, Beta on, the demo data, day and night.
   - Browser and app: dispatch the lemma-android phone-walk workflow on a scratch branch that merges your branch with rules/phone-walk; for a kit task, the scratch branch also sets app/browser/kit.sha to your kit commit. At most 2 runs per task. Never merge or push the scratch branch elsewhere.
2. Put each frame and its screen side by side at the same scale, day and night.
3. List every difference: layout, controls present or missing, order, colours (token table), type sizes and weights, icons, spacing, corner radii, shadows and scrim, text cut off or wrapping, grey platform buttons, blank or covering panels, old v8 parts still showing.
4. Fix every difference inside the task's Scope. Report anything outside it to Control with the screenshot pair, and Control files it.
5. Run the repo's checks and the tests the spec names. Add tests for what you fixed. Never skip, retry or loosen a test, never raise a lint ratchet, and add no dependencies. With v12Look off, nothing may change.
6. Back to step 1 of this loop.

Branches and hand-off:
- Push to claude/<task id in lowercase>-<4 random letters>. Every commit ends with "Agent: owner-setup-control". Don't open PRs: Control opens them, tests, runs the emulator, posts Ready and starts the reviewers.
- If you can't push, dispatch or download artifacts, put the patch and notes in the project files and message Control. Control pushes it, runs the walk and sends you the screenshots.

You are done with a task when you send Control:
- the branch and head commit;
- the checks run;
- the walk run link;
- the side-by-side pairs for every frame in the task, day and night;
- the difference list, with each item marked fixed, filed as #<issue>, or real content only (page text, counts, times; nothing else counts).

The whole job is done when every row of parity/v12.md is matched, or has a filed task. "Close enough" is not done.
