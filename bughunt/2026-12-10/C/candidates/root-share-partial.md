# Candidate: interrupted shared-file copy leaves orphan bytes and drops preceding successes

Repo: lemma-android
SHA: b3631c9497b4f4c33e2672f702c3845f6a6fb3d7
Initial severity: High (batch loses accepted intake), Medium for orphan partial cache file alone.
Source: android/app/src/main/java/io/github/mymayankyadav/lemma/ShareIntake.java:124-136 and 77-85.

Trigger: ACTION_SEND_MULTIPLE containing accepted valid synthetic PDF then accepted PDF InputStream that emits some bytes and throws IOException; also single stream interrupted or write fails due to full storage.
Expected: either keep completed successful rows and remove incomplete target, or atomically roll back all files with an explicit failure.
Actual code: exception escapes copy, capture swallows it before pending.add, leaving both previous successful files and current partial target on disk without any metadata that shareTake can return; shareAck cannot know their paths.
Public API test: fake ContentResolver, tmp cache directory, synthetic Intent; call capture, assert take contains first success and cache contains no partial. It currently yields empty queue and orphan files.
Suggested minimal fix: per-file try/catch/finally deletes unsuccessful target and continues collecting successful rows; ensure null input path also deletes just-created zero-byte target (current continue at line125 skips cleanup).
Known open issues: none for this path.
Pattern sweep: search native copy/export/download routines for cleanup on exception.
