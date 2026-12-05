# 10 · How Money (N296) fits

Money is the most complete part of the Personal OS already: 47 migrations, a forecasting and decision engine, statement and CAS imports, Android SMS and UPI intake, a separate MCP profile with grants, and execution limited to reviewed handoffs that you complete in the UPI or Kite app. The Personal OS must not fork any of that. It reuses Money's patterns and gives Money a home in the new navigation.

## 1. Status taken as given

- One Owner-requested PR (#1907), all six flags (`money`, `moneySupplies`, `moneyInvest`, `moneyChat`, `moneyAdvanced`, `moneyExecute`) default off.
- Open before release: independent Supabase review, Android device qualification, provider configuration, Harden, your release decision (N295 in its plan).
- **Every Life item that touches `android/`, `supabase/`, Capture, Today, Calendar, Search or the Inbox waits for N296 to merge.** Life items that do not (contracts, tokens, `lemma-browser`, `lemma-private` bootstrap) can start now.

## 2. Where Money lives in the new navigation

| Today (N296) | Personal OS |
|---|---|
| Library detail screen at `/money` with Overview · Spend · Invest · Supplies · Decisions; five tabs unchanged (D-UI-1) | **Life › Money** opens the same screen at the same route. Nothing inside Money changes. The desktop rail's Library group keeps its Money entry |
| Money card on Today, "Hide Money on Today" setting | Today shows one **Life** card; Money's line ("₹560 safe today", blurred by default) is one row of it when `money` is on. Money's setting still hides it. Until both ship, Money keeps its own card |
| Money's Connections screen ("What it saw") | Becomes one section of the **Security centre**, which lists study, Money and Life connections together. The Money screen remains reachable from Money › Settings |

## 3. Shared mechanisms

| Mechanism | Money has | Life does | Later unification |
|---|---|---|---|
| Grants | `money_grants` (hashed token xor OAuth client, fixed scopes, purposes, ≤ 30 days), `money_grant_uses` | `life_grants`, `life_grant_uses`: same shape, own scope list, plus session grants and `requires_phone` | A read-only view `ai_connections_v` for the Security centre; no table merge |
| OAuth | D-MCP-1 recommends OAuth 2.1 through Supabase | Uses that same OAuth server and the same `/oauth/consent` page, with a Money section and a Life section | One consent page for all profiles |
| Inbox | `inbox_items_v` = study ∪ money | adds `life` to the union | — |
| App lock | Device screen lock through WebAuthn | Reused for the Security centre and high-risk approvals | — |
| Intake | `MoneyIntake` (consent bound to the owner, encrypted file-backed outbox, structured fields + hash) | `LemmaNotificationListener` routes to Money's parser unchanged and to activity parsers; the outbox code is generalised with a `domain` field | — |

**Intake refactor rule:** the A4 work item moves `MoneyNotificationListener` behind the router without changing `MoneyMessageParser`, its fixtures or its 105 synthetic parser cases. Money's tests must pass byte-for-byte before Activity parsing is added.

## 4. Orders and payments, without double counting

A Zepto order can appear three times: a Zepto notification ("Delivered"), a UPI debit alert ("₹420 paid to Zepto"), and a mail receipt. The rule:

- **Money is the only source of financial facts.** Life never stores amounts as money. An activity card may show "Paid ₹420 · in Money" only by linking to Money's matched entry.
- **Life is the source of order status.** Money's matching engine can use `life_activity_items` (merchant, time) as a weak hint for which merchant a UPI debit belongs to, recorded with an "activity hint" evidence grade, never as payment proof.

## 5. Decisions use lookups as untrusted options

Money's decision engine ("Should I buy pens?", meals, transport) accepts options from chat as untrusted inputs, and its N293 item says Lemma's servers must not call Swiggy, Zomato or Maps. The Personal OS keeps both rules:

1. In a chat, Claude calls `lookup(zepto, search, {q: "pens"})` (phone, recipe, your approval).
2. Claude passes the prices it saw to `money_evaluate` as options.
3. Money's proof card records them with the evidence grade **"web lookup, untrusted"** and the lookup's audit id, so you can see where each price came from.

Lemma's servers never fetch commerce sites; the phone does, inside your approved lookup window or a Drive session you are watching. A Drive collection (for example "Kettle prices") can be passed to `money_evaluate` the same way, with the evidence grade **"collected while driving, untrusted"**.

## 6. Execution stays human

Money's ceiling is level L2: it prepares a UPI intent or a Kite basket and you complete it in that app. The Personal OS adds nothing above that:

- In Drive and Watch, `upi:` and other app links are class `external` (fixed Block), payment gateways are blocked at the network, and payment steps are always your turn. Banking, UPI web apps and brokers (including Kite) start in the **Blocked for AI** group, so Claude cannot even open them.
- Lookup profiles never hold UPI, card or broker sessions (the connect checklist asks you to remove saved cards from those accounts).
- Kite's login handoff stays in a Custom Tab, as N285 designs it, never in the Lemma browser.
- No tool in any profile can trigger a handoff; only buttons in the Money screens can.

## 7. Conflicts to settle

| Topic | Money plan | Personal OS | Resolution |
|---|---|---|---|
| Today card | Money card after Targets | One Life card | Life card absorbs Money's row once both are released (item OS-L11); until then both exist, never duplicated |
| `home_summary` | adds `money` key | adds `life` key | Two separate compatible replacements, merged in order; each test asserts the other's key survives |
| Notification access | its own listener | unified listener | A4 refactor, Money tests unchanged |
| Server calls to commerce | forbidden (N293) | forbidden for the engine; allowed only for Lemma's read-only MCP proxy if Swiggy/Zomato approve you | The proxy is a separate `life-sync` job, never called by `money-engine` |
| OAuth timing | D-MCP-1 before N291 | Life profile needs it in Phase 3 | Build the consent page once (OS-L15) and let Money adopt it |
