"""Load board/tasks.yaml, board/settings.yaml, templates and foreman/state.json."""
from __future__ import annotations

import json
from pathlib import Path

import yaml

ROOT = Path(__file__).resolve().parent.parent

DEFAULTS = {
    "mode": "shadow",
    "owner_login": "Mymayankyadav",
    "crew_login": "CHANGE-ME",
    "control_repo": "Mymayankyadav/lemma-control",
    "issues": {"board": 1, "prompts": 2, "digest": 3},
    "chat_window_minutes": 30,
    "codex_first": False,
    "chats_only": False,
    "chats_at_once": 6,
    "caps": {"codex_builders": 4, "codex_reviewers": 3, "codex_orders_per_day": 40},
    "bug_share": 3,
    "max_open_prs": {},
    "open_pr_headroom": 2,
    "roadmap_open_pr_headroom": 2,
    "timing": {
        "stall_minutes": 90,
        "launch_timeout_minutes": 30,
        "silent_minutes": 45,
        "review_rounds_escalate": 3,
        "ci_repairs_before_debugger": 2,
        "main_red_alert_minutes": 30,
        "building_escalate_hours": 6,
    },
    "models": {
        "builder": "GPT-6.2 Sol Max", "builder_effort": "max", "builder_subagents": 3,
        "reviewer": "GPT-6.2 Astra Max", "reviewer_effort": "max", "reviewer_subagents": 3,
    },
    "digest": {"times_ist": ["09:00", "21:00"],
               "mention_owner_only_for": ["owner_queue_new", "escalation", "main_red"]},
    "repos": {},
    "required_checks": {},
    "main_workflows": {},
}


def _merge(base: dict, over: dict) -> dict:
    out = dict(base)
    for k, v in (over or {}).items():
        out[k] = _merge(base[k], v) if isinstance(v, dict) and isinstance(base.get(k), dict) else v
    return out


def load_settings(root: Path = ROOT) -> dict:
    data = yaml.safe_load((root / "board" / "settings.yaml").read_text()) or {}
    return _merge(DEFAULTS, data)


def load_tasks(root: Path = ROOT) -> dict[str, dict]:
    data = yaml.safe_load((root / "board" / "tasks.yaml").read_text()) or {}
    tasks: dict[str, dict] = {}
    for t in data.get("tasks", []):
        t = dict(t)
        t["id"] = str(t["id"])
        t["needs"] = [str(n) for n in (t.get("needs") or [])]
        if t["id"] in tasks:
            raise ValueError(f"duplicate task id {t['id']} in tasks.yaml")
        tasks[t["id"]] = t
    return tasks


def load_templates(root: Path = ROOT) -> dict[str, str]:
    return {p.stem: p.read_text() for p in (root / "templates").glob("*.md")}


def state_path(root: Path = ROOT) -> Path:
    return root / "foreman" / "state.json"


def load_state(root: Path = ROOT) -> dict:
    p = state_path(root)
    if p.exists():
        return json.loads(p.read_text())
    return {}


def save_state(state: dict, root: Path = ROOT) -> None:
    state_path(root).write_text(json.dumps(state, indent=1, sort_keys=True) + "\n")
