# v0.19.1 验证记录

验证日期：2026-12-29。本版修复 v0.19.0 实机验收发现的问题，重点为达量自动换页在默认 L2 配置下无法实际归档。验证在隔离工作树、临时数据库/会话及真实桌面只读检查中进行。

| 范围 | 本版结果 |
|---|---|
| 根因复现 | 实机子测试体会话默认 `l2_enabled=true`、已保存策略60%→50%/每1轮/lru/keep2、预算8192；6个working页占用5690字节并自动 `armed=true`，下一轮触发时 `noop_reason=protected_pages`、`eligible_pages=0`、`evicted=[]`。根因为 L2 `RECENT` 保护覆盖预算内所有页，而策略单元测试隔离关闭了 L2。 |
| 换页修复 | `policy_tick` 仅排除 L2 `RECENT`，保留 `MIN_RESIDENT/COLD_RESTORE/MIGRATION_BACKOFF/TASK_DEPENDENCY/PINNED/core/outline` 与显式 `keep_recent`；默认 L2 回归实际归档后 `after<=target`、解除 armed、core/任务/最近页与全部原文保留；新页受 `MIN_RESIDENT` 阻挡时保持 armed，后续轮次重试成功；legacy threshold 同根因覆盖。 |
| 审计字段 | `protected_pages` 等于被排除 working 页总数；`recent_pages/policy_protected_pages/eligible_pages/protection_summary.by_reason` 与实际候选一致。 |
| fold 摘要 | 多字节中文与31项长标题/emoji 回归：里程碑摘要不超过240 UTF-8字节、每个折叠项有可见标题前缀、摘要公平压缩、无悬空分隔符/拆分码点；被折原文、版本和 links 完整。 |
| 元数据继承 | 更新省略的 title/summary/importance/tags/links/source 继承旧修订；显式空值清空；普通页与 outline 页、compact/fold/organize/restore 回归通过。 |
| recall/history/ingest | recall 输出区分 reaffirmed/newly admitted 且 hits 语义写入文档；history 元数据有界且哈希/字节数正确、read(version) 附当前 tier；ingest 小尾块合并/均衡重分并保持字符顺序、无损、不超 page_bytes（含多字节与随机回归）。 |
| 预览示例 | `examples/dashboard-preview.mjs` 用 DSH 0.3 真实内存会话生命周期启动；集成测试实际请求 `/`、`/client.js`、`/vctx/health`、`/vctx/dashboard` 与新建/切出会话，跨源写被拒绝，IPC 正常关闭退出码0且清理临时目录；其余示例基准/Python示例实跑成功。 |
| 工作台标签 | `client/workbench.js` 按 `tier` 映射核心页/工作页/归档页并用于块副标题、页面列表与检查器；`lib/client.js` 重建；渲染回归与 `check:client` 通过。 |
| Node / SDK 回归 | 宿主内嵌 Node 24.22.3：**356 通过，0 失败，0 取消，0 跳过**。 |
| Python 回归 | **301 通过，0 失败，0 跳过**。 |
| 文档与发布检查 | `npm run docs:build`、`npm run docs:check`、`npm run check:release` 通过（最终文件数量见生成索引）；发布说明同步 `0.19.1`。 |
| 环境检查 | 宿主内嵌 Node 24.22.3 运行 `scripts/doctor.mjs` 通过；依赖树为 DSH 0.3.0-rc.3/Cordis 4.2.1。正式主副本同步后仍建议用户完整重启宿主使新客户端生效。 |
| 实机覆盖边界 | 原始问题来自真实 DSH Desktop + 3个独立子测试会话；修复以真实数据同构的默认 L2 集成回归验证。未执行真实供应商付费调用；完整工作台像素截图受桌面遮挡限制，标签改动以真实渲染单元测试和 DOM 映射验证，未冒充已完成重启后的实机截图。 |
| 远端 CI / GitHub Release | 以推送与发布后的实际结果为准。 |

主要复验命令（Node 测试通过宿主内嵌 Node）：

```sh
npm run docs:build
npm run docs:check
npm run check:release
npm run check:client
npm run doctor
ELECTRON_RUN_AS_NODE=1 "$DSH_NODE_EXECUTABLE" --test tests/*.test.mjs
python -m unittest discover -s tests
```


## 历史发布验证记录（v0.19.0）

验证日期：2026-12-28。修复 DSH 0.3 兼容并新增两阶段自动换页。宿主 Node/SDK回归354通过、Python291通过；后续实机验收发现默认L2下换页不生效等问题，已在 v0.19.1 修复并补默认L2回归。

## 历史发布验证记录（v0.18.2）

验证日期：2026-11-02。本版重写文档并增加文档维护工具，没有修改插件运行时业务行为。验证使用临时会话/数据库，不覆盖正式数据。

| 范围 | 本版结果 |
|---|---|
| Node / SDK完整回归 | 354通过，0失败，0跳过；包含新增AST覆盖边界用例 |
| Python完整回归 | 279通过，0失败，0跳过 |
| 文档覆盖 | 生产代码、内部方法、嵌套回调、lambda、测试、脚本、配置、维护契约、图片与构建产物均进入清单；精确数量见生成索引及coverage.json |
| 生成一致性 | docs:check重算AST、签名、返回/异常/调用、文件哈希和人工说明后比较输出 |
| 声明边界测试 | 私有方法、访问器、解构默认值、嵌套返回隔离、同一行回调唯一定位、Python异步/lambda以及禁止导入业务文件 |
| 版本与本地链接 | package/lock根/lock.packages[""]/pyproject/README/CHANGELOG同步0.18.2，本地Markdown路径检查通过 |
| 客户端产物 | check:client通过；UI源与产物没有行为修改 |
| 环境 | Node22.19.0、Python3.12.14、锁定宿主SDK可用，doctor未修改正式库 |
| 论文参考 | 10篇论文使用arXiv一手页面核对标题、作者、引用版本与设计关联；未将论文效果写成本插件结果 |
| 发行包 | npm pack生成并核对清单，包含完整生成参考页及浏览器产物，不携带数据库、会话或本机配置；源码链接固定到发行标签 |
| 真实供应商质量、费用与缓存收益 | 本版未执行 |
| 正式宿主重启验收 | 本版未执行；同步文件与重启激活分别看待 |

Node首轮在默认受限环境未全通过，完整354项结果来自普通本机权限下复验；无跳过。回归包含临时本机HTTP、Git仓库和Windows junction。远端CI和发行包以实际发布检查为准，不用本地结果冒充远端结果。

```sh
npm run docs:build
npm run docs:check
npm run check:release
npm run check:client
npm run doctor
npm test
python -m unittest discover -s tests -v
```

## 上一版界面验证记录

以下为v0.18.1的历史证据，不代表本版重新执行界面验收。

验证日期：2026-10-31。验证使用临时数据，不覆盖正式数据库或用户会话。

| 范围 | 状态 |
|---|---|
| 完整 Node / SDK 回归 | 351通过，0失败，0跳过；包含历史阅读投影、重复标题、未知大小列表与低占用窗口切换回归 |
| 完整 Python 回归 | 279通过，0失败，0跳过 |
| 客户端构建一致性 | 通过，换行差异归一化，支持 Windows/Linux 检查 |
| 版本及文档链接 | 通过，package/lock/pyproject/README/CHANGELOG 均为0.18.1 |
| 环境检查 | Node 22.19.0、Python 3.12.14、宿主SDK可用；未修改正式数据库 |
| 发行包 | npm安装包生成并检查清单；包含历史阅读投影与构建后的客户端，不携带数据库或本机配置 |
| 远端 CI | 见对应发布提交的 GitHub Actions；不以本地结果替代远端结果 |
| UI 截图 | Edge 浏览器连接检查浅色/深色、默认展开与完整窗口、27项密集页面、翻页、列表、正文阅读、设置页与原生模态窄屏抽屉 |
| 真实供应商调用、质量和费用 | 未执行；本地字节不换算供应商收益 |
| 正式宿主重启后界面验收 | 未执行；源码同步不等于正式激活 |

执行命令：

```sh
npm run check:client
npm run check:release
npm run doctor
npm test
python -m unittest discover -s tests -v
node skills/dsh-context-control/scripts/verify.mjs --repo <仓库绝对路径> --profile package
```

截图使用真实 SDK Surface、合成内容和临时 SQLite，经 Edge 浏览器连接生成并人工查看，未调用供应商。完整 Node 用例需要临时本机 HTTP、Git 仓库与 Windows junction 权限；被环境禁止的执行不作为通过结果。默认沙箱中的 localhost 限制已通过普通本机权限复验，无跳过用例。
