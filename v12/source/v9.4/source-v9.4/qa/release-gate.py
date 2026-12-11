"""Check that the selected release evidence agrees with the delivered bytes."""
import argparse
import hashlib
import json
from pathlib import Path


def digest(path):
    return hashlib.sha256(path.read_bytes()).hexdigest()


def run(deck, export, reports, output):
    sha = digest(deck)
    frames = export / 'snapshots' if (export / 'snapshots').exists() else export / 'frames'
    audit = export / 'audit' if (export / 'audit').exists() else export / 'verification/structural'
    summary = json.loads((audit / 'summary.json').read_text())
    assert summary['deckSha256'] == sha and summary['frames'] == 943
    assert summary['snapshots'] == 1886 and summary['families'] == 343
    checked = []

    def load(name, key='deckSha256'):
        file = reports / name
        result = json.loads(file.read_text())
        assert result[key] == sha, f'Stale release report: {name}'
        for field in ['issues', 'issueCounts', 'failures', 'remainingReviewRequired']:
            assert not result.get(field), f'Unresolved {field}: {name}'
        checked.append({'file': name, 'sha256': digest(file)})
        return result

    for mode, item in summary['modes'].items():
        for field in ['mountErrors', 'workspaceOrderFailures', 'captureInsideWorkspaceNavigation',
                      'browserActionOrderFailures', 'duplicateIds', 'danglingAriaOrLabelReferences',
                      'unresolvedInternalTargets', 'unstableRepeatedMount']:
            assert not item[field], f'{mode}: {field}'
    assert len(list((frames / 'day').glob('*.html'))) == 943
    assert len(list((frames / 'night').glob('*.html'))) == 943
    assert load('viewer-fit.json')['cases'] == 31119
    load('viewer-controls.json')
    assert len(load('shell-restoration.json')['checks']) == 3
    assert load('source-retention.json')['framesPreserved'] == 943
    assert load('encoding-check.json')['files'] == 1887
    assert load('markup-contracts.json')['snapshots'] == 1886
    assert load('snapshot-sources.json')['counts']['htmlSnapshots'] == 1886
    assert load('runtime-boundaries.json')['wholeRuntimeSyntaxPassed']
    scope = load('calendar-runtime-scope.json')
    assert scope['explicitNativeBridge'] and not scope['invalidOuterReferences']
    assert not scope['earlyDirectMountCalls'] and not scope['preControllerStartupAwaits']
    calendar = load('calendar-interactions.json')
    assert calendar['mode'] == 'release' and calendar['shippedModuleMatches']
    assert 'Isolated native outer' in calendar['method']
    assert load('calendar-source.json', 'comparedDeckSha256')['all24RouteBodiesIdentical']
    assert load('calendar-snapshots.json')['calendarSnapshots'] == 48
    for name in ['runtime', 'reference', 'inventory', 'cascade', 'focus', 'fonts', 'related', 'calendar', 'calendar-geometry']:
        load('inputs-' + name + '.json')
    assert load('inputs-inventory.json')['framesPerAppearance'] == 943
    layout = load('layout_summary.json', 'releaseSHA256')
    assert layout['deviceFrames'] == 943 and layout['sourceStates'] == 1886
    assert not any(layout['dayNightDifferencesByKind'].values())
    load('layout_regressions.json', 'sourceSHA256')
    load('layout_date_widths.json', 'sourceSHA256')
    extents = load('layout_extent_summary.json', 'sourceSHA256')
    assert not extents['unresolvedPhysicalBoundarySignals']
    atlas = load('layout_atlas.json', 'sourceReleaseSHA256')
    assert atlas['atlasSHA256'] == digest(frames / 'index.html')
    for name, checksum in layout['fileSHA256'].items():
        assert digest(reports / name) == checksum, 'Layout ledger changed: ' + name
    report = {
        'edition': '9.4', 'deckSha256': sha, 'deviceFrames': 943, 'screenFamilies': 343,
        'appearanceSnapshots': 1886, 'verifiedReports': checked, 'passed': True,
        'failures': [],
        'method': 'Release-byte binding, report assertions, source export counts, and linked measurement hashes. This gate aggregates the documented source, event and declared-geometry checks; it is not native browser rendering.',
    }
    output.write_text(json.dumps(report, indent=2) + '\n')
    print(json.dumps({k: v for k, v in report.items() if k != 'verifiedReports'}))


if __name__ == '__main__':
    cli = argparse.ArgumentParser(description=__doc__)
    for name in ['deck', 'export', 'reports', 'output']:
        cli.add_argument(name, type=Path)
    args = cli.parse_args()
    run(args.deck.resolve(), args.export.resolve(), args.reports.resolve(), args.output.resolve())
