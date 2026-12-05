# 16 · Costs and operations

## 1. Monthly cost: ₹0 by design

| Service | Plan | What Lemma Personal OS uses (estimate, heavy personal use) | Included | Cost |
|---|---|---|---|---|
| Supabase | Free | Database ~150 MB after a year (study + Money + Life, `09-data-model.md` §5) | 500 MB per project | ₹0 |
| | | Edge Function invocations ~40,000 a month (Drive steps, `next` waits, lookups, sync jobs) | 500,000 | ₹0 |
| | | Realtime messages ~30,000 a month; 1–2 connections (your phone while a session runs) | 2 million; 200 peak connections | ₹0 |
| | | Egress ~0.5–1 GB a month (page maps to chats are the largest part) | 5 GB | ₹0 |
| | | No backups on Free; projects pause after a week without activity | — | P3 backups; the existing keepalive workflow |
| GitHub | Public repos (`lemma`, `lemma-browser`, `lemma-android`) | All CI, including emulator tests | Free for standard runners | ₹0 |
| | Private repo (`lemma-private`) on Pro | ~500–700 Linux minutes a month (canary, release, backup) | $18 of included compute a month on Pro ($12 on Free); a standard Linux minute is about $0.006 | ₹0 within the allowance |
| Firebase Cloud Messaging | — | Approvals, Drive requests, stop | Free | ₹0 |
| Google APIs | Gmail API, YouTube Data API | Mail index sync; public YouTube search and playlists | Gmail quota far above personal use; YouTube 10,000 units a day, with a separate small daily limit on search requests | ₹0 |
| Claude / ChatGPT | Your existing subscriptions | Chats call Lemma through MCP | — | No change |
| Optional: Ask bar paid mode (D16) | Claude API with web search | Only if you turn it on | Monthly cap you set (for example ₹500) | ₹0 if off |

**When ₹0 stops being enough:** the database passing 350 MB (Settings › Storage warns you), wanting daily backups or no pausing, or Drive sessions long enough to approach the egress quota. The next step is Supabase Pro at $25 a month; nothing else in the plan needs paying for.

## 2. Free-plan limits that shape the design

| Limit | Effect on the design |
|---|---|
| Edge Functions stop after 150 s of wall-clock time on Free | `browser_act` waits at most 20 s and `browser_read(next)` 25 s; waiting does not use CPU time |
| Realtime is a quota, not free-for-all | The phone holds a connection only while the browser is visible in a session or a lookup window is open |
| 500 MB database | Raw page maps live for one day; history stays on the phone; audits keep summaries only |
| Pausing after 7 days | The existing keepalive workflow continues |
| No backups | Weekly `age`-encrypted dump from `lemma-private` (P3) and a quarterly restore drill |

## 3. Routine operations

| When | What | Who or what does it | Where |
|---|---|---|---|
| Daily | Renovate checks GeckoView and Android Components | Bot → PR → CI | `lemma-browser` |
| Within 48 h of a Mozilla security release | Ship the GeckoView update to canary, then the real app | Agent PR, you approve the release | `lemma-browser`, `lemma-private` |
| Weekly | Encrypted database backup | `backup.yml` | `lemma-private` |
| Weekly | Glance at What it saw and Connections (any client you do not recognise?) | You, 2 minutes | Security centre |
| Weekly | Storage report and recipe health ("Zepto lookups paused: the page changed") | Scheduled job, "Needs you" items | Settings |
| Monthly | Kill-switch drill: Stop from the iPad while a Drive session runs; check it ends within 5 s | You | Phone + iPad |
| Monthly (Phases 5–8) | Red-team run against the trap site | You with an agent | Canary |
| Quarterly | Restore drill: load the latest backup into local Postgres, run the SQL suite | Agent + you | `lemma-private/ops` |
| Yearly | Rotate the canary key; review OAuth clients; re-check developer-verification status | You | — |

## 4. Runbooks (`lemma-private/ops/`)

| Runbook | Trigger | First steps |
|---|---|---|
| `kill-switch.md` | Anything looks wrong | Stop all AI access (any device) → check What it saw → revoke the client if unknown |
| `lost-phone.md` | Phone lost or stolen | From the iPad: Revoke this phone, Stop all, sign out everywhere; change your Google password; revoke Gmail and YouTube tokens |
| `geckoview-security-update.md` | Mozilla advisory names GeckoView | Merge the Renovate PR when green → canary → release within 48 h |
| `recipe-broken.md` | A site changed | Record new fixtures, update the recipe in `lemma-private`, run fixture tests |
| `key-rotation.md` | Yearly or on suspicion | Canary: rotate freely. Release key: Android requires the same key for updates; use APK Signature Scheme v3 rotation only with a tested plan |
| `token-revocation.md` | A Google or GitHub token may have leaked | Revoke at the provider, delete the Vault secret, reconnect |
| `restore.md` | Data loss | Decrypt the latest dump with your `age` key, restore into a fresh project or the same one, run the SQL suite |
| `device-checklist.md` | Before any flag defaults on | `08-android-native.md` §13 |
| `incident-log.md` | After any of the above | Date, what happened, what changed |

## 5. What you keep safe yourself

- The release signing key: two offline copies (if you choose local signing, D10, it never leaves your PC).
- The `age` private key for backups: your password manager plus one offline copy.
- Your phone's screen lock and Lemma's app lock: they protect rule changes and approvals.
