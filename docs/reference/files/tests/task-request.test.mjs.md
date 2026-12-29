# `tests/task-request.test.mjs`

> 本页由源码结构与人工中文说明组合生成；修改说明请编辑 scripts/document-notes.mjs，再运行 npm run docs:build。

[全部目录](../../README.md) · [方法总索引](../../SYMBOLS.md) · [固定版本源码](https://github.com/shaocuirong/dsh-vcontext/blob/v0.19.1/tests/task-request.test.mjs)

## 这个文件解决什么问题

回归测试：task-request。覆盖同名功能的输入、边界和结果约束。 下方列出测试场景与所有辅助声明；fixture 是合成环境，不是生产会话。

相关设计研究：[R7](../../../REFERENCES.md#r7)。链接解释采纳点和差异，不代表此文件完整复现论文或继承其效果结论。

这里的私有辅助方法和回调同样纳入清点；出现在本页不等于模型或 HTTP 调用者拥有调用权限。

## 依赖与阅读顺序

- `import test from 'node:test';`
- `import assert from 'node:assert/strict';`
- `import { randomUUID } from 'node:crypto';`
- `import { mkdtemp, rm } from 'node:fs/promises';`
- `import os from 'node:os';`
- `import path from 'node:path';`
- `import { Context } from '@deepseek-ai/cordis';`
- `import { createVolatile } from '@deepseek-ai/cosmokit';`
- `import { AgentRegistry } from '@deepseek-ai/dsh-agent';`
- `import { AgentLoop } from '@deepseek-ai/dsh-agent-loop';`
- `import { LlmAdapter, LlmRuntime, isAgentLoopRequest } from '@deepseek-ai/dsh-llm';`
- `import { KNOWN_SESSION_EVENT_TYPES } from '@deepseek-ai/dsh-session';`
- `import { SessionStore, replaySession, useNativeTools } from './session-fixture.mjs';`
- `import { restoreReleasedV4Artifact } from '@deepseek-ai/dsh-session-format-v3-to-v4';`
- `import { SessionProjectionRegistry } from '@deepseek-ai/dsh-session-projection';`
- `import { SystemPrompt } from '@deepseek-ai/dsh-system-prompt';`
- `import { ToolRuntime } from '@deepseek-ai/dsh-tools';`
- `import * as entry from '../index.mjs';`

本仓库依赖：[`tests/session-fixture.mjs`](session-fixture.mjs.md)、[`index.mjs`](../index.mjs.md)。

## 验证场景（原始用例名）

- native requests recover isolated task paths after legal Surface projection without promoting model completion

## 声明与方法

本文件共 35 个声明。签名保留默认值；返回和异常是静态提取的直接路径，不是运行时类型推断。异步函数返回 Promise，生成器的 yield 不等于普通返回；类的继承方法请沿继承关系阅读。

- [`回调:test@21:22`](task-request.test.mjs.md#s-21-22-204-3)（21 行）
- [`回调:test@21:22.OfflineAdapter`](task-request.test.mjs.md#s-26-4-56-5)（26 行）
- [`回调:test@21:22.OfflineAdapter.stream`](task-request.test.mjs.md#s-27-19-55-7)（27 行）
- [`回调:test@21:22.OfflineAdapter.stream.回调:options.messages.findLast@34:60`](task-request.test.mjs.md#s-34-60-34-94)（34 行）
- [`回调:test@21:22.OfflineAdapter.stream.回调:options.messages.flatMap@35:53`](task-request.test.mjs.md#s-35-53-35-79)（35 行）
- [`回调:test@21:22.OfflineAdapter.stream.回调:options.messages.flatMap(…).filter@35:88`](task-request.test.mjs.md#s-35-88-35-118)（35 行）
- [`回调:test@21:22.OfflineAdapter.stream.回调:options.messages.flatMap(…).filter(…).flatMap@36:21`](task-request.test.mjs.md#s-36-21-36-56)（36 行）
- [`回调:test@21:22.OfflineAdapter.stream.回调:options.messages.flatMap(…).filter(…).flatMap(…).findLast@36:67`](task-request.test.mjs.md#s-36-67-36-129)（36 行）
- [`回调:test@21:22.回调:root.on@64:26`](task-request.test.mjs.md#s-64-26-70-5)（64 行）
- [`回调:test@21:22.回调:root.on@71:27`](task-request.test.mjs.md#s-71-27-71-69)（71 行）
- [`回调:test@21:22.回调:root.on@72:29`](task-request.test.mjs.md#s-72-29-72-37)（72 行）
- [`回调:test@21:22.observeSession`](task-request.test.mjs.md#s-74-51-79-5)（74 行）
- [`回调:test@21:22.observeSession.Symbol.dispose`](task-request.test.mjs.md#s-78-74-78-79)（78 行）
- [`回调:test@21:22.回调:t.after@82:12`](task-request.test.mjs.md#s-82-12-86-5)（82 行）
- [`回调:test@21:22.createAgent`](task-request.test.mjs.md#s-88-24-92-5)（88 行）
- [`回调:test@21:22.rawExecute`](task-request.test.mjs.md#s-96-23-99-5)（96 行）
- [`回调:test@21:22.execute`](task-request.test.mjs.md#s-100-20-103-5)（100 行）
- [`回调:test@21:22.mutate`](task-request.test.mjs.md#s-104-19-107-5)（104 行）
- [`回调:test@21:22.update`](task-request.test.mjs.md#s-108-19-111-5)（108 行）
- [`回调:test@21:22.回调:[a, b].map@112:34`](task-request.test.mjs.md#s-112-34-112-90)（112 行）
- [`回调:test@21:22.回调:[a, b].forEach@125:19`](task-request.test.mjs.md#s-125-19-126-80)（125 行）
- [`回调:test@21:22.回调:inputA.path.map@128:37`](task-request.test.mjs.md#s-128-37-128-53)（128 行）
- [`回调:test@21:22.send`](task-request.test.mjs.md#s-133-17-136-5)（133 行）
- [`回调:test@21:22.executionIn`](task-request.test.mjs.md#s-141-24-146-5)（141 行）
- [`回调:test@21:22.executionIn.回调:messages.flatMap@142:36`](task-request.test.mjs.md#s-142-36-142-62)（142 行）
- [`回调:test@21:22.executionIn.回调:messages.flatMap(…).filter@142:71`](task-request.test.mjs.md#s-142-71-142-101)（142 行）
- [`回调:test@21:22.executionIn.回调:messages.flatMap(…).filter(…).flatMap@143:17`](task-request.test.mjs.md#s-143-17-143-52)（143 行）
- [`回调:test@21:22.executionIn.回调:messages.flatMap(…).filter(…).flatMap(…).findLast@143:63`](task-request.test.mjs.md#s-143-63-143-125)（143 行）
- [`回调:test@21:22.回调:seen.at(…).findLast@162:49`](task-request.test.mjs.md#s-162-49-162-83)（162 行）
- [`回调:test@21:22.回调:seen.at(…).flatMap@165:39`](task-request.test.mjs.md#s-165-39-165-65)（165 行）
- [`回调:test@21:22.回调:seen.at(…).flatMap(…).findLast@165:76`](task-request.test.mjs.md#s-165-76-165-111)（165 行）
- [`回调:test@21:22.回调:requests.get(…).computed.findLast@168:72`](task-request.test.mjs.md#s-168-72-168-106)（168 行）
- [`回调:test@21:22.回调:requests.get(…).computed.findLast@169:71`](task-request.test.mjs.md#s-169-71-169-105)（169 行）
- [`回调:test@21:22.回调:a.session.snapshotEvents(…).find@183:53`](task-request.test.mjs.md#s-183-53-183-125)（183 行）
- [`回调:test@21:22.回调:recovered.path.map@194:40`](task-request.test.mjs.md#s-194-40-194-56)（194 行）

<a id="s-21-22-204-3"></a>
### `回调:test@21:22`

[源码 21–204 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.19.1/tests/task-request.test.mjs#L21) · ArrowFunctionExpression

验证场景：native requests recover isolated task paths after legal Surface projection without promoting model completion。通过本测试中的断言检查结果，而不是把函数正常返回当成正确性证明。

```javascript
async 回调:test@21:22(t)
```

**输入**

- `t` — `t`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`mkdtemp`、`path.join`、`os.tmpdir`、`Context`、`Map`、`SessionStore`、`SessionProjectionRegistry`、`root.plugin`、`LlmRuntime`、`ToolRuntime`、`useNativeTools`、`llm.registerAdapter`、`OfflineAdapter`、`root.on`、`root.provide`、`root.set`、`t.after`、`createAgent`、`AbortController`、`[a, b].map`、`execute`、`mutate`、`update`、`[a, b].forEach`、`assert.deepEqual`、`inputA.path.map`、`assert.equal`、`plans.set`、`JSON.stringify`、`Promise.all`、`send`、`assert.ok`、`JSON.stringify(…).includes`、`requests.get`、`assert.doesNotMatch`、`adapterRequests.get`、`executionIn`、`seen.at(…).findLast`、`seen.at`、`seen.at(…).flatMap(…).findLast`、`seen.at(…).flatMap`、`JSON.parse`、`requests.get(…).computed.findLast`、`rawExecute`、`a.session.snapshotEvents(…).find`、`a.session.snapshotEvents`、`structuredClone`、`a.session.append`、`requests.get(…).at`、`recovered.path.map`、`a.session.snapshotEvents(…).slice`、`restoreReleasedV4Artifact`、`agent.session.snapshotEvents`、`replaySession`、`replay.deriveMessages`、`agent.session.deriveMessages`。

<a id="s-26-4-56-5"></a>
### `回调:test@21:22.OfflineAdapter`

[源码 26–56 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.19.1/tests/task-request.test.mjs#L26) · ClassDeclaration · 继承 `LlmAdapter`

内部辅助声明 OfflineAdapter，服务于本文件上方列出的测试场景。输入、返回和直接调用见下方；没有独立对外权限。

```javascript
OfflineAdapter()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- 类定义；实例初始化与公开方法分别列在下方。

<a id="s-27-19-55-7"></a>
### `回调:test@21:22.OfflineAdapter.stream`

[源码 27–55 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.19.1/tests/task-request.test.mjs#L27) · FunctionExpression

内部辅助声明 stream，服务于本文件上方列出的测试场景。输入、返回和直接调用见下方；没有独立对外权限。

```javascript
async *stream(options)
```

**输入**

- `options` — `options`：当前入口支持的可选字段对象；不意味着任意键都接受。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`options.signal.throwIfAborted`、`adapterRequests.get`、`seen.push`、`structuredClone`、`adapterRequests.set`、`plans.get`、`JSON.parse`、`options.messages.findLast`、`options.messages.flatMap(…).filter(…).flatMap(…).findLast`、`options.messages.flatMap(…).filter(…).flatMap`、`options.messages.flatMap(…).filter`、`options.messages.flatMap`、`JSON.stringify`。

<a id="s-34-60-34-94"></a>
### `回调:test@21:22.OfflineAdapter.stream.回调:options.messages.findLast@34:60`

[源码 34–34 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.19.1/tests/task-request.test.mjs#L34) · ArrowFunctionExpression

找到最后一项匹配项。它属于 回调:test@21:22.OfflineAdapter.stream 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:options.messages.findLast@34:60(message)
```

**输入**

- `message` — `message`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `message.role === 'tool'`

<a id="s-35-53-35-79"></a>
### `回调:test@21:22.OfflineAdapter.stream.回调:options.messages.flatMap@35:53`

[源码 35–35 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.19.1/tests/task-request.test.mjs#L35) · ArrowFunctionExpression

逐项转换并展开结果。它属于 回调:test@21:22.OfflineAdapter.stream 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:options.messages.flatMap@35:53(message)
```

**输入**

- `message` — `message`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `message.content`

<a id="s-35-88-35-118"></a>
### `回调:test@21:22.OfflineAdapter.stream.回调:options.messages.flatMap(…).filter@35:88`

[源码 35–35 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.19.1/tests/task-request.test.mjs#L35) · ArrowFunctionExpression

筛选保留项。它属于 回调:test@21:22.OfflineAdapter.stream 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:options.messages.flatMap(…).filter@35:88(block)
```

**输入**

- `block` — `block`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `block.type === 'text'`

<a id="s-36-21-36-56"></a>
### `回调:test@21:22.OfflineAdapter.stream.回调:options.messages.flatMap(…).filter(…).flatMap@36:21`

[源码 36–36 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.19.1/tests/task-request.test.mjs#L36) · ArrowFunctionExpression

逐项转换并展开结果。它属于 回调:test@21:22.OfflineAdapter.stream 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:options.messages.flatMap(…).filter(…).flatMap@36:21(block)
```

**输入**

- `block` — `block`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `block.text.split(/\r?\n/u)`

**直接调用**：`block.text.split`。

<a id="s-36-67-36-129"></a>
### `回调:test@21:22.OfflineAdapter.stream.回调:options.messages.flatMap(…).filter(…).flatMap(…).findLast@36:67`

[源码 36–36 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.19.1/tests/task-request.test.mjs#L36) · ArrowFunctionExpression

找到最后一项匹配项。它属于 回调:test@21:22.OfflineAdapter.stream 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:options.messages.flatMap(…).filter(…).flatMap(…).findLast@36:67(text)
```

**输入**

- `text` — `text`：待处理文本。

**返回路径（源码直接表达式）**

- `text.startsWith('{"format":"vctx-execution-state-v1"')`

**直接调用**：`text.startsWith`。

<a id="s-64-26-70-5"></a>
### `回调:test@21:22.回调:root.on@64:26`

[源码 64–70 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.19.1/tests/task-request.test.mjs#L64) · ArrowFunctionExpression

处理该位置登记的宿主/流事件。它属于 回调:test@21:22 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:root.on@64:26(options, next)
```

**输入**

- `options` — `options`：当前入口支持的可选字段对象；不意味着任意键都接受。
- `next` — `next`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `next()`

**直接调用**：`assert.equal`、`isAgentLoopRequest`、`Object.isFrozen`、`requests.get`、`seen.push`、`structuredClone`、`requests.set`、`next`。

<a id="s-71-27-71-69"></a>
### `回调:test@21:22.回调:root.on@71:27`

[源码 71–71 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.19.1/tests/task-request.test.mjs#L71) · ArrowFunctionExpression

处理该位置登记的宿主/流事件。它属于 回调:test@21:22 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:root.on@71:27(payload)
```

**输入**

- `payload` — `payload`：冻结的操作输入或待序列化的结果对象。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`errors.push`。

<a id="s-72-29-72-37"></a>
### `回调:test@21:22.回调:root.on@72:29`

[源码 72–72 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.19.1/tests/task-request.test.mjs#L72) · ArrowFunctionExpression

处理该位置登记的宿主/流事件。它属于 回调:test@21:22 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:root.on@72:29()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

<a id="s-74-51-79-5"></a>
### `回调:test@21:22.observeSession`

[源码 74–79 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.19.1/tests/task-request.test.mjs#L74) · FunctionExpression

为隔离预览返回合成会话观察切面。

```javascript
async observeSession(id, { signal })
```

**输入**

- `id` — `id`：当前模块的对象身份。
- `{ signal }` — `signal`：取消信号；取消后不可继续推进确认水位。

**返回路径（源码直接表达式）**

- `{ source: 'live', header: session.header, events, cursor: events.length - 1, inheritedEventCount: session.inheritedEventCount, [Symbol.dispose]() {} }`

静态可见返回形状（不含被调方法及展开字段的完整类型）：

- `对象字段：source、header、events、cursor、inheritedEventCount、Symbol.dispose`

**直接调用**：`signal.throwIfAborted`、`sessions.get`、`session.snapshotEvents`。

<a id="s-78-74-78-79"></a>
### `回调:test@21:22.observeSession.Symbol.dispose`

[源码 78–78 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.19.1/tests/task-request.test.mjs#L78) · FunctionExpression

内部辅助声明 Symbol.dispose，服务于本文件上方列出的测试场景。输入、返回和直接调用见下方；没有独立对外权限。

```javascript
Symbol.dispose()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

<a id="s-82-12-86-5"></a>
### `回调:test@21:22.回调:t.after@82:12`

[源码 82–86 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.19.1/tests/task-request.test.mjs#L82) · ArrowFunctionExpression

执行 t.after 在此位置委托的工作。它属于 回调:test@21:22 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
async 回调:t.after@82:12()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`handle.dispose`、`fiber.dispose`、`root.fiber.dispose`、`rm`。

<a id="s-88-24-92-5"></a>
### `回调:test@21:22.createAgent`

[源码 88–92 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.19.1/tests/task-request.test.mjs#L88) · ArrowFunctionExpression

内部辅助声明 createAgent，服务于本文件上方列出的测试场景。输入、返回和直接调用见下方；没有独立对外权限。

```javascript
async createAgent(id, model)
```

**输入**

- `id` — `id`：当前模块的对象身份。
- `model` — `model`：可选本地语义模型名称或路径。

**返回路径（源码直接表达式）**

- `handle.agent`

**直接调用**：`agents.create`、`handles.push`。

<a id="s-96-23-99-5"></a>
### `回调:test@21:22.rawExecute`

[源码 96–99 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.19.1/tests/task-request.test.mjs#L96) · ArrowFunctionExpression

内部辅助声明 rawExecute，服务于本文件上方列出的测试场景。输入、返回和直接调用见下方；没有独立对外权限。

```javascript
async rawExecute(agent, operation, input = {})
```

**输入**

- `agent` — `agent`：当前宿主 Agent 对象。
- `operation` — `operation`：待执行操作名称。
- `input = {}` — `input`：工具/HTTP 参数对象；vctx 外层 input 字段则是编码后的 JSON 字符串。

**返回路径（源码直接表达式）**

- `batch.results[0].result`

**直接调用**：`tools.execute`、`randomUUID`、`JSON.stringify`。

<a id="s-100-20-103-5"></a>
### `回调:test@21:22.execute`

[源码 100–103 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.19.1/tests/task-request.test.mjs#L100) · ArrowFunctionExpression

执行已验证操作或消费者回调，传播当前模块生命周期约束。

```javascript
async execute(agent, operation, input = {})
```

**输入**

- `agent` — `agent`：当前宿主 Agent 对象。
- `operation` — `operation`：待执行操作名称。
- `input = {}` — `input`：工具/HTTP 参数对象；vctx 外层 input 字段则是编码后的 JSON 字符串。

**返回路径（源码直接表达式）**

- `result.value`

**直接调用**：`rawExecute`、`assert.equal`、`JSON.stringify`。

<a id="s-104-19-107-5"></a>
### `回调:test@21:22.mutate`

[源码 104–107 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.19.1/tests/task-request.test.mjs#L104) · ArrowFunctionExpression

串行执行一个写意图，并保存明确结果或未确认状态。

```javascript
async mutate(agent, operation, input)
```

**输入**

- `agent` — `agent`：当前宿主 Agent 对象。
- `operation` — `operation`：待执行操作名称。
- `input` — `input`：工具/HTTP 参数对象；vctx 外层 input 字段则是编码后的 JSON 字符串。

**返回路径（源码直接表达式）**

- `execute(agent, operation, { request_id: randomUUID(), expected_revision: status.revision, ...input })`

**直接调用**：`execute`、`randomUUID`。

<a id="s-108-19-111-5"></a>
### `回调:test@21:22.update`

[源码 108–111 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.19.1/tests/task-request.test.mjs#L108) · ArrowFunctionExpression

在所在内核流程中追加一个经过校验的页面链接或版本变化。

```javascript
async update(agent, ref, input)
```

**输入**

- `agent` — `agent`：当前宿主 Agent 对象。
- `ref` — `ref`：实际返回的固定引用，不猜测 ID 或版本。
- `input` — `input`：工具/HTTP 参数对象；vctx 外层 input 字段则是编码后的 JSON 字符串。

**返回路径（源码直接表达式）**

- `mutate(agent, 'task_update', { ref, expected_version: task.version, ...input })`

**直接调用**：`execute`、`mutate`。

<a id="s-112-34-112-90"></a>
### `回调:test@21:22.回调:[a, b].map@112:34`

[源码 112–112 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.19.1/tests/task-request.test.mjs#L112) · ArrowFunctionExpression

逐项生成新表示。它属于 回调:test@21:22 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:[a, b].map@112:34(agent)
```

**输入**

- `agent` — `agent`：当前宿主 Agent 对象。

**返回路径（源码直接表达式）**

- `structuredClone(agent.session.snapshotEvents())`

**直接调用**：`structuredClone`、`agent.session.snapshotEvents`。

<a id="s-125-19-126-80"></a>
### `回调:test@21:22.回调:[a, b].forEach@125:19`

[源码 125–126 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.19.1/tests/task-request.test.mjs#L125) · ArrowFunctionExpression

逐项执行当前副作用。它属于 回调:test@21:22 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:[a, b].forEach@125:19(agent, index)
```

**输入**

- `agent` — `agent`：当前宿主 Agent 对象。
- `index` — `index`：当前列表元素下标。

**返回路径（源码直接表达式）**

- `assert.deepEqual(agent.session.snapshotEvents(), hostBefore[index], 'task management stores metadata without appending synthetic host events')`

**直接调用**：`assert.deepEqual`、`agent.session.snapshotEvents`。

<a id="s-128-37-128-53"></a>
### `回调:test@21:22.回调:inputA.path.map@128:37`

[源码 128–128 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.19.1/tests/task-request.test.mjs#L128) · ArrowFunctionExpression

逐项生成新表示。它属于 回调:test@21:22 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:inputA.path.map@128:37(item)
```

**输入**

- `item` — `item`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `item.ref`

<a id="s-133-17-136-5"></a>
### `回调:test@21:22.send`

[源码 133–136 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.19.1/tests/task-request.test.mjs#L133) · ArrowFunctionExpression

序列化 JSON 并写入状态码、长度和禁止缓存的响应头。

```javascript
async send(agent, id, text)
```

**输入**

- `agent` — `agent`：当前宿主 Agent 对象。
- `id` — `id`：当前模块的对象身份。
- `text` — `text`：待处理文本。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`agent.followup`、`agent.whenIdle`、`assert.deepEqual`。

<a id="s-141-24-146-5"></a>
### `回调:test@21:22.executionIn`

[源码 141–146 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.19.1/tests/task-request.test.mjs#L141) · ArrowFunctionExpression

内部辅助声明 executionIn，服务于本文件上方列出的测试场景。输入、返回和直接调用见下方；没有独立对外权限。

```javascript
executionIn(messages)
```

**输入**

- `messages` — `messages`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `JSON.parse(line)`

**直接调用**：`messages.flatMap(…).filter(…).flatMap(…).findLast`、`messages.flatMap(…).filter(…).flatMap`、`messages.flatMap(…).filter`、`messages.flatMap`、`assert.ok`、`Buffer.byteLength`、`JSON.parse`。

<a id="s-142-36-142-62"></a>
### `回调:test@21:22.executionIn.回调:messages.flatMap@142:36`

[源码 142–142 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.19.1/tests/task-request.test.mjs#L142) · ArrowFunctionExpression

逐项转换并展开结果。它属于 回调:test@21:22.executionIn 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:messages.flatMap@142:36(message)
```

**输入**

- `message` — `message`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `message.content`

<a id="s-142-71-142-101"></a>
### `回调:test@21:22.executionIn.回调:messages.flatMap(…).filter@142:71`

[源码 142–142 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.19.1/tests/task-request.test.mjs#L142) · ArrowFunctionExpression

筛选保留项。它属于 回调:test@21:22.executionIn 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:messages.flatMap(…).filter@142:71(block)
```

**输入**

- `block` — `block`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `block.type === 'text'`

<a id="s-143-17-143-52"></a>
### `回调:test@21:22.executionIn.回调:messages.flatMap(…).filter(…).flatMap@143:17`

[源码 143–143 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.19.1/tests/task-request.test.mjs#L143) · ArrowFunctionExpression

逐项转换并展开结果。它属于 回调:test@21:22.executionIn 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:messages.flatMap(…).filter(…).flatMap@143:17(block)
```

**输入**

- `block` — `block`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `block.text.split(/\r?\n/u)`

**直接调用**：`block.text.split`。

<a id="s-143-63-143-125"></a>
### `回调:test@21:22.executionIn.回调:messages.flatMap(…).filter(…).flatMap(…).findLast@143:63`

[源码 143–143 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.19.1/tests/task-request.test.mjs#L143) · ArrowFunctionExpression

找到最后一项匹配项。它属于 回调:test@21:22.executionIn 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:messages.flatMap(…).filter(…).flatMap(…).findLast@143:63(text)
```

**输入**

- `text` — `text`：待处理文本。

**返回路径（源码直接表达式）**

- `text.startsWith('{"format":"vctx-execution-state-v1"')`

**直接调用**：`text.startsWith`。

<a id="s-162-49-162-83"></a>
### `回调:test@21:22.回调:seen.at(…).findLast@162:49`

[源码 162–162 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.19.1/tests/task-request.test.mjs#L162) · ArrowFunctionExpression

找到最后一项匹配项。它属于 回调:test@21:22 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:seen.at(…).findLast@162:49(message)
```

**输入**

- `message` — `message`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `message.role === 'tool'`

<a id="s-165-39-165-65"></a>
### `回调:test@21:22.回调:seen.at(…).flatMap@165:39`

[源码 165–165 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.19.1/tests/task-request.test.mjs#L165) · ArrowFunctionExpression

逐项转换并展开结果。它属于 回调:test@21:22 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:seen.at(…).flatMap@165:39(message)
```

**输入**

- `message` — `message`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `message.content`

<a id="s-165-76-165-111"></a>
### `回调:test@21:22.回调:seen.at(…).flatMap(…).findLast@165:76`

[源码 165–165 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.19.1/tests/task-request.test.mjs#L165) · ArrowFunctionExpression

找到最后一项匹配项。它属于 回调:test@21:22 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:seen.at(…).flatMap(…).findLast@165:76(block)
```

**输入**

- `block` — `block`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `block.type === 'tool-call'`

<a id="s-168-72-168-106"></a>
### `回调:test@21:22.回调:requests.get(…).computed.findLast@168:72`

[源码 168–168 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.19.1/tests/task-request.test.mjs#L168) · ArrowFunctionExpression

找到最后一项匹配项。它属于 回调:test@21:22 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:requests.get(…).computed.findLast@168:72(message)
```

**输入**

- `message` — `message`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `message.role === 'tool'`

<a id="s-169-71-169-105"></a>
### `回调:test@21:22.回调:requests.get(…).computed.findLast@169:71`

[源码 169–169 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.19.1/tests/task-request.test.mjs#L169) · ArrowFunctionExpression

找到最后一项匹配项。它属于 回调:test@21:22 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:requests.get(…).computed.findLast@169:71(message)
```

**输入**

- `message` — `message`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `message.role === 'tool'`

<a id="s-183-53-183-125"></a>
### `回调:test@21:22.回调:a.session.snapshotEvents(…).find@183:53`

[源码 183–183 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.19.1/tests/task-request.test.mjs#L183) · ArrowFunctionExpression

找到第一项匹配项。它属于 回调:test@21:22 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:a.session.snapshotEvents(…).find@183:53(event)
```

**输入**

- `event` — `event`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `event.type === 'user/message' && event.data.id === 'old-user-a'`

<a id="s-194-40-194-56"></a>
### `回调:test@21:22.回调:recovered.path.map@194:40`

[源码 194–194 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.19.1/tests/task-request.test.mjs#L194) · ArrowFunctionExpression

逐项生成新表示。它属于 回调:test@21:22 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:recovered.path.map@194:40(item)
```

**输入**

- `item` — `item`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `item.ref`
