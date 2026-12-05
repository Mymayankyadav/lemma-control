# 04 · Security model

> **Amended 5 Dec 2026 (D21–D23):** `18-browser-use-v2-and-reader.md` §A1 replaces invariants I1 and I2 and the `order`, `payment`, `credentials`, `send`, `account` and `delete` rows below, and adds I11–I13. Claude still never pays and never sees a secret; Lemma fills codes and passwords after your passkey, and orders, sends and deletes need a passkey approval.

You want Claude to drive the browser while you watch, with limits you set per site and per session that the chat cannot get around. This document turns that into code paths and tests.

## 1. Invariants (each has a test that fails if it breaks)

| ID | Invariant | Enforced where | Test |
|---|---|---|---|
| I1 | The AI never pays and never places an order (including cash on delivery) | Classes `payment` and `order` are fixed to **Hand to me**; payment gateways and `upi:` intents are blocked at the network and intent layers while the AI is in control | Fixture checkout flows; payment-gateway request fixtures; `upi://` link fixture |
| I2 | The AI never sees or types passwords, OTPs, PINs or card details | Class `credentials` fixed to Hand to me; snapshots and screenshots redact those fields; `type` into them is refused; extensions have no `cookies` permission; Android 15+ already hides OTP notifications from apps like Lemma | Fixture sign-in and card forms; snapshot redaction test |
| I3 | Only you change rules, and only you can loosen them on the phone | No MCP tool writes rules; RLS refuses OAuth-client tokens on rule tables; the phone accepts a looser rule only if it was made on the phone behind the app lock | SQL test; Kotlin rule-merge test (server sends looser rule → ignored) |
| I4 | Watch and Drive happen only while you watch | They start only from the phone, need the screen on and the browser in front, and pause on your first touch or when you leave the browser | Instrumentation test (background → paused; touch → paused) |
| I5 | Every action passes the rule engine before it happens and the network guard after | Agent runtime classifies and decides; built-in extension holds or blocks resulting requests | Fixture pages where a "harmless" button posts data |
| I6 | Unattended access is read-only | Lookup sessions can only run recipes (open, wait, extract, follow a returned link) and the guard allows only reads | Recipe fixtures with state-changing links |
| I7 | Every action is audited before the chat gets its result | Result upload and audit row share one transaction | SQL test |
| I8 | One Stop ends everything within seconds | `life_stop_all()` + policy epoch + FCM `stop` | End-to-end drill |
| I9 | Lemma's servers never hold your institute password | IMAP runs on the phone (if IMSc is not Google-hosted) | Schema and code search in CI |
| I10 | The AI cannot run its own script in a page | No tool accepts code; recipes are data; the agent's built-in extension runs only shipped scripts | Contract test on tool schemas |

## 2. Three kinds of session

| | **Lookup** | **Watch** | **Drive** |
|---|---|---|---|
| Who starts it | A chat asks; you approve on the phone (or arm it in advance) | You, on the phone | You, on the phone |
| Are you watching? | No (phone may be in your pocket) | Yes, you are browsing | Yes, you are watching the AI browse |
| Browser profile | Per-site lookup profile (`ai:zepto`, …) | Your own browsing | Your own browsing |
| What the chat can do | Run a site recipe: open, wait, extract, follow a returned link | Read the pages you open; hide, dim, highlight or reorder items; answer in the browser panel | Everything Watch can, plus open, switch and close tabs, navigate, click, type, scroll, select, download, collect data into Lemma, all subject to rules |
| Time box | 15 / 30 / 60 min | Until you stop (session ends after 10 min without a check from the chat) | 15 / 30 / 60 min, renewable from the phone |
| Pauses when | Policy epoch changes | You leave the browser | You touch the page, leave the browser, lock the phone, or a Hand-to-me step comes up |

## 3. Action classes and default decisions

Every step the AI asks for is put into one class before anything happens. **Hand to me** means the AI stops, the step is highlighted, and you finish it yourself; you can then give control back.

| Class | Examples | Default | You can set |
|---|---|---|---|
| `read` | Snapshot, scroll, read text, look at a screenshot | Allow | Block |
| `navigate` | Follow a link, back, forward, open a URL on a site in the session's scope | Allow | Ask · Block |
| `navigate.outside` | Open a site outside the session's scope | Ask | Allow · Block |
| `tabs` | Open, switch, close, group tabs | Allow | Ask · Block |
| `view` | Hide, dim, highlight or reorder items on the page (local only, nothing is sent) | Allow | Block |
| `ui` | Buttons that only change the view: filters, sort, "show more", play, expand, next page | Allow | Ask · Block |
| `type.search` | Type into a search field | Allow | Ask · Block |
| `type.other` | Type into any other ordinary field | Ask | Allow · Block |
| `submit` | Submit a form, or any click that causes a request the site's safe list does not cover | Ask | Allow (per site) · Block |
| `cart` | Add to or remove from cart, wishlist, saved for later | Ask | Allow · Block |
| `post` | Comment, review, like, subscribe, follow, share | Ask | Allow (per site) · Block |
| `send` | Send an email or message | Ask | Block |
| `account.create` | Sign up, create an account | Ask | Block |
| `account.change` | Change profile, address, settings, password, linked accounts | Block | Ask |
| `delete` | Delete, cancel, unsubscribe, remove | Ask | Block |
| `upload` | Upload a file | Block | Ask |
| `download` | Download a file | Ask | Allow · Block |
| `order` | Place order (including cash on delivery), book, reserve, confirm purchase | **Hand to me** | Block |
| `payment` | Payment pages and fields, UPI, cards, net banking, wallets, payment gateways | **Hand to me (fixed)** | — |
| `credentials` | Passwords, OTPs, PINs, CVV, card numbers, "Sign in" submit with a password field | **Hand to me (fixed)** | — |
| `external` | Open another app (`upi:`, `intent:`, `tel:`, `sms:`, `mailto:`), install anything | **Block (fixed)** | — |
| `permissions` | Camera, microphone, location, notifications, clipboard prompts | **Denied for the AI (fixed)**; you can grant them yourself | — |
| `storage` | Cookies, site storage, developer tools, running script | **Block (fixed)**; no tool exists | — |

`send` and `account.create` can never be set to Allow, so they always need your approval.

### Site groups (starting rules you can edit)

| Group | Sites (editable list) | Starting rules |
|---|---|---|
| **Blocked for AI** | Banks, UPI and wallet web apps, payment gateways, government ID and tax sites, password managers | `navigate` = Block: the AI cannot even open them |
| **Commerce** | Amazon, Flipkart, Zepto, Blinkit, Swiggy, Zomato | `cart` Ask, `order` Hand to me, `account.change` Block |
| **Mail** | Gmail, Outlook, IMSc webmail | `read` Allow, `send` Ask, `delete` Block |
| **Social and media** | YouTube, Instagram, X, Reddit | `post` Ask, `view` Allow |
| **Everything else** | — | The class defaults above |

### Presets when you start a Drive session

- **Research:** read, navigate, tabs, view, ui, search typing and collect only; everything else Block for this session.
- **Shopping:** Research plus `cart` Ask; `order` and `payment` Hand to me.
- **Errands:** the site rules as they are.
- **Custom:** pick per class for this session.

A session override can only make a site rule **stricter**, except when you loosen it on the phone behind the app lock.

## 4. How the phone decides

```
chat: browser_act([{click: "e42"}])
  └─ phone runtime
     1. validate: session active, tab belongs to session, element ref e42 exists in the latest snapshot
     2. classify: element role and name, form contents, field types, URL and path, site group,
        known checkout/payment markers, button words in English and Hindi ("Place order", "Pay",
        "ऑर्डर करें", "भुगतान") → class
     3. decide: session override > site rule > class default; the strictest applicable wins
        Allow → 4 · Ask → approval sheet (step waits) · Block → refused · Hand to me → pause, highlight
     4. execute as a real touch or real typing (trusted input, not script events)
     5. network guard watches the next 3 s of requests caused by this step:
        non-GET not on the site's safe list → held → Ask (or Block per rules)
        payment gateway host, upi: intent → blocked, session paused
     6. post-check: did the page become a payment, sign-in or order-review page? → Hand to me
     7. snapshot (sensitive fields redacted) → audit row → result to the chat
```

The rule engine is in `lemma-browser/policy` (pure Kotlin, table-driven tests); classification signals come from the built-in extension (DOM roles, `autocomplete` and `type` attributes, form action, ARIA names). Text on the page cannot change a class downward: a button labelled "Continue" inside a checkout form is still `order` because of where it is, not what it says.

## 5. The network guard while the AI is in control

- Runs in the built-in extension with blocking `webRequest`; held requests wait for the app's decision over native messaging.
- Each site has a **safe list** of request patterns that do not change anything (search endpoints that use POST, analytics, media segments). Unknown non-GET requests are held.
- **Payment gateways** (Razorpay, PayU, Cashfree, Juspay, BillDesk, CCAvenue, Paytm, PhonePe, Stripe, PayPal and similar, editable) are blocked outright while the AI is in control, whatever the site rule says.
- Requests that come from your own touches are never held: the AI is paused whenever you touch the page.

## 6. Approvals, hand-over and taking over

**Ask me** shows a sheet over the browser: "Claude wants to tap **Create account** on example.com". It includes a crop of the element, and for submissions the exact fields that will be sent, with sensitive ones masked. Your choices: **Allow once**, **Allow on this site for this session**, **Block** (or **Always block on this site**). There is no "always allow" for `send` and `account.create`. A sheet left for 2 minutes counts as Block.

**Hand to me** pauses the AI and highlights the step ("Your turn: enter your password", "Your turn: place the order"). Your typing is never sent to the AI; snapshots show the field as filled but masked. When you are done, tap **Give back to Claude**.

**Take over:** touching the page pauses the AI instantly ("You are driving"). The band offers **Give back** and **Stop**.

## 7. Prompt injection when the AI can click

Driving is where page text is most dangerous, because a page can tell the model to do things. The model is not trusted to resist; the design limits what a hijacked model can achieve:

| Risk | Limit |
|---|---|
| A page says "click Place order" | `order` is Hand to me; checkout requests and gateways are blocked |
| A page asks for your password or OTP | `credentials` is Hand to me; the AI cannot type or read those fields |
| A page tells the model to send your data somewhere | Typing into non-search fields is Ask; submissions are Ask; outside sites are Ask; you see the exact data on the sheet |
| A page tells the model to mail someone | `send` is always Ask and shows recipients, subject and body |
| A page tells the model to change account settings | `account.change` starts Blocked |
| A page tells the model to use the chat's other tools (send a Gmail, post on Slack) | Outside Lemma's reach: use a chat or project with only the Lemma connectors on, and set other connectors' write tools to "ask" |
| Approval fatigue | Sensible defaults keep Ask prompts rare; sheets show concrete data, not a summary written by the AI |

The band always shows the task you gave ("Compare kettle prices"), so drift is visible.

## 8. Unattended lookups (unchanged in spirit)

Lookups run with nobody watching, so they stay narrow: site recipes (allowed URL templates, argument rules, fields to extract), a `follow` limited to links the extractor returned, per-site lookup profiles separate from your own browsing, and a guard that allows only reads. A lookup can never click, type or submit.

## 9. Data classes

| Class | Examples | In the cloud? | Reaches an AI client? |
|---|---|---|---|
| **S0 secret** | Passwords, OTPs, cookies, refresh tokens, IMAP password, signing keys | Tokens only, in Vault | Never |
| **S1 private** | Full mail bodies, raw notification text, browsing history, health records, exact balances, addresses | Only what you import or approve | Only inside a session you started, or with a scope that names it |
| **S2 personal** | Activity, mail index, approved memories, collections, study, Money summaries | Yes | With the matching scope |
| **S3 public** | Public pages, arXiv, YouTube metadata | Cached briefly | Yes |

Browsing history stays on the phone. Memories derived from it (for example "Music: lo-fi, Arijit Singh") reach the cloud only after you approve them.

## 10. Your original permission table, mapped

| Operation | Now |
|---|---|
| Search public websites, read authorised pages, compare prices, read menus, track orders, read authorised mail, academic information | Allowed (Lookup recipes, or Drive and Watch within site rules) |
| Import approved information into Lemma | `propose` or `collect`, approved in the Inbox |
| Place orders including COD | **Hand to me**: the AI prepares, you place |
| Make payments | **Hand to me (fixed)** |
| Passwords, OTPs, authentication cookies | **Hand to me / no access (fixed)** |
| Send emails | **Ask me** every time, with a preview |
| Submit external forms | **Ask me** (or Allow per site, or Block) |
| Change account settings | **Blocked** by default; Ask if you choose |
| Delete external account data | **Ask me** or Block |
| Upload personal documents | **Blocked** by default; Ask if you choose |
| Arbitrary JavaScript | **No tool** |
| Unrestricted external data sharing | Ask for typing, submissions and outside sites; payments and secrets never |
| Modify security policies | **Owner only**; loosening only on the phone with the app lock |

## 11. Stop and recovery

- **Stop all AI access** (Security centre, the browser band, the session notification, `access(stop)`): revokes grants and sessions, cancels queued commands, bumps the policy epoch, sends FCM `stop`, pauses Drive and Watch. Target under 5 s.
- **Revoke an AI client**, **revoke this phone**, **forget a lookup site**: as in `06-mcp-gateway.md`.
- **Unusual activity** (a new client, more than 60 actions in 5 minutes, repeated blocked steps) pauses the session and tells you why.

## 12. Where secrets live

| Secret | Location |
|---|---|
| APK release and canary keys | `lemma-private` environment secrets, or your PC (D10); two offline copies |
| Supabase service role, deploy token | `lemma` repository secrets (existing) |
| FCM service account | Supabase function secret (existing) |
| Gmail, YouTube, GitHub tokens | Supabase Vault |
| IMAP password (if used) | Android Keystore-encrypted storage on the phone |
| Website passwords | Your password manager through Android autofill; never Lemma |
| Capture tokens (Shortcuts) | Hash in the database; token on the iPad |
| Backup key (`age`) | Your password manager and one offline copy |

## 13. What remains risky

- **Classification can miss.** An unusual site may hide a state-changing action behind an innocent button. The network guard is the backstop; unknown POSTs are held, not allowed.
- **Your approvals are the last line.** The sheet shows raw field data so you approve facts, not the model's description.
- **The chat client is outside Lemma.** Use a dedicated chat with only Lemma connectors for Drive sessions.
- **GeckoView zero-days.** Mitigated by the 48-hour update rule, Gecko's content-process sandbox, fewer enabled features, and no payment methods saved in sites the AI uses.
- **A stolen, unlocked phone** defeats any on-device rule. Keep a screen lock and the app lock on.
