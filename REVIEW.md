# Review rubric

Builders use this for their self-review before Ready. Reviewers use it for their verdict. Same rubric both times, so most findings are fixed before a reviewer is ever ordered.

## Read first

1. The task spec: `specs/<ID>.md` (Done, Tests, Scope, Not, Current state).
2. The whole diff against the PR's base. Not just the last commit.
3. `docs/current/<ID>.md` in the PR.

## Blocking findings (only these block)

| # | Finding | Example |
| --- | --- | --- |
| B1 | Wrong behaviour | A function returns the wrong result, a race, a crash path, data loss |
| B2 | A Done line is not met | Any line of Done without code and evidence behind it |
| B3 | A listed test is missing, or a test is meaningless | Asserts nothing, mocks the thing under test, always passes |
| B4 | Scope or protected-path breach | Files outside Scope; `.github/**`, `ci/**`, `AGENTS.md` touched |
| B5 | Security invariant at risk | See `RULES.md`; anything that weakens the rule engine, guard, approvals or redaction |
| B6 | Non-additive migration | Drop, rename, type change, row update, policy change |
| B7 | Unlisted dependency | New npm/Gradle/Action dependency the spec does not name |
| B8 | Feature not behind a default-off flag | New user-visible behaviour active by default. A new core flag that is `true` in `betaDefaults` is required (BETA-FLAGS), not a finding; one missing from `betaDefaults` is |
| B9 | Secrets or personal data committed | Keys, tokens, cookies, real account data in fixtures |

Everything else (naming, style, structure you would have done differently, nice-to-haves) is **not** blocking. Put it under "Notes" in the verdict; Control may turn it into a task later.

### When B1 (wrong behaviour) blocks

Since 5 December 2026 (Mayank), a B1 finding blocks only if it is one of:

1. **The task's own behaviour:** it breaks a Done line, a listed test, or, for a bug task, the issue's reproduction.
2. **A regression:** the same steps work on the PR's base commit and fail on the head. Name the base commit and what it did there.
3. **Data loss, corruption or a crash** on a path the PR adds or changes.

Anything else is a Note, not a Finding, however real: a problem that also happens on the base, or an edge case outside what the task asks. Give its steps under Notes so Control can file it as a bug. Each B1 finding says which of 1, 2 or 3 it is. B2 to B9 block as before.

### Hard stop from the third review

Since 6 December 2026 (Mayank, for the 8 Dec beta). From a task's third review on, the order says "Hard stop": two rounds already ended without approval, counted as in Limits below. Only these block then:

| # | Blocks |
| --- | --- |
| H1 | A crash, hang or unhandled error on a path the PR adds or changes, with ordinary input |
| H2 | Lost or corrupted user data, or a schema gap that only a non-additive migration could fix after merge |
| H3 | Security or privacy (B5, B9), or a non-additive migration (B6) |
| H4 | The feature fails a Done line on its ordinary case (the spec's own example or a listed fixture). Also: a Done line with no code at all, a listed test missing (B3), a Scope breach (B4), an unlisted dependency (B7), or a missing default-off flag (B8) |

Anything else does not block, however real. That covers a wrong result on an edge case, rounding, numbering or formatting fidelity, a case a heuristic misses, and an earlier Control note's narrower bar. Post `Approve` and list each such finding under "Notes for Harden" in the verdict: file and line, what goes wrong, and the PR's own test or fixture that shows it. Control files them as bugs. Do not fix a non-blocking finding in review: a push voids Ready and costs another round. `Fixed, re-review` and `Rework` are for H1 to H4 only. The Harden stage takes them after the beta.

## Verdicts

First line exactly one of:

- `Approve` — no blocking finding on this head.
- `Fixed, re-review` — you found blocking findings and fixed them yourself, inside Scope, in roughly under 200 changed lines. Fix only those findings, with the smallest change; do not extend the PR into new areas. Push your commits (trailer `Agent: <your name>`), then post the verdict naming the new head. You cannot approve it; the foreman orders a fresh reviewer.
- `Rework` — wrong approach, or the fix is too big for you. List the findings precisely; they become the next builder's brief.
- `Spec question` — the spec is wrong or contradicts itself. Say exactly what and propose the fix. The task pauses for Control.

Second line: `Order: <order id> · Head: <40-char sha> · Agent: <your name>`.

Then:

```
Findings:
- B<n> <file>:<line> — what is wrong, how you know (test or reasoning)
Fixed: (only for "Fixed, re-review") what you changed, commit sha
Tests run: commands and results
Notes: non-blocking observations
```

Core (`lemma`) only, Mayank 9 Dec 2026: CI's PR gate runs one audit shard of the affected Playwright specs and trusts your run for the rest. Put `E2E: <passed>/<total> passed` under Tests run: the Playwright cases you ran in Chromium on exactly this head (the PR's own specs and those of every screen it changes). Without a passing claim CI runs every shard before it merges. A claim you did not run on that head is a blocking review failure.

## Limits

- Three review rounds without approval (heads that got a `Rework` or `Fixed, re-review` verdict; the two reviews of a 🔒 head are one round): the foreman stops ordering builders and reviewers for the task and Control triages it. Control may allow more rounds for one task (`review_rounds_cap` in `board/tasks.yaml`).
- Two failed CI repairs of the same check: the next order is a debugger order (root cause and a failing test first).
- 🔒 tasks need two approvals from different orders.
