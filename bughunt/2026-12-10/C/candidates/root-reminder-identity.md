# Candidate: Distinct reminders share one alarm and notification identity

Repo lemma-android at b3631c9497b4f4c33e2672f702c3845f6a6fb3d7.
Source android/app/src/main/java/io/github/mymayankyadav/lemma/Reminders.java:31–32, :108–117, :155–167.
Severity proposed High. Confidence pending executable and independent verification.

notificationId reduces the string hash to14bits. Distinct synthetic block IDs block:df8921cc-930d-ce3d-3829-1be8ac9751dc and block:505e063e-bc40-a7c5-d293-5f66f54e6dd9 both map to64540. All alarm intents have the same action/component and no unique data; FLAG_UPDATE_CURRENT replaces the stored extras. NotificationManager also uses only that integer, without a string tag. Thus one scheduled reminder replaces the other, can cancel it when schedules change, and posted reminders overwrite one another. Action PendingIntents collide for the same pair too.

Exact reproduction: schedule both synthetic future reminders with distinct titles and times, then inspect alarms or trigger locally. Expected independent alarms and notifications for each. Actual only one alarm identity; latest extras and time win. Control: distinct integer values remain independent. No real reminder or server needed.

Primary platform contract: https://developer.android.com/reference/android/app/PendingIntent documents that extras are excluded from matching and UPDATE_CURRENT replaces extras. NotificationManager's tag/id overload can retain the full reminder ID. Suggested fix: full-ID URI discriminator for every pending-intent path plus stable full-ID notification tag, paired cancel calls and receiver handling. Increasing the hash width alone is not a proof of unique identities.

Pattern search: entire Android scope for hashCode and PendingIntent.getBroadcast/getActivity/getService; evidence pending-intents-scope.txt. Other native request-specific intents require review for data discriminators. No matching open issue/comments/current-doc report found; Control specs/plan search also found none.

Fix agent owns a full scheduling regression/patch; Verify must independently confirm. Platform API behavior is documented; device scheduling has not run.
