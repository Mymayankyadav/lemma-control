# lemma-control

The control plane for Lemma's four repositories: the rulebook, the task board, a spec per task, and the foreman that assigns work.

- **Rules:** [RULES.md](RULES.md) · **Review rubric:** [REVIEW.md](REVIEW.md) · **Decisions:** [DECISIONS.md](DECISIONS.md)
- **Roles:** [builder](roles/BUILDER.md) · [reviewer](roles/REVIEWER.md) · [Dot](roles/DOT.md) · [Control](roles/CONTROL.md)
- **Board:** issue #1 (live), [BOARD.md](BOARD.md) (generated), [board/tasks.yaml](board/tasks.yaml) (source)
- **Prompts for chats:** issue #2 · **Digest:** issue #3 · **Orders for Dot:** issues labelled `order`

Only Mayank's account writes here. Agents read; Dot comments `LAUNCHED` on order issues.

## Foreman

`foreman/` computes every task's state from `board/tasks.yaml` and live GitHub and writes the Board, Prompts and Digest issues; in `mode: live` it also files order issues for Dot ([spec](foreman/SPEC.md)).

- `python -m foreman status`: read-only report for Control (uses `GITHUB_TOKEN` or the `gh` CLI).
- `python -m foreman --dry-run run`: prints every write it would make, writes nothing.
- `python -m unittest discover -s tests -t .`: unit tests (Python 3.12, `pip install -r foreman/requirements.txt`).
- `.github/workflows/foreman.yml` runs it every 5 minutes once the repository variable `FOREMAN_ENABLED` is `true`.
