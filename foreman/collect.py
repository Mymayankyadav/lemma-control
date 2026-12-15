"""Read live GitHub state into a World. Only reads; never writes."""
from __future__ import annotations

import re
from collections import defaultdict
from datetime import datetime, timedelta

from . import parse
from .gh import GitHub, GitHubError
from .model import PR, Order, Ready, Verdict, World

RECENT_DAYS = 7
FAILED = {"failure", "timed_out", "startup_failure", "action_required", "error"}
PASSED = {"success", "neutral", "skipped"}
# core scope titles its check `scope failed: <rule>, <rule>`. Failing only the open-PR limit is no fault of the PR:
# it reads as "full" (waiting for room), never as red, so it gets no continuation order.
ROOM_ONLY_TITLE = "scope failed: MAX-OPEN-PRS"
REVERT = re.compile(r"^revert #(\d+)\b", re.IGNORECASE)
# Commits CI pushes onto a builder's PR (e.g. "ci: merge main (bookkeeping only: NEXT.md)") are not builder work:
# they must not reset the stall clock.
CI_LOGINS = {"lemma-ci", "github-actions[bot]"}
CI_COMMIT = re.compile(r"^ci: merge main\b", re.IGNORECASE)
CACHE_VERSION = 5  # bump when what fetch_details derives changes, so cached PR details are fetched again
# Repos whose merge bot ignores an edited Ready or verdict comment (scripts/ci/lib.mjs `unedited`). The foreman must
# count the same signals, or it reads a PR as merging while the bot waits for an approval nobody will post (BF5,
# 10 Dec 2026: one of two approvals was edited 6 seconds after posting). Core's CI counts edited comments.
IGNORE_EDITED_SIGNALS = {"lemma-android", "lemma-browser"}
# Core reads a v4 Ready apart from a footer after a `---` line (rules PR #2161); android and browser read the whole comment.
READY_FOOTER_REPOS = {"lemma", "lemma-android", "lemma-browser"}  # their merge bots strip a `---` footer too (lib.mjs stripFooter)


def is_ci_commit(c: dict) -> bool:
    logins = {(c.get("author") or {}).get("login"), (c.get("committer") or {}).get("login")}
    return bool(logins & CI_LOGINS) or bool(CI_COMMIT.match((c.get("commit") or {}).get("message", "")))


def _slim_body(body: str) -> str:
    """Keep only what the foreman reads from a PR body: line 1, the hand-off line and a `Waiting for base` line
    (6 Dec 2026: dropping it showed five finished stacked PRs as stalled and sent Codex to redo OS-L35)."""
    keep = [parse.first_line(body)]
    h = parse.handoff(body)
    if h is not None:
        keep.append(f"Hand-off: {h}")
    keep += [l.strip() for l in body.splitlines()[1:] if "waiting for base" in l.lower()][:1]
    return "\n".join(keep)


def slim_prs(data: list) -> list:
    return [{
        "number": p["number"], "title": p.get("title") or "", "body": _slim_body(p.get("body") or ""),
        "state": p["state"], "draft": bool(p.get("draft")), "head": p["head"]["sha"],
        "branch": p["head"]["ref"], "labels": [l["name"] for l in p.get("labels", [])],
        "created_at": p["created_at"], "updated_at": p["updated_at"], "merged_at": p.get("merged_at"),
    } for p in (data or [])]


def pr_inventory(gh: GitHub, full: str, state: str, cutoff: datetime | None = None) -> list:
    """Read every relevant page; an older closed page ends the recent updated window."""
    out = []
    page = 1
    while True:
        params = {"state": state, "per_page": 100, "page": page}
        if state == "closed":
            params.update(sort="updated", direction="desc")
        batch = gh.get_cached(f"repos/{full}/pulls", params, slim=slim_prs)
        out.extend(batch)
        if len(batch) < 100 or (cutoff and parse.ts(batch[-1]["updated_at"]) < cutoff):
            return out
        page += 1


def trusted_logins(settings: dict) -> set[str]:
    return {x for x in (settings.get("owner_login"), settings.get("crew_login")) if x and x != "CHANGE-ME"}


def _pr_from(slim: dict, repo: str) -> PR:
    return PR(repo=repo, number=slim["number"], title=slim["title"], body=slim["body"],
              state="merged" if slim.get("merged_at") else slim["state"], draft=slim["draft"],
              head=slim["head"], branch=slim["branch"], labels=slim["labels"],
              created_at=parse.ts(slim["created_at"]), updated_at=parse.ts(slim["updated_at"]),
              merged_at=parse.ts(slim.get("merged_at")), handoff=parse.handoff(slim["body"]))


def _details_to_cache(pr: PR) -> dict:
    return {
        "v": CACHE_VERSION, "updated_at": pr.updated_at.isoformat(), "head": pr.head,
        "last_push": pr.last_push.isoformat() if pr.last_push else None,
        "trailers": sorted(pr.trailers),
        "readies": [[r.head, r.agent, r.author, r.at.isoformat()] for r in pr.readies],
        "verdicts": [[v.kind, v.order_id, v.head, v.agent, v.author, v.at.isoformat()] for v in pr.verdicts],
    }


def _details_from_cache(pr: PR, c: dict) -> None:
    pr.last_push = parse.ts(c.get("last_push"))
    pr.trailers = set(c.get("trailers", []))
    pr.readies = [Ready(h, a, au, parse.ts(t)) for h, a, au, t in c.get("readies", [])]
    pr.verdicts = [Verdict(k, o, h, a, au, parse.ts(t)) for k, o, h, a, au, t in c.get("verdicts", [])]


def fetch_details(gh: GitHub, full: str, pr: PR, trusted: set[str]) -> None:
    for c in gh.list(f"repos/{full}/issues/{pr.number}/comments"):
        author = (c.get("user") or {}).get("login", "")
        if author not in trusted:
            continue
        edited = bool(c.get("updated_at") and c["updated_at"] != c["created_at"])
        if edited and pr.repo in IGNORE_EDITED_SIGNALS:
            continue  # the android and browser merge bots ignore every edited signal
        at = parse.ts(c["created_at"])
        body = c.get("body") or ""
        r = parse.parse_ready(body, footer=pr.repo in READY_FOOTER_REPOS)
        if r:
            if not edited:  # B-016: core's forHead accepts only unedited Ready and Approve
                pr.readies.append(Ready(r[0], r[1], author, at))
            continue
        v = parse.parse_verdict(body)
        if v and not (edited and v[0] == "approve"):  # an edited Rework still blocks
            pr.verdicts.append(Verdict(v[0], v[1], v[2], v[3], author, at))
    commits = gh.list(f"repos/{full}/pulls/{pr.number}/commits", max_pages=3)
    for c in commits:
        pr.trailers |= parse.commit_trailers(c["commit"].get("message", ""))
    # the newest builder commit (oldest-first list); CI's merge-main commits do not count as builder activity
    work = next((c for c in reversed(commits) if not is_ci_commit(c)), None)
    if work:
        pr.last_push = parse.ts(work["commit"]["committer"]["date"])
    pr.readies.sort(key=lambda r: r.at)
    pr.verdicts.sort(key=lambda v: v.at)


def fetch_checks(gh: GitHub, full: str, sha: str) -> dict[str, str]:
    out: dict[str, tuple[int, str]] = {}
    for run in gh.list(f"repos/{full}/commits/{sha}/check-runs", key="check_runs", max_pages=3):
        if run.get("status") != "completed":
            result = "pending"
        elif run.get("conclusion") in PASSED:
            result = "success"
        elif run.get("conclusion") in FAILED:
            result = "full" if ((run.get("output") or {}).get("title") or "").strip() == ROOM_ONLY_TITLE else "failure"
        else:  # cancelled (superseded) and anything unknown count as not finished
            result = "pending"
        prev = out.get(run["name"])
        if prev is None or run["id"] > prev[0]:
            out[run["name"]] = (run["id"], result)
    checks = {name: r for name, (_, r) in out.items()}
    status = gh.get(f"repos/{full}/commits/{sha}/status") or {}
    for s in status.get("statuses", []):  # newest first
        if s["context"] in checks:
            continue
        state = {"success": "success", "pending": "pending"}.get(s["state"], "failure")
        if state == "failure" and _rerunning(gh, full, s.get("target_url") or ""):
            state = "pending"
        checks[s["context"]] = state
    return checks


def _rerunning(gh: GitHub, full: str, url: str) -> bool:
    """A failed status whose Actions run is running again (Control re-ran it, 9 Dec 2026: a Maven 429 or the
    "Loading page" flake) is pending: the status only changes when the re-run reports, and until then the task
    would sit red with no review."""
    m = re.search(r"/actions/runs/(\d+)", url)
    if not m or not url.startswith(f"https://github.com/{full}/"):
        return False
    try:
        run = gh.get(f"repos/{full}/actions/runs/{m.group(1)}") or {}
    except GitHubError:
        return False
    return run.get("status") in ("queued", "in_progress", "waiting", "pending", "requested")


def fetch_mergeable(gh: GitHub, full: str, pr: PR) -> bool | None:
    """GitHub's `mergeable` for the PR (None while GitHub is still computing it, or for another head). 5 Dec 2026:
    OS-L15 sat approved and green for hours with conflicts against main, because nothing read this."""
    try:
        data = gh.get(f"repos/{full}/pulls/{pr.number}") or {}
    except GitHubError:
        return None
    if (data.get("head") or {}).get("sha") != pr.head:
        return None
    m = data.get("mergeable")
    return m if isinstance(m, bool) else None


def reverted_numbers(title: str) -> list[int]:
    """The PRs a merged revert PR undoes: `revert #12`, or `revert #12 #15` (core reverts a red batch of merges in one
    PR; its full suite runs in batches since 9 Dec 2026). Any other title: none."""
    if not REVERT.match(title or ""):
        return []
    return [int(n) for n in re.findall(r"#(\d+)", title)]


def main_is_red(gh: GitHub, full: str, workflows: list[str] | None) -> bool:
    # Any event on main: core's full suite (CI) runs on main by workflow_dispatch after each merge, not on push
    # (incident #2012, 6 Dec 2026, went unseen while this asked for push runs only).
    if workflows == ["none"]:
        return False
    endpoint = f"repos/{full}/actions"
    data = gh.get(f"{endpoint}/runs", {"branch": "main", "per_page": 100}) or {}
    runs = data.get("workflow_runs", [])
    latest: dict[str, dict] = {}
    for run in runs:  # newest first
        if run.get("status") == "completed" and (not workflows or run["name"] in workflows):
            latest.setdefault(run["name"], run)
    if any(run.get("conclusion") in FAILED for run in latest.values()):
        return True
    if len(runs) < 100 or workflows and all(name in latest for name in workflows):
        return False

    # Busy repositories can have over 1,000 unrelated main runs between deployments. Look up only the
    # workflows absent from the recent feed, then ask for each one's latest completed main run directly.
    page = 1
    while True:
        listed = gh.get(f"{endpoint}/workflows", {"per_page": 100, "page": page}) or {}
        entries = listed.get("workflows", [])
        for workflow in entries:
            name = workflow["name"]
            if name in latest or workflows and name not in workflows:
                continue
            result = gh.get(f"{endpoint}/workflows/{workflow['id']}/runs",
                            {"branch": "main", "status": "completed", "per_page": 1}) or {}
            completed = result.get("workflow_runs", [])
            if completed and completed[0].get("conclusion") in FAILED:
                return True
        if len(entries) < 100:
            return False
        page += 1


def collect_orders(gh: GitHub, control: str, crew: str, owner: str = "") -> list[Order]:
    """Open order issues with their launch state. LAUNCHED and FAILED count from Dot's account (crew) and, since
    9 Dec 2026, from the Owner's account, which only Mayank and Control post as: Dot sometimes starts a task but
    cannot comment, and then gives the exact LAUNCHED line for Control to post (Mayank, 9 Dec 2026). Anyone else's
    comment on these public issues is ignored."""
    orders: list[Order] = []
    trusted = {login for login in (crew, owner) if login}
    for issue in gh.list(f"repos/{control}/issues", {"labels": "order", "state": "open"}):
        if "pull_request" in issue:
            continue
        t = parse.order_title(issue["title"])
        if not t:
            continue
        o = Order(issue=issue["number"], order_id=t[0], kind=t[1], task=t[2], open=True,
                  created_at=parse.ts(issue["created_at"]), head=parse.order_head(issue.get("body") or "", t[0]))
        if issue.get("comments"):
            for c in gh.list(f"repos/{control}/issues/{issue['number']}/comments"):
                if (c.get("user") or {}).get("login") not in trusted:
                    continue
                lc = parse.launch_comment(c.get("body") or "")
                if lc and lc[0] == "launched" and o.launched_at is None:
                    o.launched_at, o.launch_url = parse.ts(c["created_at"]), lc[1]
                elif lc and lc[0] == "failed":
                    o.failed_at, o.failed_reason = parse.ts(c["created_at"]), lc[1]
        orders.append(o)
    return orders


def collect(gh: GitHub, settings: dict, tasks: dict[str, dict], cache_store: dict, now: datetime) -> World:
    trusted = trusted_logins(settings)
    pr_map = {(t["repo"], int(t["pr"])): tid for tid, t in tasks.items() if t.get("pr")}
    cache = cache_store.setdefault("prs", {})
    seen_keys: set[str] = set()
    prs: dict[str, list[PR]] = defaultdict(list)
    main_red: dict[str, bool | None] = {}
    notes: list[str] = []
    reverted: set[tuple[str, int]] = set()
    open_counts: dict[str, int] = {}
    if settings.get("crew_login", "CHANGE-ME") == "CHANGE-ME":
        notes.append("crew_login is not set in board/settings.yaml: only the Owner's Ready and verdict "
                     "comments count, and Dot's LAUNCHED comments cannot be read.")
    cutoff = now - timedelta(days=RECENT_DAYS)
    for short, full in settings.get("repos", {}).items():
        if short == "lemma-private":
            continue  # private: Control-lane tasks only; state comes from tasks.yaml
        # B-001: a partial PR list would read a task with a PR as unstarted and order a second builder.
        # Let the tick fail instead; the next tick reads the full list.
        open_prs = pr_inventory(gh, full, "open")
        closed = pr_inventory(gh, full, "closed", cutoff)
        open_counts[short] = sum(1 for p in open_prs if (parse.line1_agent(p["body"]) or "").lower() != "ci")
        merged = [p for p in closed if p.get("merged_at") and parse.ts(p["merged_at"]) >= cutoff]
        for p in merged:
            for n in reverted_numbers(p["title"]):
                reverted.add((short, n))
        for slim in open_prs + merged:
            tid = parse.task_for_pr(slim["title"], slim["body"], short, tasks, pr_map, slim["number"])
            if not tid:
                continue
            pr = _pr_from(slim, short)
            if pr.state == "open":
                key = f"{short}#{pr.number}"
                seen_keys.add(key)
                c = cache.get(key)
                if c and c.get("v") == CACHE_VERSION and c.get("updated_at") == pr.updated_at.isoformat() and c.get("head") == pr.head:
                    _details_from_cache(pr, c)
                else:
                    fetch_details(gh, full, pr, trusted)
                    cache[key] = _details_to_cache(pr)
                # checks and mergeability matter once a Ready or an approval names the head (an approved head that
                # cannot merge needs a push, not a Ready-only order: 9 Dec 2026, B39)
                if any(r.head == pr.head for r in pr.readies) or any(
                        x.kind == "approve" and x.head == pr.head for x in pr.verdicts):
                    pr.checks = fetch_checks(gh, full, pr.head)
                    pr.mergeable = fetch_mergeable(gh, full, pr)
                    if "full" in pr.checks.values():
                        notes.append(f"{short} #{pr.number}: `scope` failed only on the open-PR limit; it passes after a "
                                     f"push, an edit or a `scope` re-run once {short} has room.")
            prs[tid].append(pr)
        try:
            main_red[short] = main_is_red(gh, full, settings.get("main_workflows", {}).get(short))
        except GitHubError as e:
            notes.append(f"{short}: could not read main status ({e})")
            main_red[short] = None
    for key in list(cache):
        if key not in seen_keys:
            del cache[key]
    control = settings["control_repo"]
    orders = collect_orders(gh, control, settings.get("crew_login", ""), settings.get("owner_login", ""))
    spec_changed: dict[str, datetime] = {}
    for tid, lst in prs.items():
        open_prs = [p for p in lst if p.state == "open"]
        if open_prs and open_prs[0].verdicts and open_prs[0].verdicts[-1].kind == "spec":
            commits = gh.get(f"repos/{control}/commits", {"path": f"specs/{tid}.md", "per_page": 1}) or []
            if commits:
                spec_changed[tid] = parse.ts(commits[0]["commit"]["committer"]["date"])
    for lst in prs.values():
        lst.sort(key=lambda p: (p.state != "open", p.created_at))
    return World(now=now, tasks=tasks, settings=settings, prs=dict(prs), main_red=main_red,
                 orders=orders, spec_changed=spec_changed, notes=notes, reverted=reverted,
                 open_counts=open_counts)
