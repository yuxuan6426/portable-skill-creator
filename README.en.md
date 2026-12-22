# Portable Skill Creator

[简体中文](README.md) · [Product tour](https://yuxuan6426.github.io/portable-skill-creator/?lang=en) · [Quick start](#quick-start) · [Command reference](references/en/commands.md)

**Turn real task experience into bilingual agent skills with explicit dependencies, recipient setup and verifiable outcomes.**

![Conceptual illustration of a transferable workflow toolkit](docs/media/hero.png)

## Give your colleague a working skill

Turn a real task into a transferable skill. List the files to send, name the tools the recipient needs and verify the result with a representative input.

[Review a delivery.json](https://yuxuan6426.github.io/portable-skill-creator/?lang=en#review) · [Compare three examples](https://yuxuan6426.github.io/portable-skill-creator/?lang=en#trials) · [Validation scope](docs/validation.md) · [Offline guide](docs/agent.en.md)

**Try it before installing** · With Python 3.12, run `python -B tools/rehearse.py` from the repository root. It exports the creator and three examples in a temporary folder. Check that the comma stays inside the first field and the second count remains zero. If needed, prepare an interpreter as described below and use the returned executable. No installation into a host folder is required for rehearsal.

## See a delivery workflow

![Actual command-output replay: validation, conversion and CSV result](docs/media/demo.gif)

The original replay retains the October 2026 count of 12 tests. Actual execution on self-authored JSON input: structural validation → conversion → CSV output. The animation typesets captured stdout in order with adjusted hold times. View the [static result](docs/media/demo.png) or [text transcript](docs/demo.txt).

## Capabilities

| Stage | What it delivers |
|---|---|
| Capture | Agent-authored steps, dependencies, outcomes and recovery checkpoints |
| Audit | Source clues for paths, configuration, processes and platform requirements |
| Author | A compact router, language-specific modules, shared step IDs and contracts |
| Prepare | Real Python 3.12 detection and a pinned private runtime when needed |
| Distribute | Explicit file allowlists, installation hashes, conflict detection and rollback |
| Verify | Separate structural checks, observed task outcomes and supported combinations |

## Quick start

The initial target is **Windows 11 x64** with an agent that can read/write files and run commands. In PowerShell:

```powershell
git clone https://github.com/yuxuan6426/portable-skill-creator.git
cd portable-skill-creator
$setup = & .\scripts\bootstrap.ps1 -Prepare
$python = ($setup | ConvertFrom-Json).python
& $python scripts/creator.py verify .
& $python scripts/creator.py export . "$HOME/.codex/skills/portable-skill-creator"
```

The installation destination must be new. For existing installs follow the [update procedure](references/en/update.md). First-time preparation uses uv 0.13.6 and Python 3.12.14; bootstrap's `-Python` argument can reuse a working 3.12 interpreter. Use the returned executable path. Follow local authorization procedures where script execution is restricted.

In a fresh Codex conversation:

> Use $portable-skill-creator to capture this task, then produce a distributable bilingual skill.

For WorkBuddy, put the exported directory at `.codebuddy/skills/portable-skill-creator` in a project and follow the [recipient guide](references/en/workbuddy.md).

## How it works

```mermaid
flowchart TB
    A["Task + evidence"] --> B["One language / current phase"]
    B --> C["Agent: interpret and author"]
    C --> D["Python: record and check"]
    D --> E["Delivery allowlist"]
    E --> F["Recipient setup"]
    F --> G["Artifact verification"]
    H["Host tools / browser"] --> C
    I["PowerShell + pinned runtime"] --> F
```

Instructions guide interpretation and authoring. Python helpers perform repeatable recording, checking and export. The host supplies file, terminal and optional browser capabilities; recipients configure their own service credentials.

The entrypoint budget is 4 KiB; each language module is limited to 8 KiB. Read the current language and phase, loading browser or update guidance when needed.

## Three runnable examples

- [Note triage](examples/note-triage/SKILL.md): organize explicitly marked items.
- [JSON → CSV](examples/json-to-csv/SKILL.md): sample input, converter and runtime preparation.
- [Page evidence](examples/page-evidence/SKILL.md): record facts and sources through the host browser.

## Validation and support

```powershell
& $python -B -m unittest discover -s tests -v
& $python scripts/creator.py verify .
```

Twenty-four local behavioral tests cover Unicode paths, input constraints, delivery exclusions, language pairs, redaction, recovery, updates and rollback. The [validation record](docs/validation.md) distinguishes this publication run from previous independent Codex and Chrome checks.

Version **0.1.0-dev** has local Windows 11 / Codex evidence. WorkBuddy, clean systems, separate devices and other models await independent validation. Model interfaces remain provider-neutral; outcomes are assessed per tested combination. Inspection is heuristic, doctor checks presence, and verify checks structure. Validate actual services and artifacts for each task.

## Offline lookup and verification

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/reuse/cover-en-dark.svg">
  <img src="docs/reuse/cover-en-light.svg" width="100%" alt="Bilingual handoff and checks · 8 + 5 + 4   /   JSON → CSV">
</picture>

The rehearsal and offline lookup run in a repository checkout. Distribution copies the 47 listed files from [delivery.json](delivery.json) and writes two records. For the installed skill, open [SKILL.md](SKILL.md) and select one language and the current phase.

[agent.json](agent.json) · [llms.txt](llms.txt) · [llms-full.txt](llms-full.txt) · [Tasks and checks](docs/agent.en.md)

<details><summary>How to have an agent verify the handoff</summary>

> Use a checkout of https://github.com/yuxuan6426/portable-skill-creator. Read AGENTS.md, preserve local changes and run `python tools/reuse.py show rehearse` at the root. Run the rehearsal at the project root. Report each file count and the observed conversion. Separate host checks that remain pending. Cite the command and source lines. Identify anything unverified. Use synthetic inputs and fresh folders. Preserve installations, configuration and unresolved events.

Local lookup requires Python 3.12 and works offline.

```sh
python tools/reuse.py list
python tools/reuse.py show rehearse
python -B tools/rehearse.py
```

The three manifests list 8, 5 and 4 files. The first name contains a comma and the second count is zero. [Inspect source](https://github.com/yuxuan6426/portable-skill-creator/blob/main/tools/rehearse.py#L30)

</details>

## Documentation and contributions

Choose a language through [SKILL.md](SKILL.md). See [runtime sources](assets/sources.md) and [media provenance](docs/media/README.md). Issues and PRs with environment versions, reproduction steps and sanitized evidence are welcome.

Original code and documentation use the [MIT License](LICENSE). Downloaded runtimes retain their own licenses; the media page identifies the conceptual illustration and its usage.
