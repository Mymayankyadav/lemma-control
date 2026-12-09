# Foreman · specification

The foreman is a deterministic script. It replaces the CEO, the orchestrator and Dot's judgement. It reads the board and live GitHub state, computes each task's state, and writes outputs. It never changes rules, specs, code, labels on product PRs, or merges anything.

## Runtime

- Python 3.12, standard library + `PyYAML`. Package `foreman/` with `__main__.py`.
- Commands: `python -m foreman run` (CI), `python -m foreman status` (read-only report for Control), `python -m foreman --dry-run run` (prints what it would write).
- Workflow `.github/workflows/foreman.yml`: `schedule: '*/5 * * * *'`, `workflow_dispatch`, `concurrency: {group: foreman, cancel-in-progress: false}`, permissions `contents: write, issues: write`. Uses `GITHUB_TOKEN` for writes to this repo; reads the public product repos through the REST API (the same token works for public data). For `lemma-private` tasks it reads nothing; those tasks are Control-lane and their state comes from `tasks.yaml` only.
- Keep API calls low: use conditional requests (ETag) and one list call per repo for open PRs; fetch comments and check runs only for PRs whose `updated_at` changed since the last run (cache in `foreman/state.json`, committed by the workflow). If rate limits bite, run every 10 minutes.

## Inputs

1. `board/tasks.yaml` and `board/settings.yaml` from this repo.
2. For each product repo: open PRs, recently closed/merged PRs (last 7 days), for each relevant PR its head SHA, `draft`, labels, commits (with `Agent:` trailers), issue comments, check runs on the head, last push time.
3. `main` status of each product repo (latest workflow conclusion on the default branch).
4. Order issues in this repo (label `order`) and their comments.

## Matching PRs to tasks

A PR belongs to task `<ID>` if its title starts with `<ID> ` or body line 1 contains `Task: <ID>`. Tasks may also carry `pr:` in `tasks.yaml` for in-flight PRs created under the old process (their titles may not follow the new rule). Two open PRs for one task: the older one wins; the foreman lists the newer one under escalations.

## Task states (computed; never hand-edited)

Evaluate in this order; the first that matches wins.

| State | Condition |
| --- | --- |
| `done` | `done: true` in tasks.yaml, or a merged PR for the task, or (for a bundle member) its bundle is done |
| `bundled` | `bundle:` (set from a bundle's `members`) and that bundle is not done: the bundle is ordered and built, never the member |
| `parked` | `gate:` names an open decision (D2, D6, …) or `parked: true` |
| `owner` | `owner:` names an Owner action not yet marked done (phone check, key, install) |
| `control` | `lane: control` (Control does it with Mayank; listed, never ordered) |
| `waiting` | any `needs:` task is not `done` (a `needs` on a time gate like `P4+14d` counts days since that task merged) |
| `spec-question` | latest verdict on the PR is `Spec question` and Control has not answered (answer = spec commit newer than the verdict); once answered on the same head the task is `rework`: a continuation applies the answer |
| `merging` | Ready + required approvals + green checks on the same head (gate will merge) |
| `red` | Ready on head H and a required check failed on H, or H is approved without a Ready but cannot merge (a required check failed on H, or it conflicts with main): the builder must push, so no Ready-only order (9 Dec 2026, B39) |
| `review` | Ready on head H, checks green or running, approvals on H fewer than required |
| `fixing` | latest verdict is `Fixed, re-review` on head H (a fresh reviewer is needed for H) |
| `rework` | latest verdict is `Rework` and no push since |
| `stalled` | open PR, no Ready on the current head, last push older than `stall_minutes` |
| `building` | open PR, not stalled |
| `ready` | no open PR, all needs done |

Required approvals: 2 if `lock: true`, else 1. An approval counts only if its first line is `Approve`, it names the current head and an order ID that exists, and its agent name appears in no commit trailer of the PR.

## Bundles

A task with `members: [..]` in tasks.yaml is a bundle: one builder builds all members in one PR titled `<bundle ID> <title>`. On load (`config.apply_bundles`) each member gets `bundle: <ID>`; the bundle's `needs` become its own plus every member need from outside the bundle, and it is 🔒 when any member is. Members and the bundle must be in the same repo; a task is in at most one bundle. A need on a member is met when its bundle merges, and counts toward the bundle's priority. `board/tasks.json` publishes the bundle with the union of the members' Scope globs, unreadable Scope phrases and Dependencies, plus `docs/current/<member>.md`, and lists `members`; each member carries `bundle`. Orders for a bundle carry a line naming the members (`bundle_line`). A member with its own open PR is escalated. A revert of the bundle reopens it and its members.

## Stacked starts (Mayank, 5 Dec 2026, for the 8 Dec beta; `stacked_starts` in settings)

A roadmap task in `waiting` whose every unmet need is in flight (the need's task, or its bundle, has an open PR in the same repo, is not parked, and itself waits for nothing) starts on that PR's branch instead of waiting for the merge. One level only. With no PR of its own it is `early`: a builder order goes to Codex at once (no chat window), with a stack line naming the base branches. With a PR it takes its PR state (building, stalled, rework), except that a Ready, or the PR body line `Waiting for base: …`, makes it `waiting` (no review before the base merges). When every base has merged and nobody has pushed for `rebase_quiet_minutes`, a continuation merges `main` into the branch, finishes and posts Ready. Stacked tasks are never offered as chat prompts.

## Orders (only in `mode: live`)

Each order is an issue in this repo with labels `order` + one of `order-builder`, `order-reviewer`, `order-continue`, `order-debugger`. Title: `<order id> · <role> · <task id>`. Body: the rendered template from `templates/`. Order IDs: `B-<task>-<n>`, `R-<task>-<head7>-<n>`, `C-<task>-<n>`, `D-<task>-<n>`.

| State | Order filed |
| --- | --- |
| `ready` for ≥ `chat_window_minutes` (0 if `codex_first`), not `chats_only`, under builder cap | builder order (`order-builder.md`) |
| `stalled` or `rework` | continue order (`order-continue.md`) with the findings or hand-off |
| `red` with fewer than `ci_repairs_before_debugger` failed repairs on the same check | continue order with reason "CI failed: <check>" |
| `red` with that many failed repairs | debugger order (`order-debugger.md`) |
| `review` or `fixing`, under reviewer cap | one reviewer order per missing approval for the head |

Rules:
- Never two open orders for the same task and role. Reviews are filed before builders when caps are tight.
- Work-task reuse: a `continue` order's first line ends with `Reuse: #<issue>` naming the task's newest builder or continue order that Dot launched. Dot sends the order into that finished work task (it already knows the PR) and starts a new one only when it cannot. Reviewer and debugger orders always start a new work task.
- Open-PR limits (`max_open_prs`, e.g. core's 20 from `scope` MAX-OPEN-PRS): a new builder order is filed only while the repo's open non-CI PRs plus its open builder orders stay `open_pr_headroom` below the limit, and the Prompts issue offers no ready task of a repo at its limit. A PR whose `scope` failed only on MAX-OPEN-PRS is waiting for room, not red: it gets no continuation order, and the board names it so Control re-runs `scope` once the repo has room.
- Close an order issue when its purpose is met: builder/continue/debugger when the PR gets a new push or Ready; reviewer when a verdict for its order ID appears or the head moves.
- Order with no `LAUNCHED`/`FAILED` comment after `launch_timeout_minutes`, or launched with no push to the PR after `silent_minutes` (only a push, or the PR itself appearing, shows a builder is alive: bot comments, CI runs and labels do not; a reviewer order: no verdict `review_silent_minutes` after launch, whatever else happened on the PR): close it, file once more with the next `<n>`. A second miss: escalation to Control, and the task gets no order of that group until its state or head changes or `blocked_retry_minutes` pass.
- `missed_builds_to_chats` (Mayank, 6 Dec 2026: chats have spare capacity): a builder, continue or debugger order that Dot launched and that then missed is not re-filed. It is escalated at once, the task is blocked for Codex as after a second miss, and the Prompts issue offers it to a chat. Unlaunched orders and reviewer orders still re-file once.
- Approved without Ready (6 Dec 2026): a reviewer's push voids the builder's Ready, and CI merges only a head that a Ready names. A head with its required approvals and no Ready gets one `continue` order that pushes nothing and posts Ready (even when the task is held at its review cap; it adds no round). A reviewer's fix on the head keeps the task in `fixing` after one approval, so a 🔒 task still gets its second reviewer. Reviewers post that Ready themselves when they push a fix or approve a head no Ready names (roles/REVIEWER.md).
- `chats_only` (Mayank, 6 Dec 2026: builds and fixes in his chats, Codex reviews only): no builder, continue or debugger orders. An unlaunched one closes; a launched one runs on, and when it misses it closes without a re-file. The Prompts issue then lists every round a builder owes, closest to merging first: Ready on an approved head, rework, a red check or a merged stack base, a stalled PR, then new tasks (a stacked start too). Each block says what the round is for. Tasks held at their review cap are not listed. With `bug_share: 0`, a bug PR already open is still listed; new bug tasks are not.
- Only comments by `crew_login` (Dot) or `owner_login` count as `LAUNCHED`/`FAILED` (Mayank, 9 Dec 2026: when Dot starts a task but cannot comment, it gives the exact `LAUNCHED <link>` line and Control posts it from the Owner account). Anyone else's comment on these public issues is ignored.
- Respect `codex_orders_per_day`.
- Last review cycle (Mayank, 6 Dec 2026): a task held at the global `review_rounds_cap` that Control gave more rounds (a per-task `review_rounds_cap`) is in its last cycle when its rounds are one below its own cap. Its `continue` order then runs on `models.last_cycle` at `last_cycle_effort` (GPT-6.2 Astra Max, max), starts a new work task (no `Reuse:`), and carries a line asking for a thorough fix: every finding, the same kind of defect across the PR, a regression test for each. When Control raises a held task's cap, the fix just below the new cap is that last cycle. Reviewer and debugger orders keep their models.
- Manual or auto (Mayank, 6 Dec 2026): `build_mode` in settings.yaml, switched by Control when Mayank says so. `manual` sets `chats_only`: builds and fixes go to his chats from the Prompts issue, and Codex reviews. `auto` runs as if `chats_only` were off and `codex_first` on: builder and continue orders are filed at once and unlaunched ones are not closed. A chat's live claim (`chat_claim_minutes`, ended by its push or Ready) still keeps its task. A chat that opened the PR itself claimed it when it opened it: a Ready on the head posted after the PR opened ends that claim even if the foreman first saw the PR later (9 Dec 2026). Codex follows up once that chat stops (stalled), CI fails or a review sends it back. On a switch back to `manual`, unlaunched build orders close, and launched ones run to the end of their purpose.
- Hard stop from the third review (Mayank, 6 Dec 2026): a reviewer order for a task with two or more rounds without approval carries the hard-stop line (`hard_stop_line`). That reviewer blocks only on H1 to H4 in REVIEW.md, approves otherwise, and lists every other finding under "Notes for Harden" in the verdict for Control to file. A rework round of such a task (chat brief or `continue` order) fixes only H1 to H4 and records every other finding in `docs/current/<id>.md` under "Known gaps (Harden)"; that line replaces the last cycle's "be thorough" line, while the last cycle's model stays.

## Bugs lane

Tasks with `lane: bugs` compete for builder slots: of every `bug_share` builder orders filed, one goes to the top ready bug (if any). Chat prompts list bugs after roadmap tasks in the same ratio.

## Priority

Within ready tasks: lower `wave` first; then tasks that unblock the most downstream tasks (count transitive dependents); then `priority:` if set; then ID.

## Outputs

1. `BOARD.md` (committed) and the body of issue #1 `Board`: one table per wave with ID, title, repo, state, PR, next action, age in state; then Owner queue, Control lane, escalations.
2. Body of issue #2 `Prompts`: for each `ready` task inside its chat window and each `stalled` task with no open order, a heading and a fenced block with the rendered `chat-builder.md`. Top line: "Open N chats now".
3. Digest comment on issue #3 at the times in `settings.yaml` (IST): merged since last digest, counts per state, ready-and-unstaffed number, owner queue, escalations, Codex orders today/cap. `@Mymayankyadav` only if the owner queue gained an item, there is a new escalation, or a `main` is red; an urgent comment (outside digest times) only for a red `main` over 30 minutes.
4. `foreman/state.json` (cache and counters).

## Escalations (listed for Control; mentioned to the Owner per settings)

- 3 review rounds on a task without approval.
- `spec-question` verdicts.
- Two open PRs for one task.
- An order missed twice by Dot.
- A product `main` red for more than 30 minutes.
- A task in `building` for more than 6 hours.

## Tests

Unit tests with recorded API fixtures for every state in the table, every order rule, caps, the bug share, re-filing, and the digest mention rule. A `--dry-run` against live GitHub must print a board Control can check by hand during the shadow hour.

## Chat crew (Mayank, 9 Dec 2026)

A task with `crew: chat` in `board/tasks.yaml` is built by a chat Control handed it to (an Astra session). The foreman files no Codex builder, continuation or debugger order for it, closes such an order that has not launched, and offers no chat prompt; reviewer orders follow only once the chat has finished its round: a Ready on the head after its last push, or no push for `chat_review_quiet_minutes` (30; a stacked PR gets no Ready until its base merges). Control sets `crew: chat`, waits for one foreman run, checks that no Codex build order for the task is open or launched and that no `codex-C-<task>` commit reached the PR in the last 30 minutes, asks Mayank to stop any Codex task for it still running in Codex (the foreman closes an order when its task moves to review, but the Codex task can keep pushing), and only then gives Mayank the prompt; it removes the line when the chat's round is over. (On 9 Dec a Codex continuation for B35 was filed a minute before the chat claimed it, OS-L48 went to a chat while a Codex fix was finishing, and C-B34-1 pushed to B34 at 07:21 and 07:25, half an hour after its order closed and after the B34 chat had claimed it.)

## Claude crew (Mayank, 6 Dec 2026)

A task with `crew: claude` in `board/tasks.yaml` has GPT out of its flow (OpenAI's cyber filter blocked its chats). The foreman files no order for it, closes any open order, and offers no chat prompt. Control starts Claude sessions instead: a builder session on the PR branch, and for each reviewer it files the order issue itself with only the `order-reviewer` label (so Dot never launches it), comments `LAUNCHED <session link>` and starts a fresh Claude session with the reviewer order. CI accepts the verdict because the order exists in lemma-control and the verdict is signed `claude-<order>` (rules PRs lemma#2020 and lemma-browser#21; until they merge, `codex-<order>`, the only reviewer name CI read before); the order issue and the verdict name the Claude session. The board shows "Claude crew: …" with what Control does next, and the Escalations list carries the same line.
