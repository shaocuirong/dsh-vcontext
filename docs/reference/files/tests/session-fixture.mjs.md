# `tests/session-fixture.mjs`

> 本页由源码结构与人工中文说明组合生成；修改说明请编辑 scripts/document-notes.mjs，再运行 npm run docs:build。

[全部目录](../../README.md) · [方法总索引](../../SYMBOLS.md) · [固定版本源码](https://github.com/shaocuirong/dsh-vcontext/blob/v0.19.1/tests/session-fixture.mjs)

## 这个文件解决什么问题

回归测试：session-fixture。覆盖同名功能的输入、边界和结果约束。 下方列出测试场景与所有辅助声明；fixture 是合成环境，不是生产会话。

这里的私有辅助方法和回调同样纳入清点；出现在本页不等于模型或 HTTP 调用者拥有调用权限。

## 依赖与阅读顺序

- `import { Context } from '@deepseek-ai/cordis';`
- `import { Session, SessionStore as RuntimeSessionStore } from '@deepseek-ai/dsh-session-store';`
- `import { SessionDataService, ArraySessionData, buildForkCreation } from '@deepseek-ai/dsh-session-data';`
- `import { buildSessionHeader, checkSessionLog } from '@deepseek-ai/dsh-session';`
- `import { NativeToolRegistry } from '@deepseek-ai/dsh-tools/pipeline';`

## 声明与方法

本文件共 12 个声明。签名保留默认值；返回和异常是静态提取的直接路径，不是运行时类型推断。异步函数返回 Promise，生成器的 yield 不等于普通返回；类的继承方法请沿继承关系阅读。

- [`InMemorySessionDataService`](session-fixture.mjs.md#s-16-7-26-1)（16 行）
- [`InMemorySessionDataService.createData`](session-fixture.mjs.md#s-17-18-21-3)（17 行）
- [`InMemorySessionDataService.open`](session-fixture.mjs.md#s-23-12-25-3)（23 行）
- [`SessionStore`](session-fixture.mjs.md#s-31-7-88-1)（31 行）
- [`SessionStore.constructor`](session-fixture.mjs.md#s-32-13-37-3)（32 行）
- [`SessionStore.#live`](session-fixture.mjs.md#s-39-7-47-3)（39 行）
- [`SessionStore.create`](session-fixture.mjs.md#s-54-8-57-3)（54 行）
- [`SessionStore.fork`](session-fixture.mjs.md#s-60-6-65-3)（60 行）
- [`SessionStore.prepare`](session-fixture.mjs.md#s-73-9-87-3)（73 行）
- [`createStandaloneSession`](session-fixture.mjs.md#s-91-7-93-1)（91 行）
- [`replaySession`](session-fixture.mjs.md#s-100-7-105-1)（100 行）
- [`useNativeTools`](session-fixture.mjs.md#s-109-7-111-1)（109 行）

<a id="s-16-7-26-1"></a>
### `InMemorySessionDataService`

[源码 16–26 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.19.1/tests/session-fixture.mjs#L16) · ClassDeclaration · 继承 `SessionDataService`

内部辅助声明 InMemorySessionDataService，服务于本文件上方列出的测试场景。输入、返回和直接调用见下方；没有独立对外权限。

```javascript
InMemorySessionDataService()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- 类定义；实例初始化与公开方法分别列在下方。

<a id="s-17-18-21-3"></a>
### `InMemorySessionDataService.createData`

[源码 17–21 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.19.1/tests/session-fixture.mjs#L17) · FunctionExpression

内部辅助声明 createData，服务于本文件上方列出的测试场景。输入、返回和直接调用见下方；没有独立对外权限。

```javascript
async createData(header, options)
```

**输入**

- `header` — `header`：宿主会话头元数据。
- `options` — `options`：当前入口支持的可选字段对象；不意味着任意键都接受。

**返回路径（源码直接表达式）**

- `new ArraySessionData(log, this)`

**直接调用**：`checkSessionLog`、`ArraySessionData`。

<a id="s-23-12-25-3"></a>
### `InMemorySessionDataService.open`

[源码 23–25 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.19.1/tests/session-fixture.mjs#L23) · FunctionExpression

初始化新会话的统计观察状态。

```javascript
async open()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**当前声明直接抛出的异常**（被调方法还可能向上传播异常）

- `new Error('InMemorySessionDataService has no stored sessions to open')`

**直接调用**：`Error`。

<a id="s-31-7-88-1"></a>
### `SessionStore`

[源码 31–88 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.19.1/tests/session-fixture.mjs#L31) · ClassDeclaration · 继承 `RuntimeSessionStore`

内部辅助声明 SessionStore，服务于本文件上方列出的测试场景。输入、返回和直接调用见下方；没有独立对外权限。

```javascript
SessionStore()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- 类定义；实例初始化与公开方法分别列在下方。

<a id="s-32-13-37-3"></a>
### `SessionStore.constructor`

[源码 32–37 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.19.1/tests/session-fixture.mjs#L32) · FunctionExpression

初始化实例配置、依赖和生命周期状态。

```javascript
constructor(ctx)
```

**输入**

- `ctx` — `ctx`：Harness 提供的插件/Agent 服务上下文。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`providers.has`、`providers.set`、`InMemorySessionDataService`、`super`、`providers.get`、`WeakMap`。

<a id="s-39-7-47-3"></a>
### `SessionStore.#live`

[源码 39–47 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.19.1/tests/session-fixture.mjs#L39) · FunctionExpression

内部辅助声明 #live，服务于本文件上方列出的测试场景。输入、返回和直接调用见下方；没有独立对外权限。

```javascript
#live(header, options)
```

**输入**

- `header` — `header`：宿主会话头元数据。
- `options` — `options`：当前入口支持的可选字段对象；不意味着任意键都接受。

**返回路径（源码直接表达式）**

- `session`

**直接调用**：`ArraySessionData`、`checkSessionLog`、`super.prepare`、`data.flush`、`this.enter`、`this.announce`、`this.sessionDataBySession.set`。

<a id="s-54-8-57-3"></a>
### `SessionStore.create`

[源码 54–57 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.19.1/tests/session-fixture.mjs#L54) · FunctionExpression

执行本模块的显式创建动作。

```javascript
create(id, options = {})
```

**输入**

- `id` — `id`：当前模块的对象身份。
- `options = {}` — `options`：当前入口支持的可选字段对象；不意味着任意键都接受。

**返回路径（源码直接表达式）**

- `this.#live(buildSessionHeader(id, meta), rest)`

**直接调用**：`this.#live`、`buildSessionHeader`。

<a id="s-60-6-65-3"></a>
### `SessionStore.fork`

[源码 60–65 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.19.1/tests/session-fixture.mjs#L60) · FunctionExpression

内部辅助声明 fork，服务于本文件上方列出的测试场景。输入、返回和直接调用见下方；没有独立对外权限。

```javascript
fork(session, at, childId)
```

**输入**

- `session` — `session`：宿主会话身份或会话对象，不能由模型跨会话指定。
- `at` — `at`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。
- `childId` — `childId`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `this.#live(creation.header, creation.options)`

**当前声明直接抛出的异常**（被调方法还可能向上传播异常）

- `new Error('fork source was not created by this fixture store')`

**直接调用**：`this.sessionDataBySession.get`、`Error`、`buildForkCreation`、`this.#live`。

<a id="s-73-9-87-3"></a>
### `SessionStore.prepare`

[源码 73–87 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.19.1/tests/session-fixture.mjs#L73) · FunctionExpression

冻结本次操作依据或准备候选输入。

```javascript
prepare(input, options)
```

**输入**

- `input` — `input`：工具/HTTP 参数对象；vctx 外层 input 字段则是编码后的 JSON 字符串。
- `options` — `options`：当前入口支持的可选字段对象；不意味着任意键都接受。

**返回路径（源码直接表达式）**

- `super.prepare(input, options)`
- `session`

**直接调用**：`super.prepare`、`buildSessionHeader`、`checkSessionLog`、`ArraySessionData`、`Session.fromData`、`this.sessionDataBySession.set`。

<a id="s-91-7-93-1"></a>
### `createStandaloneSession`

[源码 91–93 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.19.1/tests/session-fixture.mjs#L91) · FunctionDeclaration

内部辅助声明 createStandaloneSession，服务于本文件上方列出的测试场景。输入、返回和直接调用见下方；没有独立对外权限。

```javascript
createStandaloneSession(id, options = {})
```

**输入**

- `id` — `id`：当前模块的对象身份。
- `options = {}` — `options`：当前入口支持的可选字段对象；不意味着任意键都接受。

**返回路径（源码直接表达式）**

- `new SessionStore(new Context()).create(id, options)`

**直接调用**：`SessionStore(…).create`、`SessionStore`、`Context`。

<a id="s-100-7-105-1"></a>
### `replaySession`

[源码 100–105 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.19.1/tests/session-fixture.mjs#L100) · FunctionDeclaration

内部辅助声明 replaySession，服务于本文件上方列出的测试场景。输入、返回和直接调用见下方；没有独立对外权限。

```javascript
replaySession(id, events, header, inheritedEventCount = 0)
```

**输入**

- `id` — `id`：当前模块的对象身份。
- `events` — `events`：宿主事件列表，或看板要返回的审计事件数量。
- `header` — `header`：宿主会话头元数据。
- `inheritedEventCount = 0` — `inheritedEventCount`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `Session.fromData(data, { mode: 'restore' })`

**直接调用**：`checkSessionLog`、`InMemorySessionDataService`、`Context`、`ArraySessionData`、`Session.fromData`。

<a id="s-109-7-111-1"></a>
### `useNativeTools`

[源码 109–111 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.19.1/tests/session-fixture.mjs#L109) · FunctionDeclaration

内部辅助声明 useNativeTools，服务于本文件上方列出的测试场景。输入、返回和直接调用见下方；没有独立对外权限。

```javascript
useNativeTools(tools, label = 'vctx-test-native')
```

**输入**

- `tools` — `tools`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。
- `label = 'vctx-test-native'` — `label`：用户可读的标签，或验证错误的字段名。

**返回路径（源码直接表达式）**

- `tools.setRoot(new NativeToolRegistry(label))`

**直接调用**：`tools.setRoot`、`NativeToolRegistry`。
