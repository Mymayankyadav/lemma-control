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
Run these once Beta 2 is feature-complete, in the canary app on the POCO and on the website or iPad. Control adds the redesign checks as their specs are written.

### POCO, beta app
- [ ] OS-F5 and A23: search an open tab and a bookmark in the Lemma bar; turn Search suggestions off in Settings › Browser and check suggestions stop; long-press the app icon › Search Lemma.
- [ ] A23: share text and a photo from another app to "Ask Claude" and check the preview shows exactly what will be sent.
- [ ] B28: open a new tab and check the shortcut tiles; type a site and a search in the omnibox; swipe the address bar to switch tabs; pull to refresh.
- [ ] B29: make a group of three tabs, close one with a swipe and undo; lock Private tabs and reopen with your fingerprint.
- [ ] B30: long-press a link › Open in mini browser (after B39) or new tab; select text › Make a card.
- [ ] B31: translate a Hindi page; open Reader view and Listen; save a page as PDF; share a page as a QR code.
- [ ] B32: turn the camera off for a site in Site information; change Address bar to Top.
- [ ] B33: delete the last hour of browsing; pause and resume a download.
- [ ] B34: ask about a table with Hand-off, then attach Live and ask again.
- [ ] B35: circle a button and ask; ask Claude to show where, and clear the marks.
- [ ] B36: open an Internet Archive video › Save options › Save video file; a streaming site says why it can't.
- [ ] B37: ask where a news photo comes from.
- [ ] B38 and OS-L47: run a Quick research and open the report in the Reader.
- [ ] A24 and B39: open a link from the tutor, dock it, type to the tutor, minimise to a bubble, restore.
- [ ] OS-L48: Reader › select a word › Look up (opens in the mini browser).
- [ ] B40: start a Drive task, check the band and Stop, approve a step with the countdown, and compare with the v8 Drive screens (lemma-control branch assets-v9, plan/v9/v8-reference/screens/native-drive-phone-*.png).

### iPad, website
- [ ] OS-F5: search "spent on food in November", "orchid" and "/timer 25" in the Lemma bar.
- [ ] OS-L49: on a laptop, pop out the tutor and browse another site.
