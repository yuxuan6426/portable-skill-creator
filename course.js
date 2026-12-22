window.COURSE = {
  "title": [
    "让同事也能跑通你的技能",
    "Give your colleague a working skill"
  ],
  "kicker": [
    "同机重定位演练",
    "HANDOFF REHEARSAL"
  ],
  "lead": [
    "把一次真实任务整理成可交付的技能。用文件清单圈定要带走的内容，写清接收方还需要的工具，再用原始样例检查结果。",
    "Turn a real task into a transferable skill. List the files to send, name the tools the recipient needs and verify the result with a representative input."
  ],
  "heading": [
    "按交付问题找命令",
    "Find the right command"
  ],
  "search": [
    "查清单、依赖、冲突、证据或回滚。每个任务都给出源码位置、核对目标和可复制的问题。",
    "Search for manifests, dependencies, conflicts, evidence or rollback. Each task points to the implementation and a check you can repeat."
  ],
  "placeholder": [
    "输入“升级”、verify 或 unknown",
    "Try upgrade, verify or unknown"
  ],
  "sourceTitle": [
    "哪些结论能带走？",
    "What the evidence covers"
  ],
  "source": [
    "样例来自 0.1.0-dev 的 GitHub 源码，在 Windows 11 x64 和 Python 3.12.14 下做了同机重定位。网页示例使用导出副本得到的结果。",
    "The examples come from the 0.1.0-dev source. The rehearsal used a fresh folder on the same Windows 11 x64 machine with Python 3.12.14. The site displays those exported records."
  ],
  "rights": [
    "原创代码与文档采用 MIT。工具箱是项目的 AI 概念插画。下载的第三方运行时保留原许可。",
    "Original code and docs use MIT. The toolkit is the project’s AI concept illustration. External runtimes retain their own licenses."
  ],
  "limits": [
    "静态预检不读取你的项目文件。接收方仍需核验文件、运行时和实际任务。WorkBuddy、全新系统和另一台设备需要独立验证。",
    "Manifest review cannot inspect your project files. Check the files, runtime and actual task on the target host. WorkBuddy, clean systems and separate devices remain unverified."
  ],
  "guard": [
    "只用合成输入和新目录，保留用户安装、配置与未决记录。",
    "Use synthetic inputs and fresh folders. Preserve installations, configuration and unresolved events."
  ],
  "name": "Portable Skill Creator",
  "repo": "https://github.com/yuxuan6426/portable-skill-creator",
  "drill": false,
  "first": "rehearse",
  "runtime": "Python 3.12",
  "docs": [
    "https://github.com/yuxuan6426/portable-skill-creator/blob/main/README.md",
    "https://github.com/yuxuan6426/portable-skill-creator/blob/main/README.en.md"
  ],
  "maintain": "https://github.com/yuxuan6426/portable-skill-creator/blob/main/AGENTS.md",
  "assets": [
    [
      "agent.json",
      "./agent.json"
    ],
    [
      "llms.txt",
      "./llms.txt"
    ],
    [
      "llms-full.txt",
      "./llms-full.txt"
    ]
  ]
};
window.PRODUCT_DATA = {
  "version": 1,
  "python": "3.12.14",
  "scope": "same_device_relocation",
  "creatorFiles": 47,
  "cases": {
    "json-to-csv": {
      "manifest": {
        "schema_version": 1,
        "name": "json-to-csv",
        "version": "0.1.0-dev",
        "files": [
          "LICENSE",
          "SKILL.md",
          "assets/runtime.json",
          "examples/input.json",
          "references/en/task.md",
          "references/zh-CN/task.md",
          "scripts/bootstrap.ps1",
          "scripts/convert.py"
        ],
        "requirements": [
          {
            "id": "python",
            "kind": "rebuild",
            "handling": "Run scripts/bootstrap.ps1 -Prepare. This stdlib-only sample needs no pip dependencies.",
            "probe": {
              "type": "command",
              "name": "python"
            }
          }
        ]
      },
      "verified": "structure_only",
      "fileCount": 8,
      "task": "checked_local_csv",
      "input": [
        {
          "name": "中文, item",
          "count": 2
        },
        {
          "name": "second",
          "count": 0
        }
      ],
      "output": "name,count\r\n\"中文, item\",2\r\nsecond,0\r\n"
    },
    "note-triage": {
      "manifest": {
        "schema_version": 1,
        "name": "note-triage",
        "version": "0.1.0-dev",
        "files": [
          "LICENSE",
          "SKILL.md",
          "examples/input.txt",
          "references/en/task.md",
          "references/zh-CN/task.md"
        ],
        "requirements": []
      },
      "verified": "structure_only",
      "fileCount": 5,
      "task": "requires_host_observation",
      "input": [
        "TODO: review file",
        "DONE: save source",
        "BLOCKED: missing login",
        "check tomorrow"
      ]
    },
    "page-evidence": {
      "manifest": {
        "schema_version": 1,
        "name": "page-evidence",
        "version": "0.1.0-dev",
        "files": [
          "LICENSE",
          "SKILL.md",
          "references/en/task.md",
          "references/zh-CN/task.md"
        ],
        "requirements": [
          {
            "id": "browser",
            "kind": "host",
            "handling": "Use the recipient host browser connector; verify actual page access"
          }
        ]
      },
      "verified": "structure_only",
      "fileCount": 4,
      "task": "requires_host_observation"
    }
  }
};
