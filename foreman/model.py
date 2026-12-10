"""Plain data the foreman works on. Collected from GitHub, then judged by engine.py."""
from __future__ import annotations

from dataclasses import dataclass, field
from datetime import datetime


@dataclass
class Ready:
    head: str
    agent: str | None
    author: str
    at: datetime


@dataclass
class Verdict:
    kind: str  # approve | fixed | rework | spec
    order_id: str
    head: str
    agent: str
    author: str
    at: datetime


@dataclass
class PR:
    repo: str  # short name, e.g. "lemma-browser"
    number: int
    title: str
    body: str
    state: str  # open | merged | closed
    draft: bool
    head: str
    branch: str
    labels: list[str]
    created_at: datetime
    updated_at: datetime
    merged_at: datetime | None = None
    last_push: datetime | None = None
    trailers: set[str] = field(default_factory=set)
    readies: list[Ready] = field(default_factory=list)
    verdicts: list[Verdict] = field(default_factory=list)
    # check name -> success | failure | pending, for the current head (only fetched after Ready)
    checks: dict[str, str] = field(default_factory=dict)
    handoff: str | None = None
    # GitHub's `mergeable` for the current head (only fetched after Ready): False = conflicts with the base branch
    mergeable: bool | None = None

    @property
    def url(self) -> str:
        return f"https://github.com/Mymayankyadav/{self.repo}/pull/{self.number}"


@dataclass
class Order:
    issue: int
    order_id: str
    kind: str  # builder | reviewer | continue | debugger
    task: str
    open: bool
    created_at: datetime
    launched_at: datetime | None = None
    launch_url: str | None = None
    failed_at: datetime | None = None
    failed_reason: str | None = None
    head: str | None = None  # full review head retained in the durable order body


@dataclass
class World:
    now: datetime
    tasks: dict[str, dict]  # id -> task dict from tasks.yaml, in file order
    settings: dict
    prs: dict[str, list[PR]]  # task id -> PRs (open, and merged in the last 7 days)
    main_red: dict[str, bool | None]  # None when the status read is unavailable
    orders: list[Order]
    spec_changed: dict[str, datetime] = field(default_factory=dict)  # task -> last commit to specs/<id>.md
    notes: list[str] = field(default_factory=list)  # collection warnings, shown on the board
    reverted: set[tuple[str, int]] = field(default_factory=set)  # (repo, pr) undone by a merged `revert #<pr>`
    open_counts: dict[str, int] = field(default_factory=dict)  # repo short name -> open PRs that are not CI's own


@dataclass
class TaskView:
    id: str
    task: dict
    state: str = ""
    pr: PR | None = None
    next_action: str = ""
    since: datetime | None = None
    approvals: int = 0
    required: int = 1
    rounds: int = 0
    capped: bool = False  # review rounds reached the cap: no orders until Control triages
    cap: int = 0  # the task's review-rounds cap (per task, else the global one); 0 = none
    last_cycle: bool = False  # held once and one round below its cap: the next fix is the last cycle
    stack: list[tuple[str, int, str]] = field(default_factory=list)  # stacked start: (base task, PR, branch)
    chat_claim: str = ""  # a chat named itself on PR line 1 within chat_claim_minutes: it is working on the round
    needs_ready: bool = False  # approved on its head, but no Ready names the head (a reviewer pushed the last fix)
    rebase_due: bool = False  # its stack bases merged and nobody has pushed since: a continuation merges main
    prereview: bool = False  # a finished stacked PR reviewed while its base is open (prereview_stacked, 9 Dec 2026)
    failed_check: str | None = None
    missing_needs: list[str] = field(default_factory=list)
    extra_prs: list[PR] = field(default_factory=list)

    @property
    def repo(self) -> str:
        return self.task["repo"]

    @property
    def lane(self) -> str:
        return self.task.get("lane", "roadmap")

    @property
    def head(self) -> str | None:
        return self.pr.head if self.pr else None
