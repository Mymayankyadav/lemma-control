# Candidate: Finishing study disables a newer manual Do Not Disturb choice on API26–28

Repo lemma-android at b3631c9497b4f4c33e2672f702c3845f6a6fb3d7.
Source android/app/src/main/java/io/github/mymayankyadav/lemma/StudyMode.java:50–57.
Severity proposed Medium; confidence pending executable/independent verification.

On pre29, enabling study when the current interruption filter is ALL sets PRIORITY and legacyOwned=true. If the user then changes DND to NONE or ALARMS, pausing/finishing study unconditionally sets ALL while legacyOwned remains true, discarding the newer explicit system setting. Ownership should only authorize restoring the exact filter Lemma installed, not a later different filter chosen outside the app.

Synthetic reproduction: configure API28, policy access granted, study enabled; initial filter ALL; apply(true), assert PRIORITY; simulate a system user changing filter to NONE; apply(false). Expected NONE survives; actual ALL. Controls: ordinary ALL→study PRIORITY→pause restores ALL, and PRIORITY already active before study stays PRIORITY.

Suggested minimal patch: restore ALL only when legacyOwned and current filter still equals PRIORITY, clear legacyOwned either way. This cannot distinguish a user independently choosing the same PRIORITY value; note limit. Android29+ uses a separate automatic rule and is outside this reproduction. No production account/service involved.

No matching openbug snapshot or docs/current report found by scope search. Fix/Verify must execute actual apply() with framework collaborators before confidence/counting.
