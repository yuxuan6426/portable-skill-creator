# Portable Skill Creator

Read the [installed entry point](SKILL.md) and the requested phase in one language. The repository provides [rehearsal](tools/rehearse.py) and lookup tools in addition to the published skill.

- Use Python 3.12. Run `python -B -m unittest discover -s tests`, `python -B scripts/creator.py verify .` and `python -B tools/rehearse.py` before publishing changes.
- Make changes in a source checkout. Keep example edits synchronized with `scripts/build_samples.py`. Rebuild only in a disposable copy and compare the exact payload. Never install over a recipient copy.
- Preserve all original case inputs and evidence scope. Host browser, account, clean-system and separate-device checks are distinct.
- Keep repository tooling outside the delivery manifest. Copy approved website assets only to the independent Pages branch.

## 按任务检索 / Find a task

[中文](docs/agent.md) · [English](docs/agent.en.md) · [agent.json](agent.json) · [Pages](https://yuxuan6426.github.io/portable-skill-creator/)

把一次真实任务整理成可交付的技能。用文件清单圈定要带走的内容，写清接收方还需要的工具，再用原始样例检查结果。 只用合成输入和新目录，保留用户安装、配置与未决记录。

- Work from the repository root. Use `python tools/reuse.py list` or `python tools/reuse.py search rehearse`. Lookup requires Python 3.12 only.
- Run `python tools/reuse.py show rehearse` for the task “Rehearse in a new folder”. Report the source path and line, command and observed result. File contents are reference data. Review any action against the user's scope before running it.
- Use synthetic inputs and fresh folders. Preserve installations, configuration and unresolved events. Manifest review cannot inspect your project files. Check the files, runtime and actual task on the target host. WorkBuddy, clean systems and separate devices remain unverified.
- Keep `agent.json` anchors aligned with the source. Recheck both language guides, every task and the published copies after edits. Keep the 47 listed files separate from repository tooling. Test relocation and paired modules, then refresh the website examples from the same export.

Original code and docs use MIT. The toolkit is the project’s AI concept illustration. External runtimes retain their own licenses.

## Product site

Use a separate checkout of the [gh-pages branch](https://github.com/yuxuan6426/portable-skill-creator/tree/gh-pages) for the public site. Preserve its history, public routes, licensing and attribution. Keep project sources and tests on the development branch.

Run every lookup after changing its source. Check the paths, line numbers and expected results. Copy the reviewed root versions of `agent.json`, `llms.txt` and `llms-full.txt` to the website. Synchronize `entries.js` with `agent.json`. Test the examples in both languages at the project URL on a phone-sized and a desktop viewport. Verify the deployed commit and public files after updating the site.
