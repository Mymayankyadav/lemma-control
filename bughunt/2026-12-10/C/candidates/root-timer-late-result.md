# Candidate: late notification action replaces or clears a newer timer

Repo: lemma-android
SHA: b3631c9497b4f4c33e2672f702c3845f6a6fb3d7
Initial severity: High; confidence pending runtime verification.

Source: android/app/src/main/java/io/github/mymayankyadav/lemma/TimerActionReceiver.java:89-94 (pause/resume/break), 106-116 (finish), 137-141 (save); TimerController.java:55-58 unconditionally replaces current state after owner check.

Trigger: active synthetic timer A, tap Pause notification, hold the local fake network reply from StudyCommandClient.runAction. While pending, web sync/push updates a newer version (or timer B on same owner) via TimerController.show. Release successful response for old action A. Its owner-only accountCurrent guard passes and shows captured next-A over current B. A delayed SAVE success calls TimerController.clear and removes B entirely.

Expected: remove/ack old action's durable receipt, but update surfaces only if the captured timer/action generation is still current; later user/server state wins.
Actual: no entryId/version/action-generation check after I/O. Another action can also supersede optimistic next-A while old HTTP response waits.

Proof request: deterministic unit fixture using actual TimerActionReceiver and TimerController where possible, local fake network with latches or isolated collaborator double for runAction. Capture timer B while reply held and assert B remains. Use bounded latches so failing tests cannot hang. Check both same-entry newer-version and different-entry cases, plus late clear.

Suggested fix: capture native timer generation/action ticket before network; compare-and-update under TimerController lock on completion. Do not simply synchronize whole network call on TimerController because main bridge/load will then block.

Known issue search: no matching open Android bug body or current-note/control-spec text for timer late responses. This does not depend on production service; synthetic receipts only.

Pattern sweep: all three blocking action paths above share the stale completion pattern. Initial entryId check at line62 only covers the pre-network snapshot.
