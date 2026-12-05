# 05 · Lemma Browser

## 1. The decision and what it means for you

**Lemma's browser runs on GeckoView, Firefox's engine, with selected Mozilla Android Components, inside the one Lemma APK** (decision D1). On 1 Dec we checked the three things that matter most to you:

- **Sign-ins work.** Google, Microsoft, Amazon, OTP logins and "Continue with Google" behave as in Firefox, because GeckoView presents itself to sites as Firefox for Android. Two conditions: keep the standard Firefox identity (Google refuses browsers that look altered), and handle pop-up windows, which some "Continue with Google" buttons open.
- **You stay signed in.** GeckoView keeps cookies itself, so logins survive restarts and updates until the site expires them or you clear app data.
- **The app has full control**, so Lemma can give a chat as much or as little control as your rules allow.

**The one known gap is passkeys.** GeckoView supports them through Google Play services, but passkey providers check Google's list of privileged browser apps; Firefox is on it, a personal app is not unless Google accepts it through its registration form. Use password plus OTP or 2-step on sites where you would otherwise use a passkey. Lemma's own Google sign-in keeps using the Custom Tab it uses today.

**Fallback:** if missing Firefox features ever matter more than upkeep, the agent runtime, rule engine and guard (all GeckoView-level code) can move into a Fenix fork later. Nothing in this plan locks you out of that.

## 2. Everyday browsing: what is built, what is skipped

| Feature | How | Phase |
|---|---|---|
| Tabs, private tabs, tab tray | Android Components `browser-state`, `feature-tabs`, `browser-tabstray` | 4 |
| Address bar with history and bookmark suggestions | `browser-toolbar`, `feature-awesomebar`; Ask bar (§7) | 4 |
| Sign-ins, pop-up windows, `window.close()` | GeckoView `ContentDelegate` new-window handling through `feature-tabs` | 4 |
| Persistent sessions | GeckoView cookie and storage persistence | 4 |
| History, bookmarks | Room database on the phone (Firefox's Places needs large extra libraries) | 4 |
| Password filling | GeckoView `Autocomplete.StorageDelegate` handing filling to Android autofill (Google Password Manager, Bitwarden); Lemma stores no passwords | 4 |
| Downloads | `feature-downloads` to the Downloads folder | 4 |
| File and camera pickers, date and colour pickers, HTTP auth dialogs | `feature-prompts` | 4 |
| Media: background audio, media notification, full-screen video, picture-in-picture | `feature-media` | 4 |
| Find in page, share, desktop site, reload, zoom | `feature-findinpage`, `feature-share`, our menu | 4 |
| Links to apps (YouTube app, maps) | `feature-app-links`, asks you first; blocked for the AI | 4 |
| PDF viewing | Gecko's built-in viewer where available, otherwise hand to Android's viewer; "Save to Lemma sources" | 4 |
| Tracking protection | Standard for your browsing (fewer broken logins), Strict for lookup profiles | 4 |
| Reader view | `feature-readerview` | later |
| Translations | skipped at first | — |
| **Firefox Sync** | **skipped** (Lemma can sync bookmarks through Supabase if you want) | — |
| **Add-on store** | **skipped**: only Lemma's built-in extensions; less to attack | — |
| **Website push notifications** | **skipped** (needs Mozilla's push service) | — |
| **Passkeys** | gap (§1) | — |

## 3. Profiles

| Profile | `contextId` | Used by | AI |
|---|---|---|---|
| Your browsing | `personal` | You, every day | Watch and Drive sessions you start, under site rules |
| Private tabs | private mode | You | Never |
| Lookup profiles | `ai:<site>` (`ai:zepto`, `ai:amazon-in`, …) | Unattended lookups | Recipes only |
| Public reading | `ai:public` | Lookups of public pages | Recipes only; cleared after each session |

Connecting a lookup profile: Life › Web › Connect a site → the site opens in its own profile with the band "Connecting Zepto · AI is off" → you sign in yourself → Lemma checks it can see your account name. The checklist asks you to remove saved cards and UPI from accounts the AI uses.

## 4. Updates and hardening

- **48-hour rule for security releases.** Renovate in `lemma-browser` checks GeckoView and Android Components daily; a Mozilla security advisory naming GeckoView opens a priority PR. CI runs the full suite, canary gets it the same night, and the private release follows within 48 hours, or with the next weekly release for non-security bumps.
- **Less code switched on:** no add-on installs, no remote debugging or `about:config` in release builds, no website push, no Sync, no telemetry.
- **Gecko's own defences** stay on: content processes are separate and sandboxed, Safe Browsing, HTTPS-first.
- **No saved cards** in sites the AI can drive (checklist in Security centre).

## 5. The agent runtime (Watch and Drive)

### 5.1 What the chat sees: a page map

`browser_read(snapshot)` returns a compact map of the current tab, built by the built-in extension and sanitised on the phone:

```text
tab t2 · www.flipkart.com/search?q=electric+kettle · "Electric Kettle – Buy online"
[e3] searchbox "Search for products" value="electric kettle"
[e7] button "Sort by: Relevance"
[e12] link "Prestige PKOSS 1.5 L Electric Kettle" — ₹849 — 4.2★ (12,311)
[e13] button "Add to cart" (cart)
[e18] link "Pigeon Amaze Plus 1.5 L" — ₹629 — 4.1★ (88,904)
…  32 more results · [e90] button "Next page"
[e95] textbox (password) ••••••  ← masked, hand-over only
untrusted: true · hidden_text_removed: 3
```

Element refs (`e12`) are stable for that snapshot; each element carries its role, name, state and, where known, its action class. A downscaled screenshot (sensitive regions blurred) is optional for models that need layout. Snapshots are capped (about 6,000 tokens) and can be scoped to the viewport, the whole page, or one element's subtree.

### 5.2 What the chat can ask for

`browser_act` takes up to five steps; the phone runs them in order and stops at the first one that needs you.

| Step | Example | Class (default rule) |
|---|---|---|
| `navigate` | `{navigate: "https://www.amazon.in/s?k=kettle"}` | navigate / navigate.outside |
| `back`, `forward`, `reload` | | navigate |
| `tab_open`, `tab_switch`, `tab_close` | `{tab_open: "https://www.flipkart.com"}` | tabs |
| `click` | `{click: "e7"}` | depends on the element (ui, submit, cart, order …) |
| `type` | `{type: "e3", text: "electric kettle", submit: true}` | type.search / type.other |
| `select`, `check` | dropdowns, checkboxes | ui or type.other |
| `scroll` | `{scroll: "down"}` | read |
| `hide`, `dim`, `highlight`, `reorder` | `{hide: ["e18", "e21"]}` | view |
| `download` | `{download: "e40"}` | download |
| `collect` | `{collect: {fields: ["name", "price_inr", "rating"], from: "results", to: "Kettles"}}` | read (writes a Lemma collection) |
| `say` | `{say: "Prestige is ₹220 cheaper on Flipkart."}` | — (shows in the browser panel) |

Clicks and typing are performed as **real touches and real key input** through GeckoView, not as script events, so sites behave as they do for you and nothing is faked.

### 5.3 Tabs

The chat sees all tabs in the session (`browser_read(tabs)`), can open several and switch between them, and works in the tab you are looking at. GeckoView keeps fully active only sessions attached to a view, so background tabs may load slowly; the runtime brings a tab to the front before acting in it, and you see the switch. A Drive session can hold up to 8 tabs; tabs it opened carry a small "C" badge in the tray.

### 5.4 Pace

Each step goes chat → Lemma → your phone → back, so expect a step every few seconds (more when the model is thinking). Batching up to five steps per call and compact page maps keep it moving.

## 6. Watch: help while you browse

You start Watch from the browser menu and attach a chat. While you browse:

- each results page you open (YouTube, Amazon, Google) is sent to the chat as a list of items (title, channel or seller, length or price);
- the chat answers with `hide`, `dim`, `highlight` or `reorder`, and the page updates with a "7 hidden · Show" chip;
- the chat never clicks or types in Watch.

So results do not flash, the phone first applies your saved rules instantly (for example "hide Shorts", "prefer lecture channels"); the chat then refines borderline items and can propose new rules as memories, so filtering improves even when no chat is attached.

## 7. The Ask bar

The address bar has two modes. A URL or site name opens it. Anything else goes to **Ask**:

- **A chat is attached (Watch or Drive):** your text is delivered to it as an instruction; its answer appears in a panel above the toolbar, and in Drive it may act on it.
- **No chat attached:** Lemma opens Claude or ChatGPT with your question already typed (Claude's `q` link parameter prefills the prompt; ChatGPT accepts `?hints=search&q=`). Free, but the answer lives in the chat app.
- **Optional paid mode (decision D16):** Lemma calls the Claude API with web search and shows the answer in the browser; a monthly spending cap in Settings.

## 8. Lookups: unattended and read-only

Unchanged from the first draft: a recipe per site (allowed URL templates, argument rules, fields to extract), run in that site's lookup profile, with the guard allowing only reads.

```yaml
id: zepto.search
version: 3
site: zepto
origin: https://www.zepto.com
profile: ai:zepto
actions:
  search:
    url: "https://www.zepto.com/search?query={q}"
    args: {q: {type: string, maxLength: 60, pattern: "^[\\p{L}\\p{N} .,'&()%-]+$"}}
    ready: {selector: "[data-testid=product-card]", timeoutMs: 12000}
    extract:
      list: "[data-testid=product-card]"
      max: 20
      fields:
        name:      {selector: "[data-testid=product-card-name]", type: text, maxLength: 120}
        price_inr: {selector: "[data-testid=product-card-price]", type: money_inr}
        in_stock:  {selector: "[data-testid=add-btn]", type: present}
        link:      {selector: "a", type: link, followable: true}
followPaths: ["/pn/"]
readOnlyXhr: [{method: POST, path: "^/api/v\\d+/search"}]
rate: {perSession: 10, perDay: 60, minIntervalMs: 3000}
```

(Selectors are illustrative; real recipes live in `lemma-private` with fixtures recorded from the live sites.)

**Running with the screen off:** GeckoView keeps fully alive only sessions attached to a view. Lookups therefore try an off-screen display first (spike B1), then a small visible sheet when the phone is in use, then "Unlock to let Claude read" as the last resort. Watch and Drive do not have this problem: you are looking at the screen.

## 9. The built-in extension

One built-in extension, installed by the app and talking to it through native messaging, does three jobs:

1. **Page maps:** reads the DOM (roles, names, states, `autocomplete` and `type` attributes, form actions), marks sensitive fields, removes hidden and off-screen text and zero-width characters, and returns the map.
2. **View changes:** applies `hide`, `dim`, `highlight`, `reorder` locally.
3. **Network guard:** holds requests that could change something while the AI is in control, blocks payment gateways, enforces the safe lists, and reports every decision for the audit (`04-security-model.md` §5).

The app's native delegates (navigation, permissions, prompts, downloads, external intents) enforce the same rules a second time, so a bug in one layer alone does not open a hole.

## 10. History, bookmarks and memories from browsing

- History and bookmarks live in a Room database on the phone, used by the address bar.
- A daily on-device job looks at the last week of history for signals: YouTube channels and video titles (music detected from "Topic" channels, "official audio/video", artist names), sites you return to, searches you repeat, time per site category.
- It proposes memories in categories (Music, Food, Learning, Shopping, News, Hobbies, or categories you add), for example "Music · lo-fi, Arijit Singh (seen in 14 videos this week)". You approve, edit or reject them in the Inbox; only approved memories go to the cloud and to chats.
- In a Drive or Watch session the chat may search your history on the phone only if the session allows `history` (off by default).

## 11. Size and devices

GeckoView adds tens of megabytes per CPU architecture; ship `arm64-v8a` only (your POCO is 64-bit ARM). B2 measures the real size and fixes an APK budget in CI with 10% headroom.
