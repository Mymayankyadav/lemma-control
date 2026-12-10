import unittest

from foreman.engine import compute
from foreman.orders import plan
from tests.helpers import pr, ready, sha, task, tasks, verdict, world


class EffectiveApprovalsTest(unittest.TestCase):
    def scenario(self, specs, *, lock=False):
        head = sha('b')
        order = f'R-OS-L7-{head[:7]}-1'
        votes = [verdict(kind, order, head, at=at, agent=agent) for kind, at, agent in specs]
        p = pr(7, repo='lemma', head=head, readies=[ready(head)], verdicts=votes,
               checks={'scope': 'success', 'fast-gate': 'success'})
        w = world(tasks(task('OS-L7', repo='lemma', lock=lock)), {'OS-L7': [p]}, codex_first=True)
        state = {'orders': {order: {'kind': 'reviewer', 'task': 'OS-L7', 'head': head}}}
        views, _ = compute(w, state)
        actions, _ = plan(views, w, state)
        return views['OS-L7'], [a.kind for a in actions if a.op == 'file']

    def test_later_fixed_verdict_revokes_that_reviewers_approval(self):
        view, filed = self.scenario([('approve', 5, None), ('fixed', 2, None)])
        self.assertEqual(view.approvals, 0)
        self.assertEqual(view.state, 'review')
        self.assertEqual(filed, ['reviewer'])

    def test_wrong_order_signature_cannot_satisfy_required_approval(self):
        view, filed = self.scenario([('approve', 2, 'chat-1#abcd')])
        self.assertEqual(view.approvals, 0)
        self.assertEqual(view.state, 'review')
        self.assertEqual(filed, ['reviewer'])

    def test_later_approval_supersedes_fixed_and_duplicate_approve_is_one(self):
        view, filed = self.scenario([('fixed', 5, None), ('approve', 2, None), ('approve', 1, None)])
        self.assertEqual((view.approvals, view.state, filed), (1, 'merging', []))

    def test_claude_order_signature_is_valid(self):
        order = f'R-OS-L7-{sha("b")[:7]}-1'
        view, filed = self.scenario([('approve', 2, f'claude-{order}')])
        self.assertEqual((view.approvals, view.state, filed), (1, 'merging', []))


if __name__ == '__main__':
    unittest.main()
