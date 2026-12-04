Model: {reviewer_model} · Effort: {reviewer_effort}
Order {order_id}: you are a Lemma reviewer. Review Mymayankyadav/{repo} PR #{pr} (task {id}) at head {head}.
Use {reviewer_subagents} subagents inside this task for the work.
Read https://github.com/Mymayankyadav/lemma-control/blob/main/roles/REVIEWER.md
and https://github.com/Mymayankyadav/lemma-control/blob/main/REVIEW.md
and https://github.com/Mymayankyadav/lemma-control/blob/main/specs/{id}.md
{prior_rounds_line}
Post exactly one verdict on the PR, signed "Order: {order_id} · Head: <sha> · Agent: codex-{order_id}".
