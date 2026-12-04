"""Turn each spec's `Scope:` line into globs, and publish board/tasks.json for the product-repo gates.

The gates (Node, no YAML dependency) read board/tasks.json from raw.githubusercontent.com. It carries what a gate
needs per task: repo, lane, lock, done, the PR it continues (`pr`), the Scope globs, whether Scope is open (bugs lane), the parts of the Scope
line the parser could not read (the gate then reports, instead of failing), and named dependencies.
"""
from __future__ import annotations

import json
import re
from pathlib import Path

# What the word "tests" in a Scope line allows, in any of the three repos.
TEST_GLOBS = [
    "tests/**", "test/**", "testing/**", "**/tests/**", "**/test/**", "**/src/test/**", "**/src/androidTest/**",
    "**/src/fixtureTest/**", "**/androidTest/**", "**/fixtures/**", "**/*.test.*", "**/*.spec.*",
]
_PATH = re.compile(r"[\w.\-/*{}\[\]]+")


def scope_line(spec_text: str) -> str | None:
    for line in spec_text.splitlines():
        if line.startswith("Scope:"):
            return line[len("Scope:"):].strip()
    return None


def dependencies_line(spec_text: str) -> list[str]:
    """Packages named on a line starting exactly with `Dependencies:` (not the generic Notes bullet)."""
    for line in spec_text.splitlines():
        if line.startswith("Dependencies:"):
            items = [x.strip(" `.") for x in line[len("Dependencies:"):].split(",")]
            return [x for x in items if x and x.lower() not in ("none", "-")]
    return []


def _split_top(text: str) -> list[str]:
    """Split on commas that are not inside parentheses."""
    out, depth, cur = [], 0, ""
    for ch in text:
        if ch == "(":
            depth += 1
        elif ch == ")":
            depth = max(0, depth - 1)
        if ch == "," and depth == 0:
            out.append(cur)
            cur = ""
        else:
            cur += ch
    out.append(cur)
    return out


def parse_scope(line: str | None) -> tuple[list[str], list[str]]:
    """(globs, unreadable phrases). Only the first sentence counts; parentheticals are ignored."""
    if not line:
        return [], []
    first = re.split(r"\.\s+(?=[A-Z])", line.strip(), maxsplit=1)[0]
    globs: list[str] = []
    unreadable: list[str] = []
    for raw in _split_top(first):
        tok = re.sub(r"\([^)]*\)", "", raw).strip().strip("`").strip().rstrip(".").strip("`").strip()
        if not tok:
            continue
        if tok.lower() in ("tests", "test"):
            globs += [g for g in TEST_GLOBS if g not in globs]
        elif _PATH.fullmatch(tok) and ("/" in tok or "." in tok or "*" in tok):
            globs.append(tok + "**" if tok.endswith("/") else tok)
        else:
            unreadable.append(tok)
    return globs, unreadable


def _spec(root: Path, tid: str) -> tuple[list[str], list[str], list[str]]:
    """(Scope globs, unreadable Scope phrases, Dependencies) from specs/<tid>.md."""
    spec = root / "specs" / f"{tid}.md"
    text = spec.read_text() if spec.exists() else ""
    globs, unreadable = parse_scope(scope_line(text))
    return globs, unreadable, dependencies_line(text)


def _union(*lists: list[str]) -> list[str]:
    out: list[str] = []
    for lst in lists:
        out += [x for x in lst if x not in out]
    return out


def tasks_json(tasks: dict[str, dict], views: dict, root: Path) -> str:
    out = {}
    for tid, t in tasks.items():
        globs, unreadable, deps = _spec(root, tid)
        # A bundle may change what any member may change (and each member's docs/current note), plus its own Scope.
        for m in t.get("members") or []:
            mg, mu, md = _spec(root, m)
            globs, unreadable, deps = _union(globs, mg, [f"docs/current/{m}.md"]), _union(unreadable, mu), _union(deps, md)
        lane = t.get("lane", "roadmap")
        v = views.get(tid)
        out[tid] = {
            "repo": t["repo"], "title": t.get("title", ""), "lane": lane, "lock": bool(t.get("lock")),
            "done": bool(v.state == "done") if v else bool(t.get("done")),
            "scope": globs, "scope_open": lane == "bugs", "scope_unreadable": unreadable,
            "dependencies": deps,
            "pr": t.get("pr"),
        }
        if t.get("members"):
            out[tid]["members"] = list(t["members"])
        if t.get("bundle"):
            out[tid]["bundle"] = t["bundle"]
    return json.dumps({"version": 1, "tasks": out}, indent=1, ensure_ascii=False, sort_keys=True) + "\n"
