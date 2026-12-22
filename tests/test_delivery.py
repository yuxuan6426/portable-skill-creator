"""Regression checks with isolated, synthetic author and recipient directories."""
import importlib.util
import json
from pathlib import Path
import shutil
import subprocess
import sys
import tempfile
import unittest

ROOT = Path(__file__).resolve().parents[1]
spec = importlib.util.spec_from_file_location("creator", ROOT / "scripts" / "creator.py")
creator = importlib.util.module_from_spec(spec)
spec.loader.exec_module(creator)


class Delivery(unittest.TestCase):
    def setUp(self):
        temp = tempfile.TemporaryDirectory()
        self.addCleanup(temp.cleanup)
        self.base = Path(temp.name)
        self.example = self.base / "source"
        self.target = self.base / "recipient" / "notes"
        shutil.copytree(ROOT / "examples" / "note-triage", self.example)
        self.manifest = self.example / "delivery.json"
        self.data = creator.read(self.manifest)

    def invalid(self):
        creator.write(self.manifest, self.data)
        self.assertEqual(creator.verify(self.example)["status"], "fail")

    def test_requires_requirements_even_when_empty(self):
        del self.data["requirements"]
        self.invalid()

    def test_missing_event_does_not_change_the_log(self):
        session = self.base / 'session'
        args = [sys.executable, '-B', str(ROOT / 'scripts/creator.py'), 'session']
        subprocess.run([*args, 'start', str(session)], capture_output=True, check=True)
        result = subprocess.run([*args, 'record', str(session)], capture_output=True, text=True)
        self.assertEqual(result.returncode, 2)
        self.assertEqual(json.loads(result.stdout)['status'], 'error')
        self.assertNotIn('Traceback', result.stderr)
        self.assertEqual((session / 'events.jsonl').read_bytes(), b'')

    def test_rejects_extra_english_module(self):
        (self.example / "references/en/extra.md").write_text("# Extra")
        self.data["files"].append("references/en/extra.md")
        self.invalid()

    def test_never_counts_manifest_as_a_payload_file(self):
        self.data["files"].append("delivery.json")
        self.invalid()

    def test_rejects_duplicate_dependency_ids(self):
        self.data["requirements"] = [{"id": "python", "kind": "host", "handling": "check locally"}] * 2
        self.invalid()

    def test_canonical_paths_and_case_collisions(self):
        for path in ["./SKILL.md", "references//en/task.md", "skill.md", "nul.txt", "docs/AUX.md", "tabs" + chr(9) + "here.txt", "a|b.txt", "Lpt1.py", "bad./ok"]:
            with self.subTest(declared=path):
                self.assertTrue(creator.manifest_errors({**self.data, "files": self.data["files"] + [path]}))
                self.data["files"].append(path)
                self.invalid()
                self.data["files"].pop()

    def test_wrong_field_types_return_json_with_no_traceback(self):
        for field, value in [("schema_version", True), ("name", 10), ("files", {}), ("requirements", [None])]:
            with self.subTest(field=field):
                creator.write(self.manifest, {**self.data, field: value})
                cmd = [sys.executable, "-B", str(ROOT / "scripts/creator.py"), "verify", str(self.example)]
                run = subprocess.run(cmd, capture_output=True, text=True)
                self.assertEqual(run.returncode, 1)
                self.assertNotIn("Traceback", run.stderr)
                self.assertEqual(json.loads(run.stdout)["status"], "fail")

    def test_update_rejects_a_different_skill_before_backing_up(self):
        creator.export(self.example, self.target)
        original = creator.digest(self.target / "SKILL.md")
        with self.assertRaisesRegex(ValueError, "identity"):
            creator.upgrade(ROOT / "examples/json-to-csv", self.target)
        self.assertEqual(original, creator.digest(self.target / "SKILL.md"))
        self.assertFalse(creator.backup_base(self.target).exists())

    def test_manifest_edit_is_a_conflict(self):
        creator.export(self.example, self.target)
        edited = self.target / "delivery.json"
        creator.write(edited, {**self.data, "requirements": [{"id": "user", "kind": "input", "handling": "local"}]})
        result = creator.upgrade(self.example, self.target)
        self.assertEqual(result, {"status": "conflict", "files": ["delivery.json"]})
        self.assertFalse(creator.backup_base(self.target).exists())

    def test_invalid_probe_has_a_structured_error(self):
        self.data["requirements"] = [{"id": "cli", "kind": "host", "handling": "Use the host", "probe": {"type": "command"}}]
        self.invalid()

    def test_existing_installation_without_new_fields_can_upgrade(self):
        creator.export(self.example, self.target)
        file = self.target / "installed.json"
        old = creator.read(file)
        creator.write(file, {k: old[k] for k in ["schema_version", "version", "hashes"]})
        self.assertEqual(creator.upgrade(self.example, self.target)["status"], "updated")

    def test_sample_build_does_not_collect_unlisted_notes(self):
        source = self.base / "builder"
        for folder in ["assets", "references", "examples", "scripts"]:
            shutil.copytree(ROOT / folder, source / folder)
        shutil.copy2(ROOT / "LICENSE", source)
        (source / "examples/note-triage/private-draft.txt").write_text("test fixture")
        (source / "references/unreleased.md").write_text("test fixture")
        subprocess.run([sys.executable, "-B", "scripts/build_samples.py"], cwd=source, check=True, capture_output=True)
        for rel in ["delivery.json", "examples/note-triage/delivery.json", "examples/page-evidence/delivery.json", "examples/json-to-csv/delivery.json"]:
            self.assertEqual(creator.read(source / rel), creator.read(ROOT / rel))
