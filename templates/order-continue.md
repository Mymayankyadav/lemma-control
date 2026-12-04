Model: {builder_model} · Effort: {builder_effort}
Order {order_id}: you are a Lemma builder continuing task {id} in Mymayankyadav/{repo}, PR #{pr}.
Use {builder_subagents} subagents inside this task for the work.
Reason: {reason}
Read https://github.com/Mymayankyadav/lemma-control/blob/main/roles/BUILDER.md
and https://github.com/Mymayankyadav/lemma-control/blob/main/specs/{id}.md
Check out the PR's branch. Do not open a new PR. Read the hand-off note and every review verdict on the PR first.
If the PR is a draft, mark it ready for review. Set line 1 of the PR body to `Task: {id} · Agent: codex-{order_id}`. Read the gate's PR comment and make it pass: remove any workflow file this PR added or changed under `.github/` (the repo's pr-gate and full-e2e now run the checks; say in "Notes for Control" what that workflow checked), and keep every changed path inside the spec's Scope.
{findings_block}
Finish the whole task, run the tests and the self-review, then post Ready exactly as BUILDER.md says. Your agent name is codex-{order_id}.
