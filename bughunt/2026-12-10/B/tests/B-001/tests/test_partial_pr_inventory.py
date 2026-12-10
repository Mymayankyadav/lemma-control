import unittest
from datetime import timedelta
from foreman.collect import collect
from foreman.engine import compute
from foreman.gh import GitHubError
from foreman.orders import plan
from tests.helpers import FakeGitHub, NOW, api_commit, api_pr, settings, sha, task, tasks


class MissingPrList(FakeGitHub):
    def __init__(self, routes, missing):
        super().__init__(routes)
        self.missing = missing
        self.backoff = 0

    def _request_once(self, method, path, params, body, etag):
        if path.endswith('/pulls') and params and params.get('state') == self.missing:
            raise GitHubError(503, 'fixture: PR list unavailable')
        return super()._request_once(method, path, params, body, etag)


class PartialPrInventory(unittest.TestCase):
    def test_incomplete_inventory_cannot_order_another_builder_for_a_claimed_task(self):
        prefix = 'repos/example/lemma'
        config = settings(repos={'lemma': 'example/lemma'}, codex_first=True)
        board = tasks(task('A1', repo='lemma'))
        routes = {
            prefix + '/pulls?state=open': [api_pr(7, 'A1 Active work', sha(7), updated=2)],
            prefix + '/pulls/7/commits': [api_commit(sha(7), 2)],
        }
        for missing in ('open', 'closed'):
            with self.subTest(missing=missing):
                state, cache = {}, {}

                def orders(transport, minute):
                    world = collect(transport, config, board, cache, NOW + timedelta(minutes=minute))
                    views, _ = compute(world, state)
                    actions, _ = plan(views, world, state)
                    return [a.order_id for a in actions if a.op == 'file']

                self.assertEqual(orders(FakeGitHub(routes), 0), [])
                try:
                    planned = orders(MissingPrList(routes, missing), 5)
                except GitHubError as exc:
                    self.assertEqual(exc.status, 503)
                else:
                    self.assertEqual(planned, [], 'partial inventory must not trigger a duplicate builder')
                self.assertEqual(orders(FakeGitHub(routes), 10), [])
