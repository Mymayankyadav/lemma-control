"""Text formats: PR titles, Ready comments, verdicts, commit trailers and Dot's launch comments."""
from __future__ import annotations

import re
from datetime import datetime, timezone

SHA = r"[0-9a-f]{40}"
_TASK_LINE = re.compile(r"\bTask:\s*([A-Za-z0-9][A-Za-z0-9.\-]*)")
_BUG_TITLE = re.compile(r"^bug #(\d+)\b", re.IGNORECASE)
_READY_V4 = re.compile(r"Ready\s*·\s*Head:\s*(" + SHA + r")\s*\r?\nAgent:\s*(\S+)")
_READY_LEGACY = re.compile(r"Ready\s*·\s*Agent:\s*(\S+)")
_AGENT = re.compile(r"\bAgent:\s*([^\s·|]+)")
_VERDICT_KINDS = {
    "approve": "approve",
    "fixed, re-review": "fixed",
    "rework": "rework",
    "spec question": "spec",
}
_VERDICT_LINE2 = re.compile(
    r"^Order:\s*(?P<order>[A-Za-z0-9][A-Za-z0-9.\-]*)\s*[·|]\s*Head:\s*(?P<head>" + SHA + r")"
    r"\s*[·|]\s*Agent:\s*(?P<agent>\S+)\s*$"
)
_TRAILER = re.compile(r"^Agent:\s*(\S+)\s*$", re.MULTILINE)
_ORDER_TITLE = re.compile(r"^(?P<id>[BRCD]-[A-Za-z0-9.\-]+)\s*·\s*(?P<role>\w+)\s*·\s*(?P<task>\S+)")


def ts(value: str | None) -> datetime | None:
    if not value:
        return None
    return datetime.fromisoformat(value.replace("Z", "+00:00")).astimezone(timezone.utc)


def first_line(text: str | None) -> str:
    return (text or "").strip().splitlines()[0].strip() if (text or "").strip() else ""


def line1_agent(body: str | None) -> str | None:
    """The `Agent:` name on line 1 of a PR body, as core's scope reads it (None when there is none)."""
    m = _AGENT.search(first_line(body))
    return m.group(1) if m else None


def task_for_pr(title: str, body: str | None, repo: str, tasks: dict[str, dict],
                pr_map: dict[tuple[str, int], str], number: int) -> str | None:
    """The task a PR belongs to, or None. `pr:` in tasks.yaml wins, then the title, then body line 1."""
    if (repo, number) in pr_map:
        return pr_map[(repo, number)]
    in_repo = {tid for tid, t in tasks.items() if t.get("repo") == repo}
    head = title.strip().split(" ", 1)[0] if title.strip() else ""
    if head in in_repo and title.strip().startswith(head + " "):
        return head
    m = _BUG_TITLE.match(title.strip())
    if m and f"BUG{m.group(1)}" in in_repo:
        return f"BUG{m.group(1)}"
    m = _TASK_LINE.search(first_line(body))
    if m and m.group(1) in in_repo:
        return m.group(1)
    return None


def parse_ready(body: str, footer: bool = False) -> tuple[str, str | None] | None:
    """`Ready · Head: <sha>` (new) or `Ready · Agent: x` + `Head: <sha>` footer (core legacy). With `footer` (core,
    whose verdicts.parseReady ignores a footer after a `---` line since rules PR #2161), the new form may carry one."""
    text = (body or "").strip()
    match = _READY_V4.fullmatch(text)
    if not match and footer:
        lines = text.splitlines()
        cut = next((i for i, line in enumerate(lines) if line.strip() == "---"), None)
        if cut is not None:
            match = _READY_V4.fullmatch("\n".join(lines[:cut]).strip())
    if match:
        return match.group(1), match.group(2)
    # The legacy signal's footer binds it to exactly one immutable head (core verdicts.forHead).
    lines = text.splitlines()
    heads = [line for line in lines if line.lower().startswith("head:")]
    if len(heads) != 1:
        return None
    footer = re.search(r"\n---\r?\nHead: (" + SHA + r")(?:\r?\n|$)", text)
    if not footer:
        return None
    agent = _READY_LEGACY.fullmatch(text[:footer.start()].strip())
    return (footer.group(1), agent.group(1)) if agent else None


def parse_verdict(body: str) -> tuple[str, str, str, str] | None:
    """(kind, order_id, head, agent) for a verdict in the REVIEW.md format, else None."""
    lines = [l.strip() for l in (body or "").strip().splitlines()]
    if len(lines) < 2:
        return None
    kind = _VERDICT_KINDS.get(lines[0].rstrip(".").lower())
    if not kind:
        return None
    m = _VERDICT_LINE2.match(lines[1])
    if not m:
        return None
    return kind, m.group("order"), m.group("head"), m.group("agent")


def commit_trailers(message: str) -> set[str]:
    return set(_TRAILER.findall(message or ""))


def handoff(body: str | None) -> str | None:
    for line in (body or "").splitlines():
        if line.strip().startswith("Hand-off:"):
            return line.strip()[len("Hand-off:"):].strip()
    return None


def launch_comment(body: str) -> tuple[str, str] | None:
    """('launched', url) or ('failed', reason) for Dot's comments on an order issue."""
    line = first_line(body)
    if line.startswith("LAUNCHED"):
        return "launched", line[len("LAUNCHED"):].strip()
    if line.startswith("FAILED"):
        return "failed", line[len("FAILED"):].strip()
    return None


def order_title(title: str) -> tuple[str, str, str] | None:
    m = _ORDER_TITLE.match(title.strip())
    if not m:
        return None
    return m.group("id"), m.group("role").lower(), m.group("task")


def order_head(body: str, order_id: str) -> str | None:
    """The full head in a generated reviewer order, not its abbreviated ID."""
    m = re.search(r"^Order " + re.escape(order_id) + r": [^\n]*\bat head (" + SHA + r")\.\s*$",
                  body or "", re.MULTILINE)
    return m.group(1) if m else None


def parse_need(need: str) -> tuple[str, int]:
    """'P4+14d' -> ('P4', 14); 'B7' -> ('B7', 0)."""
    m = re.fullmatch(r"(.+)\+(\d+)d", str(need))
    if m:
        return m.group(1), int(m.group(2))
    return str(need), 0


def natural_key(task_id: str):
    return [int(p) if p.isdigit() else p for p in re.split(r"(\d+)", task_id)]
