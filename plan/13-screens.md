# 13 · Screens

Fifteen key screens, each drawn as an HTML mockup in `mockups/` with Lemma's real v7 tokens and fonts, and rendered in Warm Paper and Warm Graphite (`mockups/png/`). Open `mockups/index.html` to see them all side by side. Website wireframes inside the browser mockups are deliberately plain: no site's branding.

| # | Screen | Where it lives | Mockup |
|---|---|---|---|
| 1 | Today with the Life card | Workspace (React) | `01-today` |
| 2 | Life › Activity | Workspace | `02-life-activity` |
| 3 | Browser: Claude is driving | Browser (native) | `03-browser-driving` |
| 4 | Approve a step | Browser | `04-approval-sheet` |
| 5 | Your turn at checkout | Browser | `05-your-turn` |
| 6 | Let Claude drive (setup) | Browser | `06-drive-setup` |
| 7 | Site rules for one site | Workspace | `07-site-rules` |
| 8 | Connections and security | Workspace | `08-security-centre` |
| 9 | What it saw | Workspace | `09-what-it-saw` |
| 10 | Browser: Claude is watching | Browser | `10-watch` |
| 11 | Ask bar answer | Browser | `11-ask-answer` |
| 12 | Life › Memory | Workspace | `12-memory` |
| 13 | Connect Claude (consent) | Website, opened by the chat | `13-oauth-consent` |
| 14 | Notifications | Android | `14-notifications` |
| 15 | Life › Mail | Workspace | `15-life-mail` |

## 1. Today with the Life card

![Today](mockups/png/01-today-day.png)

- The study next step stays the hero, exactly as today.
- The **AI chip** sits in the header whenever a session runs: "Claude · driving · 23 min". Tapping it opens a sheet with Take over (if in the browser), Stop, and What it saw.
- The **Life card** holds at most four rows (U4): deliveries, the next seminar or deadline (with Add), important mail, last night's sleep. Money's row joins it once both features are released (OS-L11).
- **Hide Life on Today** in Settings gives you a study-only day.

## 2. Life › Activity

![Activity](mockups/png/02-life-activity-day.png)

Grouped by what you need to do: **Needs you** (sign in again, a recipe broke), **On the way**, **From Claude** (collections waiting to be saved), **This week**. Rows use neutral tiles: no brand colours, service names as text.

## 3. Claude is driving

![Driving](mockups/png/03-browser-driving-day.png)

- A thin `trust.ai` edge around the page and a **driving band** above the toolbar: who is driving, your task, minutes left, **Take over**, **Stop**.
- The element Claude is reading or about to use gets a labelled outline drawn by Lemma, not by the site.
- Tabs Claude opened carry a small **C**.
- The status bar shows a blue dot, so you notice a session even in the tab tray.

## 4. Approve a step

![Approval](mockups/png/04-approval-sheet-day.png)

The sheet states the action in a sentence ("Tap **Add to cart**"), the site in mono, a crop of the element, and facts rather than the AI's summary: item, quantity, what will be sent, your task. **Allow once** and **Block** sit side by side; "Allow on this site for this session" is a link; a ring counts down two minutes (then it counts as Block). The buttons ignore taps for 400 ms so a tap meant for the page cannot approve anything.

## 5. Your turn

![Your turn](mockups/png/05-your-turn-day.png)

At orders, payments, passwords and OTPs, Claude stops. The element is outlined in rose, a card says "Your turn: place the order" and why, and the band turns rose. You finish yourself, then **Give back to Claude** or **Stop**. Nothing you type reaches Claude.

## 6. Let Claude drive

![Setup](mockups/png/06-drive-setup-day.png)

Opened by a chat's request or from the browser menu. Your task in your words (prefilled from the request, editable), which chat it came from, a preset (Research, Shopping, Errands, Custom) explained in four lines, length, and the history-search switch (off). **Start** is the only primary action.

## 7. Site rules

![Site rules](mockups/png/07-site-rules-day.png)

One site at a time, with its group ("Commerce group") and how many choices differ from the group. Each action shows its decision as a coloured word chip; tapping one opens a four-way control (Allow · Ask · Block · Your turn). Fixed rows show a lock. Looser choices ask for your fingerprint; on the website and iPad they are disabled with "Change this on your phone".

## 8. Connections and security

![Security](mockups/png/08-security-centre-day.png)

A live session card on top, then Connections (each AI client, what it may read, when it was last used), Rules (Site rules, Blocked for AI, What it saw), This phone (reachable, keys, where rules are signed), and **Stop all AI access**.

## 9. What it saw

![What it saw](mockups/png/09-what-it-saw-day.png)

One card per session, one line per step, each with its decision: Allowed, You allowed, Your turn, Blocked. Filters for day, client and kind. Built from the same audit rows the SQL tests check (U10).

## 10. Claude is watching

![Watch](mockups/png/10-watch-day.png)

You browse; your saved filters hide items before the page is drawn, Claude dims borderline ones and labels the good ones ("Lecture series"). The floating chip "7 hidden · Show" brings everything back. The band is slimmer than Drive's because Claude cannot tap or type here.

## 11. Ask bar answer

![Answer](mockups/png/11-ask-answer-day.png)

With a chat attached, what you type goes to it and the answer rises above the toolbar: Newsreader title, plain body, source chips (including memories it used), Pin, Copy, Dismiss. Without a chat, the same bar opens Claude with your question typed.

## 12. Life › Memory

![Memory](mockups/png/12-memory-day.png)

A proposal from browsing sits on top (Keep · Edit · Not me). Categories are neutral chips with counts; each category has "Chats can read this". Every memory shows where it came from.

## 13. Connect Claude

![Consent](mockups/png/13-oauth-consent-day.png)

Lemma's consent page on the website, opened by Supabase's OAuth server when you add the connector. Standing reads as switches (sensitive ones off), the browser permission explained ("Nothing starts without you on your phone"), and a fixed "Never" line.

## 14. Notifications

![Notifications](mockups/png/14-notifications-day.png)

A Drive request (Choose rules · Not now), a lookup request (Allow 30 min · Allow once · Deny), and the ongoing lookup notification with Stop. On the lock screen, requests hide the client and site until you unlock (your setting).

## 15. Life › Mail

![Mail](mockups/png/15-life-mail-day.png)

The mail index with found seminars and deadlines offering **Add**. A note says what Lemma keeps (sender, subject, a short snippet) and that full emails stay in Gmail or on the phone.

## Screens not drawn (described in `12-ux-design.md`)

Tab tray with Claude's tabs grouped under the task; Ask bar suggestions while typing; blocked toast; "You are driving" band; lookup sites list (Life › Web); collections table view; Set up Life checklist; Settings › Storage.
