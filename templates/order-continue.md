Model: {builder_model} · Effort: {builder_effort} · Subagents: {builder_subagents}
Order {order_id}: you are a Lemma builder continuing task {id} in Mymayankyadav/{repo}, PR #{pr}.
Reason: {reason}
Read https://github.com/Mymayankyadav/lemma-control/blob/main/roles/BUILDER.md
and https://github.com/Mymayankyadav/lemma-control/blob/main/specs/{id}.md
Check out the PR's branch. Do not open a new PR. Read the hand-off note and every review verdict on the PR first.
{findings_block}
Finish the whole task, run the tests and the self-review, then post Ready exactly as BUILDER.md says. Your agent name is codex-{order_id}.
