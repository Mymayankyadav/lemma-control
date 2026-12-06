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


if __name__ == "__main__":
    unittest.main()
