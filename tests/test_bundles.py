"""Bundles: one task (with `members`) built in one PR; its members follow it."""
import json
import tempfile
import unittest
from pathlib import Path

from foreman import config, render
from foreman.config import apply_bundles
from foreman.engine import compute, dependents
from foreman.orders import plan
from foreman.scope import tasks_json
from tests.helpers import pr, task, tasks, world
from tests.test_orders import filed


def bundled(*ts):
    out = tasks(*ts)
    apply_bundles(out)
    return out


def base():
    return bundled(
        task("B4", done=True), task("B11", done=True),
        task("B12", needs=["B4"], lock=True), task("B14", needs=["B11", "B12"]),
        task("B15", needs=["B14"]),
        task("BF2", title="Page maps and driving", members=["B12", "B14", "B15"]),
        task("B16", needs=["B12"]),
    )


class Expansion(unittest.TestCase):
    def test_bundle_needs_what_members_need_from_outside_and_takes_their_lock(self):
        ts = base()
        self.assertEqual(ts["BF2"]["needs"], ["B4", "B11"])
        self.assertTrue(ts["BF2"]["lock"])
        self.assertEqual({ts[m]["bundle"] for m in ("B12", "B14", "B15")}, {"BF2"})

    def test_bad_bundles_are_refused(self):
        with self.assertRaises(ValueError):
            bundled(task("X", members=["NOPE"]))
        with self.assertRaises(ValueError):
            bundled(task("A"), task("X", members=["A"]), task("Y", members=["A"]))
        with self.assertRaises(ValueError):
            bundled(task("A", repo="lemma"), task("X", members=["A"]))

    def test_the_real_board_loads(self):
        ts = config.load_tasks()
        for tid, t in ts.items():
            for m in t.get("members") or []:
                self.assertEqual(ts[m]["bundle"], tid)


class States(unittest.TestCase):
    def test_members_are_bundled_and_the_bundle_is_ready(self):
        views, _ = compute(world(base()), {})
        self.assertEqual([views[m].state for m in ("B12", "B14", "B15")], ["bundled"] * 3)
        self.assertEqual(views["BF2"].state, "ready")
        self.assertEqual(views["BF2"].required, 2)
        self.assertEqual(views["B16"].state, "waiting")
        self.assertEqual(views["B16"].missing_needs, ["B12 (in BF2)"])
        self.assertEqual(render.next_action(views["B12"], [], {}), "Built in bundle BF2")

    def test_members_are_done_when_the_bundle_merges(self):
        st = {}
        views, _ = compute(world(base(), {"BF2": [pr(9, state="merged", merged=30)]}), st)
        self.assertEqual([views[m].state for m in ("BF2", "B12", "B14", "B15")], ["done"] * 4)
        self.assertEqual(views["B16"].state, "ready")
        self.assertEqual(render.next_action(views["B12"], [], {}), "Done in bundle BF2")

    def test_a_reverted_bundle_reopens_its_members(self):
        st = {}
        compute(world(base(), {"BF2": [pr(9, state="merged", merged=30)]}), st)
        w = world(base(), {"BF2": [pr(9, state="merged", merged=30)]})
        w.reverted = {("lemma-browser", 9)}
        views, _ = compute(w, st)
        self.assertEqual([views[m].state for m in ("BF2", "B12")], ["ready", "bundled"])

    def test_a_member_with_its_own_open_pr_escalates(self):
        _, esc = compute(world(base(), {"B12": [pr(5)]}), {})
        self.assertTrue(any(k.startswith("bundled-pr:B12:5") for k, _ in esc))

    def test_what_waits_on_a_member_raises_the_bundles_priority(self):
        deps = dependents(base())
        self.assertEqual(deps["BF2"], 1)  # B16, through member B12; its own members do not count


class ParkedReason(unittest.TestCase):
    def test_a_written_reason_is_shown(self):
        ts = bundled(task("OS-L22", parked="Skipped for the beta"))
        views, _ = compute(world(ts), {})
        self.assertEqual((views["OS-L22"].state, render.next_action(views["OS-L22"], [], {})),
                         ("parked", "Skipped for the beta"))


class Orders(unittest.TestCase):
    def test_the_bundle_gets_the_builder_not_its_members(self):
        w = world(base(), codex_first=True)
        views, _ = compute(w, {})
        acts, _ = plan(views, w, {})
        self.assertEqual(filed(acts), [("builder", "BF2")])
        body = render.order_body(config.load_templates(), "builder", acts[0].fields)
        self.assertIn("bundle of B12, B14, B15", body)
        self.assertIn('the PR "BF2 Page maps and driving"', body)

    def test_reviewer_and_plain_orders(self):
        w = world(base(), codex_first=True)
        views, _ = compute(w, {})
        from foreman.orders import fields_for
        self.assertIn("every member spec", fields_for("reviewer", views["BF2"], w, {})["bundle_line"])
        self.assertEqual(fields_for("builder", views["B16"], w, {})["bundle_line"], "")


class Json(unittest.TestCase):
    def test_bundle_scope_is_the_union_of_its_members(self):
        with tempfile.TemporaryDirectory() as d:
            root = Path(d)
            (root / "specs").mkdir()
            (root / "specs" / "B12.md").write_text("Scope: `pagemap/`, tests.\nDependencies: okio\n")
            (root / "specs" / "B14.md").write_text("Scope: `runner/`.\n")
            (root / "specs" / "B15.md").write_text("Scope: `band/`, the settings screen.\n")
            (root / "specs" / "BF2.md").write_text("Scope: `docs/bundles/BF2.md`.\n")
            ts = base()
            views, _ = compute(world(ts), {})
            data = json.loads(tasks_json(ts, views, root))["tasks"]
        bf = data["BF2"]
        for g in ("docs/bundles/BF2.md", "pagemap/**", "runner/**", "band/**", "tests/**",
                  "docs/current/B12.md", "docs/current/B15.md"):
            self.assertIn(g, bf["scope"])
        self.assertEqual(bf["scope_unreadable"], ["the settings screen"])
        self.assertEqual(bf["dependencies"], ["okio"])
        self.assertEqual((bf["lock"], bf["members"]), (True, ["B12", "B14", "B15"]))
        self.assertEqual((data["B12"]["bundle"], data["B12"]["done"]), ("BF2", False))


if __name__ == "__main__":
    unittest.main()
