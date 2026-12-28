# 更新日志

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
