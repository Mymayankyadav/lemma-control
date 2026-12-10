"""Compute each task's state from a World. Pure apart from the `state` dict it updates
(remembered merges, time in state, CI failure history)."""
from __future__ import annotations

from datetime import datetime, timedelta

from . import parse
from .model import PR, TaskView, World

# "bundled": a member of a bundle that has not merged yet; the bundle is built and ordered, never the member.
CONFLICT = "merge-conflict"  # pseudo-check: GitHub reports the Ready head cannot merge into the base branch
PR_STATES = ("spec-question", "merging", "red", "review", "fixing", "rework", "stalled", "building")


def _iso(d: datetime) -> str:
    return d.isoformat()


def dependents(tasks: dict[str, dict]) -> dict[str, int]:
    """Number of tasks that transitively need each task."""
    direct: dict[str, set[str]] = {tid: set() for tid in tasks}
    for tid, t in tasks.items():
        for n in t.get("needs", []):
            base, _ = parse.parse_need(n)
            if base in direct:
                direct[base].add(tid)
                owner = tasks[base].get("bundle")  # what waits on a member waits on its bundle
                if owner in direct and owner != tid and t.get("bundle") != owner:
                    direct[owner].add(tid)
    memo: dict[str, set[str]] = {}

    def walk(tid: str, stack: frozenset) -> set[str]:
        if tid in memo:
            return memo[tid]
        out: set[str] = set()
        for d in direct.get(tid, ()):
            if d in stack:
                continue
            out |= {d} | walk(d, stack | {d})
        memo[tid] = out
        return out

    return {tid: len(walk(tid, frozenset({tid}))) for tid in tasks}


def priority_key(tasks: dict[str, dict], deps: dict[str, int]):
    def key(tid: str):
        t = tasks[tid]
        prio = t.get("priority")
        return (int(t.get("wave", 9)), -deps.get(tid, 0), prio if isinstance(prio, int) else 999,
                parse.natural_key(tid))
    return key


def claude_crew(t: dict) -> bool:
    """Mayank, 6 Dec 2026: GPT is out of this task's flow. Claude sessions that Control starts build and review it;
    the foreman files no order and offers no chat prompt for it (SPEC "Claude crew")."""
    return str(t.get("crew") or "").lower() == "claude"


def chat_crew(t: dict) -> bool:
    """Mayank, 9 Dec 2026: Control handed the task's build to a chat (Astra). The foreman files no Codex builder,
    continuation or debugger order and offers no chat prompt for it; reviews still follow the chat's push or Ready.
    Control sets `crew: chat` before it gives the prompt and removes it when the chat's round is over."""
    return str(t.get("crew") or "").lower() == "chat"


def count_approvals(pr: PR, known_orders: set[str]) -> int:
    # Like core's gate, only a reviewer's latest verdict on this head stands.
    latest = {v.agent.lower(): v for v in sorted(pr.verdicts, key=lambda v: v.at) if v.head == pr.head}
    ids = {v.order_id for v in latest.values()
           if v.kind == "approve" and v.head == pr.head and v.order_id in known_orders
           and v.order_id.startswith("R-") and v.agent not in pr.trailers
           and v.agent in (f"codex-{v.order_id}", f"claude-{v.order_id}")}
    return len(ids)


def _known(known_orders: set[str], tid: str, t: dict, pr: PR) -> set[str]:
    """A Claude-crew task's reviewer orders are filed by Control (label order-reviewer only, so Dot never launches
    them): its approvals count when they name an `R-<task>-` order."""
    if not claude_crew(t):
        return known_orders
    return known_orders | {x.order_id for x in pr.verdicts if x.order_id.startswith(f"R-{tid}-")}


def compute(world: World, state: dict) -> tuple[dict[str, TaskView], list[tuple[str, str]]]:
    s = world.settings
    timing = s["timing"]
    now = world.now
    tasks = world.tasks
    merged_mem = state.setdefault("merged", {})
    prev = state.setdefault("tasks", {})
    ci_fail = state.setdefault("ci_failures", {})
    known_orders = set(state.get("orders", {})) | {o.order_id for o in world.orders}
    escalations: list[tuple[str, str]] = []

    # A merged `revert #<pr>` undoes that PR: its task is open again (RULES 11).
    for tid, m in list(merged_mem.items()):
        if (m["repo"], m["pr"]) in world.reverted:
            del merged_mem[tid]
    for tid, lst in world.prs.items():
        for p in lst:
            if (p.repo, p.number) in world.reverted:
                p.state = "reverted"
            elif p.state == "merged" and tid not in merged_mem:
                merged_mem[tid] = {"repo": p.repo, "pr": p.number, "at": _iso(p.merged_at)}

    def done_at(tid: str) -> datetime | None:
        if tid in merged_mem:
            return parse.ts(merged_mem[tid]["at"])
        b = tasks.get(tid, {}).get("bundle")
        if b in merged_mem:
            return parse.ts(merged_mem[b]["at"])
        d = tasks.get(tid, {}).get("done_at")
        if not d and b and tasks.get(b, {}).get("done"):
            d = tasks[b].get("done_at")
        return parse.ts(str(d) + ("T00:00:00+00:00" if len(str(d)) == 10 else "")) if d else None

    def is_done(tid: str) -> bool:
        t = tasks.get(tid, {})
        if t.get("done") or tid in merged_mem:
            return True
        b = t.get("bundle")
        return bool(b) and b != tid and (bool(tasks.get(b, {}).get("done")) or b in merged_mem)

    def need_ok(need: str) -> bool:
        base, days = parse.parse_need(need)
        if base not in tasks or not is_done(base):
            return False
        if days:
            at = done_at(base)
            return bool(at) and now >= at + timedelta(days=days)
        return True

    def open_pr(tid: str) -> PR | None:
        return next((p for p in world.prs.get(tid, []) if p.state == "open"), None)

    def stack_bases(tid: str, t: dict, depth: int | None = None) -> list[tuple[str, int, str]] | None:
        """Stacked start (Mayank, 5 Dec 2026, for the 8 Dec beta): a roadmap or bug task whose every unmet need is in
        flight in the same repo (an open PR on a task that itself waits for nothing) starts on that PR's branch
        instead of waiting for the merge. None when it cannot stack.
        `stack_depth` (Mayank, 9 Dec 2026: start every waiting task now) sets how deep: 1 is one level only. Above 1
        a base may itself be stacked, and a need with no PR yet that could start stacked is built against its spec
        on that need's own bases (the order says so; the PR waits for that need to merge)."""
        # Mayank, 10 Dec 2026: bug-lane tasks stack too (browser Harden BB52-BB62 on BF6).
        if not s.get("stacked_starts") or t.get("lane") not in ("roadmap", "bugs"):
            return None
        if depth is None:
            depth = int(s.get("stack_depth", 1) or 1)
        if depth < 1:
            return None
        bases: dict[str, tuple[str, int, str]] = {}
        for n in t.get("needs", []):
            if need_ok(n):
                continue
            base, days = parse.parse_need(n)
            owner = tasks.get(base, {}).get("bundle") or base
            o = tasks.get(owner)
            if (days or not o or o.get("repo") != t.get("repo") or o.get("parked") or o.get("gate")
                    or o.get("lane") not in ("roadmap", "bugs")):
                return None
            p = open_pr(owner)
            o_ready = all(need_ok(x) for x in o.get("needs", []))
            if p is not None and (o_ready or (depth > 1 and stack_bases(owner, o, depth - 1))):
                bases[owner] = (owner, p.number, p.branch)
            elif p is None and depth > 1 and not o_ready and (inherited := stack_bases(owner, o, depth - 1)):
                for b in inherited:  # build on the need's own bases, against the need's spec
                    bases.setdefault(b[0], b)
            else:
                return None
        return list(bases.values()) or None

    stacked_mem = state.setdefault("stacked", {})
    views: dict[str, TaskView] = {}
    for tid, t in tasks.items():
        lst = world.prs.get(tid, [])
        open_prs = [p for p in lst if p.state == "open"]
        merged = [p for p in lst if p.state == "merged"]
        v = TaskView(id=tid, task=t, required=2 if t.get("lock") else 1)
        v.pr = open_prs[0] if open_prs else (merged[0] if merged else None)
        v.extra_prs = open_prs[1:]
        for extra in v.extra_prs:
            escalations.append((f"dup:{tid}:{extra.number}",
                                f"{tid}: two open PRs (#{open_prs[0].number} wins, #{extra.number} is extra)"))
        for n in t.get("needs", []):
            if parse.parse_need(n)[0] not in tasks:
                escalations.append((f"deps:{tid}:{n}", f"{tid}: unknown dependency `{n}` in tasks.yaml"))
        v.missing_needs = [n + (f" (in {tasks[parse.parse_need(n)[0]]['bundle']})"
                                if tasks.get(parse.parse_need(n)[0], {}).get("bundle") else "")
                           for n in t.get("needs", []) if not need_ok(n)]
        pr = open_prs[0] if open_prs else None
        if t.get("bundle") and open_prs and not is_done(tid):
            escalations.append((f"bundled-pr:{tid}:{open_prs[0].number}",
                                f"{tid}: has its own open PR #{open_prs[0].number} but is in bundle {t['bundle']}"))

        if is_done(tid):
            v.state = "done"
        elif t.get("bundle"):
            v.state = "bundled"
        elif t.get("parked") or t.get("gate"):
            v.state = "parked"
        elif t.get("owner") and not t.get("owner_done"):
            v.state = "owner"
        elif t.get("lane") == "control":
            v.state = "control"
        elif v.missing_needs and (bases := stack_bases(tid, t)):
            v.stack = bases
            if pr is None:
                v.state = "early"
            else:
                known = _known(known_orders, tid, t, pr)
                st = _pr_state(v, pr, world, known, timing, now)
                waiting_for_base = "waiting for base" in (pr.body or "").lower()
                if st == "spec-question":
                    v.state = st
                elif waiting_for_base and s.get("prereview_stacked"):
                    # Mayank, 9 Dec 2026: a finished stacked PR is reviewed while its base is still open, so after
                    # the base merges only the take-main merge needs a second look. No Ready until the base merges.
                    v.needs_ready = False
                    v.approvals = count_approvals(pr, known)
                    if st == "rework":
                        v.state = "rework"
                    elif v.approvals >= v.required:
                        v.state = "waiting"
                    else:
                        v.prereview = True
                        v.state = "review"
                else:
                    v.state = st if st in ("building", "stalled", "rework") and not waiting_for_base else "waiting"
        elif v.missing_needs:
            v.state = "waiting"
        elif pr is None:
            v.state = "ready"
        else:
            v.state = _pr_state(v, pr, world, _known(known_orders, tid, t, pr), timing, now)

        # Stacked starts: remember them; when the bases merge, the PR must take main before Ready.
        if v.stack:
            stacked_mem[tid] = {"bases": [b[0] for b in v.stack]}
        elif tid in stacked_mem:
            mem = stacked_mem[tid]
            mem.setdefault("unstacked_at", _iso(now))
            last = (pr.last_push or pr.created_at) if pr else None
            if v.needs_ready and pr and last and last < parse.ts(mem["unstacked_at"]):
                # The approval is for the stacked head. Its builder must take main and push,
                # and that new head needs its own review.
                v.needs_ready = False
                v.approvals = 0
                v.state = "stalled" if now - last > timedelta(minutes=timing["stall_minutes"]) else "building"
            if pr is None or v.state not in ("building", "stalled") or (last and last >= parse.ts(mem["unstacked_at"])):
                del stacked_mem[tid]  # merged, Ready, or the builder already pushed after the bases merged
            elif now - last > timedelta(minutes=int(timing.get("rebase_quiet_minutes", 20))):
                v.rebase_due = True

        if v.pr and v.pr.state == "open":
            # one round per reviewed head: a 🔒 task gets two verdicts per head (Control, 5 Dec 2026)
            v.rounds = len({x.head for x in v.pr.verdicts if x.kind in ("fixed", "rework")})
            cap = int(t.get("review_rounds_cap", timing.get("review_rounds_cap", 0)) or 0)
            v.cap = cap
            v.capped = (cap > 0 and v.rounds >= cap and v.state in PR_STATES and v.state != "merging"
                        and not v.needs_ready)
            # Last review cycle (Mayank, 6 Dec 2026): a task that was held at the global cap and that Control gave
            # more rounds is one round below its own cap, so the next fix decides it (SPEC "Last review cycle").
            stuck_at = int(timing.get("review_rounds_cap", 0) or 0) or int(timing["review_rounds_escalate"])
            v.last_cycle = (cap > 0 and v.rounds == cap - 1 and v.rounds >= stuck_at
                            and v.state in PR_STATES and v.state != "merging" and not v.needs_ready)
        if v.pr and v.pr.state == "open":
            # A chat claims a round by naming itself on line 1 of the PR body (BUILDER.md "Claim"). Remember when the
            # name first appeared; the round is the chat's for chat_claim_minutes (Mayank, 6 Dec 2026: chats only).
            claims = state.setdefault("chat_claims", {})
            agent = parse.line1_agent(v.pr.body) or ""
            mem = claims.get(tid)
            if agent.startswith("chat-"):
                if not mem or mem.get("agent") != agent:
                    fresh = now - v.pr.updated_at < timedelta(minutes=30)  # an old name on a quiet PR is no new claim
                    mem = claims[tid] = {"agent": agent, "at": _iso(now if fresh else v.pr.updated_at)}
                since = parse.ts(mem["at"])
                # The claim ends when the chat has pushed or posted Ready since claiming: the round is over, and a red
                # check or a new verdict is a new round for the Prompts issue.
                moved = ((v.pr.last_push and v.pr.last_push > since)
                         or any(r.at > since for r in v.pr.readies if r.head == v.pr.head))
                # A chat that opened the PR itself claimed it when it opened it, so a Ready it posted on the head before
                # the foreman first saw the PR already ends that round (9 Dec 2026: BB42, BB43 and BB45 opened, posted
                # Ready within minutes and then waited over an hour for a review behind their own claim).
                if since - v.pr.created_at < timedelta(minutes=30):
                    moved = moved or any(r.at > v.pr.created_at for r in v.pr.readies if r.head == v.pr.head)
                # A continuation can claim an existing PR, push and post its Ready
                # between two polls. The same chat's post on its current reviewable
                # head ends that round even if we first observed the name later.
                if v.state == "review" and v.pr.last_push:
                    moved = moved or any(
                        r.agent == agent and r.head == v.pr.head and r.at >= v.pr.last_push
                        for r in v.pr.readies
                    )
                if not moved and now - since < timedelta(minutes=int(timing.get("chat_claim_minutes", 120))):
                    v.chat_claim = agent
            elif mem:
                del claims[tid]
        if v.state == "red":
            heads = ci_fail.setdefault(tid, {}).setdefault(v.failed_check, [])
            if pr.head not in heads:
                heads.append(pr.head)
        elif v.state == "done":
            ci_fail.pop(tid, None)

        p = prev.get(tid)
        if p and p.get("state") == v.state:
            v.since = parse.ts(p["since"])
        else:
            v.since = now
            prev[tid] = {"state": v.state, "since": _iso(now)}

        if (v.state in PR_STATES and v.state != "merging" and not v.needs_ready
                and v.rounds >= timing["review_rounds_escalate"]):
            escalations.append((f"rounds:{tid}:{v.rounds}",
                                f"{tid}: {v.rounds} review rounds without approval (PR #{pr.number})"
                                + ("; orders stopped until Control triages it" if v.capped else "")))
        if v.state == "spec-question":
            last = pr.verdicts[-1]
            escalations.append((f"spec:{tid}:{_iso(last.at)}",
                                f"{tid}: spec question from {last.agent} on PR #{pr.number}"))
        if v.state == "building" and now - v.since > timedelta(hours=timing["building_escalate_hours"]):
            escalations.append((f"long:{tid}:{prev[tid]['since']}",
                                f"{tid}: building for more than {timing['building_escalate_hours']} hours"))
        views[tid] = v

    for tid in list(prev):
        if tid not in tasks:
            del prev[tid]

    red_since = state.setdefault("main_red_since", {})
    for repo, red in world.main_red.items():
        if red:
            red_since.setdefault(repo, _iso(now))
            since = parse.ts(red_since[repo])
            if now - since > timedelta(minutes=timing["main_red_alert_minutes"]):
                escalations.append((f"main:{repo}:{red_since[repo]}", f"{repo}: `main` red since {red_since[repo][:16]}Z"))
        elif red is False:
            red_since.pop(repo, None)

    return views, escalations


def failed_repairs(state: dict, tid: str, check: str) -> int:
    heads = state.get("ci_failures", {}).get(tid, {}).get(check, [])
    return max(0, len(heads) - 1)


def _pr_state(v: TaskView, pr: PR, world: World, known: set[str], timing: dict, now: datetime) -> str:
    latest = pr.verdicts[-1] if pr.verdicts else None
    if latest and latest.kind == "spec":
        answered = world.spec_changed.get(v.id)
        if not (answered and answered > latest.at):
            return "spec-question"
        if latest.head == pr.head:
            return "rework"  # answered: the builder applies the answer (not another review of the same head)
    if any(x.kind == "rework" and x.head == pr.head for x in pr.verdicts):
        return "rework"  # a Rework on this head outranks its Ready until the builder pushes
    if any(r.head == pr.head for r in pr.readies):
        names = world.settings.get("required_checks", {}).get(pr.repo) or sorted(pr.checks)
        failed = [n for n in names if pr.checks.get(n) == "failure"]
        if pr.mergeable is False:
            failed.insert(0, CONFLICT)  # it cannot merge, approved or not: the builder merges main and resolves it
        v.approvals = count_approvals(pr, known)
        if failed:
            v.failed_check = failed[0]
            return "red"
        if v.approvals >= v.required:
            return "merging"
        return "review"
    approvals = count_approvals(pr, known)
    if approvals >= v.required:
        v.approvals = approvals
        # An approved head that cannot merge (a conflict with main, or a required check failed on it) is no Ready-only
        # case: the builder must push, which voids the approval (9 Dec 2026: B39 missed two no-push orders because its
        # approved head conflicted with main and failed its own device tests).
        names = world.settings.get("required_checks", {}).get(pr.repo) or sorted(pr.checks)
        failed = [n for n in names if pr.checks.get(n) == "failure"]
        if pr.mergeable is False:
            failed.insert(0, CONFLICT)
        if failed:
            v.failed_check = failed[0]
            return "red"
        # Approved, but no Ready names the head: a reviewer's fix was the last push (6 Dec 2026: BUG1770 and OS-L29 sat
        # approved for hours). The merge bot needs a Ready on the head; a continuation posts it without pushing.
        v.needs_ready = True
        return "fixing"
    if any(x.kind == "fixed" and x.head == pr.head for x in pr.verdicts):
        # a reviewer's fix on this head, even when one approval followed it (a 🔒 task needs a second reviewer)
        v.approvals = approvals
        return "fixing"
    if latest and latest.head == pr.head and latest.kind == "rework":
        return "rework"
    last = pr.last_push or pr.created_at
    if now - last > timedelta(minutes=timing["stall_minutes"]):
        return "stalled"
    return "building"
