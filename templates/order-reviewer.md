Model: {reviewer_model} · Effort: {reviewer_effort}
Order {order_id}: you are a Lemma reviewer. Review Mymayankyadav/{repo} PR #{pr} (task {id}) at head {head}.
Use at most {reviewer_subagents} subagent(s) for this review (Codex budget, Mayank 8 Dec 2026).
Read https://github.com/Mymayankyadav/lemma-control/blob/main/roles/REVIEWER.md
and https://github.com/Mymayankyadav/lemma-control/blob/main/REVIEW.md
and https://github.com/Mymayankyadav/lemma-control/blob/main/specs/{id}.md
{bundle_line}
{prior_rounds_line}
{prereview_line}
{prior_approval_line}
{hard_stop_line}
{e2e_claim_line}
Post exactly one verdict on the PR, signed "Order: {order_id} · Head: <sha> · Agent: codex-{order_id}".
{ready_rule_line}
