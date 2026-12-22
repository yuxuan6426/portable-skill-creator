"""Rehearse the checked-in examples in a fresh temporary directory, never a host skills folder."""
import csv
import json
import platform
from pathlib import Path
import subprocess
import sys
import tempfile

ROOT = Path(__file__).resolve().parents[1]
CASES = ('json-to-csv', 'note-triage', 'page-evidence')


def run(cwd, *args):
    return subprocess.run(
        [sys.executable, '-I', '-B', *map(str, args)], cwd=cwd, check=True,
        capture_output=True, timeout=60,
    ).stdout


def command(cwd, creator, *args):
    return json.loads(run(cwd, creator, *args))


def require(condition, description):
    if not condition:
        raise ValueError(description)


def rehearse(work):
    entry = ROOT / 'scripts' / 'creator.py'
    report = command(work, entry, 'verify', ROOT)
    require(report['status'] == 'pass', 'Creator did not pass structural checks')
    relocated = work / 'recipient 演练' / 'author-tools'
    command(work, entry, 'export', ROOT, relocated)
    # After this step, run only the relocated copy and its built-in examples.
    creator = relocated / 'scripts' / 'creator.py'
    cases = {}
    for name in CASES:
        package = relocated / 'examples' / name
        target = work / 'examples' / name
        command(work, creator, 'export', package, target)
        result = command(work, creator, 'verify', target)
        require(result['status'] == 'pass', 'Structure check failed for '+name)
        manifest = json.loads((target / 'delivery.json').read_text(encoding='utf-8'))
        observed = {f.relative_to(target).as_posix() for f in target.rglob('*') if f.is_file()}
        require(observed == set(manifest['files']) | {'delivery.json', 'installed.json'}, 'Unexpected payload')
        cases[name] = {
            'manifest': manifest, 'verified': result['scope'], 'fileCount': result['files'],
            'task': 'requires_host_observation',
        }
    sample = work / 'examples' / 'json-to-csv'
    data = sample / 'examples' / 'input.json'
    output = work / 'observed.csv'
    run(work, sample / 'scripts' / 'convert.py', data, output)
    with output.open(encoding='utf-8', newline='') as stream:
        rows = list(csv.reader(stream))
    require(rows == [['name', 'count'], ['中文, item', '2'], ['second', '0']], 'Unexpected CSV values')
    cases['json-to-csv'].update(
        task='checked_local_csv', input=json.loads(data.read_text(encoding='utf-8-sig')),
        output=output.read_bytes().decode('utf-8'),
    )
    notes = work / 'examples' / 'note-triage' / 'examples' / 'input.txt'
    cases['note-triage']['input'] = notes.read_text(encoding='utf-8-sig').splitlines()
    return {
        'version': 1, 'python': platform.python_version(), 'scope': 'same_device_relocation',
        'creatorFiles': report['files'], 'cases': cases,
    }


def main():
    if len(sys.argv) != 1:
        raise SystemExit('Usage: python tools/rehearse.py')
    with tempfile.TemporaryDirectory(prefix='psc-rehearsal-') as directory:
        evidence = rehearse(Path(directory))
    print(json.dumps(evidence, ensure_ascii=True, indent=2))


if __name__ == '__main__':
    main()
