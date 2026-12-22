# portable-skill-creator · 检索与复用

[English](agent.en.md) · [README](../README.md) · [Pages](https://yuxuan6426.github.io/portable-skill-creator/) · [JSON](../agent.json)

样例来自 0.1.0-dev 的 GitHub 源码，在 Windows 11 x64 和 Python 3.12.14 下做了同机重定位。网页示例使用导出副本得到的结果。

在仓库根目录运行以下命令。检索只读取任务元数据和选中的文件，不执行示例中的命令。 Python 3.12

```sh
python tools/reuse.py list
python tools/reuse.py search rehearse
python tools/reuse.py show rehearse
```

成功时返回一行 JSON，退出码 0。空搜索结果有效。未知任务或空查询返回 2，文件缺失或来源变化返回 1。错误写入标准错误流。用 `source.path` 和 `source.line` 标注本地出处。

## rehearse · 在新目录试交付

在仓库根目录运行演练，报告三个案例的清单文件数和转换结果，分开标注仍待宿主验证的任务。

```sh
python tools/reuse.py show rehearse
```

导出创建器，再由副本导出三个独立案例并核对两行 CSV。 [`tools/rehearse.py`](https://github.com/yuxuan6426/portable-skill-creator/blob/main/tools/rehearse.py#L30)

三个案例依次为 8、5、4 份文件。首行名称含英文逗号，第二行计数为 0。

在根目录复核

```sh
python -B tools/rehearse.py
```


## scope · 确定交付目标

为一个想交给同事的流程写出最小验收条件，将实测与未知分开。

```sh
python tools/reuse.py show scope
```

先列真实输入、预期结果和接收方缺少的资源。 [`references/zh-CN/scope.md`](https://github.com/yuxuan6426/portable-skill-creator/blob/main/references/zh-CN/scope.md#L3)

输出能检查的结果、所需宿主和一个代表样例。


## record · 记录与恢复进度

用合成数据演示如何记录 unknown，再恢复检查点。说明为什么不能自动重发请求。

```sh
python tools/reuse.py show record
```

任务日志和检查点保留未确定和失败记录。 [`scripts/creator.py`](https://github.com/yuxuan6426/portable-skill-creator/blob/main/scripts/creator.py#L153)

先列出未决步骤与查证方法，事件中不放原始输出、密钥或私有链接。


## deps · 逐项处理依赖

比较 Python 转换和网页取证案例。列出各自依赖的类别、依据和到接收端后要做的检查。

```sh
python tools/reuse.py show deps
```

六类处理方式对应随包提供、重建、宿主提供、用户配置、输入和不支持。 [`assets/contracts.json`](https://github.com/yuxuan6426/portable-skill-creator/blob/main/assets/contracts.json#L16)

Python 归为 rebuild，浏览器归为 host。发现命令只说明本地存在。


## manifest · 检查清单和双语配对

区分清单上能查的错误和要读取本地文件才能查的错误，给出逐项修正办法。

```sh
python tools/reuse.py show manifest
```

清单至少有五个字段。两个语言目录中的模块按相对文件名一一配对。 [`scripts/creator.py`](https://github.com/yuxuan6426/portable-skill-creator/blob/main/scripts/creator.py#L51)

先检查必填字段、相对路径、两侧配对和依赖，再检查实际文件、大小、链接与步骤编号。


## export · 把技能放进新目录

说明导出路径约束，列出哪些文件进入交付目录。避免触碰已有安装。

```sh
python tools/reuse.py show export
```

导出前检查结构，只带清单中的文件，另写发布清单和安装指纹。 [`scripts/creator.py`](https://github.com/yuxuan6426/portable-skill-creator/blob/main/scripts/creator.py#L195)

目标应在源码外并且不存在。报告清单文件数时把两份记录另列。


## upgrade · 升级时保护本地改动

用临时安装演示不同技能、用户改写清单和正常升级三种结果。说明回滚后哪份文件留作检查。

```sh
python tools/reuse.py show upgrade
```

先核对技能身份和已有文件，冲突时保留接收端状态。 [`scripts/creator.py`](https://github.com/yuxuan6426/portable-skill-creator/blob/main/scripts/creator.py#L218)

名称不符时拒绝更新。新格式记录可识别清单修改。回滚后保留 rolled-back 副本。


## evidence · 给出接收端验收记录

为公开页面取证设计验收记录，说明浏览器连通、登录权限和结果验证的区别。

```sh
python tools/reuse.py show evidence
```

结构、同机重定位、干净系统和另一台设备需要各自的证据。 [`references/en/acceptance.md`](https://github.com/yuxuan6426/portable-skill-creator/blob/main/references/en/acceptance.md#L3)

记录最终网址、标题、可核对事实和时间。未测试的登录与异机能力保持未知。

## 使用范围与维护

只用合成输入和新目录，保留用户安装、配置与未决记录。 静态预检不读取你的项目文件。接收方仍需核验文件、运行时和实际任务。WorkBuddy、全新系统和另一台设备需要独立验证。

保持 47 份交付文件与仓库专用工具分离。运行测试、重定位和双语配对检查，网页清单与实际导出一起更新。

原创代码与文档采用 MIT。工具箱是项目的 AI 概念插画。下载的第三方运行时保留原许可。
