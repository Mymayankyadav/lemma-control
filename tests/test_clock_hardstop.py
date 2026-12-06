import unittest
from datetime import datetime, timezone

from foreman import config, render
from foreman.model import TaskView
from foreman.orders import hard_stop_line


def at(utc_hhmm: str) -> datetime:
    h, m = map(int, utc_hhmm.split(":"))
    return datetime(2026, 12, 6, h, m, tzinfo=timezone.utc)


class Clock(unittest.TestCase):
    """Chats by day, Codex by night (Mayank, 6 Dec 2026)."""
    base = {"chats_only": True, "codex_first": False, "chats_only_hours_ist": "08:00-23:00"}

    def test_day_keeps_chats_only(self):
        s = config.apply_clock(dict(self.base), at("08:30"))  # 14:00 IST
        self.assertTrue(s["chats_only"])
        self.assertFalse(s["codex_first"])
        self.assertFalse(s.get("night"))

    def test_night_lets_codex_build(self):
        for t in ("17:30", "20:00", "02:29"):  # 23:00, 01:30 and 07:59 IST
            s = config.apply_clock(dict(self.base), at(t))
            self.assertFalse(s["chats_only"], t)
            self.assertTrue(s["codex_first"], t)
            self.assertTrue(s["night"], t)

    def test_morning_edge_is_day(self):
        self.assertTrue(config.apply_clock(dict(self.base), at("02:30"))["chats_only"])  # 08:00 IST

    def test_window_across_midnight(self):
        s = dict(self.base, chats_only_hours_ist="20:00-02:00")
        self.assertTrue(config.apply_clock(s, at("19:00"))["chats_only"])   # 00:30 IST
        self.assertFalse(config.apply_clock(s, at("03:00"))["chats_only"])  # 08:30 IST

    def test_without_hours_or_chats_only_nothing_changes(self):
        s = dict(self.base, chats_only_hours_ist="")
        self.assertIs(config.apply_clock(s, at("20:00")), s)
        s = dict(self.base, chats_only=False)
        self.assertIs(config.apply_clock(s, at("20:00")), s)

    def test_settings_file_sets_the_hours(self):
        s = config.load_settings()
        self.assertEqual(s["chats_only_hours_ist"], "08:00-23:00")


class HardStop(unittest.TestCase):
    """From the third review on, reviewers block only on H1 to H4 (Mayank, 6 Dec 2026)."""

    def test_first_two_reviews_have_no_hard_stop(self):
        for r in (0, 1):
            self.assertEqual(hard_stop_line(TaskView(id="X1", task={}, rounds=r)), "")

    def test_third_review_on_has_the_hard_stop(self):
        line = hard_stop_line(TaskView(id="X1", task={}, rounds=2))
        self.assertIn("Hard stop", line)
        self.assertIn("H1 to H4", line)
        self.assertIn("`harden`", line)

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
