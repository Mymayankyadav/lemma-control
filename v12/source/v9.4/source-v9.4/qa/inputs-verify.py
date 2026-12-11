"""Rerun the release-bound input checks with a single entry point."""
import argparse
from concurrent.futures import ThreadPoolExecutor
import json
from pathlib import Path
import subprocess
import sys


def main():
    cli = argparse.ArgumentParser()
    cli.add_argument("deck", type=Path)
    cli.add_argument("frames", type=Path, help="Exported catalogue with frame-index.json, styles, day and night")
    cli.add_argument("output", type=Path)
    cli.add_argument("--v92", type=Path, help="Optional exact V9.2 release for intermediate source comparison")
    cli.add_argument("--v93-frames", type=Path, help="Optional V9.3 snapshots for reproducing the historical cascade")
    args = cli.parse_args()
    qa = Path(__file__).resolve().parent
    module = qa.parent
    root = module / "source"
    original = root / "lemma-design-review-v9.html"
    previous = root / "lemma-design-review-v9.3-input.html"
    folder = args.output.resolve()
    folder.mkdir(parents=True, exist_ok=True)
    deck, frames = args.deck.resolve(), args.frames.resolve()

    def destination(name):
        return folder / f"inputs-{name}.json"

    def run(name, cmd):
        result = subprocess.run([str(token) for token in cmd], capture_output=True, text=True)
        if result.returncode:
            raise RuntimeError(f"{name} failed\n{result.stdout}\n{result.stderr}")
        return name, result.stdout.strip()

    references = [original, *([args.v92.resolve()] if args.v92 else []), previous, deck]
    jobs = {
        "runtime": ["node", qa / "inputs-runtime.cjs", deck, qa, module, destination("runtime")],
        "reference": ["node", qa / "inputs-reference.cjs", destination("reference"), *references],
        "inventory": [sys.executable, qa / "inputs-inventory.py", deck, frames, destination("inventory")],
        "cascade": ["node", qa / "inputs-cascade.cjs", deck, frames, destination("cascade")],
        "focus": ["node", qa / "inputs-focus.cjs", deck, frames, destination("focus")],
        "related": ["node", qa / "inputs-related.cjs", deck, destination("related")],
        "calendar": ["node", qa / "inputs-calendar.cjs", deck, destination("calendar")],
        "calendar-geometry": ["node", qa / "inputs-calendar-geometry.cjs", deck, frames, destination("calendar-geometry")],
    }
    if args.v93_frames:
        jobs["cascade-v93"] = ["node", qa / "inputs-cascade.cjs", previous, args.v93_frames.resolve(),
                               destination("cascade-v93"), "reference-v93"]
    with ThreadPoolExecutor(max_workers=3) as workers:
        tasks = [workers.submit(run, name, cmd) for name, cmd in jobs.items()]
        for task in tasks:
            name, message = task.result()
            print(name, message, flush=True)
    name, message = run("fonts", [sys.executable, qa / "inputs-fonts.py", deck, destination("cascade"), destination("fonts")])
    print(name, message)
    bound = [destination(name) for name in jobs if name != "cascade-v93"] + [destination("fonts")]
    expected = json.loads((frames / "frame-index.json").read_text())["deckSha256"]
    for artifact in bound:
        if json.loads(artifact.read_text())["deckSha256"] != expected:
            raise ValueError(f"Wrong release checksum in {artifact}")


if __name__ == "__main__":
    main()
