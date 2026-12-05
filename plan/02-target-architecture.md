# 02 · Target architecture

## 1. Eight rules the architecture follows

1. **One owner, one database, many clients.** Everything lands in the existing Supabase project with owner RLS. Web, iPad, Android and MCP all read the same rows.
2. **Capabilities, not instructions.** A thing the AI must never do has no tool, no route and no code path: no tool for scripts, cookies, storage, payments or passwords. Everything the AI may do goes through one narrow path on the phone (the agent runtime) that checks your rules first.
3. **The phone is the root of consent.** Watch and Drive start only on the phone, while you look at it. Lookups need a window you approved on the phone. Rules can be loosened only on the phone. The server cannot create any of these.
4. **Untrusted content stays data.** Pages, mail, notifications and external MCP results arrive in an "untrusted" envelope with length limits. They may inform the chat; they never change a rule or a class.
5. **Structured over raw.** Notifications, mail and pages become small typed records on the phone. Raw text and your browsing history stay on the phone unless you import or approve something.
6. **No language model on Lemma's servers.** Extraction is rules; summaries come from the chat you are using; memory search uses `gte-small` embeddings inside Supabase.
7. **Every read and every action is audited in words you can read.** "What it saw" is built from the same audit rows the security tests check.
8. **One look everywhere.** Native surfaces (browser chrome, the driving band, approval sheets, notifications) use colours and type generated from the same `design-tokens.json` as the web app.

## 2. System context

![System context](diagrams/architecture.svg)

| Part | Runs on | New or existing | Job |
|---|---|---|---|
| `mcp` Edge Function | Supabase | existing, gains the `life` profile | Authenticates AI clients, checks grants, answers from the database, relays browser steps and lookups to the phone, waits for results |
| `life-sync` Edge Function | Supabase (pg_cron) | new | Gmail index, YouTube and arXiv lookups, GitHub activity, Swiggy/Zomato read tools if approved; tokens in Vault |
| `capture` Edge Function | Supabase | new | Apple Shortcuts and other share endpoints (per-device hashed tokens) |
| `push` Edge Function | Supabase | existing (N163) | Gains message kinds: access request, drive request, stop |
| Realtime private channel | Supabase | new use | Delivers steps and commands to the phone within a second while a session runs |
| Supabase Auth OAuth 2.1 server | Supabase | new configuration | Signs AI clients in to the life profile; consent page lives in the Lemma web app |
| Lemma workspace | Android (Capacitor WebView), web, iPad | existing | All React screens, including the Life hub, the Security centre and the site rules editor |
| Lemma browser | Android (GeckoView) | new | Your everyday browsing; Watch and Drive sessions in your own profile; lookups in per-site profiles |
| Agent runtime and rule engine | Android (Kotlin) | new | Page maps, trusted input, classification, decisions, approvals, hand-over, audit |
| Guard extension | Inside GeckoView (built-in) | new | Page maps, view changes, holding or blocking requests while the AI is in control |
| Device gateway | Android (Kotlin) | new | Verifies and runs commands, keeps local approvals, signs results |
| Intake | Android | extends N296 | One notification listener for money and activity; SMS stays Money-only |
| Health and usage collectors | Android | new | Daily aggregates from Health Connect and UsageStats |
| IMAP client | Android | new, if IMSc is not Google-hosted | Keeps the institute password on the phone; syncs a small index |

## 3. Trust zones

![Trust zones](diagrams/trust-zones.svg)

| Boundary | What crosses it | Enforced by |
|---|---|---|
| AI client → `mcp` | Tool calls written by a model that may have read hostile text | OAuth 2.1 token (client identity), grant and session check inside the database transaction, argument schemas with `additionalProperties: false`, step and call budgets, rate limits |
| `mcp` → AI client | Results | Field allowlists by sensitivity, size caps, the untrusted envelope, an audit row per call and per step |
| Cloud → phone | Steps and commands | Insert only by `service_role`; the phone checks expiry (≤ 90 s), single-use nonce, session or grant id, policy epoch and **your rules** before running anything |
| Agent runtime → page | Steps | The rule engine classifies and decides every step; allowed steps become real touches and key presses; no tool can run a script, read cookies or storage, or type into password, OTP or card fields |
| Page → websites | Requests caused by AI steps | The guard holds non-GET requests a site's safe list does not cover until a rule or your approval says yes; payment gateways and `upi:` links are blocked while the AI is in control |
| Your browsing ↔ AI | Page maps, tabs | Reachable only inside a Watch or Drive session you started and are watching; never from lookups, which can create only `ai:*` profiles (unit test and lint rule) |
| Your rules ↔ everyone else | Rule changes | Owner only; RLS refuses AI tokens; the phone accepts a looser rule only with its own Keystore signature (made behind the app lock) |
| Workspace ↔ web | Nothing | Different engines (Android WebView for Lemma, GeckoView for websites); no JavaScript bridge into GeckoView pages |
| Phone → cloud | Results, intake records, aggregates | Owner session (RLS), device-key signature on results, structured fields only |

## 4. The flows that matter

### 4.1 Claude drives while you watch

![Drive sequence](diagrams/drive-sequence.svg)

![Watch and Drive states](diagrams/drive-states.svg)

You start the session on the phone (or accept a chat's request), choose a preset, and attach a chat. Each step travels chat → `mcp` → Realtime → phone → rule engine → browser and back, so expect a step every few seconds. Steps that need you wait on a sheet over the browser while the chat is told `waiting_for_owner`. Payment, order and sign-in steps become "Your turn". Touching the page pauses Claude instantly. Details: `05-lemma-browser.md` §5 and `04-security-model.md` §4–§6.

### 4.2 Watch: help while you browse

You browse; each results page you open is sent to the attached chat as a list of items; the chat hides, dims, highlights or reorders them and answers in the browser panel. Your saved filters apply instantly on the phone first, so pages do not flash.

### 4.3 A chat looks something up while the phone is in your pocket

![Lookup sequence](diagrams/ai-lookup-sequence.svg)

Timing targets: approval prompt on the phone within 5 s of the request (FCM high priority); a recipe run within 15 s at the median and 45 s at most; the `mcp` call waits up to 25 s, then returns a task handle the client polls (the MCP tasks extension where supported, else `access(status)`).

### 4.4 Lookup windows

![Lookup windows](diagrams/session-states.svg)

A lookup window is a grant with a time box (15 min, 30 min or 1 h; 30 min by default), a client, a list of sources and a call budget. Expiry, Stop, the kill switch and "revoke this phone" end it. While one is active the phone shows an ongoing notification with Stop, and every Lemma header shows the AI status chip.

### 4.5 Notifications become activity

![Notification intake](diagrams/notification-intake.svg)

The Money branch already has the hard parts: consent bound to the signed-in owner, an encrypted outbox, structured fields with a hash, raw text kept on the phone. The Personal OS merges `MoneyNotificationListener` into one `LemmaNotificationListener` that routes by app, so you grant notification access once and both features keep their own switches.

### 4.6 Mail

- **Gmail:** `life-sync` reads with the Gmail API (`gmail.readonly`) using a refresh token in Vault. It stores an index row per message (sender name and domain, subject, received time, labels, a 200-character snippet, extracted seminar or deadline fields). Full bodies are fetched on demand and are not stored unless you import one.
- **IMSc mail:** first discover where it is hosted (`07-integrations.md` §3). If not Google, the phone runs IMAP with your password in Keystore-encrypted storage and uploads the same index rows. A full body needs the phone or an earlier import.
- **Sending mail** is never a tool. In a Drive session Claude can compose in Gmail's web page; the Send tap is class `send`, which is always Ask me and shows recipients, subject and body on the sheet.

### 4.7 Capture from iPad or desktop

An Apple Shortcut "Send to Lemma" posts text, a URL or a file to `capture` with a per-device token (hashed in the database, revocable in Settings). It becomes a Capture item in the Inbox, exactly like the Android share sheet.

### 4.8 Stop everything

One control (Security centre, the driving band, the session notification, or `access(stop)`) runs one database function that revokes every active grant and session, cancels queued commands, bumps a policy epoch the phone checks before every step, and sends an FCM `stop`. The phone pauses Drive and Watch, ends lookups and closes lookup profiles. Optional: "Also sign out of lookup sites" clears those profiles' storage.

## 5. What works when

| Situation | Works | Does not |
|---|---|---|
| Phone off, asleep, or out of network | Everything that reads the database: study, Money, activity history, mail index, memories, collections, calendar, all MCP reads that do not need the phone | Watch, Drive, lookups, full IMSc mail bodies, fresh health and usage numbers |
| Phone locked or browser in the background | Lookups (off-screen or after unlock, `05-lemma-browser.md` §8) | Watch and Drive (paused until you return) |
| Phone reachable, no session | Requests arrive as notifications | Nothing runs until you allow |
| No internet on the phone | The browser's offline pages and the workspace offline cache | Syncing intake (queued in the outbox) |
| Supabase paused (7 days without activity) | Nothing remote | Prevented by the existing keepalive workflow |
| Server compromised | It can read what is in the database | It cannot start Watch or Drive, approve a lookup window or loosen a rule. During a session you already started it could send steps as if it were the chat; your rules still apply on the phone, and you are watching |

## 6. Technology choices

| Need | Choice | Rejected and why |
|---|---|---|
| Browser engine | GeckoView, release channel, from `maven.mozilla.org` (D1) | Fenix fork (monorepo-sized upkeep; kept as fallback); Android System WebView (no extension API, cookie jar shared per app, Google-controlled) |
| Browser building blocks | Selected Android Components (engine, state, toolbar, tabs, awesomebar, downloads, prompts, media, find in page, app links) plus our own Kotlin | All of Fenix |
| AI input | Real touches and key presses through GeckoView's input path (spike B3) | Script-dispatched events (pages can detect them, and a script path is exactly what invariant I10 forbids) |
| Request guard | Built-in WebExtension with blocking `webRequest` and native messaging (spike B4) | A local VPN or proxy (sees only encrypted traffic) |
| Workspace host | Capacitor 8 (existing) | A custom WebView host now (no visible gain; regression risk) |
| Phone wake-up | FCM high-priority data message (existing) | Polling (battery, Edge invocations); UnifiedPush (another app to install) |
| Command transport | Postgres tables + Realtime private channel | A custom WebSocket server (cost, another service) |
| AI client auth | Supabase Auth OAuth 2.1 server, consent page in Lemma | Secret URLs for the life profile (no per-client identity or revocation) |
| Memory search | Postgres full text, then `gte-small` embeddings with pgvector | External embedding APIs (cost, another provider) |
| Mail on the phone | IMAP library chosen in decision D7 | Server-side IMAP (password in the cloud) |
| Native styling | Kotlin theme generated from `design-tokens.json` | Hand-copied colours (drift) |
