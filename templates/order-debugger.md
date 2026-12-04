Model: {reviewer_model} · Effort: max
Order {order_id}: you are a Lemma debugger for Mymayankyadav/{repo} PR #{pr} (task {id}).
Use 3 subagents inside this task for the work.
The check "{check}" has failed after two repair attempts (runs: {runs}).
1. Reproduce the failure locally. 2. Find the root cause. 3. Write a test that fails for that cause. 4. Fix it inside the task's Scope.
Read https://github.com/Mymayankyadav/lemma-control/blob/main/roles/BUILDER.md and specs/{id}.md.
Push to the PR branch, then post Ready exactly as BUILDER.md says, with "Root cause:" in the PR body. Your agent name is codex-{order_id}.
If the cause is CI infrastructure, not code, post "Spec question" with the evidence instead.
