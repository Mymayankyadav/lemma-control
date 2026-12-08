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
- [ ] P1/P2: private release repo and signing key; install the private release over the current app and confirm your data stays.
