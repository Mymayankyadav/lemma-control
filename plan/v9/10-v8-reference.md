# 10 · The v8 screens: what they are, and how this plan uses them

**Lemma v9 plan · 8 December 2026.** The v8 screens are a **design proposal, not the current app**. They come from the v8 design review (`lemma-v8-complete-archive.zip` in "Lemma redesign v2"), which restyled and rearranged the app in a prototype. None of the v8 layouts have shipped. This plan builds on them, so every v8 screen it keeps or refers to is listed here with its reference image, and is something that still has to be built.

## 1. Three layers, and which one wins

| Layer | What it is | Where it is |
|---|---|---|
| **Current app** (shipping) | Core web app with the v7 interface (`src/app/v7/*`, `V7Shell`, the Search sheet, v7 tokens). The Lemma Browser on Android is the native shell from B7 and BF1 (toolbar, tabs, find, history, bookmarks, downloads, Ask bar), with the Drive band and approval sheets from BF2 and B25 in their current look. The Android host is A7 and AF1. | The `lemma`, `lemma-browser` and `lemma-android` repositories |
| **v8** (proposal) | The visual language: Warm Paper and Warm Graphite, rose for actions, Instrument Sans for the interface, Newsreader inside content, Quiet Grounds, the floating dock. Also the layouts of 246 non-frozen screen families. | `v8-reference/screens/` (one image per family, day and night), `v8-reference/areas/` (contact sheets), `v8-reference/visual/` (the v8 CSS that defines the tokens) |
| **v9** (this plan) | New features (`03`–`06`) and fixes to v8 screens (`01`, `reviews/`) | This package |

**Precedence:** where a v9 document specifies a screen, v9 wins. Where it does not, the v8 image is the target, with the fixes in the area review. **The frozen screens stay as they are in the current app.** The 186 Today-core and Study layouts were protected in v8 and are untouched in v9, except for the Today bar if D27 is taken.

## 2. What each status means for a builder

- **Replaced by v9.** Build to the v9 document and its mockups (`mockups/`). The v8 image only shows the visual style.
- **Kept as v8** (browser surfaces). The v8 image is the specification for layout, copy and states, plus the v9 changes named in the row (for example `04` §5: 48 px Stop, collapsible activity card, approval countdown). Task **B40** applies the v8 look to these existing browser surfaces.
- **Target: v8 design plus review fixes** (all non-browser screens). Build the v8 image with the fixes listed for that family in `reviews/<area>.md`. These become Control's redesign tasks: RC0 for the v8 visual foundation first, then RC1–RC8 (`09` §4).

The **v8 visual foundation** comes before any of these, because the current app has the v7 look:
- tokens, type scale, Quiet Grounds and the dock in core (RC0)
- the native tokens (`approvals-ui/LemmaTokens.kt`) in lemma-browser (B40)

The exact values are in `v8-reference/visual/*.css` (for example the Warm Paper and Warm Graphite blocks in `surfaces.css`). `mockups/assets/v9.css` is a summary of them for the mockups only.

## 3. Every v8 family, with its status

Images are 2× phone captures (iPad and web layouts exist in the archive for most families). Priority is the reviewer's: P0 first.

## Today and navigation (7 families)

Tasks: RC1, RC2 (Today core stays frozen). Per-family findings: `reviews/life-today-components-suggested.md`.

| Family | Route | v8 reference | v9 status | Specified in | Priority |
|---|---|---|---|---|---|
| `navigation-a-after` | – | [day](v8-reference/screens/navigation-a-after-phone-day.png) · [night](v8-reference/screens/navigation-a-after-phone-night.png) | Target: v8 design plus review fixes | reviews/life-today-components-suggested.md | P1 |
| `navigation-after` | – | [day](v8-reference/screens/navigation-after-phone-day.png) · [night](v8-reference/screens/navigation-after-phone-night.png) | Target: v8 design plus review fixes | reviews/life-today-components-suggested.md | P1 |
| `today-after` | / | [day](v8-reference/screens/today-after-phone-day.png) · [night](v8-reference/screens/today-after-phone-night.png) | Target: v8 design plus review fixes | reviews/life-today-components-suggested.md | P0 |
| `today-connected` | / | [day](v8-reference/screens/today-connected-phone-day.png) · [night](v8-reference/screens/today-connected-phone-night.png) | Target: v8 design plus review fixes | reviews/life-today-components-suggested.md | P0 |
| `today-empty` | / | [day](v8-reference/screens/today-empty-phone-day.png) · [night](v8-reference/screens/today-empty-phone-night.png) | Target: v8 design plus review fixes | reviews/life-today-components-suggested.md | P1 |
| `today-error` | / | [day](v8-reference/screens/today-error-phone-day.png) · [night](v8-reference/screens/today-error-phone-night.png) | Target: v8 design plus review fixes | reviews/life-today-components-suggested.md | P1 |
| `today-loading` | / | [day](v8-reference/screens/today-loading-phone-day.png) · [night](v8-reference/screens/today-loading-phone-night.png) | Target: v8 design plus review fixes | reviews/life-today-components-suggested.md | P2 |

## Life (activity, mail, memory, web, weekly) (26 families)

Tasks: RC7. Per-family findings: `reviews/life-today-components-suggested.md`.

| Family | Route | v8 reference | v9 status | Specified in | Priority |
|---|---|---|---|---|---|
| `life` | /life | [day](v8-reference/screens/life-phone-day.png) · [night](v8-reference/screens/life-phone-night.png) | Target: v8 design plus review fixes | reviews/life-today-components-suggested.md | P1 |
| `life-activity` | /life/activity | [day](v8-reference/screens/life-activity-phone-day.png) · [night](v8-reference/screens/life-activity-phone-night.png) | Target: v8 design plus review fixes | reviews/life-today-components-suggested.md | P2 |
| `life-mail` | /life/mail | [day](v8-reference/screens/life-mail-phone-day.png) · [night](v8-reference/screens/life-mail-phone-night.png) | Target: v8 design plus review fixes | reviews/life-today-components-suggested.md | P0 |
| `life-mail-deadline` | /life/mail | [day](v8-reference/screens/life-mail-deadline-phone-day.png) · [night](v8-reference/screens/life-mail-deadline-phone-night.png) | Target: v8 design plus review fixes | reviews/life-today-components-suggested.md | P0 |
| `life-mail-delivery` | /life/mail | [day](v8-reference/screens/life-mail-delivery-phone-day.png) · [night](v8-reference/screens/life-mail-delivery-phone-night.png) | Target: v8 design plus review fixes | reviews/life-today-components-suggested.md | P1 |
| `life-mail-seminar` | /life/mail | [day](v8-reference/screens/life-mail-seminar-phone-day.png) · [night](v8-reference/screens/life-mail-seminar-phone-night.png) | Target: v8 design plus review fixes | reviews/life-today-components-suggested.md | P1 |
| `life-memory` | /life/memory | [day](v8-reference/screens/life-memory-phone-day.png) · [night](v8-reference/screens/life-memory-phone-night.png) | Target: v8 design plus review fixes | reviews/life-today-components-suggested.md | P1 |
| `life-memory-dismissed` | /life/memory | [day](v8-reference/screens/life-memory-dismissed-phone-day.png) · [night](v8-reference/screens/life-memory-dismissed-phone-night.png) | Target: v8 design plus review fixes | reviews/life-today-components-suggested.md | P2 |
| `life-memory-edit` | /life/memory | [day](v8-reference/screens/life-memory-edit-phone-day.png) · [night](v8-reference/screens/life-memory-edit-phone-night.png) | Target: v8 design plus review fixes | reviews/life-today-components-suggested.md | P1 |
| `life-memory-saved` | /life/memory | [day](v8-reference/screens/life-memory-saved-phone-day.png) · [night](v8-reference/screens/life-memory-saved-phone-night.png) | Target: v8 design plus review fixes | reviews/life-today-components-suggested.md | P2 |
| `life-money` | /life/money | [day](v8-reference/screens/life-money-phone-day.png) · [night](v8-reference/screens/life-money-phone-night.png) | Target: v8 design plus review fixes | reviews/life-today-components-suggested.md | P1 |
| `life-progress` | /insights/life | [day](v8-reference/screens/life-progress-phone-day.png) · [night](v8-reference/screens/life-progress-phone-night.png) | Target: v8 design plus review fixes | reviews/life-today-components-suggested.md | P2 |
| `life-today-hidden` | / | [day](v8-reference/screens/life-today-hidden-phone-day.png) · [night](v8-reference/screens/life-today-hidden-phone-night.png) | Target: v8 design plus review fixes | reviews/life-today-components-suggested.md | P1 |
| `life-web` | /life/web | [day](v8-reference/screens/life-web-phone-day.png) · [night](v8-reference/screens/life-web-phone-night.png) | Target: v8 design plus review fixes | reviews/life-today-components-suggested.md | P1 |
| `life-web-collection` | /life/web | [day](v8-reference/screens/life-web-collection-phone-day.png) · [night](v8-reference/screens/life-web-collection-phone-night.png) | Target: v8 design plus review fixes | reviews/life-today-components-suggested.md | P2 |
| `life-weekly` | /life/weekly | [day](v8-reference/screens/life-weekly-phone-day.png) · [night](v8-reference/screens/life-weekly-phone-night.png) | Target: v8 design plus review fixes | reviews/life-today-components-suggested.md | P2 |
| `native-health-access` | Android Canary · Phone data → Health Connect | [day](v8-reference/screens/native-health-access-phone-day.png) · [night](v8-reference/screens/native-health-access-phone-night.png) | Target: v8 design plus review fixes | reviews/life-today-components-suggested.md | P2 |
| `native-health-connect` | Android Canary · Phone data → Health Connect | [day](v8-reference/screens/native-health-connect-phone-day.png) · [night](v8-reference/screens/native-health-connect-phone-night.png) | Target: v8 design plus review fixes | reviews/life-today-components-suggested.md | P2 |
| `native-health-enabled` | Android Canary · Phone data → Health Connect | [day](v8-reference/screens/native-health-enabled-phone-day.png) · [night](v8-reference/screens/native-health-enabled-phone-night.png) | Target: v8 design plus review fixes | reviews/life-today-components-suggested.md | P1 |
| `native-health-privacy` | Android Canary · Phone data → Health Connect → Health Connect privacy | [day](v8-reference/screens/native-health-privacy-phone-day.png) · [night](v8-reference/screens/native-health-privacy-phone-night.png) | Target: v8 design plus review fixes | reviews/life-today-components-suggested.md | P2 |
| `native-imsc-connected` | Android Canary · Phone data → IMSc mail | [day](v8-reference/screens/native-imsc-connected-phone-day.png) · [night](v8-reference/screens/native-imsc-connected-phone-night.png) | Target: v8 design plus review fixes | reviews/life-today-components-suggested.md | P2 |
| `native-imsc-login` | Android Canary · Phone data → IMSc mail → Connect IMSc mail | [day](v8-reference/screens/native-imsc-login-phone-day.png) · [night](v8-reference/screens/native-imsc-login-phone-night.png) | Target: v8 design plus review fixes | reviews/life-today-components-suggested.md | P2 |
| `native-imsc-mail` | Android Canary · Phone data → IMSc mail | [day](v8-reference/screens/native-imsc-mail-phone-day.png) · [night](v8-reference/screens/native-imsc-mail-phone-night.png) | Target: v8 design plus review fixes | reviews/life-today-components-suggested.md | P2 |
| `native-phone-data` | Android Canary · Phone data | [day](v8-reference/screens/native-phone-data-phone-day.png) · [night](v8-reference/screens/native-phone-data-phone-night.png) | Target: v8 design plus review fixes | reviews/life-today-components-suggested.md | P2 |
| `native-screen-time` | Android Canary · Phone data → Screen time | [day](v8-reference/screens/native-screen-time-phone-day.png) · [night](v8-reference/screens/native-screen-time-phone-night.png) | Target: v8 design plus review fixes | reviews/life-today-components-suggested.md | P2 |
| `native-screen-time-enabled` | Android Canary · Phone data → Screen time | [day](v8-reference/screens/native-screen-time-enabled-phone-day.png) · [night](v8-reference/screens/native-screen-time-enabled-phone-night.png) | Target: v8 design plus review fixes | reviews/life-today-components-suggested.md | P2 |

## Money (74 families)

Tasks: RC3, RC4. Per-family findings: `reviews/money.md`.

| Family | Route | v8 reference | v9 status | Specified in | Priority |
|---|---|---|---|---|---|
| `money-account` | /money/accounts/:id | [day](v8-reference/screens/money-account-phone-day.png) · [night](v8-reference/screens/money-account-phone-night.png) | Target: v8 design plus review fixes | reviews/money.md | P1 |
| `money-account-created` | /money/accounts/new/preview | [day](v8-reference/screens/money-account-created-phone-day.png) · [night](v8-reference/screens/money-account-created-phone-night.png) | Target: v8 design plus review fixes | reviews/money.md | P1 |
| `money-account-new` | /money/accounts/new | [day](v8-reference/screens/money-account-new-phone-day.png) · [night](v8-reference/screens/money-account-new-phone-night.png) | Target: v8 design plus review fixes | reviews/money.md | P1 |
| `money-accounts` | /money/accounts | [day](v8-reference/screens/money-accounts-phone-day.png) · [night](v8-reference/screens/money-accounts-phone-night.png) | Target: v8 design plus review fixes | reviews/money.md | P1 |
| `money-ask` | /money/ask | [day](v8-reference/screens/money-ask-phone-day.png) · [night](v8-reference/screens/money-ask-phone-night.png) | Target: v8 design plus review fixes | reviews/money.md | P0 |
| `money-bills` | /money/bills | [day](v8-reference/screens/money-bills-phone-day.png) · [night](v8-reference/screens/money-bills-phone-night.png) | Target: v8 design plus review fixes | reviews/money.md | P1 |
| `money-budgets` | /money/budgets | [day](v8-reference/screens/money-budgets-phone-day.png) · [night](v8-reference/screens/money-budgets-phone-night.png) | Target: v8 design plus review fixes | reviews/money.md | P1 |
| `money-chat-permissions` | /money/connections/preview | [day](v8-reference/screens/money-chat-permissions-phone-day.png) · [night](v8-reference/screens/money-chat-permissions-phone-night.png) | Target: v8 design plus review fixes | reviews/money.md | P1 |
| `money-connections` | /money/connections | [day](v8-reference/screens/money-connections-phone-day.png) · [night](v8-reference/screens/money-connections-phone-night.png) | Target: v8 design plus review fixes | reviews/money.md | P1 |
| `money-decision` | /money/d/:id | [day](v8-reference/screens/money-decision-phone-day.png) · [night](v8-reference/screens/money-decision-phone-night.png) | Target: v8 design plus review fixes | reviews/money.md | P0 |
| `money-decision-fixture` | /money/ask | [day](v8-reference/screens/money-decision-fixture-phone-day.png) · [night](v8-reference/screens/money-decision-fixture-phone-night.png) | Target: v8 design plus review fixes | reviews/money.md | P0 |
| `money-decisions` | /money/decisions | [day](v8-reference/screens/money-decisions-phone-day.png) · [night](v8-reference/screens/money-decisions-phone-night.png) | Target: v8 design plus review fixes | reviews/money.md | P0 |
| `money-entry` | /money/spend/e/:id | [day](v8-reference/screens/money-entry-phone-day.png) · [night](v8-reference/screens/money-entry-phone-night.png) | Target: v8 design plus review fixes | reviews/money.md | P0 |
| `money-entry-corrected` | /money/spend/e/:id/replace/preview | [day](v8-reference/screens/money-entry-corrected-phone-day.png) · [night](v8-reference/screens/money-entry-corrected-phone-night.png) | Target: v8 design plus review fixes | reviews/money.md | P0 |
| `money-entry-created` | /money/log/preview | [day](v8-reference/screens/money-entry-created-phone-day.png) · [night](v8-reference/screens/money-entry-created-phone-night.png) | Target: v8 design plus review fixes | reviews/money.md | P0 |
| `money-entry-replace` | /money/spend/e/:id/replace | [day](v8-reference/screens/money-entry-replace-phone-day.png) · [night](v8-reference/screens/money-entry-replace-phone-night.png) | Target: v8 design plus review fixes | reviews/money.md | P0 |
| `money-execution` | /money/executions/:id | [day](v8-reference/screens/money-execution-phone-day.png) · [night](v8-reference/screens/money-execution-phone-night.png) | Target: v8 design plus review fixes | reviews/money.md | P1 |
| `money-executions` | /money/executions | [day](v8-reference/screens/money-executions-phone-day.png) · [night](v8-reference/screens/money-executions-phone-night.png) | Target: v8 design plus review fixes | reviews/money.md | P1 |
| `money-experiments` | /money/experiments | [day](v8-reference/screens/money-experiments-phone-day.png) · [night](v8-reference/screens/money-experiments-phone-night.png) | Target: v8 design plus review fixes | reviews/money.md | P0 |
| `money-forecast` | /money/forecast | [day](v8-reference/screens/money-forecast-phone-day.png) · [night](v8-reference/screens/money-forecast-phone-night.png) | Target: v8 design plus review fixes | reviews/money.md | P0 |
| `money-forecast-chart` | /money/forecast | [day](v8-reference/screens/money-forecast-chart-phone-day.png) · [night](v8-reference/screens/money-forecast-chart-phone-night.png) | Target: v8 design plus review fixes | reviews/money.md | P0 |
| `money-goal` | /money/invest/goals/:id | [day](v8-reference/screens/money-goal-phone-day.png) · [night](v8-reference/screens/money-goal-phone-night.png) | Target: v8 design plus review fixes | reviews/money.md | P1 |
| `money-goals` | /money/invest/goals | [day](v8-reference/screens/money-goals-phone-day.png) · [night](v8-reference/screens/money-goals-phone-night.png) | Target: v8 design plus review fixes | reviews/money.md | P1 |
| `money-holding` | /money/invest/h/:id | [day](v8-reference/screens/money-holding-phone-day.png) · [night](v8-reference/screens/money-holding-phone-night.png) | Target: v8 design plus review fixes | reviews/money.md | P1 |
| `money-holding-created` | /money/invest/add/preview | [day](v8-reference/screens/money-holding-created-phone-day.png) · [night](v8-reference/screens/money-holding-created-phone-night.png) | Target: v8 design plus review fixes | reviews/money.md | P1 |
| `money-holding-new` | /money/invest/add | [day](v8-reference/screens/money-holding-new-phone-day.png) · [night](v8-reference/screens/money-holding-new-phone-night.png) | Target: v8 design plus review fixes | reviews/money.md | P1 |
| `money-import` | /money/import | [day](v8-reference/screens/money-import-phone-day.png) · [night](v8-reference/screens/money-import-phone-night.png) | Target: v8 design plus review fixes | reviews/money.md | P1 |
| `money-imports-alias` | /money/imports | [day](v8-reference/screens/money-imports-alias-phone-day.png) · [night](v8-reference/screens/money-imports-alias-phone-night.png) | Target: v8 design plus review fixes | reviews/money.md | P1 |
| `money-inbox` | /money/inbox | [day](v8-reference/screens/money-inbox-phone-day.png) · [night](v8-reference/screens/money-inbox-phone-night.png) | Target: v8 design plus review fixes | reviews/money.md | P0 |
| `money-invest` | /money/invest | [day](v8-reference/screens/money-invest-phone-day.png) · [night](v8-reference/screens/money-invest-phone-night.png) | Target: v8 design plus review fixes | reviews/money.md | P1 |
| `money-invest-import` | /money/invest/import | [day](v8-reference/screens/money-invest-import-phone-day.png) · [night](v8-reference/screens/money-invest-import-phone-night.png) | Target: v8 design plus review fixes | reviews/money.md | P1 |
| `money-invest-import-preview` | /money/invest/import/preview | [day](v8-reference/screens/money-invest-import-preview-phone-day.png) · [night](v8-reference/screens/money-invest-import-preview-phone-night.png) | Target: v8 design plus review fixes | reviews/money.md | P1 |
| `money-kite` | /money/invest/kite | [day](v8-reference/screens/money-kite-phone-day.png) · [night](v8-reference/screens/money-kite-phone-night.png) | Target: v8 design plus review fixes | reviews/money.md | P1 |
| `money-kite-basket` | /money/invest/plans/:id/basket | [day](v8-reference/screens/money-kite-basket-phone-day.png) · [night](v8-reference/screens/money-kite-basket-phone-night.png) | Target: v8 design plus review fixes | reviews/money.md | P1 |
| `money-kite-connected` | /money/invest/kite/preview | [day](v8-reference/screens/money-kite-connected-phone-day.png) · [night](v8-reference/screens/money-kite-connected-phone-night.png) | Target: v8 design plus review fixes | reviews/money.md | P1 |
| `money-log` | /money/log | [day](v8-reference/screens/money-log-phone-day.png) · [night](v8-reference/screens/money-log-phone-night.png) | Target: v8 design plus review fixes | reviews/money.md | P0 |
| `money-look-through` | /money/invest/look | [day](v8-reference/screens/money-look-through-phone-day.png) · [night](v8-reference/screens/money-look-through-phone-night.png) | Target: v8 design plus review fixes | reviews/money.md | P1 |
| `money-overview` | /money | [day](v8-reference/screens/money-overview-phone-day.png) · [night](v8-reference/screens/money-overview-phone-night.png) | Target: v8 design plus review fixes | reviews/money.md | P0 |
| `money-overview-chart` | /money | [day](v8-reference/screens/money-overview-chart-phone-day.png) · [night](v8-reference/screens/money-overview-chart-phone-night.png) | Target: v8 design plus review fixes | reviews/money.md | P0 |
| `money-payees` | /money/payees | [day](v8-reference/screens/money-payees-phone-day.png) · [night](v8-reference/screens/money-payees-phone-night.png) | Target: v8 design plus review fixes | reviews/money.md | P1 |
| `money-payment` | /money/d/:id/pay | [day](v8-reference/screens/money-payment-phone-day.png) · [night](v8-reference/screens/money-payment-phone-night.png) | Target: v8 design plus review fixes | reviews/money.md | P1 |
| `money-plan` | /money/invest/plans/:id | [day](v8-reference/screens/money-plan-phone-day.png) · [night](v8-reference/screens/money-plan-phone-night.png) | Target: v8 design plus review fixes | reviews/money.md | P1 |
| `money-plan-fixture` | /money/invest/plans/new | [day](v8-reference/screens/money-plan-fixture-phone-day.png) · [night](v8-reference/screens/money-plan-fixture-phone-night.png) | Target: v8 design plus review fixes | reviews/money.md | P1 |
| `money-plan-new` | /money/invest/plans/new | [day](v8-reference/screens/money-plan-new-phone-day.png) · [night](v8-reference/screens/money-plan-new-phone-night.png) | Target: v8 design plus review fixes | reviews/money.md | P1 |
| `money-plans` | /money/invest/plans | [day](v8-reference/screens/money-plans-phone-day.png) · [night](v8-reference/screens/money-plans-phone-night.png) | Target: v8 design plus review fixes | reviews/money.md | P1 |
| `money-proposal` | /money/proposals/:id | [day](v8-reference/screens/money-proposal-phone-day.png) · [night](v8-reference/screens/money-proposal-phone-night.png) | Target: v8 design plus review fixes | reviews/money.md | P0 |
| `money-proposal-alias` | /money/inbox/:id | [day](v8-reference/screens/money-proposal-alias-phone-day.png) · [night](v8-reference/screens/money-proposal-alias-phone-night.png) | Target: v8 design plus review fixes | reviews/money.md | P0 |
| `money-proposal-reviewed` | /money/proposals/:id/approval-preview | [day](v8-reference/screens/money-proposal-reviewed-phone-day.png) · [night](v8-reference/screens/money-proposal-reviewed-phone-night.png) | Target: v8 design plus review fixes | reviews/money.md | P0 |
| `money-rebalance` | /money/invest/rebalance | [day](v8-reference/screens/money-rebalance-phone-day.png) · [night](v8-reference/screens/money-rebalance-phone-night.png) | Target: v8 design plus review fixes | reviews/money.md | P1 |
| `money-receipt` | /money/receipt | [day](v8-reference/screens/money-receipt-phone-day.png) · [night](v8-reference/screens/money-receipt-phone-night.png) | Target: v8 design plus review fixes | reviews/money.md | P1 |
| `money-receipt-verified` | /money/receipt/preview | [day](v8-reference/screens/money-receipt-verified-phone-day.png) · [night](v8-reference/screens/money-receipt-verified-phone-night.png) | Target: v8 design plus review fixes | reviews/money.md | P1 |
| `money-review` | /money/review | [day](v8-reference/screens/money-review-phone-day.png) · [night](v8-reference/screens/money-review-phone-night.png) | Target: v8 design plus review fixes | reviews/money.md | P0 |
| `money-rules` | /money/rules | [day](v8-reference/screens/money-rules-phone-day.png) · [night](v8-reference/screens/money-rules-phone-night.png) | Target: v8 design plus review fixes | reviews/money.md | P2 |
| `money-settings` | /money/settings | [day](v8-reference/screens/money-settings-phone-day.png) · [night](v8-reference/screens/money-settings-phone-night.png) | Target: v8 design plus review fixes | reviews/money.md | P2 |
| `money-share` | /money/share | [day](v8-reference/screens/money-share-phone-day.png) · [night](v8-reference/screens/money-share-phone-night.png) | Target: v8 design plus review fixes | reviews/money.md | P1 |
| `money-shopping-list` | /money/supplies/list | [day](v8-reference/screens/money-shopping-list-phone-day.png) · [night](v8-reference/screens/money-shopping-list-phone-night.png) | Target: v8 design plus review fixes | reviews/money.md | P1 |
| `money-spend` | /money/spend | [day](v8-reference/screens/money-spend-phone-day.png) · [night](v8-reference/screens/money-spend-phone-night.png) | Target: v8 design plus review fixes | reviews/money.md | P0 |
| `money-spend-bills-alias` | /money/spend/bills | [day](v8-reference/screens/money-spend-bills-alias-phone-day.png) · [night](v8-reference/screens/money-spend-bills-alias-phone-night.png) | Target: v8 design plus review fixes | reviews/money.md | P1 |
| `money-spend-envelopes-alias` | /money/spend/envelopes | [day](v8-reference/screens/money-spend-envelopes-alias-phone-day.png) · [night](v8-reference/screens/money-spend-envelopes-alias-phone-night.png) | Target: v8 design plus review fixes | reviews/money.md | P1 |
| `money-spend-forecast-alias` | /money/spend/forecast | [day](v8-reference/screens/money-spend-forecast-alias-phone-day.png) · [night](v8-reference/screens/money-spend-forecast-alias-phone-night.png) | Target: v8 design plus review fixes | reviews/money.md | P0 |
| `money-spend-review-alias` | /money/spend/review | [day](v8-reference/screens/money-spend-review-alias-phone-day.png) · [night](v8-reference/screens/money-spend-review-alias-phone-night.png) | Target: v8 design plus review fixes | reviews/money.md | P0 |
| `money-spend-rules-alias` | /money/spend/rules | [day](v8-reference/screens/money-spend-rules-alias-phone-day.png) · [night](v8-reference/screens/money-spend-rules-alias-phone-night.png) | Target: v8 design plus review fixes | reviews/money.md | P2 |
| `money-statement` | /money/import/:id | [day](v8-reference/screens/money-statement-phone-day.png) · [night](v8-reference/screens/money-statement-phone-night.png) | Target: v8 design plus review fixes | reviews/money.md | P1 |
| `money-statement-commit` | /money/import/preview/duplicates | [day](v8-reference/screens/money-statement-commit-phone-day.png) · [night](v8-reference/screens/money-statement-commit-phone-night.png) | Target: v8 design plus review fixes | reviews/money.md | P1 |
| `money-statement-fixture` | /money/import | [day](v8-reference/screens/money-statement-fixture-phone-day.png) · [night](v8-reference/screens/money-statement-fixture-phone-night.png) | Target: v8 design plus review fixes | reviews/money.md | P1 |
| `money-supplies` | /money/supplies | [day](v8-reference/screens/money-supplies-phone-day.png) · [night](v8-reference/screens/money-supplies-phone-night.png) | Target: v8 design plus review fixes | reviews/money.md | P1 |
| `money-supply` | /money/supplies/:id | [day](v8-reference/screens/money-supply-phone-day.png) · [night](v8-reference/screens/money-supply-phone-night.png) | Target: v8 design plus review fixes | reviews/money.md | P1 |
| `money-supply-created` | /money/supplies/add/preview | [day](v8-reference/screens/money-supply-created-phone-day.png) · [night](v8-reference/screens/money-supply-created-phone-night.png) | Target: v8 design plus review fixes | reviews/money.md | P1 |
| `money-supply-history` | /money/supplies/10000000-0000-4000-8000-000000000402 | [day](v8-reference/screens/money-supply-history-phone-day.png) · [night](v8-reference/screens/money-supply-history-phone-night.png) | Target: v8 design plus review fixes | reviews/money.md | P1 |
| `money-supply-new` | /money/supplies/add | [day](v8-reference/screens/money-supply-new-phone-day.png) · [night](v8-reference/screens/money-supply-new-phone-night.png) | Target: v8 design plus review fixes | reviews/money.md | P1 |
| `money-tax` | /money/invest/tax | [day](v8-reference/screens/money-tax-phone-day.png) · [night](v8-reference/screens/money-tax-phone-night.png) | Target: v8 design plus review fixes | reviews/money.md | P1 |
| `money-unavailable` | /money/* | [day](v8-reference/screens/money-unavailable-phone-day.png) · [night](v8-reference/screens/money-unavailable-phone-night.png) | Target: v8 design plus review fixes | reviews/money.md | P2 |
| `money-use-first` | /money/supplies/use-first | [day](v8-reference/screens/money-use-first-phone-day.png) · [night](v8-reference/screens/money-use-first-phone-night.png) | Target: v8 design plus review fixes | reviews/money.md | P1 |
| `money-wishlist` | /money/wishlist | [day](v8-reference/screens/money-wishlist-phone-day.png) · [night](v8-reference/screens/money-wishlist-phone-night.png) | Target: v8 design plus review fixes | reviews/money.md | P0 |

## Reader (29 families)

Tasks: RC5. Per-family findings: `reviews/reader.md`.

| Family | Route | v8 reference | v9 status | Specified in | Priority |
|---|---|---|---|---|---|
| `reader` | /read/:book/:section? | [day](v8-reference/screens/reader-phone-day.png) · [night](v8-reference/screens/reader-phone-night.png) | Target: v8 design plus review fixes | reviews/reader.md | P0 |
| `reader-ask` | /read/fixture-complex/1.2 | [day](v8-reference/screens/reader-ask-phone-day.png) · [night](v8-reference/screens/reader-ask-phone-night.png) | Target: v8 design plus review fixes | reviews/reader.md | P0 |
| `reader-ask-reply` | /read/fixture-complex/1.2 | [day](v8-reference/screens/reader-ask-reply-phone-day.png) · [night](v8-reference/screens/reader-ask-reply-phone-night.png) | Target: v8 design plus review fixes | reviews/reader.md | P0 |
| `reader-contents` | /read/fixture-complex/1.2 | [day](v8-reference/screens/reader-contents-phone-day.png) · [night](v8-reference/screens/reader-contents-phone-night.png) | Target: v8 design plus review fixes | reviews/reader.md | P0 |
| `reader-crash-plan` | /read/:book/:section? | [day](v8-reference/screens/reader-crash-plan-phone-day.png) · [night](v8-reference/screens/reader-crash-plan-phone-night.png) | Target: v8 design plus review fixes | reviews/reader.md | P1 |
| `reader-empty` | /read | [day](v8-reference/screens/reader-empty-phone-day.png) · [night](v8-reference/screens/reader-empty-phone-night.png) | Target: v8 design plus review fixes | reviews/reader.md | P2 |
| `reader-explained` | /read/:book/:section? | [day](v8-reference/screens/reader-explained-phone-day.png) · [night](v8-reference/screens/reader-explained-phone-night.png) | Target: v8 design plus review fixes | reviews/reader.md | P1 |
| `reader-import` | /read | [day](v8-reference/screens/reader-import-phone-day.png) · [night](v8-reference/screens/reader-import-phone-night.png) | Target: v8 design plus review fixes | reviews/reader.md | P1 |
| `reader-library` | /read | [day](v8-reference/screens/reader-library-phone-day.png) · [night](v8-reference/screens/reader-library-phone-night.png) | Target: v8 design plus review fixes | reviews/reader.md | P1 |
| `reader-marks` | /read/fixture-complex/1.2 | [day](v8-reference/screens/reader-marks-phone-day.png) · [night](v8-reference/screens/reader-marks-phone-night.png) | Target: v8 design plus review fixes | reviews/reader.md | P0 |
| `reader-next` | /read/fixture-complex/1.2.1 | [day](v8-reference/screens/reader-next-phone-day.png) · [night](v8-reference/screens/reader-next-phone-night.png) | Target: v8 design plus review fixes | reviews/reader.md | P1 |
| `reader-original-pdf` | /read/:book/:section? | [day](v8-reference/screens/reader-original-pdf-phone-day.png) · [night](v8-reference/screens/reader-original-pdf-phone-night.png) | Target: v8 design plus review fixes | reviews/reader.md | P1 |
| `reader-plan-checked` | /read/fixture-complex?plan=1 | [day](v8-reference/screens/reader-plan-checked-phone-day.png) · [night](v8-reference/screens/reader-plan-checked-phone-night.png) | Target: v8 design plus review fixes | reviews/reader.md | P1 |
| `reader-plan-new` | /read/fixture-complex?plan=1 | [day](v8-reference/screens/reader-plan-new-phone-day.png) · [night](v8-reference/screens/reader-plan-new-phone-night.png) | Target: v8 design plus review fixes | reviews/reader.md | P2 |
| `reader-previous` | /read/fixture-complex/1.1 | [day](v8-reference/screens/reader-previous-phone-day.png) · [night](v8-reference/screens/reader-previous-phone-night.png) | Target: v8 design plus review fixes | reviews/reader.md | P1 |
| `reader-reading` | /read/:book/:section? | [day](v8-reference/screens/reader-reading-phone-day.png) · [night](v8-reference/screens/reader-reading-phone-night.png) | Target: v8 design plus review fixes | reviews/reader.md | P0 |
| `reader-source-pending` | /read/fixture-sheet | [day](v8-reference/screens/reader-source-pending-phone-day.png) · [night](v8-reference/screens/reader-source-pending-phone-night.png) | Target: v8 design plus review fixes | reviews/reader.md | P1 |
| `reader-tools` | /read/:book/:section? | [day](v8-reference/screens/reader-tools-phone-day.png) · [night](v8-reference/screens/reader-tools-phone-night.png) | Target: v8 design plus review fixes | reviews/reader.md | P1 |
| `reader-topology-ask` | /read/fixture-book/2 | [day](v8-reference/screens/reader-topology-ask-phone-day.png) · [night](v8-reference/screens/reader-topology-ask-phone-night.png) | Target: v8 design plus review fixes | reviews/reader.md | P0 |
| `reader-topology-ask-reply` | /read/fixture-book/2 | [day](v8-reference/screens/reader-topology-ask-reply-phone-day.png) · [night](v8-reference/screens/reader-topology-ask-reply-phone-night.png) | Target: v8 design plus review fixes | reviews/reader.md | P0 |
| `reader-topology-contents` | /read/fixture-book/2 | [day](v8-reference/screens/reader-topology-contents-phone-day.png) · [night](v8-reference/screens/reader-topology-contents-phone-night.png) | Target: v8 design plus review fixes | reviews/reader.md | P0 |
| `reader-topology-marks` | /read/fixture-book/2 | [day](v8-reference/screens/reader-topology-marks-phone-day.png) · [night](v8-reference/screens/reader-topology-marks-phone-night.png) | Target: v8 design plus review fixes | reviews/reader.md | P0 |
| `reader-topology-next` | /read/fixture-book/3 | [day](v8-reference/screens/reader-topology-next-phone-day.png) · [night](v8-reference/screens/reader-topology-next-phone-night.png) | Target: v8 design plus review fixes | reviews/reader.md | P1 |
| `reader-topology-previous` | /read/fixture-book/1 | [day](v8-reference/screens/reader-topology-previous-phone-day.png) · [night](v8-reference/screens/reader-topology-previous-phone-night.png) | Target: v8 design plus review fixes | reviews/reader.md | P1 |
| `reader-topology-tools` | /read/fixture-book/2 | [day](v8-reference/screens/reader-topology-tools-phone-day.png) · [night](v8-reference/screens/reader-topology-tools-phone-night.png) | Target: v8 design plus review fixes | reviews/reader.md | P1 |
| `source-checked` | /p/real-analysis?tab=sources | [day](v8-reference/screens/source-checked-phone-day.png) · [night](v8-reference/screens/source-checked-phone-night.png) | Target: v8 design plus review fixes | reviews/reader.md | P2 |
| `source-edit` | /p/real-analysis?tab=sources | [day](v8-reference/screens/source-edit-phone-day.png) · [night](v8-reference/screens/source-edit-phone-night.png) | Target: v8 design plus review fixes | reviews/reader.md | P1 |
| `source-manager` | /p/:slug | [day](v8-reference/screens/source-manager-phone-day.png) · [night](v8-reference/screens/source-manager-phone-night.png) | Target: v8 design plus review fixes | reviews/reader.md | P1 |
| `source-reader` | /p/:slug | [day](v8-reference/screens/source-reader-phone-day.png) · [night](v8-reference/screens/source-reader-phone-night.png) | Target: v8 design plus review fixes | reviews/reader.md | P1 |

## Browser and Claude (61 families)

Tasks: B28–B40 (see 03, 04). Per-family findings: `reviews/browser.md`.

| Family | Route | v8 reference | v9 status | Specified in | Priority |
|---|---|---|---|---|---|
| `browser-handoff-sent` | Browser · Tab sent to phone | [day](v8-reference/screens/browser-handoff-sent-ipad-day.png) · [night](v8-reference/screens/browser-handoff-sent-ipad-night.png) | Kept, becomes a Send-to-devices sheet | reviews/browser.md, B40 | P2 |
| `browser-open-phone` | /life/browser | [day](v8-reference/screens/browser-open-phone-phone-day.png) · [night](v8-reference/screens/browser-open-phone-phone-night.png) | Kept, becomes a Send-to-devices sheet | reviews/browser.md, B40 | P2 |
| `life-browser` | /life/browser | [day](v8-reference/screens/life-browser-phone-day.png) · [night](v8-reference/screens/life-browser-phone-night.png) | Replaced by v9 | 03 §3 and §3.4 | P1 |
| `more` | /more | [day](v8-reference/screens/more-phone-day.png) · [night](v8-reference/screens/more-phone-night.png) | Kept as v8 | – | P2 |
| `more-notebook` | /pad | [day](v8-reference/screens/more-notebook-phone-day.png) · [night](v8-reference/screens/more-notebook-phone-night.png) | Kept as v8 | – | P2 |
| `native-address` | Browser · Address and search | [day](v8-reference/screens/native-address-phone-day.png) · [night](v8-reference/screens/native-address-phone-night.png) | Replaced by v9 | 03 §3.2 | P0 |
| `native-approval` | Android · Drive approval | [day](v8-reference/screens/native-approval-phone-day.png) · [night](v8-reference/screens/native-approval-phone-night.png) | Kept as v8, calmer | 04 §5, B40 | P0 |
| `native-ask-answer` | Android · Attached chat answer | [day](v8-reference/screens/native-ask-answer-phone-day.png) · [night](v8-reference/screens/native-ask-answer-phone-night.png) | Replaced by v9 (Companion) | 04 §2 | P0 |
| `native-ask-attached` | Android · Ask attached chat | [day](v8-reference/screens/native-ask-attached-phone-day.png) · [night](v8-reference/screens/native-ask-attached-phone-night.png) | Replaced by v9 (Companion) | 04 §2 | P0 |
| `native-ask-chatgpt` | Browser · Ask attached ChatGPT | [day](v8-reference/screens/native-ask-chatgpt-phone-day.png) · [night](v8-reference/screens/native-ask-chatgpt-phone-night.png) | Replaced by v9 (Companion) | 04 §2 | P2 |
| `native-ask-chatgpt-answer` | Browser · ChatGPT answer | [day](v8-reference/screens/native-ask-chatgpt-answer-phone-day.png) · [night](v8-reference/screens/native-ask-chatgpt-answer-phone-night.png) | Replaced by v9 (Companion) | 04 §2 | P1 |
| `native-ask-chatgpt-pinned` | Browser · ChatGPT answer pinned | [day](v8-reference/screens/native-ask-chatgpt-pinned-phone-day.png) · [night](v8-reference/screens/native-ask-chatgpt-pinned-phone-night.png) | Replaced by v9 (Companion) | 04 §2 | P2 |
| `native-ask-pinned` | Browser · Answer pinned | [day](v8-reference/screens/native-ask-pinned-phone-day.png) · [night](v8-reference/screens/native-ask-pinned-phone-night.png) | Replaced by v9 (Companion) | 04 §2 | P2 |
| `native-ask-pins` | Android · Pinned answers | [day](v8-reference/screens/native-ask-pins-phone-day.png) · [night](v8-reference/screens/native-ask-pins-phone-night.png) | Replaced by v9 (Companion) | 04 §2 | P2 |
| `native-ask-pins-empty` | Browser · Pinned answers · Empty | [day](v8-reference/screens/native-ask-pins-empty-phone-day.png) · [night](v8-reference/screens/native-ask-pins-empty-phone-night.png) | Replaced by v9 (Companion) | 04 §2 | P2 |
| `native-ask-providers` | Android · Ask without an attached chat | [day](v8-reference/screens/native-ask-providers-phone-day.png) · [night](v8-reference/screens/native-ask-providers-phone-night.png) | Replaced by v9 (Companion) | 04 §2 | P1 |
| `native-bookmark-edit` | Browser · Save bookmark | [day](v8-reference/screens/native-bookmark-edit-phone-day.png) · [night](v8-reference/screens/native-bookmark-edit-phone-night.png) | Replaced by v9 | 03 §9 | P1 |
| `native-bookmark-edit-care` | Browser · Edit watering bookmark | [day](v8-reference/screens/native-bookmark-edit-care-phone-day.png) · [night](v8-reference/screens/native-bookmark-edit-care-phone-night.png) | Replaced by v9 | 03 §9 | P2 |
| `native-bookmark-edit-nursery` | Browser · Edit nursery bookmark | [day](v8-reference/screens/native-bookmark-edit-nursery-phone-day.png) · [night](v8-reference/screens/native-bookmark-edit-nursery-phone-night.png) | Replaced by v9 | 03 §9 | P2 |
| `native-bookmark-folder` | Browser · Bookmarks · Houseplants | [day](v8-reference/screens/native-bookmark-folder-phone-day.png) · [night](v8-reference/screens/native-bookmark-folder-phone-night.png) | Replaced by v9 | 03 §9 | P1 |
| `native-bookmark-reading` | Browser · Bookmarks · Reading list | [day](v8-reference/screens/native-bookmark-reading-phone-day.png) · [night](v8-reference/screens/native-bookmark-reading-phone-night.png) | Replaced by v9 | 03 §9 | P2 |
| `native-bookmarks` | Android · Bookmarks | [day](v8-reference/screens/native-bookmarks-phone-day.png) · [night](v8-reference/screens/native-bookmarks-phone-night.png) | Replaced by v9 | 03 §9 | P1 |
| `native-browser-fullscreen` | Android · Full-screen browser fixture | [day](v8-reference/screens/native-browser-fullscreen-phone-day.png) · [night](v8-reference/screens/native-browser-fullscreen-phone-night.png) | Kept as v8 (small changes) | 03 §12, B40 | P2 |
| `native-browser-menu` | Android · Personal tab menu | [day](v8-reference/screens/native-browser-menu-phone-day.png) · [night](v8-reference/screens/native-browser-menu-phone-night.png) | Replaced by v9 | 03 §5 | P0 |
| `native-browser-pip` | Browser · Picture-in-picture field film | [day](v8-reference/screens/native-browser-pip-phone-day.png) · [night](v8-reference/screens/native-browser-pip-phone-night.png) | Kept as v8 (small changes) | 03 §12, B40 | P2 |
| `native-browsing-memories` | Android · Browsing memories | [day](v8-reference/screens/native-browsing-memories-phone-day.png) · [night](v8-reference/screens/native-browsing-memories-phone-night.png) | Kept as v8 (snackbars) | 03 §12, B40 | P1 |
| `native-download-nursery` | Browser · Nursery catalogue · PDF | [day](v8-reference/screens/native-download-nursery-phone-day.png) · [night](v8-reference/screens/native-download-nursery-phone-night.png) | Replaced by v9 | 03 §9 | P1 |
| `native-download-preview` | Browser · Care sheet · PDF | [day](v8-reference/screens/native-download-preview-phone-day.png) · [night](v8-reference/screens/native-download-preview-phone-night.png) | Replaced by v9 | 03 §9 | P2 |
| `native-downloads` | Browser · Downloads | [day](v8-reference/screens/native-downloads-phone-day.png) · [night](v8-reference/screens/native-downloads-phone-night.png) | Replaced by v9 | 03 §9 | P1 |
| `native-drive` | Android · Drive session | [day](v8-reference/screens/native-drive-phone-day.png) · [night](v8-reference/screens/native-drive-phone-night.png) | Kept as v8, calmer | 04 §5, B40 | P0 |
| `native-drive-blocked` | Browser · Drive site blocked | [day](v8-reference/screens/native-drive-blocked-phone-day.png) · [night](v8-reference/screens/native-drive-blocked-phone-night.png) | Kept as v8, calmer | 04 §5, B40 | P1 |
| `native-drive-nursery` | Browser · Claude found a match | [day](v8-reference/screens/native-drive-nursery-phone-day.png) · [night](v8-reference/screens/native-drive-nursery-phone-night.png) | Kept as v8, calmer | 04 §5, B40 | P1 |
| `native-drive-paid` | Browser · Sample payment complete | [day](v8-reference/screens/native-drive-paid-phone-day.png) · [night](v8-reference/screens/native-drive-paid-phone-night.png) | Kept as v8, calmer | 04 §5, B40 | P2 |
| `native-drive-setup` | Android · Drive setup | [day](v8-reference/screens/native-drive-setup-phone-day.png) · [night](v8-reference/screens/native-drive-setup-phone-night.png) | Kept as v8, calmer | 04 §5, B40 | P1 |
| `native-drive-stopped` | Browser · Drive session stopped | [day](v8-reference/screens/native-drive-stopped-phone-day.png) · [night](v8-reference/screens/native-drive-stopped-phone-night.png) | Kept as v8, calmer | 04 §5, B40 | P2 |
| `native-drive-tasks` | Browser · Drive tasks | [day](v8-reference/screens/native-drive-tasks-phone-day.png) · [night](v8-reference/screens/native-drive-tasks-phone-night.png) | Kept as v8, calmer | 04 §5, B40 | P1 |
| `native-drive-your-turn` | Android · Drive hands off to the owner | [day](v8-reference/screens/native-drive-your-turn-phone-day.png) · [night](v8-reference/screens/native-drive-your-turn-phone-night.png) | Kept as v8, calmer | 04 §5, B40 | P1 |
| `native-find` | Android · Find in page | [day](v8-reference/screens/native-find-phone-day.png) · [night](v8-reference/screens/native-find-phone-night.png) | Kept, extended | 03 §7 | P2 |
| `native-history` | Android · History | [day](v8-reference/screens/native-history-phone-day.png) · [night](v8-reference/screens/native-history-phone-night.png) | Replaced by v9 | 03 §9 | P1 |
| `native-history-clear` | Browser · Clear browsing history | [day](v8-reference/screens/native-history-clear-phone-day.png) · [night](v8-reference/screens/native-history-clear-phone-night.png) | Replaced by v9 | 03 §9 | P1 |
| `native-history-empty` | Browser · History · Cleared | [day](v8-reference/screens/native-history-empty-phone-day.png) · [night](v8-reference/screens/native-history-empty-phone-night.png) | Replaced by v9 | 03 §9 | P2 |
| `native-memory-categories` | Android · Browsing memories → Memory categories | [day](v8-reference/screens/native-memory-categories-phone-day.png) · [night](v8-reference/screens/native-memory-categories-phone-night.png) | Kept as v8 (snackbars) | 03 §12, B40 | P2 |
| `native-memory-kept` | Browser · Browsing memory kept | [day](v8-reference/screens/native-memory-kept-phone-day.png) · [night](v8-reference/screens/native-memory-kept-phone-night.png) | Kept as v8 (snackbars) | 03 §12, B40 | P2 |
| `native-memory-orchid` | Browser · Saved orchid memory | [day](v8-reference/screens/native-memory-orchid-phone-day.png) · [night](v8-reference/screens/native-memory-orchid-phone-night.png) | Kept as v8 (snackbars) | 03 §12, B40 | P2 |
| `native-memory-rejected` | Browser · Browsing suggestion removed | [day](v8-reference/screens/native-memory-rejected-phone-day.png) · [night](v8-reference/screens/native-memory-rejected-phone-night.png) | Kept as v8 (snackbars) | 03 §12, B40 | P2 |
| `native-memory-review` | Android · Browsing memories → review a suggestion | [day](v8-reference/screens/native-memory-review-phone-day.png) · [night](v8-reference/screens/native-memory-review-phone-night.png) | Kept as v8 (snackbars) | 03 §12, B40 | P2 |
| `native-memory-saved` | Browser · Saved browsing memory | [day](v8-reference/screens/native-memory-saved-phone-day.png) · [night](v8-reference/screens/native-memory-saved-phone-night.png) | Kept as v8 (snackbars) | 03 §12, B40 | P2 |
| `native-nursery` | Browser · Fieldwork Nursery | [day](v8-reference/screens/native-nursery-phone-day.png) · [night](v8-reference/screens/native-nursery-phone-night.png) | Kept as v8 with review fixes | reviews/browser.md | P2 |
| `native-order-confirmed` | Browser · Nursery order confirmation | [day](v8-reference/screens/native-order-confirmed-phone-day.png) · [night](v8-reference/screens/native-order-confirmed-phone-night.png) | Kept as v8, calmer | 04 §5, B40 | P2 |
| `native-payment` | Android · Your turn | [day](v8-reference/screens/native-payment-phone-day.png) · [night](v8-reference/screens/native-payment-phone-night.png) | Kept as v8, calmer | 04 §5, B40 | P0 |
| `native-payment-app` | Browser · UPI confirmation preview | [day](v8-reference/screens/native-payment-app-phone-day.png) · [night](v8-reference/screens/native-payment-app-phone-night.png) | Kept as v8, calmer | 04 §5, B40 | P1 |
| `native-personal-tabs` | Android · Personal tabs | [day](v8-reference/screens/native-personal-tabs-phone-day.png) · [night](v8-reference/screens/native-personal-tabs-phone-night.png) | Replaced by v9 | 03 §4 | P0 |
| `native-private-article` | Browser · Private article | [day](v8-reference/screens/native-private-article-phone-day.png) · [night](v8-reference/screens/native-private-article-phone-night.png) | Replaced by v9 | 03 §3 | P1 |
| `native-private-home` | Browser · Private new tab | [day](v8-reference/screens/native-private-home-phone-day.png) · [night](v8-reference/screens/native-private-home-phone-night.png) | Replaced by v9 | 03 §3.4 (Private new tab) | P2 |
| `native-private-menu` | Browser · Private browser menu | [day](v8-reference/screens/native-private-menu-phone-day.png) · [night](v8-reference/screens/native-private-menu-phone-night.png) | Replaced by v9 | 03 §5 | P1 |
| `native-private-results` | Browser · Private search results | [day](v8-reference/screens/native-private-results-phone-day.png) · [night](v8-reference/screens/native-private-results-phone-night.png) | Replaced by v9 | 03 §3.2 | P2 |
| `native-private-search` | Browser · Private search | [day](v8-reference/screens/native-private-search-phone-day.png) · [night](v8-reference/screens/native-private-search-phone-night.png) | Replaced by v9 | 03 §3.2 | P2 |
| `native-private-tabs` | Android · Private tabs | [day](v8-reference/screens/native-private-tabs-phone-day.png) · [night](v8-reference/screens/native-private-tabs-phone-night.png) | Replaced by v9 | 03 §4 | P1 |
| `native-search-results` | Browser · Web search results | [day](v8-reference/screens/native-search-results-phone-day.png) · [night](v8-reference/screens/native-search-results-phone-night.png) | Replaced by v9 | 03 §3.2 | P2 |
| `native-site-info` | Browser · Site information | [day](v8-reference/screens/native-site-info-phone-day.png) · [night](v8-reference/screens/native-site-info-phone-night.png) | Replaced by v9 | 03 §8 | P1 |
| `native-toolbar` | Android · Personal tab | [day](v8-reference/screens/native-toolbar-phone-day.png) · [night](v8-reference/screens/native-toolbar-phone-night.png) | Replaced by v9 | 03 §3 | P0 |

## Settings and appearance (23 families)

Tasks: RC6. Per-family findings: `reviews/settings-security-connections.md`.

| Family | Route | v8 reference | v9 status | Specified in | Priority |
|---|---|---|---|---|---|
| `kit` | /kit | [day](v8-reference/screens/kit-phone-day.png) · [night](v8-reference/screens/kit-phone-night.png) | Target: v8 design plus review fixes | reviews/settings-security-connections.md | P2 |
| `not-found` | * | [day](v8-reference/screens/not-found-phone-day.png) · [night](v8-reference/screens/not-found-phone-night.png) | Target: v8 design plus review fixes | reviews/settings-security-connections.md | P2 |
| `settings` | /settings | [day](v8-reference/screens/settings-phone-day.png) · [night](v8-reference/screens/settings-phone-night.png) | Target: v8 design plus review fixes | reviews/settings-security-connections.md | P0 |
| `settings-advanced` | /settings | [day](v8-reference/screens/settings-advanced-phone-day.png) · [night](v8-reference/screens/settings-advanced-phone-night.png) | Target: v8 design plus review fixes | reviews/settings-security-connections.md | P1 |
| `settings-appearance` | /settings | [day](v8-reference/screens/settings-appearance-phone-day.png) · [night](v8-reference/screens/settings-appearance-phone-night.png) | Target: v8 design plus review fixes | reviews/settings-security-connections.md | P1 |
| `settings-backup` | /settings?section=data | [day](v8-reference/screens/settings-backup-phone-day.png) · [night](v8-reference/screens/settings-backup-phone-night.png) | Target: v8 design plus review fixes | reviews/settings-security-connections.md | P1 |
| `settings-beta` | /settings | [day](v8-reference/screens/settings-beta-phone-day.png) · [night](v8-reference/screens/settings-beta-phone-night.png) | Target: v8 design plus review fixes | reviews/settings-security-connections.md | P2 |
| `settings-capacity` | /settings?section=planning | [day](v8-reference/screens/settings-capacity-phone-day.png) · [night](v8-reference/screens/settings-capacity-phone-night.png) | Target: v8 design plus review fixes | reviews/settings-security-connections.md | P1 |
| `settings-capture-token` | /settings?section=data | [day](v8-reference/screens/settings-capture-token-phone-day.png) · [night](v8-reference/screens/settings-capture-token-phone-night.png) | Target: v8 design plus review fixes | reviews/settings-security-connections.md | P1 |
| `settings-data` | /settings | [day](v8-reference/screens/settings-data-phone-day.png) · [night](v8-reference/screens/settings-data-phone-night.png) | Target: v8 design plus review fixes | reviews/settings-security-connections.md | P1 |
| `settings-delete` | /settings?section=data | [day](v8-reference/screens/settings-delete-phone-day.png) · [night](v8-reference/screens/settings-delete-phone-night.png) | Target: v8 design plus review fixes | reviews/settings-security-connections.md | P1 |
| `settings-planning` | /settings | [day](v8-reference/screens/settings-planning-phone-day.png) · [night](v8-reference/screens/settings-planning-phone-night.png) | Target: v8 design plus review fixes | reviews/settings-security-connections.md | P1 |
| `settings-reminders` | /settings | [day](v8-reference/screens/settings-reminders-phone-day.png) · [night](v8-reference/screens/settings-reminders-phone-night.png) | Target: v8 design plus review fixes | reviews/settings-security-connections.md | P1 |
| `settings-study` | /settings | [day](v8-reference/screens/settings-study-phone-day.png) · [night](v8-reference/screens/settings-study-phone-night.png) | Target: v8 design plus review fixes | reviews/settings-security-connections.md | P2 |
| `settings-study-advanced` | /settings | [day](v8-reference/screens/settings-study-advanced-phone-day.png) · [night](v8-reference/screens/settings-study-advanced-phone-night.png) | Target: v8 design plus review fixes | reviews/settings-security-connections.md | P2 |
| `settings-study-goal` | /settings?section=planning | [day](v8-reference/screens/settings-study-goal-phone-day.png) · [night](v8-reference/screens/settings-study-goal-phone-night.png) | Target: v8 design plus review fixes | reviews/settings-security-connections.md | P2 |
| `settings-subject-algebra` | /settings?section=subjects | [day](v8-reference/screens/settings-subject-algebra-phone-day.png) · [night](v8-reference/screens/settings-subject-algebra-phone-night.png) | Target: v8 design plus review fixes | reviews/settings-security-connections.md | P2 |
| `settings-subject-analysis` | /settings?section=subjects | [day](v8-reference/screens/settings-subject-analysis-phone-day.png) · [night](v8-reference/screens/settings-subject-analysis-phone-night.png) | Target: v8 design plus review fixes | reviews/settings-security-connections.md | P2 |
| `settings-subject-new` | /settings?section=subjects | [day](v8-reference/screens/settings-subject-new-phone-day.png) · [night](v8-reference/screens/settings-subject-new-phone-night.png) | Target: v8 design plus review fixes | reviews/settings-security-connections.md | P2 |
| `settings-subject-topology` | /settings?section=subjects | [day](v8-reference/screens/settings-subject-topology-phone-day.png) · [night](v8-reference/screens/settings-subject-topology-phone-night.png) | Target: v8 design plus review fixes | reviews/settings-security-connections.md | P2 |
| `settings-subjects` | /settings | [day](v8-reference/screens/settings-subjects-phone-day.png) · [night](v8-reference/screens/settings-subjects-phone-night.png) | Target: v8 design plus review fixes | reviews/settings-security-connections.md | P2 |
| `settings-tutor` | /settings | [day](v8-reference/screens/settings-tutor-phone-day.png) · [night](v8-reference/screens/settings-tutor-phone-night.png) | Target: v8 design plus review fixes | reviews/settings-security-connections.md | P1 |
| `settings-tutor-connect` | /settings?section=tutor | [day](v8-reference/screens/settings-tutor-connect-phone-day.png) · [night](v8-reference/screens/settings-tutor-connect-phone-night.png) | Target: v8 design plus review fixes | reviews/settings-security-connections.md | P1 |

## Security and consent (7 families)

Tasks: RC6. Per-family findings: `reviews/settings-security-connections.md`.

| Family | Route | v8 reference | v9 status | Specified in | Priority |
|---|---|---|---|---|---|
| `oauth-consent` | /lemma/oauth/consent/ | [day](v8-reference/screens/oauth-consent-phone-day.png) · [night](v8-reference/screens/oauth-consent-phone-night.png) | Target: v8 design plus review fixes | reviews/settings-security-connections.md | P2 |
| `oauth-consent-ready` | /lemma/oauth/consent/ | [day](v8-reference/screens/oauth-consent-ready-phone-day.png) · [night](v8-reference/screens/oauth-consent-ready-phone-night.png) | Target: v8 design plus review fixes | reviews/settings-security-connections.md | P0 |
| `oauth-consent-study` | /lemma/oauth/consent/ | [day](v8-reference/screens/oauth-consent-study-phone-day.png) · [night](v8-reference/screens/oauth-consent-study-phone-night.png) | Target: v8 design plus review fixes | reviews/settings-security-connections.md | P0 |
| `settings-security` | /settings | [day](v8-reference/screens/settings-security-phone-day.png) · [night](v8-reference/screens/settings-security-phone-night.png) | Target: v8 design plus review fixes | reviews/settings-security-connections.md | P0 |
| `settings-security-granted` | /settings?section=security | [day](v8-reference/screens/settings-security-granted-phone-day.png) · [night](v8-reference/screens/settings-security-granted-phone-night.png) | Target: v8 design plus review fixes | reviews/settings-security-connections.md | P1 |
| `sign-in` | /sign-in | [day](v8-reference/screens/sign-in-phone-day.png) · [night](v8-reference/screens/sign-in-phone-night.png) | Target: v8 design plus review fixes | reviews/settings-security-connections.md | P2 |
| `sign-in-provider` | /sign-in | [day](v8-reference/screens/sign-in-provider-phone-day.png) · [night](v8-reference/screens/sign-in-provider-phone-night.png) | Target: v8 design plus review fixes | reviews/settings-security-connections.md | P2 |

## Connections (6 families)

Tasks: RC6. Per-family findings: `reviews/settings-security-connections.md`.

| Family | Route | v8 reference | v9 status | Specified in | Priority |
|---|---|---|---|---|---|
| `connections` | /connections | [day](v8-reference/screens/connections-phone-day.png) · [night](v8-reference/screens/connections-phone-night.png) | Target: v8 design plus review fixes | reviews/settings-security-connections.md | P1 |
| `settings-integrations` | /settings | [day](v8-reference/screens/settings-integrations-phone-day.png) · [night](v8-reference/screens/settings-integrations-phone-night.png) | Target: v8 design plus review fixes | reviews/settings-security-connections.md | P1 |
| `settings-integrations-arxiv` | /settings?section=integrations | [day](v8-reference/screens/settings-integrations-arxiv-phone-day.png) · [night](v8-reference/screens/settings-integrations-arxiv-phone-night.png) | Target: v8 design plus review fixes | reviews/settings-security-connections.md | P2 |
| `settings-integrations-connected` | /settings?section=integrations | [day](v8-reference/screens/settings-integrations-connected-phone-day.png) · [night](v8-reference/screens/settings-integrations-connected-phone-night.png) | Target: v8 design plus review fixes | reviews/settings-security-connections.md | P1 |
| `settings-integrations-github` | /settings?section=integrations | [day](v8-reference/screens/settings-integrations-github-phone-day.png) · [night](v8-reference/screens/settings-integrations-github-phone-night.png) | Target: v8 design plus review fixes | reviews/settings-security-connections.md | P2 |
| `settings-integrations-youtube` | /settings?section=integrations | [day](v8-reference/screens/settings-integrations-youtube-phone-day.png) · [night](v8-reference/screens/settings-integrations-youtube-phone-night.png) | Target: v8 design plus review fixes | reviews/settings-security-connections.md | P2 |

## Component library (8 families)

Tasks: RC8. Per-family findings: `reviews/life-today-components-suggested.md`.

| Family | Route | v8 reference | v9 status | Specified in | Priority |
|---|---|---|---|---|---|
| `components-default` | Component library | [day](v8-reference/screens/components-default-phone-day.png) · [night](v8-reference/screens/components-default-phone-night.png) | Target: v8 design plus review fixes | reviews/life-today-components-suggested.md | P1 |
| `components-disabled` | Component library | [day](v8-reference/screens/components-disabled-phone-day.png) · [night](v8-reference/screens/components-disabled-phone-night.png) | Target: v8 design plus review fixes | reviews/life-today-components-suggested.md | P2 |
| `components-empty` | Component library | [day](v8-reference/screens/components-empty-phone-day.png) · [night](v8-reference/screens/components-empty-phone-night.png) | Target: v8 design plus review fixes | reviews/life-today-components-suggested.md | P1 |
| `components-error` | Component library | [day](v8-reference/screens/components-error-phone-day.png) · [night](v8-reference/screens/components-error-phone-night.png) | Target: v8 design plus review fixes | reviews/life-today-components-suggested.md | P2 |
| `components-loading` | Component library | [day](v8-reference/screens/components-loading-phone-day.png) · [night](v8-reference/screens/components-loading-phone-night.png) | Target: v8 design plus review fixes | reviews/life-today-components-suggested.md | P2 |
| `components-pressed` | Component library | [day](v8-reference/screens/components-pressed-phone-day.png) · [night](v8-reference/screens/components-pressed-phone-night.png) | Target: v8 design plus review fixes | reviews/life-today-components-suggested.md | P1 |
| `components-shell` | Component library | [day](v8-reference/screens/components-shell-phone-day.png) · [night](v8-reference/screens/components-shell-phone-night.png) | Target: v8 design plus review fixes | reviews/life-today-components-suggested.md | P1 |
| `components-today-feedback` | Component library | [day](v8-reference/screens/components-today-feedback-phone-day.png) · [night](v8-reference/screens/components-today-feedback-phone-night.png) | Target: v8 design plus review fixes | reviews/life-today-components-suggested.md | P2 |

## Suggested features (v8 extras) (5 families)

Tasks: RC3, RC8. Per-family findings: `reviews/life-today-components-suggested.md`.

| Family | Route | v8 reference | v9 status | Specified in | Priority |
|---|---|---|---|---|---|
| `money-v7-cash-check` | /suggested/money/cash-check | [day](v8-reference/screens/money-v7-cash-check-phone-day.png) · [night](v8-reference/screens/money-v7-cash-check-phone-night.png) | Target: v8 design plus review fixes | reviews/life-today-components-suggested.md | P1 |
| `money-v7-hub` | /suggested/money | [day](v8-reference/screens/money-v7-hub-phone-day.png) · [night](v8-reference/screens/money-v7-hub-phone-night.png) | Target: v8 design plus review fixes | reviews/life-today-components-suggested.md | P1 |
| `money-v7-supply-check` | /suggested/money/supply-check | [day](v8-reference/screens/money-v7-supply-check-phone-day.png) · [night](v8-reference/screens/money-v7-supply-check-phone-night.png) | Target: v8 design plus review fixes | reviews/life-today-components-suggested.md | P2 |
| `product-planning-goal-edit` | /suggested/product-planning-goal-edit | [day](v8-reference/screens/product-planning-goal-edit-phone-day.png) · [night](v8-reference/screens/product-planning-goal-edit-phone-night.png) | Target: v8 design plus review fixes | reviews/life-today-components-suggested.md | P2 |
| `product-planning-goals` | /suggested/product-planning-goals | [day](v8-reference/screens/product-planning-goals-phone-day.png) · [night](v8-reference/screens/product-planning-goals-phone-night.png) | Target: v8 design plus review fixes | reviews/life-today-components-suggested.md | P1 |
