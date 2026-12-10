# Candidate: Inline Park a thought reply is immutable on Android 8–11

Repo lemma-android at b3631c9497b4f4c33e2672f702c3845f6a6fb3d7.
Source android/app/src/main/java/io/github/mymayankyadav/lemma/TimerActionReceiver.java:32 (factory), :43–47 (receiver extraction).
Severity proposed High. Confidence pending executable and independent verification.

The thought factory chooses FLAG_MUTABLE only on API31+. On supported API26–30 it explicitly sets FLAG_IMMUTABLE. Android ignores fill-in intent contents for an immutable PendingIntent; inline reply needs the incoming ClipData to carry RemoteInput. Thus text typed from the lock-screen/notification cannot reach PendingActions on those APIs. The immutable flag is also set below API26, but those levels are outside the repository minimum.

Exact reproduction: on an API26/28/30 emulator with synthetic local timer state, open notification, tap Park a thought, enter unique fixture text, submit. Inspect local queued actions. Expected one matching thought; actual no thought because RemoteInput result is absent. API31+ thought and all regular pause/resume actions are controls.

Primary platform contract: https://developer.android.com/reference/android/app/PendingIntent (FLAG_IMMUTABLE, FLAG_MUTABLE); https://developer.android.com/guide/components/intents-filters (direct reply ClipData). Retrieved 2026-12-10. Documentation says pre-S mutability defaults on unless IMMUTABLE; FLAG_MUTABLE was added API31.

Suggested fix: for THOUGHT choose FLAG_MUTABLE on31+ and 0 earlier; other actions remain FLAG_IMMUTABLE. Production Intent already targets an explicit receiver.

Pattern search: entire Android scope for RemoteInput/FLAG_MUTABLE/FLAG_IMMUTABLE saved hunt/root-evidence/pending-intents-scope.txt. This is the only RemoteInput factory found. Open bug issue bodies/comments and docs/current contain no matching known report.

Fix agent owns test/patch; Verify must independently confirm before final count. Device delivery not yet executed.
