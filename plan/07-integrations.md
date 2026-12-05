# 07 · Integrations

## 1. Preferred order (unchanged from your brief, made specific)

1. **Official read API or MCP**, called by Lemma with read-only operations.
2. **Standard protocol** (IMAP, CalDAV, ICS, RSS).
3. **Device signals** on the phone: notifications, Health Connect, UsageStats, the share sheet.
4. **Site recipe** in a lookup profile (unattended, read-only).
5. **Drive**: Claude does it in your browser while you watch, within your site rules.
6. **You**, by hand, with Lemma telling you what it needs.

Never bypass a CAPTCHA, a login or a provider restriction. Personal use does not exempt Lemma from a service's terms, so recipes are rate-limited, private and used only on your own accounts.

## 2. Service by service (checked 1 Dec 2026)

| Service | Method | Runs where | Stored in Lemma | AI exposure | Phase |
|---|---|---|---|---|---|
| **Zepto** | Notifications (orders, ETA, delivered) + recipe (search, prices, orders page) + Drive (filling a cart, comparing) | Phone | Activity items (status, ETA, item count) | `life_search`; `lookup(zepto, …)` in a window; Drive under Commerce rules | 2 (notifications), 5 (Drive), 6 (recipe) |
| **Blinkit** | Notifications + recipe | Phone | Activity items | as Zepto | 2, 6 |
| **Swiggy** (Food, Instamart, Dineout) | Notifications + website recipe now; official MCP through Lemma's read-only proxy if builder access is granted | Phone; proxy in `life-sync` | Activity items | `lookup(swiggy-food, …)` | 2, 6; proxy later |
| **Zomato** | Notifications + website recipe; official MCP through the proxy if allowed | as Swiggy | Activity items | `lookup(zomato, …)` | 2, 6; proxy later |
| **Amazon.in** | Notifications + Gmail order mails + recipe for "Your Orders" (status only) | Phone, `life-sync` | Activity items | `lookup(amazon-in, orders)` | 2, 6 |
| **Flipkart** | as Amazon | as Amazon | Activity items | `lookup(flipkart, orders)` | 2, 6 |
| **Gmail** | Gmail API, `gmail.readonly` | `life-sync` (token in Vault) | Index: sender, subject, time, labels, 200-char snippet, extracted events | `life_search`, `life_get` (body on request) | 2 |
| **IMSc mail** | Discover first (§3): Gmail API if Google-hosted, else IMAP on the phone | Phone (IMAP) | Same index | same | 6 |
| **Google Calendar** | Existing device calendar provider (N5) for busy times; Calendar API only if needed on iPad | Phone | Busy blocks (existing) | via Calendar | existing |
| **Google Drive** | Drive API with `drive.file` and the Google Picker (Lemma sees only files you pick) | Web/iPad | Source links, imported PDFs | via study sources | 7 |
| **YouTube** | Data API with an API key for public search and playlists; OAuth only for your private playlists | `life-sync` | Cached results (24 h) | `lookup(youtube, …)` | 2 |
| **GitHub** | Fine-grained token (read: contents, pull requests, actions) or a GitHub App; webhooks for CI | `life-sync`, webhook endpoint | Activity items (PRs, CI status of your repos) | `life_search` | 2 |
| **arXiv** | Public API, throttled and cached | `life-sync` | Saved papers you choose; daily category digest | `lookup(arxiv, …)` | 2 |
| **IMSc and HBNI pages** | Public pages (seminars, notices) via `public.read`, or ICS/RSS if published | Phone or `life-sync` | Seminar and notice items | `lookup(imsc-web, …)` | 6 |
| **Apple Shortcuts** | `capture` endpoint with per-device token | iPad/iPhone → Supabase | Capture items | via Inbox | 2 |
| **Health Connect** | Jetpack client, read permissions you grant | Phone | Daily aggregates | `life_context(health)` | 6 |
| **Screen time** | `UsageStatsManager` | Phone | Daily minutes per category and per allowlisted app | `life_context` | 6 |
| **Personal finance** | Lemma Money (N296): statements, CAS, SMS/UPI intake, Kite read-only | as built | as built | `/mcp/money` | Money |

### What the commerce platforms actually offer

- **Swiggy** runs official MCP servers for Food, Instamart, Dineout and Scenes, with OAuth 2.1 and PKCE, and connectors for ChatGPT, Claude and others. Its builder documentation says production access is invite-based and governed by a partner agreement. Reports at launch said orders placed through AI tools were cash-on-delivery only.
- **Zomato** published an official MCP server that supports ordering, with a UPI QR at checkout.
- **Zepto** has no official public MCP for customers. A Zepto employee demonstrated an open-source Zepto Café MCP that drives the website with Playwright, and third-party scrapers exist.
- **Blinkit** has only unofficial, browser-automation MCPs, which break whenever the site's markup changes.

That is why Lemma tracks orders from notifications first (reliable, no login automation), reads prices with recipes, and treats official MCPs as a read-only bonus behind its own proxy.

## 3. IMSc mail: a 30-minute discovery

Do this once and record the answers in `lemma-private/personal/imsc/DISCOVERY.md`:

1. `dig MX imsc.res.in` (or any online MX lookup). Google-hosted domains point at `aspmx.l.google.com` or `smtp.google.com`.
2. Open the Webmail link on imsc.res.in and note the product (Roundcube, Zimbra, Outlook Web, Gmail).
3. In the Gmail app on your phone, check how the IMSc account was added: as a **Google** account (Workspace) or as **Other (IMAP)**. Google's own help says the Gmail mobile app reaches non-Google accounts over a standard IMAP connection, so "Other" means IMAP is open to you.
4. If IMAP: note host, port (993), and whether your password is your general IMSc password (then IMAP on the phone is mandatory, not optional).
5. If Workspace: check whether the IMSc admin blocks unverified third-party apps (the OAuth screen will say so).

Decision tree:

| Finding | Use |
|---|---|
| Google Workspace and third-party apps allowed | Gmail API with a separate OAuth client for the IMSc account |
| Google Workspace, apps blocked | Ask IT, or IMAP if enabled, or forward selected mail (seminars, notices) to your personal Gmail with a filter |
| Not Google, IMAP open | IMAP on the phone (`mail` module) |
| Nothing open | Forwarding rule for announcements to your personal Gmail |

What Lemma does with IMSc mail: never marks messages read (IMAP `BODY.PEEK`), never moves or deletes, never sends (no SMTP code is compiled into the app; you send from the Gmail app as now). It detects seminars (title, speaker, time, room) and deadlines with rules and turns them into Inbox proposals for Calendar and Tasks.

## 4. Gmail without the seven-day trap

Google issues refresh tokens that **expire after 7 days** for OAuth apps left in *Testing*. For a personal app:

1. Create a Google Cloud project "Lemma personal", OAuth consent screen *External*.
2. Add the `gmail.readonly` scope (restricted) and, if wanted, `youtube.readonly` (sensitive).
3. Click **Publish app** (status *In production*) without submitting for verification. Google's policy allows personal-use apps with fewer than 100 users to stay unverified; you will click through an "unverified app" screen once.
4. Authorise from Lemma's Settings › Integrations › Gmail (the refresh token goes to Vault through `life-sync`; it never reaches the browser).

## 5. Notification parsing per app

| App | Events parsed | Fields kept | Dropped |
|---|---|---|---|
| Zepto, Blinkit, Instamart | placed, packed, out for delivery, arriving in N min, delivered, cancelled, refund | merchant, status, ETA minutes, item count, order hash | addresses, phone numbers, rider names, OTP/PIN ("share OTP 1234 with rider") |
| Swiggy, Zomato | the same for food | restaurant, status, ETA | the same |
| Amazon, Flipkart | ordered, shipped, out for delivery, delivered, return picked up, refund | merchant, item title (first 60 chars), status, expected date | addresses, OTP/PIN |
| Bank and UPI apps | Money (N296) owns these | as N296 | as N296 |

Fixtures: at least 10 synthetic messages per app, in English and Hindi-English, including OTP-bearing ones that must be dropped. Parsers run on the phone; only the kept fields and a hash leave it.

## 6. Quotas and limits that matter

| API | Limit to design for |
|---|---|
| YouTube Data API | 10,000 units a day by default; `search.list` has its own bucket of 100 calls a day |
| Gmail API | Generous per-user quotas; sync incrementally with `history.list`, not full scans |
| arXiv API | Throttle to one request every few seconds and cache; never bulk download |
| GitHub | 5,000 requests an hour with a token; prefer webhooks for CI status |
| Supabase Edge Functions | 500,000 invocations a month on Free; `life-sync` jobs run at most hourly |
| Swiggy MCP | Per partner agreement |

## 7. Deliberately out of scope

- WhatsApp, Telegram or SMS reading beyond Money's bank senders (personal conversations are too sensitive for the value).
- Any payment or checkout API, UPI collect requests, or broker order endpoints (Money's Kite sync is read-only and stays so).
- Reading a site that shows a CAPTCHA to automation: Lemma stops and tells you.
- Server-side scraping of any commerce site from Supabase (also excluded by Money's N293 "Not" line).
