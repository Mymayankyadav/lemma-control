import unittest

from foreman.collect import collect
from foreman.engine import compute
from foreman.orders import plan
from tests.helpers import FakeGitHub, NOW, api_comment, api_commit, api_pr, settings, sha, task, tasks


class EditedPositiveSignalsTest(unittest.TestCase):
    def scenario(self, edited=None, verdict='Approve'):
        head = sha('d')
        oid = f'R-OS-L7-{head[:7]}-1'
        base = 'repos/Mymayankyadav/lemma'
        comments = [api_comment(f'Ready · Head: {head}\nAgent: codex-B-OS-L7-1', 4),
                    api_comment(f'{verdict}\nOrder: {oid} · Head: {head} · Agent: codex-{oid}', 3)]
        for index, comment in enumerate(comments):
            comment['updated_at'] = '2026-12-04T11:59:00Z' if index == edited else comment['created_at']
        routes = {
            base + '/pulls?state=open': [api_pr(7, 'OS-L7 synthetic task', head, labels=['ready'])],
            base + '/pulls/7/commits': [api_commit(head, 20, 'work\n\nAgent: codex-B-OS-L7-1')],
            base + '/issues/7/comments': comments,
            base + '/pulls/7': {'head': {'sha': head}, 'mergeable': True},
            base + '/commits/' + head + '/check-runs': {'check_runs': [
                {'id': i, 'name': name, 'status': 'completed', 'conclusion': 'success'}
                for i, name in enumerate(['scope', 'fast-gate'], 1)]},
            base + '/commits/' + head + '/status': {'statuses': []},
        }
        w = collect(FakeGitHub(routes), settings(codex_first=True), tasks(task('OS-L7', repo='lemma')), {}, NOW)
        state = {'orders': {oid: {'kind': 'reviewer', 'task': 'OS-L7', 'head': head}}}
        views, _ = compute(w, state)
        actions, _ = plan(views, w, state)
        return views['OS-L7'], [a.kind for a in actions if a.op == 'file']

    def test_edited_ready_does_not_strand_approved_head_as_merging(self):
        view, filed = self.scenario(edited=0)
        self.assertTrue(view.needs_ready)
        self.assertEqual(filed, ['continue'])

    def test_edited_approval_requires_another_review(self):
        view, filed = self.scenario(edited=1)
        self.assertEqual((view.state, view.approvals), ('review', 0))
        self.assertEqual(filed, ['reviewer'])

    def test_unedited_positive_signals_still_merge(self):
        view, filed = self.scenario()
        self.assertEqual((view.state, view.approvals, filed), ('merging', 1, []))

    def test_edited_request_for_rework_still_blocks(self):
        view, filed = self.scenario(edited=1, verdict='Rework')
        self.assertEqual(view.state, 'rework')
        self.assertEqual(filed, ['continue'])


if __name__ == '__main__':
    unittest.main()
