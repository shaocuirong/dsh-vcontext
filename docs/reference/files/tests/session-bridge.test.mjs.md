# `tests/session-bridge.test.mjs`

> 本页由源码结构与人工中文说明组合生成；修改说明请编辑 scripts/document-notes.mjs，再运行 npm run docs:build。

[全部目录](../../README.md) · [方法总索引](../../SYMBOLS.md) · [固定版本源码](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/session-bridge.test.mjs)

## 这个文件解决什么问题

回归测试：session-bridge。对应模块的职责是：把宿主日志的只读切面同步到 SQLite。同步游标只在确认写入后推进；重复事件按原有身份核对，工具调用和结果合成结构化操作记录。 下方列出测试场景与所有辅助声明；fixture 是合成环境，不是生产会话。

这里的私有辅助方法和回调同样纳入清点；出现在本页不等于模型或 HTTP 调用者拥有调用权限。

## 依赖与阅读顺序

- `import test from 'node:test';`
- `import assert from 'node:assert/strict';`
- `import { mkdtemp, realpath, rm } from 'node:fs/promises';`
- `import os from 'node:os';`
- `import path from 'node:path';`
- `import { Context } from '@deepseek-ai/cordis';`
- `import { SessionStore } from './session-fixture.mjs';`
- `import { SystemPrompt } from '@deepseek-ai/dsh-system-prompt';`
- `import { ToolRuntime, defineTool } from '@deepseek-ai/dsh-tools';`
- `import { SessionProjectionRegistry } from '@deepseek-ai/dsh-session-projection';`
- `import * as PtcRegistry from '@deepseek-ai/dsh-tool-registry-ptc';`
- `import { HarnessError } from '@deepseek-ai/dsh-llm';`
- `import { createSessionBridge } from '../adapter/session-bridge.mjs';`
- `import { createSessionAccess } from '../adapter/session/access.mjs';`
- `import { createLiveContext } from '../adapter/live-context.mjs';`
- `import { Service } from '../adapter/service.mjs';`

本仓库依赖：[`tests/session-fixture.mjs`](session-fixture.mjs.md)、[`adapter/session-bridge.mjs`](../adapter/session-bridge.mjs.md)、[`adapter/session/access.mjs`](../adapter/session/access.mjs.md)、[`adapter/live-context.mjs`](../adapter/live-context.mjs.md)、[`adapter/service.mjs`](../adapter/service.mjs.md)。

## 验证场景（原始用例名）

- real SDK existing logs replay into bounded white-list metadata without mutating host history
- same session concurrent sync coalesces and repeated enable reads durable cursor
- failed batches leave durable cursor intact and retry from last acknowledged prefix
- a gap never advances the metadata cursor and retry can repair the source
- appends during an outstanding RPC dirty the job and replay the next exact cut
- two sessions with the same call id stay isolated, errors and cancellation are never verified
- missing directory is explicitly unbound and never falls back to the plugin working directory
- current workingDirectory service wins and project changes stop rather than silently rebind
- fork inherited tool events keep stitched seq evidence without becoming child operations
- cold synthetic observations and unavailable query are explicit failures with lease release
- dispose aborts queued work, removes event observers, and clears bounded status
- a preset-isolated working directory is resolved through the public registry
- an ambiguous RPC acknowledgement retries against the persisted cursor without duplicate metadata
- a full bounded pending queue rejects excess work and disposal drains every queued job
- agent creation observers schedule asynchronously and do not veto the host lifecycle
- a real SDK tool result replacement is projection evidence rather than another operation
- real SDK Session metadata travels through the resident Python worker into isolated SQLite state
- native SDK PTC dispatches become distinct operations with durable status and no program or tool bodies
- a long accepted prefix is not parsed again: one boundary plus the new suffix is inspected
- changed metadata at the accepted boundary is rejected before advancing into new events
- SQLite associates a native result with its call across batch boundaries and plugin restarts
- 两个使用方共享Access，关闭消费者不关闭注入的公共实例
- 同步卸载不等待忽略取消的观察，迟到lease回收且状态不复活
- 查询能力消失会取消同步RPC，迟到响应不得推进本地游标或新批次

## 声明与方法

本文件共 93 个声明。签名保留默认值；返回和异常是静态提取的直接路径，不是运行时类型推断。异步函数返回 Promise，生成器的 yield 不等于普通返回；类的继承方法请沿继承关系阅读。

- [`tick`](session-bridge.test.mjs.md#s-18-13-18-64)（18 行）
- [`tick.匿名函数@18`](session-bridge.test.mjs.md#s-18-31-18-63)（18 行）
- [`fixture`](session-bridge.test.mjs.md#s-20-0-72-1)（20 行）
- [`fixture.observeSession`](session-bridge.test.mjs.md#s-30-38-37-3)（30 行）
- [`fixture.observeSession.Symbol.dispose`](session-bridge.test.mjs.md#s-36-57-36-75)（36 行）
- [`fixture.call`](session-bridge.test.mjs.md#s-40-32-63-3)（40 行）
- [`fixture.record`](session-bridge.test.mjs.md#s-65-62-65-99)（65 行）
- [`fixture.回调:t.after@66:10`](session-bridge.test.mjs.md#s-66-10-69-3)（66 行）
- [`fixture.reads`](session-bridge.test.mjs.md#s-71-13-71-33)（71 行）
- [`fixture.released`](session-bridge.test.mjs.md#s-71-47-71-70)（71 行）
- [`call`](session-bridge.test.mjs.md#s-74-0-77-1)（74 行）
- [`result`](session-bridge.test.mjs.md#s-78-0-85-1)（78 行）
- [`回调:test@87:101`](session-bridge.test.mjs.md#s-87-101-106-1)（87 行）
- [`回调:test@87:101.回调:f.calls.filter@95:33`](session-bridge.test.mjs.md#s-95-33-95-66)（95 行）
- [`回调:test@87:101.回调:batches.map@96:31`](session-bridge.test.mjs.md#s-96-31-96-57)（96 行）
- [`回调:test@108:88`](session-bridge.test.mjs.md#s-108-88-121-1)（108 行）
- [`回调:test@108:88.回调:Array.from@110:45`](session-bridge.test.mjs.md#s-110-45-110-73)（110 行）
- [`回调:test@108:88.回调:promises.every@111:27`](session-bridge.test.mjs.md#s-111-27-111-49)（111 行）
- [`回调:test@108:88.回调:f.calls.filter@113:30`](session-bridge.test.mjs.md#s-113-30-113-63)（113 行）
- [`回调:test@108:88.回调:f.calls.filter@117:32`](session-bridge.test.mjs.md#s-117-32-117-65)（117 行）
- [`回调:test@108:88.回调:f.calls.filter@118:36`](session-bridge.test.mjs.md#s-118-36-118-69)（118 行）
- [`回调:test@123:91`](session-bridge.test.mjs.md#s-123-91-140-1)（123 行）
- [`回调:test@123:91.匿名函数@127`](session-bridge.test.mjs.md#s-127-21-132-3)（127 行）
- [`回调:test@142:81`](session-bridge.test.mjs.md#s-142-81-155-1)（142 行）
- [`回调:test@142:81.匿名函数@145`](session-bridge.test.mjs.md#s-145-27-148-3)（145 行）
- [`回调:test@142:81.匿名函数@145.回调:lease.events.map@147:48`](session-bridge.test.mjs.md#s-147-48-147-108)（147 行）
- [`回调:test@157:86`](session-bridge.test.mjs.md#s-157-86-173-1)（157 行）
- [`回调:test@157:86.匿名函数@161`](session-bridge.test.mjs.md#s-161-21-168-3)（161 行）
- [`回调:test@175:101`](session-bridge.test.mjs.md#s-175-101-188-1)（175 行）
- [`回调:test@175:101.回调:[...f.rows.values()].flatMap@187:41`](session-bridge.test.mjs.md#s-187-41-187-54)（187 行）
- [`回调:test@175:101.回调:[...f.rows.values()].flatMap(…).every@187:62`](session-bridge.test.mjs.md#s-187-62-187-98)（187 行）
- [`回调:test@190:101`](session-bridge.test.mjs.md#s-190-101-195-1)（190 行）
- [`回调:test@197:99`](session-bridge.test.mjs.md#s-197-99-207-1)（197 行）
- [`回调:test@197:99.get`](session-bridge.test.mjs.md#s-200-76-200-89)（200 行）
- [`回调:test@209:96`](session-bridge.test.mjs.md#s-209-96-222-1)（209 行）
- [`回调:test@209:96.回调:f.rows.get(…).events.slice(…).every@221:53`](session-bridge.test.mjs.md#s-221-53-221-79)（221 行）
- [`回调:test@224:99`](session-bridge.test.mjs.md#s-224-99-232-1)（224 行）
- [`回调:test@224:99.匿名函数@227`](session-bridge.test.mjs.md#s-227-27-227-98)（227 行）
- [`回调:test@234:87`](session-bridge.test.mjs.md#s-234-87-243-1)（234 行）
- [`回调:test@245:84`](session-bridge.test.mjs.md#s-245-84-255-1)（245 行）
- [`回调:test@245:84.serviceFor`](session-bridge.test.mjs.md#s-248-41-251-3)（248 行）
- [`回调:test@245:84.serviceFor.get`](session-bridge.test.mjs.md#s-250-16-250-83)（250 行）
- [`回调:test@257:105`](session-bridge.test.mjs.md#s-257-105-271-1)（257 行）
- [`回调:test@257:105.匿名函数@261`](session-bridge.test.mjs.md#s-261-21-265-3)（261 行）
- [`回调:test@257:105.回调:f.calls.filter@270:30`](session-bridge.test.mjs.md#s-270-30-270-63)（270 行）
- [`回调:test@273:94`](session-bridge.test.mjs.md#s-273-94-298-1)（273 行）
- [`回调:test@273:94.匿名函数@276`](session-bridge.test.mjs.md#s-276-30-276-63)（276 行）
- [`回调:test@273:94.匿名函数@277`](session-bridge.test.mjs.md#s-277-27-283-3)（277 行）
- [`回调:test@273:94.匿名函数@277.匿名函数@279`](session-bridge.test.mjs.md#s-279-22-282-5)（279 行）
- [`回调:test@273:94.匿名函数@277.匿名函数@279.回调:signal.addEventListener@281:44`](session-bridge.test.mjs.md#s-281-44-281-71)（281 行）
- [`回调:test@273:94.回调:results.every@296:26`](session-bridge.test.mjs.md#s-296-26-296-67)（296 行）
- [`回调:test@300:92`](session-bridge.test.mjs.md#s-300-92-308-1)（300 行）
- [`回调:test@300:92.匿名函数@302`](session-bridge.test.mjs.md#s-302-21-302-79)（302 行）
- [`回调:test@310:96`](session-bridge.test.mjs.md#s-310-96-324-1)（310 行）
- [`回调:test@326:104`](session-bridge.test.mjs.md#s-326-104-357-1)（326 行）
- [`回调:test@359:111`](session-bridge.test.mjs.md#s-359-111-440-1)（359 行）
- [`回调:test@359:111.resolve`](session-bridge.test.mjs.md#s-369-13-369-75)（369 行）
- [`回调:test@359:111.run`](session-bridge.test.mjs.md#s-370-13-376-5)（370 行）
- [`回调:test@359:111.run.回调:spec.bindings.find@371:43`](session-bridge.test.mjs.md#s-371-43-371-80)（371 行）
- [`回调:test@359:111.ensure`](session-bridge.test.mjs.md#s-380-43-380-66)（380 行）
- [`回调:test@359:111.render`](session-bridge.test.mjs.md#s-389-52-389-101)（389 行）
- [`回调:test@359:111.execute`](session-bridge.test.mjs.md#s-390-19-393-7)（390 行）
- [`回调:test@359:111.回调:hostEvents.filter@412:33`](session-bridge.test.mjs.md#s-412-33-412-82)（412 行）
- [`回调:test@359:111.回调:hostEvents.filter@413:33`](session-bridge.test.mjs.md#s-413-33-413-76)（413 行）
- [`回调:test@359:111.回调:operations.map@422:53`](session-bridge.test.mjs.md#s-422-53-422-93)（422 行）
- [`回调:test@359:111.回调:operations.every@431:31`](session-bridge.test.mjs.md#s-431-31-431-83)（431 行）
- [`回调:test@359:111.回调:sources.map@433:33`](session-bridge.test.mjs.md#s-433-33-433-54)（433 行）
- [`回调:test@442:98`](session-bridge.test.mjs.md#s-442-98-474-1)（442 行）
- [`回调:test@442:98.匿名函数@449`](session-bridge.test.mjs.md#s-449-27-465-3)（449 行）
- [`回调:test@442:98.匿名函数@449.get`](session-bridge.test.mjs.md#s-454-9-463-7)（454 行）
- [`回调:test@442:98.匿名函数@449.get.get`](session-bridge.test.mjs.md#s-457-53-460-11)（457 行）
- [`回调:test@476:95`](session-bridge.test.mjs.md#s-476-95-491-1)（476 行）
- [`回调:test@476:95.匿名函数@481`](session-bridge.test.mjs.md#s-481-27-484-3)（481 行）
- [`回调:test@476:95.匿名函数@481.回调:lease.events.map@483:48`](session-bridge.test.mjs.md#s-483-48-483-113)（483 行）
- [`回调:test@493:100`](session-bridge.test.mjs.md#s-493-100-530-1)（493 行）
- [`回调:test@493:100.匿名函数@501`](session-bridge.test.mjs.md#s-501-19-504-3)（501 行）
- [`回调:test@493:100.回调:batches.map@508:33`](session-bridge.test.mjs.md#s-508-33-508-61)（508 行）
- [`回调:test@493:100.回调:operations.find@524:33`](session-bridge.test.mjs.md#s-524-33-524-81)（524 行）
- [`回调:test@493:100.回调:operations.find@525:33`](session-bridge.test.mjs.md#s-525-33-525-83)（525 行）
- [`回调:test@493:100.回调:operations.every@526:31`](session-bridge.test.mjs.md#s-526-31-526-119)（526 行）
- [`回调:test@493:100.回调:batches.flatMap@527:30`](session-bridge.test.mjs.md#s-527-30-527-51)（527 行）
- [`回调:test@493:100.回调:batches.flatMap(…).filter@527:60`](session-bridge.test.mjs.md#s-527-60-527-97)（527 行）
- [`回调:test@493:100.回调:batches.flatMap(…).filter(…).every@528:13`](session-bridge.test.mjs.md#s-528-13-528-51)（528 行）
- [`回调:test@532:38`](session-bridge.test.mjs.md#s-532-38-542-1)（532 行）
- [`回调:test@532:38.回调:f.access.withLiveCut@541:55`](session-bridge.test.mjs.md#s-541-55-541-79)（541 行）
- [`回调:test@544:39`](session-bridge.test.mjs.md#s-544-39-565-1)（544 行）
- [`回调:test@544:39.匿名函数@547`](session-bridge.test.mjs.md#s-547-30-547-63)（547 行）
- [`回调:test@544:39.匿名函数@549`](session-bridge.test.mjs.md#s-549-27-554-3)（549 行）
- [`回调:test@544:39.匿名函数@549.匿名函数@552`](session-bridge.test.mjs.md#s-552-22-552-66)（552 行）
- [`回调:test@567:40`](session-bridge.test.mjs.md#s-567-40-586-1)（567 行）
- [`回调:test@567:40.匿名函数@570`](session-bridge.test.mjs.md#s-570-30-570-63)（570 行）
- [`回调:test@567:40.匿名函数@572`](session-bridge.test.mjs.md#s-572-21-577-3)（572 行）
- [`回调:test@567:40.匿名函数@572.匿名函数@575`](session-bridge.test.mjs.md#s-575-22-575-55)（575 行）

<a id="s-18-13-18-64"></a>
### `tick`

[源码 18–18 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/session-bridge.test.mjs#L18) · ArrowFunctionExpression

在当前合法边界驱动一次调度处理。

```javascript
tick()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `new Promise(resolve => setImmediate(resolve))`

**直接调用**：`Promise`。

<a id="s-18-31-18-63"></a>
### `tick.匿名函数@18`

[源码 18–18 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/session-bridge.test.mjs#L18) · ArrowFunctionExpression

在当前声明内提供一个就地转换、排序或延迟动作。它没有独立公开接口，调用条件由包围它的声明决定；具体输入与返回表达式见下方。

```javascript
匿名函数@18(resolve)
```

**输入**

- `resolve` — `resolve`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `setImmediate(resolve)`

**直接调用**：`setImmediate`。

<a id="s-20-0-72-1"></a>
### `fixture`

[源码 20–72 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/session-bridge.test.mjs#L20) · FunctionDeclaration

内部辅助声明 fixture，服务于本文件上方列出的测试场景。输入、返回和直接调用见下方；没有独立对外权限。

```javascript
async fixture(t, { eventCount = 0, cwd = true, sharedAccess = false } = {})
```

**输入**

- `t` — `t`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。
- `{ eventCount = 0, cwd = true, sharedAccess = false } = {}` — `eventCount`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。；`cwd`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。；`sharedAccess`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `{ root, store, session, agent, agents, query, bridge, access, transport, rows, calls, diagnostics, directory, get reads() { return reads; }, get released() { return released; } }`

静态可见返回形状（不含被调方法及展开字段的完整类型）：

- `对象字段：root、store、session、agent、agents、query、bridge、access、transport、rows、calls、diagnostics、directory、reads、released`

**直接调用**：`mkdtemp`、`path.join`、`os.tmpdir`、`Context`、`SessionStore`、`store.create`、`session.append`、`Map`、`root.provide`、`root.set`、`createSessionAccess`、`createSessionBridge`、`t.after`。

<a id="s-30-38-37-3"></a>
### `fixture.observeSession`

[源码 30–37 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/session-bridge.test.mjs#L30) · FunctionExpression

为隔离预览返回合成会话观察切面。

```javascript
async observeSession(id, options)
```

**输入**

- `id` — `id`：当前模块的对象身份。
- `options` — `options`：当前入口支持的可选字段对象；不意味着任意键都接受。

**返回路径（源码直接表达式）**

- `{ source: 'live', header: live.header, inheritedEventCount: live.inheritedEventCount, cursor: events.length - 1, events, [Symbol.dispose]() { released++; } }`

静态可见返回形状（不含被调方法及展开字段的完整类型）：

- `对象字段：source、header、inheritedEventCount、cursor、events、Symbol.dispose`

**直接调用**：`assert.equal`、`options.signal.throwIfAborted`、`agents.get`、`live.snapshotEvents`。

<a id="s-36-57-36-75"></a>
### `fixture.observeSession.Symbol.dispose`

[源码 36–36 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/session-bridge.test.mjs#L36) · FunctionExpression

内部辅助声明 Symbol.dispose，服务于本文件上方列出的测试场景。输入、返回和直接调用见下方；没有独立对外权限。

```javascript
Symbol.dispose()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

<a id="s-40-32-63-3"></a>
### `fixture.call`

[源码 40–63 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/session-bridge.test.mjs#L40) · FunctionExpression

向当前模块依赖的存储或服务发送操作，传播取消与错误。

```javascript
async call(id, operation, input, signal)
```

**输入**

- `id` — `id`：当前模块的对象身份。
- `operation` — `operation`：待执行操作名称。
- `input` — `input`：工具/HTTP 参数对象；vctx 外层 input 字段则是编码后的 JSON 字符串。
- `signal` — `signal`：取消信号；取消后不可继续推进确认水位。

**返回路径（源码直接表达式）**

- `{ binding: row.binding, processed_seq: row.processed_seq, counts: { events: row.events.length } }`
- `{ binding: row.binding }`
- `{ processed_seq: row.processed_seq, counts: { events: row.events.length } }`

静态可见返回形状（不含被调方法及展开字段的完整类型）：

- `对象字段：binding、processed_seq、counts`
- `对象字段：binding`
- `对象字段：processed_seq、counts`

**当前声明直接抛出的异常**（被调方法还可能向上传播异常）

- `new Error('binding conflict')`

**直接调用**：`signal.throwIfAborted`、`calls.push`、`structuredClone`、`rows.get`、`rows.set`、`Error`、`assert.equal`、`assert.ok`、`input.events.at`、`assert.deepEqual`、`row.events.push`。

<a id="s-65-62-65-99"></a>
### `fixture.record`

[源码 65–65 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/session-bridge.test.mjs#L65) · FunctionExpression

记录当前模块的已观察事件或回执。

```javascript
record(...args)
```

**输入**

- `...args` — `args`：当前调用参数；不是 shell 命令文本。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`diagnostics.push`。

<a id="s-66-10-69-3"></a>
### `fixture.回调:t.after@66:10`

[源码 66–69 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/session-bridge.test.mjs#L66) · ArrowFunctionExpression

执行 t.after 在此位置委托的工作。它属于 fixture 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
async 回调:t.after@66:10()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`bridge.dispose`、`access.dispose`、`root.fiber.dispose`、`rm`。

<a id="s-71-13-71-33"></a>
### `fixture.reads`

[源码 71–71 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/session-bridge.test.mjs#L71) · FunctionExpression

内部辅助声明 reads，服务于本文件上方列出的测试场景。输入、返回和直接调用见下方；没有独立对外权限。

```javascript
reads()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `reads`

<a id="s-71-47-71-70"></a>
### `fixture.released`

[源码 71–71 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/session-bridge.test.mjs#L71) · FunctionExpression

内部辅助声明 released，服务于本文件上方列出的测试场景。输入、返回和直接调用见下方；没有独立对外权限。

```javascript
released()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `released`

<a id="s-74-0-77-1"></a>
### `call`

[源码 74–77 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/session-bridge.test.mjs#L74) · FunctionDeclaration

向当前模块依赖的存储或服务发送操作，传播取消与错误。

```javascript
call(session, id = 'call-1', name = 'read_file')
```

**输入**

- `session` — `session`：宿主会话身份或会话对象，不能由模型跨会话指定。
- `id = 'call-1'` — `id`：当前模块的对象身份。
- `name = 'read_file'` — `name`：当前对象、字段或服务的名称。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`session.append`、`JSON.stringify`。

<a id="s-78-0-85-1"></a>
### `result`

[源码 78–85 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/session-bridge.test.mjs#L78) · FunctionDeclaration

内部辅助声明 result，服务于本文件上方列出的测试场景。输入、返回和直接调用见下方；没有独立对外权限。

```javascript
result(session, id = 'call-1', error)
```

**输入**

- `session` — `session`：宿主会话身份或会话对象，不能由模型跨会话指定。
- `id = 'call-1'` — `id`：当前模块的对象身份。
- `error` — `error`：捕获的异常对象。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`session.append`。

<a id="s-87-101-106-1"></a>
### `回调:test@87:101`

[源码 87–106 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/session-bridge.test.mjs#L87) · ArrowFunctionExpression

验证场景：real SDK existing logs replay into bounded white-list metadata without mutating host history。通过本测试中的断言检查结果，而不是把函数正常返回当成正确性证明。

```javascript
async 回调:test@87:101(t)
```

**输入**

- `t` — `t`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`fixture`、`call`、`result`、`JSON.stringify`、`f.session.snapshotEvents`、`f.bridge.sync`、`assert.equal`、`f.calls.filter`、`assert.deepEqual`、`batches.map`、`f.rows.get`、`row.events.at`、`assert.doesNotMatch`、`f.bridge.status`。

<a id="s-95-33-95-66"></a>
### `回调:test@87:101.回调:f.calls.filter@95:33`

[源码 95–95 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/session-bridge.test.mjs#L95) · ArrowFunctionExpression

筛选保留项。它属于 回调:test@87:101 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:f.calls.filter@95:33(c)
```

**输入**

- `c` — `c`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `c.operation === 'state_sync'`

<a id="s-96-31-96-57"></a>
### `回调:test@87:101.回调:batches.map@96:31`

[源码 96–96 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/session-bridge.test.mjs#L96) · ArrowFunctionExpression

逐项生成新表示。它属于 回调:test@87:101 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:batches.map@96:31(c)
```

**输入**

- `c` — `c`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `c.input.events.length`

<a id="s-108-88-121-1"></a>
### `回调:test@108:88`

[源码 108–121 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/session-bridge.test.mjs#L108) · ArrowFunctionExpression

验证场景：same session concurrent sync coalesces and repeated enable reads durable cursor。通过本测试中的断言检查结果，而不是把函数正常返回当成正确性证明。

```javascript
async 回调:test@108:88(t)
```

**输入**

- `t` — `t`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`fixture`、`Array.from`、`assert.ok`、`promises.every`、`Promise.all`、`assert.equal`、`f.calls.filter`、`createSessionBridge`、`another.sync`、`assert.deepEqual`、`f.calls.filter(…).at`、`f.rows.get(…).events.at`、`f.rows.get`、`another.dispose`。

<a id="s-110-45-110-73"></a>
### `回调:test@108:88.回调:Array.from@110:45`

[源码 110–110 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/session-bridge.test.mjs#L110) · ArrowFunctionExpression

执行 Array.from 在此位置委托的工作。它属于 回调:test@108:88 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:Array.from@110:45()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `f.bridge.sync(f.agent)`

**直接调用**：`f.bridge.sync`。

<a id="s-111-27-111-49"></a>
### `回调:test@108:88.回调:promises.every@111:27`

[源码 111–111 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/session-bridge.test.mjs#L111) · ArrowFunctionExpression

判断是否全部满足条件。它属于 回调:test@108:88 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:promises.every@111:27(p)
```

**输入**

- `p` — `p`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `p === promises[0]`

<a id="s-113-30-113-63"></a>
### `回调:test@108:88.回调:f.calls.filter@113:30`

[源码 113–113 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/session-bridge.test.mjs#L113) · ArrowFunctionExpression

筛选保留项。它属于 回调:test@108:88 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:f.calls.filter@113:30(c)
```

**输入**

- `c` — `c`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `c.operation === 'state_sync'`

<a id="s-117-32-117-65"></a>
### `回调:test@108:88.回调:f.calls.filter@117:32`

[源码 117–117 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/session-bridge.test.mjs#L117) · ArrowFunctionExpression

筛选保留项。它属于 回调:test@108:88 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:f.calls.filter@117:32(c)
```

**输入**

- `c` — `c`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `c.operation === 'state_sync'`

<a id="s-118-36-118-69"></a>
### `回调:test@108:88.回调:f.calls.filter@118:36`

[源码 118–118 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/session-bridge.test.mjs#L118) · ArrowFunctionExpression

筛选保留项。它属于 回调:test@108:88 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:f.calls.filter@118:36(c)
```

**输入**

- `c` — `c`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `c.operation === 'state_sync'`

<a id="s-123-91-140-1"></a>
### `回调:test@123:91`

[源码 123–140 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/session-bridge.test.mjs#L123) · ArrowFunctionExpression

验证场景：failed batches leave durable cursor intact and retry from last acknowledged prefix。通过本测试中的断言检查结果，而不是把函数正常返回当成正确性证明。

```javascript
async 回调:test@123:91(t)
```

**输入**

- `t` — `t`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`fixture`、`f.transport.call.bind`、`f.bridge.sync`、`assert.equal`、`f.rows.get`、`assert.doesNotMatch`、`JSON.stringify`。

<a id="s-127-21-132-3"></a>
### `回调:test@123:91.匿名函数@127`

[源码 127–132 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/session-bridge.test.mjs#L127) · ArrowFunctionExpression

在当前声明内提供一个就地转换、排序或延迟动作。它没有独立公开接口，调用条件由包围它的声明决定；具体输入与返回表达式见下方。

```javascript
async 匿名函数@127(id, operation, input, signal)
```

**输入**

- `id` — `id`：当前模块的对象身份。
- `operation` — `operation`：待执行操作名称。
- `input` — `input`：工具/HTTP 参数对象；vctx 外层 input 字段则是编码后的 JSON 字符串。
- `signal` — `signal`：取消信号；取消后不可继续推进确认水位。

**返回路径（源码直接表达式）**

- `original(id, operation, input, signal)`

**当前声明直接抛出的异常**（被调方法还可能向上传播异常）

- `new Error('SECRET_BACKEND_WITH_PATH')`

**直接调用**：`Error`、`original`。

<a id="s-142-81-155-1"></a>
### `回调:test@142:81`

[源码 142–155 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/session-bridge.test.mjs#L142) · ArrowFunctionExpression

验证场景：a gap never advances the metadata cursor and retry can repair the source。通过本测试中的断言检查结果，而不是把函数正常返回当成正确性证明。

```javascript
async 回调:test@142:81(t)
```

**输入**

- `t` — `t`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`fixture`、`f.query.observeSession.bind`、`f.bridge.sync`、`assert.equal`、`f.rows.get`。

<a id="s-145-27-148-3"></a>
### `回调:test@142:81.匿名函数@145`

[源码 145–148 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/session-bridge.test.mjs#L145) · ArrowFunctionExpression

在当前声明内提供一个就地转换、排序或延迟动作。它没有独立公开接口，调用条件由包围它的声明决定；具体输入与返回表达式见下方。

```javascript
async 匿名函数@145(...args)
```

**输入**

- `...args` — `args`：当前调用参数；不是 shell 命令文本。

**返回路径（源码直接表达式）**

- `{ ...lease, events: lease.events.map((event, index) => index === 2 ? { ...event, seq: 9 } : event) }`

静态可见返回形状（不含被调方法及展开字段的完整类型）：

- `对象字段：...展开来源、events`

**直接调用**：`original`、`lease.events.map`。

<a id="s-147-48-147-108"></a>
### `回调:test@142:81.匿名函数@145.回调:lease.events.map@147:48`

[源码 147–147 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/session-bridge.test.mjs#L147) · ArrowFunctionExpression

逐项生成新表示。它属于 回调:test@142:81.匿名函数@145 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:lease.events.map@147:48(event, index)
```

**输入**

- `event` — `event`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。
- `index` — `index`：当前列表元素下标。

**返回路径（源码直接表达式）**

- `index === 2 ? { ...event, seq: 9 } : event`

<a id="s-157-86-173-1"></a>
### `回调:test@157:86`

[源码 157–173 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/session-bridge.test.mjs#L157) · ArrowFunctionExpression

验证场景：appends during an outstanding RPC dirty the job and replay the next exact cut。通过本测试中的断言检查结果，而不是把函数正常返回当成正确性证明。

```javascript
async 回调:test@157:86(t)
```

**输入**

- `t` — `t`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`fixture`、`f.transport.call.bind`、`f.bridge.sync`、`assert.equal`、`f.rows.get`。

<a id="s-161-21-168-3"></a>
### `回调:test@157:86.匿名函数@161`

[源码 161–168 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/session-bridge.test.mjs#L161) · ArrowFunctionExpression

在当前声明内提供一个就地转换、排序或延迟动作。它没有独立公开接口，调用条件由包围它的声明决定；具体输入与返回表达式见下方。

```javascript
async 匿名函数@161(...args)
```

**输入**

- `...args` — `args`：当前调用参数；不是 shell 命令文本。

**返回路径（源码直接表达式）**

- `original(...args)`

**直接调用**：`f.session.append`、`tick`、`original`。

<a id="s-175-101-188-1"></a>
### `回调:test@175:101`

[源码 175–188 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/session-bridge.test.mjs#L175) · ArrowFunctionExpression

验证场景：two sessions with the same call id stay isolated, errors and cancellation are never verified。通过本测试中的断言检查结果，而不是把函数正常返回当成正确性证明。

```javascript
async 回调:test@175:101(t)
```

**输入**

- `t` — `t`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`fixture`、`f.store.create`、`f.agents.set`、`call`、`result`、`Promise.all`、`f.bridge.sync`、`assert.equal`、`f.rows.get(…).events.at`、`f.rows.get`、`assert.ok`、`[...f.rows.values()].flatMap(…).every`、`[...f.rows.values()].flatMap`、`f.rows.values`。

<a id="s-187-41-187-54"></a>
### `回调:test@175:101.回调:[...f.rows.values()].flatMap@187:41`

[源码 187–187 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/session-bridge.test.mjs#L187) · ArrowFunctionExpression

逐项转换并展开结果。它属于 回调:test@175:101 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:[...f.rows.values()].flatMap@187:41(r)
```

**输入**

- `r` — `r`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `r.events`

<a id="s-187-62-187-98"></a>
### `回调:test@175:101.回调:[...f.rows.values()].flatMap(…).every@187:62`

[源码 187–187 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/session-bridge.test.mjs#L187) · ArrowFunctionExpression

判断是否全部满足条件。它属于 回调:test@175:101 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:[...f.rows.values()].flatMap(…).every@187:62(e)
```

**输入**

- `e` — `e`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `e.verification === 'not_tested'`

<a id="s-190-101-195-1"></a>
### `回调:test@190:101`

[源码 190–195 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/session-bridge.test.mjs#L190) · ArrowFunctionExpression

验证场景：missing directory is explicitly unbound and never falls back to the plugin working directory。通过本测试中的断言检查结果，而不是把函数正常返回当成正确性证明。

```javascript
async 回调:test@190:101(t)
```

**输入**

- `t` — `t`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`fixture`、`f.bridge.sync`、`assert.equal`。

<a id="s-197-99-207-1"></a>
### `回调:test@197:99`

[源码 197–207 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/session-bridge.test.mjs#L197) · ArrowFunctionExpression

验证场景：current workingDirectory service wins and project changes stop rather than silently rebind。通过本测试中的断言检查结果，而不是把函数正常返回当成正确性证明。

```javascript
async 回调:test@197:99(t)
```

**输入**

- `t` — `t`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`fixture`、`f.root.provide`、`f.root.set`、`assert.equal`、`f.bridge.sync`、`os.tmpdir`。

<a id="s-200-76-200-89"></a>
### `回调:test@197:99.get`

[源码 200–200 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/session-bridge.test.mjs#L200) · ArrowFunctionExpression

读取当前存储、宿主服务或偏好对象中的指定值。

```javascript
get()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `current`

<a id="s-209-96-222-1"></a>
### `回调:test@209:96`

[源码 209–222 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/session-bridge.test.mjs#L209) · ArrowFunctionExpression

验证场景：fork inherited tool events keep stitched seq evidence without becoming child operations。通过本测试中的断言检查结果，而不是把函数正常返回当成正确性证明。

```javascript
async 回调:test@209:96(t)
```

**输入**

- `t` — `t`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`fixture`、`call`、`result`、`f.session.snapshotEvents`、`f.store.create`、`f.agents.set`、`f.bridge.sync`、`assert.equal`、`assert.deepEqual`、`f.rows.get(…).events.slice`、`f.rows.get`、`assert.ok`、`f.rows.get(…).events.slice(…).every`。

<a id="s-221-53-221-79"></a>
### `回调:test@209:96.回调:f.rows.get(…).events.slice(…).every@221:53`

[源码 221–221 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/session-bridge.test.mjs#L221) · ArrowFunctionExpression

判断是否全部满足条件。它属于 回调:test@209:96 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:f.rows.get(…).events.slice(…).every@221:53(e)
```

**输入**

- `e` — `e`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `e.inherited === false`

<a id="s-224-99-232-1"></a>
### `回调:test@224:99`

[源码 224–232 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/session-bridge.test.mjs#L224) · ArrowFunctionExpression

验证场景：cold synthetic observations and unavailable query are explicit failures with lease release。通过本测试中的断言检查结果，而不是把函数正常返回当成正确性证明。

```javascript
async 回调:test@224:99(t)
```

**输入**

- `t` — `t`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`fixture`、`f.query.observeSession.bind`、`assert.equal`、`f.bridge.sync`、`f.root.set`。

<a id="s-227-27-227-98"></a>
### `回调:test@224:99.匿名函数@227`

[源码 227–227 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/session-bridge.test.mjs#L227) · ArrowFunctionExpression

在当前声明内提供一个就地转换、排序或延迟动作。它没有独立公开接口，调用条件由包围它的声明决定；具体输入与返回表达式见下方。

```javascript
async 匿名函数@227(...args)
```

**输入**

- `...args` — `args`：当前调用参数；不是 shell 命令文本。

**返回路径（源码直接表达式）**

- `{ ...await original(...args), source: 'prepared' }`

**直接调用**：`original`。

<a id="s-234-87-243-1"></a>
### `回调:test@234:87`

[源码 234–243 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/session-bridge.test.mjs#L234) · ArrowFunctionExpression

验证场景：dispose aborts queued work, removes event observers, and clears bounded status。通过本测试中的断言检查结果，而不是把函数正常返回当成正确性证明。

```javascript
async 回调:test@234:87(t)
```

**输入**

- `t` — `t`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`fixture`、`f.bridge.sync`、`f.bridge.dispose`、`f.session.append`、`tick`、`assert.equal`、`f.bridge.status`。

<a id="s-245-84-255-1"></a>
### `回调:test@245:84`

[源码 245–255 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/session-bridge.test.mjs#L245) · ArrowFunctionExpression

验证场景：a preset-isolated working directory is resolved through the public registry。通过本测试中的断言检查结果，而不是把函数正常返回当成正确性证明。

```javascript
async 回调:test@245:84(t)
```

**输入**

- `t` — `t`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`fixture`、`f.root.provide`、`f.root.set`、`f.bridge.sync`、`assert.equal`、`f.rows.get`、`realpath`。

<a id="s-248-41-251-3"></a>
### `回调:test@245:84.serviceFor`

[源码 248–251 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/session-bridge.test.mjs#L248) · FunctionExpression

内部辅助声明 serviceFor，服务于本文件上方列出的测试场景。输入、返回和直接调用见下方；没有独立对外权限。

```javascript
serviceFor(agent, name)
```

**输入**

- `agent` — `agent`：当前宿主 Agent 对象。
- `name` — `name`：当前对象、字段或服务的名称。

**返回路径（源码直接表达式）**

- `{ get(session) { assert.equal(session, f.session); return f.directory; } }`

静态可见返回形状（不含被调方法及展开字段的完整类型）：

- `对象字段：get`

**直接调用**：`assert.equal`。

<a id="s-250-16-250-83"></a>
### `回调:test@245:84.serviceFor.get`

[源码 250–250 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/session-bridge.test.mjs#L250) · FunctionExpression

读取当前存储、宿主服务或偏好对象中的指定值。

```javascript
get(session)
```

**输入**

- `session` — `session`：宿主会话身份或会话对象，不能由模型跨会话指定。

**返回路径（源码直接表达式）**

- `f.directory`

**直接调用**：`assert.equal`。

<a id="s-257-105-271-1"></a>
### `回调:test@257:105`

[源码 257–271 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/session-bridge.test.mjs#L257) · ArrowFunctionExpression

验证场景：an ambiguous RPC acknowledgement retries against the persisted cursor without duplicate metadata。通过本测试中的断言检查结果，而不是把函数正常返回当成正确性证明。

```javascript
async 回调:test@257:105(t)
```

**输入**

- `t` — `t`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`fixture`、`f.transport.call.bind`、`assert.equal`、`f.bridge.sync`、`f.rows.get`、`f.calls.filter`。

<a id="s-261-21-265-3"></a>
### `回调:test@257:105.匿名函数@261`

[源码 261–265 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/session-bridge.test.mjs#L261) · ArrowFunctionExpression

在当前声明内提供一个就地转换、排序或延迟动作。它没有独立公开接口，调用条件由包围它的声明决定；具体输入与返回表达式见下方。

```javascript
async 匿名函数@261(...args)
```

**输入**

- `...args` — `args`：当前调用参数；不是 shell 命令文本。

**返回路径（源码直接表达式）**

- `result`

**当前声明直接抛出的异常**（被调方法还可能向上传播异常）

- `new Error('connection closed after commit')`

**直接调用**：`original`、`Error`。

<a id="s-270-30-270-63"></a>
### `回调:test@257:105.回调:f.calls.filter@270:30`

[源码 270–270 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/session-bridge.test.mjs#L270) · ArrowFunctionExpression

筛选保留项。它属于 回调:test@257:105 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:f.calls.filter@270:30(c)
```

**输入**

- `c` — `c`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `c.operation === 'state_sync'`

<a id="s-273-94-298-1"></a>
### `回调:test@273:94`

[源码 273–298 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/session-bridge.test.mjs#L273) · ArrowFunctionExpression

验证场景：a full bounded pending queue rejects excess work and disposal drains every queued job。通过本测试中的断言检查结果，而不是把函数正常返回当成正确性证明。

```javascript
async 回调:test@273:94(t)
```

**输入**

- `t` — `t`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`fixture`、`Promise`、`f.bridge.sync`、`f.store.create`、`f.agents.set`、`pending.push`、`assert.equal`、`f.bridge.dispose`、`Promise.all`、`assert.ok`、`results.every`、`f.bridge.status`。

<a id="s-276-30-276-63"></a>
### `回调:test@273:94.匿名函数@276`

[源码 276–276 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/session-bridge.test.mjs#L276) · ArrowFunctionExpression

在当前声明内提供一个就地转换、排序或延迟动作。它没有独立公开接口，调用条件由包围它的声明决定；具体输入与返回表达式见下方。

```javascript
匿名函数@276(resolve)
```

**输入**

- `resolve` — `resolve`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

<a id="s-277-27-283-3"></a>
### `回调:test@273:94.匿名函数@277`

[源码 277–283 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/session-bridge.test.mjs#L277) · ArrowFunctionExpression

在当前声明内提供一个就地转换、排序或延迟动作。它没有独立公开接口，调用条件由包围它的声明决定；具体输入与返回表达式见下方。

```javascript
async 匿名函数@277(_id, { signal })
```

**输入**

- `_id` — `_id`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。
- `{ signal }` — `signal`：取消信号；取消后不可继续推进确认水位。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`reached`、`Promise`。

<a id="s-279-22-282-5"></a>
### `回调:test@273:94.匿名函数@277.匿名函数@279`

[源码 279–282 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/session-bridge.test.mjs#L279) · ArrowFunctionExpression

在当前声明内提供一个就地转换、排序或延迟动作。它没有独立公开接口，调用条件由包围它的声明决定；具体输入与返回表达式见下方。

```javascript
匿名函数@279(resolve, reject)
```

**输入**

- `resolve` — `resolve`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。
- `reject` — `reject`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`reject`、`signal.addEventListener`。

<a id="s-281-44-281-71"></a>
### `回调:test@273:94.匿名函数@277.匿名函数@279.回调:signal.addEventListener@281:44`

[源码 281–281 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/session-bridge.test.mjs#L281) · ArrowFunctionExpression

执行 signal.addEventListener 在此位置委托的工作。它属于 回调:test@273:94.匿名函数@277.匿名函数@279 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:signal.addEventListener@281:44()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `reject(signal.reason)`

**直接调用**：`reject`。

<a id="s-296-26-296-67"></a>
### `回调:test@273:94.回调:results.every@296:26`

[源码 296–296 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/session-bridge.test.mjs#L296) · ArrowFunctionExpression

判断是否全部满足条件。它属于 回调:test@273:94 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:results.every@296:26(state)
```

**输入**

- `state` — `state`：当前账本/流程状态。

**返回路径（源码直接表达式）**

- `state.error_code === 'CANCELLED'`

<a id="s-300-92-308-1"></a>
### `回调:test@300:92`

[源码 300–308 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/session-bridge.test.mjs#L300) · ArrowFunctionExpression

验证场景：agent creation observers schedule asynchronously and do not veto the host lifecycle。通过本测试中的断言检查结果，而不是把函数正常返回当成正确性证明。

```javascript
async 回调:test@300:92(t)
```

**输入**

- `t` — `t`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`fixture`、`f.root.serial`、`assert.notEqual`、`f.bridge.status`、`f.bridge.sync`、`assert.equal`、`assert.doesNotMatch`、`JSON.stringify`。

<a id="s-302-21-302-79"></a>
### `回调:test@300:92.匿名函数@302`

[源码 302–302 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/session-bridge.test.mjs#L302) · ArrowFunctionExpression

在当前声明内提供一个就地转换、排序或延迟动作。它没有独立公开接口，调用条件由包围它的声明决定；具体输入与返回表达式见下方。

```javascript
async 匿名函数@302()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**当前声明直接抛出的异常**（被调方法还可能向上传播异常）

- `new Error('SECRET_STORAGE_FAILURE')`

**直接调用**：`Error`。

<a id="s-310-96-324-1"></a>
### `回调:test@310:96`

[源码 310–324 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/session-bridge.test.mjs#L310) · ArrowFunctionExpression

验证场景：a real SDK tool result replacement is projection evidence rather than another operation。通过本测试中的断言检查结果，而不是把函数正常返回当成正确性证明。

```javascript
async 回调:test@310:96(t)
```

**输入**

- `t` — `t`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`fixture`、`call`、`result`、`f.session.snapshotEvents(…).at`、`f.session.snapshotEvents`、`structuredClone`、`f.session.append`、`assert.equal`、`f.bridge.sync`、`assert.deepEqual`、`f.rows.get(…).events.at`、`f.rows.get`。

<a id="s-326-104-357-1"></a>
### `回调:test@326:104`

[源码 326–357 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/session-bridge.test.mjs#L326) · ArrowFunctionExpression

验证场景：real SDK Session metadata travels through the resident Python worker into isolated SQLite state。通过本测试中的断言检查结果，而不是把函数正常返回当成正确性证明。

```javascript
async 回调:test@326:104(t)
```

**输入**

- `t` — `t`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`fixture`、`f.bridge.dispose`、`call`、`result`、`f.session.snapshotEvents(…).at`、`f.session.snapshotEvents`、`structuredClone`、`f.session.append`、`Service`、`path.join`、`createSessionBridge`、`bridge.sync`、`assert.equal`、`JSON.stringify`、`transport.call`、`Array.isArray`、`assert.doesNotMatch`、`bridge.dispose`、`transport.dispose`。

<a id="s-359-111-440-1"></a>
### `回调:test@359:111`

[源码 359–440 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/session-bridge.test.mjs#L359) · ArrowFunctionExpression

验证场景：native SDK PTC dispatches become distinct operations with durable status and no program or tool bodies。通过本测试中的断言检查结果，而不是把函数正常返回当成正确性证明。

```javascript
async 回调:test@359:111(t)
```

**输入**

- `t` — `t`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`fixture`、`f.bridge.dispose`、`SessionProjectionRegistry`、`f.root.provide`、`f.root.set`、`f.root.plugin`、`tools.register`、`defineTool`、`f.session.append`、`call`、`tools.execute`、`JSON.stringify`、`AbortController`、`assert.equal`、`result`、`f.session.snapshotEvents`、`hostEvents.filter`、`Service`、`path.join`、`createSessionBridge`、`bridge.sync`、`transport.call`、`Array.isArray`、`Object.fromEntries`、`operations.map`、`assert.notEqual`、`assert.ok`、`operations.every`、`assert.deepEqual`、`sources.map`、`assert.doesNotMatch`、`bridge.dispose`、`transport.dispose`。

<a id="s-369-13-369-75"></a>
### `回调:test@359:111.resolve`

[源码 369–369 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/session-bridge.test.mjs#L369) · ArrowFunctionExpression

定位当前模块所需的固定来源或合法会话入口。

```javascript
resolve(request)
```

**输入**

- `request` — `request`：HTTP 请求或常驻协议请求对象。

**返回路径（源码直接表达式）**

- `{ ...request, cwd: f.directory, timeoutMs: null }`

<a id="s-370-13-376-5"></a>
### `回调:test@359:111.run`

[源码 370–376 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/session-bridge.test.mjs#L370) · FunctionExpression

运行当前模块的工作单元；装饰器中的 run 负责事务封装。

```javascript
async run(spec)
```

**输入**

- `spec` — `spec`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `{ output: [{ type: 'text', text: 'SECRET_PROGRAM_LOG' }], value: 'PRIVATE_PROGRAM_RESULT' }`

静态可见返回形状（不含被调方法及展开字段的完整类型）：

- `对象字段：output、value`

**直接调用**：`spec.bindings.find`、`assert.equal`、`functions.ptc_read`、`assert.rejects`、`functions.ptc_failure`、`functions.ptc_cancelled`。

<a id="s-371-43-371-80"></a>
### `回调:test@359:111.run.回调:spec.bindings.find@371:43`

[源码 371–371 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/session-bridge.test.mjs#L371) · ArrowFunctionExpression

找到第一项匹配项。它属于 回调:test@359:111.run 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:spec.bindings.find@371:43(binding)
```

**输入**

- `binding` — `binding`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `binding.global === 'tools'`

<a id="s-380-43-380-66"></a>
### `回调:test@359:111.ensure`

[源码 380–380 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/session-bridge.test.mjs#L380) · ArrowFunctionExpression

内部辅助声明 ensure，服务于本文件上方列出的测试场景。输入、返回和直接调用见下方；没有独立对外权限。

```javascript
async ensure()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `f.directory`

<a id="s-389-52-389-101"></a>
### `回调:test@359:111.render`

[源码 389–389 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/session-bridge.test.mjs#L389) · ArrowFunctionExpression

生成插件注入文本；只有宿主后续请求使用它才影响模型输入。

```javascript
render(_args, value)
```

**输入**

- `_args` — `_args`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。
- `value` — `value`：当前辅助函数要处理的值；具体类型由检查和调用者决定。

**返回路径（源码直接表达式）**

- `[{ type: 'text', text: value }]`

<a id="s-390-19-393-7"></a>
### `回调:test@359:111.execute`

[源码 390–393 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/session-bridge.test.mjs#L390) · FunctionExpression

执行已验证操作或消费者回调，传播当前模块生命周期约束。

```javascript
async execute()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `'PRIVATE_PTC_BODY'`

静态可见返回形状（不含被调方法及展开字段的完整类型）：

- `string`

**当前声明直接抛出的异常**（被调方法还可能向上传播异常）

- `new HarnessError(code === 'ABORTED' ? 'PRIVATE_CANCELLED' : 'PRIVATE_FAILURE', code)`

**直接调用**：`HarnessError`。

<a id="s-412-33-412-82"></a>
### `回调:test@359:111.回调:hostEvents.filter@412:33`

[源码 412–412 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/session-bridge.test.mjs#L412) · ArrowFunctionExpression

筛选保留项。它属于 回调:test@359:111 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:hostEvents.filter@412:33(event)
```

**输入**

- `event` — `event`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `event.type === 'tool/ptc-dispatch-start'`

<a id="s-413-33-413-76"></a>
### `回调:test@359:111.回调:hostEvents.filter@413:33`

[源码 413–413 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/session-bridge.test.mjs#L413) · ArrowFunctionExpression

筛选保留项。它属于 回调:test@359:111 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:hostEvents.filter@413:33(event)
```

**输入**

- `event` — `event`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `event.type === 'tool/ptc-dispatch'`

<a id="s-422-53-422-93"></a>
### `回调:test@359:111.回调:operations.map@422:53`

[源码 422–422 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/session-bridge.test.mjs#L422) · ArrowFunctionExpression

逐项生成新表示。它属于 回调:test@359:111 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:operations.map@422:53(operation)
```

**输入**

- `operation` — `operation`：待执行操作名称。

**返回路径（源码直接表达式）**

- `[operation.tool, operation]`

<a id="s-431-31-431-83"></a>
### `回调:test@359:111.回调:operations.every@431:31`

[源码 431–431 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/session-bridge.test.mjs#L431) · ArrowFunctionExpression

判断是否全部满足条件。它属于 回调:test@359:111 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:operations.every@431:31(operation)
```

**输入**

- `operation` — `operation`：待执行操作名称。

**返回路径（源码直接表达式）**

- `operation.verification === 'not_tested'`

<a id="s-433-33-433-54"></a>
### `回调:test@359:111.回调:sources.map@433:33`

[源码 433–433 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/session-bridge.test.mjs#L433) · ArrowFunctionExpression

逐项生成新表示。它属于 回调:test@359:111 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:sources.map@433:33(source)
```

**输入**

- `source` — `source`：原始来源或源文本，语义随模块而定。

**返回路径（源码直接表达式）**

- `source.type`

<a id="s-442-98-474-1"></a>
### `回调:test@442:98`

[源码 442–474 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/session-bridge.test.mjs#L442) · ArrowFunctionExpression

验证场景：a long accepted prefix is not parsed again: one boundary plus the new suffix is inspected。通过本测试中的断言检查结果，而不是把函数正常返回当成正确性证明。

```javascript
async 回调:test@442:98(t)
```

**输入**

- `t` — `t`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`fixture`、`assert.equal`、`f.bridge.sync`、`f.bridge.dispose`、`f.session.append`、`f.query.observeSession.bind`、`createSessionBridge`、`bridge.sync`、`assert.deepEqual`、`bridge.dispose`。

<a id="s-449-27-465-3"></a>
### `回调:test@442:98.匿名函数@449`

[源码 449–465 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/session-bridge.test.mjs#L449) · ArrowFunctionExpression

在当前声明内提供一个就地转换、排序或延迟动作。它没有独立公开接口，调用条件由包围它的声明决定；具体输入与返回表达式见下方。

```javascript
async 匿名函数@449(...args)
```

**输入**

- `...args` — `args`：当前调用参数；不是 shell 命令文本。

**返回路径（源码直接表达式）**

- `{ ...lease, events: new Proxy(new Array(lease.events.length), { get(events, key, receiver) { if (typeof key === 'string' && /^\d+$/u.test(key)) { const index = Number(key); visited.push(index); return new Proxy(lease.events[index], { get(ev …（表达式较长，请沿源码位置查看）`

静态可见返回形状（不含被调方法及展开字段的完整类型）：

- `对象字段：...展开来源、events`

**直接调用**：`observe`、`Proxy`、`Array`。

<a id="s-454-9-463-7"></a>
### `回调:test@442:98.匿名函数@449.get`

[源码 454–463 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/session-bridge.test.mjs#L454) · FunctionExpression

读取当前存储、宿主服务或偏好对象中的指定值。

```javascript
get(events, key, receiver)
```

**输入**

- `events` — `events`：宿主事件列表，或看板要返回的审计事件数量。
- `key` — `key`：当前单元、对象或字段的键。
- `receiver` — `receiver`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `new Proxy(lease.events[index], { get(event, field, target) { if (field === 'data' && index < 4095) throw new Error('accepted raw data must not be read'); return Reflect.get(event, field, target); } })`
- `Reflect.get(events, key, receiver)`

**直接调用**：`/^\d+$/u.test`、`Number`、`visited.push`、`Proxy`、`Reflect.get`。

<a id="s-457-53-460-11"></a>
### `回调:test@442:98.匿名函数@449.get.get`

[源码 457–460 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/session-bridge.test.mjs#L457) · FunctionExpression

读取当前存储、宿主服务或偏好对象中的指定值。

```javascript
get(event, field, target)
```

**输入**

- `event` — `event`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。
- `field` — `field`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。
- `target` — `target`：资源目标或链接目的路径；按当前方法区分。

**返回路径（源码直接表达式）**

- `Reflect.get(event, field, target)`

**当前声明直接抛出的异常**（被调方法还可能向上传播异常）

- `new Error('accepted raw data must not be read')`

**直接调用**：`Error`、`Reflect.get`。

<a id="s-476-95-491-1"></a>
### `回调:test@476:95`

[源码 476–491 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/session-bridge.test.mjs#L476) · ArrowFunctionExpression

验证场景：changed metadata at the accepted boundary is rejected before advancing into new events。通过本测试中的断言检查结果，而不是把函数正常返回当成正确性证明。

```javascript
async 回调:test@476:95(t)
```

**输入**

- `t` — `t`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`fixture`、`f.bridge.sync`、`f.bridge.dispose`、`f.session.append`、`f.query.observeSession.bind`、`createSessionBridge`、`assert.equal`、`bridge.sync`、`f.rows.get`、`bridge.dispose`。

<a id="s-481-27-484-3"></a>
### `回调:test@476:95.匿名函数@481`

[源码 481–484 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/session-bridge.test.mjs#L481) · ArrowFunctionExpression

在当前声明内提供一个就地转换、排序或延迟动作。它没有独立公开接口，调用条件由包围它的声明决定；具体输入与返回表达式见下方。

```javascript
async 匿名函数@481(...args)
```

**输入**

- `...args` — `args`：当前调用参数；不是 shell 命令文本。

**返回路径（源码直接表达式）**

- `{ ...lease, events: lease.events.map(event => event.seq === 4 ? { ...event, type: 'turn/end' } : event) }`

静态可见返回形状（不含被调方法及展开字段的完整类型）：

- `对象字段：...展开来源、events`

**直接调用**：`observe`、`lease.events.map`。

<a id="s-483-48-483-113"></a>
### `回调:test@476:95.匿名函数@481.回调:lease.events.map@483:48`

[源码 483–483 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/session-bridge.test.mjs#L483) · ArrowFunctionExpression

逐项生成新表示。它属于 回调:test@476:95.匿名函数@481 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:lease.events.map@483:48(event)
```

**输入**

- `event` — `event`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `event.seq === 4 ? { ...event, type: 'turn/end' } : event`

<a id="s-493-100-530-1"></a>
### `回调:test@493:100`

[源码 493–530 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/session-bridge.test.mjs#L493) · ArrowFunctionExpression

验证场景：SQLite associates a native result with its call across batch boundaries and plugin restarts。通过本测试中的断言检查结果，而不是把函数正常返回当成正确性证明。

```javascript
async 回调:test@493:100(t)
```

**输入**

- `t` — `t`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`fixture`、`f.bridge.dispose`、`call`、`result`、`Service`、`path.join`、`transport.call.bind`、`createSessionBridge`、`assert.equal`、`bridge.sync`、`assert.deepEqual`、`batches.map`、`batches.computed.events.at`、`bridge.dispose`、`transport.call`、`Array.isArray`、`operations.find`、`assert.ok`、`operations.every`、`batches.flatMap(…).filter(…).every`、`batches.flatMap(…).filter`、`batches.flatMap`、`transport.dispose`。

<a id="s-501-19-504-3"></a>
### `回调:test@493:100.匿名函数@501`

[源码 501–504 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/session-bridge.test.mjs#L501) · ArrowFunctionExpression

在当前声明内提供一个就地转换、排序或延迟动作。它没有独立公开接口，调用条件由包围它的声明决定；具体输入与返回表达式见下方。

```javascript
匿名函数@501(id, operation, input, signal)
```

**输入**

- `id` — `id`：当前模块的对象身份。
- `operation` — `operation`：待执行操作名称。
- `input` — `input`：工具/HTTP 参数对象；vctx 外层 input 字段则是编码后的 JSON 字符串。
- `signal` — `signal`：取消信号；取消后不可继续推进确认水位。

**返回路径（源码直接表达式）**

- `invoke(id, operation, input, signal)`

**直接调用**：`batches.push`、`structuredClone`、`invoke`。

<a id="s-508-33-508-61"></a>
### `回调:test@493:100.回调:batches.map@508:33`

[源码 508–508 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/session-bridge.test.mjs#L508) · ArrowFunctionExpression

逐项生成新表示。它属于 回调:test@493:100 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:batches.map@508:33(batch)
```

**输入**

- `batch` — `batch`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `batch.events.length`

<a id="s-524-33-524-81"></a>
### `回调:test@493:100.回调:operations.find@524:33`

[源码 524–524 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/session-bridge.test.mjs#L524) · ArrowFunctionExpression

找到第一项匹配项。它属于 回调:test@493:100 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:operations.find@524:33(operation)
```

**输入**

- `operation` — `operation`：待执行操作名称。

**返回路径（源码直接表达式）**

- `operation.call_id === 'cross-batch'`

<a id="s-525-33-525-83"></a>
### `回调:test@493:100.回调:operations.find@525:33`

[源码 525–525 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/session-bridge.test.mjs#L525) · ArrowFunctionExpression

找到第一项匹配项。它属于 回调:test@493:100 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:operations.find@525:33(operation)
```

**输入**

- `operation` — `operation`：待执行操作名称。

**返回路径（源码直接表达式）**

- `operation.call_id === 'cross-restart'`

<a id="s-526-31-526-119"></a>
### `回调:test@493:100.回调:operations.every@526:31`

[源码 526–526 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/session-bridge.test.mjs#L526) · ArrowFunctionExpression

判断是否全部满足条件。它属于 回调:test@493:100 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:operations.every@526:31(operation)
```

**输入**

- `operation` — `operation`：待执行操作名称。

**返回路径（源码直接表达式）**

- `operation.status === 'succeeded' && operation.verification === 'not_tested'`

<a id="s-527-30-527-51"></a>
### `回调:test@493:100.回调:batches.flatMap@527:30`

[源码 527–527 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/session-bridge.test.mjs#L527) · ArrowFunctionExpression

逐项转换并展开结果。它属于 回调:test@493:100 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:batches.flatMap@527:30(batch)
```

**输入**

- `batch` — `batch`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `batch.events`

<a id="s-527-60-527-97"></a>
### `回调:test@493:100.回调:batches.flatMap(…).filter@527:60`

[源码 527–527 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/session-bridge.test.mjs#L527) · ArrowFunctionExpression

筛选保留项。它属于 回调:test@493:100 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:batches.flatMap(…).filter@527:60(event)
```

**输入**

- `event` — `event`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `event.type === 'tool/result'`

<a id="s-528-13-528-51"></a>
### `回调:test@493:100.回调:batches.flatMap(…).filter(…).every@528:13`

[源码 528–528 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/session-bridge.test.mjs#L528) · ArrowFunctionExpression

判断是否全部满足条件。它属于 回调:test@493:100 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:batches.flatMap(…).filter(…).every@528:13(event)
```

**输入**

- `event` — `event`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `!Object.hasOwn(event, 'tool')`

**直接调用**：`Object.hasOwn`。

<a id="s-532-38-542-1"></a>
### `回调:test@532:38`

[源码 532–542 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/session-bridge.test.mjs#L532) · ArrowFunctionExpression

验证场景：两个使用方共享Access，关闭消费者不关闭注入的公共实例。通过本测试中的断言检查结果，而不是把函数正常返回当成正确性证明。

```javascript
async 回调:test@532:38(t)
```

**输入**

- `t` — `t`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`fixture`、`createLiveContext`、`live.read`、`live.dispose`、`assert.equal`、`f.access.capabilities`、`f.bridge.sync`、`f.bridge.dispose`、`f.access.withLiveCut`。

<a id="s-541-55-541-79"></a>
### `回调:test@532:38.回调:f.access.withLiveCut@541:55`

[源码 541–541 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/session-bridge.test.mjs#L541) · ArrowFunctionExpression

消费固定日志切面。它属于 回调:test@532:38 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:f.access.withLiveCut@541:55(cut)
```

**输入**

- `cut` — `cut`：已验证的宿主日志切面。

**返回路径（源码直接表达式）**

- `cut.events.length`

<a id="s-544-39-565-1"></a>
### `回调:test@544:39`

[源码 544–565 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/session-bridge.test.mjs#L544) · ArrowFunctionExpression

验证场景：同步卸载不等待忽略取消的观察，迟到lease回收且状态不复活。通过本测试中的断言检查结果，而不是把函数正常返回当成正确性证明。

```javascript
async 回调:test@544:39(t)
```

**输入**

- `t` — `t`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`fixture`、`Promise`、`f.query.observeSession.bind`、`f.bridge.sync`、`f.bridge.dispose`、`assert.equal`、`resolveObservation`、`tick`、`f.bridge.status`。

<a id="s-547-30-547-63"></a>
### `回调:test@544:39.匿名函数@547`

[源码 547–547 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/session-bridge.test.mjs#L547) · ArrowFunctionExpression

在当前声明内提供一个就地转换、排序或延迟动作。它没有独立公开接口，调用条件由包围它的声明决定；具体输入与返回表达式见下方。

```javascript
匿名函数@547(resolve)
```

**输入**

- `resolve` — `resolve`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

<a id="s-549-27-554-3"></a>
### `回调:test@544:39.匿名函数@549`

[源码 549–554 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/session-bridge.test.mjs#L549) · ArrowFunctionExpression

在当前声明内提供一个就地转换、排序或延迟动作。它没有独立公开接口，调用条件由包围它的声明决定；具体输入与返回表达式见下方。

```javascript
async 匿名函数@549(...args)
```

**输入**

- `...args` — `args`：当前调用参数；不是 shell 命令文本。

**返回路径（源码直接表达式）**

- `observation`

**直接调用**：`original`、`entered`、`Promise`。

<a id="s-552-22-552-66"></a>
### `回调:test@544:39.匿名函数@549.匿名函数@552`

[源码 552–552 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/session-bridge.test.mjs#L552) · ArrowFunctionExpression

在当前声明内提供一个就地转换、排序或延迟动作。它没有独立公开接口，调用条件由包围它的声明决定；具体输入与返回表达式见下方。

```javascript
匿名函数@552(resolve)
```

**输入**

- `resolve` — `resolve`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

<a id="s-567-40-586-1"></a>
### `回调:test@567:40`

[源码 567–586 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/session-bridge.test.mjs#L567) · ArrowFunctionExpression

验证场景：查询能力消失会取消同步RPC，迟到响应不得推进本地游标或新批次。通过本测试中的断言检查结果，而不是把函数正常返回当成正确性证明。

```javascript
async 回调:test@567:40(t)
```

**输入**

- `t` — `t`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`fixture`、`Promise`、`f.transport.call.bind`、`f.bridge.sync`、`f.root.set`、`release`、`assert.equal`。

<a id="s-570-30-570-63"></a>
### `回调:test@567:40.匿名函数@570`

[源码 570–570 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/session-bridge.test.mjs#L570) · ArrowFunctionExpression

在当前声明内提供一个就地转换、排序或延迟动作。它没有独立公开接口，调用条件由包围它的声明决定；具体输入与返回表达式见下方。

```javascript
匿名函数@570(resolve)
```

**输入**

- `resolve` — `resolve`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

<a id="s-572-21-577-3"></a>
### `回调:test@567:40.匿名函数@572`

[源码 572–577 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/session-bridge.test.mjs#L572) · ArrowFunctionExpression

在当前声明内提供一个就地转换、排序或延迟动作。它没有独立公开接口，调用条件由包围它的声明决定；具体输入与返回表达式见下方。

```javascript
async 匿名函数@572(...args)
```

**输入**

- `...args` — `args`：当前调用参数；不是 shell 命令文本。

**返回路径（源码直接表达式）**

- `original(...args)`
- `{ processed_seq: args[2].through_seq }`

静态可见返回形状（不含被调方法及展开字段的完整类型）：

- `对象字段：processed_seq`

**直接调用**：`original`、`entered`、`Promise`。

<a id="s-575-22-575-55"></a>
### `回调:test@567:40.匿名函数@572.匿名函数@575`

[源码 575–575 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/session-bridge.test.mjs#L575) · ArrowFunctionExpression

在当前声明内提供一个就地转换、排序或延迟动作。它没有独立公开接口，调用条件由包围它的声明决定；具体输入与返回表达式见下方。

```javascript
匿名函数@575(resolve)
```

**输入**

- `resolve` — `resolve`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。
