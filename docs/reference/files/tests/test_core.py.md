# `tests/test_core.py`

> 本页由源码结构与人工中文说明组合生成；修改说明请编辑 scripts/document-notes.mjs，再运行 npm run docs:build。

[全部目录](../../README.md) · [方法总索引](../../SYMBOLS.md) · [固定版本源码](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/test_core.py)

## 这个文件解决什么问题

回归测试：core。对应模块的职责是：页存储内核与总分发器。管理不可变修订、core/working/archive 驻留、稳定提示词前缀、容量适配和事务，并将任务、资源、配额等操作转给专门的状态类。 下方列出测试场景与所有辅助声明；fixture 是合成环境，不是生产会话。

相关设计研究：[R1](../../../REFERENCES.md#r1)、[R10](../../../REFERENCES.md#r10)。链接解释采纳点和差异，不代表此文件完整复现论文或继承其效果结论。

这里的私有辅助方法和回调同样纳入清点；出现在本页不等于模型或 HTTP 调用者拥有调用权限。

## 依赖与阅读顺序

- `import concurrent.futures`
- `import hashlib`
- `import json`
- `import math`
- `import os`
- `from pathlib import Path`
- `import sqlite3`
- `import subprocess`
- `import sys`
- `import tempfile`
- `import unittest`
- `from vcontext import ContextStore, ContextError`
- `from vcontext.embedding import LexicalEmbedder`
- `from vcontext.scheduler import choose_executor`
- `from vcontext.core import _fold_summary`
- `import re`
- `from vcontext.embedding import normalize`

## 声明与方法

本文件共 101 个声明。签名保留默认值；返回和异常是静态提取的直接路径，不是运行时类型推断。异步函数返回 Promise，生成器的 yield 不等于普通返回；类的继承方法请沿继承关系阅读。

- [`SemanticFixture`](test_core.py.md#s-18-0-22-100)（18 行）
- [`SemanticFixture.encode`](test_core.py.md#s-21-4-22-100)（21 行）
- [`CoreTests`](test_core.py.md#s-25-0-207-61)（25 行）
- [`CoreTests.setUp`](test_core.py.md#s-26-4-29-60)（26 行）
- [`CoreTests.tearDown`](test_core.py.md#s-31-4-33-27)（31 行）
- [`CoreTests.write`](test_core.py.md#s-35-4-36-57)（35 行）
- [`CoreTests.test_eviction_preserves_full_content_and_recall`](test_core.py.md#s-38-4-46-63)（38 行）
- [`CoreTests.test_pinned_pages_survive_pressure`](test_core.py.md#s-48-4-57-63)（48 行）
- [`CoreTests.test_impossible_admission_is_atomic`](test_core.py.md#s-59-4-68-82)（59 行）
- [`CoreTests.test_failed_write_creates_no_orphans`](test_core.py.md#s-70-4-74-93)（70 行）
- [`CoreTests.test_scope_isolation_in_all_read_paths`](test_core.py.md#s-76-4-85-62)（76 行）
- [`CoreTests.test_scope_isolation_in_all_read_paths.lambda@82`](test_core.py.md#s-82-27-82-51)（82 行）
- [`CoreTests.test_scope_isolation_in_all_read_paths.lambda@82`](test_core.py.md#s-82-52-82-79)（82 行）
- [`CoreTests.test_scope_isolation_in_all_read_paths.lambda@83`](test_core.py.md#s-83-27-83-54)（83 行）
- [`CoreTests.test_scope_isolation_in_all_read_paths.lambda@83`](test_core.py.md#s-83-55-83-88)（83 行）
- [`CoreTests.test_scope_isolation_in_all_read_paths.lambda@84`](test_core.py.md#s-84-27-84-67)（84 行）
- [`CoreTests.test_optimistic_revisions_and_compaction`](test_core.py.md#s-87-4-94-53)（87 行）
- [`CoreTests.test_restart_and_checkpoint_restore`](test_core.py.md#s-96-4-109-80)（96 行）
- [`CoreTests.test_restore_over_budget_rolls_back`](test_core.py.md#s-111-4-119-56)（111 行）
- [`CoreTests.test_ingest_is_lossless_and_bounded`](test_core.py.md#s-121-4-126-65)（121 行）
- [`CoreTests.test_semantic_provider_and_model_fence`](test_core.py.md#s-128-4-135-45)（128 行）
- [`CoreTests.test_graph_organization_is_versioned`](test_core.py.md#s-137-4-144-54)（137 行）
- [`CoreTests.test_stable_render_and_injection_as_data`](test_core.py.md#s-146-4-154-74)（146 行）
- [`CoreTests.test_concurrent_writers_detect_stale_version`](test_core.py.md#s-156-4-167-53)（156 行）
- [`CoreTests.test_concurrent_writers_detect_stale_version.update`](test_core.py.md#s-158-8-163-49)（158 行）
- [`CoreTests.test_schema_version_fence`](test_core.py.md#s-169-4-171-75)（169 行）
- [`CoreTests.test_invalid_inputs`](test_core.py.md#s-173-4-178-84)（173 行）
- [`CoreTests.test_actual_custom_tokenizer_budget`](test_core.py.md#s-180-4-186-65)（180 行）
- [`CoreTests.test_actual_custom_tokenizer_budget.lambda@182`](test_core.py.md#s-182-59-182-75)（182 行）
- [`CoreTests.test_task_preparation_uses_selected_page_locality`](test_core.py.md#s-188-4-195-58)（188 行）
- [`CoreTests.test_page_updates_invalidate_executor_cache_keys`](test_core.py.md#s-197-4-202-83)（197 行）
- [`CoreTests.test_bad_placement_rolls_back_task_admission`](test_core.py.md#s-204-4-207-61)（204 行）
- [`SchedulerTests`](test_core.py.md#s-210-0-223-76)（210 行）
- [`SchedulerTests.nodes`](test_core.py.md#s-211-4-213-75)（211 行）
- [`SchedulerTests.test_idle_capacity_and_congestion_tradeoff`](test_core.py.md#s-215-4-217-92)（215 行）
- [`SchedulerTests.test_invalid_metrics`](test_core.py.md#s-219-4-223-76)（219 行）
- [`CliTests`](test_core.py.md#s-226-0-237-61)（226 行）
- [`CliTests.test_cli_roundtrip_and_invalid_json`](test_core.py.md#s-227-4-237-61)（227 行）
- [`PrefixTests`](test_core.py.md#s-240-0-326-28)（240 行）
- [`PrefixTests.setUp`](test_core.py.md#s-243-4-248-67)（243 行）
- [`PrefixTests.tearDown`](test_core.py.md#s-250-4-252-27)（250 行）
- [`PrefixTests.test_prefix_is_byte_stable_while_working_pages_churn`](test_core.py.md#s-254-4-261-64)（254 行）
- [`PrefixTests.test_working_change_invalidates_only_the_tail`](test_core.py.md#s-263-4-270-102)（263 行）
- [`PrefixTests.test_core_edit_breaks_the_prefix`](test_core.py.md#s-272-4-277-72)（272 行）
- [`PrefixTests.test_snapshot_reuses_an_unchanged_generation`](test_core.py.md#s-279-4-295-37)（279 行）
- [`PrefixTests.test_resident_cost_never_exceeds_the_budget`](test_core.py.md#s-297-4-300-72)（297 行）
- [`PrefixTests.test_schema_1_database_migrates_in_place`](test_core.py.md#s-302-4-326-28)（302 行）
- [`ServiceTests`](test_core.py.md#s-329-0-376-52)（329 行）
- [`ServiceTests.setUp`](test_core.py.md#s-332-4-339-25)（332 行）
- [`ServiceTests.tearDown`](test_core.py.md#s-341-4-344-27)（341 行）
- [`ServiceTests.request`](test_core.py.md#s-346-4-353-57)（346 行）
- [`ServiceTests.test_multiplexes_scopes_and_survives_bad_requests`](test_core.py.md#s-355-4-366-71)（355 行）
- [`ServiceTests.test_cached_render_is_invalidated_by_another_writer`](test_core.py.md#s-368-4-376-52)（368 行）
- [`DashboardTests`](test_core.py.md#s-379-0-441-63)（379 行）
- [`DashboardTests.setUp`](test_core.py.md#s-382-4-391-25)（382 行）
- [`DashboardTests.tearDown`](test_core.py.md#s-393-4-395-27)（393 行）
- [`DashboardTests.test_dashboard_reports_composition_and_residency`](test_core.py.md#s-397-4-420-38)（397 行）
- [`DashboardTests.test_ledger_pairs_each_move_with_its_rewrite`](test_core.py.md#s-422-4-428-34)（422 行）
- [`DashboardTests.test_restore_records_a_content_rewrite_without_a_tier_change`](test_core.py.md#s-430-4-441-63)（430 行）
- [`OutlineTests`](test_core.py.md#s-444-0-553-60)（444 行）
- [`OutlineTests.setUp`](test_core.py.md#s-447-4-450-64)（447 行）
- [`OutlineTests.tearDown`](test_core.py.md#s-452-4-454-27)（452 行）
- [`OutlineTests.add`](test_core.py.md#s-456-4-459-55)（456 行）
- [`OutlineTests.test_outline_row_carries_the_index_not_the_body`](test_core.py.md#s-461-4-469-92)（461 行）
- [`OutlineTests.test_appending_an_outline_entry_never_moves_the_prefix`](test_core.py.md#s-471-4-481-75)（471 行）
- [`OutlineTests.test_outline_survives_budget_pressure`](test_core.py.md#s-483-4-491-87)（483 行）
- [`OutlineTests.test_outline_limit_requires_folding`](test_core.py.md#s-493-4-501-87)（493 行）
- [`OutlineTests.test_fold_compresses_the_oldest_and_keeps_their_bodies`](test_core.py.md#s-503-4-519-65)（503 行）
- [`OutlineTests.test_outline_entries_are_pinned_and_reversible`](test_core.py.md#s-521-4-530-62)（521 行）
- [`OutlineTests.test_outline_rejects_a_body_only_index_line`](test_core.py.md#s-532-4-540-104)（532 行）
- [`OutlineTests.test_new_pages_append_in_creation_order`](test_core.py.md#s-542-4-546-58)（542 行）
- [`OutlineTests.test_dashboard_shows_the_outline_segment`](test_core.py.md#s-548-4-553-60)（548 行）
- [`UsageTests`](test_core.py.md#s-556-0-592-33)（556 行）
- [`UsageTests.setUp`](test_core.py.md#s-559-4-563-65)（559 行）
- [`UsageTests.tearDown`](test_core.py.md#s-565-4-567-27)（565 行）
- [`UsageTests.test_disjoint_counts_and_the_hit_ratio`](test_core.py.md#s-569-4-576-62)（569 行）
- [`UsageTests.test_accounting_never_invalidates_the_prefix`](test_core.py.md#s-578-4-584-75)（578 行）
- [`UsageTests.test_usage_validation`](test_core.py.md#s-586-4-592-33)（586 行）
- [`SessionSwitchTests`](test_core.py.md#s-595-0-634-55)（595 行）
- [`SessionSwitchTests.setUp`](test_core.py.md#s-598-4-602-65)（598 行）
- [`SessionSwitchTests.tearDown`](test_core.py.md#s-604-4-606-27)（604 行）
- [`SessionSwitchTests.test_default_is_off_and_unconfigured`](test_core.py.md#s-608-4-611-45)（608 行）
- [`SessionSwitchTests.test_switch_is_per_session_and_not_content`](test_core.py.md#s-613-4-625-58)（613 行）
- [`SessionSwitchTests.test_params_persist_and_inputs_are_validated`](test_core.py.md#s-627-4-634-55)（627 行）
- [`FoldSummaryRegressionTests`](test_core.py.md#s-638-0-701-54)（638 行）
- [`FoldSummaryRegressionTests.test_milestone_summary_is_bounded_fair_and_keeps_originals_and_links`](test_core.py.md#s-641-4-675-29)（641 行）
- [`FoldSummaryRegressionTests.test_fold_summary_keeps_every_title_visible_at_multibyte_boundaries`](test_core.py.md#s-677-4-701-54)（677 行）
- [`WriteMetadataInheritanceTests`](test_core.py.md#s-704-0-802-59)（704 行）
- [`WriteMetadataInheritanceTests.setUp`](test_core.py.md#s-707-4-710-65)（707 行）
- [`WriteMetadataInheritanceTests.tearDown`](test_core.py.md#s-712-4-714-27)（712 行）
- [`WriteMetadataInheritanceTests.test_update_inherits_omitted_metadata_and_explicit_empty_values_clear`](test_core.py.md#s-716-4-777-62)（716 行）
- [`WriteMetadataInheritanceTests.test_outline_update_inherits_metadata_and_keeps_validation_and_tier_rules`](test_core.py.md#s-779-4-802-59)（779 行）
- [`RecallSemanticsTests`](test_core.py.md#s-805-0-851-57)（805 行）
- [`RecallSemanticsTests.setUp`](test_core.py.md#s-808-4-811-67)（808 行）
- [`RecallSemanticsTests.tearDown`](test_core.py.md#s-813-4-815-27)（813 行）
- [`RecallSemanticsTests.test_recall_distinguishes_reaffirmed_residents_from_new_admissions`](test_core.py.md#s-817-4-851-57)（817 行）
- [`RevisionAuditAndIngestTests`](test_core.py.md#s-854-0-954-91)（854 行）
- [`RevisionAuditAndIngestTests.setUp`](test_core.py.md#s-857-4-860-66)（857 行）
- [`RevisionAuditAndIngestTests.tearDown`](test_core.py.md#s-862-4-864-27)（862 行）
- [`RevisionAuditAndIngestTests.test_history_exposes_bounded_metadata_and_read_version_includes_current_tier`](test_core.py.md#s-866-4-930-83)（866 行）
- [`RevisionAuditAndIngestTests.test_ingest_merges_or_rebalances_tiny_tail_losslessly_within_page_bytes`](test_core.py.md#s-932-4-954-91)（932 行）

<a id="s-18-0-22-100"></a>
### `SemanticFixture`

[源码 18–22 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/test_core.py#L18) · ClassDef

内部辅助声明 SemanticFixture，服务于本文件上方列出的测试场景。输入、返回和直接调用见下方；没有独立对外权限。

```python
SemanticFixture()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- 类定义；实例初始化与公开方法分别列在下方。

<a id="s-21-4-22-100"></a>
### `SemanticFixture.encode`

[源码 21–22 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/test_core.py#L21) · FunctionDef

将文本编码为检索向量或将响应编码为 UTF-8；以所在文件输入输出为准。

```python
encode(self, text)
```

**输入**

- `self` — `self`：当前 Python 实例；调用者不传。
- `text` — `text`：待处理文本。

**返回路径（源码直接表达式）**

- `[1,0,0] if any(t in text.lower() for t in ['car','automobile','汽车']) else [0,1,0]`

**直接调用**：`any`、`text.lower`。

<a id="s-25-0-207-61"></a>
### `CoreTests`

[源码 25–207 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/test_core.py#L25) · ClassDef · 继承 `unittest.TestCase`

内部辅助声明 CoreTests，服务于本文件上方列出的测试场景。输入、返回和直接调用见下方；没有独立对外权限。

```python
CoreTests()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- 类定义；实例初始化与公开方法分别列在下方。

<a id="s-26-4-29-60"></a>
### `CoreTests.setUp`

[源码 26–29 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/test_core.py#L26) · FunctionDef

内部辅助声明 setUp，服务于本文件上方列出的测试场景。输入、返回和直接调用见下方；没有独立对外权限。

```python
setUp(self)
```

**输入**

- `self` — `self`：当前 Python 实例；调用者不传。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`tempfile.TemporaryDirectory`、`Path`、`ContextStore`。

<a id="s-31-4-33-27"></a>
### `CoreTests.tearDown`

[源码 31–33 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/test_core.py#L31) · FunctionDef

内部辅助声明 tearDown，服务于本文件上方列出的测试场景。输入、返回和直接调用见下方；没有独立对外权限。

```python
tearDown(self)
```

**输入**

- `self` — `self`：当前 Python 实例；调用者不传。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`self.s.close`、`self.temp.cleanup`。

<a id="s-35-4-36-57"></a>
### `CoreTests.write`

[源码 35–36 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/test_core.py#L35) · FunctionDef

提交当前参数/页面的显式写入；具体字段见所在模块签名。

```python
write(self, text, **kwargs)
```

**输入**

- `self` — `self`：当前 Python 实例；调用者不传。
- `text` — `text`：待处理文本。
- `kwargs` — `kwargs`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `self.s.write(text, **kwargs)['page']['id']`

**直接调用**：`self.s.write`。

<a id="s-38-4-46-63"></a>
### `CoreTests.test_eviction_preserves_full_content_and_recall`

[源码 38–46 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/test_core.py#L38) · FunctionDef

验证 eviction preserves full content and recall 场景；输入与期望由该测试方法内的断言定义。

```python
test_eviction_preserves_full_content_and_recall(self)
```

**输入**

- `self` — `self`：当前 Python 实例；调用者不传。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`self.write`、`self.assertEqual`、`self.s.read`、`self.s.recall`、`self.assertLessEqual`。

<a id="s-48-4-57-63"></a>
### `CoreTests.test_pinned_pages_survive_pressure`

[源码 48–57 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/test_core.py#L48) · FunctionDef

验证 pinned pages survive pressure 场景；输入与期望由该测试方法内的断言定义。

```python
test_pinned_pages_survive_pressure(self)
```

**输入**

- `self` — `self`：当前 Python 实例；调用者不传。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`self.write`、`range`、`str`、`self.assertEqual`、`self.s.read`、`self.assertRaises`、`self.s.page_out`、`self.s.unpin`。

<a id="s-59-4-68-82"></a>
### `CoreTests.test_impossible_admission_is_atomic`

[源码 59–68 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/test_core.py#L59) · FunctionDef

验证 impossible admission is atomic 场景；输入与期望由该测试方法内的断言定义。

```python
test_impossible_admission_is_atomic(self)
```

**输入**

- `self` — `self`：当前 Python 实例；调用者不传。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`self.write`、`self.s.render`、`self.assertRaises`、`self.s.page_in`、`self.assertEqual`、`self.s.read`、`self.s.recall`。

<a id="s-70-4-74-93"></a>
### `CoreTests.test_failed_write_creates_no_orphans`

[源码 70–74 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/test_core.py#L70) · FunctionDef

验证 failed write creates no orphans 场景；输入与期望由该测试方法内的断言定义。

```python
test_failed_write_creates_no_orphans(self)
```

**输入**

- `self` — `self`：当前 Python 实例；调用者不传。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`self.assertRaises`、`self.write`、`self.assertEqual`、`self.s.status`、`self.s.db.execute('SELECT count(*) FROM revisions').fetchone`、`self.s.db.execute`。

<a id="s-76-4-85-62"></a>
### `CoreTests.test_scope_isolation_in_all_read_paths`

[源码 76–85 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/test_core.py#L76) · FunctionDef

验证 scope isolation in all read paths 场景；输入与期望由该测试方法内的断言定义。

```python
test_scope_isolation_in_all_read_paths(self)
```

**输入**

- `self` — `self`：当前 Python 实例；调用者不传。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`self.write`、`self.s.checkpoint`、`ContextStore`、`self.assertEqual`、`other.search`、`other.status`、`self.assertRaises`、`action`。

<a id="s-82-27-82-51"></a>
### `CoreTests.test_scope_isolation_in_all_read_paths.lambda@82`

[源码 82–82 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/test_core.py#L82) · Lambda

在当前声明内提供一个就地转换、排序或延迟动作。它没有独立公开接口，调用条件由包围它的声明决定；具体输入与返回表达式见下方。

```python
lambda@82()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `other.read(page)`

**直接调用**：`other.read`。

<a id="s-82-52-82-79"></a>
### `CoreTests.test_scope_isolation_in_all_read_paths.lambda@82`

[源码 82–82 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/test_core.py#L82) · Lambda

在当前声明内提供一个就地转换、排序或延迟动作。它没有独立公开接口，调用条件由包围它的声明决定；具体输入与返回表达式见下方。

```python
lambda@82()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `other.history(page)`

**直接调用**：`other.history`。

<a id="s-83-27-83-54"></a>
### `CoreTests.test_scope_isolation_in_all_read_paths.lambda@83`

[源码 83–83 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/test_core.py#L83) · Lambda

在当前声明内提供一个就地转换、排序或延迟动作。它没有独立公开接口，调用条件由包围它的声明决定；具体输入与返回表达式见下方。

```python
lambda@83()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `other.page_in(page)`

**直接调用**：`other.page_in`。

<a id="s-83-55-83-88"></a>
### `CoreTests.test_scope_isolation_in_all_read_paths.lambda@83`

[源码 83–83 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/test_core.py#L83) · Lambda

在当前声明内提供一个就地转换、排序或延迟动作。它没有独立公开接口，调用条件由包围它的声明决定；具体输入与返回表达式见下方。

```python
lambda@83()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `other.restore(checkpoint)`

**直接调用**：`other.restore`。

<a id="s-84-27-84-67"></a>
### `CoreTests.test_scope_isolation_in_all_read_paths.lambda@84`

[源码 84–84 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/test_core.py#L84) · Lambda

在当前声明内提供一个就地转换、排序或延迟动作。它没有独立公开接口，调用条件由包围它的声明决定；具体输入与返回表达式见下方。

```python
lambda@84()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `other.write('link',links=[page])`

**直接调用**：`other.write`。

<a id="s-87-4-94-53"></a>
### `CoreTests.test_optimistic_revisions_and_compaction`

[源码 87–94 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/test_core.py#L87) · FunctionDef

验证 optimistic revisions and compaction 场景；输入与期望由该测试方法内的断言定义。

```python
test_optimistic_revisions_and_compaction(self)
```

**输入**

- `self` — `self`：当前 Python 实例；调用者不传。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`self.write`、`self.s.compact`、`self.assertEqual`、`self.s.read`、`self.assertRaises`、`self.s.write`、`len`、`self.s.history`。

<a id="s-96-4-109-80"></a>
### `CoreTests.test_restart_and_checkpoint_restore`

[源码 96–109 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/test_core.py#L96) · FunctionDef

验证 restart and checkpoint restore 场景；输入与期望由该测试方法内的断言定义。

```python
test_restart_and_checkpoint_restore(self)
```

**输入**

- `self` — `self`：当前 Python 实例；调用者不传。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`self.write`、`self.s.checkpoint`、`self.s.write`、`self.s.close`、`ContextStore`、`self.assertEqual`、`self.s.read`、`self.s.restore`。

<a id="s-111-4-119-56"></a>
### `CoreTests.test_restore_over_budget_rolls_back`

[源码 111–119 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/test_core.py#L111) · FunctionDef

验证 restore over budget rolls back 场景；输入与期望由该测试方法内的断言定义。

```python
test_restore_over_budget_rolls_back(self)
```

**输入**

- `self` — `self`：当前 Python 实例；调用者不传。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`self.write`、`self.s.checkpoint`、`self.s.write`、`self.s.render`、`self.assertRaises`、`self.s.restore`、`self.assertEqual`、`self.s.read`。

<a id="s-121-4-126-65"></a>
### `CoreTests.test_ingest_is_lossless_and_bounded`

[源码 121–126 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/test_core.py#L121) · FunctionDef

验证 ingest is lossless and bounded 场景；输入与期望由该测试方法内的断言定义。

```python
test_ingest_is_lossless_and_bounded(self)
```

**输入**

- `self` — `self`：当前 Python 实例；调用者不传。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`self.s.ingest`、`self.s.read`、`self.assertEqual`、`''.join`、`self.assertTrue`、`all`、`len`、`c.encode`。

<a id="s-128-4-135-45"></a>
### `CoreTests.test_semantic_provider_and_model_fence`

[源码 128–135 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/test_core.py#L128) · FunctionDef

验证 semantic provider and model fence 场景；输入与期望由该测试方法内的断言定义。

```python
test_semantic_provider_and_model_fence(self)
```

**输入**

- `self` — `self`：当前 Python 实例；调用者不传。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`Path`、`ContextStore`、`SemanticFixture`、`store.write`、`self.assertEqual`、`store.recall`、`self.assertRaises`。

<a id="s-137-4-144-54"></a>
### `CoreTests.test_graph_organization_is_versioned`

[源码 137–144 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/test_core.py#L137) · FunctionDef

验证 graph organization is versioned 场景；输入与期望由该测试方法内的断言定义。

```python
test_graph_organization_is_versioned(self)
```

**输入**

- `self` — `self`：当前 Python 实例；调用者不传。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`self.write`、`self.s.organize`、`self.assertTrue`、`self.assertIn`、`self.s.read`、`self.assertEqual`。

<a id="s-146-4-154-74"></a>
### `CoreTests.test_stable_render_and_injection_as_data`

[源码 146–154 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/test_core.py#L146) · FunctionDef

验证 stable render and injection as data 场景；输入与期望由该测试方法内的断言定义。

```python
test_stable_render_and_injection_as_data(self)
```

**输入**

- `self` — `self`：当前 Python 实例；调用者不传。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`self.write`、`self.s.render`、`self.s.search`、`self.s.page_in`、`self.assertEqual`、`json.loads`。

<a id="s-156-4-167-53"></a>
### `CoreTests.test_concurrent_writers_detect_stale_version`

[源码 156–167 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/test_core.py#L156) · FunctionDef

验证 concurrent writers detect stale version 场景；输入与期望由该测试方法内的断言定义。

```python
test_concurrent_writers_detect_stale_version(self)
```

**输入**

- `self` — `self`：当前 Python 实例；调用者不传。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`self.write`、`concurrent.futures.ThreadPoolExecutor`、`list`、`pool.map`、`self.assertEqual`、`sorted`、`len`、`self.s.history`。

<a id="s-158-8-163-49"></a>
### `CoreTests.test_concurrent_writers_detect_stale_version.update`

[源码 158–163 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/test_core.py#L158) · FunctionDef

在所在内核流程中追加一个经过校验的页面链接或版本变化。

```python
update(text)
```

**输入**

- `text` — `text`：待处理文本。

**返回路径（源码直接表达式）**

- `True`
- `False`

静态可见返回形状（不含被调方法及展开字段的完整类型）：

- `bool`

**直接调用**：`ContextStore`、`store.write`。

<a id="s-169-4-171-75"></a>
### `CoreTests.test_schema_version_fence`

[源码 169–171 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/test_core.py#L169) · FunctionDef

验证 schema version fence 场景；输入与期望由该测试方法内的断言定义。

```python
test_schema_version_fence(self)
```

**输入**

- `self` — `self`：当前 Python 实例；调用者不传。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`self.s.db.execute`、`self.assertRaises`、`ContextStore`。

<a id="s-173-4-178-84"></a>
### `CoreTests.test_invalid_inputs`

[源码 173–178 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/test_core.py#L173) · FunctionDef

验证 invalid inputs 场景；输入与期望由该测试方法内的断言定义。

```python
test_invalid_inputs(self)
```

**输入**

- `self` — `self`：当前 Python 实例；调用者不传。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`dict`、`self.assertRaises`、`self.s.write`、`self.s.search`、`self.s.dispatch`。

<a id="s-180-4-186-65"></a>
### `CoreTests.test_actual_custom_tokenizer_budget`

[源码 180–186 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/test_core.py#L180) · FunctionDef

验证 actual custom tokenizer budget 场景；输入与期望由该测试方法内的断言定义。

```python
test_actual_custom_tokenizer_budget(self)
```

**输入**

- `self` — `self`：当前 Python 实例；调用者不传。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`Path`、`ContextStore`、`store.write`、`store.render`、`self.assertLessEqual`、`self.assertEqual`。

<a id="s-182-59-182-75"></a>
### `CoreTests.test_actual_custom_tokenizer_budget.lambda@182`

[源码 182–182 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/test_core.py#L182) · Lambda

在当前声明内提供一个就地转换、排序或延迟动作。它没有独立公开接口，调用条件由包围它的声明决定；具体输入与返回表达式见下方。

```python
lambda@182(t)
```

**输入**

- `t` — `t`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `len(t)`

**直接调用**：`len`。

<a id="s-188-4-195-58"></a>
### `CoreTests.test_task_preparation_uses_selected_page_locality`

[源码 188–195 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/test_core.py#L188) · FunctionDef

验证 task preparation uses selected page locality 场景；输入与期望由该测试方法内的断言定义。

```python
test_task_preparation_uses_selected_page_locality(self)
```

**输入**

- `self` — `self`：当前 Python 实例；调用者不传。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`self.write`、`dict`、`self.s.prepare_task`、`self.assertEqual`。

<a id="s-197-4-202-83"></a>
### `CoreTests.test_page_updates_invalidate_executor_cache_keys`

[源码 197–202 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/test_core.py#L197) · FunctionDef

验证 page updates invalidate executor cache keys 场景；输入与期望由该测试方法内的断言定义。

```python
test_page_updates_invalidate_executor_cache_keys(self)
```

**输入**

- `self` — `self`：当前 Python 实例；调用者不传。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`self.write`、`self.s.write`、`dict`、`self.s.prepare_task`、`self.assertGreater`。

<a id="s-204-4-207-61"></a>
### `CoreTests.test_bad_placement_rolls_back_task_admission`

[源码 204–207 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/test_core.py#L204) · FunctionDef

验证 bad placement rolls back task admission 场景；输入与期望由该测试方法内的断言定义。

```python
test_bad_placement_rolls_back_task_admission(self)
```

**输入**

- `self` — `self`：当前 Python 实例；调用者不传。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`self.write`、`self.assertRaises`、`self.s.prepare_task`、`self.assertEqual`、`self.s.read`。

<a id="s-210-0-223-76"></a>
### `SchedulerTests`

[源码 210–223 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/test_core.py#L210) · ClassDef · 继承 `unittest.TestCase`

内部辅助声明 SchedulerTests，服务于本文件上方列出的测试场景。输入、返回和直接调用见下方；没有独立对外权限。

```python
SchedulerTests()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- 类定义；实例初始化与公开方法分别列在下方。

<a id="s-211-4-213-75"></a>
### `SchedulerTests.nodes`

[源码 211–213 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/test_core.py#L211) · FunctionDef

内部辅助声明 nodes，服务于本文件上方列出的测试场景。输入、返回和直接调用见下方；没有独立对外权限。

```python
nodes(self)
```

**输入**

- `self` — `self`：当前 Python 实例；调用者不传。

**返回路径（源码直接表达式）**

- `[dict(id='holder',queue_ms=100,compute_ms=10,bytes_per_ms=10), dict(id='remote',queue_ms=0,compute_ms=10,bytes_per_ms=10)]`

静态可见返回形状（不含被调方法及展开字段的完整类型）：

- `列表`

**直接调用**：`dict`。

<a id="s-215-4-217-92"></a>
### `SchedulerTests.test_idle_capacity_and_congestion_tradeoff`

[源码 215–217 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/test_core.py#L215) · FunctionDef

验证 idle capacity and congestion tradeoff 场景；输入与期望由该测试方法内的断言定义。

```python
test_idle_capacity_and_congestion_tradeoff(self)
```

**输入**

- `self` — `self`：当前 Python 实例；调用者不传。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`self.assertEqual`、`choose_executor`、`self.nodes`。

<a id="s-219-4-223-76"></a>
### `SchedulerTests.test_invalid_metrics`

[源码 219–223 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/test_core.py#L219) · FunctionDef

验证 invalid metrics 场景；输入与期望由该测试方法内的断言定义。

```python
test_invalid_metrics(self)
```

**输入**

- `self` — `self`：当前 Python 实例；调用者不传。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`self.nodes`、`self.assertRaises`、`choose_executor`。

<a id="s-226-0-237-61"></a>
### `CliTests`

[源码 226–237 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/test_core.py#L226) · ClassDef · 继承 `unittest.TestCase`

内部辅助声明 CliTests，服务于本文件上方列出的测试场景。输入、返回和直接调用见下方；没有独立对外权限。

```python
CliTests()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- 类定义；实例初始化与公开方法分别列在下方。

<a id="s-227-4-237-61"></a>
### `CliTests.test_cli_roundtrip_and_invalid_json`

[源码 227–237 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/test_core.py#L227) · FunctionDef

验证 cli roundtrip and invalid json 场景；输入与期望由该测试方法内的断言定义。

```python
test_cli_roundtrip_and_invalid_json(self)
```

**输入**

- `self` — `self`：当前 Python 实例；调用者不传。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`tempfile.TemporaryDirectory`、`str`、`Path`、`subprocess.run`、`json.dumps`、`dict`、`self.assertEqual`、`json.loads`、`self.assertFalse`。

<a id="s-240-0-326-28"></a>
### `PrefixTests`

[源码 240–326 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/test_core.py#L240) · ClassDef · 继承 `unittest.TestCase`

内部辅助声明 PrefixTests，服务于本文件上方列出的测试场景。输入、返回和直接调用见下方；没有独立对外权限。

```python
PrefixTests()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- 类定义；实例初始化与公开方法分别列在下方。

<a id="s-243-4-248-67"></a>
### `PrefixTests.setUp`

[源码 243–248 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/test_core.py#L243) · FunctionDef

内部辅助声明 setUp，服务于本文件上方列出的测试场景。输入、返回和直接调用见下方；没有独立对外权限。

```python
setUp(self)
```

**输入**

- `self` — `self`：当前 Python 实例；调用者不传。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`tempfile.TemporaryDirectory`、`Path`、`ContextStore`、`self.s.write`。

<a id="s-250-4-252-27"></a>
### `PrefixTests.tearDown`

[源码 250–252 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/test_core.py#L250) · FunctionDef

内部辅助声明 tearDown，服务于本文件上方列出的测试场景。输入、返回和直接调用见下方；没有独立对外权限。

```python
tearDown(self)
```

**输入**

- `self` — `self`：当前 Python 实例；调用者不传。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`self.s.close`、`self.temp.cleanup`。

<a id="s-254-4-261-64"></a>
### `PrefixTests.test_prefix_is_byte_stable_while_working_pages_churn`

[源码 254–261 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/test_core.py#L254) · FunctionDef

验证 prefix is byte stable while working pages churn 场景；输入与期望由该测试方法内的断言定义。

```python
test_prefix_is_byte_stable_while_working_pages_churn(self)
```

**输入**

- `self` — `self`：当前 Python 实例；调用者不传。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`self.s.prefix`、`self.assertIn`、`range`、`self.s.write`、`self.s.snapshot`、`self.assertEqual`、`self.assertNotIn`。

<a id="s-263-4-270-102"></a>
### `PrefixTests.test_working_change_invalidates_only_the_tail`

[源码 263–270 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/test_core.py#L263) · FunctionDef

验证 working change invalidates only the tail 场景；输入与期望由该测试方法内的断言定义。

```python
test_working_change_invalidates_only_the_tail(self)
```

**输入**

- `self` — `self`：当前 Python 实例；调用者不传。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`self.s.render`、`self.s.write`、`self.s.snapshot`、`self.s.metrics`、`self.assertTrue`、`self.assertLess`、`self.assertEqual`、`len`、`self.s.prefix()['stable_prefix'].encode`、`self.s.prefix`。

<a id="s-272-4-277-72"></a>
### `PrefixTests.test_core_edit_breaks_the_prefix`

[源码 272–277 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/test_core.py#L272) · FunctionDef

验证 core edit breaks the prefix 场景；输入与期望由该测试方法内的断言定义。

```python
test_core_edit_breaks_the_prefix(self)
```

**输入**

- `self` — `self`：当前 Python 实例；调用者不传。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`self.s.render`、`self.s.write`、`self.s.snapshot`、`self.assertFalse`、`self.s.metrics`。

<a id="s-279-4-295-37"></a>
### `PrefixTests.test_snapshot_reuses_an_unchanged_generation`

[源码 279–295 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/test_core.py#L279) · FunctionDef

验证 snapshot reuses an unchanged generation 场景；输入与期望由该测试方法内的断言定义。

```python
test_snapshot_reuses_an_unchanged_generation(self)
```

**输入**

- `self` — `self`：当前 Python 实例；调用者不传。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`self.s.snapshot`、`self.assertTrue`、`self.assertIn`、`self.assertFalse`、`self.assertNotIn`、`self.assertEqual`、`self.assertLess`、`len`、`json.dumps`、`self.s.write`、`self.assertGreater`、`self.assertRaises`。

<a id="s-297-4-300-72"></a>
### `PrefixTests.test_resident_cost_never_exceeds_the_budget`

[源码 297–300 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/test_core.py#L297) · FunctionDef

验证 resident cost never exceeds the budget 场景；输入与期望由该测试方法内的断言定义。

```python
test_resident_cost_never_exceeds_the_budget(self)
```

**输入**

- `self` — `self`：当前 Python 实例；调用者不传。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`range`、`self.s.write`、`self.assertLessEqual`、`self.s.render`。

<a id="s-302-4-326-28"></a>
### `PrefixTests.test_schema_1_database_migrates_in_place`

[源码 302–326 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/test_core.py#L302) · FunctionDef

验证 schema 1 database migrates in place 场景；输入与期望由该测试方法内的断言定义。

```python
test_schema_1_database_migrates_in_place(self)
```

**输入**

- `self` — `self`：当前 Python 实例；调用者不传。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`self.s.write`、`self.s.close`、`sqlite3.connect`、`connection.execute`、`connection.commit`、`connection.close`、`ContextStore`、`self.assertEqual`、`reopened.read`、`self.assertIsNotNone`、`backup.execute("SELECT value FROM metadata WHERE key='schema'").fetchone`、`backup.execute`、`backup.execute('SELECT COUNT(*) FROM pages WHERE id=?', (page,)).fetchone`、`backup.close`、`reopened.snapshot`、`reopened.db.execute( "SELECT value FROM metadata WHERE key='schema'").fetchone`、`reopened.db.execute`、`reopened.dashboard`、`reopened.close`。

<a id="s-329-0-376-52"></a>
### `ServiceTests`

[源码 329–376 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/test_core.py#L329) · ClassDef · 继承 `unittest.TestCase`

内部辅助声明 ServiceTests，服务于本文件上方列出的测试场景。输入、返回和直接调用见下方；没有独立对外权限。

```python
ServiceTests()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- 类定义；实例初始化与公开方法分别列在下方。

<a id="s-332-4-339-25"></a>
### `ServiceTests.setUp`

[源码 332–339 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/test_core.py#L332) · FunctionDef

内部辅助声明 setUp，服务于本文件上方列出的测试场景。输入、返回和直接调用见下方；没有独立对外权限。

```python
setUp(self)
```

**输入**

- `self` — `self`：当前 Python 实例；调用者不传。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`tempfile.TemporaryDirectory`、`str`、`Path`、`subprocess.Popen`。

<a id="s-341-4-344-27"></a>
### `ServiceTests.tearDown`

[源码 341–344 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/test_core.py#L341) · FunctionDef

内部辅助声明 tearDown，服务于本文件上方列出的测试场景。输入、返回和直接调用见下方；没有独立对外权限。

```python
tearDown(self)
```

**输入**

- `self` — `self`：当前 Python 实例；调用者不传。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`self.process.kill`、`self.process.communicate`、`self.temp.cleanup`。

<a id="s-346-4-353-57"></a>
### `ServiceTests.request`

[源码 346–353 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/test_core.py#L346) · FunctionDef

内部辅助声明 request，服务于本文件上方列出的测试场景。输入、返回和直接调用见下方；没有独立对外权限。

```python
request(self, operation, arguments=None, scope='ns:alice')
```

**输入**

- `self` — `self`：当前 Python 实例；调用者不传。
- `operation` — `operation`：待执行操作名称。
- `arguments` — `arguments`：已经解析成对象的操作参数。
- `scope` — `scope`：宿主派生的存储作用域，或受控访问生命周期对象。

**返回路径（源码直接表达式）**

- `json.loads(self.process.stdout.readline())`

**直接调用**：`dict`、`self.process.stdin.write`、`json.dumps`、`self.process.stdin.flush`、`json.loads`、`self.process.stdout.readline`。

<a id="s-355-4-366-71"></a>
### `ServiceTests.test_multiplexes_scopes_and_survives_bad_requests`

[源码 355–366 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/test_core.py#L355) · FunctionDef

验证 multiplexes scopes and survives bad requests 场景；输入与期望由该测试方法内的断言定义。

```python
test_multiplexes_scopes_and_survives_bad_requests(self)
```

**输入**

- `self` — `self`：当前 Python 实例；调用者不传。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`self.request`、`dict`、`self.assertTrue`、`self.assertFalse`、`self.assertIn`、`self.assertEqual`。

<a id="s-368-4-376-52"></a>
### `ServiceTests.test_cached_render_is_invalidated_by_another_writer`

[源码 368–376 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/test_core.py#L368) · FunctionDef

验证 cached render is invalidated by another writer 场景；输入与期望由该测试方法内的断言定义。

```python
test_cached_render_is_invalidated_by_another_writer(self)
```

**输入**

- `self` — `self`：当前 Python 实例；调用者不传。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`self.request`、`dict`、`self.assertTrue`、`ContextStore`、`other.write`、`self.assertIn`。

<a id="s-379-0-441-63"></a>
### `DashboardTests`

[源码 379–441 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/test_core.py#L379) · ClassDef · 继承 `unittest.TestCase`

内部辅助声明 DashboardTests，服务于本文件上方列出的测试场景。输入、返回和直接调用见下方；没有独立对外权限。

```python
DashboardTests()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- 类定义；实例初始化与公开方法分别列在下方。

<a id="s-382-4-391-25"></a>
### `DashboardTests.setUp`

[源码 382–391 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/test_core.py#L382) · FunctionDef

内部辅助声明 setUp，服务于本文件上方列出的测试场景。输入、返回和直接调用见下方；没有独立对外权限。

```python
setUp(self)
```

**输入**

- `self` — `self`：当前 Python 实例；调用者不传。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`tempfile.TemporaryDirectory`、`Path`、`ContextStore`、`self.s.write`、`range`、`self.s.recall`、`self.s.snapshot`。

<a id="s-393-4-395-27"></a>
### `DashboardTests.tearDown`

[源码 393–395 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/test_core.py#L393) · FunctionDef

内部辅助声明 tearDown，服务于本文件上方列出的测试场景。输入、返回和直接调用见下方；没有独立对外权限。

```python
tearDown(self)
```

**输入**

- `self` — `self`：当前 Python 实例；调用者不传。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`self.s.close`、`self.temp.cleanup`。

<a id="s-397-4-420-38"></a>
### `DashboardTests.test_dashboard_reports_composition_and_residency`

[源码 397–420 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/test_core.py#L397) · FunctionDef

验证 dashboard reports composition and residency 场景；输入与期望由该测试方法内的断言定义。

```python
test_dashboard_reports_composition_and_residency(self)
```

**输入**

- `self` — `self`：当前 Python 实例；调用者不传。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`self.s.write`、`self.s.snapshot`、`self.s.dashboard`、`self.assertEqual`、`self.assertGreaterEqual`、`self.assertLessEqual`、`self.assertGreater`、`[p['segment'] for p in model['pages']].count`、`self.assertIn`、`self.assertTrue`、`any`、`self.assertRaises`。

<a id="s-422-4-428-34"></a>
### `DashboardTests.test_ledger_pairs_each_move_with_its_rewrite`

[源码 422–428 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/test_core.py#L422) · FunctionDef

验证 ledger pairs each move with its rewrite 场景；输入与期望由该测试方法内的断言定义。

```python
test_ledger_pairs_each_move_with_its_rewrite(self)
```

**输入**

- `self` — `self`：当前 Python 实例；调用者不传。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`self.s.dashboard`、`self.assertTrue`。

<a id="s-430-4-441-63"></a>
### `DashboardTests.test_restore_records_a_content_rewrite_without_a_tier_change`

[源码 430–441 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/test_core.py#L430) · FunctionDef

验证 restore records a content rewrite without a tier change 场景；输入与期望由该测试方法内的断言定义。

```python
test_restore_records_a_content_rewrite_without_a_tier_change(self)
```

**输入**

- `self` — `self`：当前 Python 实例；调用者不传。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`self.s.checkpoint`、`self.s.write`、`self.s.snapshot`、`self.s.restore`、`self.s.dashboard`、`self.assertTrue`、`self.assertEqual`、`self.assertFalse`。

<a id="s-444-0-553-60"></a>
### `OutlineTests`

[源码 444–553 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/test_core.py#L444) · ClassDef · 继承 `unittest.TestCase`

内部辅助声明 OutlineTests，服务于本文件上方列出的测试场景。输入、返回和直接调用见下方；没有独立对外权限。

```python
OutlineTests()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- 类定义；实例初始化与公开方法分别列在下方。

<a id="s-447-4-450-64"></a>
### `OutlineTests.setUp`

[源码 447–450 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/test_core.py#L447) · FunctionDef

内部辅助声明 setUp，服务于本文件上方列出的测试场景。输入、返回和直接调用见下方；没有独立对外权限。

```python
setUp(self)
```

**输入**

- `self` — `self`：当前 Python 实例；调用者不传。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`tempfile.TemporaryDirectory`、`Path`、`ContextStore`。

<a id="s-452-4-454-27"></a>
### `OutlineTests.tearDown`

[源码 452–454 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/test_core.py#L452) · FunctionDef

内部辅助声明 tearDown，服务于本文件上方列出的测试场景。输入、返回和直接调用见下方；没有独立对外权限。

```python
tearDown(self)
```

**输入**

- `self` — `self`：当前 Python 实例；调用者不传。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`self.s.close`、`self.temp.cleanup`。

<a id="s-456-4-459-55"></a>
### `OutlineTests.add`

[源码 456–459 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/test_core.py#L456) · FunctionDef

将当前值加入本模块的有界集合或证据字段。

```python
add(self, index, body=None)
```

**输入**

- `self` — `self`：当前 Python 实例；调用者不传。
- `index` — `index`：当前列表元素下标。
- `body` — `body`：请求正文或响应正文。

**返回路径（源码直接表达式）**

- `self.s.write(body or f'第 {index} 步的完整正文：' + '细'*80, title=f'步骤 {index}', summary=f'完成第 {index} 步的要点', outline=True)['page']['id']`

**直接调用**：`self.s.write`。

<a id="s-461-4-469-92"></a>
### `OutlineTests.test_outline_row_carries_the_index_not_the_body`

[源码 461–469 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/test_core.py#L461) · FunctionDef

验证 outline row carries the index not the body 场景；输入与期望由该测试方法内的断言定义。

```python
test_outline_row_carries_the_index_not_the_body(self)
```

**输入**

- `self` — `self`：当前 Python 实例；调用者不传。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`self.add`、`self.s.snapshot`、`json.loads`、`self.assertEqual`、`self.assertIn`、`self.assertNotIn`、`self.assertTrue`、`self.s.read(page)['content'].startswith`、`self.s.read`。

<a id="s-471-4-481-75"></a>
### `OutlineTests.test_appending_an_outline_entry_never_moves_the_prefix`

[源码 471–481 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/test_core.py#L471) · FunctionDef

验证 appending an outline entry never moves the prefix 场景；输入与期望由该测试方法内的断言定义。

```python
test_appending_an_outline_entry_never_moves_the_prefix(self)
```

**输入**

- `self` — `self`：当前 Python 实例；调用者不传。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`self.add`、`self.s.prefix`、`self.s.snapshot`、`range`、`self.assertTrue`、`self.s.prefix()['stable_prefix'].startswith`、`self.s.dashboard`、`all`。

<a id="s-483-4-491-87"></a>
### `OutlineTests.test_outline_survives_budget_pressure`

[源码 483–491 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/test_core.py#L483) · FunctionDef

验证 outline survives budget pressure 场景；输入与期望由该测试方法内的断言定义。

```python
test_outline_survives_budget_pressure(self)
```

**输入**

- `self` — `self`：当前 Python 实例；调用者不传。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`self.add`、`range`、`self.s.write`、`self.assertEqual`、`self.s.read`、`self.s.dashboard`、`self.assertGreaterEqual`、`self.assertTrue`、`all`。

<a id="s-493-4-501-87"></a>
### `OutlineTests.test_outline_limit_requires_folding`

[源码 493–501 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/test_core.py#L493) · FunctionDef

验证 outline limit requires folding 场景；输入与期望由该测试方法内的断言定义。

```python
test_outline_limit_requires_folding(self)
```

**输入**

- `self` — `self`：当前 Python 实例；调用者不传。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`ContextStore`、`Path`、`range`、`store.write`、`self.assertRaises`、`store.fold`、`self.assertEqual`、`store.dashboard`。

<a id="s-503-4-519-65"></a>
### `OutlineTests.test_fold_compresses_the_oldest_and_keeps_their_bodies`

[源码 503–519 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/test_core.py#L503) · FunctionDef

验证 fold compresses the oldest and keeps their bodies 场景；输入与期望由该测试方法内的断言定义。

```python
test_fold_compresses_the_oldest_and_keeps_their_bodies(self)
```

**输入**

- `self` — `self`：当前 Python 实例；调用者不传。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`self.add`、`range`、`self.s.snapshot`、`self.s.fold`、`self.assertEqual`、`len`、`sorted`、`self.s.read`、`self.assertIn`、`self.s.dashboard`、`self.assertTrue`、`any`、`json.loads`、`rows[0]['title'].startswith`。

<a id="s-521-4-530-62"></a>
### `OutlineTests.test_outline_entries_are_pinned_and_reversible`

[源码 521–530 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/test_core.py#L521) · FunctionDef

验证 outline entries are pinned and reversible 场景；输入与期望由该测试方法内的断言定义。

```python
test_outline_entries_are_pinned_and_reversible(self)
```

**输入**

- `self` — `self`：当前 Python 实例；调用者不传。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`self.add`、`self.assertRaises`、`self.s.page_out`、`self.s.unpin`、`self.s.write`、`self.assertEqual`、`self.s.read`。

<a id="s-532-4-540-104"></a>
### `OutlineTests.test_outline_rejects_a_body_only_index_line`

[源码 532–540 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/test_core.py#L532) · FunctionDef

验证 outline rejects a body only index line 场景；输入与期望由该测试方法内的断言定义。

```python
test_outline_rejects_a_body_only_index_line(self)
```

**输入**

- `self` — `self`：当前 Python 实例；调用者不传。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`self.assertRaises`、`self.s.write`。

<a id="s-542-4-546-58"></a>
### `OutlineTests.test_new_pages_append_in_creation_order`

[源码 542–546 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/test_core.py#L542) · FunctionDef

验证 new pages append in creation order 场景；输入与期望由该测试方法内的断言定义。

```python
test_new_pages_append_in_creation_order(self)
```

**输入**

- `self` — `self`：当前 Python 实例；调用者不传。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`self.s.write`、`range`、`json.loads`、`self.s.snapshot`、`self.assertEqual`。

<a id="s-548-4-553-60"></a>
### `OutlineTests.test_dashboard_shows_the_outline_segment`

[源码 548–553 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/test_core.py#L548) · FunctionDef

验证 dashboard shows the outline segment 场景；输入与期望由该测试方法内的断言定义。

```python
test_dashboard_shows_the_outline_segment(self)
```

**输入**

- `self` — `self`：当前 Python 实例；调用者不传。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`self.add`、`self.s.dashboard`、`self.assertEqual`、`self.assertGreater`。

<a id="s-556-0-592-33"></a>
### `UsageTests`

[源码 556–592 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/test_core.py#L556) · ClassDef · 继承 `unittest.TestCase`

内部辅助声明 UsageTests，服务于本文件上方列出的测试场景。输入、返回和直接调用见下方；没有独立对外权限。

```python
UsageTests()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- 类定义；实例初始化与公开方法分别列在下方。

<a id="s-559-4-563-65"></a>
### `UsageTests.setUp`

[源码 559–563 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/test_core.py#L559) · FunctionDef

内部辅助声明 setUp，服务于本文件上方列出的测试场景。输入、返回和直接调用见下方；没有独立对外权限。

```python
setUp(self)
```

**输入**

- `self` — `self`：当前 Python 实例；调用者不传。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`tempfile.TemporaryDirectory`、`Path`、`ContextStore`、`self.s.write`。

<a id="s-565-4-567-27"></a>
### `UsageTests.tearDown`

[源码 565–567 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/test_core.py#L565) · FunctionDef

内部辅助声明 tearDown，服务于本文件上方列出的测试场景。输入、返回和直接调用见下方；没有独立对外权限。

```python
tearDown(self)
```

**输入**

- `self` — `self`：当前 Python 实例；调用者不传。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`self.s.close`、`self.temp.cleanup`。

<a id="s-569-4-576-62"></a>
### `UsageTests.test_disjoint_counts_and_the_hit_ratio`

[源码 569–576 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/test_core.py#L569) · FunctionDef

验证 disjoint counts and the hit ratio 场景；输入与期望由该测试方法内的断言定义。

```python
test_disjoint_counts_and_the_hit_ratio(self)
```

**输入**

- `self` — `self`：当前 Python 实例；调用者不传。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`self.s.record_usage`、`self.assertEqual`、`round`、`self.s.usage`。

<a id="s-578-4-584-75"></a>
### `UsageTests.test_accounting_never_invalidates_the_prefix`

[源码 578–584 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/test_core.py#L578) · FunctionDef

验证 accounting never invalidates the prefix 场景；输入与期望由该测试方法内的断言定义。

```python
test_accounting_never_invalidates_the_prefix(self)
```

**输入**

- `self` — `self`：当前 Python 实例；调用者不传。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`self.s.snapshot`、`self.s.record_usage`、`self.assertFalse`、`self.assertEqual`、`self.s.dashboard`。

<a id="s-586-4-592-33"></a>
### `UsageTests.test_usage_validation`

[源码 586–592 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/test_core.py#L586) · FunctionDef

验证 usage validation 场景；输入与期望由该测试方法内的断言定义。

```python
test_usage_validation(self)
```

**输入**

- `self` — `self`：当前 Python 实例；调用者不传。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`dict`、`self.assertRaises`、`self.s.record_usage`、`self.s.usage`。

<a id="s-595-0-634-55"></a>
### `SessionSwitchTests`

[源码 595–634 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/test_core.py#L595) · ClassDef · 继承 `unittest.TestCase`

内部辅助声明 SessionSwitchTests，服务于本文件上方列出的测试场景。输入、返回和直接调用见下方；没有独立对外权限。

```python
SessionSwitchTests()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- 类定义；实例初始化与公开方法分别列在下方。

<a id="s-598-4-602-65"></a>
### `SessionSwitchTests.setUp`

[源码 598–602 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/test_core.py#L598) · FunctionDef

内部辅助声明 setUp，服务于本文件上方列出的测试场景。输入、返回和直接调用见下方；没有独立对外权限。

```python
setUp(self)
```

**输入**

- `self` — `self`：当前 Python 实例；调用者不传。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`tempfile.TemporaryDirectory`、`Path`、`ContextStore`、`self.s.write`。

<a id="s-604-4-606-27"></a>
### `SessionSwitchTests.tearDown`

[源码 604–606 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/test_core.py#L604) · FunctionDef

内部辅助声明 tearDown，服务于本文件上方列出的测试场景。输入、返回和直接调用见下方；没有独立对外权限。

```python
tearDown(self)
```

**输入**

- `self` — `self`：当前 Python 实例；调用者不传。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`self.s.close`、`self.temp.cleanup`。

<a id="s-608-4-611-45"></a>
### `SessionSwitchTests.test_default_is_off_and_unconfigured`

[源码 608–611 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/test_core.py#L608) · FunctionDef

验证 default is off and unconfigured 场景；输入与期望由该测试方法内的断言定义。

```python
test_default_is_off_and_unconfigured(self)
```

**输入**

- `self` — `self`：当前 Python 实例；调用者不传。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`self.s.session_state`、`self.assertFalse`。

<a id="s-613-4-625-58"></a>
### `SessionSwitchTests.test_switch_is_per_session_and_not_content`

[源码 613–625 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/test_core.py#L613) · FunctionDef

验证 switch is per session and not content 场景；输入与期望由该测试方法内的断言定义。

```python
test_switch_is_per_session_and_not_content(self)
```

**输入**

- `self` — `self`：当前 Python 实例；调用者不传。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`self.s.snapshot`、`self.s.set_session_enabled`、`self.assertTrue`、`self.assertFalse`、`ContextStore`、`other.session_state`、`other.set_session_enabled`、`self.s.session_state`。

<a id="s-627-4-634-55"></a>
### `SessionSwitchTests.test_params_persist_and_inputs_are_validated`

[源码 627–634 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/test_core.py#L627) · FunctionDef

验证 params persist and inputs are validated 场景；输入与期望由该测试方法内的断言定义。

```python
test_params_persist_and_inputs_are_validated(self)
```

**输入**

- `self` — `self`：当前 Python 实例；调用者不传。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`self.s.set_session_enabled`、`self.assertEqual`、`dict`、`self.assertRaises`。

<a id="s-638-0-701-54"></a>
### `FoldSummaryRegressionTests`

[源码 638–701 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/test_core.py#L638) · ClassDef · 继承 `unittest.TestCase`

内部辅助声明 FoldSummaryRegressionTests，服务于本文件上方列出的测试场景。输入、返回和直接调用见下方；没有独立对外权限。

```python
FoldSummaryRegressionTests()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- 类定义；实例初始化与公开方法分别列在下方。

<a id="s-641-4-675-29"></a>
### `FoldSummaryRegressionTests.test_milestone_summary_is_bounded_fair_and_keeps_originals_and_links`

[源码 641–675 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/test_core.py#L641) · FunctionDef

验证 milestone summary is bounded fair and keeps originals and links 场景；输入与期望由该测试方法内的断言定义。

```python
test_milestone_summary_is_bounded_fair_and_keeps_originals_and_links(self)
```

**输入**

- `self` — `self`：当前 Python 实例；调用者不传。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`tempfile.TemporaryDirectory`、`ContextStore`、`Path`、`range`、`ids.append`、`store.write`、`store.read`、`store.fold`、`self.assertLessEqual`、`len`、`summary.encode`、`self.assertNotIn`、`self.assertFalse`、`summary.endswith`、`self.assertTrue`、`summary.startswith`、`self.assertIn`、`self.assertEqual`、`sorted`、`enumerate`、`store.close`。

<a id="s-677-4-701-54"></a>
### `FoldSummaryRegressionTests.test_fold_summary_keeps_every_title_visible_at_multibyte_boundaries`

[源码 677–701 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/test_core.py#L677) · FunctionDef

验证 fold summary keeps every title visible at multibyte boundaries 场景；输入与期望由该测试方法内的断言定义。

```python
test_fold_summary_keeps_every_title_visible_at_multibyte_boundaries(self)
```

**输入**

- `self` — `self`：当前 Python 实例；调用者不传。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`chr`、`range`、`_fold_summary`、`summary.encode`、`self.assertLessEqual`、`len`、`self.assertTrue`、`self.assertNotIn`、`self.assertFalse`、`summary.endswith`、`part.strip`、`re.split`、`self.assertEqual`、`enumerate`、`zip`、`segment.startswith`、`compact.encode`、`self.assertIn`。

<a id="s-704-0-802-59"></a>
### `WriteMetadataInheritanceTests`

[源码 704–802 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/test_core.py#L704) · ClassDef · 继承 `unittest.TestCase`

内部辅助声明 WriteMetadataInheritanceTests，服务于本文件上方列出的测试场景。输入、返回和直接调用见下方；没有独立对外权限。

```python
WriteMetadataInheritanceTests()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- 类定义；实例初始化与公开方法分别列在下方。

<a id="s-707-4-710-65"></a>
### `WriteMetadataInheritanceTests.setUp`

[源码 707–710 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/test_core.py#L707) · FunctionDef

内部辅助声明 setUp，服务于本文件上方列出的测试场景。输入、返回和直接调用见下方；没有独立对外权限。

```python
setUp(self)
```

**输入**

- `self` — `self`：当前 Python 实例；调用者不传。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`tempfile.TemporaryDirectory`、`Path`、`ContextStore`。

<a id="s-712-4-714-27"></a>
### `WriteMetadataInheritanceTests.tearDown`

[源码 712–714 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/test_core.py#L712) · FunctionDef

内部辅助声明 tearDown，服务于本文件上方列出的测试场景。输入、返回和直接调用见下方；没有独立对外权限。

```python
tearDown(self)
```

**输入**

- `self` — `self`：当前 Python 实例；调用者不传。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`self.store.close`、`self.temp.cleanup`。

<a id="s-716-4-777-62"></a>
### `WriteMetadataInheritanceTests.test_update_inherits_omitted_metadata_and_explicit_empty_values_clear`

[源码 716–777 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/test_core.py#L716) · FunctionDef

验证 update inherits omitted metadata and explicit empty values clear 场景；输入与期望由该测试方法内的断言定义。

```python
test_update_inherits_omitted_metadata_and_explicit_empty_values_clear(self)
```

**输入**

- `self` — `self`：当前 Python 实例；调用者不传。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`store.write`、`store.read`、`self.assertEqual`、`json.loads`、`store.db.execute( 'SELECT data FROM revisions WHERE id=? AND version=2', (page_id,)).fetchone`、`store.db.execute`、`store.db.execute( 'SELECT vector FROM revisions WHERE id=? AND version=2', (page_id,)).fetchone`、`normalize`、`store.embedder.encode`、`store.db.execute( 'SELECT vector FROM revisions WHERE id=? AND version=3', (page_id,)).fetchone`。

<a id="s-779-4-802-59"></a>
### `WriteMetadataInheritanceTests.test_outline_update_inherits_metadata_and_keeps_validation_and_tier_rules`

[源码 779–802 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/test_core.py#L779) · FunctionDef

验证 outline update inherits metadata and keeps validation and tier rules 场景；输入与期望由该测试方法内的断言定义。

```python
test_outline_update_inherits_metadata_and_keeps_validation_and_tier_rules(self)
```

**输入**

- `self` — `self`：当前 Python 实例；调用者不传。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`store.write`、`store.read`、`self.assertEqual`、`self.assertRaises`。

<a id="s-805-0-851-57"></a>
### `RecallSemanticsTests`

[源码 805–851 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/test_core.py#L805) · ClassDef · 继承 `unittest.TestCase`

内部辅助声明 RecallSemanticsTests，服务于本文件上方列出的测试场景。输入、返回和直接调用见下方；没有独立对外权限。

```python
RecallSemanticsTests()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- 类定义；实例初始化与公开方法分别列在下方。

<a id="s-808-4-811-67"></a>
### `RecallSemanticsTests.setUp`

[源码 808–811 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/test_core.py#L808) · FunctionDef

内部辅助声明 setUp，服务于本文件上方列出的测试场景。输入、返回和直接调用见下方；没有独立对外权限。

```python
setUp(self)
```

**输入**

- `self` — `self`：当前 Python 实例；调用者不传。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`tempfile.TemporaryDirectory`、`Path`、`ContextStore`。

<a id="s-813-4-815-27"></a>
### `RecallSemanticsTests.tearDown`

[源码 813–815 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/test_core.py#L813) · FunctionDef

内部辅助声明 tearDown，服务于本文件上方列出的测试场景。输入、返回和直接调用见下方；没有独立对外权限。

```python
tearDown(self)
```

**输入**

- `self` — `self`：当前 Python 实例；调用者不传。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`self.store.close`、`self.temp.cleanup`。

<a id="s-817-4-851-57"></a>
### `RecallSemanticsTests.test_recall_distinguishes_reaffirmed_residents_from_new_admissions`

[源码 817–851 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/test_core.py#L817) · FunctionDef

验证 recall distinguishes reaffirmed residents from new admissions 场景；输入与期望由该测试方法内的断言定义。

```python
test_recall_distinguishes_reaffirmed_residents_from_new_admissions(self)
```

**输入**

- `self` — `self`：当前 Python 实例；调用者不传。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`store.write`、`store.recall`、`self.assertEqual`、`set`、`self.assertTrue`、`self.assertFalse`、`sorted`、`store._head`。

<a id="s-854-0-954-91"></a>
### `RevisionAuditAndIngestTests`

[源码 854–954 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/test_core.py#L854) · ClassDef · 继承 `unittest.TestCase`

内部辅助声明 RevisionAuditAndIngestTests，服务于本文件上方列出的测试场景。输入、返回和直接调用见下方；没有独立对外权限。

```python
RevisionAuditAndIngestTests()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- 类定义；实例初始化与公开方法分别列在下方。

<a id="s-857-4-860-66"></a>
### `RevisionAuditAndIngestTests.setUp`

[源码 857–860 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/test_core.py#L857) · FunctionDef

内部辅助声明 setUp，服务于本文件上方列出的测试场景。输入、返回和直接调用见下方；没有独立对外权限。

```python
setUp(self)
```

**输入**

- `self` — `self`：当前 Python 实例；调用者不传。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`tempfile.TemporaryDirectory`、`Path`、`ContextStore`。

<a id="s-862-4-864-27"></a>
### `RevisionAuditAndIngestTests.tearDown`

[源码 862–864 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/test_core.py#L862) · FunctionDef

内部辅助声明 tearDown，服务于本文件上方列出的测试场景。输入、返回和直接调用见下方；没有独立对外权限。

```python
tearDown(self)
```

**输入**

- `self` — `self`：当前 Python 实例；调用者不传。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`self.store.close`、`self.temp.cleanup`。

<a id="s-866-4-930-83"></a>
### `RevisionAuditAndIngestTests.test_history_exposes_bounded_metadata_and_read_version_includes_current_tier`

[源码 866–930 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/test_core.py#L866) · FunctionDef

验证 history exposes bounded metadata and read version includes current tier 场景；输入与期望由该测试方法内的断言定义。

```python
test_history_exposes_bounded_metadata_and_read_version_includes_current_tier(self)
```

**输入**

- `self` — `self`：当前 Python 实例；调用者不传。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`store.write`、`store.page_out`、`store.read`、`self.assertEqual`、`set`、`store.history`、`len`、`original.encode`、`hashlib.sha256(original.encode('utf-8')).hexdigest`、`hashlib.sha256`、`self.assertFalse`、`self.assertIn`、`self.assertNotIn`、`second_content.encode`、`hashlib.sha256(second_content.encode('utf-8')).hexdigest`、`self.assertTrue`、`self.assertLessEqual`、`entry['title'].encode`、`entry['summary'].encode`、`entry['source'].encode`、`entry['title'].endswith`、`hashlib.sha256(b'big meta content').hexdigest`、`json.dumps`。

<a id="s-932-4-954-91"></a>
### `RevisionAuditAndIngestTests.test_ingest_merges_or_rebalances_tiny_tail_losslessly_within_page_bytes`

[源码 932–954 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/test_core.py#L932) · FunctionDef

验证 ingest merges or rebalances tiny tail losslessly within page bytes 场景；输入与期望由该测试方法内的断言定义。

```python
test_ingest_merges_or_rebalances_tiny_tail_losslessly_within_page_bytes(self)
```

**输入**

- `self` — `self`：当前 Python 实例；调用者不传。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`store.ingest`、`store.read`、`self.assertEqual`、`''.join`、`self.assertTrue`、`all`、`len`、`chunk.encode`、`self.assertGreaterEqual`、`chunks[-1].encode`、`contents[-1].encode`。
