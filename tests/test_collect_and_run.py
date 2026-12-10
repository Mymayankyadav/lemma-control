"""Parsing, collection from recorded API fixtures, the digest mention rule and an end-to-end run."""
import json
import shutil
import tempfile
import unittest
from argparse import Namespace
from datetime import timedelta
from pathlib import Path

from foreman import cli, config, parse
from foreman.collect import collect
from foreman.engine import compute
from foreman.render import owner_queue
from tests.helpers import (CREW, NOW, OWNER, FakeGitHub, api_comment, api_commit, api_pr, ago, sha, settings, task,
                           tasks, world)

FIX = Path(__file__).parent / "fixtures"
ROOT = Path(__file__).resolve().parent.parent


class Parsing(unittest.TestCase):
    def test_task_matching(self):
        ts = tasks(task("B1"), task("B11"), task("BUG1816", repo="lemma"), task("OS-L6", repo="lemma"))
        pr_map = {("lemma", 1943): "OS-L6"}
        m = lambda title, body="", repo="lemma-browser", n=1: parse.task_for_pr(title, body, repo, ts, pr_map, n)
        self.assertEqual(m("B1 Spike"), "B1")
        self.assertEqual(m("B11 · Rule engine"), "B11")
        self.assertIsNone(m("B12 Page maps"))
        self.assertIsNone(m("B1x Spike"))
        self.assertEqual(m("Something", "Task: B11 · Agent: chat-1#abcd"), "B11")
        self.assertEqual(m("bug #1816 Preserve notes", repo="lemma"), "BUG1816")
        self.assertEqual(m("N309 Life access", repo="lemma", n=1943), "OS-L6")
        self.assertIsNone(m("B1 Spike", repo="lemma"))  # task belongs to another repo

    def test_ready_formats(self):
        h = sha("a")
        self.assertEqual(parse.parse_ready(f"Ready · Head: {h}\nAgent: chat-2#x1y2"), (h, "chat-2#x1y2"))
        self.assertEqual(parse.parse_ready(f"Ready · Agent: chat-2#x1y2\n---\nHead: {h}"), (h, "chat-2#x1y2"))
        self.assertIsNone(parse.parse_ready(f"Not ready · Head: {h}"))
        self.assertIsNone(parse.parse_ready("Ready · Head: abc"))

    def test_verdict_format(self):
        h = sha("b")
        self.assertEqual(parse.parse_verdict(f"Approve\nOrder: R-B4-bbbbbbb-1 · Head: {h} · Agent: codex-R-B4-bbbbbbb-1\nFindings:"),
                         ("approve", "R-B4-bbbbbbb-1", h, "codex-R-B4-bbbbbbb-1"))
        self.assertEqual(parse.parse_verdict(f"Fixed, re-review\nOrder: R-1 · Head: {h} · Agent: a")[0], "fixed")
        self.assertEqual(parse.parse_verdict(f"Spec question\nOrder: R-1 · Head: {h} · Agent: a")[0], "spec")
        self.assertIsNone(parse.parse_verdict(f"Approve · Agent: chat-1#abcd\n---\nHead: {h}"))  # legacy format
        self.assertIsNone(parse.parse_verdict(f"Looks good\nOrder: R-1 · Head: {h} · Agent: a"))

    def test_trailers_handoff_launch_needs(self):
        self.assertEqual(parse.commit_trailers("Fix\n\nAgent: codex-R-1\nCo-Authored-By: x"), {"codex-R-1"})
        self.assertEqual(parse.handoff("Task: B6\nHand-off: done A; remaining B"), "done A; remaining B")
        self.assertEqual(parse.launch_comment("LAUNCHED https://x/y"), ("launched", "https://x/y"))
        self.assertEqual(parse.launch_comment("FAILED quota"), ("failed", "quota"))
        self.assertEqual(parse.parse_need("P4+14d"), ("P4", 14))
        self.assertEqual(parse.order_title("R-B4-1234567-1 · reviewer · B4"), ("R-B4-1234567-1", "reviewer", "B4"))


class Collection(unittest.TestCase):
    def routes(self, comments=None):
        h = sha(1)
        return {
            "repos/Mymayankyadav/lemma-browser/pulls?state=open": json.loads((FIX / "browser_open_prs.json").read_text()),
            "repos/Mymayankyadav/lemma-browser/pulls?state=closed": [api_pr(2, "B2 Spike", sha(2), merged=60, state="closed")],
            "repos/Mymayankyadav/lemma/pulls?state=open": [api_pr(1943, "N309 Life access (OS-L6)", h)],
            "repos/Mymayankyadav/lemma/issues/1943/comments": comments or [],
            "repos/Mymayankyadav/lemma/pulls/1943/commits": [api_commit(h, 20, "work\n\nAgent: chat-9#zz11")],
            "repos/Mymayankyadav/lemma/commits/" + h + "/check-runs": {"check_runs": [
                {"id": 1, "name": "scope", "status": "completed", "conclusion": "success"},
                {"id": 2, "name": "fast-gate", "status": "completed", "conclusion": "failure"},
                {"id": 3, "name": "fast-gate", "status": "completed", "conclusion": "success"}]},
            "repos/Mymayankyadav/lemma/commits/" + h + "/status": {"statuses": []},
        }

    def board_tasks(self):
        return config.load_tasks(ROOT)

    def test_recorded_browser_prs_match_their_tasks(self):
        gh = FakeGitHub(self.routes())
        w = collect(gh, settings(), self.board_tasks(), {}, NOW)
        got = {tid: [p.number for p in lst] for tid, lst in w.prs.items() if lst[0].repo == "lemma-browser"}
        self.assertEqual(got, {"B6": [3], "B4": [4], "B11": [5], "B3": [6], "B1": [7], "B7": [8], "B2": [2]})

    def test_only_trusted_comments_count_and_checks_follow_ready(self):
        h = sha(1)
        oid = f"R-OS-L6-{h[:7]}-1"
        comments = [api_comment(f"Ready · Head: {h}\nAgent: chat-9#zz11", 15),
                    api_comment(f"Approve\nOrder: {oid} · Head: {h} · Agent: codex-{oid}", 10, login="stranger"),
                    api_comment(f"Approve\nOrder: {oid} · Head: {h} · Agent: codex-{oid}", 9, login=CREW)]
        gh = FakeGitHub(self.routes(comments))
        w = collect(gh, settings(), self.board_tasks(), {}, NOW)
        p = w.prs["OS-L6"][0]
        self.assertEqual([v.author for v in p.verdicts], [CREW])
        self.assertEqual(p.trailers, {"chat-9#zz11"})
        self.assertEqual(p.checks, {"scope": "success", "fast-gate": "success"})  # newest run per name wins
        self.assertEqual(p.last_push, ago(20).replace(microsecond=0))

    def test_edited_signals_count_only_where_the_merge_bot_counts_them(self):
        # BF5, 10 Dec 2026: the browser bot ignored an approval edited 6 s after posting while the foreman counted it,
        # so the board read "merging" and ordered no new review. Core's gate (verdicts.forHead) ignores an edited
        # Ready or Approve too, but keeps an edited Rework (bug hunt B-016); the android and browser bots ignore all.
        from foreman.collect import fetch_details
        from foreman.model import PR
        h = sha(1)
        o1, o2 = f"R-BF5-{h[:7]}-1", f"R-BF5-{h[:7]}-2"
        edited = api_comment(f"Approve\nOrder: {o1} · Head: {h} · Agent: codex-{o1}", 10)
        edited["updated_at"] = ago(9.9).strftime("%Y-%m-%dT%H:%M:%SZ")
        plain = api_comment(f"Approve\nOrder: {o2} · Head: {h} · Agent: codex-{o2}", 9)
        same = dict(plain, updated_at=plain["created_at"])
        for repo, want in (("lemma-browser", [o2]), ("lemma-android", [o2]), ("lemma", [o2])):
            gh = FakeGitHub({f"repos/Mymayankyadav/{repo}/issues/51/comments": [edited, same],
                             f"repos/Mymayankyadav/{repo}/pulls/51/commits": [api_commit(h, 20)]})
            pr = PR(repo, 51, "BF5 x", "", "open", False, h, "b", [], ago(30), ago(1))
            fetch_details(gh, f"Mymayankyadav/{repo}", pr, {CREW})
            self.assertEqual([v.order_id for v in pr.verdicts], want, repo)

    def test_scope_failing_only_on_the_open_pr_limit_reads_as_full(self):
        h = sha(1)
        comments = [api_comment(f"Ready · Head: {h}\nAgent: chat-9#zz11", 15)]
        routes = self.routes(comments)
        routes["repos/Mymayankyadav/lemma/commits/" + h + "/check-runs"] = {"check_runs": [
            {"id": 1, "name": "scope", "status": "completed", "conclusion": "failure",
             "output": {"title": "scope failed: MAX-OPEN-PRS"}},
            {"id": 2, "name": "fast-gate", "status": "completed", "conclusion": "failure",
             "output": {"title": "scope failed: MAX-OPEN-PRS, SCOPE"}}]}
        w = collect(FakeGitHub(routes), settings(), self.board_tasks(), {}, NOW)
        self.assertEqual(w.prs["OS-L6"][0].checks, {"scope": "full", "fast-gate": "failure"})
        self.assertTrue(any("lemma #1943" in n and "open-PR limit" in n for n in w.notes))
        self.assertEqual(w.open_counts["lemma"], 1)

    def test_launched_counts_from_dot_and_the_owner_only(self):
        from foreman.collect import collect_orders
        def order(n):
            return {"number": n, "title": f"R-B35-{sha(5)[:7]}-{n} · reviewer · B35", "comments": 1,
                    "created_at": ago(30).strftime("%Y-%m-%dT%H:%M:%SZ")}
        routes = {"repos/Mymayankyadav/lemma-control/issues?orders": [order(1), order(2), order(3)],
                  "repos/Mymayankyadav/lemma-control/issues/1/comments": [api_comment("LAUNCHED https://dot/1", 20)],
                  "repos/Mymayankyadav/lemma-control/issues/2/comments": [
                      api_comment("LAUNCHED https://dot/2\n\n---\n_Generated by Claude Code_", 5, login=OWNER)],
                  "repos/Mymayankyadav/lemma-control/issues/3/comments": [
                      api_comment("LAUNCHED https://evil/3", 5, login="stranger")]}
        got = {o.issue: o.launch_url for o in collect_orders(FakeGitHub(routes), "Mymayankyadav/lemma-control", CREW, OWNER)}
        self.assertEqual(got, {1: "https://dot/1", 2: "https://dot/2", 3: None})

    def test_open_counts_leave_out_ci_prs(self):
        routes = self.routes()
        ci = api_pr(1990, "revert #1985", sha(9))
        ci["body"] = "Task: revert #1985 · Agent: ci"
        routes["repos/Mymayankyadav/lemma/pulls?state=open"] = routes["repos/Mymayankyadav/lemma/pulls?state=open"] + [ci]
        w = collect(FakeGitHub(routes), settings(), self.board_tasks(), {}, NOW)
        self.assertEqual(w.open_counts["lemma"], 1)

    def test_pr_details_are_cached_by_updated_at_and_head(self):
        cache = {}
        gh = FakeGitHub(self.routes())
        collect(gh, settings(), self.board_tasks(), cache, NOW)
        first = sum(1 for g in gh.gets if g.endswith("/comments"))
        gh2 = FakeGitHub(self.routes())
        collect(gh2, settings(), self.board_tasks(), cache, NOW)
        self.assertGreater(first, 0)
        self.assertEqual(sum(1 for g in gh2.gets if g.endswith("/comments") and "/lemma/" in g), 0)

    def test_ci_merge_main_commits_do_not_reset_the_stall_clock(self):
        h = sha(1)
        r = self.routes()
        ci = api_commit(sha(7), 2, "ci: merge main (bookkeeping only: NEXT.md)")
        ci["author"] = {"login": "lemma-ci"}
        r["repos/Mymayankyadav/lemma/pulls/1943/commits"] = [api_commit(sha(6), 200, "work\n\nAgent: chat-9#zz11"), ci]
        w = collect(FakeGitHub(r), settings(), self.board_tasks(), {}, NOW)
        self.assertEqual(w.prs["OS-L6"][0].last_push, ago(200).replace(microsecond=0))

    def test_cache_entries_from_an_older_version_are_fetched_again(self):
        cache = {}
        collect(FakeGitHub(self.routes()), settings(), self.board_tasks(), cache, NOW)
        del cache["prs"]["lemma#1943"]["v"]  # same updated_at and head, written before CACHE_VERSION
        gh = FakeGitHub(self.routes())
        collect(gh, settings(), self.board_tasks(), cache, NOW)
        self.assertGreater(sum(1 for g in gh.gets if g.endswith("/1943/comments")), 0)
        from foreman.collect import CACHE_VERSION
        self.assertEqual(cache["prs"]["lemma#1943"]["v"], CACHE_VERSION)

    def test_main_red_uses_the_latest_completed_run_per_workflow(self):
        r = self.routes()
        r["repos/Mymayankyadav/lemma/actions/runs"] = {"workflow_runs": [
            {"name": "CI", "status": "in_progress", "conclusion": None},
            {"name": "CI", "status": "completed", "conclusion": "failure"},
            {"name": "sweep", "status": "completed", "conclusion": "success"},
            {"name": "CI", "status": "completed", "conclusion": "success"}]}
        w = collect(FakeGitHub(r), settings(main_workflows={"lemma": ["CI"]}), self.board_tasks(), {}, NOW)
        self.assertTrue(w.main_red["lemma"])

    def test_main_red_counts_dispatched_runs_and_asks_for_every_event(self):
        r = self.routes()
        r["repos/Mymayankyadav/lemma/actions/runs"] = {"workflow_runs": [
            {"name": "review-merge", "event": "workflow_run", "status": "completed", "conclusion": "success"},
            {"name": "CI", "event": "workflow_dispatch", "status": "completed", "conclusion": "failure"}]}
        seen = []
        gh = FakeGitHub(r)
        real = gh._request_once
        def spy(method, path, params, body, etag):
            if path.endswith("/actions/runs"):
                seen.append(dict(params or {}))
            return real(method, path, params, body, etag)
        gh._request_once = spy
        w = collect(gh, settings(main_workflows={"lemma": ["CI"]}), self.board_tasks(), {}, NOW)
        self.assertTrue(w.main_red["lemma"])
        self.assertTrue(seen and all("event" not in p for p in seen))

    def test_untrusted_crew_login_is_reported(self):
        s = settings(crew_login="CHANGE-ME")
        w = collect(FakeGitHub(self.routes()), s, self.board_tasks(), {}, NOW)
        self.assertTrue(any("crew_login" in n for n in w.notes))


class SyncCheckout(unittest.TestCase):
    def test_only_runs_in_actions_on_the_real_checkout(self):
        import os
        from unittest import mock
        from foreman import cli, config
        with mock.patch.object(cli.subprocess, "run") as run, mock.patch.dict(os.environ, {"GITHUB_ACTIONS": "true"}):
            cli.sync_checkout(Path("/tmp/not-the-foreman"))
            run.assert_not_called()
        with mock.patch.object(cli.subprocess, "run") as run, mock.patch.dict(os.environ, {"GITHUB_ACTIONS": ""}):
            cli.sync_checkout(config.ROOT)
            run.assert_not_called()
        with mock.patch.object(cli.subprocess, "run") as run, mock.patch.dict(os.environ, {"GITHUB_ACTIONS": "true"}):
            run.return_value.returncode = 0
            cli.sync_checkout(config.ROOT)
            self.assertEqual(run.call_args[0][0][-5:], ["pull", "-q", "--ff-only", "origin", "main"])


class Digest(unittest.TestCase):
    def test_digest_slots_in_ist(self):
        times = ["09:00", "21:00"]
        self.assertIsNone(cli.digest_slot(NOW, times))  # 17:30 IST: no slot within 2 h
        at = NOW.replace(hour=15, minute=35)  # 21:05 IST
        self.assertEqual(cli.digest_slot(at, times).strftime("%H:%M"), "21:00")

    def _post(self, st, w):
        views, esc = compute(w, st)
        oq = [k for k, _ in owner_queue(views, w)]
        return cli.digest_posts(views, w, st, esc, [], oq)

    def test_mention_only_when_owner_queue_gains_an_item(self):
        at = NOW.replace(hour=15, minute=35)
        st = {}
        ts = tasks(task("A13", gate="D13"))
        posts = self._post(st, world(ts, now=at))
        self.assertEqual(len(posts), 1)
        self.assertTrue(posts[0].startswith(f"@{OWNER} **Digest"))
        self.assertEqual(self._post(st, world(ts, now=at + timedelta(minutes=5))), [])  # once per slot
        posts = self._post(st, world(ts, now=at + timedelta(hours=12)))  # next slot, nothing new
        self.assertTrue(posts[0].startswith("**Digest"))
        ts2 = tasks(task("A13", gate="D13"), task("A12", gate="D7"))
        posts = self._post(st, world(ts2, now=at + timedelta(hours=24)))
        self.assertTrue(posts[0].startswith(f"@{OWNER}"))

    def test_urgent_main_red_once_per_episode(self):
        st = {}
        ts = tasks(task("A9"))
        self._post(st, world(ts, main_red={"lemma": True}))
        posts = self._post(st, world(ts, main_red={"lemma": True}, now=NOW + timedelta(minutes=31)))
        self.assertEqual(len(posts), 1)
        self.assertIn("**Urgent:**", posts[0])
        self.assertEqual(self._post(st, world(ts, main_red={"lemma": True}, now=NOW + timedelta(minutes=36))), [])


class EndToEnd(unittest.TestCase):
    def setUp(self):
        self.dir = Path(tempfile.mkdtemp())
        for sub in ("board", "templates"):
            shutil.copytree(ROOT / sub, self.dir / sub)
        (self.dir / "foreman").mkdir()
        self.routes = Collection().routes()

    def tearDown(self):
        shutil.rmtree(self.dir)

    def _run(self, mode, now=NOW):
        s = (self.dir / "board" / "settings.yaml").read_text()
        s = s.replace("mode: shadow", f"mode: {mode}").replace("mode: live", f"mode: {mode}")
        s = s.replace("chats_only: true ", "chats_only: false").replace("build_mode: manual", "build_mode: \"\"    ")  # these runs check Codex builder filing
        (self.dir / "board" / "settings.yaml").write_text(s)
        gh = FakeGitHub(self.routes)
        cli.run(Namespace(command="run", dry_run=False), root=self.dir, gh=gh, now=now)
        return gh

    def test_shadow_writes_board_and_prompts_but_no_orders(self):
        gh = self._run("shadow")
        paths = [p for _, p, _ in gh.writes]
        self.assertEqual(paths, ["repos/Mymayankyadav/lemma-control/issues/1", "repos/Mymayankyadav/lemma-control/issues/2"])
        board = (self.dir / "BOARD.md").read_text()
        self.assertIn("## Shadow mode: orders live mode would file now", board)
        self.assertIn("| OS-L6 |", board)
        self.assertEqual(json.loads((self.dir / "foreman" / "state.json").read_text()).get("orders", {}), {})
        gh2 = self._run("shadow", now=NOW + timedelta(minutes=5))
        self.assertEqual(gh2.writes, [])  # nothing changed: no rewrite

    def test_live_files_orders_with_labels_and_records_them(self):
        gh = self._run("live")
        files = [b for m, p, b in gh.writes if m == "POST" and p.endswith("/issues")]
        self.assertTrue(files)
        self.assertTrue(all(b["labels"][0] == "order" for b in files))
        self.assertRegex(files[0]["title"], r"^[BCDR]-\S+ · \w+ · \S+$")
        st = json.loads((self.dir / "foreman" / "state.json").read_text())
        self.assertEqual(len(st["orders"]), len(files))


if __name__ == "__main__":
    unittest.main()


class RerunChecks(unittest.TestCase):
    def test_a_failed_status_whose_run_is_running_again_reads_as_pending(self):
        # 9 Dec 2026: Control re-ran BB45's full-e2e after the "Loading page" flake; the status stayed failure until
        # the re-run reported, so the foreman kept the task red and ordered no review.
        from foreman.collect import fetch_checks
        full, h = "Mymayankyadav/lemma-browser", sha(5)
        url = f"https://github.com/{full}/actions/runs/777"
        routes = {f"repos/{full}/commits/{h}/check-runs": {"check_runs": []},
                  f"repos/{full}/commits/{h}/status": {"statuses": [
                      {"context": "full-e2e", "state": "failure", "target_url": url}]},
                  f"repos/{full}/actions/runs/777": {"status": "in_progress"}}
        self.assertEqual(fetch_checks(FakeGitHub(routes), full, h), {"full-e2e": "pending"})
        routes[f"repos/{full}/actions/runs/777"] = {"status": "completed", "conclusion": "failure"}
        self.assertEqual(fetch_checks(FakeGitHub(routes), full, h), {"full-e2e": "failure"})
        routes[f"repos/{full}/commits/{h}/status"]["statuses"][0]["target_url"] = "https://example.com/actions/runs/777"
        routes[f"repos/{full}/actions/runs/777"] = {"status": "in_progress"}
        self.assertEqual(fetch_checks(FakeGitHub(routes), full, h), {"full-e2e": "failure"})
