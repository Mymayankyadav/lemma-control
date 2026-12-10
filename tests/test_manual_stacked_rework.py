import unittest

from foreman.engine import compute
from foreman.orders import chat_prompt_list, fields_for, plan
from tests.helpers import pr, sha, task, tasks, verdict, world


class ManualStackedRework(unittest.TestCase):
    def test_manual_stacked_review_feedback_gets_a_continuation_prompt(self):
        board = tasks(task("A1"), task("A2", needs=["A1"]))
        head = sha(2)
        order = f"R-A2-{head[:7]}-1"
        child = pr(2, head=head, body="Waiting for base: #1")
        state = {"orders": {order: {"kind": "reviewer", "task": "A2", "head": head}}}
        w = world(board, {"A1": [pr(1)], "A2": [child]},
                  stacked_starts=True, prereview_stacked=True, chats_only=True)
        w.settings["max_open_prs"] = {"lemma-browser": 20}
        w.open_counts = {"lemma-browser": 20}
        views, _ = compute(w, state)
        self.assertFalse(any(v.id == "A2" for v in chat_prompt_list(views, w, [])))
        child.verdicts = [verdict("rework", order, head)]
        views, _ = compute(w, state)
        actions, _ = plan(views, w, state)
        self.assertFalse(any(a.kind == "continue" and a.task == "A2" for a in actions))
        picks = [v for v in chat_prompt_list(views, w, []) if v.id == "A2"]
        self.assertEqual(len(picks), 1)
        fields = fields_for("builder", picks[0], w, state)
        self.assertIn("Rework", fields["chat_brief"])
        self.assertIn("continues PR #2", fields["continuation_line"])
        self.assertIn("do not add `ready`", fields["stack_line"])

    def test_unstarted_stacked_task_respects_the_repo_limit(self):
        board = tasks(task("A1"), task("A2", needs=["A1"]), task("A3"))
        for count, expected in [(19, {"A2", "A3"}), (20, set()), (21, set())]:
            with self.subTest(count=count):
                w = world(board, {"A1": [pr(1)]}, stacked_starts=True, chats_only=True,
                          max_open_prs={"lemma-browser": 20})
                w.open_counts = {"lemma-browser": count}
                views, _ = compute(w, {})
                self.assertEqual(views["A2"].state, "early")
                self.assertEqual({v.id for v in chat_prompt_list(views, w, [])}, expected)

    def test_auto_mode_still_declines_new_work_at_the_limit(self):
        board = tasks(task("A1"), task("A2", needs=["A1"]))
        w = world(board, {"A1": [pr(1)]}, stacked_starts=True, codex_first=True,
                  max_open_prs={"lemma-browser": 20})
        w.open_counts = {"lemma-browser": 20}
        views, _ = compute(w, {})
        actions, _ = plan(views, w, {})
        self.assertEqual([a.task for a in actions if a.op == "file" and a.kind == "builder"], [])
        self.assertEqual(chat_prompt_list(views, w, []), [])
