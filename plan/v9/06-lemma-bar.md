# 06 · The Lemma bar: one search for the web, your money and everything you saved

**Lemma v9 plan · 8 December 2026.** You described this as a search bar "clearly made for the Lemma app" that should now also search the web directly, answer money questions, and find anything already in the database, such as saved links. The **Lemma bar** does that. It is one engine with one look, used in three places: the workspace (every header's search and Ctrl/Cmd+K), the browser's omnibox (`03` §3.2) and Money (scoped).

Mockups: `mockups/index.html`, screens S1–S8.

## 1. What you can type

| You type | Top result | Then |
|---|---|---|
| `wikipedia.org` or a URL | **Go to wikipedia.org** (opens the mini browser or full browser, `05`) | History and bookmarks for that site |
| `eigenvalues` | Your Lemma items: cards, concepts, notes, book sections, sources | Web suggestions, then **Search the web for "eigenvalues"**, then **Ask Claude** |
| `how much did I spend on food in november` | **Money answer:** ₹4,820 on Food · Nov 2026 · 23 entries | Matching entries, then Open in Money |
| `uber` | Money entries and payees for Uber (masked if amounts are hidden) | Saved links, then the web |
| `orchid` | **Saved links:** pages you captured or kept in collections, and bookmarks on this phone | Notes, memories, then the web |
| `12% of 4,850` or `3.5 km in miles` | **Answer:** 582 · 2.17 mi | Copy |
| `days until 14 march` | **Answer:** 96 days · Sun 14 Mar 2027 | Add as a deadline |
| `/timer 25`, `/task Buy filter`, `/log ₹250 lunch`, `/research solar tariffs` | The **command**, with a preview | Enter runs it; Undo appears in a snackbar |
| `@tabs physics` (Chrome-style scopes) | Open tabs matching "physics" | |
| Anything, plus Ask | **Ask Claude about "…"** is always available as the last row | It sends only your words unless you add context |

## 2. Anatomy

```
┌──────────────────────────────────────────────┐
│ 🔍 how much did I spend on food in nov   ✕   │  field, 56 px, autofocus
│ (All) (Web) (Lemma) (Money) (Browser) (Ask) │  scope chips, scrollable
├──────────────────────────────────────────────┤
│ MONEY                                        │
│ ₹4,820 on Food in November 2026              │  answer card (one per query)
│ 23 entries · ▲ 12% from October  Open ›     │
│ Swiggy · ₹386 · 28 Nov                       │  supporting rows
│ Zomato · ₹249 · 26 Nov                       │
│ LEMMA                                        │
│ ▢ Card · Food diary prompts                  │
│ WEB                                          │
│ 🔍 how much did I spend on food in nov…      │  search the web
│ ✦ Ask Claude about "how much did I spend…"   │
└──────────────────────────────────────────────┘
```

- **Groups** have a small uppercase label and at most 4 rows each ("Show all 12" expands the group in place). They are ordered by the best match in each group, except that answers and commands always come first, and Ask is always last.
- **Rows** are 56 px with a leading icon or favicon, a title (matches in bold), a secondary line (where it is from: "Card · Linear algebra", "Saved in collection Orchids · 3 Nov", "Bookmark · on this phone"), and a trailing action (Open › or a kind-specific action such as Start review, Resume reading, Copy).
- **Keyboard:**
  - ↑ and ↓ move between rows; Enter opens.
  - Alt+Enter opens a web or saved link in the mini browser.
  - Ctrl+Enter searches the web directly.
  - Tab and Shift+Tab move between scope chips; Esc closes.
  - On phones, the keyboard's action key says **Go** for URLs and **Search** otherwise.
- **Empty state (before you type):**
  - Recents (5, kept on this device)
  - **Pinned** (anything you pin with a long-press)
  - One suggestion line, chosen from what is true now, such as "12 reviews due · Start" or "Resume *Linear Algebra Done Right* · p. 41"
  - A hint line: "Try: `/timer 25` · `spent on travel this month` · `@tabs`"
- **Accessibility:** combobox with listbox semantics, as the existing sheet. Each group is announced with its count, and the answer card is read first ("Money answer: ₹4,820 on Food in November").

## 3. Where it appears

| Place | Default scope | Notes |
|---|---|---|
| Any header's Search and Ctrl/Cmd+K (today's Search sheet) | All | The sheet becomes the Lemma bar overlay: full screen on phones, a centred 640 px panel on wide screens. |
| **Today: a full-width bar at the top** | All | Needs D27 (Today's layout is frozen). Without D27, Today keeps its search button, which opens the same overlay. |
| Browser omnibox (phone) | All, web first | Same engine. Web suggestions and "Search the web" rank above Lemma for non-Lemma-looking text. Enter searches the web. |
| Money (`/money` routes) | Money | Keeps today's Money search behaviour (`[data-money-search]`), now with answers. Clear the chip to search everything. |
| Reader | This book | "Search inside your books" uses the existing `reader_search`. Clearing the chip gives the full Lemma bar. |
| Android launcher shortcut "Search Lemma" (long-press the app icon) | All | Static shortcut (A23) |

## 4. Engine: providers, ranking, budgets

```
 query ──► intent detection ──► providers in parallel (budgets) ──► merge + rank ──► groups
            url · maths · money · command · scope prefix
```

| Provider | Data | Where it runs | Budget | Notes |
|---|---|---|---|---|
| **Go to** | URL or bare host (OS-L39's rule) | Client | 0 ms | First row when the text is an address |
| **Commands** | `/task`, `/note`, `/timer`, `/log`, `/review`, `/research`, `/read`, `/settings …` | Client registry | 0 ms | Each command shows a preview and is reversible |
| **Answers** | Arithmetic, percentages, units, dates and durations | Client | 5 ms | Uses the existing safe maths parser (no `eval`). The units table is static. |
| **Money** | Answers and entries, payees, budgets, bills, wishlist, decisions | Client, from the Money snapshot (`moneySearchItems` + a new intent parser) | 20 ms | Only when Money is on and unlocked. Amounts are masked when hidden. Never sent to the server as a query. |
| **Lemma** | Everything in your account (§5) | Supabase RPC `search_everything` | 250 ms (results stream in when ready) | Owner-only. Prefix matching while you type. |
| **Browser** (phone) | Open tabs, bookmarks, history | Bridge `browserSearchLocal` (A23), Room on the phone | 50 ms | Personal tabs only. Private is never searched. |
| **Web suggestions** (phone) | Your search engine's suggestions | Bridge `browserSuggest` (A23), fetched natively | 300 ms | Only if Settings › Browser › Search suggestions is on. Never for text that looks like a secret (long digit runs, card or OTP patterns). |
| **Search the web** | One row | Client | 0 ms | Opens the browser with your engine (phone), or a new tab (website) |
| **Ask** | One row | Client | 0 ms | Hand-off to your chat with the query (existing `chatLink`); the Companion when in the browser |
| **Recents and pinned** | Device-local | Client | 0 ms | As today (`lemma.v7.recent`), plus pins |

**Ranking.** Each provider returns rows with a score from 0 to 1. The merge applies these rules:
1. Intent rows (Go to, Command, Answer, Money answer) are fixed at the top.
2. An exact title match of a Lemma item gets +0.3.
3. Recency gets up to +0.1, falling off over 30 days.
4. Items you opened from the bar before get up to +0.15 (device-local counts).
5. Groups are then ordered by their best row.
6. Results never jump under your finger. Rows that arrive late are added below the visible ones until you type again. This is Chrome's "stable results" rule.

**Money intent parser.** The parser is deterministic: patterns plus date parsing, with no model. It covers:
- spend or income in a category, on a payee or in total, over a period ("this month", "in November", "last 30 days", "since Diwali" when the date is known)
- balance and safe-to-spend
- the next bills and dues
- the last payment to a payee
- "can I afford ₹2,000 headphones", which opens Money's decision check with the amount and the item filled in

When nothing matches, the row is "Ask Money chat about '…'" (existing `moneyChat`).

## 5. "Anything in the database": the search index

Core has no single index today. Life has `life_search`, the Reader has `reader_search`, cards have `search_cards_page`, and sources have a tsvector on pages. One new additive migration (OS-L43) adds:

- **Table `search_documents`:**
  - `id`, `owner_id`, `kind`, `ref_id`, `title`, `body` (≤ 2,000 characters), `url`, `host`, `subject_id`, `updated_at`
  - `tsv` (generated: `setweight(to_tsvector('simple', title), 'A') || setweight(to_tsvector('simple', body), 'B')`)
  - Indexes: GIN on `tsv`; btree on `(owner_id, kind, updated_at desc)`; unique on `(kind, ref_id)`.
  - Owner-only RLS select policy. `revoke insert, update, delete, truncate … from anon, authenticated` (bug #1094).
- **Kinds:** `card`, `concept`, `note`, `source`, `book`, `book_section` (headings only), `task`, `calendar_block`, `deadline`, `project`, `memory`, `collection`, `collection_row` (with `url`), `capture`, `activity` (web and other kinds), `mail` (subject and snippet only, as indexed today), `proposal`, `pinned_answer`, `research_report`.
- **Triggers:** `after insert or update or delete` on each source table call one `security definer` function that upserts or deletes the matching row. They are new triggers on existing tables: additive, no change to existing rows. A one-time backfill inserts rows for existing items in batches.
- **RPC `search_everything(q text, kinds text[] default null, lim int default 40)`:**
  - Prefix matching on the last word: the query is split on whitespace, each word is quoted safely, and the last one gets `:*`.
  - Ranked by `ts_rank_cd` with title weight, plus a recency term.
  - Returns `kind, ref_id, title, snippet (ts_headline), url, host, updated_at, score`.
  - Security invoker; reads only through RLS. Grant execute to `authenticated`.
- **Not indexed:** Money (it stays client-side and lockable), browser history and bookmarks (they stay on the phone, B8 "Sync: Not"; see D35 for optional bookmark sync), page text of visited sites, and anything private.
- **Later, not in v9's first wave:** semantic matches for notes and memories, using the existing gte-small embeddings and rank fusion (`lemma_life.rank_memories`) as a second pass for queries of 3 or more words.

**Saved links** are the union of collection rows with a URL, captures with a URL, web activity, memories with a source URL, sources with a URL, and (on the phone) bookmarks. They are shown together as one group with where each was saved. That covers "already existing links".

## 6. Privacy

- Queries are not stored on the server. Recents and pins are device-local, and you can clear them (Settings › Privacy › Clear search history).
- Money queries never leave the device. Money results need Money unlocked and respect hidden amounts.
- Browser history and tabs are searched on the phone only. Private tabs never appear.
- Web suggestions are on the phone only, off by default on the website, and skip anything that looks like a number you shouldn't send.
- Ask sends only the text of your query unless you add context in the Companion.

## 7. Flags, tasks and decisions

- Core flag `universalSearch` (default off, on in beta defaults) switches the Search sheet to the Lemma bar (OS-L44).
- The index and RPC (OS-L43) ship first and are used only by the bar.
- Phone providers (OS-L45 and A23) follow.
- The Today bar needs **D27**.
- Optional bookmark sync, so the website and iPad can find bookmarks, is **D35**: opt-in, off by default.
