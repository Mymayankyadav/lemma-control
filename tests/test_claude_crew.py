"""Claude crew (Mayank, 6 Dec 2026): GPT is out of a task's flow; Control's Claude sessions build and review it."""
import unittest

from foreman import render
from foreman.engine import compute
from foreman.orders import chat_prompt_list, plan
from tests.helpers import order, pr, ready, sha, task, tasks, verdict, world


def run(w, st=None):
    st = st if st is not None else {}
    views, _ = compute(w, st)
    acts, esc = plan(views, w, st)
    return acts, esc, views


class ClaudeCrew(unittest.TestCase):
    def test_review_files_no_order_and_asks_control(self):
        h = sha(1)
        w = world(tasks(task("X2", crew="claude")), {"X2": [pr(1, head=h, readies=[ready(h)])]})
        acts, esc, views = run(w)
        self.assertEqual([a for a in acts if a.op == "file"], [])
        self.assertTrue(any("X2 (Claude crew)" in text and "Claude reviewers" in text for _, text in esc))
        self.assertIn("Claude crew", render.next_action(views["X2"], [], w.settings))

    def test_other_tasks_still_get_reviewers(self):
        h = sha(1)
        w = world(tasks(task("X2", crew="claude"), task("X3")),
                  {"X2": [pr(1, head=h, readies=[ready(h)])], "X3": [pr(2, head=sha(2), readies=[ready(sha(2))])]})
        acts, _, _ = run(w)
        self.assertEqual([(a.kind, a.task) for a in acts if a.op == "file"], [("reviewer", "X3")])

    def test_approval_from_controls_order_counts(self):
        h = sha(1)
        p = pr(1, head=h, readies=[ready(h)], verdicts=[verdict("approve", f"R-X2-{h[:7]}-1", h)],
               checks={"gate": "success", "pr-gate": "success"})
        w = world(tasks(task("X2", crew="claude")), {"X2": [p]})
        _, _, views = run(w)
        self.assertEqual(views["X2"].approvals, 1)
        # the same verdict on an ordinary task is unknown to the foreman
        w2 = world(tasks(task("X2")), {"X2": [p]})
        _, _, views2 = run(w2)
        self.assertEqual(views2["X2"].approvals, 0)

    def test_no_chat_prompt_and_no_codex_continuation(self):
        h = sha(1)
        p = pr(1, head=h, readies=[ready(h)], verdicts=[verdict("rework", f"R-X2-{h[:7]}-1", h)])
        w = world(tasks(task("X2", crew="claude")), {"X2": [p]}, chats_only=False, codex_first=True)
        acts, esc, views = run(w)
        self.assertEqual([a for a in acts if a.op == "file"], [])
        self.assertEqual(chat_prompt_list(views, w, []), [])
        self.assertTrue(any("Control continues the Claude builder" in text for _, text in esc))

    def test_open_gpt_order_is_closed(self):
        h = sha(1)
        w = world(tasks(task("X2", crew="claude")), {"X2": [pr(1, head=h, readies=[ready(h)])]},
                  orders=[order(f"R-X2-{h[:7]}-1", "reviewer", "X2")])
        acts, _, _ = run(w)
        self.assertTrue(any(a.op == "close" and "Claude crew" in a.reason for a in acts))


if __name__ == "__main__":
    unittest.main()
