import unittest

from foreman.engine import compute
from foreman.orders import plan
from tests.helpers import ago, pr, sha, task, tasks, verdict, world


class StackedSpecQuestion(unittest.TestCase):
    def test_spec_question_waits_for_control_during_stacked_prereview(self):
        board = tasks(task("A1"), task("A2", needs=["A1"]))
        head = sha(2)
        order = f"R-A2-{head[:7]}-1"
        question = verdict("spec", order, head, at=10)
        child = pr(2, head=head, body="Waiting for base: #1", verdicts=[question])
        state = {"orders": {order: {"kind": "reviewer", "task": "A2", "head": head}}}
        w = world(board, {"A1": [pr(1)], "A2": [child]}, stacked_starts=True, prereview_stacked=True)
        views, escalations = compute(w, state)
        actions, _ = plan(views, w, state)
        self.assertEqual(views["A2"].state, "spec-question")
        self.assertTrue(any(key.startswith("spec:A2:") for key, _ in escalations))
        self.assertFalse(any(a.op == "file" and a.task == "A2" for a in actions))

        w.spec_changed["A2"] = ago(2)
        views, _ = compute(w, state)
        actions, _ = plan(views, w, state)
        self.assertEqual(views["A2"].state, "rework")
        self.assertTrue(any(a.kind == "continue" and a.task == "A2" for a in actions))
