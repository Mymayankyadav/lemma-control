import unittest

from foreman.collect import collect
from foreman.config import load_templates
from foreman.engine import compute
from foreman.orders import plan
from foreman.render import order_body
from tests.helpers import FakeGitHub, NOW, api_comment, api_commit, api_pr, settings, sha, task, tasks


class RecoveredReviewerTest(unittest.TestCase):
    def scenario(self, current_head, prior_state):
        issued_head = sha('a')
        oid = f'R-OS-L7-{issued_head[:7]}-1'
        body = order_body(load_templates(), 'reviewer', {
            'order_id': oid, 'repo': 'lemma', 'pr': 7, 'id': 'OS-L7', 'head': issued_head,
        })
        base = 'repos/Mymayankyadav/lemma'
        control = 'repos/Mymayankyadav/lemma-control'
        routes = {
            base + '/pulls?state=open': [api_pr(7, 'OS-L7 synthetic task', current_head, labels=['ready'])],
            base + '/pulls/7/commits': [api_commit(current_head, 20)],
            base + '/issues/7/comments': [api_comment(f'Ready · Head: {current_head}\nAgent: codex-B-OS-L7-1', 4)],
            base + '/pulls/7': {'head': {'sha': current_head}, 'mergeable': True},
            base + '/commits/' + current_head + '/check-runs': {'check_runs': [
                {'id': i, 'name': name, 'status': 'completed', 'conclusion': 'success'}
                for i, name in enumerate(['scope', 'fast-gate'], 1)]},
            base + '/commits/' + current_head + '/status': {'statuses': []},
            control + '/issues?orders': [{'number': 50, 'title': oid + ' · reviewer · OS-L7',
                'body': body, 'comments': 0, 'created_at': NOW.isoformat()}],
        }
        w = collect(FakeGitHub(routes), settings(codex_first=True), tasks(task('OS-L7', repo='lemma')), {}, NOW)
        views, _ = compute(w, prior_state)
        actions, _ = plan(views, w, prior_state)
        return oid, actions

    def test_order_created_before_failed_checkpoint_is_not_created_again(self):
        state = {}
        oid, actions = self.scenario(sha('a'), state)
        self.assertEqual([a for a in actions if a.op == 'file'], [])
        # Keep the recovered order known after the issue eventually closes.
        self.assertEqual(state['orders'][oid]['head'], sha('a'))

    def test_recovered_order_for_previous_head_is_closed(self):
        oid, actions = self.scenario(sha('b'), {})
        self.assertEqual([(a.op, a.order_id) for a in actions], [
            ('close', oid), ('file', 'R-OS-L7-bbbbbbb-1'),
        ])

    def test_persisted_order_metadata_remains_a_positive_control(self):
        head = sha('a')
        oid = f'R-OS-L7-{head[:7]}-1'
        state = {'orders': {oid: {'head': head, 'task': 'OS-L7', 'kind': 'reviewer'}}}
        _, actions = self.scenario(head, state)
        self.assertEqual(actions, [])


if __name__ == '__main__':
    unittest.main()
