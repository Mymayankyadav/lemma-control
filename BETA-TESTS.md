# Beta test bundle (Owner)

Mayank, 7 Dec 2026: every check that needs Mayank goes here, and he runs them together once the beta is feature-complete. Control adds each new Owner check here (from `owner_after_merge` in board/tasks.yaml and from specs) instead of asking for it as each task merges. Tick a line and add the date when done; anything that fails becomes a bug.

## Setup first (once)
- [ ] OS-L12: live keys for life-sync: a Google OAuth client (Gmail read-only, Testing mode with you as a test user), a YouTube Data API key and a GitHub token, saved as Supabase secrets as docs/current/OS-L12.md says; then connect them in Settings › Integrations.
- [ ] Settings › Beta testing on, on the POCO and on the iPad.

## POCO, beta app
- [ ] A12: sign in to IMSc mail; confirm it syncs on campus and off campus.
- [ ] OS-L33: open the reader with Beta testing on.
- [ ] OS-L36: start Read with Claude on a real book and ask about a passage.
- [ ] A19 (merged 8 Dec): a real one-time-code sign-in (the SMS consent screen appears), a saved-password fill, a passkey approval, and a ₹1 UPI hand-over from your own tap. Claude asking to Send, create an account or delete is refused in the beta (OS-L42 and A21 come after it).
- [ ] A20: let Claude ask for a new site, grant Read only for this session, then revoke it from the website. (A20 merged 7 Dec; needs the canary build with web-2026.12.07.2)
- [ ] BF4 (merged 7 Dec): in the browser, save a filter on YouTube or Amazon results and check the "N hidden · Show" chip; ask Claude to collect a list from a page (it arrives as a draft collection).
- [ ] B1: screen-off lookups.
- [ ] B3: trusted input.
- [ ] B26: site passkey sign-in in the spike build (lemma-browser PR #17, spikes/passkeys/README.md); send Control the redacted log.

## iPad, website
- [ ] OS-L33: open the reader on the iPad website.

## Release (needs a computer)
- [x] P1/P2: private release repo and signing key; install the private release over the current app and confirm your data stays. (8 Dec 2026: release-v1, Lemma 3.0.1, installed over the old app with your data kept)

## Beta 2 (v9 features and the new look; Mayank, 8 Dec 2026)
Run these once Beta 2 is feature-complete, in the canary app on the POCO and on the website or iPad (Settings › Beta testing on, so `v8Look` and the other Beta 2 flags are on). Feature-complete on 11 Dec 2026: Lemma Canary 2.0.10 (canary-20261211-10, lemma-android e12f69b) has every Beta 2 task.

### POCO, beta app
- [ ] OS-F5 and A23: search an open tab and a bookmark in the Lemma bar; turn Search suggestions off in Settings › Browser and check suggestions stop; long-press the app icon › Search Lemma. (OS-F5 merged 9 Dec, #2053; A23 merged 8 Dec.)
- [ ] A23: share text and a photo from another app to "Ask Claude" and check the preview shows exactly what will be sent. (A23 merged 8 Dec, lemma-android #28)
- [ ] B28: open a new tab and check the shortcut tiles; type a site and a search in the omnibox; swipe the address bar to switch tabs; pull to refresh. (B28 merged 9 Dec, lemma-browser #25; needs a browser build with it.)
- [ ] B29: make a group of three tabs, close one with a swipe and undo; lock Private tabs and reopen with your fingerprint. (B29 merged 9 Dec, lemma-browser #26; needs a browser build with it.)
- [ ] B30: long-press a link › Open in mini browser (after B39) or new tab; select text › Make a card. (B30 merged 9 Dec, #29, by Mayank's decision before the review of its last changes; that review runs after the merge.) Also star a page and tap Edit on the snackbar: it edits the page you starred (bug #43, fixed in BF5 on 10 Dec).
- [ ] B31: translate a Hindi page; open Reader view and Listen; save a page as PDF; share a page as a QR code. (Merged 10 Dec in BF5, lemma-browser #51; needs a browser build with it.)
- [ ] B32: turn the camera off for a site in Site information; change Address bar to Top. (Merged 10 Dec in BF5, lemma-browser #51.)
- [ ] B33: delete the last hour of browsing; pause and resume a download. (B33 merged 9 Dec, lemma-browser #27.)
- [ ] B34: ask about a table with Hand-off, then attach Live and ask again. (Merged 10 Dec in BF6, lemma-browser #50, by Mayank's decision before its last full device run; needs a browser build with it.)
- [ ] B35: circle a button and ask; ask Claude to show where, and clear the marks. (Merged 10 Dec in BF6, lemma-browser #50.)
- [ ] B36: open an Internet Archive video › Save options › Save video file; a streaming site says why it can't. (Merged 10 Dec in BF5, lemma-browser #51.)
- [ ] B37: ask where a news photo comes from. (Merged 10 Dec in BF5, lemma-browser #51.)
- [ ] B38 and OS-L47: run a Quick research and open the report in the Reader. (OS-L47 merged 9 Dec, #2054; B38 merged 9 Dec, lemma-browser #31.)
- [ ] A24 and B39: open a link from the tutor, dock it, type to the tutor, minimise to a bubble, restore. (A24 merged 9 Dec, lemma-android #29; B39 merged 10 Dec in BF5, lemma-browser #51.)
- [ ] OS-L48: Reader › select a word › Look up (opens in the mini browser). (OS-L48 merged 9 Dec, #2056.)
- [ ] B40: start a Drive task, check the band and Stop, approve a step with the countdown, and compare with the v8 Drive screens (lemma-control branch assets-v9, plan/v9/v8-reference/screens/native-drive-phone-*.png). (B40 merged 9 Dec, lemma-browser #28.)
- [ ] B41 and OS-L59: share a photo from Gallery to Lemma; the question waits as a draft until Send, Discard clears it for good, and multi-line text keeps its line breaks. (B41 merged 11 Dec, lemma-browser #75; OS-L59 merged 11 Dec, #2168.)
- [ ] A27 and B34: start a Drive session on the website, open the Watch view on the phone and see it follow the selected session; open the chat from the Companion. (A27 merged 11 Dec, lemma-android #45.)
- [ ] A27, B37 and OS-L60: ask where a photo comes from on an allowed site; start or change a Drive session and check that access the new rules no longer allow is refused. (OS-L60 merged 11 Dec, #2169.)
- [ ] A27: share a link, text and a photo to Lemma from other apps; each appears in captures.

- [ ] OS-L50: Settings › Appearance: turn Muted background off and on; look at Money, Settings, Life and the Reader in day and night (no grid anywhere). Approve or reject the v8 golden candidates (Control sends the images).
- [ ] OS-L51: the dock shows Today · Study · Money · Browser · More; Browser opens your last tab; switch to Option A in Settings › Beta and back. (OS-L51 merged 9 Dec, #2061.)
- [ ] OS-L52: Today shows the Lemma bar at the top and the Needs you list; Deny a waiting approval and Undo it. (OS-L52 merged 9 Dec, #2060; Deny with Undo applies while the request is still waiting, a request the phone has picked up says Deny on phone. Its Today captures in core `docs/v7/golden-candidates/v8/` wait for your approval with OS-L50's.)
- [ ] OS-F6: Money: approve a proposal in the review sheet and Undo it; log ₹50 for chai from the Log sheet; search Entries for "food in November". (OS-F6 merged 9 Dec, #2059; actions with no existing server command open the ledger editor instead.)
- [ ] OS-L55: Reader: select a sentence, Ask in the sheet, see the answer pinned in the margin; scroll and check the top bar folds away and comes back. (OS-L55 merged 8 Dec, #2062)
- [ ] OS-L56: Settings: search for "reminders"; read the Safety check; revoke a connection and Undo; change text size and theme in Appearance. (OS-L56 merged 9 Dec, #2063.)
- [ ] OS-L57: Life › Mail: swipe a mail to Snooze until tomorrow and Undo; add a seminar mail to the calendar. (OS-L57 merged 8 Dec, #2064)
- [ ] OS-L58: walk the app in day and night: nothing hidden under the dock, no sample or preview screens. (OS-L58 merged 9 Dec, #2065.)
### iPad, website
- [ ] OS-F5: search "spent on food in November", "orchid" and "/timer 25" in the Lemma bar. (OS-F5 merged 9 Dec, #2053.)
- [ ] OS-L49: on a laptop, pop out the tutor and browse another site. (OS-L49 merged 9 Dec, #2057.)
- [ ] OS-L51: on the iPad, the Browser tab opens the Browser page (no sample rows; bookmarks stay on the phone).
