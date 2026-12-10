import unittest
from datetime import timedelta

from foreman import cli, config
from foreman.collect import collect
from foreman.engine import compute
from tests.helpers import FakeGitHub, NOW

REPO = "Mymayankyadav/lemma"
PREFIX = f"repos/{REPO}/actions"
WORKFLOWS = {"CI": 10, "Supabase": 20, "main batch": 30}


def run(name, conclusion):
    return {"name": name, "status": "in_progress" if conclusion is None else "completed",
            "conclusion": conclusion, "head_branch": "main"}


class RunFeed(FakeGitHub):
    def __init__(self, rows):
        super().__init__({})
        self.rows = rows

    def _request_once(self, method, path, params, body, etag):
        if path == PREFIX + "/runs":
            return 200, {"total_count": len(self.rows), "workflow_runs": self.rows[:100]}, None
        if path == PREFIX + "/workflows":
            return 200, {"workflows": [{"name": name, "id": i} for name, i in WORKFLOWS.items()]}, None
        for name, workflow_id in WORKFLOWS.items():
            if path == f"{PREFIX}/workflows/{workflow_id}/runs":
                assert params == {"branch": "main", "status": "completed", "per_page": 1}
                completed = [r for r in self.rows if r["name"] == name and r["status"] == "completed"]
                return 200, {"workflow_runs": completed[:1]}, None
        return super()._request_once(method, path, params, body, etag)


class MainWorkflowHistory(unittest.TestCase):
    def test_unrelated_runs_never_resolve_an_unfixed_main_failure(self):
        settings = config.apply_mode(config.load_settings())
        settings["repos"] = {"lemma": REPO}
        settings["digest"]["times_ist"] = []
        for name, count, terminal, expected in (
            ("CI", 99, None, True), ("CI", 100, None, True), ("Supabase", 1500, None, True),
            ("CI", 100, "success", False), ("CI", 100, "cancelled", False), ("CI", 100, "skipped", False),
        ):
            with self.subTest(workflow=name, noise=count, conclusion=terminal):
                state = {}
                failed = run(name, "failure")
                world = collect(RunFeed([failed]), settings, {}, {}, NOW)
                views, escalations = compute(world, state)
                cli.digest_posts(views, world, state, escalations, [], [])
                noise = [run("main batch", "success")] * count
                later = [run(name, terminal)] if terminal else [run(name, None)]
                rows = later + noise + [failed]
                world = collect(RunFeed(rows), settings, {}, {}, NOW + timedelta(minutes=31))
                views, escalations = compute(world, state)
                posts = cli.digest_posts(views, world, state, escalations, [], [])
                self.assertEqual(world.main_red["lemma"], expected)
                self.assertEqual("lemma" in state["main_red_since"], expected)
                self.assertEqual(bool(posts), expected)
