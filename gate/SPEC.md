# Gate and merge bot · specification

The gate is CI in each product repo. Core (`lemma`) already has it (`scope.yml` → `scripts/ci/scope.mjs`, `review-merge.yml` → `scripts/ci/approve.mjs`, ruleset 26504054). Android and Browser get a port of the same design. Core is adjusted, not replaced.

## `gate` check (required, every push, ~1 minute)

Runs from the **base branch** on `pull_request_target` (so a PR cannot change the code that judges it), reads the PR only through the API.

Fails when:
1. Title is not `<ID> <title>` / body line 1 lacks `Task: <ID>` (except `rules:` PRs and CI's own PRs).
2. `<ID>` is unknown: fetch `https://raw.githubusercontent.com/Mymayankyadav/lemma-control/main/board/tasks.yaml`; the task must exist, belong to this repo, and not be `done`.
3. Another open PR claims the same task.
4. A changed path is outside the task's Scope (from `specs/<ID>.md`, the `Scope:` line: comma-separated paths and globs, with or without backticks; the words "tests" or "test" allow the repo's test directories; `docs/current/<ID>.md` and the repo's `NEXT.md` are always allowed). Bugs-lane tasks have an open Scope: any non-protected path. If Control finds a Scope line the parser cannot read, Control rewrites that line as explicit globs.
5. A protected path changed (`.github/**`, `ci/**`, `scripts/ci/**`, `AGENTS.md`, test budgets) and the PR is not a `rules:` PR authored by `Mymayankyadav`.
6. A dependency manifest changed (`package.json` deps, lockfiles, `*.gradle*` dependency blocks, `gradle/libs.versions.toml`, `gradle/verification-metadata.xml`) and the spec does not list the dependency under `Dependencies:`.
7. A migration is not additive (core only; existing `MIGRATION-ADDITIVE` rule).

On failure, write one comment (edited in place) naming the rule and how to comply, as core does today.

## `ready` label rule

Heavy jobs (`pr-gate` build/test jobs) run only when the PR has the `ready` label: `on: pull_request: types [opened, synchronize, reopened, labeled]` with `if: contains(github.event.pull_request.labels.*.name, 'ready')`. Without the label the aggregate `pr-gate` check reports neutral/pending, so it cannot satisfy a merge. All workflows use `concurrency: {group: <workflow>-<pr>, cancel-in-progress: true}`.

## Once-per-PR full run

- Android: emulator smoke job; Browser: fixture instrumentation + APK size. Triggered when the merge bot sees a valid approval set on head H: it dispatches `full-e2e` for H (`workflow_dispatch` with the PR number), which posts a commit status `full-e2e` on H via the Statuses API. The merge bot merges only when `full-e2e` is success on H. A failure is a normal `red` state.
- Core: unchanged. Full suite runs on `main` after merge; red reverts the PR (existing `revert.mjs`).
- One automatic retry when a job fails with a runner/infrastructure signature (lost runner, network timeout, emulator boot timeout). Never more.

## Merge bot (`review-merge`)

Port `scripts/ci/approve.mjs`. Triggered by `issue_comment` (Ready/verdicts) and `workflow_run`/status completion. Squash-merges with `CI_BOT_TOKEN` (so `main` workflows run) when all hold on the current head H:

1. `Ready · Head: H` comment exists, posted after the last push.
2. Required approvals on H: 1, or 2 if the task has `lock: true` in `tasks.yaml`. An approval: first line `Approve`, line 2 `Order: <id> · Head: H · Agent: <name>`; the order ID exists as an `order-reviewer` issue in `lemma-control`; `<name>` appears in no commit `Agent:` trailer of the PR; distinct order IDs.
3. `gate` and `pr-gate` green on H; `full-e2e` success on H (Android/Browser).
4. No `hold` label applied by `Mymayankyadav`; no S0 freeze (core).
5. Not a `rules:` PR (Mayank or Control merges those).

Any push voids Ready and approvals (they name the old head).

## Rulesets (Owner applies, see `owner/OWNER-STEPS.md`)

On `main` of `lemma-android` and `lemma-browser`: require a PR; required status checks `gate` and `pr-gate` (GitHub Actions app); block force pushes and deletions; squash merge only; no bypass actors. Core keeps ruleset 26504054, with `gate` checks added if the check name changes.
