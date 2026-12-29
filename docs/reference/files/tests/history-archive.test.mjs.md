# `tests/history-archive.test.mjs`

> 本页由源码结构与人工中文说明组合生成；修改说明请编辑 scripts/document-notes.mjs，再运行 npm run docs:build。

[全部目录](../../README.md) · [方法总索引](../../SYMBOLS.md) · [固定版本源码](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/history-archive.test.mjs)

## 这个文件解决什么问题

回归测试：history-archive。对应模块的职责是：保存归档标记、定位宿主原始事件、预览并提交历史替换，以及按固定引用恢复阅读。原始日志继续保留；真正减少后续输入需要宿主接受新的消息投影。 下方列出测试场景与所有辅助声明；fixture 是合成环境，不是生产会话。

相关设计研究：[R1](../../../REFERENCES.md#r1)。链接解释采纳点和差异，不代表此文件完整复现论文或继承其效果结论。

这里的私有辅助方法和回调同样纳入清点；出现在本页不等于模型或 HTTP 调用者拥有调用权限。

## 依赖与阅读顺序

- `import test from 'node:test';`
- `import assert from 'node:assert/strict';`
- `import { createHash } from 'node:crypto';`
- `import { tmpdir } from 'node:os';`
- `import { Context } from '@deepseek-ai/cordis';`
- `import { createVolatile } from '@deepseek-ai/cosmokit';`
- `import { AgentRegistry } from '@deepseek-ai/dsh-agent';`
- `import { AgentLoop } from '@deepseek-ai/dsh-agent-loop';`
- `import { LlmAdapter, LlmRuntime } from '@deepseek-ai/dsh-llm';`
- `import { KNOWN_SESSION_EVENT_TYPES } from '@deepseek-ai/dsh-session';`
- `import { SessionStore, replaySession, useNativeTools } from './session-fixture.mjs';`
- `import { restoreReleasedV4Artifact } from '@deepseek-ai/dsh-session-format-v3-to-v4';`
- `import { SessionProjectionRegistry } from '@deepseek-ai/dsh-session-projection';`
- `import { SystemPrompt } from '@deepseek-ai/dsh-system-prompt';`
- `import { ToolRuntime } from '@deepseek-ai/dsh-tools';`
- `import { createHistoryArchive, selectArchiveSpan, unavailableOutline } from '../adapter/history-archive.mjs';`

本仓库依赖：[`tests/session-fixture.mjs`](session-fixture.mjs.md)、[`adapter/history-archive.mjs`](../adapter/history-archive.mjs.md)。

## 验证场景（原始用例名）

- native Surface archive removes old chat and tool content while V4 replay keeps original events
- next real AgentLoop request uses archived Surface rather than the old chat
- archive reserves its session while agent resolution is pending
- host cancellation during the first flush prevents an archive append
- archive request_id replays without a second marker
- archive rejects a stale expected_surface_seq before appending
- same request_id with a different keep_turns is rejected
- history_list exposes bounded metadata only
- history_read with seq returns one original message
- history_read paginates oversized messages within the response budget
- legacy 0.9.0 markers without meta still list and read
- a Fork-inherited foreign marker is never listed, searched, replayed or read
- outline is bounded and drops oldest archives
- history_search finds archived text with bounded excerpts
- history_search scans all marker pages within event and byte bounds
- history_search bounds results and handles no match

## 声明与方法

本文件共 108 个声明。签名保留默认值；返回和异常是静态提取的直接路径，不是运行时类型推断。异步函数返回 Promise，生成器的 yield 不等于普通返回；类的继承方法请沿继承关系阅读。

- [`text`](history-archive.test.mjs.md#s-18-13-19-45)（18 行）
- [`回调:test@21:103`](history-archive.test.mjs.md#s-21-103-102-1)（21 行）
- [`回调:test@21:103.回调:root.on@25:27`](history-archive.test.mjs.md#s-25-27-25-35)（25 行）
- [`回调:test@21:103.runMaintenance`](history-archive.test.mjs.md#s-51-63-53-3)（51 行）
- [`回调:test@21:103.回调:t.after@56:10`](history-archive.test.mjs.md#s-56-10-56-78)（56 行）
- [`回调:test@21:103.回调:assert.rejects@84:23`](history-archive.test.mjs.md#s-84-23-84-74)（84 行）
- [`回调:test@104:83`](history-archive.test.mjs.md#s-104-83-160-1)（104 行）
- [`回调:test@104:83.OfflineAdapter`](history-archive.test.mjs.md#s-114-2-121-3)（114 行）
- [`回调:test@104:83.OfflineAdapter.stream`](history-archive.test.mjs.md#s-115-17-120-5)（115 行）
- [`回调:test@104:83.回调:root.on@123:24`](history-archive.test.mjs.md#s-123-24-126-3)（123 行）
- [`回调:test@104:83.回调:root.on@127:27`](history-archive.test.mjs.md#s-127-27-127-35)（127 行）
- [`回调:test@104:83.回调:t.after@132:10`](history-archive.test.mjs.md#s-132-10-132-102)（132 行）
- [`回调:test@104:83.回调:agent.session.snapshotEvents(…).find@143:53`](history-archive.test.mjs.md#s-143-53-143-95)（143 行）
- [`回调:test@104:83.回调:marker.data.content.find@145:46`](history-archive.test.mjs.md#s-145-46-145-76)（145 行）
- [`回调:test@104:83.回调:markerText.split(…).find@147:47`](history-archive.test.mjs.md#s-147-47-147-80)（147 行）
- [`deferred`](history-archive.test.mjs.md#s-164-17-168-1)（164 行）
- [`deferred.匿名函数@166`](history-archive.test.mjs.md#s-166-30-166-57)（166 行）
- [`回调:test@171:57`](history-archive.test.mjs.md#s-171-57-218-3)（171 行）
- [`回调:test@171:57.回调:t.after@173:12`](history-archive.test.mjs.md#s-173-12-173-35)（173 行）
- [`回调:test@171:57.回调:t.after@180:12`](history-archive.test.mjs.md#s-180-12-180-35)（180 行）
- [`回调:test@171:57.resolveAgent`](history-archive.test.mjs.md#s-183-56-185-7)（183 行）
- [`回调:test@171:57.匿名函数@187`](history-archive.test.mjs.md#s-187-29-190-7)（187 行）
- [`回调:test@171:57.回调:root.on@193:31`](history-archive.test.mjs.md#s-193-31-199-7)（193 行）
- [`回调:test@171:57.回调:archive.dispose(…).then@205:44`](history-archive.test.mjs.md#s-205-44-205-70)（205 行）
- [`回调:test@171:57.匿名函数@206`](history-archive.test.mjs.md#s-206-22-206-48)（206 行）
- [`回调:test@171:57.匿名函数@216`](history-archive.test.mjs.md#s-216-22-216-48)（216 行）
- [`回调:test@221:71`](history-archive.test.mjs.md#s-221-71-236-1)（221 行）
- [`回调:test@221:71.回调:t.after@223:10`](history-archive.test.mjs.md#s-223-10-223-33)（223 行）
- [`回调:test@221:71.回调:t.after@226:10`](history-archive.test.mjs.md#s-226-10-226-33)（226 行）
- [`回调:test@221:71.resolveAgent`](history-archive.test.mjs.md#s-228-52-230-3)（228 行）
- [`回调:test@238:76`](history-archive.test.mjs.md#s-238-76-248-1)（238 行）
- [`回调:test@238:76.回调:t.after@240:10`](history-archive.test.mjs.md#s-240-10-240-33)（240 行）
- [`回调:test@238:76.匿名函数@243`](history-archive.test.mjs.md#s-243-25-243-56)（243 行）
- [`回调:test@238:76.回调:root.on@244:27`](history-archive.test.mjs.md#s-244-27-244-51)（244 行）
- [`回调:test@253:89`](history-archive.test.mjs.md#s-253-89-288-3)（253 行）
- [`回调:test@253:89.回调:t.after@255:12`](history-archive.test.mjs.md#s-255-12-255-35)（255 行）
- [`historyFixture`](history-archive.test.mjs.md#s-291-0-328-1)（291 行）
- [`historyFixture.回调:root.on@295:27`](history-archive.test.mjs.md#s-295-27-295-35)（295 行）
- [`historyFixture.runMaintenance`](history-archive.test.mjs.md#s-321-63-323-3)（321 行）
- [`historyFixture.dispose`](history-archive.test.mjs.md#s-327-17-327-76)（327 行）
- [`回调:test@330:59`](history-archive.test.mjs.md#s-330-59-358-1)（330 行）
- [`回调:test@330:59.回调:t.after@332:10`](history-archive.test.mjs.md#s-332-10-332-33)（332 行）
- [`回调:test@330:59.回调:fixture.root.on@335:35`](history-archive.test.mjs.md#s-335-35-335-58)（335 行）
- [`回调:test@330:59.回调:session.snapshotEvents(…).filter@356:50`](history-archive.test.mjs.md#s-356-50-356-92)（356 行）
- [`回调:test@360:70`](history-archive.test.mjs.md#s-360-70-370-1)（360 行）
- [`回调:test@360:70.回调:t.after@362:10`](history-archive.test.mjs.md#s-362-10-362-33)（362 行）
- [`回调:test@360:70.回调:assert.rejects@366:23`](history-archive.test.mjs.md#s-366-23-366-88)（366 行）
- [`回调:test@360:70.回调:session.snapshotEvents(…).filter@367:47`](history-archive.test.mjs.md#s-367-47-367-89)（367 行）
- [`回调:test@372:64`](history-archive.test.mjs.md#s-372-64-378-1)（372 行）
- [`回调:test@372:64.回调:t.after@374:10`](history-archive.test.mjs.md#s-374-10-374-33)（374 行）
- [`回调:test@372:64.回调:assert.rejects@377:23`](history-archive.test.mjs.md#s-377-23-377-82)（377 行）
- [`回调:test@380:51`](history-archive.test.mjs.md#s-380-51-414-1)（380 行）
- [`回调:test@380:51.回调:t.after@382:10`](history-archive.test.mjs.md#s-382-10-382-33)（382 行）
- [`回调:test@380:51.回调:session.snapshotEvents(…).find@385:47`](history-archive.test.mjs.md#s-385-47-385-89)（385 行）
- [`回调:test@380:51.回调:marker.data.content.computed.text.split(…).find@396:64`](history-archive.test.mjs.md#s-396-64-396-97)（396 行）
- [`回调:test@380:51.回调:assert.rejects@412:23`](history-archive.test.mjs.md#s-412-23-412-54)（412 行）
- [`回调:test@380:51.回调:assert.rejects@413:23`](history-archive.test.mjs.md#s-413-23-413-56)（413 行）
- [`回调:test@416:59`](history-archive.test.mjs.md#s-416-59-429-1)（416 行）
- [`回调:test@416:59.回调:t.after@418:10`](history-archive.test.mjs.md#s-418-10-418-33)（418 行）
- [`回调:test@416:59.回调:session.snapshotEvents(…).find@421:47`](history-archive.test.mjs.md#s-421-47-421-89)（421 行）
- [`回调:test@416:59.回调:assert.rejects@428:23`](history-archive.test.mjs.md#s-428-23-428-80)（428 行）
- [`回调:test@432:83`](history-archive.test.mjs.md#s-432-83-464-3)（432 行）
- [`回调:test@432:83.回调:t.after@434:12`](history-archive.test.mjs.md#s-434-12-434-36)（434 行）
- [`回调:test@432:83.回调:baseline.session.snapshotEvents(…).find@436:58`](history-archive.test.mjs.md#s-436-58-436-100)（436 行）
- [`回调:test@432:83.回调:marker.sourceEventSeqs.find@438:44`](history-archive.test.mjs.md#s-438-44-438-88)（438 行）
- [`回调:test@432:83.回调:t.after@442:12`](history-archive.test.mjs.md#s-442-12-442-35)（442 行）
- [`回调:test@472:82`](history-archive.test.mjs.md#s-472-82-508-3)（472 行）
- [`回调:test@472:82.回调:t.after@474:12`](history-archive.test.mjs.md#s-474-12-474-35)（474 行）
- [`回调:test@472:82.回调:events.find@478:31`](history-archive.test.mjs.md#s-478-31-478-73)（478 行）
- [`回调:test@472:82.回调:marker.sourceEventSeqs.find@479:48`](history-archive.test.mjs.md#s-479-48-479-90)（479 行）
- [`回调:test@472:82.entry`](history-archive.test.mjs.md#s-481-20-482-60)（481 行）
- [`回调:test@511:77`](history-archive.test.mjs.md#s-511-77-556-1)（511 行）
- [`回调:test@511:77.回调:t.after@514:10`](history-archive.test.mjs.md#s-514-10-514-33)（514 行）
- [`回调:test@511:77.回调:session.snapshotEvents(…).find@517:47`](history-archive.test.mjs.md#s-517-47-517-89)（517 行）
- [`回调:test@511:77.回调:marker.sourceEventSeqs.find@519:42`](history-archive.test.mjs.md#s-519-42-519-86)（519 行）
- [`回调:test@511:77.回调:assert.rejects@540:23`](history-archive.test.mjs.md#s-540-23-540-94)（540 行）
- [`回调:test@511:77.回调:parsed.source.some@555:31`](history-archive.test.mjs.md#s-555-31-555-57)（555 行）
- [`回调:test@558:62`](history-archive.test.mjs.md#s-558-62-606-1)（558 行）
- [`回调:test@558:62.回调:root.on@562:27`](history-archive.test.mjs.md#s-562-27-562-35)（562 行）
- [`回调:test@558:62.runMaintenance`](history-archive.test.mjs.md#s-580-63-582-3)（580 行）
- [`回调:test@558:62.回调:t.after@585:10`](history-archive.test.mjs.md#s-585-10-585-78)（585 行）
- [`syntheticArchive`](history-archive.test.mjs.md#s-608-0-620-1)（608 行）
- [`回调:test@622:84`](history-archive.test.mjs.md#s-622-84-659-1)（622 行）
- [`回调:test@622:84.回调:t.after@624:10`](history-archive.test.mjs.md#s-624-10-624-33)（624 行）
- [`回调:test@622:84.回调:events.findIndex@628:37`](history-archive.test.mjs.md#s-628-37-628-73)（628 行）
- [`回调:test@622:84.回调:events.findIndex@629:35`](history-archive.test.mjs.md#s-629-35-629-69)（629 行）
- [`回调:test@622:84.回调:events.slice(…).map@631:9`](history-archive.test.mjs.md#s-631-9-631-27)（631 行）
- [`回调:test@622:84.回调:events.slice(…).map(…).filter@631:36`](history-archive.test.mjs.md#s-631-36-631-62)（631 行）
- [`回调:test@622:84.回调:assert.rejects@650:23`](history-archive.test.mjs.md#s-650-23-650-63)（650 行）
- [`回调:test@622:84.回调:assert.rejects@652:23`](history-archive.test.mjs.md#s-652-23-652-68)（652 行）
- [`回调:test@622:84.回调:assert.rejects@653:23`](history-archive.test.mjs.md#s-653-23-653-89)（653 行）
- [`回调:test@622:84.回调:archive.archive(…).catch@656:94`](history-archive.test.mjs.md#s-656-94-656-108)（656 行）
- [`回调:test@661:53`](history-archive.test.mjs.md#s-661-53-725-1)（661 行）
- [`回调:test@661:53.回调:t.after@663:10`](history-archive.test.mjs.md#s-663-10-663-33)（663 行）
- [`回调:test@661:53.回调:assert.rejects@713:23`](history-archive.test.mjs.md#s-713-23-713-57)（713 行）
- [`回调:test@661:53.回调:assert.rejects@723:23`](history-archive.test.mjs.md#s-723-23-723-57)（723 行）
- [`回调:test@661:53.回调:assert.rejects@724:23`](history-archive.test.mjs.md#s-724-23-724-58)（724 行）
- [`回调:test@727:65`](history-archive.test.mjs.md#s-727-65-745-1)（727 行）
- [`回调:test@727:65.回调:t.after@729:10`](history-archive.test.mjs.md#s-729-10-729-33)（729 行）
- [`回调:test@747:75`](history-archive.test.mjs.md#s-747-75-760-1)（747 行）
- [`回调:test@747:75.回调:t.after@749:10`](history-archive.test.mjs.md#s-749-10-749-33)（749 行）
- [`回调:test@747:75.回调:result.matches.map@759:38`](history-archive.test.mjs.md#s-759-38-759-56)（759 行）
- [`回调:test@762:59`](history-archive.test.mjs.md#s-762-59-781-1)（762 行）
- [`回调:test@762:59.回调:t.after@764:10`](history-archive.test.mjs.md#s-764-10-764-33)（764 行）
- [`回调:test@762:59.回调:assert.rejects@777:23`](history-archive.test.mjs.md#s-777-23-777-60)（777 行）
- [`回调:test@762:59.回调:assert.rejects@778:23`](history-archive.test.mjs.md#s-778-23-778-70)（778 行）
- [`回调:test@762:59.回调:assert.rejects@779:23`](history-archive.test.mjs.md#s-779-23-779-61)（779 行）
- [`回调:test@762:59.回调:assert.rejects@780:23`](history-archive.test.mjs.md#s-780-23-780-62)（780 行）

<a id="s-18-13-19-45"></a>
### `text`

[源码 18–19 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/history-archive.test.mjs#L18) · ArrowFunctionExpression

规范化或读取文本值；所处模块决定是校验、展示还是 AST 源码切片。

```javascript
text(id, role, value, source)
```

**输入**

- `id` — `id`：当前模块的对象身份。
- `role` — `role`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。
- `value` — `value`：当前辅助函数要处理的值；具体类型由检查和调用者决定。
- `source` — `source`：原始来源或源文本，语义随模块而定。

**返回路径（源码直接表达式）**

- `{ id, role, source, content: [{ type: 'text', text: value }] }`

<a id="s-21-103-102-1"></a>
### `回调:test@21:103`

[源码 21–102 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/history-archive.test.mjs#L21) · ArrowFunctionExpression

验证场景：native Surface archive removes old chat and tool content while V4 replay keeps original events。通过本测试中的断言检查结果，而不是把函数正常返回当成正确性证明。

```javascript
async 回调:test@21:103(t)
```

**输入**

- `t` — `t`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`Context`、`SessionStore`、`sessions.create`、`tmpdir`、`root.on`、`session.append`、`text`、`ˋprivate question ${turn}ˋ.repeat`、`'private tool result'.repeat`、`ˋprivate answer ${turn}ˋ.repeat`、`root.provide`、`root.set`、`Map`、`createHistoryArchive`、`t.after`、`JSON.stringify`、`session.snapshotEvents`、`archive.inspect`、`assert.equal`、`archive.archive`、`assert.ok`、`archive.summary`、`assert.doesNotMatch`、`session.deriveMessages`、`visible.includes`、`'private question 1'.repeat`、`'old user 1'.repeat`、`assert.match`、`session.snapshotEvents(…).slice`、`archive.read`、`assert.deepEqual`、`assert.rejects`、`Array.from(…).slice(…).join`、`Array.from(…).slice`、`Array.from`、`restoreReleasedV4Artifact`、`structuredClone`、`replaySession`、`replay.deriveMessages`。

<a id="s-25-27-25-35"></a>
### `回调:test@21:103.回调:root.on@25:27`

[源码 25–25 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/history-archive.test.mjs#L25) · ArrowFunctionExpression

处理该位置登记的宿主/流事件。它属于 回调:test@21:103 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:root.on@25:27()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

<a id="s-51-63-53-3"></a>
### `回调:test@21:103.runMaintenance`

[源码 51–53 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/history-archive.test.mjs#L51) · FunctionExpression

在隔离预览的合成宿主中运行维护动作。

```javascript
async runMaintenance(work)
```

**输入**

- `work` — `work`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `work(new AbortController().signal)`

**直接调用**：`work`、`AbortController`。

<a id="s-56-10-56-78"></a>
### `回调:test@21:103.回调:t.after@56:10`

[源码 56–56 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/history-archive.test.mjs#L56) · ArrowFunctionExpression

执行 t.after 在此位置委托的工作。它属于 回调:test@21:103 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
async 回调:t.after@56:10()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`archive.dispose`、`root.fiber.dispose`。

<a id="s-84-23-84-74"></a>
### `回调:test@21:103.回调:assert.rejects@84:23`

[源码 84–84 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/history-archive.test.mjs#L84) · ArrowFunctionExpression

执行 assert.rejects 在此位置委托的工作。它属于 回调:test@21:103 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:assert.rejects@84:23()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `archive.read('different-session', result.ref)`

**直接调用**：`archive.read`。

<a id="s-104-83-160-1"></a>
### `回调:test@104:83`

[源码 104–160 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/history-archive.test.mjs#L104) · ArrowFunctionExpression

验证场景：next real AgentLoop request uses archived Surface rather than the old chat。通过本测试中的断言检查结果，而不是把函数正常返回当成正确性证明。

```javascript
async 回调:test@104:83(t)
```

**输入**

- `t` — `t`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`Context`、`SessionStore`、`SessionProjectionRegistry`、`root.plugin`、`LlmRuntime`、`useNativeTools`、`ToolRuntime`、`llm.registerAdapter`、`OfflineAdapter`、`root.on`、`createHistoryArchive`、`agents.create`、`tmpdir`、`t.after`、`agent.followup`、`text`、`ˋold user ${index}ˋ.repeat`、`agent.whenIdle`、`assert.match`、`JSON.stringify`、`requests.at`、`archive.archive`、`assert.ok`、`agent.session.snapshotEvents(…).find`、`agent.session.snapshotEvents`、`marker.data.content.find`、`assert.equal`、`markerText.includes`、`markerText.split(…).find`、`markerText.split`、`JSON.parse`、`metaLine.slice`、`sent.includes`、`'old user 1'.repeat`。

<a id="s-114-2-121-3"></a>
### `回调:test@104:83.OfflineAdapter`

[源码 114–121 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/history-archive.test.mjs#L114) · ClassDeclaration · 继承 `LlmAdapter`

内部辅助声明 OfflineAdapter，服务于本文件上方列出的测试场景。输入、返回和直接调用见下方；没有独立对外权限。

```javascript
OfflineAdapter()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- 类定义；实例初始化与公开方法分别列在下方。

<a id="s-115-17-120-5"></a>
### `回调:test@104:83.OfflineAdapter.stream`

[源码 115–120 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/history-archive.test.mjs#L115) · FunctionExpression

内部辅助声明 stream，服务于本文件上方列出的测试场景。输入、返回和直接调用见下方；没有独立对外权限。

```javascript
async *stream()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

<a id="s-123-24-126-3"></a>
### `回调:test@104:83.回调:root.on@123:24`

[源码 123–126 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/history-archive.test.mjs#L123) · ArrowFunctionExpression

处理该位置登记的宿主/流事件。它属于 回调:test@104:83 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:root.on@123:24(options, next)
```

**输入**

- `options` — `options`：当前入口支持的可选字段对象；不意味着任意键都接受。
- `next` — `next`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `next()`

**直接调用**：`requests.push`、`structuredClone`、`next`。

<a id="s-127-27-127-35"></a>
### `回调:test@104:83.回调:root.on@127:27`

[源码 127–127 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/history-archive.test.mjs#L127) · ArrowFunctionExpression

处理该位置登记的宿主/流事件。它属于 回调:test@104:83 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:root.on@127:27()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

<a id="s-132-10-132-102"></a>
### `回调:test@104:83.回调:t.after@132:10`

[源码 132–132 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/history-archive.test.mjs#L132) · ArrowFunctionExpression

执行 t.after 在此位置委托的工作。它属于 回调:test@104:83 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
async 回调:t.after@132:10()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`archive.dispose`、`handle.dispose`、`root.fiber.dispose`。

<a id="s-143-53-143-95"></a>
### `回调:test@104:83.回调:agent.session.snapshotEvents(…).find@143:53`

[源码 143–143 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/history-archive.test.mjs#L143) · ArrowFunctionExpression

找到第一项匹配项。它属于 回调:test@104:83 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:agent.session.snapshotEvents(…).find@143:53(event)
```

**输入**

- `event` — `event`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `event.surfaceOp?.op === 'replace'`

<a id="s-145-46-145-76"></a>
### `回调:test@104:83.回调:marker.data.content.find@145:46`

[源码 145–145 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/history-archive.test.mjs#L145) · ArrowFunctionExpression

找到第一项匹配项。它属于 回调:test@104:83 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:marker.data.content.find@145:46(block)
```

**输入**

- `block` — `block`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `block.type === 'text'`

<a id="s-147-47-147-80"></a>
### `回调:test@104:83.回调:markerText.split(…).find@147:47`

[源码 147–147 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/history-archive.test.mjs#L147) · ArrowFunctionExpression

找到第一项匹配项。它属于 回调:test@104:83 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:markerText.split(…).find@147:47(line)
```

**输入**

- `line` — `line`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `line.startsWith('meta: ')`

**直接调用**：`line.startsWith`。

<a id="s-164-17-168-1"></a>
### `deferred`

[源码 164–168 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/history-archive.test.mjs#L164) · ArrowFunctionExpression

内部辅助声明 deferred，服务于本文件上方列出的测试场景。输入、返回和直接调用见下方；没有独立对外权限。

```javascript
deferred()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `{ promise, resolve }`

静态可见返回形状（不含被调方法及展开字段的完整类型）：

- `对象字段：promise、resolve`

**直接调用**：`Promise`。

<a id="s-166-30-166-57"></a>
### `deferred.匿名函数@166`

[源码 166–166 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/history-archive.test.mjs#L166) · ArrowFunctionExpression

在当前声明内提供一个就地转换、排序或延迟动作。它没有独立公开接口，调用条件由包围它的声明决定；具体输入与返回表达式见下方。

```javascript
匿名函数@166(done)
```

**输入**

- `done` — `done`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

<a id="s-171-57-218-3"></a>
### `回调:test@171:57`

[源码 171–218 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/history-archive.test.mjs#L171) · ArrowFunctionExpression

执行 test 在此位置委托的工作。它属于 回调:test@171:57 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
async 回调:test@171:57(t)
```

**输入**

- `t` — `t`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`historyFixture`、`t.after`、`archive.archive`、`deferred`、`root.provide`、`root.set`、`root.on`、`assert.rejects`、`archive.dispose(…).then`、`archive.dispose`、`Promise`、`assert.equal`、`release.resolve`、`Promise.all`。

<a id="s-173-12-173-35"></a>
### `回调:test@171:57.回调:t.after@173:12`

[源码 173–173 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/history-archive.test.mjs#L173) · ArrowFunctionExpression

执行 t.after 在此位置委托的工作。它属于 回调:test@171:57 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:t.after@173:12()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `fixture.dispose()`

**直接调用**：`fixture.dispose`。

<a id="s-180-12-180-35"></a>
### `回调:test@171:57.回调:t.after@180:12`

[源码 180–180 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/history-archive.test.mjs#L180) · ArrowFunctionExpression

执行 t.after 在此位置委托的工作。它属于 回调:test@171:57 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:t.after@180:12()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `release.resolve()`

**直接调用**：`release.resolve`。

<a id="s-183-56-185-7"></a>
### `回调:test@171:57.resolveAgent`

[源码 183–185 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/history-archive.test.mjs#L183) · FunctionExpression

内部辅助声明 resolveAgent，服务于本文件上方列出的测试场景。输入、返回和直接调用见下方；没有独立对外权限。

```javascript
async resolveAgent()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `{ agent }`

静态可见返回形状（不含被调方法及展开字段的完整类型）：

- `对象字段：agent`

**直接调用**：`entered.resolve`。

<a id="s-187-29-190-7"></a>
### `回调:test@171:57.匿名函数@187`

[源码 187–190 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/history-archive.test.mjs#L187) · ArrowFunctionExpression

在当前声明内提供一个就地转换、排序或延迟动作。它没有独立公开接口，调用条件由包围它的声明决定；具体输入与返回表达式见下方。

```javascript
async 匿名函数@187(work)
```

**输入**

- `work` — `work`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `work(new AbortController().signal)`

**直接调用**：`entered.resolve`、`work`、`AbortController`。

<a id="s-193-31-199-7"></a>
### `回调:test@171:57.回调:root.on@193:31`

[源码 193–199 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/history-archive.test.mjs#L193) · ArrowFunctionExpression

处理该位置登记的宿主/流事件。它属于 回调:test@171:57 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
async 回调:root.on@193:31()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`entered.resolve`。

<a id="s-205-44-205-70"></a>
### `回调:test@171:57.回调:archive.dispose(…).then@205:44`

[源码 205–205 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/history-archive.test.mjs#L205) · ArrowFunctionExpression

处理前一异步操作成功结果。它属于 回调:test@171:57 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:archive.dispose(…).then@205:44()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

<a id="s-206-22-206-48"></a>
### `回调:test@171:57.匿名函数@206`

[源码 206–206 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/history-archive.test.mjs#L206) · ArrowFunctionExpression

在当前声明内提供一个就地转换、排序或延迟动作。它没有独立公开接口，调用条件由包围它的声明决定；具体输入与返回表达式见下方。

```javascript
匿名函数@206(done)
```

**输入**

- `done` — `done`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `setImmediate(done)`

**直接调用**：`setImmediate`。

<a id="s-216-22-216-48"></a>
### `回调:test@171:57.匿名函数@216`

[源码 216–216 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/history-archive.test.mjs#L216) · ArrowFunctionExpression

在当前声明内提供一个就地转换、排序或延迟动作。它没有独立公开接口，调用条件由包围它的声明决定；具体输入与返回表达式见下方。

```javascript
匿名函数@216(done)
```

**输入**

- `done` — `done`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `setImmediate(done)`

**直接调用**：`setImmediate`。

<a id="s-221-71-236-1"></a>
### `回调:test@221:71`

[源码 221–236 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/history-archive.test.mjs#L221) · ArrowFunctionExpression

验证场景：archive reserves its session while agent resolution is pending。通过本测试中的断言检查结果，而不是把函数正常返回当成正确性证明。

```javascript
async 回调:test@221:71(t)
```

**输入**

- `t` — `t`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`historyFixture`、`t.after`、`deferred`、`root.provide`、`root.set`、`archive.archive`、`assert.rejects`、`release.resolve`、`assert.equal`。

<a id="s-223-10-223-33"></a>
### `回调:test@221:71.回调:t.after@223:10`

[源码 223–223 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/history-archive.test.mjs#L223) · ArrowFunctionExpression

执行 t.after 在此位置委托的工作。它属于 回调:test@221:71 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:t.after@223:10()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `fixture.dispose()`

**直接调用**：`fixture.dispose`。

<a id="s-226-10-226-33"></a>
### `回调:test@221:71.回调:t.after@226:10`

[源码 226–226 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/history-archive.test.mjs#L226) · ArrowFunctionExpression

执行 t.after 在此位置委托的工作。它属于 回调:test@221:71 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:t.after@226:10()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `release.resolve()`

**直接调用**：`release.resolve`。

<a id="s-228-52-230-3"></a>
### `回调:test@221:71.resolveAgent`

[源码 228–230 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/history-archive.test.mjs#L228) · FunctionExpression

内部辅助声明 resolveAgent，服务于本文件上方列出的测试场景。输入、返回和直接调用见下方；没有独立对外权限。

```javascript
async resolveAgent()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `{ agent }`

静态可见返回形状（不含被调方法及展开字段的完整类型）：

- `对象字段：agent`

**直接调用**：`entered.resolve`。

<a id="s-238-76-248-1"></a>
### `回调:test@238:76`

[源码 238–248 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/history-archive.test.mjs#L238) · ArrowFunctionExpression

验证场景：host cancellation during the first flush prevents an archive append。通过本测试中的断言检查结果，而不是把函数正常返回当成正确性证明。

```javascript
async 回调:test@238:76(t)
```

**输入**

- `t` — `t`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`historyFixture`、`t.after`、`AbortController`、`root.on`、`assert.rejects`、`archive.archive`、`assert.equal`。

<a id="s-240-10-240-33"></a>
### `回调:test@238:76.回调:t.after@240:10`

[源码 240–240 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/history-archive.test.mjs#L240) · ArrowFunctionExpression

执行 t.after 在此位置委托的工作。它属于 回调:test@238:76 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:t.after@240:10()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `fixture.dispose()`

**直接调用**：`fixture.dispose`。

<a id="s-243-25-243-56"></a>
### `回调:test@238:76.匿名函数@243`

[源码 243–243 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/history-archive.test.mjs#L243) · ArrowFunctionExpression

在当前声明内提供一个就地转换、排序或延迟动作。它没有独立公开接口，调用条件由包围它的声明决定；具体输入与返回表达式见下方。

```javascript
匿名函数@243(work)
```

**输入**

- `work` — `work`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `work(controller.signal)`

**直接调用**：`work`。

<a id="s-244-27-244-51"></a>
### `回调:test@238:76.回调:root.on@244:27`

[源码 244–244 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/history-archive.test.mjs#L244) · ArrowFunctionExpression

处理该位置登记的宿主/流事件。它属于 回调:test@238:76 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:root.on@244:27()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `controller.abort()`

**直接调用**：`controller.abort`。

<a id="s-253-89-288-3"></a>
### `回调:test@253:89`

[源码 253–288 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/history-archive.test.mjs#L253) · ArrowFunctionExpression

执行 test 在此位置委托的工作。它属于 回调:test@253:89 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
async 回调:test@253:89(t)
```

**输入**

- `t` — `t`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`historyFixture`、`t.after`、`session.snapshotEvents`、`session.append`、`text`、`structuredClone`、`session.deriveMessages`、`assert.equal`、`selectArchiveSpan`、`assert.rejects`、`archive.archive`、`assert.deepEqual`、`session.deriveMessages(…).slice`、`original.slice`、`restoreReleasedV4Artifact`、`replaySession`、`replay.deriveMessages`。

<a id="s-255-12-255-35"></a>
### `回调:test@253:89.回调:t.after@255:12`

[源码 255–255 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/history-archive.test.mjs#L255) · ArrowFunctionExpression

执行 t.after 在此位置委托的工作。它属于 回调:test@253:89 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:t.after@255:12()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `fixture.dispose()`

**直接调用**：`fixture.dispose`。

<a id="s-291-0-328-1"></a>
### `historyFixture`

[源码 291–328 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/history-archive.test.mjs#L291) · FunctionDeclaration

内部辅助声明 historyFixture，服务于本文件上方列出的测试场景。输入、返回和直接调用见下方；没有独立对外权限。

```javascript
historyFixture(options = {})
```

**输入**

- `options = {}` — `options`：当前入口支持的可选字段对象；不意味着任意键都接受。

**返回路径（源码直接表达式）**

- `{ root, session, agent, archive, async dispose() { await archive.dispose(); await root.fiber.dispose(); } }`

静态可见返回形状（不含被调方法及展开字段的完整类型）：

- `对象字段：root、session、agent、archive、dispose`

**直接调用**：`Context`、`SessionStore`、`sessions.create`、`tmpdir`、`root.on`、`session.append`、`text`、`ˋprivate question ${turn}ˋ.repeat`、`'private tool result'.repeat`、`ˋprivate answer ${turn}ˋ.repeat`、`root.provide`、`root.set`、`Map`、`createHistoryArchive`。

<a id="s-295-27-295-35"></a>
### `historyFixture.回调:root.on@295:27`

[源码 295–295 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/history-archive.test.mjs#L295) · ArrowFunctionExpression

处理该位置登记的宿主/流事件。它属于 historyFixture 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:root.on@295:27()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

<a id="s-321-63-323-3"></a>
### `historyFixture.runMaintenance`

[源码 321–323 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/history-archive.test.mjs#L321) · FunctionExpression

在隔离预览的合成宿主中运行维护动作。

```javascript
async runMaintenance(work)
```

**输入**

- `work` — `work`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `work(new AbortController().signal)`

**直接调用**：`work`、`AbortController`。

<a id="s-327-17-327-76"></a>
### `historyFixture.dispose`

[源码 327–327 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/history-archive.test.mjs#L327) · FunctionExpression

卸载当前模块，取消订阅并清理排队或在途资源。

```javascript
async dispose()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`archive.dispose`、`root.fiber.dispose`。

<a id="s-330-59-358-1"></a>
### `回调:test@330:59`

[源码 330–358 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/history-archive.test.mjs#L330) · ArrowFunctionExpression

验证场景：archive request_id replays without a second marker。通过本测试中的断言检查结果，而不是把函数正常返回当成正确性证明。

```javascript
async 回调:test@330:59(t)
```

**输入**

- `t` — `t`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`historyFixture`、`t.after`、`fixture.root.on`、`archive.archive`、`assert.equal`、`assert.deepEqual`、`assert.ok`、`archive.list`、`session.snapshotEvents(…).filter`、`session.snapshotEvents`。

<a id="s-332-10-332-33"></a>
### `回调:test@330:59.回调:t.after@332:10`

[源码 332–332 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/history-archive.test.mjs#L332) · ArrowFunctionExpression

执行 t.after 在此位置委托的工作。它属于 回调:test@330:59 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:t.after@332:10()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `fixture.dispose()`

**直接调用**：`fixture.dispose`。

<a id="s-335-35-335-58"></a>
### `回调:test@330:59.回调:fixture.root.on@335:35`

[源码 335–335 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/history-archive.test.mjs#L335) · ArrowFunctionExpression

处理该位置登记的宿主/流事件。它属于 回调:test@330:59 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:fixture.root.on@335:35()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

<a id="s-356-50-356-92"></a>
### `回调:test@330:59.回调:session.snapshotEvents(…).filter@356:50`

[源码 356–356 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/history-archive.test.mjs#L356) · ArrowFunctionExpression

筛选保留项。它属于 回调:test@330:59 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:session.snapshotEvents(…).filter@356:50(event)
```

**输入**

- `event` — `event`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `event.surfaceOp?.op === 'replace'`

<a id="s-360-70-370-1"></a>
### `回调:test@360:70`

[源码 360–370 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/history-archive.test.mjs#L360) · ArrowFunctionExpression

验证场景：archive rejects a stale expected_surface_seq before appending。通过本测试中的断言检查结果，而不是把函数正常返回当成正确性证明。

```javascript
async 回调:test@360:70(t)
```

**输入**

- `t` — `t`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`historyFixture`、`t.after`、`archive.inspect`、`assert.equal`、`assert.rejects`、`session.snapshotEvents(…).filter`、`session.snapshotEvents`、`archive.archive`。

<a id="s-362-10-362-33"></a>
### `回调:test@360:70.回调:t.after@362:10`

[源码 362–362 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/history-archive.test.mjs#L362) · ArrowFunctionExpression

执行 t.after 在此位置委托的工作。它属于 回调:test@360:70 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:t.after@362:10()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `fixture.dispose()`

**直接调用**：`fixture.dispose`。

<a id="s-366-23-366-88"></a>
### `回调:test@360:70.回调:assert.rejects@366:23`

[源码 366–366 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/history-archive.test.mjs#L366) · ArrowFunctionExpression

执行 assert.rejects 在此位置委托的工作。它属于 回调:test@360:70 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:assert.rejects@366:23()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `archive.archive(agent.id, 2, { expected_surface_seq: 999 })`

**直接调用**：`archive.archive`。

<a id="s-367-47-367-89"></a>
### `回调:test@360:70.回调:session.snapshotEvents(…).filter@367:47`

[源码 367–367 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/history-archive.test.mjs#L367) · ArrowFunctionExpression

筛选保留项。它属于 回调:test@360:70 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:session.snapshotEvents(…).filter@367:47(event)
```

**输入**

- `event` — `event`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `event.surfaceOp?.op === 'replace'`

<a id="s-372-64-378-1"></a>
### `回调:test@372:64`

[源码 372–378 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/history-archive.test.mjs#L372) · ArrowFunctionExpression

验证场景：same request_id with a different keep_turns is rejected。通过本测试中的断言检查结果，而不是把函数正常返回当成正确性证明。

```javascript
async 回调:test@372:64(t)
```

**输入**

- `t` — `t`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`historyFixture`、`t.after`、`archive.archive`、`assert.rejects`。

<a id="s-374-10-374-33"></a>
### `回调:test@372:64.回调:t.after@374:10`

[源码 374–374 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/history-archive.test.mjs#L374) · ArrowFunctionExpression

执行 t.after 在此位置委托的工作。它属于 回调:test@372:64 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:t.after@374:10()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `fixture.dispose()`

**直接调用**：`fixture.dispose`。

<a id="s-377-23-377-82"></a>
### `回调:test@372:64.回调:assert.rejects@377:23`

[源码 377–377 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/history-archive.test.mjs#L377) · ArrowFunctionExpression

执行 assert.rejects 在此位置委托的工作。它属于 回调:test@372:64 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:assert.rejects@377:23()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `archive.archive(agent.id, 1, { request_id: 'req-2' })`

**直接调用**：`archive.archive`。

<a id="s-380-51-414-1"></a>
### `回调:test@380:51`

[源码 380–414 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/history-archive.test.mjs#L380) · ArrowFunctionExpression

验证场景：history_list exposes bounded metadata only。通过本测试中的断言检查结果，而不是把函数正常返回当成正确性证明。

```javascript
async 回调:test@380:51(t)
```

**输入**

- `t` — `t`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`historyFixture`、`t.after`、`archive.archive`、`session.snapshotEvents(…).find`、`session.snapshotEvents`、`archive.list`、`assert.equal`、`marker.sourceEventSeqs.at`、`JSON.stringify(…).includes`、`JSON.stringify`、`marker.data.content.computed.text.split(…).find`、`marker.data.content.computed.text.split`、`JSON.parse`、`metaLine.slice`、`assert.match`、`assert.ok`、`assert.deepEqual`、`Object.keys(…).sort`、`Object.keys`、`assert.rejects`。

<a id="s-382-10-382-33"></a>
### `回调:test@380:51.回调:t.after@382:10`

[源码 382–382 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/history-archive.test.mjs#L382) · ArrowFunctionExpression

执行 t.after 在此位置委托的工作。它属于 回调:test@380:51 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:t.after@382:10()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `fixture.dispose()`

**直接调用**：`fixture.dispose`。

<a id="s-385-47-385-89"></a>
### `回调:test@380:51.回调:session.snapshotEvents(…).find@385:47`

[源码 385–385 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/history-archive.test.mjs#L385) · ArrowFunctionExpression

找到第一项匹配项。它属于 回调:test@380:51 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:session.snapshotEvents(…).find@385:47(event)
```

**输入**

- `event` — `event`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `event.surfaceOp?.op === 'replace'`

<a id="s-396-64-396-97"></a>
### `回调:test@380:51.回调:marker.data.content.computed.text.split(…).find@396:64`

[源码 396–396 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/history-archive.test.mjs#L396) · ArrowFunctionExpression

找到第一项匹配项。它属于 回调:test@380:51 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:marker.data.content.computed.text.split(…).find@396:64(line)
```

**输入**

- `line` — `line`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `line.startsWith('meta: ')`

**直接调用**：`line.startsWith`。

<a id="s-412-23-412-54"></a>
### `回调:test@380:51.回调:assert.rejects@412:23`

[源码 412–412 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/history-archive.test.mjs#L412) · ArrowFunctionExpression

执行 assert.rejects 在此位置委托的工作。它属于 回调:test@380:51 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:assert.rejects@412:23()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `archive.list(agent.id, 0)`

**直接调用**：`archive.list`。

<a id="s-413-23-413-56"></a>
### `回调:test@380:51.回调:assert.rejects@413:23`

[源码 413–413 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/history-archive.test.mjs#L413) · ArrowFunctionExpression

执行 assert.rejects 在此位置委托的工作。它属于 回调:test@380:51 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:assert.rejects@413:23()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `archive.list(agent.id, 101)`

**直接调用**：`archive.list`。

<a id="s-416-59-429-1"></a>
### `回调:test@416:59`

[源码 416–429 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/history-archive.test.mjs#L416) · ArrowFunctionExpression

验证场景：history_read with seq returns one original message。通过本测试中的断言检查结果，而不是把函数正常返回当成正确性证明。

```javascript
async 回调:test@416:59(t)
```

**输入**

- `t` — `t`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`historyFixture`、`t.after`、`archive.archive`、`session.snapshotEvents(…).find`、`session.snapshotEvents`、`archive.read`、`assert.equal`、`assert.match`、`JSON.stringify`、`assert.rejects`。

<a id="s-418-10-418-33"></a>
### `回调:test@416:59.回调:t.after@418:10`

[源码 418–418 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/history-archive.test.mjs#L418) · ArrowFunctionExpression

执行 t.after 在此位置委托的工作。它属于 回调:test@416:59 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:t.after@418:10()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `fixture.dispose()`

**直接调用**：`fixture.dispose`。

<a id="s-421-47-421-89"></a>
### `回调:test@416:59.回调:session.snapshotEvents(…).find@421:47`

[源码 421–421 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/history-archive.test.mjs#L421) · ArrowFunctionExpression

找到第一项匹配项。它属于 回调:test@416:59 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:session.snapshotEvents(…).find@421:47(event)
```

**输入**

- `event` — `event`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `event.surfaceOp?.op === 'replace'`

<a id="s-428-23-428-80"></a>
### `回调:test@416:59.回调:assert.rejects@428:23`

[源码 428–428 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/history-archive.test.mjs#L428) · ArrowFunctionExpression

执行 assert.rejects 在此位置委托的工作。它属于 回调:test@416:59 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:assert.rejects@428:23()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `archive.read(agent.id, result.ref, 0, 65536, 99999)`

**直接调用**：`archive.read`。

<a id="s-432-83-464-3"></a>
### `回调:test@432:83`

[源码 432–464 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/history-archive.test.mjs#L432) · ArrowFunctionExpression

执行 test 在此位置委托的工作。它属于 回调:test@432:83 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
async 回调:test@432:83(t)
```

**输入**

- `t` — `t`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`historyFixture`、`t.after`、`baseline.archive.archive`、`baseline.session.snapshotEvents(…).find`、`baseline.session.snapshotEvents`、`marker.sourceEventSeqs.find`、`baseline.archive.read`、`JSON.stringify`、`'a'.repeat`、`archive.archive`、`session.deriveEventMessage`、`session.snapshotEvents`、`assert.equal`、`assert.ok`、`Buffer.byteLength`、`assert.deepEqual`、`archive.read`、`[...serialized].slice(…).join`、`[...serialized].slice`。

<a id="s-434-12-434-36"></a>
### `回调:test@432:83.回调:t.after@434:12`

[源码 434–434 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/history-archive.test.mjs#L434) · ArrowFunctionExpression

执行 t.after 在此位置委托的工作。它属于 回调:test@432:83 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:t.after@434:12()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `baseline.dispose()`

**直接调用**：`baseline.dispose`。

<a id="s-436-58-436-100"></a>
### `回调:test@432:83.回调:baseline.session.snapshotEvents(…).find@436:58`

[源码 436–436 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/history-archive.test.mjs#L436) · ArrowFunctionExpression

找到第一项匹配项。它属于 回调:test@432:83 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:baseline.session.snapshotEvents(…).find@436:58(event)
```

**输入**

- `event` — `event`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `event.surfaceOp?.op === 'replace'`

<a id="s-438-44-438-88"></a>
### `回调:test@432:83.回调:marker.sourceEventSeqs.find@438:44`

[源码 438–438 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/history-archive.test.mjs#L438) · ArrowFunctionExpression

找到第一项匹配项。它属于 回调:test@432:83 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:marker.sourceEventSeqs.find@438:44(node)
```

**输入**

- `node` — `node`：当前 AST 或证据遍历节点。

**返回路径（源码直接表达式）**

- `events[node]?.type === 'tool/result'`

<a id="s-442-12-442-35"></a>
### `回调:test@432:83.回调:t.after@442:12`

[源码 442–442 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/history-archive.test.mjs#L442) · ArrowFunctionExpression

执行 t.after 在此位置委托的工作。它属于 回调:test@432:83 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:t.after@442:12()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `fixture.dispose()`

**直接调用**：`fixture.dispose`。

<a id="s-472-82-508-3"></a>
### `回调:test@472:82`

[源码 472–508 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/history-archive.test.mjs#L472) · ArrowFunctionExpression

执行 test 在此位置委托的工作。它属于 回调:test@472:82 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
async 回调:test@472:82(t)
```

**输入**

- `t` — `t`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`historyFixture`、`t.after`、`archive.archive`、`session.snapshotEvents`、`events.find`、`marker.sourceEventSeqs.find`、`JSON.stringify`、`marker.sourceEventSeqs.map`、`entry`、`archive.read`、`assert.ok`、`Buffer.byteLength`、`assert.equal`。

<a id="s-474-12-474-35"></a>
### `回调:test@472:82.回调:t.after@474:12`

[源码 474–474 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/history-archive.test.mjs#L474) · ArrowFunctionExpression

执行 t.after 在此位置委托的工作。它属于 回调:test@472:82 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:t.after@474:12()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `fixture.dispose()`

**直接调用**：`fixture.dispose`。

<a id="s-478-31-478-73"></a>
### `回调:test@472:82.回调:events.find@478:31`

[源码 478–478 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/history-archive.test.mjs#L478) · ArrowFunctionExpression

找到第一项匹配项。它属于 回调:test@472:82 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:events.find@478:31(event)
```

**输入**

- `event` — `event`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `event.surfaceOp?.op === 'replace'`

<a id="s-479-48-479-90"></a>
### `回调:test@472:82.回调:marker.sourceEventSeqs.find@479:48`

[源码 479–479 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/history-archive.test.mjs#L479) · ArrowFunctionExpression

找到第一项匹配项。它属于 回调:test@472:82 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:marker.sourceEventSeqs.find@479:48(seq)
```

**输入**

- `seq` — `seq`：宿主事件或步骤的序号。

**返回路径（源码直接表达式）**

- `events[seq]?.type === 'tool/result'`

<a id="s-481-20-482-60"></a>
### `回调:test@472:82.entry`

[源码 481–482 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/history-archive.test.mjs#L481) · ArrowFunctionExpression

内部辅助声明 entry，服务于本文件上方列出的测试场景。输入、返回和直接调用见下方；没有独立对外权限。

```javascript
entry(node)
```

**输入**

- `node` — `node`：当前 AST 或证据遍历节点。

**返回路径（源码直接表达式）**

- `{ seq: node, type: events[node].type, message: session.deriveEventMessage(events[node]) }`

**直接调用**：`session.deriveEventMessage`。

<a id="s-511-77-556-1"></a>
### `回调:test@511:77`

[源码 511–556 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/history-archive.test.mjs#L511) · ArrowFunctionExpression

验证场景：history_read paginates oversized messages within the response budget。通过本测试中的断言检查结果，而不是把函数正常返回当成正确性证明。

```javascript
async 回调:test@511:77(t)
```

**输入**

- `t` — `t`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`'中文🌏'.repeat`、`historyFixture`、`t.after`、`archive.archive`、`session.snapshotEvents(…).find`、`session.snapshotEvents`、`marker.sourceEventSeqs.find`、`assert.ok`、`JSON.stringify`、`session.deriveEventMessage`、`archive.read`、`assert.equal`、`assert.match`、`Buffer.byteLength`、`assert.rejects`、`JSON.parse`、`parsed.source.some`。

<a id="s-514-10-514-33"></a>
### `回调:test@511:77.回调:t.after@514:10`

[源码 514–514 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/history-archive.test.mjs#L514) · ArrowFunctionExpression

执行 t.after 在此位置委托的工作。它属于 回调:test@511:77 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:t.after@514:10()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `fixture.dispose()`

**直接调用**：`fixture.dispose`。

<a id="s-517-47-517-89"></a>
### `回调:test@511:77.回调:session.snapshotEvents(…).find@517:47`

[源码 517–517 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/history-archive.test.mjs#L517) · ArrowFunctionExpression

找到第一项匹配项。它属于 回调:test@511:77 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:session.snapshotEvents(…).find@517:47(event)
```

**输入**

- `event` — `event`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `event.surfaceOp?.op === 'replace'`

<a id="s-519-42-519-86"></a>
### `回调:test@511:77.回调:marker.sourceEventSeqs.find@519:42`

[源码 519–519 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/history-archive.test.mjs#L519) · ArrowFunctionExpression

找到第一项匹配项。它属于 回调:test@511:77 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:marker.sourceEventSeqs.find@519:42(node)
```

**输入**

- `node` — `node`：当前 AST 或证据遍历节点。

**返回路径（源码直接表达式）**

- `events[node]?.type === 'tool/result'`

<a id="s-540-23-540-94"></a>
### `回调:test@511:77.回调:assert.rejects@540:23`

[源码 540–540 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/history-archive.test.mjs#L540) · ArrowFunctionExpression

执行 assert.rejects 在此位置委托的工作。它属于 回调:test@511:77 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:assert.rejects@540:23()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `archive.read(agent.id, result.ref, 0, 65536, seq, '0'.repeat(64))`

**直接调用**：`archive.read`、`'0'.repeat`。

<a id="s-555-31-555-57"></a>
### `回调:test@511:77.回调:parsed.source.some@555:31`

[源码 555–555 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/history-archive.test.mjs#L555) · ArrowFunctionExpression

判断是否至少一项满足条件。它属于 回调:test@511:77 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:parsed.source.some@555:31(entry)
```

**输入**

- `entry` — `entry`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `entry.seq === seq`

<a id="s-558-62-606-1"></a>
### `回调:test@558:62`

[源码 558–606 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/history-archive.test.mjs#L558) · ArrowFunctionExpression

验证场景：legacy 0.9.0 markers without meta still list and read。通过本测试中的断言检查结果，而不是把函数正常返回当成正确性证明。

```javascript
async 回调:test@558:62(t)
```

**输入**

- `t` — `t`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`Context`、`SessionStore`、`sessions.create`、`tmpdir`、`root.on`、`session.append`、`text`、`createHash(…).update(…).digest(…).slice`、`createHash(…).update(…).digest`、`createHash(…).update`、`createHash`、`root.provide`、`root.set`、`Map`、`createHistoryArchive`、`t.after`、`archive.list`、`assert.equal`、`archive.inspect`、`archive.read`、`assert.match`、`archive.outline`、`assert.deepEqual`、`archive.summary`。

<a id="s-562-27-562-35"></a>
### `回调:test@558:62.回调:root.on@562:27`

[源码 562–562 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/history-archive.test.mjs#L562) · ArrowFunctionExpression

处理该位置登记的宿主/流事件。它属于 回调:test@558:62 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:root.on@562:27()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

<a id="s-580-63-582-3"></a>
### `回调:test@558:62.runMaintenance`

[源码 580–582 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/history-archive.test.mjs#L580) · FunctionExpression

在隔离预览的合成宿主中运行维护动作。

```javascript
async runMaintenance(work)
```

**输入**

- `work` — `work`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `work(new AbortController().signal)`

**直接调用**：`work`、`AbortController`。

<a id="s-585-10-585-78"></a>
### `回调:test@558:62.回调:t.after@585:10`

[源码 585–585 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/history-archive.test.mjs#L585) · ArrowFunctionExpression

执行 t.after 在此位置委托的工作。它属于 回调:test@558:62 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
async 回调:t.after@585:10()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`archive.dispose`、`root.fiber.dispose`。

<a id="s-608-0-620-1"></a>
### `syntheticArchive`

[源码 608–620 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/history-archive.test.mjs#L608) · FunctionDeclaration

内部辅助声明 syntheticArchive，服务于本文件上方列出的测试场景。输入、返回和直接调用见下方；没有独立对外权限。

```javascript
syntheticArchive(session, index, sourceText, meta)
```

**输入**

- `session` — `session`：宿主会话身份或会话对象，不能由模型跨会话指定。
- `index` — `index`：当前列表元素下标。
- `sourceText` — `sourceText`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。
- `meta` — `meta`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `{ ref, markerSeq }`

静态可见返回形状（不含被调方法及展开字段的完整类型）：

- `对象字段：ref、markerSeq`

**直接调用**：`session.append`、`text`、`createHash(…).update(…).digest(…).slice`、`createHash(…).update(…).digest`、`createHash(…).update`、`createHash`、`JSON.stringify`。

<a id="s-622-84-659-1"></a>
### `回调:test@622:84`

[源码 622–659 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/history-archive.test.mjs#L622) · ArrowFunctionExpression

验证场景：a Fork-inherited foreign marker is never listed, searched, replayed or read。通过本测试中的断言检查结果，而不是把函数正常返回当成正确性证明。

```javascript
async 回调:test@622:84(t)
```

**输入**

- `t` — `t`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`historyFixture`、`t.after`、`session.snapshotEvents`、`events.findIndex`、`events.slice(…).map(…).filter`、`events.slice(…).map`、`events.slice`、`assert.ok`、`createHash(…).update(…).digest(…).slice`、`createHash(…).update(…).digest`、`createHash(…).update`、`createHash`、`session.append`、`JSON.stringify`、`source.at`、`assert.equal`、`archive.list`、`archive.outline`、`assert.deepEqual`、`archive.summary`、`archive.search`、`assert.rejects`、`archive.archive(…).catch`、`archive.archive`、`assert.notEqual`。

<a id="s-624-10-624-33"></a>
### `回调:test@622:84.回调:t.after@624:10`

[源码 624–624 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/history-archive.test.mjs#L624) · ArrowFunctionExpression

执行 t.after 在此位置委托的工作。它属于 回调:test@622:84 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:t.after@624:10()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `fixture.dispose()`

**直接调用**：`fixture.dispose`。

<a id="s-628-37-628-73"></a>
### `回调:test@622:84.回调:events.findIndex@628:37`

[源码 628–628 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/history-archive.test.mjs#L628) · ArrowFunctionExpression

执行 events.findIndex 在此位置委托的工作。它属于 回调:test@622:84 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:events.findIndex@628:37(event)
```

**输入**

- `event` — `event`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `event.type === 'turn/start'`

<a id="s-629-35-629-69"></a>
### `回调:test@622:84.回调:events.findIndex@629:35`

[源码 629–629 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/history-archive.test.mjs#L629) · ArrowFunctionExpression

执行 events.findIndex 在此位置委托的工作。它属于 回调:test@622:84 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:events.findIndex@629:35(event)
```

**输入**

- `event` — `event`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `event.type === 'turn/end'`

<a id="s-631-9-631-27"></a>
### `回调:test@622:84.回调:events.slice(…).map@631:9`

[源码 631–631 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/history-archive.test.mjs#L631) · ArrowFunctionExpression

逐项生成新表示。它属于 回调:test@622:84 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:events.slice(…).map@631:9(event)
```

**输入**

- `event` — `event`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `event.seq`

<a id="s-631-36-631-62"></a>
### `回调:test@622:84.回调:events.slice(…).map(…).filter@631:36`

[源码 631–631 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/history-archive.test.mjs#L631) · ArrowFunctionExpression

筛选保留项。它属于 回调:test@622:84 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:events.slice(…).map(…).filter@631:36(seq)
```

**输入**

- `seq` — `seq`：宿主事件或步骤的序号。

**返回路径（源码直接表达式）**

- `nodes.includes(seq)`

**直接调用**：`nodes.includes`。

<a id="s-650-23-650-63"></a>
### `回调:test@622:84.回调:assert.rejects@650:23`

[源码 650–650 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/history-archive.test.mjs#L650) · ArrowFunctionExpression

执行 assert.rejects 在此位置委托的工作。它属于 回调:test@622:84 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:assert.rejects@650:23()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `archive.read(agent.id, foreignRef)`

**直接调用**：`archive.read`。

<a id="s-652-23-652-68"></a>
### `回调:test@622:84.回调:assert.rejects@652:23`

[源码 652–652 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/history-archive.test.mjs#L652) · ArrowFunctionExpression

执行 assert.rejects 在此位置委托的工作。它属于 回调:test@622:84 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:assert.rejects@652:23()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `archive.read(agent.id, manufacturedRef)`

**直接调用**：`archive.read`。

<a id="s-653-23-653-89"></a>
### `回调:test@622:84.回调:assert.rejects@653:23`

[源码 653–653 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/history-archive.test.mjs#L653) · ArrowFunctionExpression

执行 assert.rejects 在此位置委托的工作。它属于 回调:test@622:84 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:assert.rejects@653:23()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `archive.read(agent.id, manufacturedRef, 0, 65536, source[0])`

**直接调用**：`archive.read`。

<a id="s-656-94-656-108"></a>
### `回调:test@622:84.回调:archive.archive(…).catch@656:94`

[源码 656–656 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/history-archive.test.mjs#L656) · ArrowFunctionExpression

处理前一异步操作失败。它属于 回调:test@622:84 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:archive.archive(…).catch@656:94(error)
```

**输入**

- `error` — `error`：捕获的异常对象。

**返回路径（源码直接表达式）**

- `error`

<a id="s-661-53-725-1"></a>
### `回调:test@661:53`

[源码 661–725 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/history-archive.test.mjs#L661) · ArrowFunctionExpression

验证场景：outline is bounded and drops oldest archives。通过本测试中的断言检查结果，而不是把函数正常返回当成正确性证明。

```javascript
async 回调:test@661:53(t)
```

**输入**

- `t` — `t`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`historyFixture`、`t.after`、`archive.archive`、`archive.outline`、`assert.equal`、`assert.match`、`assert.ok`、`assert.deepEqual`、`unavailableOutline`、`'y'.repeat`、`'x'.repeat`、`'用户首条问题'.repeat`、`syntheticArchive`、`Buffer.byteLength`、`JSON.stringify`、`Object.keys(…).sort`、`Object.keys`、`Number.isSafeInteger`、`serialized.includes`、`assert.rejects`、`archive.summary`、`JSON.stringify(…).includes`。

<a id="s-663-10-663-33"></a>
### `回调:test@661:53.回调:t.after@663:10`

[源码 663–663 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/history-archive.test.mjs#L663) · ArrowFunctionExpression

执行 t.after 在此位置委托的工作。它属于 回调:test@661:53 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:t.after@663:10()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `fixture.dispose()`

**直接调用**：`fixture.dispose`。

<a id="s-713-23-713-57"></a>
### `回调:test@661:53.回调:assert.rejects@713:23`

[源码 713–713 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/history-archive.test.mjs#L713) · ArrowFunctionExpression

执行 assert.rejects 在此位置委托的工作。它属于 回调:test@661:53 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:assert.rejects@713:23()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `archive.outline(agent.id, 9)`

**直接调用**：`archive.outline`。

<a id="s-723-23-723-57"></a>
### `回调:test@661:53.回调:assert.rejects@723:23`

[源码 723–723 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/history-archive.test.mjs#L723) · ArrowFunctionExpression

执行 assert.rejects 在此位置委托的工作。它属于 回调:test@661:53 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:assert.rejects@723:23()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `archive.outline(agent.id, 0)`

**直接调用**：`archive.outline`。

<a id="s-724-23-724-58"></a>
### `回调:test@661:53.回调:assert.rejects@724:23`

[源码 724–724 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/history-archive.test.mjs#L724) · ArrowFunctionExpression

执行 assert.rejects 在此位置委托的工作。它属于 回调:test@661:53 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:assert.rejects@724:23()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `archive.outline(agent.id, 17)`

**直接调用**：`archive.outline`。

<a id="s-727-65-745-1"></a>
### `回调:test@727:65`

[源码 727–745 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/history-archive.test.mjs#L727) · ArrowFunctionExpression

验证场景：history_search finds archived text with bounded excerpts。通过本测试中的断言检查结果，而不是把函数正常返回当成正确性证明。

```javascript
async 回调:test@727:65(t)
```

**输入**

- `t` — `t`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`historyFixture`、`t.after`、`archive.archive`、`archive.search`、`assert.equal`、`assert.ok`、`assert.match`、`JSON.stringify(…).includes`、`JSON.stringify`、`'private question 1'.repeat`、`'private tool result'.repeat`。

<a id="s-729-10-729-33"></a>
### `回调:test@727:65.回调:t.after@729:10`

[源码 729–729 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/history-archive.test.mjs#L729) · ArrowFunctionExpression

执行 t.after 在此位置委托的工作。它属于 回调:test@727:65 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:t.after@729:10()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `fixture.dispose()`

**直接调用**：`fixture.dispose`。

<a id="s-747-75-760-1"></a>
### `回调:test@747:75`

[源码 747–760 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/history-archive.test.mjs#L747) · ArrowFunctionExpression

验证场景：history_search scans all marker pages within event and byte bounds。通过本测试中的断言检查结果，而不是把函数正常返回当成正确性证明。

```javascript
async 回调:test@747:75(t)
```

**输入**

- `t` — `t`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`historyFixture`、`t.after`、`refs.push`、`syntheticArchive`、`archive.search`、`assert.equal`、`assert.deepEqual`、`result.matches.map`、`refs.reverse`。

<a id="s-749-10-749-33"></a>
### `回调:test@747:75.回调:t.after@749:10`

[源码 749–749 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/history-archive.test.mjs#L749) · ArrowFunctionExpression

执行 t.after 在此位置委托的工作。它属于 回调:test@747:75 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:t.after@749:10()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `fixture.dispose()`

**直接调用**：`fixture.dispose`。

<a id="s-759-38-759-56"></a>
### `回调:test@747:75.回调:result.matches.map@759:38`

[源码 759–759 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/history-archive.test.mjs#L759) · ArrowFunctionExpression

逐项生成新表示。它属于 回调:test@747:75 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:result.matches.map@759:38(match)
```

**输入**

- `match` — `match`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `match.ref`

<a id="s-762-59-781-1"></a>
### `回调:test@762:59`

[源码 762–781 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/history-archive.test.mjs#L762) · ArrowFunctionExpression

验证场景：history_search bounds results and handles no match。通过本测试中的断言检查结果，而不是把函数正常返回当成正确性证明。

```javascript
async 回调:test@762:59(t)
```

**输入**

- `t` — `t`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`historyFixture`、`t.after`、`archive.archive`、`archive.search`、`assert.equal`、`assert.ok`、`assert.rejects`。

<a id="s-764-10-764-33"></a>
### `回调:test@762:59.回调:t.after@764:10`

[源码 764–764 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/history-archive.test.mjs#L764) · ArrowFunctionExpression

执行 t.after 在此位置委托的工作。它属于 回调:test@762:59 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:t.after@764:10()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `fixture.dispose()`

**直接调用**：`fixture.dispose`。

<a id="s-777-23-777-60"></a>
### `回调:test@762:59.回调:assert.rejects@777:23`

[源码 777–777 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/history-archive.test.mjs#L777) · ArrowFunctionExpression

执行 assert.rejects 在此位置委托的工作。它属于 回调:test@762:59 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:assert.rejects@777:23()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `archive.search(agent.id, ' ')`

**直接调用**：`archive.search`。

<a id="s-778-23-778-70"></a>
### `回调:test@762:59.回调:assert.rejects@778:23`

[源码 778–778 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/history-archive.test.mjs#L778) · ArrowFunctionExpression

执行 assert.rejects 在此位置委托的工作。它属于 回调:test@762:59 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:assert.rejects@778:23()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `archive.search(agent.id, 'x'.repeat(257))`

**直接调用**：`archive.search`、`'x'.repeat`。

<a id="s-779-23-779-61"></a>
### `回调:test@762:59.回调:assert.rejects@779:23`

[源码 779–779 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/history-archive.test.mjs#L779) · ArrowFunctionExpression

执行 assert.rejects 在此位置委托的工作。它属于 回调:test@762:59 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:assert.rejects@779:23()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `archive.search(agent.id, 'x', 0)`

**直接调用**：`archive.search`。

<a id="s-780-23-780-62"></a>
### `回调:test@762:59.回调:assert.rejects@780:23`

[源码 780–780 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/history-archive.test.mjs#L780) · ArrowFunctionExpression

执行 assert.rejects 在此位置委托的工作。它属于 回调:test@762:59 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:assert.rejects@780:23()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `archive.search(agent.id, 'x', 21)`

**直接调用**：`archive.search`。
