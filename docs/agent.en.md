# portable-skill-creator · Lookup and reuse

[简体中文](agent.md) · [README](../README.en.md) · [Pages](https://yuxuan6426.github.io/portable-skill-creator/?lang=en) · [JSON](../agent.json)

The examples come from the 0.1.0-dev source. The rehearsal used a fresh folder on the same Windows 11 x64 machine with Python 3.12.14. The site displays those exported records.

Run these from the repository root. Lookup reads task metadata and the selected file. It does not run the example commands. Python 3.12

```sh
python tools/reuse.py list
python tools/reuse.py search rehearse
python tools/reuse.py show rehearse
```

Read one JSON object on success (exit 0). Empty search results are valid. Invalid input or unknown IDs return 2. Missing or stale sources return 1. Errors go to stderr. Cite `source.path` and `source.line` from your checkout.

## rehearse · Rehearse in a new folder

Run the rehearsal at the project root. Report each file count and the observed conversion. Separate host checks that remain pending.

```sh
python tools/reuse.py show rehearse
```

The exported creator builds three separate examples and checks both CSV records. [`tools/rehearse.py`](https://github.com/yuxuan6426/portable-skill-creator/blob/main/tools/rehearse.py#L30)

The three manifests list 8, 5 and 4 files. The first name contains a comma and the second count is zero.

Verify at the root

```sh
python -B tools/rehearse.py
```


## scope · Define the handoff

Write minimum acceptance criteria for a colleague. Separate observations and unknowns.

```sh
python tools/reuse.py show scope
```

Start with real inputs, expected outcomes and missing recipient resources. [`references/zh-CN/scope.md`](https://github.com/yuxuan6426/portable-skill-creator/blob/main/references/zh-CN/scope.md#L3)

Specify a checkable result, host capabilities and one representative example.


## record · Record and resume

Demonstrate an unknown event and a resume using dummy data. Explain why the action cannot be assumed safe to repeat.

```sh
python tools/reuse.py show record
```

Task logs and checkpoints retain uncertain and failed events. [`scripts/creator.py`](https://github.com/yuxuan6426/portable-skill-creator/blob/main/scripts/creator.py#L153)

Show outstanding steps and how to verify them. Keep raw output, keys and private URLs out of the event.


## deps · Classify dependencies

Compare the converter and browser example. Classify dependencies, cite evidence and define recipient checks.

```sh
python tools/reuse.py show deps
```

Each dependency is bundled, rebuilt, provided by a host, configured, supplied as input, or unsupported. [`assets/contracts.json`](https://github.com/yuxuan6426/portable-skill-creator/blob/main/assets/contracts.json#L16)

Python is rebuilt. The browser belongs to the host. Command discovery confirms local presence only.


## manifest · Check files and both languages

Separate errors visible in the manifest from checks needing real files and suggest corrections.

```sh
python tools/reuse.py show manifest
```

Five fields are required. Relative module names must pair in both directions. [`scripts/creator.py`](https://github.com/yuxuan6426/portable-skill-creator/blob/main/scripts/creator.py#L51)

Check fields, paths, pairs and dependencies, then actual files, size limits, links and step IDs.


## export · Export a clean folder

Explain export path requirements and list exactly what the new directory receives. Preserve existing installations.

```sh
python tools/reuse.py show export
```

Export verifies structure, copies listed files and writes a manifest and installation record. [`scripts/creator.py`](https://github.com/yuxuan6426/portable-skill-creator/blob/main/scripts/creator.py#L195)

Choose a new destination outside the source. Count both generated records separately.


## upgrade · Protect recipient edits

Use a disposable installation to compare a different skill, a changed manifest and a normal upgrade. Identify the copy retained after rollback.

```sh
python tools/reuse.py show upgrade
```

An upgrade checks identity and installed files before changing the recipient copy. [`scripts/creator.py`](https://github.com/yuxuan6426/portable-skill-creator/blob/main/scripts/creator.py#L218)

Mismatched names are refused. New records detect manifest edits. Rollback retains a rolled-back copy.


## evidence · Document recipient evidence

Design an observation for the public-page example. Separate browser access, sign-in rights and actual content verification.

```sh
python tools/reuse.py show evidence
```

Structure, same-device relocation, clean systems and separate devices need distinct evidence. [`references/en/acceptance.md`](https://github.com/yuxuan6426/portable-skill-creator/blob/main/references/en/acceptance.md#L3)

Record the final URL, title, verifiable fact and observation time. Leave untested account and device access unknown.

## Scope and maintenance

Use synthetic inputs and fresh folders. Preserve installations, configuration and unresolved events. Manifest review cannot inspect your project files. Check the files, runtime and actual task on the target host. WorkBuddy, clean systems and separate devices remain unverified.

Keep the 47 listed files separate from repository tooling. Test relocation and paired modules, then refresh the website examples from the same export.

Original code and docs use MIT. The toolkit is the project’s AI concept illustration. External runtimes retain their own licenses.
