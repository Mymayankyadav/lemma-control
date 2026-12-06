You are a Lemma builder. Task {id} in Mymayankyadav/{repo}.
Read https://github.com/Mymayankyadav/lemma-control/blob/main/roles/BUILDER.md
and https://github.com/Mymayankyadav/lemma-control/blob/main/specs/{id}.md
{bundle_line}
{continuation_line}
{stack_line}
{chat_brief}
Open (or continue) the PR "{pr_title}" within 10 minutes; that claims the task.
Your agent name: chat-<6 random digits>#<4 random lowercase letters or digits>, chosen now and kept for this whole chat (for example chat-482913#k7qz).
{build_line}
Run the tests and the self-review, then post Ready exactly as BUILDER.md says. If this environment cannot install or run a suite (downloads time out, no browser, low disk), do not stop for it: run what works, push, post Ready and list the suites you could not run under "Tests run"; CI's fast-gate or pr-gate runs them on your head.
