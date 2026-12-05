# 01 · What Lemma is today (the baseline this plan builds on)

Read from the public repository `Mymayankyadav/lemma` (main `eadbef6`, cloned read-only on 1 Dec 2026) and the Money branch `chat-91/N261-money` (`f85ab1a`). Nothing was modified.

## 1. The product

A private, proof-first mathematics study app. The tutor (Claude or ChatGPT, through MCP) proposes plans, cards and edits; you approve them in the Inbox. FSRS schedules reviews. The Atlas draws the concept graph. Since November it also plans your day (Today's Checks → Learn → Practice → Close loop), runs focus sessions, keeps tasks and deadlines, prepares exams, and has a full handwriting and equation input stack.

## 2. Stack and size

| Area | Today |
|---|---|
| Web | React 19, React Router 7, TanStack Query, Zustand, Tailwind 4, Vite 8, PWA (`vite-plugin-pwa`), KaTeX, d3, pdf.js, `motion`, `onnxruntime-web` (on-device recognition) |
| Backend | Supabase project `yemqnhnztlbyxmjxidis`: Postgres with owner RLS, Storage bucket `sources`, Edge Functions `mcp`, `notify`, `push`, `account-delete`; 174 migrations on main; capability registry of 118 table files in `docs/v6/capability-registry/` |
| Android | Capacitor 8.6 app, package `io.github.mymayankyadav.lemma`, Java native plugin (`LemmaNativePlugin.java`), Firebase Cloud Messaging only (N163), installed from GitHub Releases (no Play) |
| Hosting | GitHub Pages for the website; Supabase for data and functions |
| Tests | 623 unit test files, 261 Playwright specs, SQL and MCP scripts, Java unit tests |
| Process | `AGENTS.md` v2.0: agents claim `NEXT.md` items through PRs, CI (`fast-gate`, `scope`) merges, incidents freeze merges, flags default off, additive-only migrations, review required for `supabase/**` |

## 3. MCP today (three profiles, one function)

| Profile | Path | Auth | Tools |
|---|---|---|---|
| Study connector | `/mcp/<48-hex secret>` | secret in the URL, owner lookup with constant-time compare | 24: `resume`, `get`, `read_pages`, `search`, `save_pages`, `start_session`, `save_progress`, `end_session`, `propose_cards`, `propose_card_edits`, `propose_plan`, `propose_plan_change`, `create_project`, `proposals`, `decide`, `set_prompt`, `history`, `undo`, `edit`, `add`, `delete`, `review`, `grade`, `study`. `tools/list` budgeted to 15,000 characters |
| Checkpoint tutor | `/mcp/tutor` | hashed per-turn bearer grant, revalidated inside each transaction | 4: `get_tutor_turn`, `claim_tutor_turn`, `renew_tutor_claim`, `submit_tutor_reply` |
| Money (N296, unmerged) | `/mcp/money` | expiring hashed grants with stated purposes and revocation | 7 (context, query, evaluate, status, decide, record, propose); no execution reachable from chat |

The shared command protocol (`docs/v6/Lemma_v6_Data_MCP_Contract.md` §7) already gives you what the Personal OS needs for writes: `operationId` receipts, `expectedVersion`, provenance trusted only for `service_role`, proposals for unsolicited changes, reversible direct edits when you instruct.

## 4. Android today (N123, N163)

Built and working: native focus timer with Live Updates and Quick Settings tile, local reminders with actions, static and dynamic shortcuts, share-to-Lemma (text, links, PDF, .tex, .md), voice capture through the system dialog, Study mode (automatic Do Not Disturb rule), one-way calendar sync and busy times, predictive back, edge-to-edge, Custom Tab OAuth sign-in with PKCE, Keystore-encrypted short-lived access token for lock-screen actions, FCM push.

On the Money branch (N296): opt-in SMS receiver for whitelisted bank senders, `MoneyNotificationListener` for allowed UPI apps, on-device parsing, an owner-bound, encrypted, file-backed outbox, UPI intent validation, biometric app lock. Raw SMS is never uploaded.

Owner decisions that still apply: no Play Console; new dependencies need your approval (decision D11 of 12 Nov 2026 in Lemma's release plan, with FCM approved later in N163; this package's own decisions D1–D20 are a separate list in `17-risks-and-decisions.md`); no over-the-air web updater.

**One gap against your new rule:** `.github/workflows/android.yml` in the public repo signs the release APK with `ANDROID_KEYSTORE_BASE64` and attaches it to a public GitHub Release. It is safe enough today (secrets are not exposed to fork PRs), but it contradicts "signing keys never enter public CI", and the final APK will soon contain private code. Phase 0 moves it (`14-roadmap.md`).

## 5. The look you want to keep

- **Theme families** (generated from `src/ui/v7/design-tokens.json`): Warm Paper (Day: page `#FAF9F5`, ink `#141413`, action rose `#A8476D`) and Warm Graphite (Night: page `#262624`, ink `#FAF9F5`, action `#D885A2`), plus Warm Graphite OLED and the Catppuccin Latte options. High-contrast variants exist for each.
- **Type:** Newsreader for display and titles (44/32/26/20), Instrument Sans for text (16 body, 14 supporting, 12 caption), STIX Two for mathematics and subject glyphs, IBM Plex Mono for code.
- **Shape:** radii 4, 8, 12, 16, 24 and round; 48 px buttons, 44 px touch targets; three elevation levels; no bordered box inside a bordered box.
- **Meaning of colour:** subject colours (with glyphs ∫ λ τ …) identify subjects; rose means "you can act"; status colours mean state; everything else is neutral. Hue 330°–30° is reserved for actions and errors.
- **Shell:** five destinations (Today, Paths, Review, Calendar, Progress) in a floating dock with a separate Capture button; headers with Search, Inbox and Settings; bottom sheets; the ∎ ending; graph-paper ground.
- **Copy rules** (`docs/ui-plan/2026-11-20/COPY.md`): titles of four words or fewer, helpers of one short sentence, no internal terms or raw dates.

`11-design-system.md` turns these into rules for every new screen, and `mockups/` renders the new screens with the real `tokens.css` and fonts.

## 6. What the Personal OS reuses directly

| Existing piece | Reused for |
|---|---|
| Proposals and Inbox, `undo_action`, receipts | Memory proposals, imports from mail and orders, AI suggestions |
| Tutor grants (hashed, per-turn, revalidated per call) and Money grants (expiring, purpose-bound) | The life profile's grants and AI sessions |
| `home_summary` with its request budget (Today ≤ 3 requests) | One more `life` key for Today's Life card, as Money adds `money` |
| Capture sheet and its parser | Links, files and thoughts from iPad (Apple Shortcuts) and the browser |
| Notification channels, FCM `push` function, `device_push_tokens` | Approval requests and the Stop signal |
| `MoneyIntake` outbox pattern (owner-bound, encrypted, structured fields only) | The unified notification intake for orders and deliveries |
| Search sheet (global search) | Searching Life items; "Go to site" actions |
| Capability registry and its coverage tests | Registering every new table |
| `src/platform/*` (native detection, typed bridge, web fallbacks) | Formalised as `PlatformPort` |
| Keepalive workflow | Keeps the free Supabase project awake |

## 7. Constraints the plan must respect

1. **`AGENTS.md` rules.** `.github/**`, `ci/**`, `AGENTS.md` and test budgets change only through Owner `rules:` PRs, so every CI change in `lemma` is marked "Owner rules PR" in `work-items/`.
2. **Additive migrations.** No altered constraints or policies. New proposal kinds therefore get their own table plus a compatible superset of `inbox_items_v` (the same pattern Money uses).
3. **`supabase/**` deploys on merge**, so every backend item needs an independent review.
4. **New dependencies need your decision** (GeckoView, Android Components, Health Connect client, an IMAP library, Kotlin coroutines). They are collected in `17-risks-and-decisions.md`.
5. **Money is mid-flight.** N296 touches `android/`, `supabase/`, the Capture sheet, Today, Calendar, Search and the Inbox. Nothing in this plan starts in those files until N296 has merged, and the Android extraction waits for it.
6. **Free-plan limits.** Supabase Free: 500 MB database per project, 1 GB storage, 500,000 Edge Function invocations a month, pause after a week without activity, no backups.
