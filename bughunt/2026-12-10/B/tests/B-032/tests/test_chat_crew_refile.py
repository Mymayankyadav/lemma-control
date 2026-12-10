import unittest

from foreman.engine import compute
from foreman.orders import plan
from tests.helpers import order, pr, sha, task, tasks, verdict, world


class ChatCrewRefile(unittest.TestCase):
    def actions_for(self, crew):
        board = tasks(task("A2", crew=crew))
        head = sha(2)
        review = f"R-A2-{head[:7]}-1"
        child = pr(2, head=head, pushed=100, verdicts=[verdict("rework", review, head, at=80)])
        previous = order("C-A2-1", "continue", "A2", created=70, launched=60)
        w = world(board, {"A2": [child]}, orders=[previous],
                  missed_builds_to_chats=False, timing={"silent_minutes": 45})
        state = {"orders": {review: {"head": head}, previous.order_id: {"head": head}}}
        views, _ = compute(w, state)
        actions, _ = plan(views, w, state)
        return [(a.op, a.kind, a.order_id) for a in actions if a.task == "A2"]

    def test_silent_previous_build_does_not_schedule_another_after_chat_handoff(self):
        self.assertEqual(self.actions_for("chat"), [("close", "continue", "C-A2-1")])

    def test_same_missed_order_still_refiles_for_codex(self):
        self.assertEqual(self.actions_for(None), [
            ("close", "continue", "C-A2-1"), ("file", "continue", "C-A2-2")])

    def files_during_claim(self, kind, agent, previous_order=True):
        from tests.helpers import ready

        board = tasks(task("A2"))
        head = sha(4)
        oid = f"R-A2-{head[:7]}-1" if kind == "reviewer" else "C-A2-1"
        item = pr(44, head=head, created=260, pushed=100, updated=2,
                  body=f"Task: A2 · Agent: {agent}",
                  readies=[ready(head, at=90)] if kind == "reviewer" else [])
        old = order(oid, kind, "A2", created=60)
        w = world(board, {"A2": [item]}, orders=[old] if previous_order else [],
                  missed_builds_to_chats=False, timing={"launch_timeout_minutes": 30})
        state = {"orders": {oid: {"head": head}}} if previous_order else {}
        views, _ = compute(w, state)
        actions, _ = plan(views, w, state)
        return views["A2"].chat_claim, [(a.op, a.kind) for a in actions]

    def test_temporary_claim_suppresses_missed_reviews_and_continuations(self):
        for kind in ("reviewer", "continue"):
            with self.subTest(kind=kind):
                claim = "chat-56565#bbbb"
                self.assertEqual(self.files_during_claim(kind, claim), (claim, [("close", kind)]))
                self.assertEqual(self.files_during_claim(kind, claim, previous_order=False), (claim, []))

    def test_no_temporary_claim_preserves_normal_timeout_retry(self):
        for kind in ("reviewer", "continue"):
            with self.subTest(kind=kind):
                self.assertEqual(self.files_during_claim(kind, "codex-B-A2-1"),
                                 ("", [("close", kind), ("file", kind)]))
