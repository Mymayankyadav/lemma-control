# 19 · Site access you grant and revoke

**6 December 2026 · decision D26 · tasks B27, OS-L38, A20, P10**

## Why

The rule engine that B11 and B22 built is stricter than plan 04. It lets the AI act only on the sites in its installed defaults (`personal/rules/site-rules.yaml`, P5: 17 sites today). Every other site is blocked, even for reading. A new site meant a PR and a new app build. Mayank wants the list to change while he uses Lemma. The AI asks for access to a new site. He grants it on the phone with his passkey, and he can revoke any site at any time.

## How it works

1. **The AI asks.** On a site that is not on the list, the AI's step is refused with "not on your site list". The AI may then ask for access: the exact origin, the level it wants and why (the task you gave). It asks through `browser_request_site` (OS-L38) or the Drive session.
2. **Never-ask list.** Banks, UPI and wallet apps, payment gateways, government ID and tax sites, and password managers are on a never-ask list in the personal rules (P10). The engine refuses a request for such a site, or any of its subdomains, before any sheet appears. The AI is told the site is never available to it. Changing that list takes a PR.
3. **You decide on the phone.** The approval sheet shows the site, the reason and two choices.
   - **Access:** Read only (preselected; open and read) or Everyday (browse, type, sign in). In Everyday, sending, ordering, deleting, account changes and code or password fills still need your passkey on each step, and payment still hands over to your UPI app (D21–D23).
   - **How long:** This session only (preselected) or Until I revoke.

   Approve with passkey signs a site grant with the phone's rules key (A5) and its per-use approval key (A18). This is the same pair that loosens a class rule (B22). Don't refuses, and so does the sheet timing out after 2 minutes.
4. **The engine checks every step.** A granted site gets its level's group (`reference` or `general`, never `transaction`). The engine accepts a grant only if both signatures verify, it is for this owner and phone (and this session, for a session grant), it has not expired, it has not been revoked, and the site is not on the never-ask list. A grant cannot change the group of a site already in the installed list.
5. **You revoke anywhere.** Settings › Connections and security › Site access lists every site: the installed ones and the granted ones, with level, duration and since when. Revoke works on the phone, the website and the iPad, because it only makes things stricter. Revoking a granted site deletes the grant and records its ID, so a copy is refused. Revoking an installed site adds a site-level Block, the tightening B11 already supports. The phone applies a revocation before the AI's next step, also in a running session. Granting is only ever on the phone.
6. **Audit.** Every request, grant, refusal and revocation is a row in What it saw (OS-L14).

## Tasks

| ID | Repo | What | Needs |
|---|---|---|---|
| B27 🔒 | lemma-browser | Site grants and the never-ask list in the rule engine | B25 |
| OS-L38 🔒 | lemma | Contracts, `browser_request_site`, the grants mirror table, and Site access with Revoke on every device | OS-F3, B27 |
| A20 🔒 | lemma-android | The phone side: request check, approval sheet, grant store, revocation (phone and website), audit | B27, OS-L38, A19 |
| P10 | lemma-private | The never-ask list in the personal rules (rules format version 3) | B27 |

This comes after the 8 December beta: the Drive host (AF1, A19) it lives in is not in the beta. B27 starts once B25 merges, so lemma-browser's builders stay on the beta path first.
