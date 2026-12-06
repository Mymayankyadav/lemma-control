import unittest

from foreman import config, render
from foreman.model import TaskView
from foreman.orders import hard_stop_line


class Mode(unittest.TestCase):
    """Manual or auto, switched by Control when Mayank says so (6 Dec 2026)."""

    def test_manual_is_chats_only(self):
        s = config.apply_mode({"build_mode": "manual", "chats_only": False, "codex_first": False})
        self.assertTrue(s["chats_only"])
        self.assertFalse(s["codex_first"])
        self.assertFalse(s["auto"])

    def test_auto_lets_codex_build_at_once(self):
        s = config.apply_mode({"build_mode": "Auto", "chats_only": True, "codex_first": False})
        self.assertFalse(s["chats_only"])
        self.assertTrue(s["codex_first"])
        self.assertTrue(s["auto"])

    def test_unset_mode_changes_nothing(self):
        s = {"build_mode": "", "chats_only": True}
        self.assertIs(config.apply_mode(s), s)

    def test_settings_file_names_a_mode(self):
        self.assertIn(config.load_settings()["build_mode"], ("manual", "auto"))

    def test_auto_header_says_codex_builds(self):
        from tests.helpers import world
        w = world({})
        w.settings = config.apply_mode(dict(w.settings, build_mode="auto"))
        self.assertIn("Auto mode", render.prompts({}, w, [], config.load_templates()))


class HardStop(unittest.TestCase):
    """From the third review on, reviewers block only on H1 to H4 (Mayank, 6 Dec 2026)."""

    def test_first_two_reviews_have_no_hard_stop(self):
        for r in (0, 1):
            self.assertEqual(hard_stop_line(TaskView(id="X1", task={}, rounds=r)), "")

    def test_third_review_on_has_the_hard_stop(self):
        line = hard_stop_line(TaskView(id="X1", task={}, rounds=2))
        self.assertIn("Hard stop", line)
        self.assertIn("H1 to H4", line)
        self.assertIn("Notes for Harden", line)
        self.assertNotIn("issue", line)

    def test_reviewer_template_carries_the_line(self):
        tpl = config.load_templates()["order-reviewer"]
        self.assertIn("{hard_stop_line}", tpl)
        self.assertIn("HS", render.fill(tpl, {"hard_stop_line": "HS"}))

    def test_review_rubric_defines_h1_to_h4(self):
        text = (config.ROOT / "REVIEW.md").read_text()
        self.assertIn("### Hard stop from the third review", text)
        for h in ("| H1 |", "| H2 |", "| H3 |", "| H4 |"):
            self.assertIn(h, text)


class HardStopFix(unittest.TestCase):
    """A rework round under the hard stop fixes only H1 to H4 and records the rest."""

    def test_rework_brief_from_the_third_review(self):
        from foreman.orders import chat_brief, fields_for, hard_stop_fix_line
        from tests.helpers import pr, sha, verdict, world
        p = pr(7, repo="lemma", head=sha(5), verdicts=[verdict("rework", "R-X1-1-1", sha(5))])
        v = TaskView(id="X1", task={"id": "X1", "repo": "lemma", "title": "T"}, state="rework", pr=p, rounds=3,
                     last_cycle=True, cap=4)
        line = hard_stop_fix_line(v)
        self.assertIn("Known gaps (Harden)", line)
        self.assertIn("docs/current/X1.md", line)
        f = fields_for("builder", v, world({}), {})
        self.assertIn("Fix only the findings that are H1 to H4", f["chat_brief"])
        self.assertNotIn("fix every finding it lists", f["chat_brief"])
        self.assertNotIn("Be thorough", f["chat_brief"])
        c = fields_for("continue", v, world({}), {})
        self.assertIn("H1 to H4", c["findings_block"])
        self.assertEqual(c["last_cycle_line"], "")

    def test_early_rework_keeps_fix_everything(self):
        from foreman.orders import fields_for
        from tests.helpers import pr, sha, verdict, world
        p = pr(7, repo="lemma", head=sha(5), verdicts=[verdict("rework", "R-X1-1-1", sha(5))])
        v = TaskView(id="X1", task={"id": "X1", "repo": "lemma", "title": "T"}, state="rework", pr=p, rounds=1)
        f = fields_for("builder", v, world({}), {})
        self.assertIn("fix every finding it lists", f["chat_brief"])


class ReworkBrief(unittest.TestCase):
    def test_brief_names_the_rework_even_when_an_approve_came_later(self):
        from foreman.orders import fields_for
        from tests.helpers import pr, sha, verdict, world
        p = pr(7, repo="lemma", head=sha(5), verdicts=[verdict("rework", "R-X1-5-1", sha(5), at=3),
                                                        verdict("approve", "R-X1-5-2", sha(5), at=2)])
        v = TaskView(id="X1", task={"id": "X1", "repo": "lemma", "title": "T"}, state="rework", pr=p, rounds=1)
        f = fields_for("builder", v, world({}), {})
        self.assertIn("codex-R-X1-5-1", f["chat_brief"])
        self.assertNotIn("codex-R-X1-5-2", f["chat_brief"])


class ChatFinish(unittest.TestCase):
    """Mayank, 6 Dec 2026: chats self-review until a round finds nothing and fix their own findings."""

    def _prompt(self, needs_ready=False):
        from foreman.orders import fields_for
        from tests.helpers import pr, sha, world
        p = pr(7, repo="lemma", head=sha(5))
        v = TaskView(id="X1", task={"id": "X1", "repo": "lemma", "title": "T"}, state="stalled", pr=p,
                     needs_ready=needs_ready)
        return render.fill(config.load_templates()["chat-builder"], fields_for("builder", v, world({}), {}))

    def test_build_rounds_self_review_until_clean(self):
        body = self._prompt()
        self.assertIn("Keep going until a round finds no blocking finding", body)
        self.assertIn("you fix every blocking finding it reports", body)
        self.assertIn("cannot install or run a suite", body)

    def test_ready_only_round_has_no_push_loop(self):
        body = self._prompt(needs_ready=True)
        self.assertNotIn("Keep going until", body)
        self.assertIn("cannot install or run a suite", body)


if __name__ == "__main__":
    unittest.main()
