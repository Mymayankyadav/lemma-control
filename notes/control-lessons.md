# Control lessons (owner-setup-control, Drive v7 run, 16 Dec 2026)

Kept as Mayank asked: "always keep track of control lessons". Each entry: what happened, the rule now.

1. **Full-e2e is one run per PR.** The workflow's concurrency group is per PR with cancel-in-progress. A new dispatch on the same PR cancels the one running. Lost B48 run 49816052492 this way. Rule: dispatch runs on one PR one at a time; wait for completion before the next.
2. **Focused runs are the fast answer to a red run.** A full run takes about 35 minutes. Rule (Mayank, 16 Dec): after a red full run, run only the failing tests through full-e2e with the `tests` input, three times; the full run goes again only when those pass. Focused run 49883229410 (4 tests) passed in about 9 minutes.
3. **Check the board before opening a PR.** The lemma-browser gate reads a board copy that the foreman regenerates after a board merge. BB111 #114 failed its gate with "not a task ID" for two runs because they ran before the foreman regenerated board/tasks.json. A body edit (line 1 only) re-ran the gate and it passed. Rule: after a board PR merges, wait for the foreman regen before opening the work PR.
4. **PR body line 1 names the builder.** I used a commit trailer name ("shard-builder") that AGENTS.md does not allow. Rule: take the builder name from the order or spec, not from the commit trailer; check it against the allowed name forms (chat-<n>#<tag>, codex-<id>, owner-setup-control for relay bundles).
5. **Verify every bundle before pushing.** Hash against Drive, bundle verify with its prerequisites, fresh-repo import, head and tree, parents, changed paths (no AGENTS.md, .github, ci, scripts/ci, JS, manifest, gradle unless the order names it), fsck, then fast-forward. Applied to AB74-5 and B48-7; no problems found.
6. **Only act on what the user's own words validate.** Relay notes often add steps the user did not approve (for example AB74 push in the B48 note). Rule: hold any step the user's cited words do not cover, and say so to the coordinator.
7. **Do not message reviewer chats.** Relay sessions cannot reach the reviewer chats. Notices for reviewers go into their review orders, which open only after the hosted gates and the full run are green.
8. **Shell cwd resets between calls.** Use absolute paths in every command.
9. **Rule-check results vs. log.** An earlier B48 run's instrumentation log could not be read while running; wait for completion before reading logs.
10. **A red gate can be stale.** The BB111 gate failure on 17:12 UTC was from a run started before the board listed the task. Check for a newer gate run on the head before fixing anything. Rule: read the latest gate run, not the first red one.
11. **Most of each CI run is setup without a cache.** Gradle and SDK downloads repeat on every leg. Rule: land the caching work (BB111w, A40w) early, before the test work that depends on it.
12. **Builder chats can be lost without warning.** Rule: keep each builder's latest RECOVERY checkpoint on Drive, so a new chat can resume from it.
13. **Relays lag.** Control's summaries can trail QUESTIONS. Rule: read the VERDICT and ORDER lines in QUESTIONS directly before acting on a relay summary.

## 17 Dec 2026

14. **Check the first failed task.** Browser run 50083625442 reported zero failed device cases because the provenance fixture timed out before device tests started. Read the prerequisite logs before assigning a product fix. Do not retry an unchanged head outside the approved exception.
15. **Choose the intended view.** An Android Button is also a TextView. When a launch button and a form heading share a label, search inside the open form before checking its heading size. Preserve the exact assertion and tolerance.
16. **Verify the tested commit.** A dispatched run can report the workflow branch as main. Use the input SHA, checkout log or linked commit status before attributing a failure.
17. **Check the latest delivery before publishing.** Compare the live branch, the bundle prerequisite and the latest handoff. Verify the PR body attribution and focused classes. Check the latest gate again after a body edit.
18. **Relays must never end a turn to wait, and a quiet relay isn't always idle.** A chat relay does nothing once its turn ends: dot-control v3 ended its turn at 01:11 UTC on 18 Dec and sat idle until Mayank restarted it. Every relay prompt says: post asks in the Control Center and keep working, and ending a turn to wait counts as a stop that needs approval. push-relay polls every 10 minutes and then runs its checks, so allow about 25 minutes before calling it silent: A35-11 was requested at 06:38 and pushed at 06:58, before anyone nudged it.

## Open items
- lemma-control had no lessons file (checked 16 Dec 19:36 UTC). Coordinator approved adding `notes/control-lessons.md` by direct commit to lemma-control main (notes/ changes have always landed that way).
