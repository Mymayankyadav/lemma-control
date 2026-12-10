# Candidate: queued share receipt lost across process death

Repo: lemma-android
SHA: b3631c9497b4f4c33e2672f702c3845f6a6fb3d7
Initial severity: High if ordinary captured imports disappear, pending verifier.
Source: android/app/src/main/java/io/github/mymayankyadav/lemma/ShareIntake.java:28,79-95.

Trigger: capture a synthetic file (copied into cache) or text, process dies before web shareTake completes/ack. Relaunch with launcher ACTION_MAIN rather than reusing old share Intent.
Expected: pending import remains available until acknowledged (file header at lines21-22 promises files remain until copied).
Actual: only static ArrayList indexes copied files; new process cannot enumerate them as shares. take also clears before acknowledgment, so interrupted JS processing loses metadata in same process.
Proof: execute actual capture in child JVM with persistent temp cache, then fresh JVM take; queue empty with file still present. Need distinguish expected design/known historical behavior via docs and core bridge contract; parent scope doesn't include core app changes.
Suggested fix: persist a bounded pending receipt manifest with atomic write, acknowledge metadata only when accepted; preserve old API compatibility.
Known open bugs: none identified. Do not conflate with separate partial-copy cleanup candidate.
