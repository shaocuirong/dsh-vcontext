# `tests/test_replacement.py`

> 本页由源码结构与人工中文说明组合生成；修改说明请编辑 scripts/document-notes.mjs，再运行 npm run docs:build。

[全部目录](../../README.md) · [方法总索引](../../SYMBOLS.md) · [固定版本源码](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/test_replacement.py)

## 这个文件解决什么问题

回归测试：replacement。对应模块的职责是：管理宿主压缩作业及其回执。用户发起后先拿合法维护入口，再调用宿主摘要引擎；摘要可能使用宿主配置的模型，因此与离线换出页不同。 下方列出测试场景与所有辅助声明；fixture 是合成环境，不是生产会话。

这里的私有辅助方法和回调同样纳入清点；出现在本页不等于模型或 HTTP 调用者拥有调用权限。

## 依赖与阅读顺序

- `import json`
- `from pathlib import Path`
- `import tempfile`
- `import unittest`
- `from vcontext import ContextStore, ContextError`
- `import sqlite3`
- `from vcontext.task_state import TaskState`

## 声明与方法

本文件共 40 个声明。签名保留默认值；返回和异常是静态提取的直接路径，不是运行时类型推断。异步函数返回 Promise，生成器的 yield 不等于普通返回；类的继承方法请沿继承关系阅读。

- [`ReplacementTests`](test_replacement.py.md#s-9-0-107-70)（9 行）
- [`ReplacementTests.setUp`](test_replacement.py.md#s-10-4-19-62)（10 行）
- [`ReplacementTests.tearDown`](test_replacement.py.md#s-21-4-23-26)（21 行）
- [`ReplacementTests.pages`](test_replacement.py.md#s-25-4-28-28)（25 行）
- [`ReplacementTests.test_manual_mode_does_not_replace`](test_replacement.py.md#s-30-4-35-47)（30 行）
- [`ReplacementTests.test_empty_session_explains_noop_and_does_not_count_a_replacement`](test_replacement.py.md#s-37-4-42-52)（37 行）
- [`ReplacementTests.test_protected_and_below_target_are_distinct_noop_reasons`](test_replacement.py.md#s-44-4-50-43)（44 行）
- [`ReplacementTests.test_interval_deduplicates_steps_persists_and_preserves_content`](test_replacement.py.md#s-52-4-66-63)（52 行）
- [`ReplacementTests.test_threshold_target_and_namespace_isolation`](test_replacement.py.md#s-68-4-79-49)（68 行）
- [`ReplacementTests.test_protected_core_reports_unreachable_target_without_deletion`](test_replacement.py.md#s-81-4-87-69)（81 行）
- [`ReplacementTests.test_invalid_configuration_is_atomic`](test_replacement.py.md#s-89-4-95-69)（89 行）
- [`ReplacementTests.test_either_mode_and_lru_record_auditable_reason`](test_replacement.py.md#s-97-4-107-70)（97 行）
- [`ThresholdThenTurnsTests`](test_replacement.py.md#s-110-0-410-64)（110 行）
- [`ThresholdThenTurnsTests.setUp`](test_replacement.py.md#s-113-4-117-40)（113 行）
- [`ThresholdThenTurnsTests.tearDown`](test_replacement.py.md#s-119-4-121-26)（119 行）
- [`ThresholdThenTurnsTests.open`](test_replacement.py.md#s-123-4-128-20)（123 行）
- [`ThresholdThenTurnsTests.reopen`](test_replacement.py.md#s-130-4-132-37)（130 行）
- [`ThresholdThenTurnsTests.pages`](test_replacement.py.md#s-134-4-138-31)（134 行）
- [`ThresholdThenTurnsTests.test_new_namespace_defaults_to_63_50_one_turn_keep_three`](test_replacement.py.md#s-140-4-164-66)（140 行）
- [`ThresholdThenTurnsTests.test_below_threshold_never_arms_or_replaces`](test_replacement.py.md#s-166-4-178-65)（166 行）
- [`ThresholdThenTurnsTests.test_threshold_only_arms_then_next_real_user_turn_replaces`](test_replacement.py.md#s-180-4-215-40)（180 行）
- [`ThresholdThenTurnsTests.test_threshold_crossing_on_user_turn_arms_only_and_duplicates_do_not_count`](test_replacement.py.md#s-217-4-238-65)（217 行）
- [`ThresholdThenTurnsTests.test_persisted_armed_interval_counts_only_new_turns_across_reopen`](test_replacement.py.md#s-240-4-278-43)（240 行）
- [`ThresholdThenTurnsTests.test_armed_stays_when_pages_are_protected`](test_replacement.py.md#s-280-4-302-98)（280 行）
- [`ThresholdThenTurnsTests.test_armed_stays_and_retries_when_target_unreachable`](test_replacement.py.md#s-304-4-325-42)（304 行）
- [`ThresholdThenTurnsTests.test_manual_force_replaces_immediately_below_threshold_and_disarms_at_target`](test_replacement.py.md#s-327-4-343-103)（327 行）
- [`ThresholdThenTurnsTests.test_manual_force_disarms_when_armed_and_reaches_target`](test_replacement.py.md#s-345-4-356-65)（345 行）
- [`ThresholdThenTurnsTests.test_manual_force_keeps_armed_when_target_unreachable`](test_replacement.py.md#s-358-4-375-66)（358 行）
- [`ThresholdThenTurnsTests.test_saved_legacy_policy_is_unchanged_after_reopen`](test_replacement.py.md#s-377-4-387-67)（377 行）
- [`ThresholdThenTurnsTests.test_legacy_state_row_without_armed_column_migrates_additively`](test_replacement.py.md#s-389-4-410-64)（389 行）
- [`DefaultL2PolicyTickTests`](test_replacement.py.md#s-414-0-544-65)（414 行）
- [`DefaultL2PolicyTickTests.setUp`](test_replacement.py.md#s-417-4-424-75)（417 行）
- [`DefaultL2PolicyTickTests.tearDown`](test_replacement.py.md#s-426-4-428-26)（426 行）
- [`DefaultL2PolicyTickTests.attach_task`](test_replacement.py.md#s-430-4-437-61)（430 行）
- [`DefaultL2PolicyTickTests.test_saved_60_50_lru_keep_two_archives_after_min_resident_with_default_l2`](test_replacement.py.md#s-439-4-499-69)（439 行）
- [`DefaultL2PolicyTickTests.test_new_page_blocked_by_min_resident_keeps_armed_and_retries`](test_replacement.py.md#s-501-4-544-65)（501 行）
- [`LegacyL2ProtectionTests`](test_replacement.py.md#s-547-0-599-71)（547 行）
- [`LegacyL2ProtectionTests.setUp`](test_replacement.py.md#s-550-4-556-60)（550 行）
- [`LegacyL2ProtectionTests.tearDown`](test_replacement.py.md#s-558-4-560-26)（558 行）
- [`LegacyL2ProtectionTests.test_legacy_threshold_ignores_recent_but_respects_min_resident_and_keep_recent`](test_replacement.py.md#s-562-4-599-71)（562 行）

<a id="s-9-0-107-70"></a>
### `ReplacementTests`

[源码 9–107 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/test_replacement.py#L9) · ClassDef · 继承 `unittest.TestCase`

内部辅助声明 ReplacementTests，服务于本文件上方列出的测试场景。输入、返回和直接调用见下方；没有独立对外权限。

```python
ReplacementTests()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- 类定义；实例初始化与公开方法分别列在下方。

<a id="s-10-4-19-62"></a>
### `ReplacementTests.setUp`

[源码 10–19 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/test_replacement.py#L10) · FunctionDef

内部辅助声明 setUp，服务于本文件上方列出的测试场景。输入、返回和直接调用见下方；没有独立对外权限。

```python
setUp(self)
```

**输入**

- `self` — `self`：当前 Python 实例；调用者不传。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`tempfile.TemporaryDirectory`、`Path`、`ContextStore`、`json.dumps`、`self.store.dispatch`、`self.store.set_policy`。

<a id="s-21-4-23-26"></a>
### `ReplacementTests.tearDown`

[源码 21–23 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/test_replacement.py#L21) · FunctionDef

内部辅助声明 tearDown，服务于本文件上方列出的测试场景。输入、返回和直接调用见下方；没有独立对外权限。

```python
tearDown(self)
```

**输入**

- `self` — `self`：当前 Python 实例；调用者不传。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`self.store.close`、`self.tmp.cleanup`。

<a id="s-25-4-28-28"></a>
### `ReplacementTests.pages`

[源码 25–28 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/test_replacement.py#L25) · FunctionDef

只读预览历史分页计划及保护原因。

```python
pages(self)
```

**输入**

- `self` — `self`：当前 Python 实例；调用者不传。

**返回路径（源码直接表达式）**

- `core, working`

**直接调用**：`self.store.write`、`str`、`range`。

<a id="s-30-4-35-47"></a>
### `ReplacementTests.test_manual_mode_does_not_replace`

[源码 30–35 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/test_replacement.py#L30) · FunctionDef

验证 manual mode does not replace 场景；输入与期望由该测试方法内的断言定义。

```python
test_manual_mode_does_not_replace(self)
```

**输入**

- `self` — `self`：当前 Python 实例；调用者不传。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`self.pages`、`self.store.policy_tick`、`self.assertFalse`、`self.assertEqual`。

<a id="s-37-4-42-52"></a>
### `ReplacementTests.test_empty_session_explains_noop_and_does_not_count_a_replacement`

[源码 37–42 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/test_replacement.py#L37) · FunctionDef

验证 empty session explains noop and does not count a replacement 场景；输入与期望由该测试方法内的断言定义。

```python
test_empty_session_explains_noop_and_does_not_count_a_replacement(self)
```

**输入**

- `self` — `self`：当前 Python 实例；调用者不传。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`self.store.policy_tick`、`self.assertEqual`。

<a id="s-44-4-50-43"></a>
### `ReplacementTests.test_protected_and_below_target_are_distinct_noop_reasons`

[源码 44–50 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/test_replacement.py#L44) · FunctionDef

验证 protected and below target are distinct noop reasons 场景；输入与期望由该测试方法内的断言定义。

```python
test_protected_and_below_target_are_distinct_noop_reasons(self)
```

**输入**

- `self` — `self`：当前 Python 实例；调用者不传。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`self.store.write`、`self.assertEqual`、`self.store.policy_tick`、`self.store.set_policy`。

<a id="s-52-4-66-63"></a>
### `ReplacementTests.test_interval_deduplicates_steps_persists_and_preserves_content`

[源码 52–66 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/test_replacement.py#L52) · FunctionDef

验证 interval deduplicates steps persists and preserves content 场景；输入与期望由该测试方法内的断言定义。

```python
test_interval_deduplicates_steps_persists_and_preserves_content(self)
```

**输入**

- `self` — `self`：当前 Python 实例；调用者不传。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`self.pages`、`self.store.set_policy`、`self.assertFalse`、`self.store.policy_tick`、`self.store.close`、`ContextStore`、`json.dumps`、`self.assertTrue`、`self.assertNotIn`、`self.store.read`。

<a id="s-68-4-79-49"></a>
### `ReplacementTests.test_threshold_target_and_namespace_isolation`

[源码 68–79 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/test_replacement.py#L68) · FunctionDef

验证 threshold target and namespace isolation 场景；输入与期望由该测试方法内的断言定义。

```python
test_threshold_target_and_namespace_isolation(self)
```

**输入**

- `self` — `self`：当前 Python 实例；调用者不传。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`self.pages`、`self.store.set_policy`、`self.store.policy_tick`、`self.assertTrue`、`self.assertLessEqual`、`ContextStore`、`json.dumps`、`self.assertEqual`、`peer.replacement_policy`、`other.replacement_policy`、`dict`。

<a id="s-81-4-87-69"></a>
### `ReplacementTests.test_protected_core_reports_unreachable_target_without_deletion`

[源码 81–87 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/test_replacement.py#L81) · FunctionDef

验证 protected core reports unreachable target without deletion 场景；输入与期望由该测试方法内的断言定义。

```python
test_protected_core_reports_unreachable_target_without_deletion(self)
```

**输入**

- `self` — `self`：当前 Python 实例；调用者不传。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`self.store.write`、`self.store.set_policy`、`self.store.policy_tick`、`self.assertFalse`、`self.assertEqual`、`len`、`self.store.read`。

<a id="s-89-4-95-69"></a>
### `ReplacementTests.test_invalid_configuration_is_atomic`

[源码 89–95 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/test_replacement.py#L89) · FunctionDef

验证 invalid configuration is atomic 场景；输入与期望由该测试方法内的断言定义。

```python
test_invalid_configuration_is_atomic(self)
```

**输入**

- `self` — `self`：当前 Python 实例；调用者不传。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`self.store.replacement_policy`、`dict`、`self.assertRaises`、`self.store.set_policy`、`self.assertEqual`。

<a id="s-97-4-107-70"></a>
### `ReplacementTests.test_either_mode_and_lru_record_auditable_reason`

[源码 97–107 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/test_replacement.py#L97) · FunctionDef

验证 either mode and lru record auditable reason 场景；输入与期望由该测试方法内的断言定义。

```python
test_either_mode_and_lru_record_auditable_reason(self)
```

**输入**

- `self` — `self`：当前 Python 实例；调用者不传。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`self.pages`、`self.store.set_policy`、`self.assertFalse`、`self.store.policy_tick`、`self.assertEqual`、`self.store.dashboard`、`self.assertTrue`、`any`。

<a id="s-110-0-410-64"></a>
### `ThresholdThenTurnsTests`

[源码 110–410 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/test_replacement.py#L110) · ClassDef · 继承 `unittest.TestCase`

内部辅助声明 ThresholdThenTurnsTests，服务于本文件上方列出的测试场景。输入、返回和直接调用见下方；没有独立对外权限。

```python
ThresholdThenTurnsTests()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- 类定义；实例初始化与公开方法分别列在下方。

<a id="s-113-4-117-40"></a>
### `ThresholdThenTurnsTests.setUp`

[源码 113–117 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/test_replacement.py#L113) · FunctionDef

内部辅助声明 setUp，服务于本文件上方列出的测试场景。输入、返回和直接调用见下方；没有独立对外权限。

```python
setUp(self)
```

**输入**

- `self` — `self`：当前 Python 实例；调用者不传。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`tempfile.TemporaryDirectory`、`Path`、`self.open`。

<a id="s-119-4-121-26"></a>
### `ThresholdThenTurnsTests.tearDown`

[源码 119–121 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/test_replacement.py#L119) · FunctionDef

内部辅助声明 tearDown，服务于本文件上方列出的测试场景。输入、返回和直接调用见下方；没有独立对外权限。

```python
tearDown(self)
```

**输入**

- `self` — `self`：当前 Python 实例；调用者不传。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`self.store.close`、`self.tmp.cleanup`。

<a id="s-123-4-128-20"></a>
### `ThresholdThenTurnsTests.open`

[源码 123–128 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/test_replacement.py#L123) · FunctionDef

初始化新会话的统计观察状态。

```python
open(self, l2=False, budget=6000)
```

**输入**

- `self` — `self`：当前 Python 实例；调用者不传。
- `l2` — `l2`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。
- `budget` — `budget`：插件常驻页序列化预算，默认按 UTF-8 字节。

**返回路径（源码直接表达式）**

- `store`

**直接调用**：`ContextStore`、`json.dumps`、`store.dispatch`。

<a id="s-130-4-132-37"></a>
### `ThresholdThenTurnsTests.reopen`

[源码 130–132 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/test_replacement.py#L130) · FunctionDef

内部辅助声明 reopen，服务于本文件上方列出的测试场景。输入、返回和直接调用见下方；没有独立对外权限。

```python
reopen(self, l2=False)
```

**输入**

- `self` — `self`：当前 Python 实例；调用者不传。
- `l2` — `l2`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`self.store.close`、`self.open`。

<a id="s-134-4-138-31"></a>
### `ThresholdThenTurnsTests.pages`

[源码 134–138 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/test_replacement.py#L134) · FunctionDef

只读预览历史分页计划及保护原因。

```python
pages(self, count=8, size=500, core='must stay')
```

**输入**

- `self` — `self`：当前 Python 实例；调用者不传。
- `count` — `count`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。
- `size` — `size`：短文本长度上限或界面尺寸辅助值。
- `core` — `core`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `core_id, working`

**直接调用**：`self.store.write`、`chr`、`str`、`range`。

<a id="s-140-4-164-66"></a>
### `ThresholdThenTurnsTests.test_new_namespace_defaults_to_63_50_one_turn_keep_three`

[源码 140–164 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/test_replacement.py#L140) · FunctionDef

验证 new namespace defaults to 63 50 one turn keep three 场景；输入与期望由该测试方法内的断言定义。

```python
test_new_namespace_defaults_to_63_50_one_turn_keep_three(self)
```

**输入**

- `self` — `self`：当前 Python 实例；调用者不传。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`self.assertEqual`、`self.store.replacement_policy`、`dict`、`self.store.replacement_state`、`self.pages`、`self.store.policy_tick`、`self.assertGreaterEqual`、`self.assertFalse`、`self.assertTrue`、`all`、`self.store.read`。

<a id="s-166-4-178-65"></a>
### `ThresholdThenTurnsTests.test_below_threshold_never_arms_or_replaces`

[源码 166–178 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/test_replacement.py#L166) · FunctionDef

验证 below threshold never arms or replaces 场景；输入与期望由该测试方法内的断言定义。

```python
test_below_threshold_never_arms_or_replaces(self)
```

**输入**

- `self` — `self`：当前 Python 实例；调用者不传。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`self.store.write`、`self.store.policy_tick`、`self.assertFalse`、`self.assertEqual`、`self.assertIsNone`、`result.get`、`self.assertLess`、`self.store.replacement_state`。

<a id="s-180-4-215-40"></a>
### `ThresholdThenTurnsTests.test_threshold_only_arms_then_next_real_user_turn_replaces`

[源码 180–215 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/test_replacement.py#L180) · FunctionDef

验证 threshold only arms then next real user turn replaces 场景；输入与期望由该测试方法内的断言定义。

```python
test_threshold_only_arms_then_next_real_user_turn_replaces(self)
```

**输入**

- `self` — `self`：当前 Python 实例；调用者不传。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`self.pages`、`self.store.policy_tick`、`self.assertFalse`、`self.assertTrue`、`self.assertEqual`、`self.store.replacement_state`、`set`、`self.assertLessEqual`、`self.assertNotIn`、`self.store.read`。

<a id="s-217-4-238-65"></a>
### `ThresholdThenTurnsTests.test_threshold_crossing_on_user_turn_arms_only_and_duplicates_do_not_count`

[源码 217–238 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/test_replacement.py#L217) · FunctionDef

验证 threshold crossing on user turn arms only and duplicates do not count 场景；输入与期望由该测试方法内的断言定义。

```python
test_threshold_crossing_on_user_turn_arms_only_and_duplicates_do_not_count(self)
```

**输入**

- `self` — `self`：当前 Python 实例；调用者不传。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`self.pages`、`self.store.policy_tick`、`self.assertFalse`、`self.assertTrue`、`self.assertEqual`、`self.store.replacement_state`。

<a id="s-240-4-278-43"></a>
### `ThresholdThenTurnsTests.test_persisted_armed_interval_counts_only_new_turns_across_reopen`

[源码 240–278 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/test_replacement.py#L240) · FunctionDef

验证 persisted armed interval counts only new turns across reopen 场景；输入与期望由该测试方法内的断言定义。

```python
test_persisted_armed_interval_counts_only_new_turns_across_reopen(self)
```

**输入**

- `self` — `self`：当前 Python 实例；调用者不传。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`self.assertEqual`、`self.store.set_policy`、`self.pages`、`self.store.policy_tick`、`self.assertTrue`、`self.assertFalse`、`self.reopen`、`self.store.replacement_state`。

<a id="s-280-4-302-98"></a>
### `ThresholdThenTurnsTests.test_armed_stays_when_pages_are_protected`

[源码 280–302 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/test_replacement.py#L280) · FunctionDef

验证 armed stays when pages are protected 场景；输入与期望由该测试方法内的断言定义。

```python
test_armed_stays_when_pages_are_protected(self)
```

**输入**

- `self` — `self`：当前 Python 实例；调用者不传。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`self.reopen`、`self.pages`、`self.store.policy_tick`、`self.assertTrue`、`self.assertFalse`、`self.assertEqual`、`self.assertGreater`、`self.store.replacement_state`、`all`、`self.store.read`。

<a id="s-304-4-325-42"></a>
### `ThresholdThenTurnsTests.test_armed_stays_and_retries_when_target_unreachable`

[源码 304–325 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/test_replacement.py#L304) · FunctionDef

验证 armed stays and retries when target unreachable 场景；输入与期望由该测试方法内的断言定义。

```python
test_armed_stays_and_retries_when_target_unreachable(self)
```

**输入**

- `self` — `self`：当前 Python 实例；调用者不传。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`self.pages`、`self.store.policy_tick`、`self.assertTrue`、`self.assertFalse`、`self.assertEqual`、`set`、`self.assertGreater`、`self.store.read`、`self.store.replacement_state`。

<a id="s-327-4-343-103"></a>
### `ThresholdThenTurnsTests.test_manual_force_replaces_immediately_below_threshold_and_disarms_at_target`

[源码 327–343 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/test_replacement.py#L327) · FunctionDef

验证 manual force replaces immediately below threshold and disarms at target 场景；输入与期望由该测试方法内的断言定义。

```python
test_manual_force_replaces_immediately_below_threshold_and_disarms_at_target(self)
```

**输入**

- `self` — `self`：当前 Python 实例；调用者不传。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`self.pages`、`self.store.policy_tick`、`self.assertLess`、`self.assertTrue`、`self.assertEqual`、`self.assertFalse`、`self.assertLessEqual`、`self.assertNotIn`、`self.store.replacement_state`、`all`、`self.store.read`。

<a id="s-345-4-356-65"></a>
### `ThresholdThenTurnsTests.test_manual_force_disarms_when_armed_and_reaches_target`

[源码 345–356 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/test_replacement.py#L345) · FunctionDef

验证 manual force disarms when armed and reaches target 场景；输入与期望由该测试方法内的断言定义。

```python
test_manual_force_disarms_when_armed_and_reaches_target(self)
```

**输入**

- `self` — `self`：当前 Python 实例；调用者不传。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`self.pages`、`self.store.policy_tick`、`self.assertTrue`、`self.assertEqual`、`self.assertFalse`、`set`、`self.assertLessEqual`、`self.store.replacement_state`。

<a id="s-358-4-375-66"></a>
### `ThresholdThenTurnsTests.test_manual_force_keeps_armed_when_target_unreachable`

[源码 358–375 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/test_replacement.py#L358) · FunctionDef

验证 manual force keeps armed when target unreachable 场景；输入与期望由该测试方法内的断言定义。

```python
test_manual_force_keeps_armed_when_target_unreachable(self)
```

**输入**

- `self` — `self`：当前 Python 实例；调用者不传。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`self.pages`、`self.store.policy_tick`、`self.assertTrue`、`self.assertEqual`、`set`、`self.assertGreater`、`self.store.read`。

<a id="s-377-4-387-67"></a>
### `ThresholdThenTurnsTests.test_saved_legacy_policy_is_unchanged_after_reopen`

[源码 377–387 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/test_replacement.py#L377) · FunctionDef

验证 saved legacy policy is unchanged after reopen 场景；输入与期望由该测试方法内的断言定义。

```python
test_saved_legacy_policy_is_unchanged_after_reopen(self)
```

**输入**

- `self` — `self`：当前 Python 实例；调用者不传。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`self.store.set_policy`、`self.reopen`、`self.assertEqual`、`self.store.replacement_policy`、`self.pages`、`self.store.policy_tick`、`self.assertFalse`、`self.store.replacement_state`。

<a id="s-389-4-410-64"></a>
### `ThresholdThenTurnsTests.test_legacy_state_row_without_armed_column_migrates_additively`

[源码 389–410 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/test_replacement.py#L389) · FunctionDef

验证 legacy state row without armed column migrates additively 场景；输入与期望由该测试方法内的断言定义。

```python
test_legacy_state_row_without_armed_column_migrates_additively(self)
```

**输入**

- `self` — `self`：当前 Python 实例；调用者不传。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`Path`、`sqlite3.connect`、`str`、`raw.execute`、`json.dumps`、`raw.commit`、`raw.close`、`ContextStore`、`store.dispatch`、`store.replacement_state`、`self.assertFalse`、`self.assertEqual`、`store.replacement_policy`、`store.policy_tick`。

<a id="s-414-0-544-65"></a>
### `DefaultL2PolicyTickTests`

[源码 414–544 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/test_replacement.py#L414) · ClassDef · 继承 `unittest.TestCase`

内部辅助声明 DefaultL2PolicyTickTests，服务于本文件上方列出的测试场景。输入、返回和直接调用见下方；没有独立对外权限。

```python
DefaultL2PolicyTickTests()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- 类定义；实例初始化与公开方法分别列在下方。

<a id="s-417-4-424-75"></a>
### `DefaultL2PolicyTickTests.setUp`

[源码 417–424 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/test_replacement.py#L417) · FunctionDef

内部辅助声明 setUp，服务于本文件上方列出的测试场景。输入、返回和直接调用见下方；没有独立对外权限。

```python
setUp(self)
```

**输入**

- `self` — `self`：当前 Python 实例；调用者不传。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`tempfile.TemporaryDirectory`、`Path`、`json.dumps`、`ContextStore`、`self.assertTrue`、`self.store.automation.state`、`self.store.set_policy`。

<a id="s-426-4-428-26"></a>
### `DefaultL2PolicyTickTests.tearDown`

[源码 426–428 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/test_replacement.py#L426) · FunctionDef

内部辅助声明 tearDown，服务于本文件上方列出的测试场景。输入、返回和直接调用见下方；没有独立对外权限。

```python
tearDown(self)
```

**输入**

- `self` — `self`：当前 Python 实例；调用者不传。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`self.store.close`、`self.tmp.cleanup`。

<a id="s-430-4-437-61"></a>
### `DefaultL2PolicyTickTests.attach_task`

[源码 430–437 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/test_replacement.py#L430) · FunctionDef

内部辅助声明 attach_task，服务于本文件上方列出的测试场景。输入、返回和直接调用见下方；没有独立对外权限。

```python
attach_task(self, page_ids)
```

**输入**

- `self` — `self`：当前 Python 实例；调用者不传。
- `page_ids` — `page_ids`：任务显式依赖的插件页身份列表。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`TaskState`、`tasks.state_bind`、`tasks.task_create`、`tasks.state_sync`、`tasks.task_attach`、`tasks.task_status`。

<a id="s-439-4-499-69"></a>
### `DefaultL2PolicyTickTests.test_saved_60_50_lru_keep_two_archives_after_min_resident_with_default_l2`

[源码 439–499 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/test_replacement.py#L439) · FunctionDef

验证 saved 60 50 lru keep two archives after min resident with default l2 场景；输入与期望由该测试方法内的断言定义。

```python
test_saved_60_50_lru_keep_two_archives_after_min_resident_with_default_l2(self)
```

**输入**

- `self` — `self`：当前 Python 实例；调用者不传。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`self.store.write`、`chr`、`range`、`self.attach_task`、`self.store.policy_tick`、`self.assertFalse`、`self.assertTrue`、`self.assertEqual`、`self.assertGreater`、`self.store.dispatch`、`self.store.automation.state`、`self.assertLessEqual`、`set`、`self.assertNotIn`、`self.store.read`、`enumerate`、`self.store.replacement_state`。

<a id="s-501-4-544-65"></a>
### `DefaultL2PolicyTickTests.test_new_page_blocked_by_min_resident_keeps_armed_and_retries`

[源码 501–544 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/test_replacement.py#L501) · FunctionDef

验证 new page blocked by min resident keeps armed and retries 场景；输入与期望由该测试方法内的断言定义。

```python
test_new_page_blocked_by_min_resident_keeps_armed_and_retries(self)
```

**输入**

- `self` — `self`：当前 Python 实例；调用者不传。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`self.store.set_policy`、`self.store.write`、`chr`、`range`、`self.store.dispatch`、`self.store.policy_tick`、`self.assertFalse`、`self.assertTrue`、`self.assertEqual`、`set`、`self.assertGreater`、`self.store.read`、`enumerate`、`self.store.replacement_state`、`self.assertLessEqual`。

<a id="s-547-0-599-71"></a>
### `LegacyL2ProtectionTests`

[源码 547–599 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/test_replacement.py#L547) · ClassDef · 继承 `unittest.TestCase`

内部辅助声明 LegacyL2ProtectionTests，服务于本文件上方列出的测试场景。输入、返回和直接调用见下方；没有独立对外权限。

```python
LegacyL2ProtectionTests()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- 类定义；实例初始化与公开方法分别列在下方。

<a id="s-550-4-556-60"></a>
### `LegacyL2ProtectionTests.setUp`

[源码 550–556 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/test_replacement.py#L550) · FunctionDef

内部辅助声明 setUp，服务于本文件上方列出的测试场景。输入、返回和直接调用见下方；没有独立对外权限。

```python
setUp(self)
```

**输入**

- `self` — `self`：当前 Python 实例；调用者不传。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`tempfile.TemporaryDirectory`、`Path`、`ContextStore`、`json.dumps`、`self.assertTrue`、`self.store.automation.state`、`self.store.set_policy`。

<a id="s-558-4-560-26"></a>
### `LegacyL2ProtectionTests.tearDown`

[源码 558–560 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/test_replacement.py#L558) · FunctionDef

内部辅助声明 tearDown，服务于本文件上方列出的测试场景。输入、返回和直接调用见下方；没有独立对外权限。

```python
tearDown(self)
```

**输入**

- `self` — `self`：当前 Python 实例；调用者不传。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`self.store.close`、`self.tmp.cleanup`。

<a id="s-562-4-599-71"></a>
### `LegacyL2ProtectionTests.test_legacy_threshold_ignores_recent_but_respects_min_resident_and_keep_recent`

[源码 562–599 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/test_replacement.py#L562) · FunctionDef

验证 legacy threshold ignores recent but respects min resident and keep recent 场景；输入与期望由该测试方法内的断言定义。

```python
test_legacy_threshold_ignores_recent_but_respects_min_resident_and_keep_recent(self)
```

**输入**

- `self` — `self`：当前 Python 实例；调用者不传。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`self.store.write`、`str`、`range`、`self.store.dispatch`、`self.assertTrue`、`all`、`self.store.policy_tick`、`self.assertFalse`、`self.assertEqual`、`self.assertLessEqual`、`set`、`self.store.read`、`enumerate`。
