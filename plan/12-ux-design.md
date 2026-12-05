# 12 · UX design

## 1. Principles

The v7 principles stay (one thing leads each screen; colour means something; mathematics is the decoration; motion explains; fast with one thumb). The Personal OS adds eight:

1. **Study stays first.** Today's hero is still the study next step. Life is context around it, never above it.
2. **The browser feels like a browser.** No Lemma chrome on pages, no extra taps to browse. AI features appear only when you call them.
3. **Like handing your phone to a friend.** When Claude drives, you see every tap. It works in your tabs, your accounts and at your pace.
4. **You are always faster than the AI.** Touching the page takes over instantly. Stop is one tap from the band.
5. **Rules are yours.** Per site and per session, in plain words, changed only by you. Loosening asks for your phone's lock; tightening never asks.
6. **Ask rarely, ask concretely.** Defaults keep approvals for the few steps that matter (accounts, sending, carts). A sheet shows the exact data, not the AI's summary of it.
7. **Calm by default.** Zepto already tells you your order is out for delivery; Lemma does not repeat it. Life notifications are off by default.
8. **Everything is explainable and progressive.** Every read and step has a "What it saw" line; every import has Undo; nothing asks for a permission until you turn on the feature that needs it.

## 2. Navigation

![Navigation](diagrams/navigation.svg)

### Option A (recommended): Today · Study · Calendar · Life · Progress

| Destination | Inner tabs | What moved |
|---|---|---|
| **Today** | — | gains the Life card and the AI chip |
| **Study** | Review · Paths · Cards · Atlas · Practice | Paths and Review merge (your brief's "Study"); the due count moves to the Study tab and its Review segment |
| **Calendar** | Schedule · Tasks | unchanged; seminars and deliveries appear as chips |
| **Life** | Activity · Mail · Money · Web · Memory | new hub; Money keeps its own screen and route; Web holds collections, lookup sites and "Open browser" |
| **Progress** | Overview · Learning · Time · Life · Log | gains a Life segment (sleep, screen time against study) |

The browser is not a tab. It is a full-screen surface with its own launcher icon (**Lemma Browser**), opened from Life › Web, from Search ("Go to zepto.com"), from links, and from a chat's Drive request. Settings gains **Connections and security** (with **Site rules**), **Integrations** and **Devices**.

Why A: the release audit expects exactly five main links; a "More" tab becomes a drawer nobody opens; on the website and iPad a Browser tab would be empty, because the browser lives on the phone; and Review is still one tap from Today's hero.

### Option B (your original): Today · Study · Browser · Calendar · More

Kept behind the same `osNav` flag so you can try both (decision D2). On the website and iPad, "Browser" shows collections, recent AI activity and "Open on phone". "More" holds Progress, Life, Memory, Notebook, Files, Integrations and Security.

### Where every item from your brief's sidebar lives (Option A)

| Your sidebar | Home |
|---|---|
| Study | Study hub |
| Browser | Lemma Browser launcher icon; Life › Web; Search |
| Calendar | Calendar hub |
| Mail | Life › Mail |
| Atlas | Study › Atlas |
| Notebook | Study › Pad (the existing full-page Pad) |
| Memory | Life › Memory |
| Files | Study › path sources; browser downloads; Search finds both |
| Activity | Life › Activity |
| Progress | Progress hub |
| Integrations | Settings › Integrations |
| Security | Settings › Connections and security, the header AI chip, the driving band |

### Sizes

Same breakpoints as v7: phone dock under 700 px; 72 px rail from 700 px; 248 px side rail with a Library group from 1100 px (Library gains Activity, Mail, Memory, Web and Security).

## 3. Browsing with Claude

### F1 · Claude drives, started from the chat

1. In a "Lemma Drive" project in Claude you write: "Compare this kettle on Amazon and Flipkart, add the cheaper one to the cart, and save the five best reviews."
2. Claude calls `access(request, drive)`. Your phone: **Claude wants to drive your browser** · "Compare this kettle…" · **Choose rules** / Not now.
3. The setup sheet opens over the browser: task prefilled, preset **Shopping** (Research plus cart on Ask; orders, payments and passwords are your turn), 30 min. Tap **Start**.
4. The driving band appears: "Claude is driving · Compare this kettle… · 30 min · Take over · Stop". Claude opens two tabs (each marked with a small C), searches, reads results, switches tabs. You watch.
5. Claude taps **Add to cart** on Flipkart → the approval sheet: "Claude wants to tap Add to cart · flipkart.com · Prestige PKOSS 1.5 L, qty 1" → **Allow once**.
6. Claude collects the five reviews into a collection "Kettle reviews" and says in the answer panel: "Flipkart is ₹220 cheaper; it's in your cart."
7. If Claude taps **Proceed to checkout**, it stops: "Your turn: place the order". You decide.

### F2 · Claude drives, started from the phone

Browser menu › **Let Claude drive** → setup sheet (type the task, pick a preset) → **Start** → the band shows "Waiting for a chat" with **Open Claude** (opens Claude with "Drive my Lemma browser · K7P-2QX" already typed) and **Copy**. When the chat attaches, the band changes to "Claude is driving".

### F3 · Approve or block a step

The sheet names the action and the site, shows a crop of the element and, for forms, every field that will be sent (passwords and card numbers masked). **Allow once** is the primary button; **Block** sits beside it; a link offers "Allow on this site for this session" (not offered for sending or creating accounts). A sheet left alone for 2 minutes counts as Block, and Claude is told.

### F4 · Your turn, then give back

At a sign-in, checkout, payment or OTP field, Claude stops and the element is outlined in rose: "Your turn: enter your password". You type; nothing you type is sent to Claude. Tap **Give back to Claude** when done, or **Stop**.

### F5 · Take over

Touch the page at any moment. Claude pauses before its next step and the band reads "You are driving · Give back · Stop". Leaving the browser or locking the phone does the same.

### F6 · Change rules

- **From the blocked toast:** "Blocked by your rule · cart on amazon.in" › Change → the site's rules with `cart` highlighted.
- **For this session only:** band › ⋮ › Rules for this session → for example "Block everything on instagram.com" → applies at once, no prompt.
- **For good:** Settings › Connections and security › Site rules → search a site or group → set each action to Allow, Ask, Block or Your turn. Looser choices ask for your fingerprint; on the website and iPad they say "Change this on your phone". Fixed rows (payments, passwords, other apps) show a lock.

### F7 · Ask bar

Type in the address bar. Sites appear as usual; the top suggestion is **Ask Claude: "best lo-fi playlists for focus"**.

- With a chat attached (Watch or Drive), your question goes to it and the answer rises in the panel above the toolbar, with sources as chips.
- Without one, Lemma opens Claude with your question already typed. Pick this behaviour (Claude, ChatGPT, or the optional paid in-browser mode, D16) in Browser settings.

### F8 · Watch while you browse

Browser menu › **Watch with Claude** → attach a chat → "Claude is watching". On YouTube you search "linear algebra lectures"; your saved filters hide Shorts at once; Claude dims clickbait and highlights two lecture series; a chip says "7 hidden · Show". Claude never taps or types in Watch.

## 4. Life flows

### F9 · Set up Life (once, at your pace)

Settings › Connections and security › **Set up Life** shows a checklist; every row is optional and explains what it needs before asking.

| Step | What you do | What Lemma asks for |
|---|---|---|
| Browser | Make Lemma Browser your default (optional); sign in to your accounts as usual | Nothing extra |
| Site rules | Review the starting groups (Blocked for AI, Commerce, Mail, Social and media) | Your fingerprint to save looser changes |
| Order updates | Turn on, pick apps (Zepto, Blinkit, Swiggy, Zomato, Amazon, Flipkart) | Notification access; the restricted-settings guide on Android 13+ |
| Gmail | Sign in with Google | `gmail.readonly` (one "unverified app" screen) |
| IMSc mail | Follow the discovery result: Google sign-in or IMAP | Host and username; password typed into a native field |
| Lookup sites (optional) | Connect Zepto, Amazon, … for lookups when your phone is in your pocket | You sign in inside that site's lookup profile |
| Health | Turn on sleep, steps, exercise | Health Connect permissions |
| Screen time | Turn on, pick apps to track | Usage access |
| Memories from browsing | Turn on, pick categories | Nothing; it runs on the phone |
| AI connections | Add Lemma Life to Claude or ChatGPT | OAuth sign-in and the consent page |
| Phone reliability (POCO) | Autostart on, battery "No restrictions" | Two system screens, then a test ping |

### F10 · Connect Claude or ChatGPT

1. In Claude (or ChatGPT developer mode) add a custom connector with `https://<project>.supabase.co/functions/v1/mcp/life`.
2. The client opens Lemma's sign-in, then **/oauth/consent**: "Claude wants to connect to Lemma Life".
3. Choose what it may always read: activity, mail index, memories, collections (on by default), mail bodies (off), health and screen time (off), and "Can be attached to browser sessions you start" (on; nothing starts without you).
4. Allow → back in Claude. The guide then suggests a "Lemma Drive" project with only Lemma connectors on.

### F11 · A chat looks something up while your phone is in your pocket

1. You ask Claude: "Is my Amazon order out for delivery, and what does Amul milk cost on Zepto?"
2. Claude calls `lookup`. Your phone: **Claude wants to read** · Amazon orders (status only) · Zepto (search products and prices) · *Never: buy, pay, sign in or change anything* · 30 min · **Allow** / Deny.
3. You tap Allow. The ongoing notification shows "Claude can read Amazon, Zepto · 30 min · Stop".
4. Claude retries and answers. If the phone is locked and off-screen reading is not available, the notification says "Unlock to let Claude read" and the chat waits.

### F12 · Memories

- **From chats:** a chat proposes "You prefer study blocks after 20:00" → Inbox shows it with its evidence → Keep, Edit or Not me.
- **From browsing:** once a week the phone proposes "Music · lo-fi and Arijit Singh · seen in 14 videos this week" → Keep, Edit, Not me, or "Don't learn music from my browsing".
- Life › Memory groups memories by category; each category has "Chats can read this" on or off.

### F13 · A seminar mail becomes a calendar block

The mail index extracts "Seminar · Thu 16:00 · Room 327 · Algebraic topology". Today's Life card shows it; the Inbox has "Add to Calendar (busy)". Approve → a busy block appears and study suggestions avoid it.

### F14 · A delivery on Today

Zepto's "arriving in 12 min" notification becomes an activity item. Today's Life card shows "Zepto · arriving ~18:20". When delivered, it leaves Today and stays in Activity for a week.

### F15 · Capture from the iPad

Share sheet → **Send to Lemma** (Shortcut) → Thought, Link or File → the Inbox, with Undo.

### F16 · Stop everything

From the band: **Stop**. From the header chip: chip → sheet → **Stop**. From the notification: **Stop**. Anywhere else: Settings › Connections and security › **Stop all AI access** → app lock → "Everything is off ∎". From the iPad: the same control, plus **Revoke this phone**.

### F17 · When something goes wrong

| Situation | What you see | Action |
|---|---|---|
| Phone offline | Chat: "The owner's phone is offline." Security centre: "Phone last seen 2 h ago" | None needed; database reads still work |
| Chat goes quiet in Drive | Band: "Waiting for Claude" after 60 s; session ends after 10 min | Attach another chat or Stop |
| Page changed under Claude | Claude gets `stale_ref` and takes a new snapshot | None |
| Lookup site signed out | Activity "Needs you": "Zepto needs you to sign in again" | Tap → opens the site in its lookup profile |
| Recipe broken | "Zepto lookups paused: the page changed" | Wait for a recipe update, or use Drive |
| CAPTCHA | Drive: "Your turn: the site wants a check" · Lookup: "Zepto asked for a check Lemma will not solve" | Do it yourself |
| Unusual activity | "Unusual AI activity: Claude paused" (many steps, repeated blocks) | Review in What it saw; give back or Stop |

## 5. Notifications

| Channel | Default | Importance | Content |
|---|---|---|---|
| AI requests | on | high | Lookup requests (Allow 30 min, Allow once, Deny) and Drive requests (Choose rules, Not now) |
| AI session | on | low, ongoing | Lookup window: who can read what, time left, Stop |
| Browser | on | low | Downloads, media playback |
| Life updates | **off** | default | Seminars and deadlines you opted into; never deliveries unless you ask |
| Existing (Focus, Review, Study blocks, Money) | unchanged | | |

Lock screen: requests show "Lemma · An AI asks for access" without the client or site until unlocked (your setting).

## 6. Privacy in the interface

- Money amounts stay blurred on open (Money's setting); the Life card's Money row follows it.
- **Hide Life on Today** for days you want a study-only screen.
- Private fields (mail bodies, health detail) show a small lock; tapping explains which connections can read them.
- Screenshots of the Security centre, site rules and approval sheets are blocked (`FLAG_SECURE`). The browser itself is not, so you can screenshot pages as usual.
- Private tabs are never visible to Claude, never in history, never used for memories.

## 7. Measurable goals

| ID | Goal | Target | Checked by |
|---|---|---|---|
| U1 | Approve a request or a step | 1 tap on the sheet; ≤ 2 from a notification (plus unlock if set) | Instrumentation test |
| U2 | Stop everything | 1 tap from the band; ≤ 2 from any workspace screen | e2e + geometry test |
| U3 | Today stays fast | Still ≤ 3 API requests and ≤ 1,500 DOM nodes with Life on | Existing ST-0 budgets |
| U4 | Life card | ≤ 4 rows, no row taller than 64 px | e2e |
| U5 | Take over | No AI step starts after your touch; band changes within 100 ms | Instrumentation test |
| U6 | Kettle scenario (F1) | Done in ≤ 4 min on the POCO with one approval | Device run, recorded |
| U7 | Saved filters in Watch | Applied before the results are drawn; no flash of hidden items | Instrumentation test with a fixture results page |
| U8 | Lookup answer time | ≤ 20 s at the median after approval | Device log |
| U9 | Nothing raw leaves the phone | 0 raw notification or mail texts and 0 history rows in uploads | Outbox schema test |
| U10 | Every read and step explained | 100 % of `lookup`, `life_get` and `browser_act` calls have "What it saw" lines | SQL test |
