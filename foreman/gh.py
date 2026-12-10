"""Minimal GitHub REST client.

In CI it uses GITHUB_TOKEN over urllib with conditional requests (ETag) for list calls.
In a Control session without a token it shells out to the `gh` CLI.
"""
from __future__ import annotations

import json
import os
import subprocess
import time
import urllib.error
import urllib.parse
import urllib.request

API = "https://api.github.com"
RETRIES = 3
RETRY_STATUS = {0, 500, 502, 503, 504}


class GitHubError(RuntimeError):
    def __init__(self, status: int, message: str):
        super().__init__(f"GitHub API {status}: {message}")
        self.status = status


class GitHub:
    def __init__(self, token: str | None = None, etags: dict | None = None, dry_run: bool = False):
        self.token = token if token is not None else (os.environ.get("GITHUB_TOKEN") or os.environ.get("GH_TOKEN"))
        self.etags = etags if etags is not None else {}
        self.dry_run = dry_run
        self.backoff = 2.0
        self.calls = 0
        self.writes: list[tuple[str, str, dict]] = []  # recorded writes (always; printed in dry-run)

    # ---- transport -------------------------------------------------------------------
    def _url(self, path: str, params: dict | None = None) -> str:
        q = ("?" + urllib.parse.urlencode(params)) if params else ""
        return f"{API}/{path.lstrip('/')}{q}"

    def _request(self, method: str, path: str, params: dict | None = None, body: dict | None = None,
                 etag: str | None = None):
        """Returns (status, json_or_None, etag_or_None). Retry only idempotent requests."""
        # An issue/comment POST can commit before its response is lost. Replaying it
        # creates another runnable order or message; report the uncertain result.
        attempts = RETRIES if method.upper() in ("GET", "HEAD", "PUT", "PATCH", "DELETE", "OPTIONS") else 1
        for attempt in range(attempts):
            try:
                return self._request_once(method, path, params, body, etag)
            except GitHubError as e:
                if e.status not in RETRY_STATUS or attempt == attempts - 1:
                    raise
            except (urllib.error.URLError, TimeoutError, ConnectionError) as e:
                if attempt == attempts - 1:
                    raise GitHubError(0, f"network: {e}") from None
            time.sleep(self.backoff * (2 ** attempt))
        raise AssertionError("unreachable")

    def _request_once(self, method, path, params, body, etag):
        self.calls += 1
        if not self.token:
            return self._gh_cli(method, path, params, body)
        req = urllib.request.Request(self._url(path, params), method=method)
        req.add_header("Accept", "application/vnd.github+json")
        req.add_header("X-GitHub-Api-Version", "2022-11-28")
        req.add_header("User-Agent", "lemma-foreman")
        req.add_header("Authorization", f"Bearer {self.token}")
        if etag:
            req.add_header("If-None-Match", etag)
        data = None
        if body is not None:
            data = json.dumps(body).encode()
            req.add_header("Content-Type", "application/json")
        try:
            with urllib.request.urlopen(req, data=data, timeout=30) as resp:
                raw = resp.read()
                return resp.status, (json.loads(raw) if raw else None), resp.headers.get("ETag")
        except urllib.error.HTTPError as e:
            if e.code == 304:
                return 304, None, etag
            raise GitHubError(e.code, e.read().decode(errors="replace")[:300]) from None

    def _gh_cli(self, method, path, params, body):
        cmd = ["gh", "api", "-X", method, self._url(path, params)[len(API) + 1:]]
        if body is not None:
            cmd += ["--input", "-"]
        r = subprocess.run(cmd, input=json.dumps(body) if body is not None else None,
                           capture_output=True, text=True, timeout=60)
        if r.returncode != 0:
            raise GitHubError(0, (r.stderr or r.stdout).strip()[:300])
        return 200, (json.loads(r.stdout) if r.stdout.strip() else None), None

    # ---- reads -----------------------------------------------------------------------
    def get(self, path: str, params: dict | None = None):
        return self._request("GET", path, params)[1]

    def get_cached(self, path: str, params: dict | None = None, slim=None):
        """GET with If-None-Match. Stores slim(body) per URL so a 304 needs no body."""
        key = self._url(path, params)
        hit = self.etags.get(key)
        status, data, etag = self._request("GET", path, params, etag=hit["etag"] if hit else None)
        if status == 304 and hit:
            return hit["body"]
        out = slim(data) if slim else data
        if etag:
            self.etags[key] = {"etag": etag, "body": out}
        return out

    def list(self, path: str, params: dict | None = None, max_pages: int = 10, key: str | None = None) -> list:
        """Page through a list endpoint with per_page=100&page=N (no Link following)."""
        out: list = []
        for page in range(1, max_pages + 1):
            p = dict(params or {}, per_page=100, page=page)
            data = self.get(path, p)
            items = data.get(key, []) if key else (data or [])
            out.extend(items)
            if len(items) < 100:
                break
        return out

    # ---- writes ----------------------------------------------------------------------
    def write(self, method: str, path: str, body: dict):
        self.writes.append((method, path, body))
        if self.dry_run:
            return {}
        return self._request(method, path, body=body)[1]
