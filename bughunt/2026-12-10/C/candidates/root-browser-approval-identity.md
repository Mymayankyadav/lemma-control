# Candidate: Browser access notifications reuse the first request on API26–28

Repo lemma-android at b3631c9497b4f4c33e2672f702c3845f6a6fb3d7.
Source app/browser/src/main/java/io/github/mymayankyadav/lemma/browser/BrowserEntry.java:36–40 and android/app/src/canary/java/io/github/mymayankyadav/lemma/CanaryLifeRuntime.java:133–139.
Severity proposed High, confidence pending independent execution.

Full-browser access intents carry request ID only in an extra below29. Every notice obtains getActivity(requestCode=0, FLAG_IMMUTABLE), without UPDATE_CURRENT. Extra values do not distinguish Android pending intents, so the second notice keeps the first request. Notification tags are correctly distinct, making two visible requests that both navigate to the earlier review. If that earlier request is expired/handled, the latest request becomes inaccessible through its own notice.

Reproduction: onAPI26/28 create two synthetic pending Watch/Drive access requests with distinct UUIDs and show their normal full-browser notices. Tap second, inspect delivered request ID/review. Expect second; actual first. API29+ identifier, MiniWatchNotice's unique category, and LookupService's unique data URI are controls.

Pattern expansion of reminder identity bug. A24 repaired MiniWatchNotice all-API identity, but this full-browser branch still gates its discriminator on29. No match in20 openbug bodies/comments; current A24 notes refer to Mini path, so do not call entire feature known without exact evidence.

Proposed minimal fix: add request-specific category onall supportedAPIlevels, preserve action and nulldata needed by accessRequest parser. Keep ID revalidation in native recipient. Fix and Verify agents notified.
