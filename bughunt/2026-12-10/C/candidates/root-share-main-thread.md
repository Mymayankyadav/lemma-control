# Candidate: share intake performs blocking provider I/O on the Activity thread

Repo: lemma-android
SHA: b3631c9497b4f4c33e2672f702c3845f6a6fb3d7
Initial severity: Critical if device hang reproduced, otherwise High.
Confidence: pending independent verification.

Source: android/app/src/main/java/io/github/mymayankyadav/lemma/MainActivity.java:47,144 invokes ShareIntake.capture directly in onCreate/onNewIntent. ShareIntake.java:77,106-133 queries providers, opens input and copies up to five 50 MiB files synchronously. InputStream.read has no deadline or cancellation.

Trigger: share an accepted synthetic PDF through a slow ContentProvider whose stream delays or blocks. Cold or warm launch enters capture on main; rendering/input cannot proceed until read completes. Network-backed document providers and large files are normal candidates. Use a deterministic bounded pipe/latch fake, never infinite uncontrolled process.

Expected: provider query/copy off UI; activity stays responsive; cancellation/lifecycle respected.
Actual from code: the same caller blocks through the complete query/copy loop.
Proof request: execute actual ShareIntake with fake resolver and bounded delayed stream to establish synchronous block; ideally add Android instrumented fixture with UI heartbeat and stalled pipe. Be explicit if no device observed. Suggested fix: background serial intake executor with app Context and completion delivery; avoid merely adding timeout on UI.

Known issue search: no ShareIntake/MainActivity main-thread item in the 5 open Android bug issues.
Pattern sweep: same copy called from both lifecycle methods. Also inspect AskShare decode and export path for similar UI work.
