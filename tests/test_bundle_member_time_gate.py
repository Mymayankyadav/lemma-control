"""A time gate on a member inherits the effective completion date of its bundle."""
import unittest
from datetime import datetime, timedelta, timezone

from foreman.config import apply_bundles
from foreman.engine import compute
from foreman.orders import plan
from tests.helpers import task, tasks, world


class BundleMemberTimeGate(unittest.TestCase):
    boundary = datetime(2026, 12, 15, tzinfo=timezone.utc)

    def check(self, need, now, *, done_at="2026-12-01", stored_merge=False):
        board = tasks(task("PART"), task("PACK", members=["PART"], done=True),
                      task("AFTER", needs=[need]))
        state = {}
        if done_at:
            board["PACK"]["done_at"] = done_at
        if stored_merge:
            board["PACK"].pop("done")
            state["merged"] = {"PACK": {"repo": "lemma-browser", "pr": 19,
                                        "at": "2026-12-01T00:00:00+00:00"}}
        apply_bundles(board)
        picture = world(board, now=now, codex_first=True)
        views, _ = compute(picture, state)
        acts, _ = plan(views, picture, state)
        self.assertEqual(views["PART"].state, "done")
        return (views["AFTER"].state, [a.kind for a in acts if a.op == "file" and a.task == "AFTER"])

    def test_member_releases_at_exact_boundary(self):
        self.assertEqual(self.check("PART+14d", self.boundary), ("ready", ["builder"]))

    def test_early_gate_waits(self):
        self.assertEqual(self.check("PART+14d", self.boundary - timedelta(seconds=1)), ("waiting", []))

    def test_unknown_date_waits(self):
        self.assertEqual(self.check("PART+14d", self.boundary + timedelta(days=365), done_at=None), ("waiting", []))

    def test_owning_bundle_directly_releases(self):
        self.assertEqual(self.check("PACK+14d", self.boundary), ("ready", ["builder"]))

    def test_recorded_merge_takes_precedence_over_manual_date(self):
        self.assertEqual(self.check("PART+14d", self.boundary, done_at="2027-01-01", stored_merge=True),
                         ("ready", ["builder"]))
