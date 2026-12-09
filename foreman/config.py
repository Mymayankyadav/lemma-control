"""Load board/tasks.yaml, board/settings.yaml, templates and foreman/state.json."""
from __future__ import annotations

import json
from pathlib import Path

import yaml

from .parse import parse_need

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
    "build_mode": "",  # "manual" or "auto" (Mayank tells Control); "" = chats_only and codex_first as set
    "missed_builds_to_chats": False,  # true: a launched build order with no push goes to a chat, not back to Codex
    "stacked_starts": False,  # Mayank, 5 Dec 2026: settings.yaml turns it on for the 8 Dec beta
    "stack_depth": 1,  # Mayank, 9 Dec 2026: how many levels a stacked start may reach (1 = one level only)
    "prereview_stacked": False,  # Mayank, 9 Dec 2026: review a finished stacked PR while its base is open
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
        "review_rounds_cap": 0,  # 0 = no cap
        "rebase_quiet_minutes": 20,
        "chat_review_quiet_minutes": 30,  # Mayank, 9 Dec 2026: a chat-crew PR is reviewed after its Ready or this long without a push
        "ci_repairs_before_debugger": 2,
        "main_red_alert_minutes": 30,
        "building_escalate_hours": 6,
    },
    "models": {
        "builder": "GPT-6.2 Sol Max", "builder_effort": "max", "builder_subagents": 3,
        "reviewer": "GPT-6.2 Sol Max", "reviewer_effort": "max", "reviewer_subagents": 3,
        "last_cycle": "", "last_cycle_effort": "max",  # "" = off; see SPEC "Last review cycle"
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


def apply_mode(settings: dict) -> dict:
    """Manual or auto (Mayank, 6 Dec 2026; he tells Control when to switch, and Control sets `build_mode`).
    manual: builds and fixes go to his chats (chats_only). auto: the run behaves as if chats_only were off and
    codex_first on, so Codex builds and follows up at once; a chat's live claim still keeps its task, and Codex takes
    it over when the chat stops (stalled), CI fails or a review sends it back."""
    mode = str(settings.get("build_mode") or "").strip().lower()
    if mode not in ("manual", "auto"):
        return settings
    out = dict(settings)
    if mode == "manual":
        out.update(chats_only=True, auto=False)
    else:
        out.update(chats_only=False, codex_first=True, auto=True)
    return out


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
    apply_bundles(tasks)
    return tasks


def apply_bundles(tasks: dict[str, dict]) -> None:
    """A bundle is a task with `members`: one builder builds them all in one PR. Each member gets `bundle: <id>`
    (the foreman then never orders it on its own, and it is done when the bundle merges). The bundle needs what its
    members need from outside the bundle, and is 🔒 when any member is."""
    for bid, b in tasks.items():
        members = [str(m) for m in (b.get("members") or [])]
        if not members:
            continue
        b["members"] = members
        needs = list(b.get("needs") or [])
        for m in members:
            mt = tasks.get(m)
            if mt is None:
                raise ValueError(f"bundle {bid}: unknown member {m}")
            if mt.get("members"):
                raise ValueError(f"bundle {bid}: member {m} is itself a bundle")
            if mt.get("bundle") and mt["bundle"] != bid:
                raise ValueError(f"bundle {bid}: {m} is already in bundle {mt['bundle']}")
            if mt.get("repo") != b.get("repo"):
                raise ValueError(f"bundle {bid}: member {m} is in {mt.get('repo')}, the bundle in {b.get('repo')}")
            mt["bundle"] = bid
            for n in mt.get("needs", []):
                base = parse_need(n)[0]
                if base not in members and n not in needs and base != bid:
                    needs.append(n)
        b["needs"] = needs
        if any(tasks[m].get("lock") for m in members):
            b["lock"] = True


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
