# Work items

Agent-sized items for the four repositories, written in the same shape as Lemma's `NEXT.md`, so each can be pasted into that repo's queue.

| File | Repo | IDs | Count |
|---|---|---|---|
| `lemma.md` | `lemma` (public, existing) | OS-L1 … OS-L26 | 26 |
| `lemma-browser.md` | `lemma-browser` (public, new) | B1 … B21 | 21 |
| `lemma-android.md` | `lemma-android` (public, new) | A1 … A15 | 15 |
| `lemma-private.md` | `lemma-private` (private, new) | P1 … P9 | 9 |

## How to use them

- **IDs are placeholders.** When you copy an `OS-L` item into `lemma`'s `NEXT.md`, give it the next N number and keep "(OS-L7)" in the title so cross-references in this plan still resolve. The other repos can keep `B`, `A` and `P` numbers.
- **Shape:** title; `Stage · Status · Needs · Assigned`; `Done =` (what you can check), `Tests:`, `Scope:` (the only paths the PR may touch), `Not:` (tempting work that belongs elsewhere).
- **Rules from `AGENTS.md` still apply:** under about 800 changed lines per PR (split if bigger), flags default off, additive migrations, review for `supabase/**`, a `docs/current/<ID>.md` note per item, no new dependency without your decision (release-plan D11).
- **Owner `rules:` PRs** are marked. They touch protected paths (`.github/**`) and only you can merge them.
- **Security-sensitive items** (marked 🔒) need your review even when CI is green: B11, B12, B13, B14, B15, B16, A5, A6, OS-L6, OS-L15, OS-L16, OS-L17, OS-L18, OS-L19.
- **Order:** follow `14-roadmap.md`. Within a phase, take the highest item whose `Needs` are done.

## Stages

| Stage | Roadmap phase |
|---|---|
| Foundations | 0 |
| Android | 1 |
| Life data | 2 |
| Life MCP | 3 |
| Browser | 4 |
| Drive | 5 |
| Unattended | 6 |
| Memory | 7 |
| Harden | 8 |
