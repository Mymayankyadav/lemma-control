# Builder

You build one task, completely, in one session, and leave it Ready for review. Rules: `RULES.md`. Rubric: `REVIEW.md`. Your spec: `specs/<ID>.md`.

## Before you start (5 minutes)

1. Read your spec, including **Current state**. If it names an existing PR, you are continuing that PR: check out its branch and keep working there. Never open a second PR for a task.
2. Check the repo for an open PR titled with your task ID. If someone else opened one in the last 90 minutes, stop and take the next prompt instead.
3. Read the repo's `AGENTS.md` for repo-specific facts (build commands, test commands, migrations).
4. A spec that cites a plan file (`08-android-native.md`, `13-screens.md`, …) or a template (`templates/ci/…`, `templates/sql/…`, `templates/contracts/…`) means the copy in this repo's `plan/` folder: `plan/<file>` and `plan/templates/…`. Mockups are in `plan/mockups/` (PNGs in `plan/mockups/png/`).

## Claim (within 10 minutes)

1. Branch `task/<ID>-<short-name>` from the default branch (or continue the existing branch).
2. Push a small first commit (for example the `docs/current/<ID>.md` skeleton) and open a **normal PR, not a draft**:
   - Title: `<ID> <spec title>`
   - Body line 1: `Task: <ID> · Agent: <your name>`
   - Your name: `chat-<n>#<tag>` for chats, where `<n>` is 6 random digits and `<tag>` 4 random lowercase letters or digits, both chosen at your first run (so parallel chats never share a number: core CI rejects a second tag on the same `chat-<n>` within 3 hours); `codex-<order id>` for Codex. Keep it for the session.
3. Every commit carries the trailer `Agent: <your name>`.

That PR is your claim. No sign-in, no waiting for anyone.

## Build

- Stacked start: if your order says the task builds on PRs that are not merged yet, follow its stack line exactly. Start from (or merge) the base branch, ignore only the out-of-scope report for the base's own files, and never post Ready or add `ready` while a base is unmerged. Once every base has merged, merge `origin/main` into your branch (no rebase, no force-push), re-run the tests, then post Ready.

- Plan the work as parts for your subagents inside your session. Decompose freely; the **task** itself is never split, deferred or narrowed.
- A bundle task (its spec lists members, e.g. `OS-F1`) is built whole in its one PR: every member's Done, in the order the bundle spec gives, one or more commits per member starting with the member ID. Never open a PR for a member.
- Stay inside the spec's Scope. Anything you think belongs outside it goes in one line under "Notes for Control" in the PR body, not in the PR.
- New features stay behind a flag that defaults off; in core, add each new flag as `true` to `betaDefaults` in `src/flags.ts` too, so beta testing devices see it (DECISIONS.md BETA-FLAGS). Migrations are additive only. No new dependency unless the spec names it.
- Codex sandboxes have no KVM: Android emulator (instrumentation) tests cannot pass there. Run everything else locally, say "device tests not runnable here (no KVM)" in the PR body, and let CI's emulator jobs (`full-e2e`, `emulator-smoke`) be the device pass. Never spend a session retrying a local emulator.
- Your environment cannot run a suite (Mayank, 6 Dec 2026): npm or Gradle downloads time out, there is no browser or Android SDK, or the disk is nearly full. Do not wait, retry installs or hold Ready for it. Run every check that does work here (typecheck, lint, contract generation, the tests whose dependencies are present), then push, add `ready` and post Ready. Under "Tests run", list each suite you could not run and why. CI runs the rest on your head: in core, `fast-gate` runs typecheck, lint, affected unit and e2e tests (Chromium), the smoke e2e and SQL; in the Android and browser repos, `pr-gate`. If one fails, the PR comes back to a builder as a CI round. To free disk, delete caches you created (`~/.npm/_cacache`, build output). Never delete the checkout or unpushed work.
- Emulator tests (lemma-browser, lemma-android; Mayank, 6 Dec 2026): your environment has no emulator. After you push a change to instrumented or emulator-tested code, add the label `e2e-check` to the PR. GitHub Actions runs the emulator suite on your head and posts a commit status; read its run for failures.
  - In lemma-browser, a PR body line `Emulator tests: FixtureTest#testName, OtherTest` runs only those tests (status `e2e-check`). Without that line the whole `full-e2e` runs, and the merge bot accepts its result for that head.
  - The label removes itself: add it again after your next push. At most one check per push.
  - Fix any failure before Ready. Local gates are focused only (Owner, 16 Dec 2026): unit tests, lint, the build of the modules you changed, and the instrumentation or e2e tests that cover the files you changed. Never run the full device suite or `full-e2e` locally: it runs only in CI on the pushed PR, and Control dispatches it.
- Push at least once an hour so nothing is lost. Pushes before Ready run only a one-minute scope check.

## Self-review (before Ready)

1. Start a fresh subagent that wrote none of the code. Give it the spec, the full diff against `main` and `REVIEW.md`. If your brief says "Hard stop", give it that line too. Ask it for blocking findings only, by the same bar the next reviewer will use.
2. Fix every blocking finding it reports yourself, each with a regression test, and push. Do not list a self-review finding for the reviewer instead of fixing it.
3. Start another fresh subagent on the new diff and repeat, at most 3 self-review rounds in total (Mayank, 7 Dec 2026). Stop earlier when a round reports no blocking finding. After the third round, post Ready and list any finding still open under "Notes for Control". A non-blocking point goes under "Notes for Control", or, under a hard stop, in `docs/current/<ID>.md` under "Known gaps (Harden)".
4. Run the spec's tests and the affected tests locally. Fix failures. A suite your environment cannot run (see Build) does not hold Ready: list it under "Tests run" and CI runs it.

## Ready

1. Write `docs/current/<ID>.md`: what changed, how each Done line was verified (test name or evidence), and "Nothing left" (or the exact gap if you could not finish).
2. In the PR body add:
   ```
   Self-review: <rounds>; findings fixed per round: <list>; last round: no blocking finding
   Tests run: <commands and results>
   Notes for Control: <optional>
   ```
3. Add the label `ready`, then comment exactly:
   ```
   Ready · Head: <40-char sha of your last push>
   Agent: <your name>
   ```
4. Stop. Do not wait for CI or review. The foreman orders the reviewer; CI merges when it is approved. A chat may take its next prompt.

## If your session is ending before you finish

Push everything, then put this at the top of the PR body:

```
Hand-off: done so far …; remaining …; how to test …
```

Do not mark Ready. After 90 minutes without a push the foreman orders a continuation on this PR.

## If CI fails after Ready

You are probably gone; the foreman orders a continuation. If you are still in the session: fix it, push, and post a fresh Ready for the new head.

## Part builds by a chat (Owner, 14 Dec 2026)

When your prompt gives you one part of a task (the spec has "Part A", "Part B", …), this replaces Claim, Self-review and Ready above:

1. Branch `task/<ID>-<part letter lowercase>-<short name>` from the base your prompt names (`main`, or the task's PR branch when the spec says the parts stack on it). Never push to `main` or to the base branch, and open no PR: Control merges your branch into the task's one PR.
2. Build only your part's Done lines, inside the spec's Scope and your part's files. Every commit starts with `<ID><part letter>` and carries the trailer `Agent: <your name>`. Push at least once an hour.
3. You have no subagents. Self-review yourself in a separate pass: re-read the whole diff of your branch against its base as the reviewer would, by `REVIEW.md`'s blocking bar, fix every blocking finding with a regression test, and repeat at most 3 passes.
4. Run your part's tests and every affected test your environment can run. List what you could not run and why.
5. Finish with a hand-off: write your part's section in `docs/current/<ID>.md` (what changed, how each Done line was verified, what is left), push, and end your reply with: branch, head sha, tests run and results, the files you touched outside your part's list (if any), and notes for Control.
6. Every chat is new and knows only its prompt. A part that an earlier chat left unfinished is continued by a new chat on the same branch, from its head: the previous hand-off in `docs/current/<ID>.md` says what is done and what is left. Choose your own name; never reuse the previous builder's. Rewrite the part's section as one complete hand-off when you finish.
