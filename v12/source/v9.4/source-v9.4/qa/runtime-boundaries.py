"""Compile the complete inline runtime and inspect the Calendar scope bridge."""
import argparse
import hashlib
import json
from pathlib import Path
import subprocess
import tempfile


def check(deck, output):
    text = deck.read_text()
    runtime = text[text.rfind('<script>') + 8:text.rfind('</script>')]
    with tempfile.TemporaryDirectory(prefix='runtime-syntax-', dir=output.parent) as temp:
        source = Path(temp) / 'runtime.js'
        source.write_text(runtime)
        result = subprocess.run(['node', '--check', str(source)], capture_output=True, text=True)
        assert result.returncode == 0, result.stderr
    outer = runtime[:runtime.index('async function start(bundle)')]
    assert 'typeof applyV94Calendar' not in outer
    assert 'typeof v94CalendarEditorVisit' not in outer
    assert 'v94TutorText' not in outer
    assert "typeof calendarVisit === 'function' ? calendarVisit(" in outer
    assert "frame.id === frameId('day') && !calendarVisit" in outer
    report = {
        'deckSha256': hashlib.sha256(deck.read_bytes()).hexdigest(),
        'wholeRuntimeSyntaxPassed': True,
        'nativeCalendarBoundary': 'Explicit callback from viewer closure; no hidden refinement-name lookup in outer native binder',
        'method': 'Complete inline-runtime Node syntax check and explicit scope-bridge inspection. Calendar interaction reports separately exercise the handlers in distinct lexical scopes.',
        'failures': [],
    }
    output.write_text(json.dumps(report, indent=2) + '\n')
    print(json.dumps(report))


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('deck', type=Path)
    parser.add_argument('output', type=Path)
    args = parser.parse_args()
    check(args.deck.resolve(), args.output.resolve())
