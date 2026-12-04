Model: {builder_model} · Effort: {builder_effort}
Order {order_id}: you are a Lemma builder. Task {id} in Mymayankyadav/{repo}.
Use {builder_subagents} subagents inside this task for the work.
Read https://github.com/Mymayankyadav/lemma-control/blob/main/roles/BUILDER.md
and https://github.com/Mymayankyadav/lemma-control/blob/main/specs/{id}.md
{continuation_line}
Open (or continue) the PR "{pr_title}" within 10 minutes; that claims the task. Your agent name is codex-{order_id}.
Build all of it with your subagents. Do not split it or leave parts for later.
Run the tests and the self-review, then post Ready exactly as BUILDER.md says.
