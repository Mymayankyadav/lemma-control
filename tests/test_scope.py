"""Scope lines -> globs for the gates, and board/tasks.json."""
import json
import unittest
from pathlib import Path

from foreman import config
from foreman.engine import compute
from foreman.scope import TEST_GLOBS, dependencies_line, parse_scope, tasks_json
from tests.helpers import world

ROOT = Path(__file__).resolve().parent.parent


class ScopeLines(unittest.TestCase):
    def test_paths_tests_and_parentheticals(self):
        g, u = parse_scope("src/features/life/**, src/flags.ts (`life: false`), tests, docs/current/OS-L10.md.")
        self.assertEqual(g[:2], ["src/features/life/**", "src/flags.ts"])
        self.assertIn("**/src/test/**", g)
        self.assertEqual(g[-1], "docs/current/OS-L10.md")
        self.assertEqual(u, [])

    def test_prose_is_reported_not_guessed(self):
        g, u = parse_scope("migration, registry, supabase/tests/life_03_data.sql, docs/current/OS-L7.md.")
        self.assertEqual(g, ["supabase/tests/life_03_data.sql", "docs/current/OS-L7.md"])
        self.assertEqual(u, ["migration", "registry"])

    def test_only_the_first_sentence_counts(self):
        g, u = parse_scope("contracts/**, docs/current/OS-L1.md. Starting point: `templates/contracts/` in this plan.")
        self.assertEqual((g, u), (["contracts/**", "docs/current/OS-L1.md"], []))

    def test_backticks_and_commas_inside_parentheses(self):
        g, _ = parse_scope("`app/theme/**`, res/font/** (Latin, subset), docs/current/A15.md")
        self.assertEqual(g, ["app/theme/**", "res/font/**", "docs/current/A15.md"])

    def test_dependencies_line_ignores_the_generic_note(self):
        self.assertEqual(dependencies_line("- Dependencies: only those named in this spec"), [])
        self.assertEqual(dependencies_line("Dependencies: `androidx.room:room-runtime`, kotlinx-coroutines"),
                         ["androidx.room:room-runtime", "kotlinx-coroutines"])


class TasksJson(unittest.TestCase):
    def test_every_board_task_is_published_with_its_scope(self):
        tasks = config.load_tasks(ROOT)
        views, _ = compute(world(tasks), {})
        data = json.loads(tasks_json(tasks, views, ROOT))["tasks"]
        self.assertEqual(set(data), set(tasks))
        self.assertEqual(data["B11"]["scope"][0], "rules/**")
        self.assertTrue(data["B11"]["lock"])
        self.assertTrue(data["BUG1747"]["scope_open"])
        self.assertTrue(data["OS-L1"]["done"])
        # the gates map an in-flight PR (pre-v4 title) to its task by `pr`
        self.assertEqual(data["OS-L6"]["pr"], 1943)
        self.assertIsNone(data["A9"]["pr"])
        self.assertEqual(data["A9"]["scope"], ["bridge/**", "docs/current/A9.md"])
        self.assertEqual(TEST_GLOBS[0], "tests/**")


if __name__ == "__main__":
    unittest.main()
