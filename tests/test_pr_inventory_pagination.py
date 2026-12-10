import copy
import unittest
from datetime import timedelta

from foreman.collect import collect
from foreman.engine import compute
from foreman.orders import plan
from tests.helpers import FakeGitHub, NOW, api_commit, api_pr, settings, sha, task, tasks


class PageTransport(FakeGitHub):
    path = 'repos/Mymayankyadav/lemma/pulls'

    def __init__(self, opened=(), closed=()):
        super().__init__({'repos/Mymayankyadav/lemma/pulls/30/commits': [api_commit(sha(6), 40)]})
        self.rows = {'open': list(opened), 'closed': list(closed)}
        self.pages = []

    def _request_once(self, method, path, params, body, etag):
        if method == 'GET' and path == self.path:
            state = params['state']
            page = int(params.get('page', 1))
            limit = int(params.get('per_page', 30))
            self.pages.append((state, page))
            return 200, copy.deepcopy(self.rows[state][(page - 1) * limit:page * limit]), None
        return super()._request_once(method, path, params, body, etag)


class InventoryPaginationTest(unittest.TestCase):
    def tick(self, client, state=None, minutes=0):
        state = state if state is not None else {}
        w = collect(client, settings(codex_first=True), tasks(task('OS-L6', repo='lemma')), {}, NOW + timedelta(minutes=minutes))
        views, _ = compute(w, state)
        actions, _ = plan(views, w, state)
        return w, views['OS-L6'], [a for a in actions if a.op == 'file']

    def test_open_task_on_second_page_does_not_get_a_duplicate_builder(self):
        target = api_pr(30, 'OS-L6 source work', sha(6), updated=40,
                        body='Task: OS-L6 · Agent: codex-B-OS-L6-1')
        for preceding in (99, 100):
            with self.subTest(rank=preceding + 1):
                unrelated = [api_pr(1000 + i, 'Other PR', sha(1), body='Task: unrelated · Agent: CI')
                             for i in range(preceding)]
                client = PageTransport(opened=[*unrelated, target])
                _, view, filed = self.tick(client)
                self.assertEqual(view.state, 'building')
                self.assertEqual(filed, [])

    def test_recent_revert_on_second_page_reopens_a_remembered_task(self):
        original = api_pr(23, 'OS-L6 source work', sha(3), merged=150, updated=150, state='closed')
        revert = api_pr(24, 'revert #23', sha(4), merged=30, updated=30, state='closed')
        for preceding in (99, 100):
            with self.subTest(rank=preceding + 1):
                state = {}
                self.assertEqual(self.tick(PageTransport(closed=[original]), state)[1].state, 'done')
                recent = [api_pr(1000 + i, 'Other closed PR', sha(1), state='closed', updated=10)
                          for i in range(preceding)]
                w, view, filed = self.tick(PageTransport(closed=[*recent, revert, original]), state, minutes=40)
                self.assertIn(('lemma', 23), w.reverted)
                self.assertEqual(view.state, 'ready')
                self.assertEqual([a.kind for a in filed], ['builder'])

    def test_old_closed_pages_need_not_be_read(self):
        old = [api_pr(1000 + i, 'Old PR', sha(1), state='closed', updated=9 * 24 * 60 + i)
               for i in range(100)]
        client = PageTransport(closed=old)
        self.tick(client)
        self.assertNotIn(('closed', 2), client.pages)


if __name__ == '__main__':
    unittest.main()
