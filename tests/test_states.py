"""Every row of the state table in foreman/SPEC.md, in order."""
import unittest
from datetime import timedelta

from foreman.engine import compute, dependents, priority_key
from tests.helpers import NOW, ago, pr, ready, sha, task, tasks, verdict, world


def state_of(w, tid, st=None):
    views, esc = compute(w, st if st is not None else {})
    return views[tid], esc


class StateTable(unittest.TestCase):
    def test_done_from_tasks_yaml(self):
        v, _ = state_of(world(tasks(task("B5", done=True))), "B5")
        self.assertEqual(v.state, "done")

    def test_done_from_merged_pr_and_remembered(self):
        ts = tasks(task("B4"))
        st = {}
        v, _ = state_of(world(ts, {"B4": [pr(4, state="merged", merged=60)]}), "B4", st)
        self.assertEqual(v.state, "done")
        self.assertIn("B4", st["merged"])
        v, _ = state_of(world(ts, {}), "B4", st)  # PR left the 7-day window; state remembers
        self.assertEqual(v.state, "done")

    def test_reverted_merge_reopens_the_task(self):
        ts = tasks(task("B4"))
        st = {}
        state_of(world(ts, {"B4": [pr(4, state="merged", merged=60)]}), "B4", st)
        w = world(ts, {"B4": [pr(4, state="merged", merged=60)]})
        w.reverted = {("lemma-browser", 4)}
        v, _ = state_of(w, "B4", st)
        self.assertEqual((v.state, st["merged"]), ("ready", {}))

    def test_parked_by_gate_or_flag(self):
        ts = tasks(task("A13", gate="D13"), task("X", parked=True))
        self.assertEqual(state_of(world(ts), "A13")[0].state, "parked")
        self.assertEqual(state_of(world(ts), "X")[0].state, "parked")

    def test_owner_action_until_done(self):
        ts = tasks(task("P2", owner="Signing key"))
        self.assertEqual(state_of(world(ts), "P2")[0].state, "owner")
        ts["P2"]["owner_done"] = True
        self.assertEqual(state_of(world(ts), "P2")[0].state, "ready")

    def test_control_lane(self):
        self.assertEqual(state_of(world(tasks(task("P1", lane="control"))), "P1")[0].state, "control")

    def test_waiting_on_needs(self):
        ts = tasks(task("B6"), task("B7", needs=["B6"]))
        v, _ = state_of(world(ts), "B7")
        self.assertEqual((v.state, v.missing_needs), ("waiting", ["B6"]))

    def test_time_gate_counts_days_since_merge(self):
        ts = tasks(task("P4", done=True, done_at="2026-11-25"), task("P6", needs=["P4+14d"]))
        self.assertEqual(state_of(world(ts), "P6")[0].state, "waiting")  # 9 days
        later = world(ts, now=NOW + timedelta(days=6))
        self.assertEqual(state_of(later, "P6")[0].state, "ready")  # 15 days

    def test_time_gate_without_a_date_keeps_waiting(self):
        ts = tasks(task("P4", done=True), task("P6", needs=["P4+14d"]))
        self.assertEqual(state_of(world(ts), "P6")[0].state, "waiting")

    def test_unknown_dependency_waits_and_escalates(self):
        v, esc = state_of(world(tasks(task("A15", needs=["D4"]))), "A15")
        self.assertEqual(v.state, "waiting")
        self.assertTrue(any(k.startswith("deps:A15") for k, _ in esc))

    def test_spec_question_until_spec_commit(self):
        h = sha(1)
        p = pr(1, head=h, verdicts=[verdict("spec", "R-B4-1111111-1", h, at=30)])
        ts = tasks(task("B4"))
        v, esc = state_of(world(ts, {"B4": [p]}), "B4")
        self.assertEqual(v.state, "spec-question")
        self.assertTrue(any(k.startswith("spec:B4") for k, _ in esc))
        answered = world(ts, {"B4": [p]}, spec_changed={"B4": ago(10)})
        self.assertNotEqual(state_of(answered, "B4")[0].state, "spec-question")

    def _reviewed(self, lock=False, approvals=1, checks=None):
        h = sha(2)
        vs = [verdict("approve", f"R-B4-{h[:7]}-{i}", h) for i in range(1, approvals + 1)]
        p = pr(2, head=h, readies=[ready(h)], verdicts=vs,
               checks=checks if checks is not None else {"gate": "success", "pr-gate": "success"})
        st = {"orders": {v.order_id: {} for v in vs}}
        return state_of(world(tasks(task("B4", lock=lock)), {"B4": [p]}), "B4", st)[0]

    def test_merging_when_ready_approved_and_green(self):
        self.assertEqual(self._reviewed().state, "merging")

    def test_lock_needs_two_approvals(self):
        v = self._reviewed(lock=True, approvals=1)
        self.assertEqual((v.state, v.approvals, v.required), ("review", 1, 2))
        self.assertEqual(self._reviewed(lock=True, approvals=2).state, "merging")

    def test_red_when_a_required_check_failed(self):
        v = self._reviewed(checks={"gate": "success", "pr-gate": "failure"})
        self.assertEqual((v.state, v.failed_check), ("red", "pr-gate"))

    def test_review_when_checks_running(self):
        v = self._reviewed(approvals=0, checks={"gate": "pending"})
        self.assertEqual(v.state, "review")

    def test_merging_waits_for_pending_checks_without_failing(self):
        self.assertEqual(self._reviewed(checks={"gate": "success"}).state, "merging")

    def test_approval_rules(self):
        h = sha(3)
        oid = f"R-B4-{h[:7]}-1"
        cases = {
            "unknown order": (verdict("approve", oid, h), {}, set()),
            "old head": (verdict("approve", oid, sha(4)), {oid: {}}, set()),
            "own commits": (verdict("approve", oid, h, agent="codex-x"), {oid: {}}, {"codex-x"}),
        }
        for name, (vd, orders, trailers) in cases.items():
            p = pr(3, head=h, readies=[ready(h)], verdicts=[vd], trailers=trailers,
                   checks={"gate": "success", "pr-gate": "success"})
            v = state_of(world(tasks(task("B4")), {"B4": [p]}), "B4", {"orders": orders})[0]
            self.assertEqual((name, v.state, v.approvals), (name, "review", 0))

    def test_fixing_after_fixed_verdict_on_current_head(self):
        h = sha(5)
        p = pr(5, head=h, verdicts=[verdict("fixed", "R-B4-1-1", h)])
        self.assertEqual(state_of(world(tasks(task("B4")), {"B4": [p]}), "B4")[0].state, "fixing")

    def test_rework_outranks_the_ready_on_the_same_head(self):
        # live 4 Dec: B3 kept getting reviewer orders after three Rework verdicts, because its Ready was on that head
        h = sha(6)
        p = pr(6, head=h, readies=[ready(h, at=60)], checks={"gate": "success", "pr-gate": "success"},
               verdicts=[verdict("approve", "R-B4-1-1", h, at=30), verdict("rework", "R-B4-1-2", h, at=20)])
        self.assertEqual(state_of(world(tasks(task("B4")), {"B4": [p]}), "B4")[0].state, "rework")
        pushed = pr(6, head=sha(7), readies=[ready(h, at=60), ready(sha(7), at=1)],
                    verdicts=[verdict("rework", "R-B4-1-2", h, at=20)])
        self.assertEqual(state_of(world(tasks(task("B4")), {"B4": [pushed]}), "B4")[0].state, "review")

    def test_rework_until_next_push(self):
        h = sha(6)
        p = pr(6, head=h, verdicts=[verdict("rework", "R-B4-1-1", h)])
        self.assertEqual(state_of(world(tasks(task("B4")), {"B4": [p]}), "B4")[0].state, "rework")
        pushed = pr(6, head=sha(7), verdicts=[verdict("rework", "R-B4-1-1", h)])
        self.assertEqual(state_of(world(tasks(task("B4")), {"B4": [pushed]}), "B4")[0].state, "building")

    def test_stalled_after_90_minutes_without_push_or_ready(self):
        self.assertEqual(state_of(world(tasks(task("B4")), {"B4": [pr(8, pushed=91)]}), "B4")[0].state, "stalled")
        self.assertEqual(state_of(world(tasks(task("B4")), {"B4": [pr(8, pushed=89)]}), "B4")[0].state, "building")

    def test_ready_without_pr(self):
        self.assertEqual(state_of(world(tasks(task("A9"))), "A9")[0].state, "ready")

    def test_two_open_prs_older_wins_and_escalates(self):
        old, new = pr(10, created=300), pr(11, created=100)
        v, esc = state_of(world(tasks(task("B4")), {"B4": [old, new]}), "B4")
        self.assertEqual((v.pr.number, [p.number for p in v.extra_prs]), (10, [11]))
        self.assertIn("dup:B4:11", [k for k, _ in esc])

    def test_since_is_kept_while_state_is_unchanged(self):
        st = {}
        w = world(tasks(task("A9")))
        state_of(w, "A9", st)
        later = world(tasks(task("A9")), now=NOW + timedelta(minutes=20))
        self.assertEqual(state_of(later, "A9", st)[0].since, NOW)

    def test_long_building_and_review_rounds_escalate(self):
        st = {"tasks": {"B4": {"state": "building", "since": (NOW - timedelta(hours=7)).isoformat()}}}
        _, esc = state_of(world(tasks(task("B4")), {"B4": [pr(12, pushed=5)]}), "B4", st)
        self.assertTrue(any(k.startswith("long:B4") for k, _ in esc))
        h = sha(9)
        vs = [verdict("rework", f"R-B4-x-{i}", sha(i)) for i in range(1, 4)]
        _, esc = state_of(world(tasks(task("B4")), {"B4": [pr(13, head=h, verdicts=vs)]}), "B4")
        self.assertTrue(any(k.startswith("rounds:B4") for k, _ in esc))

    def test_main_red_escalates_after_30_minutes(self):
        st = {}
        compute(world(tasks(task("A9")), main_red={"lemma": True}), st)
        _, esc = compute(world(tasks(task("A9")), main_red={"lemma": True}, now=NOW + timedelta(minutes=31)), st)
        self.assertTrue(any(k.startswith("main:lemma") for k, _ in esc))
        compute(world(tasks(task("A9")), main_red={"lemma": False}), st)
        self.assertNotIn("lemma", st["main_red_since"])


class Priority(unittest.TestCase):
    def test_wave_then_dependents_then_priority_then_id(self):
        ts = tasks(task("B10", wave=2), task("B6", wave=1), task("B7", wave=1, needs=["B6"]),
                   task("B9", wave=1, priority=1), task("B8", wave=1))
        order = sorted(ts, key=priority_key(ts, dependents(ts)))
        self.assertEqual(order, ["B6", "B9", "B7", "B8", "B10"])


if __name__ == "__main__":
    unittest.main()


class RevertTitles(unittest.TestCase):
    def test_a_batch_revert_reopens_every_pr_it_names(self):
        from foreman.collect import reverted_numbers
        self.assertEqual(reverted_numbers("revert #2101"), [2101])
        self.assertEqual(reverted_numbers("revert #2101 #2102 #2104"), [2101, 2102, 2104])
        self.assertEqual(reverted_numbers("Revert #7"), [7])
        self.assertEqual(reverted_numbers("OS-L58 fix the revert of #12"), [])
        self.assertEqual(reverted_numbers(""), [])
