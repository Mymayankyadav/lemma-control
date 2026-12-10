import unittest
from datetime import timedelta

from foreman import cli, config, render
from foreman.collect import collect
from foreman.engine import compute
from foreman.gh import GitHubError
from tests.helpers import FakeGitHub, NOW

REPO = "Mymayankyadav/lemma"


class StatusFeed(FakeGitHub):
    def __init__(self, conclusion):
        super().__init__({})
        self.conclusion = conclusion
        self.backoff = 0

    def _request_once(self, method, path, params, body, etag):
        if path == f"repos/{REPO}/actions/runs":
            if self.conclusion is None:
                raise GitHubError(503, "temporary Actions read failure")
            rows = [{"name": "CI", "status": "completed", "conclusion": self.conclusion},
                    {"name": "Supabase", "status": "completed", "conclusion": "success"}]
            return 200, {"workflow_runs": rows}, None
        return super()._request_once(method, path, params, body, etag)


class MainStatusOutage(unittest.TestCase):
    def test_unavailable_reads_preserve_the_episode_without_sending_a_new_alert(self):
        settings = config.apply_mode(config.load_settings())
        settings["repos"] = {"lemma": REPO}
        settings["digest"]["times_ist"] = []
        scenarios = [
            ([(0, "failure"), (20, None), (31, "failure")], [31]),
            ([(0, "failure"), (31, "failure"), (40, None), (50, "failure"), (81, "failure")], [31]),
            ([(0, "failure"), (31, "failure"), (40, "success"), (50, "failure"), (81, "failure")], [31, 81]),
            ([(0, None), (31, None), (45, "success")], []),
            ([(0, "failure"), (31, None), (40, "success")], []),
        ]
        for samples, expected in scenarios:
            with self.subTest(samples=samples):
                state, alerts, unknown_boards = {}, [], []
                for minute, conclusion in samples:
                    world = collect(StatusFeed(conclusion), settings, {}, {}, NOW + timedelta(minutes=minute))
                    views, events = compute(world, state)
                    if cli.digest_posts(views, world, state, events, [], []):
                        alerts.append(minute)
                    if conclusion is None:
                        unknown_boards.append(render.board(views, world, [], events, [], []).lower())
                self.assertEqual(alerts, expected)
                for board in unknown_boards:
                    self.assertIn("lemma: unavailable", board)
