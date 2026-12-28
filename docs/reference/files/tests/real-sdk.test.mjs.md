# `tests/real-sdk.test.mjs`

> 本页由源码结构与人工中文说明组合生成；修改说明请编辑 scripts/document-notes.mjs，再运行 npm run docs:build。

[全部目录](../../README.md) · [方法总索引](../../SYMBOLS.md) · [固定版本源码](https://github.com/shaocuirong/dsh-vcontext/blob/v0.19.0/tests/real-sdk.test.mjs)

## 这个文件解决什么问题

回归测试：real-sdk。覆盖同名功能的输入、边界和结果约束。 下方列出测试场景与所有辅助声明；fixture 是合成环境，不是生产会话。

这里的私有辅助方法和回调同样纳入清点；出现在本页不等于模型或 HTTP 调用者拥有调用权限。

## 依赖与阅读顺序

- `import test from 'node:test';`
- `import assert from 'node:assert/strict';`
- `import { createRequire } from 'node:module';`
- `import { pathToFileURL, fileURLToPath } from 'node:url';`
- `import { mkdtemp, rm } from 'node:fs/promises';`
- `import { tmpdir } from 'node:os';`
- `import { join, resolve } from 'node:path';`
- `import { mount } from '../adapter/plugin.mjs';`
- `import { Bridge } from '../adapter/bridge.mjs';`
- `import { SessionStore } from './session-fixture.mjs';`

本仓库依赖：[`adapter/plugin.mjs`](../adapter/plugin.mjs.md)、[`adapter/bridge.mjs`](../adapter/bridge.mjs.md)、[`tests/session-fixture.mjs`](session-fixture.mjs.md)。

## 验证场景（原始用例名）

- real Cordis + dsh SDK: registration, execution, scoped assembly, cleanup

## 声明与方法

本文件共 10 个声明。签名保留默认值；返回和异常是静态提取的直接路径，不是运行时类型推断。异步函数返回 Promise，生成器的 yield 不等于普通返回；类的继承方法请沿继承关系阅读。

- [`回调:test@16:109`](real-sdk.test.mjs.md#s-16-109-114-3)（16 行）
- [`回调:test@16:109.load`](real-sdk.test.mjs.md#s-18-17-18-74)（18 行）
- [`回调:test@16:109.apply`](real-sdk.test.mjs.md#s-47-108-49-5)（47 行）
- [`回调:test@16:109.apply`](real-sdk.test.mjs.md#s-55-85-55-111)（55 行）
- [`回调:test@16:109.回调:t.after@58:12`](real-sdk.test.mjs.md#s-58-12-61-5)（58 行）
- [`回调:test@16:109.回调:schemas.some@68:27`](real-sdk.test.mjs.md#s-68-27-68-45)（68 行）
- [`回调:test@16:109.execute`](real-sdk.test.mjs.md#s-69-20-73-5)（69 行）
- [`回调:test@16:109.回调:root.waterfall@87:105`](real-sdk.test.mjs.md#s-87-105-87-134)（87 行）
- [`回调:test@16:109.turn`](real-sdk.test.mjs.md#s-97-19-97-114)（97 行）
- [`回调:test@16:109.回调:tools.getAll(…).some@112:42`](real-sdk.test.mjs.md#s-112-42-112-60)（112 行）

<a id="s-16-109-114-3"></a>
### `回调:test@16:109`

[源码 16–114 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.19.0/tests/real-sdk.test.mjs#L16) · ArrowFunctionExpression

验证场景：real Cordis + dsh SDK: registration, execution, scoped assembly, cleanup。通过本测试中的断言检查结果，而不是把函数正常返回当成正确性证明。

```javascript
async 回调:test@16:109(t)
```

**输入**

- `t` — `t`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**当前声明直接抛出的异常**（被调方法还可能向上传播异常）

- `error`

**直接调用**：`createRequire`、`join`、`resolve`、`load`、`Context`、`SessionStore`、`SessionProjectionRegistry`、`WebServer`、`root.plugin`、`tools.setRoot`、`NativeToolRegistry`、`mkdtemp`、`tmpdir`、`t.diagnostic`、`createScope`、`t.after`、`assert.equal`、`webServer.match`、`AbortController`、`root.serial`、`scopeTarget`、`tools.getAll`、`assert.ok`、`schemas.some`、`execute`、`JSON.stringify`、`prompt.assemble`、`assert.match`、`renderContextSnapshot`、`assert.doesNotMatch`、`renderPrompt`、`root.waterfall`、`Bridge`、`control.call`、`'replaceable '.repeat`、`sessions.create`、`eventSession.append`、`turn`、`report.value.replacement.state.last.evicted.includes`、`control.dispose`、`fiber.dispose`、`tools.getAll(…).some`。

<a id="s-18-17-18-74"></a>
### `回调:test@16:109.load`

[源码 18–18 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.19.0/tests/real-sdk.test.mjs#L18) · ArrowFunctionExpression

加载当前选中查询的最新数据。

```javascript
load(name)
```

**输入**

- `name` — `name`：当前对象、字段或服务的名称。

**返回路径（源码直接表达式）**

- `import(pathToFileURL(require.resolve(name)).href)`

**直接调用**：`pathToFileURL`、`require.resolve`。

<a id="s-47-108-49-5"></a>
### `回调:test@16:109.apply`

[源码 47–49 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.19.0/tests/real-sdk.test.mjs#L47) · FunctionExpression

将已经验证的候选应用到当前模块拥有的投影。

```javascript
apply(ctx)
```

**输入**

- `ctx` — `ctx`：Harness 提供的插件/Agent 服务上下文。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`mount`。

<a id="s-55-85-55-111"></a>
### `回调:test@16:109.apply`

[源码 55–55 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.19.0/tests/real-sdk.test.mjs#L55) · FunctionExpression

将已经验证的候选应用到当前模块拥有的投影。

```javascript
apply(ctx)
```

**输入**

- `ctx` — `ctx`：Harness 提供的插件/Agent 服务上下文。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

<a id="s-58-12-61-5"></a>
### `回调:test@16:109.回调:t.after@58:12`

[源码 58–61 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.19.0/tests/real-sdk.test.mjs#L58) · ArrowFunctionExpression

执行 t.after 在此位置委托的工作。它属于 回调:test@16:109 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
async 回调:t.after@58:12()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`fiber.dispose`、`a.dispose`、`b.dispose`、`root.fiber.dispose`、`rm`。

<a id="s-68-27-68-45"></a>
### `回调:test@16:109.回调:schemas.some@68:27`

[源码 68–68 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.19.0/tests/real-sdk.test.mjs#L68) · ArrowFunctionExpression

判断是否至少一项满足条件。它属于 回调:test@16:109 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:schemas.some@68:27(s)
```

**输入**

- `s` — `s`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `s.name==='vctx'`

<a id="s-69-20-73-5"></a>
### `回调:test@16:109.execute`

[源码 69–73 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.19.0/tests/real-sdk.test.mjs#L69) · ArrowFunctionExpression

执行已验证操作或消费者回调，传播当前模块生命周期约束。

```javascript
async execute(agent, operation, input, rawArguments)
```

**输入**

- `agent` — `agent`：当前宿主 Agent 对象。
- `operation` — `operation`：待执行操作名称。
- `input` — `input`：工具/HTTP 参数对象；vctx 外层 input 字段则是编码后的 JSON 字符串。
- `rawArguments` — `rawArguments`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `batch.results[0].result`

**直接调用**：`tools.execute`、`crypto.randomUUID`、`JSON.stringify`。

<a id="s-87-105-87-134"></a>
### `回调:test@16:109.回调:root.waterfall@87:105`

[源码 87–87 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.19.0/tests/real-sdk.test.mjs#L87) · ArrowFunctionExpression

执行 root.waterfall 在此位置委托的工作。它属于 回调:test@16:109 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:root.waterfall@87:105()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `Promise.resolve(decision)`

**直接调用**：`Promise.resolve`。

<a id="s-97-19-97-114"></a>
### `回调:test@16:109.turn`

[源码 97–97 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.19.0/tests/real-sdk.test.mjs#L97) · ArrowFunctionExpression

内部辅助声明 turn，服务于本文件上方列出的测试场景。输入、返回和直接调用见下方；没有独立对外权限。

```javascript
turn(id, text, kind)
```

**输入**

- `id` — `id`：当前模块的对象身份。
- `text` — `text`：待处理文本。
- `kind` — `kind`：来源、访问或状态的已定义类别。

**返回路径（源码直接表达式）**

- `{ id, role: 'user', source: { kind }, content: [{ type: 'text', text }] }`

<a id="s-112-42-112-60"></a>
### `回调:test@16:109.回调:tools.getAll(…).some@112:42`

[源码 112–112 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.19.0/tests/real-sdk.test.mjs#L112) · ArrowFunctionExpression

判断是否至少一项满足条件。它属于 回调:test@16:109 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:tools.getAll(…).some@112:42(s)
```

**输入**

- `s` — `s`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `s.name==='vctx'`
