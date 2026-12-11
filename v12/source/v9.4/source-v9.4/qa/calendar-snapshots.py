"""Audit the Calendar present in the final day and night snapshot exports."""
import argparse
import base64
import gzip
import re
import hashlib
import json
from pathlib import Path
from lxml import html


def cls(name):
    return 'contains(concat(" ",normalize-space(@class)," ")," ' + name + ' ")'


def elements(root, klass):
    return root.xpath('.//*[' + cls(klass) + ']')


def run(deck, export):
    frames = export / 'snapshots' if (export / 'snapshots').is_dir() else export / 'frames'
    audit = export / 'audit' if (export / 'audit').is_dir() else export / 'verification' / 'structural'
    summary = json.loads((audit / 'summary.json').read_text())
    deck_bytes = deck.read_bytes()
    deck_hash = hashlib.sha256(deck_bytes).hexdigest()
    match = re.search(rb'<script id="deck__board__payload__v94-calendar-css"[^>]*>([^<]*)</script>', deck_bytes)
    assert match, 'Calendar stylesheet is missing in the standalone'
    css = gzip.decompress(base64.b64decode(match[1]))
    assert (frames / 'styles' / 'v94-calendar.css').read_bytes() == css, 'Snapshot stylesheet differs from the standalone'
    assert summary['deckSha256'] == deck_hash, 'Snapshot batch and HTML have different release hashes'
    states = ['calendar', 'calendar-week', 'calendar-month', 'calendar-agenda', 'calendar-planner',
              'calendar-block-new', 'calendar-block-detail', 'calendar-block-delete']
    checks = []
    for mode in ['day', 'night']:
        for device in ['phone', 'ipad', 'web']:
            for state in states:
                path = frames / mode / f'{state}-{device}.html'
                doc = html.fromstring(path.read_text(encoding='utf-8'))
                mount = doc.xpath('//main[@data-v94-calendar]')
                assert len(mount) == 1, (state, device, mode, 'Missing restored Calendar root')
                main = mount[0]
                text = ' '.join(main.itertext()).casefold()
                assert not any(word in text for word in ['show money dates', 'money calendar', 'money dates'])
                assert not main.xpath('.//*[@data-money-date or @data-calendar-money-date or @data-kind="money" or @data-v93-calendar-body]')
                assert len(elements(main, 'v7-hub-row')) == 1
                row = elements(main, 'v7-hub-row')[0]
                assert 'v93-one-row' in row.get('class', '').split()
                assert len(elements(row, 'v92-brand-mark')) == 1
                assert len(row.xpath('.//button[@aria-label="Search"]')) == 1
                assert len(row.xpath('.//a[starts-with(@aria-label,"Inbox")]')) == 1
                if main.get('data-compact-header') == 'true':
                    assert elements(row, 'v7-cal-date-picker') and elements(row, 'v7-cal-viewmenu-button')
                else:
                    assert row.xpath('.//button[@aria-label="Calendar actions"]')
                assert len(elements(main, 'v7-hub-tabs')) == 1
                assert main.xpath('.//button[@data-v94-new and @aria-label="New calendar block"]')
                assert len(main.xpath('.//*[@aria-label="Day time grid"]')) == (1 if main.get('data-calendar-view') == 'day' else 0)
                if state == 'calendar':
                    assert len(elements(main, 'v7-cal-gutter')[0].xpath('./time')) == 24
                    assert len(elements(main, 'v7-cal-strip')[0].xpath('./button')) == 7
                    assert len(main.xpath('.//*[@data-v94-slot]')) == 4
                    assert main.xpath('.//*[@data-v94-open="3355b0a9-8f05-4f91-8256-7360c577584d"]')
                    assert len(elements(main, 'v91-data-list')) == 1
                elif state == 'calendar-week':
                    expected = 3 if device == 'phone' else 7
                    assert len(elements(main, 'v7-wk-col')) == expected
                    assert len(elements(main, 'v7-wk-day')) == expected
                    suggestions = main.xpath('.//*[@data-kind="suggested" and @data-v94-slot]')
                    expected_count = 3 if device == 'phone' else 5
                    assert len(suggestions) == expected_count
                    assert f'{expected_count} good times' in elements(main, 'v7-cal-add-suggestions')[0].text_content()
                    if device != 'phone':
                        evening = main.xpath('.//*[@data-day="2026-11-12"]/*[@data-kind="suggested"]')
                        assert {e.get('title') for e in evening} == {'Study time · 18:00–19:00','Study time · 19:00–20:00'}
                    assert len(elements(main, 'v7-wk-gutter')[0].xpath('./time')) == 24
                    assert len(elements(main, 'v91-data-list')) == 1
                    busy = main.xpath('.//*[@data-v94-slot and @data-kind="busy"]')
                    assert len(busy) == 2 and all('50%' in b.get('style') for b in busy)
                elif state == 'calendar-month':
                    assert len(main.xpath('.//*[@data-month-day]')) == 42
                    assert len(main.xpath('.//*[@data-month-day and @aria-pressed="true"]')) == 1
                    flags = elements(main, 'v7-mo-flag')
                    assert len(flags) == 6
                    assert {flag.getparent().get('data-month-day') for flag in flags} == {
                        '2026-11-10','2026-11-12','2026-11-15','2026-11-19','2026-11-23','2026-11-28'}
                    assert 'logged study' in ' '.join(elements(main, 'v7-mo-legend')[0].itertext()).casefold()
                    assert main.xpath('.//*[@data-month-day="2026-11-04" and @data-tint="2"]')
                    assert main.xpath('.//*[@data-month-day="2026-11-06" and @data-tint="3"]')
                    assert main.xpath('.//*[@data-month-day="2026-11-08" and @data-tint="2"]')
                elif state == 'calendar-agenda':
                    assert all(s in text for s in ['proof techniques', 'topology concepts', 'submit topology assignment', 'proof checkpoint target'])
                    assert len(elements(main, 'v7-overlap-marker')) == 1
                elif state == 'calendar-planner':
                    planner = main.xpath('.//dialog[@open and @data-v93-form="planner"]')[0]
                    planned = elements(planner, 'v7-plan-list')[0]
                    unplaced = elements(planner, 'v7-plan-unplaced')[0]
                    assert len(planned.xpath('./*[' + cls('v7-plan-row') + ']')) == 3
                    assert len(unplaced.xpath('./*[' + cls('v7-plan-row') + ']')) == 1
                    assert 'Work on eigenvectors' in unplaced.text_content()
                else:
                    assert main.xpath('.//dialog[@data-calendar-editor]//input[@aria-label="Calendar block title"]')
                    assert len(main.xpath('.//dialog[@data-calendar-editor]//*[@data-calendar-editor-time]')) == 2
                checks.append({'state': state, 'device': device, 'mode': mode})
    return {'deckSha256': deck_hash, 'stylesheetSha256': hashlib.sha256(css).hexdigest(), 'calendarSnapshots': len(checks), 'checks': checks,
            'method': 'Final exported UTF-8 HTML parsed with lxml. Examines original view controls, one-row header/brand structure, academic marker dates, suggestion windows, ruler and overlap declarations, editor and planner content. No image or layout engine.'}


if __name__ == '__main__':
    cli = argparse.ArgumentParser(description=__doc__)
    cli.add_argument('deck', type=Path)
    cli.add_argument('export', type=Path)
    cli.add_argument('--output', type=Path)
    args = cli.parse_args()
    evidence = run(args.deck, args.export)
    if args.output:
        args.output.write_text(json.dumps(evidence, indent=2) + '\n')
    print(json.dumps({k: v for k, v in evidence.items() if k != 'checks'}))
