# dsh-vcontext

**DeepSeek Harness 的虚拟上下文管理插件。** 保留可恢复原文，维护来源、版本和活动状态，按预算选择原文、引用或摘要，并通过圆角空间画布查看上下文。

当前版本：**[v0.20.0](https://github.com/shaocuirong/dsh-vcontext/releases/tag/v0.20.0)** · [安装与升级](docs/INSTALL.md) · [使用说明](docs/guides/USAGE.zh-CN.md) · [API](docs/guides/API.md) · [更新日志](CHANGELOG.md)

![上下文工作台](docs/images/workbench-virtual.png)

## 这一版包含什么

- **v0.20.0 实际上下文原文可读**：实际请求页与独立“工具定义”页可查看完整脱敏原文并分页浏览，不再只显示字节或开头节选；有界预览公平分配、瓦片显示可读摘录；实际与虚拟请求页支持“实际注入”和基于完整原文的按行“变化对比”。完整原文仅在内存保留最近捕获，逐出/失败时明确回退预览并说明原因。
- **v0.19.1 修复**：达量换页忽略 L2 `RECENT` 并保留其余保护，默认开启 L2 也能按轮次实际归档；修正保护计数与 `fold` 关键索引摘要；更新页省略元数据时继承旧值；`recall`/`history` 审计更清晰；`npm run preview:dashboard` 恢复可用；工作台明确区分核心页、工作页与归档页。
- **DSH 0.3 兼容修复**：迁移 detached 会话预览、冷会话读取与投影接口到 DSH 0.3.0-rc.3；隔离开发/验证依赖升级到 0.3.0-rc.3、Cordis 4.2.1，修复旧 `Session` 值导入与 `Session.fromRestore` 被删除导致的加载失败。 CI 与 `doctor` 同步采用 Node 24.22.3，并校验 DSH 0.3 运行时依赖版本。
- **阈值后按轮次自动换页**：尚无保存策略的命名空间默认采用 `threshold_then_turns`：工作页快照占用达到 **63%** 时只进入待替换（armed），此后每 **1** 个新的真实用户轮次按 value 策略归档到 **50%** 或受保护边界，保留最近 **3** 页、core、受保护页与原文；已有保存策略保持不变。
- **完整中文开发文档**：从零设计说明、每个目录/文件/方法参考、接口与数据定义，以及10篇论文的采纳点和差异；提供自动覆盖检查。
- **上下文工作台**：跟随宿主深浅色、紧凑顶部导航、页级矩形图与可读列表、右侧内容检查器；窄容器中使用模态抽屉。
- **实际与虚拟上下文**：实际请求与已登记来源分别查看；实际请求页读取完整脱敏原文、按需分页并支持基线差异，虚拟页支持固定版本原文、摘要与历史版本；两者分别标注新收入/内容变更或未知。
- **会话访问层**：统一活跃与冷会话读取、观察租约、取消与宿主写入口，读取不会隐式激活历史 Agent。
- **上下文控制层**：统一目录、来源版本、依赖失效、保护依据、调度仲裁与提交对账；保留原文和恢复入口。
- **有界恢复与准入**：固定引用解析、分页读取、每步恢复额度和可用计量下的发送前容量检查。
- **显式阶段摘要**：来源证明、候选、独立语义评审和版本校验后的激活；摘要不代表测试通过。
- **独立参数设置**：聊天工作预算、在线容量、水位、目录开关与自适应策略；展示偏好在当前浏览器保存。

历史归档、页面存储与工具结果外置可离线运行；宿主会话摘要会使用 Harness 配置的模型。插件不承诺供应商费用、缓存命中率或回答质量的固定收益。

## 安装

要求 Node.js 24.22.3+、Python 3.10+ 与 DSH 0.3 系列宿主；本版以 DSH 0.3.0-rc.3 随附 SDK 和内嵌 Node 24.22.3 回归。运行代码使用 DSH 0.3 的 `dsh-session-store`、`dsh-session-data` 会话接口，不再支持 0.2 系列。

推荐从 [Release](https://github.com/shaocuirong/dsh-vcontext/releases/tag/v0.20.0) 下载安装包；也可使用固定版本源码：

```powershell
git clone --branch v0.20.0 https://github.com/shaocuirong/dsh-vcontext.git
cd dsh-vcontext
dsh plugin --profile desktop add "link:$((Get-Location).Path)"
```

在该 profile 的 `dsh.profile.bundles` 中启用 `dsh-virtual-context`，保留其他配置。升级前完整退出 Harness（包括托盘），备份数据库和本机 profile，再更新插件并重启。详见 [安装与升级](docs/INSTALL.md)。

默认数据库位于 `~/.dsh/dsh-vcontext/context.db`；设置 `DSH_HOME` 后相对于该目录。安装包名与插件标识仍为 `dsh-virtual-context`。

## 使用

在输入框旁打开“上下文”，然后选择工作台的三个入口：

| 入口 | 用途 |
|---|---|
| 上下文 | 实际/虚拟空间、分类展开、页面内容、来源与版本 |
| 变化与调度 | 操作回执、历史归档、工具结果恢复、来源笔记、活动任务与资源快照 |
| 设置 | 调度、预算、容量、水位、工作页策略与展示偏好 |

点击方块查看内容，不会自动把原文换入模型请求。颜色表示已观察的表示方式，变化标签与颜色独立；没有证据的状态显示未知。

## 开发

```sh
npm ci --ignore-scripts
npm run build:client
npm run check:client
npm run check:release
npm run doctor
npm test
python -m unittest discover -s tests -v
npm run preview:dashboard
```

前端源码位于 `client/`，构建产物为 `lib/client.js`；React 使用宿主实例。隔离预览使用真实 SDK Surface、合成内容与临时 SQLite，没有供应商调用。截图和本地测试不等于正式宿主或真实供应商验收。

## 范围与兼容性

- **0.20.x 是 DSH 0.3 兼容线**：需要 `^0.3.0-rc.3` 与 Node 24.22.3+，不能加载到旧 0.2 宿主；正式 profile 部署和重启验收不在本次代码仓库验证范围内。
- 单用户本地插件；目录只覆盖已登记来源及有界扫描范围，不自动索引整个工作区。
- 宿主估算 tokens、请求 JSON 字节、来源字节与供应商用量分别计量。
- 固定来源仍可恢复；来源过期影响当前适用性，不删除历史原文。
- 数据库包含增量扩展与版本校验，不能用旧内核直接操作已升级数据库；回退应使用完整备份。
- **0.18.0 移除旧 Python HTML 报表、`vcontext-dashboard` 命令、旧版方案/节点文档及过期截图。** 使用新的工作台和 `npm run preview:dashboard`；核心 `dashboard` 数据操作保留。
- 真实请求页与持久历史页尚无完整映射。实际请求完整原文仅在本进程内存保留最近捕获（默认最多32份/约64 MiB），不写数据库或磁盘，重启或逐出后回退有界预览；虚拟上下文页缺少旧正文时仍只显示版本变化，不生成虚构的文本差异。

## 文档

[从零理解设计](docs/DESIGN.md) · [不写代码也能读懂的读本](docs/READER-GUIDE.md) · [每个目录、文件与方法](docs/reference/README.md) · [方法总索引](docs/reference/SYMBOLS.md) · [论文参考与代码对应](docs/REFERENCES.md)

[架构](docs/ARCHITECTURE.md) · [界面](docs/guides/UI.md) · [当前验证记录](docs/VALIDATION.md) · [文档索引](docs/README.md) · [贡献说明](CONTRIBUTING.md)

接口分为 [模型API](docs/guides/API.md)、[HTTP](docs/interfaces/HTTP.md)、[进程协议](docs/interfaces/PROTOCOL.md)、[配置](docs/interfaces/CONFIGURATION.md) 与 [数据定义](docs/interfaces/DATA.md)。逐文件参考包含内部方法、回调和测试辅助函数，由源码AST与人工中文说明组合，执行 `npm run docs:check` 可核对覆盖。

维护契约保存在 [Session Access skill](skills/dsh-session-access/SKILL.md) 与 [上下文控制 skill](skills/dsh-context-control/SKILL.md)。旧版本记录可从 [GitHub Releases](https://github.com/shaocuirong/dsh-vcontext/releases) 或对应 Git 标签查看。

MIT License，见 [LICENSE](LICENSE)。
