"""Order rules, caps, bug share and re-filing (foreman/SPEC.md, Orders and Bugs lane)."""
import unittest
from datetime import timedelta

from foreman.engine import compute
from foreman.orders import chat_prompt_list, plan
from pathlib import Path

from tests.helpers import NOW, ago, order, pr, ready, sha, task, tasks, verdict, world

ROOT = Path(__file__).resolve().parent.parent


def run_plan(w, st=None):
    st = st if st is not None else {}
    views, _ = compute(w, st)
    acts, esc = plan(views, w, st)
    return acts, esc, st, views


def filed(acts):
    return [(a.kind, a.task) for a in acts if a.op == "file"]


def closed(acts):
    return [(a.order_id, a.reason) for a in acts if a.op == "close"]


def aged_ready(*ids, minutes=31):
    """State dict where the tasks became ready `minutes` ago."""
    return {"tasks": {i: {"state": "ready", "since": (NOW - timedelta(minutes=minutes)).isoformat()} for i in ids}}


class BuilderOrders(unittest.TestCase):
    def test_ready_task_waits_for_the_chat_window(self):
        ts = tasks(task("A9"))
        self.assertEqual(filed(run_plan(world(ts), aged_ready("A9", minutes=29))[0]), [])
        self.assertEqual(filed(run_plan(world(ts), aged_ready("A9", minutes=31))[0]), [("builder", "A9")])

    def test_codex_first_skips_the_window(self):
        self.assertEqual(filed(run_plan(world(tasks(task("A9")), codex_first=True))[0]), [("builder", "A9")])

    def test_chats_only_files_no_builders_but_keeps_reviews(self):
        h = sha(1)
        ts = tasks(task("A9"), task("B4"))
        w = world(ts, {"B4": [pr(1, head=h, readies=[ready(h)])]}, chats_only=True)
        self.assertEqual(filed(run_plan(w, aged_ready("A9"))[0]), [("reviewer", "B4")])

    def test_builder_cap(self):
        ts = tasks(*[task(f"B{i}") for i in range(10, 16)])
        acts = run_plan(world(ts), aged_ready(*ts))[0]
        self.assertEqual(len(filed(acts)), 4)

    def test_open_orders_count_against_the_cap_and_block_duplicates(self):
        ts = tasks(*[task(f"B{i}") for i in range(10, 16)])
        open_ = [order("B-B10-1", "builder", "B10"), order("B-B11-1", "builder", "B11")]
        acts = run_plan(world(ts, orders=open_), aged_ready(*ts))[0]
        self.assertEqual(filed(acts), [("builder", "B12"), ("builder", "B13")])

    def test_daily_cap(self):
        ts = tasks(task("A9"), task("B4"))
        st = aged_ready("A9", "B4")
        st["daily"] = {"date": "2026-12-04", "count": 39}
        self.assertEqual(len(filed(run_plan(world(ts), st)[0])), 1)

    def test_order_ids_count_up_per_task(self):
        st = aged_ready("A9")
        st["counters"] = {"B-A9": 2}
        acts = run_plan(world(tasks(task("A9"))), st)[0]
        self.assertEqual(acts[0].order_id, "B-A9-3")
        from foreman import config, render
        body = render.order_body(config.load_templates(), "builder", acts[0].fields)
        self.assertTrue(body.startswith("Model: GPT-6.2 Sol Max · Effort: max\n"))
        self.assertNotIn("subagent", body.lower())
        self.assertIn("Order B-A9-3: you are a Lemma builder. Task A9 in Mymayankyadav/lemma-browser.", body)
        self.assertIn("Your agent name is codex-B-A9-3.", body)
        self.assertNotIn("{", body)


class Titles(unittest.TestCase):
    def test_bug_tasks_use_cores_bug_title(self):
        from foreman import config, render
        ts = tasks(task("BUG1747", repo="lemma", lane="bugs"), task("A9", title="Bridge methods for Life"))
        acts = run_plan(world(ts, codex_first=True))[0]
        bodies = {a.task: render.order_body(config.load_templates(), "builder", a.fields) for a in acts}
        self.assertIn('the PR "bug #1747 <one-line summary of the fix>"', bodies["BUG1747"])
        self.assertIn('the PR "A9 Bridge methods for Life"', bodies["A9"])


class BugShare(unittest.TestCase):
    def _slots(self, share, n_roadmap=6, n_bugs=6, cap=6):
        ts = tasks(*[task(f"R{i}", wave=1) for i in range(1, n_roadmap + 1)],
                   *[task(f"BUG{i}", repo="lemma", lane="bugs", wave=1) for i in range(1, n_bugs + 1)])
        w = world(ts, bug_share=share, caps={"codex_builders": cap})
        return [t for _, t in filed(run_plan(w, aged_ready(*ts))[0])]

    def test_one_in_three_slots_goes_to_bugs(self):
        got = self._slots(3)
        self.assertEqual([t.startswith("BUG") for t in got], [False, False, True, False, False, True])

    def test_zero_share_never_files_bugs(self):
        self.assertTrue(all(not t.startswith("BUG") for t in self._slots(0, n_roadmap=2)))

    def test_bugs_take_free_slots_when_no_roadmap_task_is_ready(self):
        self.assertEqual(self._slots(3, n_roadmap=0, cap=2), ["BUG1", "BUG2"])

    def test_chat_prompts_interleave_in_the_same_ratio(self):
        ts = tasks(*[task(f"R{i}") for i in range(1, 5)], *[task(f"BUG{i}", repo="lemma", lane="bugs") for i in (1, 2)])
        w = world(ts)
        views = compute(w, {})[0]
        self.assertEqual([v.id for v in chat_prompt_list(views, w, [])], ["R1", "R2", "BUG1", "R3", "R4", "BUG2"])


class PromptsHeader(unittest.TestCase):
    def test_asks_for_at_most_chats_at_once(self):
        from foreman import render
        ts = tasks(*[task(f"R{i}") for i in range(1, 10)])
        w = world(ts, chats_at_once=6)
        views = compute(w, {})[0]
        picks = chat_prompt_list(views, w, [])
        text = render.prompts(views, w, picks, {"chat-builder": "x"})
        self.assertIn("**Open 6 chats now** (blocks 1–6). Blocks 7–9 are next", text)
        few = render.prompts(views, w, picks[:2], {"chat-builder": "x"})
        self.assertIn("**Open 2 chats now** (blocks 1–2). 2 new task(s)", few)


class ContinuationAndReview(unittest.TestCase):
    def test_stalled_gets_a_continuation(self):
        acts = run_plan(world(tasks(task("B6")), {"B6": [pr(3, pushed=120)]}))[0]
        self.assertEqual(filed(acts), [("continue", "B6")])
        self.assertIn("This continues PR #3", acts[0].fields["continuation_line"])

    def test_rework_continuation_carries_the_findings(self):
        h = sha(4)
        p = pr(4, head=h, verdicts=[verdict("rework", "R-B4-x-1", h)])
        acts = run_plan(world(tasks(task("B4")), {"B4": [p]}))[0]
        self.assertEqual(filed(acts), [("continue", "B4")])
        self.assertIn("Rework verdict", acts[0].fields["findings_block"])

    def _red(self, failed_heads):
        h = sha(5)
        p = pr(5, head=h, readies=[ready(h)], checks={"gate": "success", "pr-gate": "failure"})
        st = {"ci_failures": {"B4": {"pr-gate": failed_heads}}}
        return run_plan(world(tasks(task("B4")), {"B4": [p]}), st)[0]

    def test_red_gets_continue_then_debugger_after_two_failed_repairs(self):
        self.assertEqual(filed(self._red([])), [("continue", "B4")])
        self.assertEqual(filed(self._red([sha(1)])), [("continue", "B4")])
        acts = self._red([sha(1), sha(2)])
        self.assertEqual(filed(acts), [("debugger", "B4")])
        self.assertEqual(acts[0].reason, "CI failed: pr-gate")

    def test_approved_pr_with_conflicts_gets_a_merge_main_continuation(self):
        # 5 Dec 2026: OS-L15 sat approved and green for hours with conflicts against main.
        h = sha(5)
        p = pr(5, head=h, readies=[ready(h)], checks={"gate": "success"},
               verdicts=[verdict("approve", "R-B4-x-1", h)])
        p.mergeable = False
        st = {"ci_failures": {"B4": {"merge-conflict": [sha(1), sha(2)]}}}
        acts = run_plan(world(tasks(task("B4")), {"B4": [p]}), st)[0]
        self.assertEqual(filed(acts), [("continue", "B4")])
        self.assertIn("merge origin/main", acts[0].reason)

    def test_unknown_mergeable_does_not_block_merging(self):
        h = sha(5)
        p = pr(5, head=h, readies=[ready(h)], checks={"gate": "success"},
               verdicts=[verdict("approve", "R-B4-x-1", h)])
        views, _ = compute(world(tasks(task("B4")), {"B4": [p]}), {})
        self.assertNotEqual(views["B4"].state, "red")

    def test_review_files_one_order_per_missing_approval(self):
        h = sha(6)
        p = pr(6, head=h, readies=[ready(h)])
        acts = run_plan(world(tasks(task("B11", lock=True)), {"B11": [p]}))[0]
        self.assertEqual(filed(acts), [("reviewer", "B11"), ("reviewer", "B11")])
        self.assertEqual([a.order_id for a in acts], [f"R-B11-{h[:7]}-1", f"R-B11-{h[:7]}-2"])
        st = {"orders": {f"R-B11-{h[:7]}-1": {"head": h}}}
        acts = run_plan(world(tasks(task("B11", lock=True)), {"B11": [p]},
                              orders=[order(f"R-B11-{h[:7]}-1", "reviewer", "B11")]), st)[0]
        self.assertEqual(len(filed(acts)), 1)

    def test_fixing_needs_a_fresh_reviewer(self):
        h = sha(7)
        p = pr(7, head=h, verdicts=[verdict("fixed", "R-B4-x-1", h)])
        self.assertEqual(filed(run_plan(world(tasks(task("B4")), {"B4": [p]}))[0]), [("reviewer", "B4")])

    def test_no_review_while_a_chat_holds_the_pr(self):
        # 9 Dec 2026: a chat that claimed the PR is replacing this head; its push gets the review.
        h = sha(7)
        p = pr(7, head=h, updated=2, body="Task: B4 · Agent: chat-123456#ab12\n",
               verdicts=[verdict("fixed", "R-B4-x-1", h)])
        acts, _, st, views = run_plan(world(tasks(task("B4")), {"B4": [p]}))
        self.assertEqual(views["B4"].chat_claim, "chat-123456#ab12")
        self.assertEqual(filed(acts), [])
        st["chat_claims"]["B4"]["at"] = (NOW - timedelta(minutes=121)).isoformat()
        self.assertEqual(filed(run_plan(world(tasks(task("B4")), {"B4": [p]}), st)[0]), [("reviewer", "B4")])

    def test_a_chat_that_opened_its_pr_and_posted_ready_gets_a_review_at_once(self):
        # 9 Dec 2026: BB45 opened its PR at 16:19 and posted Ready at 16:20; the foreman first saw the PR at 16:22,
        # dated the chat's claim then, and ordered no review for over an hour.
        h = sha(7)
        p = pr(7, head=h, created=10, pushed=12, updated=2, body="Task: B4 · Agent: chat-123456#ab12\n",
               readies=[ready(h, at=8)])
        acts, _, st, views = run_plan(world(tasks(task("B4")), {"B4": [p]}))
        self.assertEqual(views["B4"].chat_claim, "")
        self.assertEqual(filed(acts), [("reviewer", "B4")])
        # an old PR a chat claims afresh keeps the claim until the chat pushes or posts Ready again
        old = pr(7, head=h, created=600, pushed=300, updated=2, body="Task: B4 · Agent: chat-123456#ab12\n",
                 readies=[ready(h, at=290)])
        views = compute(world(tasks(task("B4")), {"B4": [old]}), {})[0]
        self.assertEqual(views["B4"].chat_claim, "chat-123456#ab12")

    def test_a_chat_crew_task_gets_no_codex_build_order_but_still_gets_reviews(self):
        from foreman.render import next_action
        h = sha(7)
        rework = pr(7, head=h, verdicts=[verdict("rework", "R-B4-x-1", h)])
        acts, _, _, views = run_plan(world(tasks(task("B4", crew="chat")), {"B4": [rework]}))
        self.assertEqual(filed(acts), [])
        self.assertTrue(next_action(views["B4"], [], world(tasks(task("B4")), {}).settings).startswith("Chat crew"))
        acts = run_plan(world(tasks(task("B4", crew="chat")), {}))[0]
        self.assertEqual(filed(acts), [])  # a ready task gets no new Codex builder either
        ready_pr = pr(7, head=h, readies=[ready(h)])
        self.assertEqual(filed(run_plan(world(tasks(task("B4", crew="chat")), {"B4": [ready_pr]}))[0]), [("reviewer", "B4")])

    def test_a_chat_crew_pr_is_reviewed_only_after_its_chat_has_gone_quiet(self):
        h = sha(7)
        fresh = pr(7, head=h, pushed=10, body="Task: B4 · Agent: codex-x\nWaiting for base: #3\n",
                   verdicts=[verdict("fixed", "R-B4-x-1", h, at=12)])
        quiet = pr(7, head=h, pushed=31, body="Task: B4 · Agent: codex-x\nWaiting for base: #3\n",
                   verdicts=[verdict("fixed", "R-B4-x-1", h, at=33)])
        self.assertEqual(filed(run_plan(world(tasks(task("B4", crew="chat")), {"B4": [fresh]}))[0]), [])
        self.assertEqual(filed(run_plan(world(tasks(task("B4", crew="chat")), {"B4": [quiet]}))[0]), [("reviewer", "B4")])
        self.assertEqual(filed(run_plan(world(tasks(task("B4")), {"B4": [fresh]}))[0]), [("reviewer", "B4")])

    def test_a_chat_crew_task_closes_an_unlaunched_codex_build_order(self):
        h = sha(7)
        p = pr(7, head=h, verdicts=[verdict("rework", "R-B4-x-1", h)])
        w = world(tasks(task("B4", crew="chat")), {"B4": [p]}, orders=[order("C-B4-1", "continue", "B4")])
        acts = run_plan(w, {"orders": {"C-B4-1": {"head": h}}})[0]
        self.assertIn("C-B4-1", [oid for oid, _ in closed(acts)])

    def test_reviews_are_filed_before_builders_when_the_daily_cap_is_tight(self):
        h = sha(8)
        ts = tasks(task("A9", wave=0), task("B4", wave=3))
        st = aged_ready("A9")
        st["daily"] = {"date": "2026-12-04", "count": 39}
        acts = run_plan(world(ts, {"B4": [pr(8, head=h, readies=[ready(h)])]}), st)[0]
        self.assertEqual(filed(acts), [("reviewer", "B4")])

    def test_reviewer_cap(self):
        ts = tasks(*[task(f"B{i}") for i in range(20, 25)])
        prs = {f"B{i}": [pr(i, head=sha(i % 10), readies=[ready(sha(i % 10))])] for i in range(20, 25)}
        self.assertEqual(len(filed(run_plan(world(ts, prs))[0])), 3)


class Closing(unittest.TestCase):
    def test_builder_order_closes_when_a_pr_appears(self):
        w = world(tasks(task("A9")), {"A9": [pr(9, pushed=1)]}, orders=[order("B-A9-1", "builder", "A9")])
        self.assertEqual([o for o, _ in closed(run_plan(w)[0])], ["B-A9-1"])

    def test_reviewer_order_closes_on_its_verdict_or_a_new_head(self):
        h = sha(1)
        oid = f"R-B4-{h[:7]}-1"
        p = pr(1, head=h, readies=[ready(h)], verdicts=[verdict("rework", oid, h)])
        w = world(tasks(task("B4")), {"B4": [p]}, orders=[order(oid, "reviewer", "B4")])
        self.assertEqual(closed(run_plan(w, {"orders": {oid: {"head": h}}})[0]), [(oid, "verdict posted")])
        moved = pr(1, head=sha(2), readies=[ready(sha(2))])
        w = world(tasks(task("B4")), {"B4": [moved]}, orders=[order(oid, "reviewer", "B4")])
        self.assertIn("head moved", closed(run_plan(w, {"orders": {oid: {"head": h}}})[0])[0][1])

    def test_continue_order_closes_when_the_head_moves(self):
        w = world(tasks(task("B6")), {"B6": [pr(3, head=sha(2), pushed=100)]}, orders=[order("C-B6-1", "continue", "B6")])
        acts = run_plan(w, {"orders": {"C-B6-1": {"head": sha(1)}}})[0]
        self.assertEqual([o for o, _ in closed(acts)], ["C-B6-1"])


class Refiling(unittest.TestCase):
    def test_not_launched_is_refiled_once(self):
        w = world(tasks(task("A9")), orders=[order("B-A9-1", "builder", "A9", created=31)])
        acts, esc, st, _ = run_plan(w, aged_ready("A9"))
        self.assertEqual([o for o, _ in closed(acts)], ["B-A9-1"])
        refile = [a for a in acts if a.op == "file"][0]
        self.assertEqual((refile.order_id, refile.refile_of), ("B-A9-2", "B-A9-1"))
        self.assertIn("Re-filed: B-A9-1 not launched", refile.reason)
        self.assertEqual(esc, [])

    def test_failed_launch_is_refiled(self):
        w = world(tasks(task("A9")), orders=[order("B-A9-1", "builder", "A9", created=5, failed=2)])
        acts = run_plan(w, aged_ready("A9"))[0]
        self.assertEqual(filed(acts), [("builder", "A9")])
        self.assertIn("FAILED", closed(acts)[0][1])

    def test_launched_but_silent_is_refiled_unless_something_was_pushed(self):
        p = pr(3, pushed=120, updated=120)
        w = world(tasks(task("B6")), {"B6": [p]}, orders=[order("C-B6-1", "continue", "B6", created=60, launched=50)])
        st = {"orders": {"C-B6-1": {"head": p.head}}}
        acts = run_plan(w, st)[0]
        self.assertEqual(filed(acts), [("continue", "B6")])
        self.assertIn("launched but no push for 45 minutes", closed(acts)[0][1])
        # 6 Dec 2026: bot comments, CI and labels move updated_at; they no longer keep a dead run alive.
        p2 = pr(3, pushed=120, updated=20)
        w = world(tasks(task("B6")), {"B6": [p2]}, orders=[order("C-B6-1", "continue", "B6", created=60, launched=50)])
        self.assertEqual(filed(run_plan(w, {"orders": {"C-B6-1": {"head": p2.head}}})[0]), [("continue", "B6")])
        # A push after launch keeps it alive (a fresh push also leaves the task building, so the order closes as met).
        p3 = pr(3, pushed=120, updated=20)
        p3.last_push = NOW - timedelta(minutes=20)
        w = world(tasks(task("B6")), {"B6": [p3]}, orders=[order("C-B6-1", "continue", "B6", created=60, launched=50)])
        self.assertEqual(filed(run_plan(w, {"orders": {"C-B6-1": {"head": p3.head}}})[0]), [])

    def test_missed_builds_go_to_a_chat_when_set(self):
        p = pr(3, pushed=120, updated=20)
        mk = lambda: world(tasks(task("B6")), {"B6": [p]}, orders=[order("C-B6-1", "continue", "B6", created=60, launched=50)],
                           missed_builds_to_chats=True)
        acts, esc, st, views = run_plan(mk(), {"orders": {"C-B6-1": {"head": p.head}}})
        self.assertEqual(filed(acts), [])
        self.assertEqual([o for o, _ in closed(acts)], ["C-B6-1"])
        self.assertEqual([k for k, _ in esc], ["missed:C-B6-1"])
        self.assertIn("missed once", esc[0][1])
        self.assertIn("B6|build", st["blocked"])
        self.assertEqual([v.id for v in chat_prompt_list(views, mk(), [])], ["B6"])
        # Not launched at all is still re-filed to Codex (Dot never picked it up; no work task to replace).
        w = world(tasks(task("A9")), orders=[order("B-A9-1", "builder", "A9", created=31)], missed_builds_to_chats=True)
        self.assertEqual(filed(run_plan(w, aged_ready("A9"))[0]), [("builder", "A9")])
        # Reviewer orders keep their re-file.
        h = sha(1)
        rp = pr(1, head=h, readies=[ready(h)])
        w = world(tasks(task("B4")), {"B4": [rp]}, orders=[order(f"R-B4-{h[:7]}-1", "reviewer", "B4", created=122, launched=121)],
                  missed_builds_to_chats=True)
        self.assertEqual(filed(run_plan(w, {"orders": {f"R-B4-{h[:7]}-1": {"head": h}}})[0]), [("reviewer", "B4")])

    def test_second_miss_escalates_and_blocks_until_the_task_changes(self):
        w = world(tasks(task("A9")), orders=[order("B-A9-2", "builder", "A9", created=31)])
        st = aged_ready("A9")
        st["orders"] = {"B-A9-2": {"refile_of": "B-A9-1"}}
        acts, esc, st, _ = run_plan(w, st)
        self.assertEqual(filed(acts), [])
        self.assertEqual([k for k, _ in esc], ["missed:B-A9-2"])
        acts, _, st, _ = run_plan(world(tasks(task("A9"))), st)  # still ready, still blocked
        self.assertEqual(filed(acts), [])
        run_plan(world(tasks(task("A9")), {"A9": [pr(9)]}), st)  # a PR appears: unblocked
        self.assertEqual(st["blocked"], {})

    def test_reviewer_without_a_verdict_is_missed_after_the_review_limit_whatever_the_pr_did(self):
        h = sha(1)
        p = pr(1, head=h, readies=[ready(h)], updated=10)  # the PR moved after launch
        mk = lambda launched: world(tasks(task("B4")), {"B4": [p]},
                                    orders=[order(f"R-B4-{h[:7]}-1", "reviewer", "B4", created=launched + 1, launched=launched)])
        st = lambda: {"orders": {f"R-B4-{h[:7]}-1": {"head": h}}}
        self.assertEqual(closed(run_plan(mk(100), st())[0]), [])
        acts = run_plan(mk(121), st())[0]
        self.assertIn("no verdict for 120 minutes", closed(acts)[0][1])
        self.assertEqual(filed(acts), [("reviewer", "B4")])

    def test_a_block_expires_after_the_retry_time(self):
        w = world(tasks(task("A9")), orders=[order("B-A9-2", "builder", "A9", created=31)])
        st = aged_ready("A9")
        st["orders"] = {"B-A9-2": {"refile_of": "B-A9-1"}}
        acts, _, st, _ = run_plan(w, st)
        self.assertIn("A9|build", st["blocked"])
        st["blocked_at"]["A9|build"] = (NOW - timedelta(minutes=181)).isoformat()
        acts, _, st, _ = run_plan(world(tasks(task("A9"))), st)
        self.assertEqual(filed(acts), [("builder", "A9")])
        self.assertEqual((st["blocked"], st["blocked_at"]), ({}, {}))


class ReviewRoundCap(unittest.TestCase):
    def _w(self, cap=None, **over):
        h = sha(7)
        p = pr(7, head=h, verdicts=[verdict("fixed", f"R-B4-{i}-1", sha(10 + i) if i < 2 else h, at=10 - i) for i in range(3)])
        t = task("B4", **({"review_rounds_cap": cap} if cap is not None else {}))
        return world(tasks(t), {"B4": [p]}, **over)

    def test_no_cap_by_default(self):
        self.assertEqual(filed(run_plan(self._w())[0]), [("reviewer", "B4")])

    def test_the_cap_stops_orders_and_holds_the_task_for_control(self):
        from foreman.render import next_action
        w = self._w(timing={"review_rounds_cap": 3})
        acts, _, _, views = run_plan(w)
        self.assertEqual(filed(acts), [])
        self.assertTrue(views["B4"].capped)
        self.assertEqual(next_action(views["B4"], [], w.settings), "Held for Control: 3 review rounds (cap 3)")

    def test_a_held_task_closes_its_open_orders(self):
        h = sha(7)
        w = self._w(timing={"review_rounds_cap": 3})
        w.orders.append(order(f"R-B4-{h[:7]}-1", "reviewer", "B4", created=5))
        acts = run_plan(w)[0]
        self.assertEqual(closed(acts), [(f"R-B4-{h[:7]}-1", "held for Control after 3 review rounds")])
        self.assertEqual(filed(acts), [])

    def test_two_verdicts_on_one_head_are_one_round(self):
        h = sha(7)
        p = pr(7, head=h, verdicts=[verdict("rework", "R-B4-a-1", sha(11)), verdict("rework", "R-B4-a-2", sha(11)),
                                    verdict("fixed", "R-B4-b-1", h)])
        views = run_plan(world(tasks(task("B4")), {"B4": [p]}, timing={"review_rounds_cap": 3}))[3]
        self.assertEqual((views["B4"].rounds, views["B4"].capped), (2, False))

    def test_control_raises_the_cap_per_task(self):
        self.assertEqual(filed(run_plan(self._w(cap=4, timing={"review_rounds_cap": 3}))[0]), [("reviewer", "B4")])

    def test_an_approved_head_without_ready_gets_a_ready_only_continuation_even_when_held(self):
        """6 Dec 2026: a reviewer's fix voids the builder's Ready; BUG1770 and OS-L29 sat approved and unmergeable."""
        from foreman.orders import READY_ONLY
        from foreman.render import next_action
        h = sha(7)
        p = pr(7, head=h, verdicts=[verdict("fixed", f"R-B4-{i}-1", sha(10 + i) if i < 2 else h, at=10 - i)
                                    for i in range(3)] + [verdict("approve", "R-B4-y-1", h, at=2)])
        w = world(tasks(task("B4")), {"B4": [p]}, timing={"review_rounds_cap": 3})
        known = {"orders": {"R-B4-y-1": {"head": h}}}
        views, esc = compute(w, dict(known))
        v = views["B4"]
        self.assertEqual((v.state, v.needs_ready, v.capped, v.approvals), ("fixing", True, False, 1))
        self.assertFalse([e for e in esc if e[0].startswith("rounds:")])
        w4 = world(tasks(task("B4", review_rounds_cap=4)), {"B4": [p]}, timing={"review_rounds_cap": 3})
        self.assertFalse(compute(w4, dict(known))[0]["B4"].last_cycle)  # posting Ready is no fix cycle
        self.assertEqual(next_action(v, [], w.settings), "Approved 1/1: Ready needed on the head · order due")
        acts = run_plan(w, dict(known))[0]
        self.assertEqual([(a.kind, a.task, a.reason) for a in acts if a.op == "file"], [("continue", "B4", READY_ONLY)])
        p.readies.append(ready(h, at=1))
        self.assertEqual(compute(w, dict(known))[0]["B4"].state, "merging")

    def test_an_approved_head_that_cannot_merge_gets_a_fix_order_not_a_ready_only_one(self):
        """9 Dec 2026: B39's approved head conflicted with main and failed its device tests; two no-push orders missed."""
        from foreman.orders import READY_ONLY
        h = sha(7)
        p = pr(7, head=h, verdicts=[verdict("approve", "R-B4-y-1", h, at=2)], checks={"gate": "failure"})
        known = {"orders": {"R-B4-y-1": {"head": h}}}
        w = world(tasks(task("B4")), {"B4": [p]})
        v = compute(w, dict(known))[0]["B4"]
        self.assertEqual((v.state, v.needs_ready, v.failed_check, v.approvals), ("red", False, "gate", 1))
        reasons = [a.reason for a in run_plan(w, dict(known))[0] if a.op == "file"]
        self.assertEqual(reasons, ["CI failed: gate"])
        p.checks, p.mergeable = {}, False
        v = compute(w, dict(known))[0]["B4"]
        self.assertEqual((v.state, v.failed_check), ("red", "merge-conflict"))
        reasons = [a.reason for a in run_plan(w, dict(known))[0] if a.op == "file"]
        self.assertTrue(reasons and reasons[0].startswith("Conflicts with main") and not reasons[0].startswith(READY_ONLY))

    def _approved_unready(self):
        h = sha(7)
        p = pr(7, head=h, pushed=200, verdicts=[verdict("fixed", "R-B4-x-1", h, at=150),
                                                verdict("approve", "R-B4-y-1", h, at=100)])
        return h, p

    def test_an_older_continuation_is_replaced_by_a_ready_only_order(self):
        from foreman.orders import READY_ONLY
        h, p = self._approved_unready()
        w = world(tasks(task("B4")), {"B4": [p]}, orders=[order("C-B4-4", "continue", "B4", created=30, launched=29)])
        acts = run_plan(w, {"orders": {"R-B4-y-1": {"head": h}, "C-B4-4": {"head": h}}})[0]
        self.assertEqual(closed(acts), [("C-B4-4", "approved without Ready: an order that only posts Ready replaces it")])
        self.assertEqual([(a.kind, a.reason, a.ready_only) for a in acts if a.op == "file"], [("continue", READY_ONLY, True)])

    def test_a_ready_only_order_stays_open_and_is_refiled_not_sent_to_a_chat(self):
        from foreman.orders import READY_ONLY
        h, p = self._approved_unready()
        st = {"orders": {"R-B4-y-1": {"head": h}, "C-B4-5": {"head": h, "ready_only": True}}}
        w = world(tasks(task("B4")), {"B4": [p]}, orders=[order("C-B4-5", "continue", "B4", created=30, launched=29)],
                  missed_builds_to_chats=True)
        self.assertEqual(run_plan(w, dict(st))[0], [])
        w.orders[0] = order("C-B4-5", "continue", "B4", created=60, launched=59)
        acts, esc, *_ = run_plan(w, dict(st))
        self.assertEqual(closed(acts), [("C-B4-5", "launched but no push for 45 minutes")])
        self.assertEqual([(a.kind, a.ready_only, a.refile_of) for a in acts if a.op == "file"], [("continue", True, "C-B4-5")])
        self.assertTrue([a.reason for a in acts if a.op == "file"][0].startswith(READY_ONLY))
        self.assertEqual(esc, [])

    def test_a_locked_task_with_one_approval_after_a_fix_still_gets_a_reviewer(self):
        h = sha(7)
        p = pr(7, head=h, verdicts=[verdict("fixed", "R-B4-x-1", h, at=4), verdict("approve", "R-B4-y-1", h, at=2)])
        acts, _, _, views = run_plan(world(tasks(task("B4", lock=True)), {"B4": [p]}),
                                     {"orders": {"R-B4-y-1": {"head": h}}})
        self.assertEqual((views["B4"].state, views["B4"].needs_ready), ("fixing", False))
        self.assertEqual(filed(acts), [("reviewer", "B4")])


class StackedStarts(unittest.TestCase):
    """Mayank, 5 Dec 2026: a task whose unmet needs are open PRs in its repo starts on their branch."""

    def _ts(self):
        return tasks(task("B6", needs=["B2"]), task("B2"), task("BF3", needs=["B6"]), task("BF4", needs=["BF3"]),
                     task("A7", repo="lemma-android", needs=["B6"]))

    def _prs(self, **extra):
        prs = {"B2": [pr(2, state="merged", merged=500)], "B6": [pr(3)]}
        prs.update(extra)
        return prs

    def test_off_by_default(self):
        views = run_plan(world(self._ts(), self._prs()))[3]
        self.assertEqual(views["BF3"].state, "waiting")

    def test_a_bug_lane_task_stacks_like_a_roadmap_task(self):
        # Mayank, 10 Dec 2026: browser Harden BB52-BB62 stack on BF6's open PR.
        ts = tasks(task("B2"), task("B6", needs=["B2"]), task("BB52", needs=["B6"], lane="bugs"),
                   task("BB53", needs=["B6"], lane="control"))
        views = run_plan(world(ts, self._prs(), stacked_starts=True))[3]
        self.assertEqual((views["BB52"].state, views["BB52"].stack), ("early", [("B6", 3, "task/3")]))
        self.assertEqual(views["BB53"].state, "control")

    def test_a_task_whose_need_is_an_open_pr_starts_stacked_at_once(self):
        acts, _, _, views = run_plan(world(self._ts(), self._prs(), stacked_starts=True))
        self.assertEqual(views["BF3"].state, "early")
        self.assertEqual(views["BF3"].stack, [("B6", 3, "task/3")])
        self.assertEqual(views["A7"].state, "waiting")  # another repo cannot stack
        self.assertEqual(views["BF4"].state, "waiting")  # one level only: BF3 has no PR
        self.assertIn(("builder", "BF3"), filed(acts))
        f = [a for a in acts if a.op == "file" and a.task == "BF3"][0].fields
        self.assertIn("start your branch from `task/3`", f["stack_line"])
        self.assertIn("do not add `ready`", f["stack_line"])

    def test_a_stacked_pr_that_waits_for_its_base_gets_no_continuation(self):
        prs = self._prs(BF3=[pr(9, pushed=200, body="Task: BF3\nWaiting for base: #3")])
        acts, _, _, views = run_plan(world(self._ts(), prs, stacked_starts=True))
        self.assertEqual(views["BF3"].state, "waiting")
        self.assertEqual(filed(acts), [])

    def test_when_the_base_merges_a_continuation_takes_main(self):
        st = {}
        prs = self._prs(BF3=[pr(9, pushed=200, body="Waiting for base: #3")])
        run_plan(world(self._ts(), prs, stacked_starts=True), st)
        self.assertIn("BF3", st["stacked"])
        prs = self._prs(B6=[pr(3, state="merged", merged=1)], BF3=[pr(9, pushed=200, body="Waiting for base: #3")])
        acts, _, st, views = run_plan(world(self._ts(), prs, stacked_starts=True), st)
        self.assertTrue(views["BF3"].rebase_due)
        f = [a for a in acts if a.op == "file" and a.task == "BF3"][0]
        self.assertEqual(f.kind, "continue")
        self.assertIn("merge origin/main", f.fields["stack_line"])
        prs = self._prs(B6=[pr(3, state="merged", merged=1)], BF3=[pr(9, pushed=0)])  # the builder pushed: done
        run_plan(world(self._ts(), prs, stacked_starts=True), st)
        self.assertNotIn("BF3", st["stacked"])

    def test_deeper_stacking_starts_a_task_on_a_stacked_base_and_on_a_need_with_no_pr(self):
        ts = tasks(task("B6", needs=["B2"]), task("B2"), task("BF3", needs=["B6"]), task("BF4", needs=["BF3"]),
                   task("BF5", needs=["BF4"]))
        prs = {"B2": [pr(2)], "B6": [pr(3)]}  # B2 open (waits for nothing), B6 open and stacked on it
        views = run_plan(world(ts, prs, stacked_starts=True))[3]
        self.assertEqual(views["BF3"].state, "waiting")  # depth 1: B6 is itself stacked
        acts, _, _, views = run_plan(world(ts, prs, stacked_starts=True, stack_depth=3))
        self.assertEqual((views["BF3"].state, views["BF3"].stack), ("early", [("B6", 3, "task/3")]))
        self.assertEqual((views["BF4"].state, views["BF4"].stack), ("early", [("B6", 3, "task/3")]))  # BF3: spec only
        self.assertEqual(views["BF5"].state, "waiting")  # beyond the depth
        f = [a for a in acts if a.op == "file" and a.task == "BF4"][0].fields["stack_line"]
        self.assertIn("Waiting for base: #3, BF3", f)
        self.assertIn("specs/BF3.md through one small adapter file", f)
        f3 = [a for a in acts if a.op == "file" and a.task == "BF3"][0].fields["stack_line"]
        self.assertNotIn("adapter", f3)

    def test_a_task_built_against_a_spec_waits_until_that_need_merges(self):
        ts = tasks(task("B6", needs=["B2"]), task("B2"), task("BF3", needs=["B6"]), task("BF4", needs=["BF3"]))
        body = "Task: BF4\nWaiting for base: #3, BF3"
        prs = {"B2": [pr(2, state="merged", merged=500)], "B6": [pr(3, state="merged", merged=400)],
               "BF3": [pr(8)], "BF4": [pr(9, pushed=200, body=body)]}
        acts, _, _, views = run_plan(world(ts, prs, stacked_starts=True, stack_depth=3))
        self.assertEqual((views["BF4"].state, views["BF4"].stack), ("waiting", [("BF3", 8, "task/8")]))
        self.assertNotIn(("reviewer", "BF4"), filed(acts))
        self.assertNotIn(("continue", "BF4"), filed(acts))

    def test_a_finished_stacked_pr_gets_a_pre_review_and_then_waits_approved(self):
        prs = self._prs(BF3=[pr(9, pushed=200, body="Task: BF3\nWaiting for base: #3")])
        acts, _, _, views = run_plan(world(self._ts(), prs, stacked_starts=True, prereview_stacked=True))
        self.assertEqual((views["BF3"].state, views["BF3"].prereview), ("review", True))
        self.assertEqual(filed(acts), [("reviewer", "BF3")])
        f = [a for a in acts if a.op == "file" and a.task == "BF3"][0].fields
        self.assertIn("Pre-review", f["prereview_line"])
        self.assertIn("git fetch origin task/3", f["prereview_line"])
        self.assertIn("Do not post Ready", f["prereview_line"])
        self.assertIn("post no Ready", f["ready_rule_line"])
        h = prs["BF3"][0].head
        prs["BF3"][0].verdicts = [verdict("approve", "R-BF3-x-1", h, at=4)]
        acts, _, _, views = run_plan(world(self._ts(), prs, stacked_starts=True, prereview_stacked=True),
                                     {"orders": {"R-BF3-x-1": {"head": h}}})
        self.assertEqual((views["BF3"].state, views["BF3"].needs_ready), ("waiting", False))
        self.assertEqual(filed(acts), [])

    def test_a_pre_review_rework_goes_back_to_the_builder(self):
        prs = self._prs(BF3=[pr(9, pushed=200, body="Waiting for base: #3")])
        h = prs["BF3"][0].head
        prs["BF3"][0].verdicts = [verdict("rework", "R-BF3-x-1", h, at=4)]
        acts, _, _, views = run_plan(world(self._ts(), prs, stacked_starts=True, prereview_stacked=True),
                                     {"orders": {"R-BF3-x-1": {"head": h}}})
        self.assertEqual(views["BF3"].state, "rework")
        self.assertEqual(filed(acts), [("continue", "BF3")])

    def test_a_re_review_after_take_main_names_the_earlier_approval(self):
        h0, h1 = sha(1), sha(2)
        p = pr(9, head=h1, verdicts=[verdict("approve", "R-BF3-x-1", h0, at=40)])
        prs = self._prs(B6=[pr(3, state="merged", merged=100)], BF3=[p])
        w = world(self._ts(), prs, stacked_starts=True, prereview_stacked=True)
        acts, _, _, views = run_plan(w, {"orders": {"R-BF3-x-1": {"head": h0}}})
        from foreman.orders import fields_for
        f = fields_for("reviewer", views["BF3"], w, {})
        self.assertIn(f"approved an earlier head, {h0[:7]}", f["prior_approval_line"])
        self.assertIn(f"git diff {h0} {h1}", f["prior_approval_line"])



class E2EClaim(unittest.TestCase):
    """Mayank, 9 Dec 2026: core reviewers write `E2E: <passed>/<total> passed`; other repos keep their CI runs."""

    def test_core_reviewer_orders_ask_for_the_e2e_claim_and_browser_ones_do_not(self):
        from foreman.orders import fields_for
        from foreman.render import order_body
        tmpl = {"order-reviewer": Path("templates/order-reviewer.md").read_text()}
        for repo, wanted in (("lemma", True), ("lemma-browser", False)):
            p = pr(9, repo=repo, verdicts=[])
            w = world(tasks(task("X1", repo=repo)), {"X1": [p]})
            views, _ = compute(w, {})
            body = order_body(tmpl, "reviewer", fields_for("reviewer", views["X1"], w, {}))
            self.assertEqual("`E2E: <passed>/<total> passed`" in body, wanted, repo)


if __name__ == "__main__":
    unittest.main()


class OpenPrLimits(unittest.TestCase):
    """max_open_prs / open_pr_headroom: back-pressure from a repo's own open-PR limit (core scope MAX-OPEN-PRS)."""

    def lim_world(self, ts, open_count, orders=None, **kw):
        w = world(ts, orders=orders, max_open_prs={"lemma": 20}, open_pr_headroom=2, **kw)
        w.open_counts = {"lemma": open_count, "lemma-browser": 9}
        return w

    def test_no_builder_for_a_full_repo_but_other_repos_still_get_one(self):
        ts = tasks(task("BUG1", repo="lemma"), task("B4"))
        acts = run_plan(self.lim_world(ts, 18), aged_ready("BUG1", "B4"))[0]
        self.assertEqual(filed(acts), [("builder", "B4")])

    def test_room_counts_open_builder_orders_as_prs_about_to_open(self):
        ts = tasks(*[task(f"BUG{i}", repo="lemma") for i in range(1, 6)])
        open_ = [order("B-BUG1-1", "builder", "BUG1")]
        acts = run_plan(self.lim_world(ts, 15, orders=open_), aged_ready(*ts))[0]
        # 15 open + 1 order about to open a PR + 2 new = 18 = 20 - headroom
        self.assertEqual(filed(acts), [("builder", "BUG2"), ("builder", "BUG3")])

    def test_repos_without_a_limit_are_not_limited(self):
        ts = tasks(task("B4"), task("B5"))
        w = world(ts)
        w.open_counts = {"lemma-browser": 500}
        self.assertEqual(len(filed(run_plan(w, aged_ready("B4", "B5"))[0])), 2)

    def test_reviews_and_continuations_ignore_the_limit(self):
        h = sha(1)
        ts = tasks(task("BUG1", repo="lemma"), task("BUG2", repo="lemma"))
        prs_ = {"BUG1": [pr(1, repo="lemma", head=h, readies=[ready(h)])],
                "BUG2": [pr(2, repo="lemma", pushed=200)]}
        acts = run_plan(self.lim_world(ts, 25, prs=prs_), {})[0]
        self.assertEqual(sorted(filed(acts)), [("continue", "BUG2"), ("reviewer", "BUG1")])

    def test_prompts_offer_no_new_task_of_a_full_repo_but_keep_stalled_prs(self):
        ts = tasks(task("BUG1", repo="lemma"), task("BUG2", repo="lemma"), task("B4"))
        w = self.lim_world(ts, 20, prs={"BUG2": [pr(2, repo="lemma", pushed=200)]})
        views = compute(w, {})[0]
        self.assertEqual(sorted(v.id for v in chat_prompt_list(views, w, [])), ["B4", "BUG2"])
        w.open_counts["lemma"] = 19
        self.assertEqual(sorted(v.id for v in chat_prompt_list(views, w, [])), ["B4", "BUG1", "BUG2"])

    def test_scope_failing_only_on_the_limit_is_not_red(self):
        h = sha(1)
        ts = tasks(task("BUG1", repo="lemma"))
        prs_ = {"BUG1": [pr(1, repo="lemma", head=h, readies=[ready(h)],
                            checks={"scope": "full", "fast-gate": "success"})]}
        acts, _, _, views = run_plan(self.lim_world(ts, 22, prs=prs_), {})
        self.assertEqual(views["BUG1"].state, "review")
        self.assertEqual(filed(acts), [("reviewer", "BUG1")])


class WorkTaskReuse(unittest.TestCase):
    """A continuation goes back into the finished work task that built the PR (`Reuse: #<issue>` on line 1)."""

    def stalled(self, kind="builder", launched=True, extra=None):
        ts = tasks(task("BUG1", repo="lemma"))
        w = world(ts, {"BUG1": [pr(1, repo="lemma", pushed=200)]})
        st = {"orders": {"B-BUG1-1": {"task": "BUG1", "kind": kind, "issue": 20, "filed": ago(300).isoformat(),
                                      **({"launched": ago(295).isoformat()} if launched else {})}}}
        st["orders"].update(extra or {})
        return w, st

    def first_line(self, w, st, kind):
        acts = run_plan(w, st)[0]
        a = next(a for a in acts if a.op == "file" and a.kind == kind)
        from foreman.config import load_templates
        from foreman.render import order_body
        return a, order_body(load_templates(), kind, a.fields).splitlines()[0]

    def test_continue_names_the_work_task_that_built_the_pr(self):
        w, st = self.stalled()
        a, line = self.first_line(w, st, "continue")
        self.assertTrue(line.endswith(" · Reuse: #20"), line)

    def test_newest_launched_build_order_wins(self):
        w, st = self.stalled(extra={
            "C-BUG1-1": {"task": "BUG1", "kind": "continue", "issue": 31, "filed": ago(100).isoformat(),
                         "launched": ago(99).isoformat()},
            "C-BUG1-2": {"task": "BUG1", "kind": "continue", "issue": 35, "filed": ago(60).isoformat()},
            "R-BUG1-x-1": {"task": "BUG1", "kind": "reviewer", "issue": 40, "filed": ago(10).isoformat(),
                           "launched": ago(9).isoformat()}})
        self.assertTrue(self.first_line(w, st, "continue")[1].endswith(" · Reuse: #31"))

    def test_older_orders_without_the_launched_mark_still_count(self):
        w, st = self.stalled(launched=False)
        self.assertTrue(self.first_line(w, st, "continue")[1].endswith(" · Reuse: #20"))

    def test_no_earlier_order_means_a_new_work_task(self):
        w, _ = self.stalled()
        line = self.first_line(w, {}, "continue")[1]
        self.assertNotIn("Reuse", line)

    def test_stalled_after_a_silent_continuation_on_the_same_head_starts_fresh(self):
        h = sha(3)
        ts = tasks(task("BUG1", repo="lemma"))
        w = world(ts, {"BUG1": [pr(1, repo="lemma", head=h, pushed=200)]})
        st = {"orders": {
            "B-BUG1-1": {"task": "BUG1", "kind": "builder", "issue": 20, "filed": ago(400).isoformat(),
                         "launched": ago(395).isoformat(), "closed": ago(390).isoformat()},
            "C-BUG1-1": {"task": "BUG1", "kind": "continue", "issue": 31, "filed": ago(120).isoformat(),
                         "launched": ago(119).isoformat(), "closed": ago(70).isoformat(), "head": h}}}
        self.assertNotIn("Reuse", self.first_line(w, st, "continue")[1])

    def test_a_continuation_on_an_older_head_still_reuses(self):
        h = sha(3)
        ts = tasks(task("BUG1", repo="lemma"))
        w = world(ts, {"BUG1": [pr(1, repo="lemma", head=h, pushed=200)]})
        st = {"orders": {
            "C-BUG1-1": {"task": "BUG1", "kind": "continue", "issue": 31, "filed": ago(300).isoformat(),
                         "launched": ago(299).isoformat(), "closed": ago(250).isoformat(), "head": sha(2)}}}
        self.assertTrue(self.first_line(w, st, "continue")[1].endswith(" · Reuse: #31"))

    def test_reviewers_never_reuse(self):
        h = sha(1)
        ts = tasks(task("BUG1", repo="lemma"))
        w = world(ts, {"BUG1": [pr(1, repo="lemma", head=h, readies=[ready(h)])]})
        st = {"orders": {"B-BUG1-1": {"task": "BUG1", "kind": "builder", "issue": 20, "filed": ago(300).isoformat(),
                                      "launched": ago(295).isoformat()}}}
        self.assertNotIn("Reuse", self.first_line(w, st, "reviewer")[1])

    def test_launch_is_remembered_on_the_open_order(self):
        ts = tasks(task("BUG1", repo="lemma"))
        w = world(ts, orders=[order("B-BUG1-1", "builder", "BUG1", issue=20, launched=2)])
        st = {"orders": {"B-BUG1-1": {"task": "BUG1", "kind": "builder", "issue": 20, "filed": ago(5).isoformat()}}}
        run_plan(w, st)
        self.assertEqual(st["orders"]["B-BUG1-1"]["launched"], ago(2).isoformat())


class AnsweredSpecQuestion(unittest.TestCase):
    def test_answer_sends_the_builder_back_not_another_reviewer(self):
        h = sha(1)
        ts = tasks(task("A5", repo="lemma-browser"))
        p = pr(7, head=h, readies=[ready(h, at=120)], checks={"gate": "success", "pr-gate": "success"},
               verdicts=[verdict("spec", "R-A5-1-1", h, at=60)])
        w = world(ts, {"A5": [p]})
        self.assertEqual(run_plan(w, {})[3]["A5"].state, "spec-question")
        w = world(ts, {"A5": [p]}, spec_changed={"A5": ago(10)})
        acts, _, _, views = run_plan(w, {})
        self.assertEqual(views["A5"].state, "rework")
        a = next(a for a in acts if a.op == "file")
        self.assertEqual((a.kind, a.reason), ("continue", "Control answered the spec question"))
        self.assertIn("specs/A5.md", a.fields["findings_block"])


class RoadmapBeforeBugs(unittest.TestCase):
    def test_roadmap_builders_keep_starting_where_bug_builders_stop(self):
        ts = tasks(task("OS-L7", repo="lemma"), task("BUG9", repo="lemma", lane="bugs"))
        w = world(ts, max_open_prs={"lemma": 20}, open_pr_headroom=10, roadmap_open_pr_headroom=2)
        w.open_counts = {"lemma": 15}
        self.assertEqual(filed(run_plan(w, aged_ready("OS-L7", "BUG9"))[0]), [("builder", "OS-L7")])
        w.open_counts = {"lemma": 18}
        self.assertEqual(filed(run_plan(w, aged_ready("OS-L7", "BUG9"))[0]), [])


class LastReviewCycle(unittest.TestCase):
    """Mayank, 6 Dec 2026: a stuck task's last-cycle fix runs on GPT-6.2 Astra Max and is told to be thorough."""

    MODELS = {"last_cycle": "GPT-6.2 Astra Max", "last_cycle_effort": "max"}

    def _w(self, rounds, cap=None, kind="rework", models=None):
        heads = [sha(10 + i) for i in range(rounds)]
        p = pr(7, head=heads[-1], verdicts=[verdict(kind if i == rounds - 1 else "rework", f"R-B4-{i}-1", heads[i],
                                                    at=9 - i) for i in range(rounds)])
        t = task("B4", **({"review_rounds_cap": cap} if cap is not None else {}))
        return world(tasks(t), {"B4": [p]}, timing={"review_rounds_cap": 3},
                     models=self.MODELS if models is None else models)

    def _order(self, w, kind="continue", st=None):
        from foreman.config import load_templates
        from foreman.render import order_body
        acts, _, _, views = run_plan(w, st)
        a = next(a for a in acts if a.op == "file" and a.kind == kind)
        return views["B4"], order_body(load_templates(), kind, a.fields)

    def test_the_last_cycle_fix_runs_on_astra_under_the_hard_stop(self):
        # Mayank, 6 Dec 2026: from the third review on, the hard stop replaces "fix every finding, be thorough".
        v, body = self._order(self._w(3, cap=4))
        self.assertTrue(v.last_cycle)
        self.assertEqual(body.splitlines()[0], "Model: GPT-6.2 Astra Max · Effort: max")
        self.assertIn("Hard stop", body)
        self.assertIn("Fix only the findings that are H1 to H4", body)
        self.assertNotIn("Be thorough.", body)

    def test_the_last_cycle_starts_a_new_work_task(self):
        st = {"orders": {"B-B4-1": {"task": "B4", "kind": "builder", "issue": 20, "filed": ago(300).isoformat(),
                                    "launched": ago(295).isoformat()}}}
        self.assertNotIn("Reuse", self._order(self._w(3, cap=4), st=st)[1].splitlines()[0])

    def test_an_earlier_granted_cycle_keeps_the_builder_model(self):
        v, body = self._order(self._w(3, cap=5))
        self.assertFalse(v.last_cycle)
        self.assertEqual(body.splitlines()[0], "Model: GPT-6.2 Sol Max · Effort: max")
        self.assertNotIn("Last review cycle", body)

    def test_a_task_never_held_keeps_the_builder_model(self):
        v, body = self._order(self._w(2))
        self.assertFalse(v.last_cycle)
        self.assertTrue(body.startswith("Model: GPT-6.2 Sol Max"))

    def test_off_when_no_last_cycle_model_is_set(self):
        v, body = self._order(self._w(3, cap=4, models={"last_cycle": ""}))
        self.assertTrue(v.last_cycle)
        self.assertTrue(body.startswith("Model: GPT-6.2 Sol Max"))
        self.assertNotIn("Last review cycle", body)

    def test_reviewers_keep_their_model_in_the_last_cycle(self):
        v, body = self._order(self._w(3, cap=4, kind="fixed"), kind="reviewer")
        self.assertTrue(v.last_cycle)
        self.assertTrue(body.startswith("Model: GPT-6.2 Sol Max"))
        self.assertNotIn("Last review cycle", body)


class ChatsOnly(unittest.TestCase):
    """Mayank, 6 Dec 2026: builds and fixes go to his chats; Codex reviews only."""

    def _w(self, orders=None, **prs):
        ts = tasks(task("B4"), task("B5"), task("B6"), task("B7"))
        return world(ts, prs, orders=orders or [], chats_only=True)

    def test_unlaunched_build_orders_close_launched_and_reviewer_orders_stay(self):
        h = sha(7)
        p = pr(7, head=h, verdicts=[verdict("rework", "R-B4-x-1", h)])
        r = pr(8, head=sha(8), readies=[ready(sha(8))])
        w = self._w([order("C-B4-2", "continue", "B4", issue=60), order("B-B6-1", "builder", "B6", issue=61, launched=2),
                     order(f"R-B5-{sha(8)[:7]}-1", "reviewer", "B5", issue=62)], B4=[p], B5=[r])
        acts = run_plan(w, {"orders": {f"R-B5-{sha(8)[:7]}-1": {"head": sha(8)}}})[0]
        self.assertEqual(closed(acts), [("C-B4-2", "chats only (Mayank, 6 Dec 2026): the task goes to a chat")])
        self.assertEqual(filed(acts), [])

    def test_a_missed_build_order_is_not_refiled(self):
        p = pr(7, pushed=200)
        w = self._w([order("C-B4-2", "continue", "B4", created=60, launched=59)], B4=[p])
        acts, esc, *_ = run_plan(w)
        self.assertEqual(closed(acts), [("C-B4-2", "launched but no push for 45 minutes")])
        self.assertEqual((filed(acts), esc), ([], []))

    def test_prompts_list_every_round_a_builder_owes_closest_to_merging_first(self):
        from foreman import render
        from foreman.orders import READY_ONLY
        a, b, c = sha(1), sha(2), sha(3)
        w = self._w(B4=[pr(4, head=a, pushed=200)],                                              # stalled
                    B5=[pr(5, head=b, verdicts=[verdict("rework", "R-B5-x-1", b)])],             # rework
                    B6=[pr(6, head=c, verdicts=[verdict("fixed", "R-B6-x-1", c, at=4),
                                                verdict("approve", "R-B6-y-1", c, at=2)])])     # needs Ready
        st = {"orders": {"R-B6-y-1": {"head": c}}}
        views = compute(w, st)[0]
        picks = chat_prompt_list(views, w, [])
        self.assertEqual([v.id for v in picks], ["B6", "B5", "B4", "B7"])
        templates = {"chat-builder": (ROOT / "templates" / "chat-builder.md").read_text()}
        text = render.prompts(views, w, picks, templates, st)
        self.assertIn("### 1 · B6 · Title B6 (lemma-browser) · continues PR #6 · post Ready", text)
        self.assertIn(READY_ONLY, text)
        ready_block = text.split("### 2 ·")[0]
        self.assertNotIn("Build all of it", ready_block)
        self.assertIn("Build all of it", text.split("### 2 ·")[1])
        self.assertIn("This round: Your brief is the Rework verdict by codex-R-B5-x-1", text)
        self.assertIn("This round: the last builder stopped without Ready", text)
        self.assertIn("3 open PR(s) need a builder", text)
        self.assertNotIn("Codex takes", text)

    def test_open_bug_prs_are_offered_when_new_bug_builders_are_off(self):
        h = sha(7)
        ts = tasks(task("B4"), task("BUG1", lane="bugs"), task("BUG2", lane="bugs"))
        w = world(ts, {"BUG1": [pr(7, head=h, verdicts=[verdict("rework", "R-BUG1-x-1", h)])]},
                  chats_only=True, bug_share=0)
        self.assertEqual([v.id for v in chat_prompt_list(compute(w, {})[0], w, [])], ["BUG1", "B4"])

    def test_a_round_a_chat_claimed_is_not_offered_until_the_claim_lapses(self):
        from foreman.render import next_action
        h = sha(7)
        p = pr(7, head=h, updated=2, body="Task: B4 · Agent: chat-123456#ab12\n",
               verdicts=[verdict("rework", "R-B4-x-1", h)])
        w = self._w(B4=[p])
        st = {}
        views = compute(w, st)[0]
        self.assertEqual(views["B4"].chat_claim, "chat-123456#ab12")
        self.assertEqual([v.id for v in chat_prompt_list(views, w, [])], ["B5", "B6", "B7"])
        self.assertEqual(next_action(views["B4"], [], w.settings), "Chat at work · chat-123456#ab12")
        st["chat_claims"]["B4"]["at"] = (NOW - timedelta(minutes=121)).isoformat()
        views = compute(w, st)[0]
        self.assertEqual(views["B4"].chat_claim, "")
        self.assertEqual(chat_prompt_list(views, w, [])[0].id, "B4")

    def test_a_claim_ends_when_the_chat_posts_ready_and_ci_fails(self):
        h = sha(7)
        p = pr(7, head=h, updated=2, pushed=200, body="Task: B4 · Agent: chat-123456#ab12\n",
               readies=[ready(h, at=1)], checks={"gate": "failure"})
        w = world(tasks(task("B4")), {"B4": [p]}, chats_only=True, required_checks={"lemma-browser": ["gate"]})
        st = {"chat_claims": {"B4": {"agent": "chat-123456#ab12", "at": (NOW - timedelta(minutes=20)).isoformat()}}}
        views = compute(w, st)[0]
        self.assertEqual((views["B4"].state, views["B4"].chat_claim), ("red", ""))
        self.assertEqual([v.id for v in chat_prompt_list(views, w, [])], ["B4"])

    def test_an_old_chat_name_on_a_quiet_pr_is_no_claim(self):
        p = pr(7, updated=300, pushed=300, body="Task: B4 · Agent: chat-123456#ab12\n")
        views = compute(self._w(B4=[p]), {})[0]
        self.assertEqual((views["B4"].state, views["B4"].chat_claim), ("stalled", ""))

    def test_a_red_pr_gets_a_fix_ci_prompt(self):
        from foreman import render
        h = sha(7)
        p = pr(7, head=h, readies=[ready(h)], checks={"gate": "failure"})
        w = world(tasks(task("B4")), {"B4": [p]}, chats_only=True, required_checks={"lemma-browser": ["gate"]})
        views = compute(w, {})[0]
        self.assertEqual(views["B4"].state, "red")
        templates = {"chat-builder": (ROOT / "templates" / "chat-builder.md").read_text()}
        text = render.prompts(views, w, chat_prompt_list(views, w, []), templates, {})
        self.assertIn("· fix CI", text)
        self.assertIn("This round: CI check `gate` fails on head", text)

    def test_held_tasks_are_not_offered(self):
        h = sha(7)
        p = pr(7, head=h, verdicts=[verdict("rework", f"R-B4-{i}-1", sha(10 + i) if i < 2 else h, at=10 - i) for i in range(3)])
        w = world(tasks(task("B4")), {"B4": [p]}, chats_only=True, timing={"review_rounds_cap": 3})
        self.assertEqual(chat_prompt_list(compute(w, {})[0], w, []), [])


class SlimBody(unittest.TestCase):
    def test_the_waiting_for_base_line_survives_slimming(self):
        from foreman.collect import _slim_body
        body = "Task: OS-L32 · Agent: codex-C-OS-L32-4\n\nSummary\n\nHand-off: done\nWaiting for base: #2001, #2003\n"
        slim = _slim_body(body)
        self.assertEqual(slim.splitlines(), ["Task: OS-L32 · Agent: codex-C-OS-L32-4", "Hand-off: done",
                                             "Waiting for base: #2001, #2003"])
        self.assertIn("waiting for base", slim.lower())


class IncidentOrders(unittest.TestCase):
    def test_control_incident_reviewer_order_is_left_open(self):
        # Control, 7 Dec 2026: order #566 (R-INC2031-...) was closed as "task no longer on the board" before launch.
        w = world(tasks(task("OS-L7")), orders=[order("R-INC2031-d46e95e-1", "reviewer", "incident")])
        acts = run_plan(w)[0]
        self.assertEqual([c for c in closed(acts) if c[0].startswith("R-INC")], [])

