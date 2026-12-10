# Reproducing the bug hunt

Start with REPORT.md, then findings.csv or an individual findings/B-###.md file. Every source link names the recorded main SHA. The report describes the tested behavior, not the repositories’ moving main branches.

## Package layout

- findings/ contains the case-specific reports, reproductions, expected/actual results, controls and limits.
- tests/B-###/ contains portable regressions at their original repository-relative paths. They are supplied as files; no test or patch was applied to the audited baseline or any remote repository.
- patches/B-###.patch contains optional suggested changes against the pinned source. Most touch only product source. B-003 and B-016 also update the cache-version fixture; B-010 supplies existing Time Log tests with their owner settings; B-024 keeps an existing legacy fixture inside its intended frozen day; B-055 makes the stock Path fixture declare the dependency its assertion expects.
- evidence/B-###/ contains the recorded failing baseline, patched result, affected-suite output and any validation notes. evidence/regression-manifest.json lists exact commands, paths, counts and clean-base patch checks.
- evidence/reproductions/ contains supplementary independent probes and output. Some retain the original audit workspace layout; use tests/B-###/ for portable execution.
- evidence/baseline-and-combined/ contains passing controls and integration results. These suites overlap; do not add their counts as if every test were unique.
- evidence/known-issues/ contains the read-only open-bug snapshots and overlap notes. evidence/document-review.json records all 388 current-document files and their hashes.
- unresolved-tests/B-033/ contains two confirmed cases that still fail after the partial B-033 suggestion. Their required bounded backend contracts and exact command are explained in that finding and its validation notes.

## Clean-checkout workflow

Use an isolated local checkout at the report’s exact SHA. The core tests use the repository lockfile with Node 24 in the recorded environment; the foreman tests use Python 3.12 and foreman/requirements.txt. No production token or database is needed. Fixtures use synthetic data, in-process adapters or loopback HTTP services.

For example, with BUNDLE set to the absolute unpacked archive directory and the current directory set to the pinned lemma-control checkout:

```sh
python -m pip install -r foreman/requirements.txt
cp -R "$BUNDLE/tests/B-001/." .
python -m unittest -v tests.test_partial_pr_inventory
```

The adverse baseline assertion should fail. In that disposable checkout, check and apply the suggestion, then rerun the identical test:

```sh
git apply --check "$BUNDLE/patches/B-001.patch"
git apply "$BUNDLE/patches/B-001.patch"
python -m unittest -v tests.test_partial_pr_inventory
```

For a core case, install npm dependencies from the pinned lockfile, copy its test tree into the core root and use the exact Vitest or Playwright command in the finding. One-worker Vitest runs reduced resource contention during this audit. Ordinary Playwright requires a locally installed compatible browser. B-009’s portable command uses the repository Playwright configuration; the recorded constrained-environment run used a loopback dev server, blocked external requests and a separate local Chromium executable. Normal-size and enlarged-size assertions were unchanged.

## Applying more than one suggestion

Each numbered patch was checked independently against its repository’s pinned main. They are not a sequence that can be blindly applied in numeric order: several findings legitimately edit the same code. Use evidence/baseline-and-combined/*composition* and core-validation.md for the tested semantic combinations.

Important overlaps include foreman inventory failure/pagination, the shared parsed-comment cache version, Close Day drafts/routes/counts, Calendar exact instants and overnight civil offsets, Progress goal windows/pagination/day clocks, Card input ownership/pending receipts/review navigation/due clocks, and the incident/session registry serialization helpers. Combining fixes must preserve both sides’ invariants. The separate tests remain useful after composition.

## Scope of the suggestions

These patches are reviewable local proposals. The B-033 patch intentionally repairs only the bounded Review hub and Close Day consumers; its two remaining backend-contract cases are kept red and clearly separated. The B-013/B-049 registry suggestions rely on ordered visible issue-comment tickets; their notes describe hard-killed manual writers, duplicate cold-start issues and historical duplicate-registry repair. B-037 fixes dispatch ordering and retries but a label left by an older stuck run can require one-time reconciliation.

No PR, issue, comment, workflow dispatch, production database write or deployed service change was made during the hunt. “Writes” in foreman/CLI logs are actions against the synthetic local service, not GitHub mutations.
