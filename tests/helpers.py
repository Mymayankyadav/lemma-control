"""Test helpers: a fake GitHub serving API-shaped fixtures, and builders for worlds and PRs."""
from __future__ import annotations

import copy
from datetime import datetime, timedelta, timezone

from foreman.config import DEFAULTS, _merge
from foreman.gh import GitHub
from foreman.model import PR, Order, Ready, Verdict, World

NOW = datetime(2026, 12, 4, 12, 0, tzinfo=timezone.utc)
OWNER = "Mymayankyadav"
CREW = "lemma-crew"


def sha(n: int | str) -> str:
    return (str(n) * 40)[:40]


def ago(minutes: float) -> datetime:
    return NOW - timedelta(minutes=minutes)


def settings(**over) -> dict:
    base = _merge(DEFAULTS, {
        "crew_login": CREW,
        "repos": {"lemma": "Mymayankyadav/lemma", "lemma-browser": "Mymayankyadav/lemma-browser",
                  "lemma-private": "Mymayankyadav/lemma-private"},
        "required_checks": {"lemma": ["scope", "fast-gate"], "lemma-browser": ["gate", "pr-gate"]},
    })
    return _merge(base, over)


def task(tid: str, repo: str = "lemma-browser", **kw) -> dict:
    t = {"id": tid, "repo": repo, "title": f"Title {tid}", "wave": 1, "needs": [], "lock": False, "lane": "roadmap"}
    t.update(kw)
    t["needs"] = [str(n) for n in t["needs"]]
    return t


def tasks(*ts: dict) -> dict[str, dict]:
    return {t["id"]: t for t in ts}


def pr(number: int, repo: str = "lemma-browser", head: str | None = None, pushed: float = 10,
       readies: list | None = None, verdicts: list | None = None, checks: dict | None = None,
       trailers: set | None = None, state: str = "open", created: float = 600, merged: float | None = None,
       updated: float | None = None, body: str = "") -> PR:
    head = head or sha(number % 10)
    return PR(repo=repo, number=number, title=f"T{number}", body=body, state=state, draft=False, head=head,
              branch=f"task/{number}", labels=[], created_at=ago(created), updated_at=ago(updated if updated is not None else pushed),
              merged_at=ago(merged) if merged is not None else None, last_push=ago(pushed),
              trailers=trailers or set(), readies=readies or [], verdicts=verdicts or [], checks=checks or {})


def ready(head: str, at: float = 5) -> Ready:
    return Ready(head=head, agent="chat-1#abcd", author=CREW, at=ago(at))


def verdict(kind: str, order: str, head: str, at: float = 3, agent: str | None = None) -> Verdict:
    return Verdict(kind=kind, order_id=order, head=head, agent=agent or f"codex-{order}", author=CREW, at=ago(at))


def order(oid: str, kind: str, tid: str, issue: int = 50, created: float = 5, launched: float | None = None,
          failed: float | None = None) -> Order:
    return Order(issue=issue, order_id=oid, kind=kind, task=tid, open=True, created_at=ago(created),
                 launched_at=ago(launched) if launched is not None else None,
                 failed_at=ago(failed) if failed is not None else None, failed_reason="boom" if failed else None)


def world(ts: dict[str, dict], prs: dict | None = None, orders: list | None = None, now: datetime = NOW,
          main_red: dict | None = None, spec_changed: dict | None = None, **settings_over) -> World:
    return World(now=now, tasks=copy.deepcopy(ts), settings=settings(**settings_over), prs=prs or {},
                 main_red=main_red or {"lemma": False, "lemma-browser": False}, orders=orders or [],
                 spec_changed=spec_changed or {})


class FakeGitHub(GitHub):
    """Serves GET from a {path: json} map; records writes; issue numbers count up from 100."""

    def __init__(self, routes: dict, dry_run: bool = False):
        super().__init__(token="test", etags={}, dry_run=dry_run)
        self.routes = routes
        self.gets: list[str] = []
        self._next_issue = 100

    def _request_once(self, method, path, params, body, etag):
        self.calls += 1
        if method != "GET":
            self._next_issue += 1
            return 201, {"number": self._next_issue}, None
        self.gets.append(path)
        if params and int(params.get("page", 1)) > 1:
            data = self.routes.get(path)
            return 200, ({"check_runs": []} if isinstance(data, dict) and "check_runs" in data else []), None
        if path.endswith("/pulls") and params:
            key = f"{path}?state={params.get('state')}"
            return 200, copy.deepcopy(self.routes.get(key, [])), None
        if path.endswith("/issues") and params and params.get("labels") == "order":
            return 200, copy.deepcopy(self.routes.get(f"{path}?orders", [])), None
        return 200, copy.deepcopy(self.routes.get(path, [] if not path.endswith(("/status", "/runs")) else {})), None


def api_pr(number: int, title: str, head: str, updated: float = 10, body: str = "", merged: float | None = None,
           state: str = "open", labels: tuple = ()) -> dict:
    iso = lambda m: ago(m).strftime("%Y-%m-%dT%H:%M:%SZ")
    return {"number": number, "title": title, "body": body, "state": state, "draft": False,
            "head": {"sha": head, "ref": f"branch-{number}"}, "labels": [{"name": l} for l in labels],
            "created_at": iso(600), "updated_at": iso(updated),
            "merged_at": iso(merged) if merged is not None else None, "user": {"login": OWNER}}


def api_comment(body: str, minutes: float, login: str = CREW) -> dict:
    return {"body": body, "user": {"login": login}, "created_at": ago(minutes).strftime("%Y-%m-%dT%H:%M:%SZ")}


def api_commit(sha_: str, minutes: float, message: str = "work") -> dict:
    return {"sha": sha_, "commit": {"message": message,
                                    "committer": {"date": ago(minutes).strftime("%Y-%m-%dT%H:%M:%SZ")}}}
