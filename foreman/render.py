"""Text the foreman writes: BOARD.md / Board issue, Prompts issue, Digest comments, order bodies, status."""
from __future__ import annotations

from collections import Counter, defaultdict
from datetime import datetime, timedelta

from . import parse
from .engine import dependents
from .model import Order, TaskView, World
from .engine import chat_crew, claude_crew
from .orders import IST, Action, BUILD_KINDS, claude_need

WAVE_TITLES = {0: "Done before go-live", 1: "Wave 1 · now", 9: "Gated by time or decision"}
STATE_ORDER = ["building", "stalled", "review", "fixing", "rework", "red", "merging", "spec-question",
               "ready", "early", "waiting", "bundled", "owner", "parked", "control", "done"]


class _Blank(dict):
    def __missing__(self, key):
        return ""


def fill(template: str, fields: dict) -> str:
    """Fill {placeholders}; unknown ones become empty."""
    return template.format_map(_Blank(fields))


def order_body(templates: dict[str, str], kind: str, fields: dict) -> str:
    name = {"builder": "order-builder", "reviewer": "order-reviewer", "continue": "order-continue",
            "debugger": "order-debugger"}[kind]
    return "\n".join(l for l in fill(templates[name], fields).splitlines() if l.strip()) + "\n"


def chat_prompt(templates: dict[str, str], fields: dict) -> str:
    return "\n".join(l for l in fill(templates["chat-builder"], fields).splitlines() if l.strip()) + "\n"


def ist(d: datetime | None, with_date: bool = True) -> str:
    if not d:
        return "—"
    return d.astimezone(IST).strftime("%d %b %H:%M" if with_date else "%H:%M")


def _md(text: str) -> str:
    return str(text).replace("|", "\\|").replace("\n", " ")


def next_action(v: TaskView, orders: list[Order], settings: dict) -> str:
    oids = ", ".join(o.order_id for o in orders)
    st = v.state
    t = v.task
    if st == "done":
        if t.get("owner_after_merge") and not t.get("owner_after_merge_done"):
            return f"Owner: {t['owner_after_merge']}"
        return f"Done in bundle {t['bundle']}" if t.get("bundle") and not t.get("done") else "—"
    if st == "parked":
        if isinstance(t.get("parked"), str) and not t.get("gate"):
            return t["parked"]  # a reason Control wrote, e.g. "Skipped for the beta"
        return "Not selected" if t.get("gate") == "not-selected" else f"Owner decision {t.get('gate') or '(parked)'}"
    if st == "owner":
        return f"Owner: {t['owner']}"
    if st == "control":
        return "Control with Mayank" + (f", after {', '.join(v.missing_needs)}" if v.missing_needs else " (ready)")
    if st == "early":
        return ("Stacked start on " + ", ".join(f"{b[0]} #{b[1]}" for b in v.stack)
                + (f" · {oids}" if oids else " · Codex builder due"))
    if st == "waiting" and v.stack:
        return "Built on " + ", ".join(f"{b[0]} #{b[1]}" for b in v.stack) + "; waits for it to merge"
    if st == "waiting":
        return "Needs " + ", ".join(v.missing_needs)
    if st == "bundled":
        return f"Built in bundle {t['bundle']}"
    if chat_crew(t) and st in ("building", "stalled", "rework", "red", "early", "ready"):
        return "Chat crew: " + (f"{v.chat_claim} at work" if v.chat_claim else "the chat Control handed it to builds it")
    if claude_crew(t) and st not in ("merging",):
        need = claude_need(v)
        return "Claude crew: " + (need if need else "Claude builder at work" if st == "building" else st)
    if st == "spec-question":
        return "Control answers the spec question"
    if st == "merging":
        return "Gate merges when checks pass"
    if st == "red":
        return f"Repair `{v.failed_check}`" + (f" · {oids}" if oids else "")
    if v.capped and st in ("review", "fixing", "rework", "stalled", "red", "building"):
        cap = t.get("review_rounds_cap", settings["timing"].get("review_rounds_cap"))
        return f"Held for Control: {v.rounds} review rounds (cap {cap})" + (f" · {oids}" if oids else "")
    if v.chat_claim and (st in ("stalled", "rework", "red") or v.needs_ready or v.rebase_due):
        return f"Chat at work · {v.chat_claim}"
    if v.needs_ready:
        return f"Approved {v.approvals}/{v.required}: Ready needed on the head" + (f" · {oids}" if oids else " · order due")
    if st in ("review", "fixing"):
        base = f"Review {v.approvals}/{v.required}" + (" (fresh reviewer after a fix)" if st == "fixing" else "")
        return base + (f" · {oids}" if oids else " · reviewer order due")
    if st == "rework":
        return "Continuation with the findings" + (f" · {oids}" if oids else "")
    if v.rebase_due and st in ("building", "stalled"):
        return "Base merged: continuation takes main" + (f" · {oids}" if oids else "")
    if st == "stalled":
        return "Continuation" + (f" · {oids}" if oids else ": chat prompt or Codex order")
    if st == "building":
        return "Builder at work" + (f" · {oids}" if oids else "")
    if st == "ready":
        if oids:
            return f"Codex builder · {oids}"
        if settings.get("chats_only"):
            return "Chat prompt (chats only)"
        window = 0 if settings.get("codex_first") else settings["chat_window_minutes"]
        return f"Chat prompt; Codex from {ist((v.since or datetime.now(IST)) + timedelta(minutes=window), False)} IST"
    return "—"


def owner_queue(views: dict[str, TaskView], world: World) -> list[tuple[str, str]]:
    deps = dependents(world.tasks)
    gates: dict[str, list[str]] = defaultdict(list)
    items: list[tuple[str, str]] = []
    for tid, v in views.items():
        t = v.task
        if v.state == "parked" and t.get("gate") and t.get("gate") != "not-selected":
            gates[str(t["gate"])].append(tid)
        elif v.state == "owner":
            items.append((f"owner:{tid}", f"{tid}: {t['owner']} (unblocks {deps.get(tid, 0)} tasks)"))
        elif v.state == "done" and t.get("owner_after_merge") and not t.get("owner_after_merge_done"):
            items.append((f"after:{tid}", f"{tid}: {t['owner_after_merge']}"))
    decisions = []
    for gate, ids in sorted(gates.items(), key=lambda kv: parse.natural_key(kv[0])):
        downstream = sum(deps.get(i, 0) for i in ids)
        decisions.append((f"gate:{gate}", f"Decision {gate}: unblocks {', '.join(ids)}"
                          + (f" (+{downstream} downstream)" if downstream else "")))
    return decisions + items


def board(views: dict[str, TaskView], world: World, open_orders: list[Order], escalations: list[tuple[str, str]],
          planned: list[Action] | None = None, scope_todo: list[str] | None = None) -> str:
    by_task: dict[str, list[Order]] = defaultdict(list)
    for o in open_orders:
        by_task[o.task].append(o)
    counts = Counter(v.state for v in views.values())
    summary = " · ".join(f"{s} {counts[s]}" for s in STATE_ORDER if counts[s])
    lines = ["# Lemma board", "",
             f"Mode: **{world.settings['mode']}** · {len(views)} tasks: {summary}", "",
             "Generated by the foreman from `board/tasks.yaml` and live GitHub. States are computed, never edited. "
             "Rules: [RULES.md](https://github.com/Mymayankyadav/lemma-control/blob/main/RULES.md).", ""]
    for n in world.notes:
        lines.append(f"> {n}")
    if world.notes:
        lines.append("")
    waves: dict[int, list[TaskView]] = defaultdict(list)
    for v in views.values():
        waves[int(v.task.get("wave", 9))].append(v)
    for w in sorted(waves):
        lines += [f"## {WAVE_TITLES.get(w, f'Wave {w}')}", "",
                  "| ID | Title | Repo | State | PR | Next action | Since (IST) |", "|---|---|---|---|---|---|---|"]
        for v in sorted(waves[w], key=lambda x: (x.task.get("lane") == "bugs", STATE_ORDER.index(x.state), x.id)):
            pr = f"[#{v.pr.number}]({v.pr.url})" if v.pr else ""
            if not pr and v.task.get("merged_pr"):
                n = v.task["merged_pr"]
                pr = f"[#{n}](https://github.com/Mymayankyadav/{v.repo}/pull/{n})"
            for extra in v.extra_prs:
                pr += f" +[#{extra.number}]({extra.url})"
            lock = " 🔒" if v.task.get("lock") and "🔒" not in v.task.get("title", "") else ""
            lines.append(f"| {v.id} | {_md(v.task.get('title', ''))}{lock} | {v.repo} | {v.state} | {pr} | "
                         f"{_md(next_action(v, by_task.get(v.id, []), world.settings))} | {ist(v.since)} |")
        lines.append("")
    lines += ["## Owner queue", ""]
    lines += [f"- {text}" for _, text in owner_queue(views, world)] or ["- Nothing waits for Mayank."]
    lines += ["", "## Control lane", ""]
    ctrl = [v for v in views.values() if v.state == "control"]
    lines += [f"- {v.id} · {v.task.get('title')} · {v.repo} · "
              + ("ready for Control" if not v.missing_needs else "needs " + ", ".join(v.missing_needs))
              for v in sorted(ctrl, key=lambda x: (int(x.task.get('wave', 9)), x.id))] or ["- None open."]
    lines += ["", "## Escalations", ""]
    lines += [f"- {text}" for _, text in escalations] or ["- None."]
    if scope_todo:
        lines += ["", "## Scope lines to rewrite as globs (Control)", "",
                  "The gate cannot read these phrases, so it reports out-of-scope paths to the reviewer instead of "
                  "failing for these tasks.", ""]
        lines += [f"- {x}" for x in scope_todo]
    red = [r for r, is_red in world.main_red.items() if is_red]
    lines += ["", "## `main` health", ""]
    lines += [f"- {r}: " + ("**red**" if r in red else "green") for r in sorted(world.main_red)]
    if planned is not None and world.settings["mode"] != "live":
        lines += ["", "## Shadow mode: orders live mode would file now", ""]
        files = [a for a in planned if a.op == "file"]
        lines += [f"- {a.order_id} · {a.kind} · {a.task}" + (f" · {a.reason}" if a.reason else "") for a in files] \
            or ["- None."]
    return "\n".join(lines).rstrip() + "\n"


def prompts(views: dict[str, TaskView], world: World, picks: list[TaskView], templates: dict[str, str],
            state: dict | None = None) -> str:
    from .orders import fields_for
    ready = sum(1 for v in picks if v.state in ("ready", "early"))
    stalled = len(picks) - ready
    now_n = min(len(picks), int(world.settings.get("chats_at_once", 6)))
    later = "" if world.settings.get("chats_only") else "; Codex takes what waits past the chat window"
    more = (f" Blocks {now_n + 1}–{len(picks)} are next: open one when a chat finishes{later}.") if len(picks) > now_n else ""
    head = (f"**Open {now_n} chat{'s' if now_n != 1 else ''} now** (blocks 1–{now_n}).{more} "
            f"{ready} new task(s) and {stalled} open PR(s) need a builder.") if picks else "**No chats needed now.**"
    if world.settings.get("auto"):
        head += " Auto mode: Codex builds and follows up; a chat is optional."
    full = [f"{r} has {world.open_counts.get(r, 0)} open PRs (limit {lim})"
            for r, lim in (world.settings.get("max_open_prs") or {}).items() if world.open_counts.get(r, 0) >= int(lim)]
    if full:
        head += " " + "; ".join(full) + ": its new tasks wait here until PRs merge."
    lines = ["# Prompts", "", head,
             "", "One block per chat. Paste it whole; the chat claims the task by opening or continuing its PR. "
             "A task leaves this list as soon as its PR moves or a Codex order covers it.", ""]
    for i, v in enumerate(picks, 1):
        extra = f" · continues PR #{v.pr.number}" if v.pr and v.pr.state == "open" else ""
        lane = " · bug" if v.lane == "bugs" else ""
        what = (" · post Ready" if v.needs_ready else " · fix CI" if v.state == "red" else " · rework" if v.state == "rework"
                else " · take main" if v.rebase_due else "")
        lines += [f"### {i} · {v.id} · {_md(v.task.get('title', ''))} ({v.repo}){extra}{what}{lane}", "", "```text",
                  chat_prompt(templates, fields_for("builder", v, world, state or {})).rstrip(), "```", ""]
    if not picks:
        lines.append("Nothing to staff right now.")
    return "\n".join(lines).rstrip() + "\n"


def digest(views: dict[str, TaskView], world: World, state: dict, escalations: list[tuple[str, str]],
           picks: list[TaskView], mention: bool, since: datetime | None, urgent: str | None = None) -> str:
    owner = world.settings["owner_login"]
    head = f"@{owner} " if mention else ""
    if urgent:
        return f"{head}**Urgent:** {urgent}\n"
    merged = []
    for tid, m in sorted(state.get("merged", {}).items()):
        at = datetime.fromisoformat(m["at"])
        if since is None or at > since:
            merged.append(f"{tid} ({m['repo']}#{m['pr']})")
    counts = Counter(v.state for v in views.values())
    caps = world.settings["caps"]
    oq = owner_queue(views, world)
    lines = [f"{head}**Digest · {ist(world.now)} IST**", "",
             f"- Merged since the last digest: {', '.join(merged) if merged else 'none'}",
             "- States: " + " · ".join(f"{s} {counts[s]}" for s in STATE_ORDER if counts[s] and s != "done"),
             f"- Ready and unstaffed: **{len(picks)}**: open {len(picks)} chats from Prompts #"
             f"{world.settings['issues']['prompts']}",
             f"- Codex orders today: {state.get('daily', {}).get('count', 0)} / {caps['codex_orders_per_day']} "
             f"(caps: {caps['codex_builders']} builders, {caps['codex_reviewers']} reviewers at once)",
             "- Owner queue:" + ("" if oq else " nothing")]
    lines += [f"  - {t}" for _, t in oq]
    lines.append("- Escalations:" + ("" if escalations else " none"))
    lines += [f"  - {t}" for _, t in escalations]
    red = [r for r, x in world.main_red.items() if x]
    if red:
        lines.append(f"- `main` red: {', '.join(red)}")
    return "\n".join(lines) + "\n"


def status(views: dict[str, TaskView], world: World, state: dict, escalations: list[tuple[str, str]],
           picks: list[TaskView], open_orders: list[Order]) -> str:
    day_ago = world.now - timedelta(hours=24)
    merged = [tid for tid, m in sorted(state.get("merged", {}).items())
              if datetime.fromisoformat(m["at"]) > day_ago]
    merged += [tid for tid, lst in world.prs.items() for p in lst
               if p.state == "merged" and p.merged_at and p.merged_at > day_ago and tid not in merged]
    c = Counter(v.state for v in views.values())
    caps = world.settings["caps"]
    oq = owner_queue(views, world)
    b = sum(1 for o in open_orders if o.kind in BUILD_KINDS)
    r = sum(1 for o in open_orders if o.kind == "reviewer")
    return "\n".join([
        f"1. Merged in the last 24 h: {', '.join(sorted(set(merged))) or 'none'}",
        f"2. Building {c['building']} · in review {c['review'] + c['fixing'] + c['merging']} · stalled {c['stalled']}"
        f" · rework {c['rework']} · red {c['red']}",
        f"3. Ready and unstaffed: {len(picks)} → open {len(picks)} chats from the Prompts issue "
        f"(#{world.settings['issues']['prompts']})",
        f"4. Owner queue ({len(oq)}): " + ("; ".join(t for _, t in oq) or "nothing"),
        f"5. Escalations ({len(escalations)}): " + ("; ".join(t for _, t in escalations) or "none")
        + ("; main red: " + ", ".join(x for x, red in world.main_red.items() if red)
           if any(world.main_red.values()) else ""),
        f"6. Codex orders today {state.get('daily', {}).get('count', 0)}/{caps['codex_orders_per_day']} · open "
        f"builders {b}/{caps['codex_builders']} · reviewers {r}/{caps['codex_reviewers']} · mode {world.settings['mode']}"
        + "".join(f" · open PRs {repo} {world.open_counts.get(repo, 0)}/{lim}"
                  for repo, lim in (world.settings.get("max_open_prs") or {}).items()),
    ]) + "\n"
