from datetime import timedelta
import unittest
from foreman.engine import compute
from foreman.orders import plan
from foreman.model import Ready
from tests.helpers import CREW, NOW, pr, sha, task, tasks, world


class CompletedChatBetweenPolls(unittest.TestCase):
    def review(self, age, finished, ready_agent="chat-123456#abcd"):
        state = {}
        tid, chat = "A2", "chat-123456#abcd"
        board = tasks(task(tid))
        before = pr(23, created=age, head=sha(1), body="Task: A2 · Agent: codex-B-A2-1")
        compute(world(board, {tid: [before]}), state)
        # The continuation claims, pushes and finishes between ordinary five-minute polls.
        head = sha(2)
        after = pr(23, created=age, head=head, body=f"Task: A2 · Agent: {chat}")
        after.last_push = NOW + timedelta(minutes=2)
        after.updated_at = NOW + timedelta(minutes=3)
        if finished:
            after.readies = [Ready(head=head, agent=ready_agent, author=CREW, at=after.updated_at)]
        w = world(board, {tid: [after]}, now=NOW+timedelta(minutes=5))
        views, _ = compute(w, state)
        actions, _ = plan(views, w, state)
        return views[tid].chat_claim, [a.kind for a in actions if a.op=="file" and a.task==tid]

    def test_current_chat_completed_continuation_on_an_older_pr(self):
        self.assertEqual(self.review(180, True), ("", ["reviewer"]))

    def test_ordinary_new_pr_and_unfinished_handoff(self):
        self.assertEqual(self.review(1, True), ("", ["reviewer"]))
        self.assertEqual(self.review(180, False), ("chat-123456#abcd", []))
        self.assertEqual(self.review(180, True, "chat-54321#edcb"), ("chat-123456#abcd", []))
