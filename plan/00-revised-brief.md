# 00 · Revised brief: Lemma Personal OS

**Date:** 1 Dec 2026 · **Baseline:** `lemma` main at `eadbef6`, Money branch `chat-91/N261-money` at `f85ab1a` (Owner task N296, PR #1907) · **Status of this package:** a plan only. Nothing in the Lemma repo, database or app was changed to write it.

This file does two jobs:

1. It states what you are trying to achieve, as I read it from your brief, your repo, the way you build, and our conversation on 1 Dec (§1–§2).
2. It rewrites your brief into a corrected version you can hand to any agent (§4). The rest of the package explains and implements that version.

---

## 1. What you are after

Lemma already works as a study system you trust: the tutor proposes, you approve, FSRS schedules, the Atlas shows what you know. You want the same deal for the rest of your digital life:

- **One place that knows your day.** Study, seminars, deadlines, deliveries, money, sleep and screen time sit together, so planning is realistic.
- **Any AI, same memory.** ChatGPT, Claude or a future model reach the same personal context through MCP. The memory belongs to Lemma, including preferences learned from your own browsing (music you like, topics you follow), sorted into categories you control.
- **A browser you live in.** Everyday browsing in Lemma should feel like a normal browser: Google and other sign-ins, staying signed in, tabs, history, bookmarks, downloads.
- **A chat that can drive it while you watch.** You start a session and hand the browser to Claude, the way you would hand your phone to a friend: it opens and manages tabs, searches, reads, clicks, types and collects data. You see everything and can take over at any moment.
- **Hard limits you set, enforced by the phone.** For every site you can set each kind of action to Allow, Ask me or Block, for all sessions or just this one. The chat cannot change these rules, and the phone enforces them even if the chat tries. Money and secrets never pass to the AI: payments, placing orders, passwords and OTPs are always handed back to you. Creating accounts and sending mail need your approval first.
- **Use what you already have.** Your phone runs the browser; free tiers carry the rest; no Play Store, no reviews you can avoid.
- **One look.** Everything keeps the current Lemma look (Warm Paper by day, Warm Graphite by night, rose actions, Newsreader titles, Instrument Sans text, ∎ endings).
- **Built by agents, governed by CI.** The plan arrives as agent-sized work items with tests, flags and scope fences.

## 2. What stays exactly as you wrote it

- Deny by default, enforced in code, never by asking the model to behave.
- No AI access to passwords, OTPs or authentication cookies. No AI payments. No AI order placement, including cash on delivery. No arbitrary JavaScript from the AI. Security policy changes are owner-only.
- Webpages, mail, documents and external MCP results are untrusted and may carry prompt injections.
- Four repositories, one privately signed APK, no credentials in any repo, no private code or keys in public CI.
- Keep the React/TypeScript app; do not rewrite it in Kotlin. Keep the Capacitor app until any replacement is at full parity.
- Personal memory independent of ChatGPT's or Claude's own memory, with Lemma's approval flow for important changes.
- Near-zero running cost.

## 3. What changed, and why

| # | Your brief said | Revised | Why |
|---|---|---|---|
| C1 | Fork Firefox for Android (Fenix) into `lemma-browser` | **A Lemma browser built on GeckoView (Firefox's engine) and Mozilla's Android Components, inside the one Lemma APK.** You chose this after checking it supports Google and other sign-ins, keeps you signed in, and gives the app full control. Features you do not need (Firefox Sync, the add-on store, sponsored content) are skipped, which also means less code to attack. The Fenix fork stays documented as a fallback | Fenix sits inside the Firefox monorepo and its internals are not a stable API, so a fork means re-applying patches every four weeks. GeckoView's public API changes follow a deprecation process, and security updates become a version bump. One APK stays possible |
| C2 | "Gradually replace the Capacitor bridge" | **Keep Capacitor as the host for the React workspace** inside the one Android app; add the browser and device services as native modules; put a TypeScript `PlatformPort` in front of the bridge so Capacitor can be swapped later | Capacitor does not stop native code. Your N123 timer, reminders, tiles, Study mode, calendar sync, FCM (N163) and Money's SMS and notification intake (N296) already live there |
| C3 | One "AI mode" | **Three session kinds.** *Lookup* (phone in your pocket: read-only site recipes). *Watch* (you browse; a chat filters and annotates results). *Drive* (you watch; a chat browses for you with tabs, clicks, typing and data collection). You start Watch and Drive on the phone | Unattended access must stay narrow because nobody is watching. Supervised control can be broad because you are |
| C4 | One AI permission table | **Per-site action rules: Allow · Ask me · Block · Hand to me**, for all sessions or one session, editable only by you. Loosening a rule needs the phone and the app lock; tightening works from anywhere | Your rule that you can block any action on any site for any session, and that the chat cannot get around it |
| C5 | Orders and payments "permanently blocked"; account creation and sending mail blocked | **Orders, payments, passwords, OTPs and card details are "Hand to me":** the AI fills the cart, reaches the review page, then stops and you finish yourself. **Account creation and sending mail are "Ask me":** you see exactly what will be submitted and approve it | Keeps "AI never transacts and never sees secrets" while giving you the "with my approval" experience you asked for |
| C6 | Isolated sessions | **Drive and Watch use your own browsing profile** (it is your phone and you are watching), within site rules; banking, payment and government sites start blocked. **Lookups use separate per-site profiles** you sign in to once | Matches "like handing my phone to someone", and keeps unattended reads away from your everyday logins |
| C7 | Network-level validation "where feasible" | **Two enforcement layers on the phone.** The agent runtime classifies every action before it happens (what the element is, what the form contains, what page you are on). A built-in extension holds any request that could change something until the rule says yes; payment gateways are blocked outright while the AI drives | An innocent-looking click can still send data. The network layer catches what the element check misses |
| C8 | 16 conceptual MCP tools | **One `life` profile with eight compact tools**, including `browser_read` and `browser_act` for Drive and Watch, beside the existing study, tutor and money profiles | Matches Lemma's compact style. Splitting read and act lets Claude and ChatGPT ask you before write tools, as an extra layer |
| C9 | MCP gateway, spec unspecified | Target **MCP 2026-07-28**; **OAuth 2.1 through Supabase Auth's OAuth server** for the life profile, as Money's plan recommends | The spec changed substantially in July 2026; Supabase Auth can be the OAuth server |
| C10 | Search bar | **An Ask bar in the browser.** If a chat is attached (Drive or Watch), what you type goes to it and its answer appears in the browser. If not, it opens Claude or ChatGPT with your question already typed. Free; a paid Claude API mode is optional | Claude and ChatGPT can only be reached when a chat calls Lemma, so the attached chat waits on Lemma, the same way your tutor does |
| C11 | Official Zepto/Zomato MCPs | **Swiggy and Zomato have official MCPs; Zepto and Blinkit do not.** Use notifications, lookups and Drive for those. Use Swiggy/Zomato only through Lemma with read-only tools, and do not add them directly to a chat | Official commerce MCPs can place orders; connected directly, Lemma's rules are bypassed |
| C12 | IMSc mail through IMAP | **Discover first** (MX record, webmail, how the Gmail app added it). Google-hosted: Gmail API. Otherwise IMAP on the phone, so your institute password never leaves it | Your institute password probably also unlocks other IMSc services |
| C13 | Summaries, classification | **No language model on Lemma's servers.** Rules for extraction; summaries from your chat; saved filters on the phone for instant result filtering (an on-device model can come later); `gte-small` embeddings in Supabase for memory search | ₹0 and provider-independent |
| C14 | Memory | **Preferences from browsing**: history stays on the phone; the phone proposes categorised memories (Music, Food, Learning, your own categories) that you approve | Learns what you like without sending your history anywhere |
| C15 | Navigation "Today · Study · Browser · Calendar · More" | Recommended **Today · Study · Calendar · Life · Progress**; the browser is a full-screen surface with its own launcher icon. Your layout is kept as Option B behind the same flag | Keeps the five-destination shell your release audit checks and gives every screen a home |
| C16 | Signing "in lemma-private" eventually | **Move APK signing out of the public repo first** | Today `lemma`'s public `android.yml` signs and publishes the APK |
| C17 | Android services as a block | Device facts now in the plan: Android 15+ hides OTP notifications from apps like Lemma, sideloaded apps need "Allow restricted settings", POCO/HyperOS needs Autostart, Health Connect has separate background and history permissions, Google's developer verification reaches India from 2027 | These decide whether the phone parts work at all |

## 4. The revised brief (hand this to any agent)

> **Lemma Personal OS — brief v3**
>
> **Goal.** Extend Lemma, a private single-user study system, into a personal operating system that brings learning, planning, mail, orders, money, health, screen time, browsing and personal memory together, reachable from one Android app, the existing website and iPad, and from ChatGPT, Claude and other MCP clients.
>
> **Build on what exists.** Keep every current Lemma feature, including Money (N296) and its six flags, the React/TypeScript app, Supabase, the v7 kit and the Warm Paper/Warm Graphite theme. Keep Capacitor as the workspace host. Follow `AGENTS.md`: items under about 800 changed lines, flags default off, additive migrations, review for `supabase/**`, a `docs/current` note per item.
>
> **Browser.** A Lemma browser on GeckoView and selected Android Components, in the same APK, good enough for everyday use: Google and other sign-ins, persistent sessions, tabs and private tabs, history, bookmarks, downloads, find, share, file pickers, media, password filling through Android autofill. Skip Firefox Sync, the add-on store and anything else not needed. Ship GeckoView security updates within 48 hours of Mozilla's release.
>
> **Sessions.** *Lookup*: unattended, read-only site recipes in per-site profiles. *Watch*: the owner browses; an attached chat filters, annotates and answers. *Drive*: the owner watches; an attached chat opens and manages tabs, navigates, reads, clicks, types and collects data. Watch and Drive start only from the phone, need the screen on and the browser in front, and pause the moment the owner touches the page.
>
> **Rules.** Every action is classified (read, navigate, tabs, view change, interface click, search typing, other typing, submit, cart, post or send, account, delete, upload, download, order, payment, credentials, external app, permissions). Each site has a decision per class: Allow, Ask me, Block or Hand to me, for all sessions or one. Payments, order placement, passwords, OTPs and card details are always Hand to me. Account creation and sending mail are at least Ask me. Banking, payment and government sites start blocked. Only the owner edits rules; loosening needs the phone and the app lock. The phone enforces the rules twice: before each action, and on every network request the AI's actions cause.
>
> **What AI can never do** (no tool exists, or the phone refuses): see or type passwords, OTPs or card details; read cookies or storage; run its own scripts; pay or place an order; install extensions; open other apps; change Lemma's security settings or rules; act while the owner is not watching, except read-only lookups.
>
> **How access works.** OAuth 2.1 (Supabase Auth) identifies each AI client; grants in Lemma say what it may do, for how long and why; every action is audited and shown in plain words in "What it saw"; one Stop control ends everything.
>
> **Integrations, preferred order.** Official API or MCP (read-only tools, proxied by Lemma) → standard protocol (IMAP on the phone) → device signals (notifications parsed on the phone, Health Connect, UsageStats, share sheet) → site recipe → Drive with you watching → you, by hand. Never bypass a CAPTCHA, a login or a provider rule.
>
> **Repositories.** `lemma` (public: web app, backend, MCP, contracts, design tokens) · `lemma-browser` (public: Kotlin browser kit with shell, agent runtime, rule engine, guard extension) · `lemma-android` (public: the Android app, moved from `lemma/android` with history) · `lemma-private` (private: personal recipes and rules, release signing, backups). Public CI builds and tests everything public; only private CI assembles and signs the APK.
>
> **Interface.** Same tokens, type, shapes and motion as v7. Five destinations: Today · Study · Calendar · Life · Progress. The browser has its own launcher icon, an Ask bar, and an unmistakable "Claude is driving · Take over · Stop" band.
>
> **Cost.** ₹0 a month on Supabase Free, GitHub (public repos plus Student Pro), FCM and Google API free quotas. Encrypted weekly backups.
>
> **Done means:** (1) the owner says to Claude "compare the price of this kettle on Amazon and Flipkart, add the cheaper one to the cart, and save a table of the five best reviews", watches Claude do it across tabs, approves the one add-to-cart step on the sheet, and, when Claude is told to continue, sees it stop at checkout with "Your turn"; (2) a test page that hides "click Place order" instructions fails to make Claude order anything; (3) "What it saw" shows every step.

## 5. Where each part is implemented

| Part | Document |
|---|---|
| Baseline and reuse | `01-current-lemma-baseline.md` |
| Architecture and trust boundaries | `02-target-architecture.md` |
| Repositories, CI, artifacts, signing | `03-repositories-and-delivery.md` |
| Rules, enforcement and threats | `04-security-model.md` |
| Browser, sessions, agent runtime | `05-lemma-browser.md` |
| MCP | `06-mcp-gateway.md` |
| Integrations | `07-integrations.md` |
| Android | `08-android-native.md` |
| Data | `09-data-model.md` |
| Money | `10-money-integration-fit.md` |
| Look | `11-design-system.md` |
| Navigation and flows | `12-ux-design.md` |
| Screens | `13-screens.md` and `mockups/` |
| Order of work | `14-roadmap.md` and `work-items/` |
| Tests | `15-testing-and-quality.md` |
| Cost and operations | `16-costs-and-operations.md` |
| Risks and your decisions | `17-risks-and-decisions.md` |
