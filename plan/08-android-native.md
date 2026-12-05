# 08 · Android app

## 1. Shape of the app

One APK, package `io.github.mymayankyadav.lemma` (canary: `….lemma.canary`).

| Component | Kind | Notes |
|---|---|---|
| `MainActivity` | Capacitor `BridgeActivity` (existing) | The React workspace at `https://localhost/lemma/`; unchanged origin |
| `BrowserActivity` | Activity in its own task (`taskAffinity`, `documentLaunchMode`), `supportsPictureInPicture` | Your browsing, Watch and Drive. Launched from Life › Web, Search ("Go to…"), links, a Drive request, and its own launcher alias **Lemma Browser** |
| `LookupService` | Foreground service, type `specialUse` | Runs only during an approved lookup window; ongoing notification with time left and **Stop** |
| Media and download services | From Android Components | Background audio with the media notification; downloads with progress |
| `LemmaMessagingService` | FCM (existing, N163) | Gains `access_request`, `drive_request`, `command_pending`, `stop` |
| `LemmaNotificationListener` | `NotificationListenerService` | Replaces `MoneyNotificationListener`; routes to Money or Activity parsers |
| `MoneySmsReceiver` | Existing (N296) | Unchanged; SMS stays Money-only |
| Jobs | `JobScheduler` (platform API, no new library) | Daily health, usage and browsing-signal jobs; outbox flush with a network constraint |
| Existing | Timer, reminders, tiles, shortcuts, share, Study mode, calendar sync | Unchanged |

**Why keep Capacitor:** the workspace is a WebView either way. Capacitor already provides the bridge, the splash, the system bars and the plugin lifecycle your N123 work depends on. New native features join `LemmaNativePlugin` (Kotlin allowed beside Java), and the TypeScript side calls them through `PlatformPort`, so a future non-Capacitor host only has to implement the same port.

## 2. New bridge methods (typed in `src/platform/bridge.ts`, `bridgeVersion` +1 each release)

| Method | Returns |
|---|---|
| `lifeCapabilities()` | Which features this device supports and has permission for |
| `browserOpen({url?, site?})` | Opens the browser (your profile, or a lookup site's profile to sign in) |
| `browserDrive({task?, preset})` · `browserWatch()` | Opens the browser and starts the session setup sheet |
| `browserSessions()` · `browserStop()` | Current Watch or Drive session; stop it |
| `siteConnect({site})` · `siteForget({site})` · `siteStatus()` | Lookup sites |
| `rulesGet()` · `rulesSet({changes})` | Site rules. Loosening opens the app lock (biometric or device credential) and signs the change on the phone; tightening needs no prompt |
| `lookupWindowStart({clientId, sources, minutes})` · `lookupStop()` · `lookupStatus()` | Owner-armed lookup windows |
| `approvalsPending()` · `approvalDecide({requestId, decision, minutes})` | In-app approvals (same records as the notification) |
| `intakeSettings()` · `intakeSet({activity, money, apps})` · `openNotificationAccess()` · `openRestrictedSettingsHelp()` | Notification intake |
| `healthStatus()` · `healthRequest({types, background, history})` | Health Connect |
| `usageStatus()` · `openUsageAccess()` · `usageSet({apps})` | Screen time |
| `memorySignals({enabled, categories})` | Browsing-based memory proposals |
| `mailImapStatus()` · `mailImapConnect({host, port, user})` (password typed into a native dialog, never through the bridge) | IMSc mail on the phone |
| `deviceRevokeSelf()` | Signs this phone out of AI features |

The React rules editor works on every device. On the web and iPad it can only tighten; looser choices show "Change this on your phone".

## 3. Watch and Drive on the phone

Both run inside `BrowserActivity` while it is in front. No background service is needed, because you are looking at it.

**Starting.** From the browser menu (Let Claude drive, Watch with Claude), from Life › Web, or by tapping a chat's Drive request notification. The setup sheet shows the task, the preset, the length and which chat will attach. Nothing starts without your tap.

**While it runs.**

1. The activity opens a Realtime connection for `device:<id>` and keeps it only while it is visible.
2. The screen stays on while Claude is driving (`FLAG_KEEP_SCREEN_ON`), so a step never dies to the screen timeout.
3. Each step goes through the rule engine, then `StepRunner`.
4. The driving band sits above the page: task, time left, **Take over**, **Stop**. The status bar shows a rose dot.

**Trusted input.** `StepRunner` turns an element's rectangle from the page map into view coordinates and sends a real touch (down, up) through GeckoView's own input path, and types through GeckoView's text input, so the page sees ordinary, trusted events. Spike B3 checks `isTrusted`, IME behaviour and scrolling on fixture pages and on Amazon, Flipkart, YouTube and Gmail.

**Your touch wins.** Steps are injected below the view's touch dispatch. Any touch that arrives through the view, any key press, the keyboard opening for you, leaving the browser, or locking the phone therefore pauses Claude at once. The band changes to "You are driving · Give back · Stop".

**Approvals and hand-over.** The approval sheet and the Your-turn prompt are native views over the browser, so a page cannot draw over them or click them. Your typing during a hand-over goes to the page only; the next page map shows those fields as filled and masked.

**Picture-in-picture and media.** These are yours: if you go to picture-in-picture or play audio in the background, Drive pauses.

## 4. Lookups on the phone

**Starting.** Android allows a foreground service to start when the user acts on the app's own notification, or after a high-priority FCM message. Both paths exist: you tap **Allow** on the approval notification, or you start a window in the app. Lemma never starts the service by itself.

**Running.** `LookupService`:

1. holds the local approval in memory and in Keystore-encrypted storage;
2. subscribes to the Realtime channel for commands;
3. runs recipes in lookup profiles (off-screen display if spike B1 works; see `05-lemma-browser.md` §8);
4. signs each result with the device key, uploads it, and writes the audit event;
5. shows the ongoing notification: "Claude can read Zepto, Amazon · 23 min left · Stop".

**Ending.** Time box, Stop, kill switch (`stop` FCM), policy epoch change, or your pause rules (screen locked longer than N minutes, battery saver, phone call).

**Manifest:** `FOREGROUND_SERVICE`, `FOREGROUND_SERVICE_SPECIAL_USE`, and the `specialUse` subtype property describing "user-approved, time-limited reading of websites on the user's behalf". Without Play no policy review applies, but the declaration keeps Android 14+ happy.

## 5. FCM messages

| Kind | Priority | Payload (no personal data) | Phone does |
|---|---|---|---|
| `access_request` | high | request id, client display name | Fetches the request over the owner session; notification with **Allow 30 min**, **Allow once**, **Deny** |
| `drive_request` | high | request id, client display name | Notification "Claude wants to drive your browser" with **Choose rules** and **Not now**; tapping opens the setup sheet |
| `command_pending` | high | none | If a lookup approval is active, starts `LookupService` and fetches commands; else shows "Open Lemma to continue" |
| `stop` | high | epoch | Pauses Watch and Drive, stops `LookupService`, closes lookup profiles |

**POCO / HyperOS.** Xiaomi's battery management stops FCM delivery to apps it has killed unless **Autostart** is on and **Battery saver** is "No restrictions". The setup checklist links to both screens and tests delivery with a ping.

## 6. Identity, keys, approvals and rules

- On first use of Life features the app creates an EC P-256 key pair in Android Keystore (StrongBox when available), registers the public key with `app_devices`, and signs every result.
- A second Keystore key signs **rule changes**. It requires biometric or device-credential authentication for every use, so only you, on this phone, can produce a looser rule the rule engine will accept.
- Local approvals are records `{clientId, sources, from, until, method}` sealed with a Keystore AES-GCM key. Only the approval UI writes them.
- Signing out, revoking the device, or clearing app data destroys the keys and approvals. On a new phone, restored rules are reviewed behind the app lock before any looser rule applies.

## 7. One notification listener

`MoneyNotificationListener` (N296) becomes `LemmaNotificationListener` with a router. You grant notification access once; Money and Activity keep separate switches and app lists.

```
onNotificationPosted(sbn)
  ├─ skip group summaries, ongoing, our own
  ├─ app not on any allowlist            → ignore
  ├─ OTP / PIN / sign-in patterns         → drop (Android 15+ already redacts OTPs for listeners like ours)
  ├─ Money app + Money intake on          → MoneyMessageParser (unchanged) → Money outbox
  └─ Commerce app + Activity intake on    → ActivityParser(app) → activity outbox → activity_items
```

**Restricted settings.** On Android 13 and later, a sideloaded app cannot be given notification access until you open App info › ⋮ › **Allow restricted settings**. The setup sheet shows this step with the exact path for HyperOS. Money's plan already guides the same step; both features share one guide.

## 8. Health Connect

- Built into Android 14 and later.
- Permissions requested only when you turn the feature on: `READ_SLEEP`, `READ_STEPS`, `READ_EXERCISE`; heart rate stays off unless you add it.
- Optional `READ_HEALTH_DATA_IN_BACKGROUND` (the daily job runs without opening the app) and `READ_HEALTH_DATA_HISTORY` (data older than the default 30 days, for a first-week backfill).
- Required: an activity that shows Lemma's privacy explanation for the Health Connect permission screen.
- Stored in the cloud: one row per day (sleep minutes and window, steps, exercise minutes). Raw records stay in Health Connect.

## 9. Screen time

- `PACKAGE_USAGE_STATS` special access (Settings › Usage access), requested only when you turn it on.
- A daily job aggregates minutes by Android app category, plus individual minutes for apps you list (for example YouTube, Instagram, Chrome, Lemma).
- Stored: one row per day per category and per listed app. Nothing about what you did inside an app.

## 10. IMSc mail on the phone (if decision D7 says IMAP)

- Library chosen in D7 (a maintained JVM IMAP library; Angus Mail, the Eclipse successor of JavaMail, is the default candidate).
- `BODY.PEEK` only (never marks read), read-only folder open, no SMTP code compiled in.
- Sync: headers of the last 30 days on first run, then incremental by UID every few hours on Wi-Fi or when the app opens; bodies fetched on demand and kept in an encrypted local cache for 7 days.
- Uploaded: the same index rows as Gmail.

## 11. Permissions at a glance

| Permission | Feature | When asked |
|---|---|---|
| Notification access (+ restricted settings) | Activity and Money intake | When you turn intake on |
| `RECEIVE_SMS`, `READ_SMS` | Money only (N296) | When you turn SMS intake on |
| `POST_NOTIFICATIONS` | Approvals, sessions, reminders, downloads | Already handled by N123's flow |
| `FOREGROUND_SERVICE_SPECIAL_USE` | Lookup windows | Install time (normal permission) |
| Foreground-service types the selected Android Components declare (media playback, downloads) | Background audio, downloads | Install time; the manifest test lists them |
| `CAMERA`, `RECORD_AUDIO`, location | Websites that ask (video calls, maps, scanning) | Only when a site asks **and you** allow it; class `permissions` is fixed to Denied for the AI |
| Health Connect read permissions | Health | When you turn Health on |
| Usage access | Screen time | When you turn it on |
| `INTERNET`, network state | Everything | Install time |
| Never requested | Accessibility service, overlay (draw over other apps), contacts, `QUERY_ALL_PACKAGES`, install packages | — |

Not using Android's accessibility service is deliberate: Drive controls only Lemma's own browser, never other apps on your phone.

## 12. Budgets

| Budget | Target |
|---|---|
| APK size (arm64-v8a) | Measured in B2, then fixed in CI with 10% headroom |
| Cold start of the workspace | No worse than today (measured on the POCO) |
| Browser cold start to first page | Under 1.5 s on the POCO for a cached site |
| Drive step on the phone (receive → decide → act → page map posted) | Median under 1.5 s, excluding page loading |
| Lookup window battery cost | Under 2% for a 30-minute window with five lookups |
| Background when nothing runs | No Realtime connection, no polling; only FCM and daily jobs |

## 13. Device qualification (your POCO, Android 16)

Before any flag defaults on, run `ops/device-checklist.md` on the phone:

- Basics: install over the current app (data kept), sign-in, all N123 features, Money intake (N296), notification access with restricted settings.
- Browser: Google sign-in and "Continue with Google" pop-ups, staying signed in after a reboot, downloads, picture-in-picture, background audio, file upload picker, password filling through your autofill app.
- Drive: touch pauses within one step, the approval sheet, Your turn at a fixture checkout, a blocked payment-gateway request, leaving the browser pauses, Stop from the band and from the iPad.
- Lookups: FCM delivery with the screen off and after a reboot (Autostart on), approval from the lock screen, Stop from the notification, off-screen lookup.
- Health and usage permissions; battery cost over a day.
