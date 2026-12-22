window.ENTRIES = [
  {
    "id": "rehearse",
    "title": "在新目录试交付",
    "en": "Rehearse in a new folder",
    "path": "tools/rehearse.py",
    "anchor": "def rehearse(work):",
    "tags": [
      "交付",
      "演练",
      "导出",
      "重定位",
      "csv",
      "relocation",
      "rehearsal"
    ],
    "evidence": [
      "导出创建器，再由副本导出三个独立案例并核对两行 CSV。",
      "The exported creator builds three separate examples and checks both CSV records."
    ],
    "request": [
      "在仓库根目录运行演练，报告三个案例的清单文件数和转换结果，分开标注仍待宿主验证的任务。",
      "Run the rehearsal at the project root. Report each file count and the observed conversion. Separate host checks that remain pending."
    ],
    "expected": [
      "三个案例依次为 8、5、4 份文件。首行名称含英文逗号，第二行计数为 0。",
      "The three manifests list 8, 5 and 4 files. The first name contains a comma and the second count is zero."
    ],
    "command": "python -B tools/rehearse.py",
    "url": "https://github.com/yuxuan6426/portable-skill-creator/blob/main/tools/rehearse.py#L30",
    "lookup": "python tools/reuse.py show rehearse"
  },
  {
    "id": "scope",
    "title": "确定交付目标",
    "en": "Define the handoff",
    "path": "references/zh-CN/scope.md",
    "anchor": "SCOPE-1",
    "tags": [
      "目标",
      "准备",
      "用户",
      "scope",
      "input"
    ],
    "evidence": [
      "先列真实输入、预期结果和接收方缺少的资源。",
      "Start with real inputs, expected outcomes and missing recipient resources."
    ],
    "request": [
      "为一个想交给同事的流程写出最小验收条件，将实测与未知分开。",
      "Write minimum acceptance criteria for a colleague. Separate observations and unknowns."
    ],
    "expected": [
      "输出能检查的结果、所需宿主和一个代表样例。",
      "Specify a checkable result, host capabilities and one representative example."
    ],
    "url": "https://github.com/yuxuan6426/portable-skill-creator/blob/main/references/zh-CN/scope.md#L3",
    "lookup": "python tools/reuse.py show scope",
    "command": "python tools/reuse.py show scope"
  },
  {
    "id": "record",
    "title": "记录与恢复进度",
    "en": "Record and resume",
    "path": "scripts/creator.py",
    "anchor": "def session(args):",
    "tags": [
      "会话",
      "事件",
      "中断",
      "恢复",
      "unknown",
      "checkpoint",
      "session"
    ],
    "evidence": [
      "任务日志和检查点保留未确定和失败记录。",
      "Task logs and checkpoints retain uncertain and failed events."
    ],
    "request": [
      "用合成数据演示如何记录 unknown，再恢复检查点。说明为什么不能自动重发请求。",
      "Demonstrate an unknown event and a resume using dummy data. Explain why the action cannot be assumed safe to repeat."
    ],
    "expected": [
      "先列出未决步骤与查证方法，事件中不放原始输出、密钥或私有链接。",
      "Show outstanding steps and how to verify them. Keep raw output, keys and private URLs out of the event."
    ],
    "url": "https://github.com/yuxuan6426/portable-skill-creator/blob/main/scripts/creator.py#L153",
    "lookup": "python tools/reuse.py show record",
    "command": "python tools/reuse.py show record"
  },
  {
    "id": "deps",
    "title": "逐项处理依赖",
    "en": "Classify dependencies",
    "path": "assets/contracts.json",
    "anchor": "\"kinds\": [",
    "tags": [
      "依赖",
      "环境",
      "分类",
      "requirements",
      "host",
      "bundle"
    ],
    "evidence": [
      "六类处理方式对应随包提供、重建、宿主提供、用户配置、输入和不支持。",
      "Each dependency is bundled, rebuilt, provided by a host, configured, supplied as input, or unsupported."
    ],
    "request": [
      "比较 Python 转换和网页取证案例。列出各自依赖的类别、依据和到接收端后要做的检查。",
      "Compare the converter and browser example. Classify dependencies, cite evidence and define recipient checks."
    ],
    "expected": [
      "Python 归为 rebuild，浏览器归为 host。发现命令只说明本地存在。",
      "Python is rebuilt. The browser belongs to the host. Command discovery confirms local presence only."
    ],
    "url": "https://github.com/yuxuan6426/portable-skill-creator/blob/main/assets/contracts.json#L16",
    "lookup": "python tools/reuse.py show deps",
    "command": "python tools/reuse.py show deps"
  },
  {
    "id": "manifest",
    "title": "检查清单和双语配对",
    "en": "Check files and both languages",
    "path": "scripts/creator.py",
    "anchor": "def manifest_errors(m):",
    "tags": [
      "清单",
      "双语",
      "delivery.json",
      "verify",
      "bilingual",
      "语言"
    ],
    "evidence": [
      "清单至少有五个字段。两个语言目录中的模块按相对文件名一一配对。",
      "Five fields are required. Relative module names must pair in both directions."
    ],
    "request": [
      "区分清单上能查的错误和要读取本地文件才能查的错误，给出逐项修正办法。",
      "Separate errors visible in the manifest from checks needing real files and suggest corrections."
    ],
    "expected": [
      "先检查必填字段、相对路径、两侧配对和依赖，再检查实际文件、大小、链接与步骤编号。",
      "Check fields, paths, pairs and dependencies, then actual files, size limits, links and step IDs."
    ],
    "url": "https://github.com/yuxuan6426/portable-skill-creator/blob/main/scripts/creator.py#L51",
    "lookup": "python tools/reuse.py show manifest",
    "command": "python tools/reuse.py show manifest"
  },
  {
    "id": "export",
    "title": "把技能放进新目录",
    "en": "Export a clean folder",
    "path": "scripts/creator.py",
    "anchor": "def export(root,dest):",
    "tags": [
      "导出",
      "分发",
      "清单",
      "安装",
      "export",
      "installed.json"
    ],
    "evidence": [
      "导出前检查结构，只带清单中的文件，另写发布清单和安装指纹。",
      "Export verifies structure, copies listed files and writes a manifest and installation record."
    ],
    "request": [
      "说明导出路径约束，列出哪些文件进入交付目录。避免触碰已有安装。",
      "Explain export path requirements and list exactly what the new directory receives. Preserve existing installations."
    ],
    "expected": [
      "目标应在源码外并且不存在。报告清单文件数时把两份记录另列。",
      "Choose a new destination outside the source. Count both generated records separately."
    ],
    "url": "https://github.com/yuxuan6426/portable-skill-creator/blob/main/scripts/creator.py#L195",
    "lookup": "python tools/reuse.py show export",
    "command": "python tools/reuse.py show export"
  },
  {
    "id": "upgrade",
    "title": "升级时保护本地改动",
    "en": "Protect recipient edits",
    "path": "scripts/creator.py",
    "anchor": "def upgrade(source,target):",
    "tags": [
      "回滚",
      "升级",
      "安装",
      "配置",
      "update",
      "conflict",
      "rollback"
    ],
    "evidence": [
      "先核对技能身份和已有文件，冲突时保留接收端状态。",
      "An upgrade checks identity and installed files before changing the recipient copy."
    ],
    "request": [
      "用临时安装演示不同技能、用户改写清单和正常升级三种结果。说明回滚后哪份文件留作检查。",
      "Use a disposable installation to compare a different skill, a changed manifest and a normal upgrade. Identify the copy retained after rollback."
    ],
    "expected": [
      "名称不符时拒绝更新。新格式记录可识别清单修改。回滚后保留 rolled-back 副本。",
      "Mismatched names are refused. New records detect manifest edits. Rollback retains a rolled-back copy."
    ],
    "url": "https://github.com/yuxuan6426/portable-skill-creator/blob/main/scripts/creator.py#L218",
    "lookup": "python tools/reuse.py show upgrade",
    "command": "python tools/reuse.py show upgrade"
  },
  {
    "id": "evidence",
    "title": "给出接收端验收记录",
    "en": "Document recipient evidence",
    "path": "references/en/acceptance.md",
    "anchor": "TEST-1",
    "tags": [
      "验证",
      "接收端",
      "跨机",
      "WorkBuddy",
      "acceptance",
      "browser"
    ],
    "evidence": [
      "结构、同机重定位、干净系统和另一台设备需要各自的证据。",
      "Structure, same-device relocation, clean systems and separate devices need distinct evidence."
    ],
    "request": [
      "为公开页面取证设计验收记录，说明浏览器连通、登录权限和结果验证的区别。",
      "Design an observation for the public-page example. Separate browser access, sign-in rights and actual content verification."
    ],
    "expected": [
      "记录最终网址、标题、可核对事实和时间。未测试的登录与异机能力保持未知。",
      "Record the final URL, title, verifiable fact and observation time. Leave untested account and device access unknown."
    ],
    "url": "https://github.com/yuxuan6426/portable-skill-creator/blob/main/references/en/acceptance.md#L3",
    "lookup": "python tools/reuse.py show evidence",
    "command": "python tools/reuse.py show evidence"
  }
];
