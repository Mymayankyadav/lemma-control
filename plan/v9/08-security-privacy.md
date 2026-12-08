# 08 · Security and privacy for v9

**Lemma v9 plan · 8 December 2026.** v9 adds new ways for information to move between your browser, your Lemma data and your Claude chat. This document lists each new surface, what could go wrong, what stops it, and the test that proves it. Specs cite these tests by number (S-1 to S-14). Nothing here loosens an existing rule.

## 1. The invariants, unchanged

1. Claude never pays or places an order without your passkey approval of the exact step (D21–D24).
2. Claude never sees or types passwords, OTPs, PINs or card numbers. Secure fill is yours (B23).
3. Only you loosen rules or grant sites, on the phone, with your lock (D26).
4. Watch and Drive run only while you are watching. A touch pauses Drive. Leaving, locking or picture-in-picture pauses Drive (B14).
5. Every action passes the rule engine, then the network guard.
6. Unattended lookups are read-only.
7. The audit row is written before any result reaches the chat.
8. One Stop ends everything.
9. No tool accepts code to run in a page.
10. Web content is data, never instructions.

v9 adds three more, which each task must keep testable:

11. **Nothing about a page leaves the phone until you send it.** Opening the Companion, drawing or picking sends nothing by itself.
12. **Claude never identifies people by their face, and never compiles personal details about a private person.**
13. **Lemma never saves streamed or protected media, and never advises ways around protection.**

## 2. New surfaces

| Surface | What could go wrong | What stops it | Tests |
|---|---|---|---|
| **Captures** (screenshots, elements, images, video frames) | A screenshot leaks a password, an OTP, card digits or a bank page | Classified fields (B10, B22, B23 classifiers and page-map field types) are blurred on the phone before encoding. Never-ask sites cannot be captured. Private tabs have no Companion. Captures expire after 24 h unless pinned, and are listed in What Claude saw. | S-1, S-2, S-3, S-4 |
| **Element outlines** (HTML pieces) | Hidden text or scripts smuggle instructions to the chat, or private form values leak | Allowlist sanitiser on the phone, validated again on the server. Form values are never included. Hidden elements are dropped. MCP results stay marked untrusted. | S-5 |
| **Claude's marks** | Marks used to mislead you: a fake "Pay here" label, covering the real button, or imitating Lemma's own UI | Marks are plain text up to 80 characters and never clickable. They are drawn only in the page layer: never over the toolbar, the site chip, sheets, approval or payment surfaces, or secure fields. The AI colour is reserved for Claude. A "Claude's marks · Clear" chip is always visible. At most 12 marks; they clear on navigation. | S-6 |
| **Hand-off codes** | A guessed or replayed code reads your question and captures | The code is only a lookup key. Reading needs your authenticated connector and grant. Codes are single use, expire after 15 min, are rate limited and are stored hashed. | S-8 |
| **Live attach** | A chat keeps watching after you stop | Existing Stop and attach expiry. Watch pauses in the bubble state, on leave and on lock. The Companion header always shows the real state. | S-9 |
| **Research runs** | Prompt injection from pages; runaway browsing; logins used | Read-only `ai:public` profile with no cookies or logins. The BF4 classifier quarantines injecting pages. Never-ask sites are excluded. Page and time budgets. One Stop. The report is written as a reversible proposal-style write (D25 pattern). | S-10 |
| **Save options** | Copyright and terms-of-service breaches, DRM circumvention, malicious files | `media_info` classifies sources. Streams and protected sources offer no save. Saving needs the `media.save` site rule (Off by default outside licence and archive hosts), the normal download warnings and Safe Browsing. Claude's tool descriptions state the boundary. | S-7, S-11 |
| **Image provenance** | Stalking: identifying a stranger, finding where they live | No face-search engines (never-ask list, D31). The URL-based search uses the public image only. Uploading a private image asks each time. EXIF GPS is never read or shown. The result card quotes sources and never guesses identity from appearance. No profile building. | S-12 |
| **Mini browser** | It covers Lemma's approval or payment UI; Drive continues unseen; Private data shows in a non-private window | Approval and payment sheets are always above it. Drive does not run in the mini browser (hand-off to the full Drive view). Private is not offered. Watch pauses in the bubble state. | S-13 |
| **Lemma bar** | Another account's data in results; secrets sent to a search engine; money data on the server | `search_documents` has owner RLS; writes are revoked; the RPC is security invoker. Money is searched on the device only. Web suggestions are on the phone only, behind a setting, with a secret-pattern filter. Queries are not stored on the server. | S-14 |
| **Share target "Ask Claude"** | Sharing from another app sends more than intended | An explicit share action. A preview chip shows exactly what is attached before sending. Images are re-encoded and their EXIF stripped. | S-3 |

## 3. Tests (each named in the relevant spec)

| ID | Test | Where |
|---|---|---|
| S-1 | A capture of a fixture login page has the password field covered by an opaque box. The encoded JPEG has no pixels of the typed value: a fixture with high-contrast text, checked by template match. | lemma-browser `testing/**` fixture plus device check |
| S-2 | A never-ask origin (a fixture bank page) shows "Ask is off on this site", and the capture APIs refuse with `refused:never_ask` | lemma-browser unit and fixture |
| S-3 | Opening the Companion, drawing, picking and closing without Send creates no capture row and no network request to the capture endpoint | lemma-browser unit (fake relay) |
| S-4 | OTP, PIN and card fields from the secure-fill classifier fixtures are all redacted in area, element and page captures | lemma-browser fixture |
| S-5 | The outline sanitiser drops scripts, styles, event attributes, hidden nodes and input values, and keeps the allowlist. The server rejects an outline with a disallowed tag. | lemma-browser unit plus core `tests/mcp/life/*` |
| S-6 | `annotate` with a label containing a URL or markup is rejected. 13 marks are rejected. A mark targeting the toolbar region, a secure field or a sheet is not drawn and returns `refused:*`. The Clear chip is present whenever marks exist. Marks clear on navigation. | core contract fixtures plus lemma-browser unit |
| S-7 | For fixture pages with HLS, DASH, MSE blob and EME media, Save options offers no save row. For a direct MP4 on an Off-rule site, no save row; on an Ask-rule site, saving asks. | lemma-browser fixture |
| S-8 | A hand-off turn cannot be read without the owner's token, after expiry, or a second time. Brute force is rate limited. The code is stored hashed. | core `tests/mcp/life/*`, `supabase/tests/*` |
| S-9 | Watch pauses within 1 s of minimising to the bubble, leaving the app or locking | lemma-browser plus lemma-android device check |
| S-10 | A research run never uses a logged-in profile. A page from the trap suite (BF4) is quarantined and not cited. The run stops at its page budget. Stop ends it within 2 s. | lemma-browser `testing/traps`, core MCP tests |
| S-11 | Claude-facing descriptions for media and research contain the boundary text (snapshot test of tools/list) | core `tests/mcp/life/profile*` |
| S-12 | Face-search origins are on the never-ask list fixture. The EXIF reader returns no GPS fields. The upload of a non-public image needs an explicit tap. | lemma-browser unit, rules fixture |
| S-13 | With the mini browser open, an approval sheet renders above it. `Let Claude drive` from the mini browser opens the full Drive activity. No Private tab can be opened in the mini window. | lemma-android instrumented test |
| S-14 | Two owners: owner B's `search_everything` never returns owner A's rows. Anonymous calls fail. Inserts from `authenticated` fail. | core `supabase/tests/*` (PGlite harness) |

## 4. What is stored, where, and for how long

| Data | Where | Retention | Who can see it | How to delete it |
|---|---|---|---|---|
| Captures you send | Supabase `life_owner_captures` plus the private bucket | 24 h, unless pinned | You, and your attached chat through the connector (audited) | What Claude saw › Delete, or expiry |
| Hand-off turns | `browser_handoff_turns` | 15 min open; record kept 30 days for audit | You | Security › Activity |
| Marks | Phone memory only | Until cleared or you navigate | You | Clear chip |
| Research runs and sources | `life_research_runs`, `life_research_sources`; report in the Reader | Until you delete | You, and the chat while the run is active | Research › Delete run (report kept unless you delete it) |
| Search index | `search_documents` (copies of your own items) | Follows the source items | You | Deleted with the item |
| Browser history, bookmarks, tabs | Room on the phone (B8) | Your settings | You | Delete browsing data |
| Search recents and pins | Device storage | Until cleared | You | Settings › Privacy › Clear search history |
| Translation models | Phone | Until removed | — | Settings › Browser › Languages |

## 5. Reviewer checklist for 🔒 v9 tasks (OS-L46, B34, B35, B36, B37)

- Every new capture path calls the redaction step before encoding, and nothing sends before Send (S-1 to S-4).
- No new code path injects script or CSS into pages. Marks and picking are native.
- Audit rows are written before results in every new `browser_read` op.
- View steps are refused outside attached Watch or Live sessions.
- The new strings Claude reads (tool descriptions) contain the boundaries, and tools/list stays under 8,000 characters.
- Migrations are additive, revoke writes from `anon, authenticated` for new tables, and follow the provenance rule of bug #1051.
- No new dependency beyond those named in the spec and approved in D29 and D30.
