"""Entry point: `python -m foreman run | status`, with `--dry-run` to print instead of write."""
from __future__ import annotations

import argparse
import copy
import hashlib
import json
import os
import subprocess
import sys
from datetime import datetime, timedelta, timezone
from pathlib import Path

from . import config, render, scope
from .collect import collect
from .engine import compute
from .gh import GitHub
from .model import Order, World
from .orders import IST, Action, chat_prompt_list, plan

DIGEST_GRACE = timedelta(hours=2)


def sync_checkout(root: Path) -> None:
    """In Actions, start from the newest main, not the commit the run was triggered on.

    A queued run checks out the SHA from its trigger time; if an earlier run pushed state.json meanwhile, this run would
    plan from stale state and its push would conflict (4 Dec: an order's re-file record was lost that way)."""
    if os.environ.get("GITHUB_ACTIONS") != "true" or root != config.ROOT or not (root / ".git").exists():
        return
    r = subprocess.run(["git", "-C", str(root), "pull", "-q", "--ff-only", "origin", "main"],
                       capture_output=True, text=True)
    if r.returncode:
        print(f"::warning::could not update to the newest main: {r.stderr.strip()[:300]}")


def _hash(text: str) -> str:
    return hashlib.sha256(text.encode()).hexdigest()[:16]


def apply_orders(gh: GitHub, world: World, state: dict, actions: list[Action], templates: dict) -> list[Order]:
    """Close and file order issues. Returns the open orders after the changes."""
    repo = world.settings["control_repo"]
    open_orders = {o.order_id: o for o in world.orders if o.open}
    meta = state.setdefault("orders", {})
    for a in actions:
        if a.op != "close":
            continue
        gh.write("POST", f"repos/{repo}/issues/{a.issue}/comments", {"body": f"Closed by the foreman: {a.reason}."})
        gh.write("PATCH", f"repos/{repo}/issues/{a.issue}", {"state": "closed"})
        open_orders.pop(a.order_id, None)
        if a.order_id in meta:
            meta[a.order_id]["closed"] = world.now.isoformat()
    for a in actions:
        if a.op != "file":
            continue
        body = render.order_body(templates, a.kind, a.fields)
        res = gh.write("POST", f"repos/{repo}/issues", {
            "title": f"{a.order_id} · {a.kind} · {a.task}", "body": body,
            "labels": ["order", f"order-{a.kind}"]})
        number = (res or {}).get("number", 0)
        meta[a.order_id] = {"task": a.task, "kind": a.kind, "head": a.head, "filed": world.now.isoformat(),
                            "refile_of": a.refile_of, "issue": number, "ready_only": a.ready_only}
        open_orders[a.order_id] = Order(issue=number, order_id=a.order_id, kind=a.kind, task=a.task, open=True,
                                        created_at=world.now)
    return list(open_orders.values())


def digest_slot(now: datetime, times: list[str]) -> datetime | None:
    """The latest digest time (IST) at or before now, within the grace period."""
    local = now.astimezone(IST)
    best = None
    for day in (local.date() - timedelta(days=1), local.date()):
        for t in times:
            h, m = (int(x) for x in t.split(":"))
            slot = datetime(day.year, day.month, day.day, h, m, tzinfo=IST)
            if slot <= local and (best is None or slot > best):
                best = slot
    if best and local - best <= DIGEST_GRACE:
        return best
    return None


def digest_posts(views, world: World, state: dict, escalations, picks, oq_keys: list[str]) -> list[str]:
    """Digest and urgent comments due now. Updates state['digest']."""
    d = state.setdefault("digest", {})
    posts: list[str] = []
    reasons = set(world.settings["digest"].get("mention_owner_only_for", []))
    esc_keys = [k for k, _ in escalations]
    urgent = d.setdefault("urgent", {})
    for k, text in escalations:
        if k.startswith("main:"):
            repo = k.split(":")[1]
            if urgent.get(repo) != k and "main_red" in reasons:
                posts.append(render.digest(views, world, state, escalations, picks, True, None,
                                           urgent=f"{text}. Revert or incident fix needed."))
                urgent[repo] = k
    for repo in list(urgent):
        if world.main_red.get(repo) is False or repo not in world.main_red:
            del urgent[repo]
    slot = digest_slot(world.now, world.settings["digest"]["times_ist"])
    if slot and d.get("last_slot") != slot.isoformat():
        mention = (("owner_queue_new" in reasons and set(oq_keys) - set(d.get("owner_items", [])))
                   or ("escalation" in reasons and set(esc_keys) - set(d.get("escalations", [])))
                   or ("main_red" in reasons and any(world.main_red.values())))
        since = datetime.fromisoformat(d["last_at"]) if d.get("last_at") else None
        posts.append(render.digest(views, world, state, escalations, picks, bool(mention), since))
        d.update({"last_slot": slot.isoformat(), "last_at": world.now.isoformat(),
                  "owner_items": oq_keys, "escalations": esc_keys})
    return posts


def run(args, root: Path = config.ROOT, gh: GitHub | None = None, now: datetime | None = None) -> int:
    now = now or datetime.now(timezone.utc)
    if args.command == "run" and not args.dry_run:
        sync_checkout(root)
    settings = config.apply_mode(config.load_settings(root))
    tasks = config.load_tasks(root)
    templates = config.load_templates(root)
    state = config.load_state(root)
    cache_path = root / "foreman" / "cache.json"
    cache = json.loads(cache_path.read_text()) if cache_path.exists() else {}
    gh = gh or GitHub(etags=cache.setdefault("etags", {}), dry_run=args.dry_run or args.command == "status")
    live = settings["mode"] == "live"

    world = collect(gh, settings, tasks, cache, now)
    views, escalations = compute(world, state)
    # In shadow mode (and for status / dry runs) order planning must not advance counters.
    plan_state = state if (live and args.command == "run" and not args.dry_run) else copy.deepcopy(state)
    actions, more = plan(views, world, plan_state)
    escalations += more
    open_orders = [o for o in world.orders if o.open]

    if args.command == "status":
        picks = chat_prompt_list(views, world, open_orders)
        sys.stdout.write(render.status(views, world, state, escalations, picks, open_orders))
        return 0

    if live:
        open_orders = apply_orders(gh, world, plan_state, actions, templates)
    picks = chat_prompt_list(views, world, open_orders)
    issues = settings["issues"]
    control = settings["control_repo"]
    hashes = state.setdefault("hashes", {})

    published = json.loads(scope.tasks_json(tasks, views, root))["tasks"]
    scope_todo = [f"{tid}: " + "; ".join(f"`{u}`" for u in d["scope_unreadable"])
                  for tid, d in published.items()
                  if d["scope_unreadable"] and not d["done"] and not d["scope_open"] and d["lane"] != "control"
                  and not d.get("bundle")]
    board = render.board(views, world, open_orders, escalations, planned=actions, scope_todo=scope_todo)
    if hashes.get("board") != _hash(board) or args.dry_run:
        hashes["board"] = _hash(board)
        stamped = f"_Last change: {render.ist(now)} IST. Rewritten by the foreman; do not edit._\n\n" + board
        if not args.dry_run:
            (root / "BOARD.md").write_text(stamped)
        gh.write("PATCH", f"repos/{control}/issues/{issues['board']}", {"body": stamped})

    board_json = scope.tasks_json(tasks, views, root)
    json_path = root / "board" / "tasks.json"
    if not args.dry_run and (not json_path.exists() or json_path.read_text() != board_json):
        json_path.write_text(board_json)

    prompts = render.prompts(views, world, picks, templates, plan_state)
    if hashes.get("prompts") != _hash(prompts) or args.dry_run:
        hashes["prompts"] = _hash(prompts)
        gh.write("PATCH", f"repos/{control}/issues/{issues['prompts']}",
                 {"body": f"_Last change: {render.ist(now)} IST._\n\n" + prompts})

    if live:
        oq_keys = [k for k, _ in render.owner_queue(views, world)]
        for body in digest_posts(views, world, state, escalations, picks, oq_keys):
            gh.write("POST", f"repos/{control}/issues/{issues['digest']}/comments", {"body": body})

    if args.dry_run:
        for method, path, body in gh.writes:
            print(f"=== {method} {path}")
            print(body.get("body") if isinstance(body, dict) and "body" in body and len(body) == 1
                  else json.dumps(body, ensure_ascii=False, indent=1))
        print(f"=== {gh.calls} API calls; {len(actions)} order actions planned "
              f"({'applied' if live else 'not applied: mode ' + settings['mode']})")
        return 0

    config.save_state(state, root)
    cache_path.write_text(json.dumps(cache, sort_keys=True))
    print(f"foreman: {gh.calls} API calls, {len(gh.writes)} writes, {len(actions)} order actions, mode {settings['mode']}")
    return 0


def main(argv: list[str] | None = None) -> int:
    ap = argparse.ArgumentParser(prog="python -m foreman", description="Lemma foreman")
    ap.add_argument("--dry-run", action="store_true", help="print what would be written; write nothing")
    ap.add_argument("command", choices=["run", "status"])
    return run(ap.parse_args(argv))
