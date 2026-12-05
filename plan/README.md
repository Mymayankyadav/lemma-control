# Lemma Personal OS · plan

**1 December 2026 · for Mayank · built on `lemma` main `eadbef6` and the Money branch at `f85ab1a`**

This package turns your brief into a plan you can hand to agents. **Nothing in Lemma was changed to write it:** the repository was only read (no commits, branches, pull requests, workflow runs or database changes).

## Start here

1. `00-revised-brief.md`: what I understood you want, what I changed in your brief and why, and **brief v3**, the corrected version to hand to any agent.
2. `mockups/index.html`: the main screens in Warm Paper and Warm Graphite, built from Lemma's own tokens and fonts. (`plan.pdf` and `index.html` hold the whole plan as one document.)
3. `14-roadmap.md` and `17-risks-and-decisions.md`: what to decide this week and what to build first.

## The plan in eight lines

1. **One APK, one Lemma.** The React app stays, Capacitor stays as its host, Money (N296) and every current feature stay. Native features join through a `PlatformPort`.
2. **A real browser inside Lemma**, on GeckoView (Firefox's engine): sign-ins, staying signed in, tabs, history, downloads, media, password filling through your autofill app. Security updates within 48 hours.
3. **Claude drives while you watch.** You start a session; Claude opens tabs, searches, reads, clicks, types and collects data; touching the page takes over instantly.
4. **Your rules, enforced by the phone.** Each action on each site is Allow, Ask me, Block or Your turn, for all sessions or one. Payments, orders, passwords and OTPs are always your turn; accounts and sending mail always ask. The chat cannot change rules; loosening needs your phone and fingerprint.
5. **Two checks for every AI action:** the rule engine before it happens, a network guard after. Payment gateways are blocked while Claude is in control.
6. **Any AI, same memory:** a `life` MCP profile with eight tools, OAuth through Supabase Auth, MCP 2026-07-28. Memories come from chats and, with your approval, from your browsing.
7. **Four repositories, keys out of public CI first:** `lemma`, `lemma-browser`, `lemma-android`, `lemma-private`. Signing moves to the private repo in Phase 0.
8. **₹0 a month** on free tiers, with encrypted weekly backups.

## What is in the package

| Path | Contents |
|---|---|
| `00`–`03` | Brief v3, today's Lemma, target architecture, repositories and delivery |
| `04`–`06` | Security model, the Lemma browser and its agent runtime, the MCP gateway |
| `07`–`10` | Integrations, the Android app, the data model, how Money fits |
| `11`–`13` | Design system (same look), UX flows, the 15 screens |
| `14`–`17` | Roadmap, testing, costs and operations, decisions and risks |
| `18` | Added 5 Dec 2026: browser use v2 (codes and passwords filled after your passkey, passkey approvals, payments in your UPI app) and the reader (books in Original, Explained and Crash layers, read along with Claude); mocks in `mockups/v8/` |
| `diagrams/` | Architecture, trust zones, Drive sequence and states, lookups, notification intake, repositories, navigation, roadmap (SVG, with Mermaid sources) |
| `mockups/` | 15 HTML screens and 30 PNG renders (day and night); `v8/` holds the 11 mocks for plan 18 |
| `work-items/` | 71 agent-sized items for the four repos, in your `NEXT.md` format |
| `templates/` | AGENTS.md, CI workflows, Renovate, JSON Schemas with fixtures, `PlatformPort`, SQL skeletons with checks, default site rules, Kotlin tokens |
| `SOURCES.md` | Where the external facts come from |

## What is proven and what is not yet

- **Checked here:** the schemas validate their fixtures; the site rules validate; `PlatformPort` type-checks; both SQL skeletons run on PostgreSQL with 12 passing assertions (an order step can never be recorded as done by the AI, OAuth-client tokens read nothing, loosening is refused off the phone); the Kotlin tokens were generated from your current `design-tokens.json`; the mockups use your real tokens and fonts.
- **Needs proof on your phone (Phase 0 spikes):** trusted input in GeckoView (B3), the request guard (B4), lookups with the screen off (B1), APK size (B2).
- **Needs your answer:** decisions D1–D20 and open questions O1–O8 in `17-risks-and-decisions.md`.
