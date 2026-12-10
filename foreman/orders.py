"""Decide which order issues to close, re-file and file. Pure: returns actions; cli.py applies them."""
from __future__ import annotations

import re
from collections import Counter
from dataclasses import dataclass, field
from datetime import datetime, timedelta, timezone

from .engine import CONFLICT, chat_crew, claude_crew, failed_repairs, priority_key, dependents
from .model import Order, TaskView, World

IST = timezone(timedelta(hours=5, minutes=30))
BUILD_KINDS = ("builder", "continue", "debugger")
READY_ONLY = ("Approved, but no Ready names the head (a reviewer pushed the last fix). Do not push: a push voids the "
              "approvals. Check out the head, run the spec's tests the way CI does (TZ=UTC), add the `ready` label if it is "
              "missing, and post Ready for this exact head under your own name. A failure that also happens on main, or "
              "that comes from your machine (time zone, a timeout) while CI's fast-gate passed on this head, is no reason "
              "to hold Ready: note it in the PR body. Only if the PR's own code fails a test, post nothing and write a "
              "hand-off note instead")
PREFIX = {"builder": "B", "continue": "C", "debugger": "D", "reviewer": "R"}


@dataclass
class Action:
    op: str  # "file" | "close"
    kind: str
    task: str
    order_id: str
    head: str | None = None
    issue: int | None = None
    reason: str = ""
    refile_of: str | None = None
    fields: dict = field(default_factory=dict)
    ready_only: bool = False  # a continuation that only posts Ready on an approved head (no push)


def _group(kind: str) -> str:
    return "review" if kind == "reviewer" else "build"


def ist_date(now: datetime) -> str:
    return now.astimezone(IST).strftime("%Y-%m-%d")


def next_order_id(state: dict, kind: str, task: str, head: str | None, taken: set[str] = frozenset()) -> str:
    """Next free ID: counters live in state.json; IDs already used by any known order are skipped."""
    key = f"{PREFIX[kind]}-{task}" + (f"-{head[:7]}" if kind == "reviewer" and head else "")
    counters = state.setdefault("counters", {})
    n = counters.get(key, 0) + 1
    while f"{key}-{n}" in taken or f"{key}-{n}" in state.get("orders", {}):
        n += 1
    counters[key] = n
    return f"{key}-{n}"


def purpose_met(o: Order, meta: dict, v: TaskView | None) -> str | None:
    """Reason the order is no longer needed, or None."""
    if v is None:
        return "task no longer on the board"
    if v.capped:
        return f"held for Control after {v.rounds} review rounds"
    if o.kind == "builder":
        if v.state not in ("ready", "early"):
            return f"task is now {v.state}" + (f" (PR #{v.pr.number})" if v.pr else "")
        return None
    if o.kind in ("continue", "debugger"):
        if v.needs_ready:
            if not meta.get("ready_only"):
                return "approved without Ready: an order that only posts Ready replaces it"
        elif v.state not in ("stalled", "rework", "red") and not (
                o.kind == "continue" and v.rebase_due and not meta.get("ready_only")):
            return f"task is now {v.state}"
        if meta.get("head") and v.head and v.head != meta["head"]:
            return f"PR head moved to {v.head[:7]}"
        return None
    # reviewer
    if v.pr and any(x.order_id == o.order_id for x in v.pr.verdicts):
        return "verdict posted"
    if v.state not in ("review", "fixing"):
        return f"task is now {v.state}"
    if meta.get("head") and v.head != meta["head"]:
        return f"PR head moved to {(v.head or '')[:7]}"
    return None


def _missed(o: Order, v: TaskView | None, timing: dict, now: datetime) -> str | None:
    if o.failed_at:
        return f"Dot reported FAILED: {o.failed_reason or 'no reason'}"
    if o.launched_at is None:
        if now - o.created_at > timedelta(minutes=timing["launch_timeout_minutes"]):
            return f"not launched within {timing['launch_timeout_minutes']} minutes"
        return None
    if o.kind == "reviewer":
        # Only a verdict ends a review (purpose_met). Other PR activity (CI, the gate, a builder's comment) says nothing
        # about whether the reviewer's work task is alive, so a review is missed after a fixed time (5 Dec 2026: three
        # overnight reviewer orders sat "launched" for 7 hours because the PR moved after launch).
        limit = int(timing.get("review_silent_minutes", 120))
        if now - o.launched_at > timedelta(minutes=limit):
            return f"launched but no verdict for {limit} minutes"
        return None
    if now - o.launched_at > timedelta(minutes=timing["silent_minutes"]):
        # Only a push (or the PR itself appearing) shows the work task is alive. Bot comments, CI runs and label
        # changes also move `updated_at`, which kept dead Codex runs "alive" for 10 hours on 6 Dec 2026 (OS-F1, OS-F2).
        if v and v.pr and v.pr.state == "open" and (v.pr.last_push or v.pr.created_at) > o.launched_at:
            return None
        return f"launched but no push for {timing['silent_minutes']} minutes"
    return None


def fields_for(kind: str, v: TaskView, world: World, state: dict, reason: str = "") -> dict:
    s = world.settings
    m = s["models"]
    t = v.task
    pr = v.pr if (v.pr and v.pr.state == "open") else None
    f = {
        "id": v.id, "repo": t["repo"], "title": t.get("title", ""), "pr": pr.number if pr else "",
        "head": v.head or "", "reason": reason,
        "builder_model": m["builder"], "builder_effort": m["builder_effort"], "builder_subagents": m["builder_subagents"],
        "reviewer_model": m["reviewer"], "reviewer_effort": m["reviewer_effort"], "reviewer_subagents": m["reviewer_subagents"],
        "pr_title": pr_title(v),
        "continuation_line": continuation_line(v), "findings_block": "", "prior_rounds_line": "",
        "last_cycle_line": "",
        "check": v.failed_check or "", "runs": "", "reuse": "",
        "bundle_line": bundle_line(kind, v),
        "stack_line": stack_line(kind, v, state),
        "prereview_line": "", "prior_approval_line": "",
        "ready_rule_line": ('If you push a fix, or approve a head that no "Ready · Head:" comment names, also post that '
                            'Ready (roles/REVIEWER.md, step 4).'),
    }
    if kind == "continue" and pr and v.last_cycle and m.get("last_cycle"):
        # Last review cycle: a fresh work task on the stronger model (no Reuse: a reused task keeps its model).
        f["builder_model"], f["builder_effort"] = m["last_cycle"], m.get("last_cycle_effort") or m["builder_effort"]
        f["last_cycle_line"] = last_cycle_line(v)
    elif kind == "continue" and pr:
        prev = reusable_order(state, v.id)
        if prev and not silent_on_head(state, v):
            f["reuse"] = f" · Reuse: #{prev['issue']}"
    if pr and pr.handoff:
        f["findings_block"] = f"Hand-off note from the last builder: {pr.handoff}"
    if v.state == "rework" and pr and pr.verdicts:
        # A 🔒 head can carry an Approve after the Rework: the brief is the newest Rework (or Spec question).
        last = next((x for x in reversed(pr.verdicts) if x.kind in ("rework", "spec")), pr.verdicts[-1])
        if last.kind == "spec":
            f["findings_block"] = (f"Control answered the spec question by {last.agent} (order {last.order_id}) on head "
                                   f"{last.head[:7]}: read the newest Control note in specs/{v.id}.md, apply the answer and "
                                   f"fix every finding that verdict lists.")
        else:
            f["findings_block"] = (f"Your brief is the Rework verdict by {last.agent} (order {last.order_id}) "
                                   f"on head {last.head[:7]}: fix every finding it lists.")
            if hard_stop_fix_line(v):  # Mayank, 6 Dec 2026: only H1 to H4 are fixed from the third review on
                f["findings_block"] = (f"Your brief is the Rework verdict by {last.agent} (order {last.order_id}) "
                                       f"on head {last.head[:7]}. " + hard_stop_fix_line(v))
                f["last_cycle_line"] = ""
    if kind == "builder":
        f["chat_brief"] = chat_brief(v, f)
        f["build_line"] = "" if v.needs_ready else (
            "Build all of it with your three GPT-6.2 Sol Max subagents. Do not split it or leave parts for later.")
        f["finish_line"] = ENV_LINE if v.needs_ready else SELF_REVIEW_LINE + " " + ENV_LINE
    if kind == "debugger" and v.failed_check:
        heads = state.get("ci_failures", {}).get(v.id, {}).get(v.failed_check, [])
        f["runs"] = ", ".join(h[:7] for h in heads)
    if kind == "reviewer" and pr and pr.verdicts:
        f["prior_rounds_line"] = (f"This PR has {len(pr.verdicts)} earlier verdict(s); the latest is "
                                  f"'{pr.verdicts[-1].kind}' by {pr.verdicts[-1].agent}. Read them first.")
    if kind == "reviewer":
        f["hard_stop_line"] = hard_stop_line(v)
    if kind == "reviewer" and t["repo"] == "lemma":
        f["e2e_claim_line"] = E2E_CLAIM_LINE
    if kind == "reviewer" and pr and v.prereview and v.stack:
        bases = ", ".join(f"{b[0]} (PR #{b[1]}, branch `{b[2]}`)" for b in v.stack)
        f["prereview_line"] = (
            f"Pre-review (Mayank, 9 Dec 2026): this PR is built on {bases}, not merged yet, so its diff against main "
            f"also shows the base's changes and the gate fails on the base's files: expected, not a finding. Review "
            f"only this task's own changes: {base_diff(v)}. Do not "
            f"post Ready, even when you approve; the builder posts it after the base merges, and a short re-review "
            f"follows then.")
        f["ready_rule_line"] = ("This is a pre-review: post no Ready on this PR, even after a fix you push (roles/"
                                "REVIEWER.md step 4 does not apply until the base merges).")
    if kind == "reviewer" and pr:
        old = [x for x in pr.verdicts if x.kind == "approve" and x.head != pr.head]
        if old:
            h0 = old[-1].head
            f["prior_approval_line"] = (
                f"{old[-1].agent} approved an earlier head, {h0[:7]}. If the commits since then only merge main (for a "
                f"stacked PR, after its base merged), start from `git diff {h0} {v.head}` and check how the merge "
                f"resolved this task's files; your verdict still covers the whole head.")
    return f


E2E_CLAIM_LINE = (  # Mayank, 9 Dec 2026: core's PR gate runs one audit e2e shard and trusts the reviewers' runs
    "E2E claim (core AGENTS.md, 9 Dec 2026): CI runs only one audit shard of the affected Playwright specs. Run this "
    "PR's own specs and the specs of every screen it changes in Chromium on exactly this head, and put the line "
    "`E2E: <passed>/<total> passed` (Playwright cases) in your verdict under Tests run. Count a case as passed only if "
    "it passed in that run or a plain rerun; never claim a run you did not make on this head. Without a passing claim "
    "CI runs every shard before merging, which costs runners and time.")


def chat_round_over(v: TaskView, timing: dict, now) -> bool:
    """A chat-crew PR's chat has finished its round: it posted Ready on the head after its last push, or it has not
    pushed for chat_review_quiet_minutes (a stacked PR gets no Ready until its base merges). Mayank, 9 Dec 2026: the
    B34 chat pushed three times in ten minutes, and each push had started two reviews of a head it was replacing."""
    pr = v.pr
    if not pr or not pr.last_push:
        return bool(pr)
    if any(r.head == pr.head and r.at >= pr.last_push for r in pr.readies):
        return True
    return now - pr.last_push >= timedelta(minutes=int(timing.get("chat_review_quiet_minutes", 30)))


def base_diff(v: TaskView) -> str:
    """The command that shows only a stacked PR's own changes (its bases merged together, then diffed)."""
    if len(v.stack) == 1:
        return f"`git fetch origin {v.stack[0][2]} && git diff FETCH_HEAD...{v.head}`"
    br = [b[2] for b in v.stack]
    return (f"`git fetch origin {' '.join(br)} && git checkout -b bases origin/{br[0]} && git merge --no-edit "
            f"{' '.join('origin/' + b for b in br[1:])} && git diff bases...{v.head}`")


SELF_REVIEW_LINE = (  # Mayank, 7 Dec 2026: at most 3 self-review rounds, then Ready (was: no round limit, 6 Dec)
    "Self-review (BUILDER.md): a fresh subagent that wrote none of the code reviews the whole diff by REVIEW.md's "
    "blocking list; you fix every blocking finding it reports, with a regression test, and push; then a new fresh "
    "subagent reviews again. At most 3 self-review rounds in total: after the third round, or earlier when a round "
    "finds no blocking finding, stop reviewing and post Ready; list any finding still open under \"Notes for Control\". "
    "Do not hand your own findings to the reviewer. Then run the tests and post Ready exactly as BUILDER.md says.")
ENV_LINE = (  # Mayank, 6 Dec 2026: chat sandboxes often cannot install or run the suites
    "If this environment cannot install or run a suite (downloads time out, no browser, low disk), do not stop for it: "
    "run what works, post Ready and list the suites you could not run under \"Tests run\"; CI's fast-gate or pr-gate "
    "runs them on your head.")
HARD_STOP_ROUNDS = 2  # Mayank, 6 Dec 2026: from the third review on (two rounds already without approval)


def hard_stop_fix_line(v: TaskView) -> str:
    """The builder's side of the hard stop: fix only what still blocks, record the rest (Mayank, 6 Dec 2026)."""
    if v.rounds < HARD_STOP_ROUNDS or v.state != "rework":
        return ""
    return (f"Hard stop (REVIEW.md, \"Hard stop from the third review\"): {v.id} has had {v.rounds} review rounds. Fix only "
            f"the findings that are H1 to H4 there (crash or hang, lost or corrupted data, security or privacy, a Done line "
            f"failing on its ordinary case), each with a regression test. Do not fix any other finding: record each one in "
            f"docs/current/{v.id}.md under \"Known gaps (Harden)\" with its reproduction. Then run the affected tests, push "
            f"and post Ready.")


def hard_stop_line(v: TaskView) -> str:
    if v.rounds < HARD_STOP_ROUNDS:
        return ""
    return (f"Hard stop (REVIEW.md, \"Hard stop from the third review\"): {v.id} has had {v.rounds} review rounds without "
            f"approval. Block only on H1 to H4. Approve otherwise, and list each other finding under \"Notes for Harden\" "
            f"in your verdict (file and line, what goes wrong, and the PR's own test or fixture that shows it); Control "
            f"files them as bugs for after the beta. Do not fix non-blocking findings in review.")


def last_cycle_line(v: TaskView) -> str:
    return (f"Last review cycle: {v.id} has had {v.rounds} review rounds without approval and is held for Control again "
            f"if this fix does not pass review (cap {v.cap}). Be thorough. Fix every finding in the latest verdicts and "
            f"in the newest Control note in specs/{v.id}.md. For each finding, search the whole PR for the same kind of "
            f"defect and fix those too, each with a regression test. Then run every affected test and a full self-review "
            f"before Ready.")


def silent_on_head(state: dict, v: "TaskView") -> bool:
    """Control, 7 Dec 2026 (Mayank: a stalled chat or work task may have crashed and cannot be resumed, so a new
    Codex task picks it up): once a continuation was launched on a stalled task's current head and closed without a
    push, the work task it went into is presumed dead, so the next one starts a fresh work task (no Reuse)."""
    return v.state == "stalled" and bool(v.head) and any(
        m.get("task") == v.id and m.get("kind") == "continue" and m.get("launched") and m.get("closed")
        and m.get("head") == v.head for m in state.get("orders", {}).values())


def reusable_order(state: dict, tid: str) -> dict | None:
    """The newest launched builder or continue order of the task: Dot sends a continuation into its finished
    work task, which already knows the PR. Debuggers are fresh eyes and reviewers must be independent of the
    code, so neither is ever reused or offered for reuse."""
    cands = [m for m in state.get("orders", {}).values()
             if m.get("task") == tid and m.get("kind") in ("builder", "continue") and m.get("issue")]
    # launched ones first (older orders were filed before the foreman kept that mark: Dot checks the issue itself)
    return max(cands, key=lambda m: (bool(m.get("launched")), m.get("filed") or "")) if cands else None


def stack_line(kind: str, v: TaskView, state: dict) -> str:
    """Builder and continue orders of a stacked start, and of a stacked PR whose bases have merged."""
    if kind not in ("builder", "continue"):
        return ""
    if v.stack:
        first, rest = v.stack[0], v.stack[1:]
        names = ", ".join(f"{b[0]} (PR #{b[1]}, branch `{b[2]}`)" for b in v.stack)
        on = {b[0] for b in v.stack}
        # stack_depth > 1: a need with no PR yet is built against its spec (Mayank, 9 Dec 2026)
        spec_only = [m.split(" ")[0] for m in v.missing_needs if m.split(" ")[0] not in on]
        start = (f"start your branch from `{first[2]}` (`git fetch origin {first[2]}` and branch from FETCH_HEAD)"
                 if not (v.pr and v.pr.state == "open") else f"merge `{first[2]}` into your branch")
        more = "".join(f", then `git fetch origin {b[2]} && git merge FETCH_HEAD`" for b in rest)
        return (f"Stacked start (Control, for the 8 Dec beta): this task builds on {names}, not merged yet. "
                f"First {start}{more}. Open or keep your PR against `main` as usual; until the base merges, `scope` "
                f"or the gate lists the base's files as out of scope: expected, ignore only that. Build everything, run "
                f"the tests and the self-review, but do not add `ready` or post Ready while a base is unmerged. When "
                f"every base PR has merged: `git fetch origin main && git merge origin/main` (no rebase, no force-push), "
                f"fix conflicts, re-run the tests, push, then post Ready. If you finish while a base is still open: "
                f"push, add the line `Waiting for base: {', '.join(['#' + str(b[1]) for b in v.stack] + spec_only)}` "
                f"to the PR body and stop; a continuation finishes once it merges."
                + (f" {', '.join(spec_only)} {'has' if len(spec_only) == 1 else 'have'} no PR yet: build against "
                   f"{', '.join('specs/' + x + '.md' for x in spec_only)} through one small adapter file (its interfaces "
                   f"exactly as specified, no fake behaviour) and keep the `Waiting for base` line until "
                   f"{'it merges' if len(spec_only) == 1 else 'they merge'}; the continuation then replaces the "
                   f"adapter's declarations with the merged code." if spec_only else ""))
    if state.get("stacked", {}).get(v.id, {}).get("unstacked_at"):
        return ("This PR was built on other PRs that have now merged. First `git fetch origin main && git merge "
                "origin/main` (no rebase, no force-push), fix conflicts, remove the `Waiting for base` line from the "
                "PR body, replace any adapter declarations for a merged dependency with its real code, re-run the "
                "tests; then finish and post Ready.")
    return ""


def bundle_line(kind: str, v: TaskView) -> str:
    """For a bundle: which member specs the order covers. Empty for a plain task."""
    members = v.task.get("members") or []
    if not members:
        return ""
    names = ", ".join(members)
    if kind == "reviewer":
        return (f"Task {v.id} is a bundle of {names}, built in this one PR. Review it against every member spec "
                f"(specs/<member>.md, linked from specs/{v.id}.md): every member's Done must be met.")
    return (f"Task {v.id} is a bundle of {names}: build all of them in this one PR, in the order specs/{v.id}.md "
            f"gives. Read each member spec (specs/<member>.md) and meet every member's Done. Do not open a PR per member.")


def pr_title(v: TaskView) -> str:
    """Title the builder must use: `<ID> <title>`, or core's `bug #<n> <summary>` for bug tasks."""
    m = re.fullmatch(r"BUG(\d+)", v.id)
    if m and v.lane == "bugs":
        return f"bug #{m.group(1)} <one-line summary of the fix>"
    return f"{v.id} {v.task.get('title', '')}"


def chat_brief(v: TaskView, f: dict) -> str:
    """Chats only (Mayank, 6 Dec 2026): a chat continuing a PR is told what this round is for."""
    pr = v.pr if (v.pr and v.pr.state == "open") else None
    if not pr:
        return ""
    handoff = f" Hand-off note from the last builder: {pr.handoff}" if pr.handoff else ""
    if v.needs_ready:
        return READY_ONLY + "."
    note = " Read the newest Control note in the spec first: when it is newer than the head, it is part of this round."
    if v.state == "red":
        if v.failed_check == CONFLICT:
            return ("This round: the PR conflicts with main. Merge origin/main into the branch (no rebase, no force-push), "
                    "keep both sides' changes, re-run the affected tests, push and post Ready." + note)
        return (f"This round: CI check `{v.failed_check}` fails on head {(v.head or '')[:7]}. Read the gate's comment on the "
                f"PR, find the root cause, fix it with a test, push and post Ready." + note)
    if v.rebase_due:
        return ("This round: the PRs it was built on have merged. Merge origin/main into the branch (no rebase, no "
                "force-push), finish and post Ready." + note + handoff)
    if v.state == "rework":
        return ("This round: " + f["findings_block"] + " Also read the newest Control note in the spec."
                + (" " + last_cycle_line(v) if v.last_cycle and not hard_stop_fix_line(v) else ""))
    if v.state == "stalled":
        return ("This round: the last builder stopped without Ready. Read the newest Control note in the spec first (it may "
                "answer the hand-off), finish the task from the branch, then post Ready." + handoff)
    return ""


def continuation_line(v: TaskView) -> str:
    pr = v.pr if (v.pr and v.pr.state == "open") else None
    if pr:
        return (f"This continues PR #{pr.number} (branch `{pr.branch}`): check out that branch, "
                f"read its description, hand-off note and every verdict first. Do not open a new PR.")
    return ""


def plan(views: dict[str, TaskView], world: World, state: dict) -> tuple[list[Action], list[tuple[str, str]]]:
    s = world.settings
    timing, caps = s["timing"], s["caps"]
    now = world.now
    meta_all = state.setdefault("orders", {})
    blocked = state.setdefault("blocked", {})
    daily = state.setdefault("daily", {})
    if daily.get("date") != ist_date(now):
        daily.clear()
        daily.update({"date": ist_date(now), "count": 0})
    actions: list[Action] = []
    escalations: list[tuple[str, str]] = []
    alive: list[Order] = []
    taken = set(meta_all) | {o.order_id for o in world.orders}

    # Unblock: a twice-missed (task, group) is retried after its state or head changes, or after
    # `blocked_retry_minutes` (Dot or Codex may have been down; 5 Dec 2026).
    blocked_at = state.setdefault("blocked_at", {})
    retry = timedelta(minutes=int(timing.get("blocked_retry_minutes", 180)))
    for key, mark in list(blocked.items()):
        tid = key.split("|")[0]
        v = views.get(tid)
        since = blocked_at.get(key)
        expired = since is None or now - datetime.fromisoformat(since) >= retry  # no time: a block from before 5 Dec
        if v is None or f"{v.state}:{v.head}" != mark or expired:
            del blocked[key]
            blocked_at.pop(key, None)
    for key in list(blocked_at):
        if key not in blocked:
            del blocked_at[key]

    # 1. Existing open orders: close when done, re-file once when missed, then escalate.
    refiles: list[tuple[Order, str]] = []
    for o in [o for o in world.orders if o.open]:
        if o.task == "incident":  # Control, 7 Dec 2026: Control files S0-fix reviewer orders by hand; Control closes them
            continue
        # An issue creation can survive a failed tick before state.json is saved.
        # Rebuild its identity from the durable issue before counting/closing it.
        if o.kind == "reviewer" and o.head:
            recovered = meta_all.setdefault(o.order_id, {})
            for key, value in {"task": o.task, "kind": o.kind, "head": o.head,
                               "issue": o.issue, "filed": o.created_at.isoformat()}.items():
                recovered.setdefault(key, value)
        meta = meta_all.get(o.order_id, {})
        if o.launched_at and o.order_id in meta_all and not meta.get("launched"):
            meta["launched"] = o.launched_at.isoformat()  # its work task can take a later continuation
        v = views.get(o.task)
        reason = purpose_met(o, meta, v)
        if not reason and s.get("chats_only") and o.kind in BUILD_KINDS and o.launched_at is None:
            reason = "chats only (Mayank, 6 Dec 2026): the task goes to a chat"
        if not reason and v is not None and claude_crew(v.task):
            reason = "Claude crew (Mayank, 6 Dec 2026): Claude sessions that Control starts build and review this task"
        if not reason and v is not None and chat_crew(v.task) and o.kind in BUILD_KINDS and o.launched_at is None:
            reason = "chat crew (Mayank, 9 Dec 2026): Control handed this task's build to a chat"
        if reason:
            actions.append(Action("close", o.kind, o.task, o.order_id, issue=o.issue, reason=reason))
            continue
        miss = _missed(o, v, timing, now)
        if miss:
            actions.append(Action("close", o.kind, o.task, o.order_id, issue=o.issue, reason=miss))
            if v and v.chat_claim:
                continue  # new orders wait until the claimed round finishes
            if o.kind in BUILD_KINDS and (s.get("chats_only") or (v and chat_crew(v.task))):
                continue  # the builder round now belongs to a chat
            to_chat = (bool(s.get("missed_builds_to_chats")) and o.kind in BUILD_KINDS and o.launched_at is not None
                       and not (v and v.needs_ready))  # posting Ready is no chat prompt: re-file it once
            if meta.get("refile_of") or to_chat:
                # Twice missed, or (missed_builds_to_chats) a launched build order that went silent: the task goes to
                # the Prompts issue for a chat; Codex tries again after blocked_retry_minutes or when the task changes.
                times = "twice" if meta.get("refile_of") else "once"
                escalations.append((f"missed:{o.order_id}",
                                    f"{o.task}: order {o.order_id} missed {times} ({miss}); give the prompt to a chat"))
                blocked[f"{o.task}|{_group(o.kind)}"] = f"{v.state}:{v.head}"
                blocked_at[f"{o.task}|{_group(o.kind)}"] = now.isoformat()
            else:
                refiles.append((o, miss))
            continue
        alive.append(o)

    build_open = sum(1 for o in alive if o.kind in BUILD_KINDS)
    review_open = sum(1 for o in alive if o.kind == "reviewer")
    build_tasks = {o.task for o in alive if o.kind in BUILD_KINDS}
    review_heads = Counter((o.task, meta_all.get(o.order_id, {}).get("head")) for o in alive if o.kind == "reviewer")

    limits = s.get("max_open_prs") or {}
    headroom = int(s.get("open_pr_headroom") or 0)  # bugs lane
    roadmap_headroom = int(s.get("roadmap_open_pr_headroom", headroom) or 0)  # roadmap tasks: the critical path
    repo_of = lambda tid: world.tasks.get(tid, {}).get("repo")
    pending = Counter(repo_of(o.task) for o in alive if o.kind == "builder")  # PRs about to open

    def has_room(v: TaskView) -> bool:
        """A new builder opens a PR: only while the repo stays `open_pr_headroom` below its limit."""
        limit = limits.get(v.repo)
        room = roadmap_headroom if v.lane != "bugs" else headroom
        return limit is None or world.open_counts.get(v.repo, 0) + pending[v.repo] < int(limit) - room

    def can_file() -> bool:
        return daily["count"] < caps["codex_orders_per_day"]

    def file(kind: str, v: TaskView, reason: str = "", refile_of: str | None = None) -> None:
        oid = next_order_id(state, kind, v.id, v.head, taken)
        actions.append(Action("file", kind, v.id, oid, head=v.head, reason=reason, refile_of=refile_of,
                              ready_only=reason.startswith(READY_ONLY),
                              fields=dict(fields_for(kind, v, world, state, reason), order_id=oid)))
        daily["count"] += 1

    order = sorted(views, key=priority_key(world.tasks, dependents(world.tasks)))
    live = [views[t] for t in order if not claude_crew(views[t].task)]
    for t in order:
        v = views[t]
        if claude_crew(v.task) and (need := claude_need(v)):
            escalations.append((f"claude:{v.id}:{v.state}:{(v.head or '')[:7]}", f"{v.id} (Claude crew): {need}"))

    # Re-files keep their slot (the missed order was already counted against the caps).
    for o, miss in refiles:
        v = views[o.task]
        if not can_file():
            break
        if o.kind == "builder" and not has_room(v):
            continue  # the task waits as ready; a new builder is filed once the repo has room
        again = f"Re-filed: {o.order_id} {miss}"
        file(o.kind, v, reason=f"{READY_ONLY} ({again})" if v.needs_ready and o.kind == "continue" else again,
             refile_of=o.order_id)
        if o.kind in BUILD_KINDS:
            build_open += 1
            build_tasks.add(v.id)
            if o.kind == "builder":
                pending[v.repo] += 1
        else:
            review_open += 1
            review_heads[(v.id, v.head)] += 1

    # 2. Reviews first. A chat that claimed the PR (line 1) is changing it: review its push, not the head it is
    # replacing (9 Dec 2026: B34 and B35 went to Astra chats while reviews of the old heads were being ordered).
    # A chat-crew PR is reviewed only once its chat has finished: a Ready on the head, or no push for a while.
    for v in live:
        if v.state not in ("review", "fixing") or f"{v.id}|review" in blocked or v.capped or v.chat_claim:
            continue
        if chat_crew(v.task) and not chat_round_over(v, timing, now):
            continue
        need = (v.required - v.approvals) - review_heads[(v.id, v.head)]
        while need > 0 and review_open < caps["codex_reviewers"] and can_file():
            file("reviewer", v)
            review_open += 1
            review_heads[(v.id, v.head)] += 1
            need -= 1

    if s.get("chats_only"):
        return actions, escalations

    # 3. Continuations of existing PRs, then new builders.
    for v in live:
        if build_open >= caps["codex_builders"] or not can_file():
            break
        if ((v.state not in ("stalled", "rework", "red") and not v.rebase_due and not v.needs_ready)
                or v.id in build_tasks or f"{v.id}|build" in blocked or v.capped or v.chat_claim or chat_crew(v.task)):
            continue
        if v.needs_ready:
            file("continue", v, reason=READY_ONLY)
        elif v.rebase_due and v.state not in ("rework", "red"):
            file("continue", v, reason="The PRs it was built on have merged: merge main into the branch, finish and post Ready")
        elif v.state == "red":
            if v.failed_check == "merge-conflict":  # never a debugger: main moved, nothing is broken
                file("continue", v, reason="Conflicts with main: merge origin/main into the branch (no rebase, no "
                                           "force-push), keep both sides' changes, re-run the affected tests, push and post Ready")
            elif failed_repairs(state, v.id, v.failed_check) >= timing["ci_repairs_before_debugger"]:
                file("debugger", v, reason=f"CI failed: {v.failed_check}")
            else:
                file("continue", v, reason=f"CI failed: {v.failed_check}")
        elif v.state == "rework":
            spec = bool(v.pr and v.pr.verdicts and v.pr.verdicts[-1].kind == "spec")
            file("continue", v, reason="Control answered the spec question" if spec else "Rework requested by the reviewer")
        else:
            file("continue", v, reason=f"Stalled: no push for {timing['stall_minutes']} minutes and no Ready")
        build_open += 1
        build_tasks.add(v.id)

    window = 0 if s.get("codex_first") else s["chat_window_minutes"]
    eligible = [v for v in live if v.id not in build_tasks and f"{v.id}|build" not in blocked and not chat_crew(v.task) and (
                (v.state == "ready" and v.since and now - v.since >= timedelta(minutes=window))
                or v.state == "early")]  # a stacked start goes to Codex at once (no chat window)
    roadmap = [v for v in eligible if v.lane != "bugs"]
    bugs = [v for v in eligible if v.lane == "bugs"]
    share = int(s.get("bug_share") or 0)
    while build_open < caps["codex_builders"] and can_file() and (roadmap or bugs):
        slot = state.get("builder_slots", 0)
        want_bug = share > 0 and slot % share == share - 1
        if bugs and share > 0 and (want_bug or not roadmap):
            v = bugs.pop(0)
        elif roadmap:
            v = roadmap.pop(0)
        else:
            break
        if not has_room(v):
            continue  # its repo is at the open-PR limit: the slot goes to the next task
        file("builder", v)
        state["builder_slots"] = slot + 1
        build_open += 1
        build_tasks.add(v.id)
        pending[v.repo] += 1
    return actions, escalations


def claude_need(v: TaskView) -> str:
    """What Control does next for a Claude-crew task, or "" when its Claude builder is at work or it waits."""
    head = (v.head or "")[:7]
    if v.state == "merging":
        return ""
    if v.needs_ready:
        return f"approved {v.approvals}/{v.required} without Ready on {head}: the Claude builder posts Ready"
    if v.state in ("review", "fixing"):
        return f"review {v.approvals}/{v.required} on {head}: Control files the reviewer order(s) and starts Claude reviewers"
    if v.capped:
        return f"{v.rounds} review rounds (cap {v.cap}): Control triages"
    if v.state in ("rework", "red", "stalled") or v.rebase_due:
        what = f"`{v.failed_check}` red" if v.state == "red" else "base merged" if v.rebase_due else v.state
        return f"{what} on {head}: Control continues the Claude builder"
    if v.state in ("ready", "early"):
        return "no PR yet: Control starts a Claude builder"
    return ""


def chat_prompt_list(views: dict[str, TaskView], world: World, open_orders: list[Order]) -> list[TaskView]:
    """Ready tasks and stalled PRs no open order covers, roadmap and bugs interleaved by bug_share."""
    covered = {o.task for o in open_orders if o.kind in BUILD_KINDS}
    order = sorted(views, key=priority_key(world.tasks, dependents(world.tasks)))
    limits = world.settings.get("max_open_prs") or {}
    full = {r for r, lim in limits.items() if world.open_counts.get(r, 0) >= int(lim)}
    # a ready task opens a new PR, so none is offered for a full repo; a stalled one continues its PR
    chats_only = bool(world.settings.get("chats_only"))

    def wants_chat(v: TaskView) -> bool:
        if v.id in covered or v.capped or v.chat_claim or claude_crew(v.task) or chat_crew(v.task):
            return False
        if v.state == "ready" or (chats_only and v.state == "early"):
            return v.repo not in full
        if v.stack:
            return chats_only and v.state in ("rework", "stalled", "red")
        return v.state == "stalled" or (chats_only and (v.needs_ready or v.rebase_due or v.state in ("rework", "red")))

    # Closest to merging first: Ready on an approved head, then fixes, then stalled PRs, then new tasks.
    rank = lambda v: 0 if v.needs_ready else 1 if v.state in ("rework", "red") or v.rebase_due else 2 if v.state == "stalled" else 3
    picks = sorted((views[t] for t in order if wants_chat(views[t])), key=rank)
    share = int(world.settings.get("bug_share") or 0)
    has_pr = lambda v: bool(v.pr and v.pr.state == "open")
    # bug_share 0 stops new bug builders only: a bug PR already open still gets its rounds (settings.yaml)
    roadmap = [v for v in picks if v.lane != "bugs" or (share == 0 and has_pr(v))]
    bugs = [v for v in picks if v.lane == "bugs" and not (share == 0 and has_pr(v))]
    out: list[TaskView] = []
    i = 0
    while roadmap or bugs:
        if bugs and share > 0 and (i % share == share - 1 or not roadmap):
            out.append(bugs.pop(0))
        elif roadmap:
            out.append(roadmap.pop(0))
        else:
            break
        i += 1
    return sorted(out, key=rank)  # stable: the bug interleave holds within each rank
