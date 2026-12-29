# `tests/result-request.test.mjs`

> 本页由源码结构与人工中文说明组合生成；修改说明请编辑 scripts/document-notes.mjs，再运行 npm run docs:build。

[全部目录](../../README.md) · [方法总索引](../../SYMBOLS.md) · [固定版本源码](https://github.com/shaocuirong/dsh-vcontext/blob/v0.19.1/tests/result-request.test.mjs)

## 这个文件解决什么问题

回归测试：result-request。覆盖同名功能的输入、边界和结果约束。 下方列出测试场景与所有辅助声明；fixture 是合成环境，不是生产会话。

相关设计研究：[R1](../../../REFERENCES.md#r1)。链接解释采纳点和差异，不代表此文件完整复现论文或继承其效果结论。

这里的私有辅助方法和回调同样纳入清点；出现在本页不等于模型或 HTTP 调用者拥有调用权限。

## 依赖与阅读顺序

- `import test from 'node:test';`
- `import assert from 'node:assert/strict';`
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
- `import { ToolRuntime, defineTool } from '@deepseek-ai/dsh-tools';`
- `import { Service } from '../adapter/service.mjs';`
- `import { createSessionBridge } from '../adapter/session-bridge.mjs';`
- `import { createResultProjection } from '../adapter/result-projection.mjs';`

本仓库依赖：[`tests/session-fixture.mjs`](session-fixture.mjs.md)、[`adapter/service.mjs`](../adapter/service.mjs.md)、[`adapter/session-bridge.mjs`](../adapter/session-bridge.mjs.md)、[`adapter/result-projection.mjs`](../adapter/result-projection.mjs.md)。

## 验证场景（原始用例名）

- real AgentLoop sends a reference after projection and exact original tool content after restore

## 声明与方法

本文件共 20 个声明。签名保留默认值；返回和异常是静态提取的直接路径，不是运行时类型推断。异步函数返回 Promise，生成器的 yield 不等于普通返回；类的继承方法请沿继承关系阅读。

- [`回调:test@21:124`](result-request.test.mjs.md#s-21-124-140-1)（21 行）
- [`回调:test@21:124.OfflineAdapter`](result-request.test.mjs.md#s-27-2-44-3)（27 行）
- [`回调:test@21:124.OfflineAdapter.stream`](result-request.test.mjs.md#s-28-17-43-5)（28 行）
- [`回调:test@21:124.回调:root.on@53:24`](result-request.test.mjs.md#s-53-24-58-3)（53 行）
- [`回调:test@21:124.回调:root.on@59:25`](result-request.test.mjs.md#s-59-25-59-67)（59 行）
- [`回调:test@21:124.回调:root.on@62:27`](result-request.test.mjs.md#s-62-27-62-35)（62 行）
- [`回调:test@21:124.observeSession`](result-request.test.mjs.md#s-64-49-69-3)（64 行）
- [`回调:test@21:124.observeSession.Symbol.dispose`](result-request.test.mjs.md#s-68-72-68-77)（68 行）
- [`回调:test@21:124.render`](result-request.test.mjs.md#s-71-50-71-99)（71 行）
- [`回调:test@21:124.execute`](result-request.test.mjs.md#s-72-13-72-29)（72 行）
- [`回调:test@21:124.回调:t.after@79:10`](result-request.test.mjs.md#s-79-10-82-3)（79 行）
- [`回调:test@21:124.verifyRoundtrip`](result-request.test.mjs.md#s-86-26-92-3)（86 行）
- [`回调:test@21:124.send`](result-request.test.mjs.md#s-93-15-97-3)（93 行）
- [`回调:test@21:124.回调:agent.session.snapshotEvents(…).find@100:55`](result-request.test.mjs.md#s-100-55-100-92)（100 行）
- [`回调:test@21:124.回调:requests.at(…).find@104:40`](result-request.test.mjs.md#s-104-40-104-74)（104 行）
- [`回调:test@21:124.回调:assert.throws@113:16`](result-request.test.mjs.md#s-113-16-115-28)（113 行）
- [`回调:test@21:124.回调:compactRequest.find@122:40`](result-request.test.mjs.md#s-122-40-122-74)（122 行）
- [`回调:test@21:124.回调:compactRequest.flatMap@129:38`](result-request.test.mjs.md#s-129-38-129-64)（129 行）
- [`回调:test@21:124.回调:compactRequest.flatMap(…).find@129:71`](result-request.test.mjs.md#s-129-71-129-106)（129 行）
- [`回调:test@21:124.回调:restoredRequest.find@135:40`](result-request.test.mjs.md#s-135-40-135-74)（135 行）

<a id="s-21-124-140-1"></a>
### `回调:test@21:124`

[源码 21–140 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.19.1/tests/result-request.test.mjs#L21) · ArrowFunctionExpression

验证场景：real AgentLoop sends a reference after projection and exact original tool content after restore。通过本测试中的断言检查结果，而不是把函数正常返回当成正确性证明。

```javascript
async 回调:test@21:124(t)
```

**输入**

- `t` — `t`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`mkdtemp`、`path.join`、`os.tmpdir`、`Context`、`'\ufeffOFFLINE_ORIGINAL {{literal}}\r\n原文证据\r\n'.repeat`、`SessionStore`、`SessionProjectionRegistry`、`root.plugin`、`LlmRuntime`、`ToolRuntime`、`useNativeTools`、`llm.registerAdapter`、`OfflineAdapter`、`root.on`、`root.provide`、`root.set`、`tools.register`、`defineTool`、`Service`、`createSessionBridge`、`createResultProjection`、`t.after`、`agents.create`、`send`、`assert.equal`、`agent.session.snapshotEvents(…).find`、`agent.session.snapshotEvents`、`JSON.stringify`、`requests.at(…).find`、`requests.at`、`verifyRoundtrip`、`replaySession`、`invalid.append`、`structuredClone`、`assert.throws`、`controller.project`、`compactRequest.find`、`assert.match`、`assert.ok`、`reference.content.computed.text.includes`、`assert.doesNotMatch`、`assert.deepEqual`、`adapterRequests.at`、`compactRequest.flatMap(…).find`、`compactRequest.flatMap`、`controller.restore`、`restoredRequest.find`、`agent.session.snapshotEvents(…).slice`。

<a id="s-27-2-44-3"></a>
### `回调:test@21:124.OfflineAdapter`

[源码 27–44 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.19.1/tests/result-request.test.mjs#L27) · ClassDeclaration · 继承 `LlmAdapter`

内部辅助声明 OfflineAdapter，服务于本文件上方列出的测试场景。输入、返回和直接调用见下方；没有独立对外权限。

```javascript
OfflineAdapter()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- 类定义；实例初始化与公开方法分别列在下方。

<a id="s-28-17-43-5"></a>
### `回调:test@21:124.OfflineAdapter.stream`

[源码 28–43 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.19.1/tests/result-request.test.mjs#L28) · FunctionExpression

内部辅助声明 stream，服务于本文件上方列出的测试场景。输入、返回和直接调用见下方；没有独立对外权限。

```javascript
async *stream(options)
```

**输入**

- `options` — `options`：当前入口支持的可选字段对象；不意味着任意键都接受。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`options.signal.throwIfAborted`、`adapterRequests.push`、`structuredClone`。

<a id="s-53-24-58-3"></a>
### `回调:test@21:124.回调:root.on@53:24`

[源码 53–58 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.19.1/tests/result-request.test.mjs#L53) · ArrowFunctionExpression

处理该位置登记的宿主/流事件。它属于 回调:test@21:124 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:root.on@53:24(options, next)
```

**输入**

- `options` — `options`：当前入口支持的可选字段对象；不意味着任意键都接受。
- `next` — `next`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `next()`

**直接调用**：`assert.equal`、`isAgentLoopRequest`、`Object.isFrozen`、`requests.push`、`structuredClone`、`next`。

<a id="s-59-25-59-67"></a>
### `回调:test@21:124.回调:root.on@59:25`

[源码 59–59 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.19.1/tests/result-request.test.mjs#L59) · ArrowFunctionExpression

处理该位置登记的宿主/流事件。它属于 回调:test@21:124 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:root.on@59:25(payload)
```

**输入**

- `payload` — `payload`：冻结的操作输入或待序列化的结果对象。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`errors.push`。

<a id="s-62-27-62-35"></a>
### `回调:test@21:124.回调:root.on@62:27`

[源码 62–62 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.19.1/tests/result-request.test.mjs#L62) · ArrowFunctionExpression

处理该位置登记的宿主/流事件。它属于 回调:test@21:124 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:root.on@62:27()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

<a id="s-64-49-69-3"></a>
### `回调:test@21:124.observeSession`

[源码 64–69 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.19.1/tests/result-request.test.mjs#L64) · FunctionExpression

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

<a id="s-68-72-68-77"></a>
### `回调:test@21:124.observeSession.Symbol.dispose`

[源码 68–68 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.19.1/tests/result-request.test.mjs#L68) · FunctionExpression

内部辅助声明 Symbol.dispose，服务于本文件上方列出的测试场景。输入、返回和直接调用见下方；没有独立对外权限。

```javascript
Symbol.dispose()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

<a id="s-71-50-71-99"></a>
### `回调:test@21:124.render`

[源码 71–71 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.19.1/tests/result-request.test.mjs#L71) · ArrowFunctionExpression

生成插件注入文本；只有宿主后续请求使用它才影响模型输入。

```javascript
render(_args, value)
```

**输入**

- `_args` — `_args`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。
- `value` — `value`：当前辅助函数要处理的值；具体类型由检查和调用者决定。

**返回路径（源码直接表达式）**

- `[{ type: 'text', text: value }]`

<a id="s-72-13-72-29"></a>
### `回调:test@21:124.execute`

[源码 72–72 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.19.1/tests/result-request.test.mjs#L72) · ArrowFunctionExpression

执行已验证操作或消费者回调，传播当前模块生命周期约束。

```javascript
async execute()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `body`

<a id="s-79-10-82-3"></a>
### `回调:test@21:124.回调:t.after@79:10`

[源码 79–82 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.19.1/tests/result-request.test.mjs#L79) · ArrowFunctionExpression

执行 t.after 在此位置委托的工作。它属于 回调:test@21:124 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
async 回调:t.after@79:10()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`controller.dispose`、`bridge.dispose`、`handle.dispose`、`transport.dispose`、`root.fiber.dispose`、`rm`。

<a id="s-86-26-92-3"></a>
### `回调:test@21:124.verifyRoundtrip`

[源码 86–92 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.19.1/tests/result-request.test.mjs#L86) · ArrowFunctionExpression

内部辅助声明 verifyRoundtrip，服务于本文件上方列出的测试场景。输入、返回和直接调用见下方；没有独立对外权限。

```javascript
verifyRoundtrip()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`restoreReleasedV4Artifact`、`structuredClone`、`agent.session.snapshotEvents`、`replaySession`、`assert.deepEqual`、`replay.deriveMessages`、`agent.session.deriveMessages`。

<a id="s-93-15-97-3"></a>
### `回调:test@21:124.send`

[源码 93–97 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.19.1/tests/result-request.test.mjs#L93) · ArrowFunctionExpression

序列化 JSON 并写入状态码、长度和禁止缓存的响应头。

```javascript
async send(id)
```

**输入**

- `id` — `id`：当前模块的对象身份。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`agent.followup`、`agent.whenIdle`、`assert.deepEqual`。

<a id="s-100-55-100-92"></a>
### `回调:test@21:124.回调:agent.session.snapshotEvents(…).find@100:55`

[源码 100–100 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.19.1/tests/result-request.test.mjs#L100) · ArrowFunctionExpression

找到第一项匹配项。它属于 回调:test@21:124 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:agent.session.snapshotEvents(…).find@100:55(event)
```

**输入**

- `event` — `event`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `event.type === 'tool/result'`

<a id="s-104-40-104-74"></a>
### `回调:test@21:124.回调:requests.at(…).find@104:40`

[源码 104–104 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.19.1/tests/result-request.test.mjs#L104) · ArrowFunctionExpression

找到第一项匹配项。它属于 回调:test@21:124 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:requests.at(…).find@104:40(message)
```

**输入**

- `message` — `message`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `message.role === 'tool'`

<a id="s-113-16-115-28"></a>
### `回调:test@21:124.回调:assert.throws@113:16`

[源码 113–115 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.19.1/tests/result-request.test.mjs#L113) · ArrowFunctionExpression

执行 assert.throws 在此位置委托的工作。它属于 回调:test@21:124 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:assert.throws@113:16()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `restoreReleasedV4Artifact({ header: structuredClone(invalid.header), events: structuredClone(invalid.snapshotEvents()), inheritedEventCount: invalid.inheritedEventCount }, KNOWN_SESSION_EVENT_TYPES)`

**直接调用**：`restoreReleasedV4Artifact`、`structuredClone`、`invalid.snapshotEvents`。

<a id="s-122-40-122-74"></a>
### `回调:test@21:124.回调:compactRequest.find@122:40`

[源码 122–122 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.19.1/tests/result-request.test.mjs#L122) · ArrowFunctionExpression

找到第一项匹配项。它属于 回调:test@21:124 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:compactRequest.find@122:40(message)
```

**输入**

- `message` — `message`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `message.role === 'tool'`

<a id="s-129-38-129-64"></a>
### `回调:test@21:124.回调:compactRequest.flatMap@129:38`

[源码 129–129 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.19.1/tests/result-request.test.mjs#L129) · ArrowFunctionExpression

逐项转换并展开结果。它属于 回调:test@21:124 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:compactRequest.flatMap@129:38(message)
```

**输入**

- `message` — `message`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `message.content`

<a id="s-129-71-129-106"></a>
### `回调:test@21:124.回调:compactRequest.flatMap(…).find@129:71`

[源码 129–129 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.19.1/tests/result-request.test.mjs#L129) · ArrowFunctionExpression

找到第一项匹配项。它属于 回调:test@21:124 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:compactRequest.flatMap(…).find@129:71(block)
```

**输入**

- `block` — `block`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `block.type === 'tool-call'`

<a id="s-135-40-135-74"></a>
### `回调:test@21:124.回调:restoredRequest.find@135:40`

[源码 135–135 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.19.1/tests/result-request.test.mjs#L135) · ArrowFunctionExpression

找到第一项匹配项。它属于 回调:test@21:124 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:restoredRequest.find@135:40(message)
```

**输入**

- `message` — `message`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `message.role === 'tool'`
