# Lemma bug hunt C — in-progress checkpoint

Generated: 2026-12-10T06:36:13.624805+00:00 / 2026-12-10T12:06:13.624805+05:30
Elapsed: 44.6 minutes. Requested minimum: 180 minutes.
Status: active; this checkpoint is provisional, not the final findings count.

## Frozen main revisions

- lemma-android: `b3631c9497b4f4c33e2672f702c3845f6a6fb3d7`
- lemma-browser: `84d1985825f166663a29b7611155a3c671776d01`

## Evidence currently on disk

- Candidate dossiers: 18. Candidates can be rejected or marked known after independent review.
- Fix work packages: 12. A directory is not by itself proof of a completed red/green test.
- Independent verdict files: 18. Read each verdict and its scope limitations.
- The complete 5 Android / 15 browser open bug snapshots are included for duplicate checks.

## Active workers

Diagnose, Fix and Verify: GPT-6.2 Astra, effort ultra. Root coordinates Android review, clean baselines, local build attempts and reporting.

## Candidate index

- `diagnose-001.md` — Browser Kit · A stale Personal window cannot save any later tab change
- `diagnose-002.md` — Browser Kit · Saving a PDF offline fails solely because a page title exceeds the binary list field limit
- `diagnose-003.md` — Browser Kit · Download name clipping cuts an emoji in half
- `diagnose-004.md` — Browser Kit · Opening a Personal link in a full Private tray silently displays the old Private page
- `diagnose-005.md` — Browser Kit · A published legacy download becomes Failed after an interruption and Retry cannot find it
- `diagnose-006.md` — Browser · Upgrading makes previously untouched tabs eligible for non-undoable Last 15 minutes deletion
- `diagnose-007.md` — Browser lookups change visible product names and prices across inline formatting
- `diagnose-008.md` — Android 9→10 OS update makes completed legacy downloads unusable in the browser list
- `diagnose-009.md` — Process interruption between progress checkpoints makes every Retry of the same legacy download fail
- `diagnose-010.md` — A delayed Pause from one audio notification controls a different tab
- `root-browser-approval-identity.md` — Candidate: Browser access notifications reuse the first request on API26–28
- `root-reminder-identity.md` — Candidate: Distinct reminders share one alarm and notification identity
- `root-share-main-thread.md` — Candidate: share intake performs blocking provider I/O on the Activity thread
- `root-share-partial.md` — Candidate: interrupted shared-file copy leaves orphan bytes and drops preceding successes
- `root-share-process-loss.md` — Candidate: queued share receipt lost across process death
- `root-study-mode-override.md` — Candidate: Finishing study disables a newer manual Do Not Disturb choice on API26–28
- `root-thought-immutable.md` — Candidate: Inline Park a thought reply is immutable on Android 8–11
- `root-timer-late-result.md` — Candidate: late notification action replaces or clears a newer timer

## Coverage and limitations

See the coverage and not-bugs logs included below. Host fixtures exercise actual production classes with synthetic collaborators; they do not imply an Android emulator pass. No deployed service or production database is used.
