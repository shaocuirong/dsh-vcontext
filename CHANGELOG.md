# 更新日志

## [0.20.0] - 2026-12-29

### 新增与修复（实际上下文原文可读）

- **保留捕获请求的完整脱敏原文**：每个主会话 AgentLoop 请求捕获时生成 UUID `capture_id`，在插件进程闭包内按需保存请求页与工具定义的完整原文快照；默认只在内存中 LRU 保留最近最多32份捕获、总预算约64 MiB，单份超大捕获仍保留最新一份；不写入 SQLite、工作台列表、日志或磁盘，重启后旧快照不可读。`dashboard.live_context` 不含原文，只带 `originals_available` 等元数据。
- **新增同源本机原文分页接口** `GET /vctx/request-page?session=&capture=&page=&offset=&limit=`：必须同时匹配会话、UUID 捕获标识、请求页或工具定义标识；严格校验来源、方法、重复/未知参数、offset/limit，每次最多32768个 Unicode 码点，支持任意分页边界、越界空页和 LRU 命中刷新；缺失/被逐出/跨会话或不支持页返回404，非法参数400，不泄露正文。凭据/授权/请求头/重放封套在捕获与原文提取时统一剔除。
- **请求预览预算公平且工具定义独立**：实际上下文各请求页与“工具定义”平均分享32768码点预览预算，每页至少可见非空开头；每页另带最多120码点可读 `excerpt`，工作台瓦片不再只显示字节。工具定义独立为 `tool_page` 与“工具定义”分类，不混入历史/工具结果页也不重复计字节。
- **工作台查看完整原文**：点击实际请求页后先显示有界预览并异步读取完整脱敏原文，通过“上一段/下一段”分页浏览；切页、切换实际/虚拟上下文会清空读取状态并防止过期响应覆盖。快照不可用、已被内存逐出、读取失败或旧捕获无标识时回退有界预览并明确显示原因，不冒充完整原文。“实际注入”展示捕获时请求载荷并注明捕获不等于成功交付。
- **实际上下文变化对比**：以最近成功请求为基准；同内容哈希直接报告一致，基准不存在该页报告“新收入”，内容变更时两侧按需分页读取完整原文，pretty-print JSON 后生成按行增删片段并标明行数；无基准、基准/当前原文不可用、读取失败或超长（单侧最多200000字符/256页、展示最多200行且单行最多2000字符）均明确提示/截断，不虚构差异。虚拟上下文原有按版本/哈希对比语义不变。
- **安全与隐私边界**：完整原文只存在内存，不进入 dashboard、虚拟页库、归档、日志或模型上下文；实际上下文读取仍为宿主本机同源只读。内存保留不等同于永久历史；如需保留更久应另存显式来源或插件页，并自行承担凭据/敏感信息审核。

### 验证

- 宿主内嵌 Node 24.22.3：Node/SDK 回归 **377 通过**（新增21项：预览公平与完整脱敏原文/工具定义、闭包LRU/逐出/跨会话/分页、`request-page` 路由同源与错误边界、UI 完整读取/分页/回退/差异等），0失败、0跳过。
- Python 3.12：**301 通过**，0失败、0跳过（本次未改Python内核）。
- 客户端重建与产物检查、文档生成与检查、发布元数据检查、宿主Node下doctor通过；详见 [验证记录](docs/VALIDATION.md)。

### 升级说明

- 从 v0.19.1 升级为次版本新增功能；无数据库结构变更，沿用现有页面数据库。
- 更新代码后必须**完整退出并重新打开** Harness，新的 Node 适配层与 `lib/client.js` 才会生效；重启后第一次新的主会话模型请求起才会捕获完整原文，旧进程内存中的请求不会回填。若看到“原文快照超出内存保留/不可用”，表示该捕获已被更新的请求逐出或来自不支持完整原文的旧进程，界面会回退为有界预览。

## [0.19.1] - 2026-12-29

### 修复

- **达量自动换页不再被 L2 近期保护完全拦截**：`policy_tick`（含既有 `manual/turns/threshold/either` 模式）现在忽略 L2 的 `RECENT` 原因，改由策略自身的 `keep_recent` 保留近期工作页；`TASK_DEPENDENCY`、core/`PINNED`、outline、`MIN_RESIDENT`、`COLD_RESTORE`、`MIGRATION_BACKOFF` 仍生效，L2 `auto_tick` 自身仍保护 `RECENT`。默认开启 L2 时，武装后的真实用户轮次可实际将工作页降为可恢复归档，直到达到目标或只剩受保护页。
- 修正策略结果的保护审计：`protected_pages` 统计实际被排除的 working 页总数，新增 `recent_pages`、`policy_protected_pages`、`eligible_pages`、`protection_summary`（含按原因计数与重叠数），不再把仅 `keep_recent` 的数量误报为全部受保护页。
- **`fold` 里程碑摘要不再截断丢失折叠项**：在 240 UTF-8 字节内公平压缩，优先保留每个折叠项可见标题并尽量保留各项摘要；仅连接完整项，无悬空分隔符，不拆多字节字符，原文与 `links` 保持完整。
- **更新页时省略可选的元数据会继承旧修订**：`title/summary/importance/tags/links/source` 未传入时保留，显式空串、`[]` 或 `0` 才清空/覆盖；新建页默认值不变，tier/outline 沿用原规则。依赖旧版“省略即重置”的调用方应显式传入空值。
- `recall` 的 `admitted` 逐项增加 `previous_tier/tier/already_resident/newly_admitted/status`，顶层增加 `newly_admitted` 与 `reaffirmed`，明确区分新晋升与已驻留确认；hits 仍对返回命中递增并写入文档。
- `history` 每项补充有界的 `title/summary/source`、`tags/links/importance`、`content_bytes/content_hash` 与截断标记；`read(version=N)` 附带当前 `tier` 与当前读取形状一致；`ingest` 合并或均衡重分过小尾块，避免几字节碎片页且保持字符顺序与页上限。
- **开发预览恢复可用**：`examples/dashboard-preview.mjs` 从已删除的 `SessionStore/@deepseek-ai/dsh-session` 迁移到 DSH 0.3 的 `SessionStore`、`SessionDataService/ArraySessionData` 与 `checkSessionLog` 真实内存生命周期；新增 `tests/examples.test.mjs` 实际启动预览、校验页面与 `/vctx` 接口并验证正常关闭。
- **工作台按驻留层标注插件页**：虚拟上下文目录中的块与内容检查器将 core 显示为“核心页”、working 显示为“工作页”、archive 显示为“归档页”，避免把可检索但未驻留的归档页误认为正在注入；历史归档与项目资源标签不变。

### 验证

- 宿主内嵌 Node 24.22.3：Node/SDK 回归 **356 通过**（新增工作台层标签与预览集成回归），0 失败、0 跳过。
- Python 3.12：**301 通过**（新增默认开启 L2 的武装→守护→重试归档、fold 多字节公平摘要、元数据继承、recall/history/ingest 回归），0 失败、0 跳过。
- 客户端重建/产物检查、文档生成/覆盖检查、发布元数据检查与宿主 Node 下的 doctor 均通过；详见 [验证记录](docs/VALIDATION.md)。

### 升级说明

- 本版为 DSH 0.3 兼容线补丁，不新增数据库迁移、不修改已保存策略或本机配置。更新后需完整退出并重新打开 Harness，使 Node 适配层/客户端产物重新加载；已有数据库在备份后沿用。

## [0.19.0] - 2026-12-28

### 功能

- 新增 `threshold_then_turns`（阈值后按轮次）工作页策略，并设为**尚无保存策略**命名空间的默认：工作页快照占用达到 `threshold_pct=63%` 时只进入待替换（`armed`）并清零计数，不立即归档；之后每 `every_n=1` 个新的真实用户轮次，按 `strategy=value` 将 `working` 页降级为可恢复的 `archive`，直到 `after <= target_pct=50%`（`target` 为预算的整数百分比）或没有可归档页；保留最近 `keep_recent=3` 页、core、受保护页与原文。
- 达到目标即解除 `armed`；仍高于目标时保持待替换、轮次清零，并在下个 N 轮重试。`replacement_state` 增量增加并持久化会话级 `armed`，与 `last_turn/turns/runs/last_result` 跨重启延续；结果审计 `armed/armed_before/reason/noop_reason`。
- 设置面板增加“阈值后按轮次”选项与说明；原有 `manual/turns/threshold/either` 语义保持兼容，已有持久化策略不被迁移改写。

### 修复

- 修复 DSH 0.3.0-rc.3 加载失败：`Session` 值导出迁移至 `@deepseek-ai/dsh-session-store`，detached 预览改用 `checkSessionLog` + `ArraySessionData` + `Session.fromData(..., { mode: 'restore' })`，仍先验证候选投影与真实会话等价；不等价返回 `preview_projection_unavailable`，缺能力返回 `preview_capability_unavailable`。
- 冷会话读取从已删除的 `sessions.prepare(id, {...})` 迁移到 `SessionStore.prepare(data, { mode: 'restore' })`；投影读取优先 `getProjections` 并保留旧回退；测试夹具全部改用真实 DSH 0.3 生命周期与数据类型。
- `package.json` 增加 `engines.dsh: ^0.3.0-rc.3`、对齐 `engines.node >=24.22.3` 与运行时实际 peer；隔离开发依赖升级到 DSH `0.3.0-rc.3`、Cordis `4.2.1`、`dsh-context 0.100.0`，新增 `dsh-session-store`、`dsh-session-data` 与测试用 `dsh-tool-registry-ptc`。
- CI（`.github/workflows/test.yml`）与 `scripts/doctor.mjs` 对齐 Node 24.22.3；`doctor` 报告并校验 DSH 0.3 运行时依赖版本，旧 Node 或错误 DSH 线将失败。

### 升级与兼容性

- **不兼容变化**：本版仅支持 DSH 0.3 系列（验证基线 `0.3.0-rc.3`）与 Node 24.22.3+，不再支持 DSH 0.2。升级前完整退出 Harness（含托盘）并备份数据库/profile；旧数据库通过增量列迁移，不覆盖已有页面、原文与保存策略。
- **验证**：宿主内嵌 Node 24.22.3 下 Node/SDK 回归 354 通过、Python 3.12 回归 291 通过，均 0 失败、0 跳过；客户端构建检查、文档覆盖/生成检查与发布元数据检查通过。未执行真实供应商付费调用和正式 profile 重启验收，详见 [验证记录](docs/VALIDATION.md)。

## [0.18.2] - 2026-11-02

### 文档与维护

- 重写阅读入口，增加从零理解设计、模块调用链、逐目录逐文件和逐方法参考，覆盖内部方法、嵌套回调、测试、脚本、配置和构建产物。
- 补齐模型操作、HTTP路径与字段、Node/Python协议、配置默认值、数据对象、版本和来源边界。
- 增加10篇一手论文的版本化参考，逐项对应实现位置与采纳差异，区分研究结论和本项目验证。
- 增加Acorn/Python AST文档生成与覆盖检查，人工中文职责和源码事实分开维护，CI检查文档是否陈旧。

### 升级与验证

运行时API、数据库和本机配置没有迁移要求；使用v0.18.2源码或安装包替换插件，完整退出并重启宿主。开发者执行npm ci后可运行docs:build/docs:check。当前验证结果见 [验证记录](docs/VALIDATION.md)。

## [0.18.1] - 2026-10-31

### 界面修复

- 工作台继承宿主深浅色，移除重复的内部侧栏，压缩标题和统计区留白；宿主入口明确命名为“上下文工作台”。
- 矩形图按实际容器宽高布局，小块按可用尺寸隐藏次要文字；来源序号和摘录帮助区分重复工具标题，完整标识收进详情。
- 实际窗口默认展开已用部分，用独立容量条保留已用与剩余比例；可切回完整窗口，避免低占用时分类挤成细条。
- 页面列表改为可读的行列表，大小未知条目仍可选择；检查器增加分段进度，保持固定版本和真实偏移。
- 修复容器查询导致固定抽屉定位在容器内的问题，窄屏使用原生模态抽屉，支持关闭和 Escape。
- 历史归档预览按消息分段显示正文，使用独立的阅读偏移；原始归档、模型恢复接口和数据库内容保持原样。

### 升级与验证

升级前完整退出 Harness（含托盘），更新插件后重启；无需修改数据库或本机参数。验证范围和截图见 [验证记录](docs/VALIDATION.md) 与 [界面说明](docs/guides/UI.md)。

## [0.18.0] - 2026-10-30

### 功能

- 重写客户端：圆角单画布、页级展开、内容检查器、窄屏抽屉与底部变化摘要；实际/虚拟上下文共用交互。
- 统一展示插件页、归档来源和已登记项目资源，支持固定版本阅读、历史版本与有证据的表示/变化状态。
- 发布统一会话访问层与上下文控制层：目录和版本、依赖失效、写仲裁、提交对账、有界恢复、容量准入、显式阶段摘要与有限自适应策略。
- 参数设置集中管理预算、水位和策略；构建检查验证前端源码与产物一致。

### 修复

- 步骤边界恢复等待已开始的后台内核事务结束，再重新验证来源，避免恢复计划被误记为 `BUSY` 失败；取消后仍不执行恢复。

### 清理与兼容性

- 删除旧 Python HTML 看板、示例及 `vcontext-dashboard` 命令；核心 `dashboard` 数据 API 保留。
- 删除旧版本架构/方案/节点文档与过期图片，重写 README、安装、架构、API 和验证说明。
- 包名与插件标识保持 `dsh-virtual-context`；保留已有数据库、宿主历史、本机配置与已保存策略。
- 控制层使用增量扩展，升级前完整退出宿主并备份；旧内核不能混用已升级数据库。

### 升级与验证

升级步骤见 [安装与升级](docs/INSTALL.md)，当前验证范围见 [验证记录](docs/VALIDATION.md)。离线 SDK、截图和供应商质量/费用分别验收。

历史更新说明已归入 [GitHub Releases](https://github.com/shaocuirong/dsh-vcontext/releases) 及对应 Git 标签。
