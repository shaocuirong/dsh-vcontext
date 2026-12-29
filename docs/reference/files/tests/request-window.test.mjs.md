# `tests/request-window.test.mjs`

> 本页由源码结构与人工中文说明组合生成；修改说明请编辑 scripts/document-notes.mjs，再运行 npm run docs:build。

[全部目录](../../README.md) · [方法总索引](../../SYMBOLS.md) · [固定版本源码](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/request-window.test.mjs)

## 这个文件解决什么问题

回归测试：request-window。对应模块的职责是：把模型窗口、输入估算和输出预留整理成一个可解释的窗口视图。展示哪些量已知、剩余空间如何算，避免把来源大小当成请求大小。 下方列出测试场景与所有辅助声明；fixture 是合成环境，不是生产会话。

相关设计研究：[R2](../../../REFERENCES.md#r2)。链接解释采纳点和差异，不代表此文件完整复现论文或继承其效果结论。

这里的私有辅助方法和回调同样纳入清点；出现在本页不等于模型或 HTTP 调用者拥有调用权限。

## 依赖与阅读顺序

- `import test from 'node:test';`
- `import assert from 'node:assert/strict';`
- `import { describeRequestOriginals, describeRequestWindow } from '../adapter/request-window.mjs';`

本仓库依赖：[`adapter/request-window.mjs`](../adapter/request-window.mjs.md)。

## 验证场景（原始用例名）

- 请求窗口字节守恒，工具结果保留在请求页内
- 请求目录和正文节选有界，超限内容计入未展开部分
- 预览预算公平分给每个请求页，工具定义另设节选且不重复计字节
- 完整脱敏原文保留页尾与工具全文，但排除凭据和重放封套

## 声明与方法

本文件共 15 个声明。签名保留默认值；返回和异常是静态提取的直接路径，不是运行时类型推断。异步函数返回 Promise，生成器的 yield 不等于普通返回；类的继承方法请沿继承关系阅读。

- [`回调:test@5:29`](request-window.test.mjs.md#s-5-29-18-1)（5 行）
- [`回调:test@5:29.回调:view.pages.reduce@16:33`](request-window.test.mjs.md#s-16-33-16-54)（16 行）
- [`回调:test@20:32`](request-window.test.mjs.md#s-20-32-27-1)（20 行）
- [`回调:test@20:32.回调:Array.from@21:47`](request-window.test.mjs.md#s-21-47-21-99)（21 行）
- [`回调:test@20:32.回调:view.pages.reduce@25:30`](request-window.test.mjs.md#s-25-30-25-72)（25 行）
- [`回调:test@29:38`](request-window.test.mjs.md#s-29-38-64-1)（29 行）
- [`回调:test@29:38.回调:Array.from@32:35`](request-window.test.mjs.md#s-32-35-32-105)（32 行）
- [`回调:test@29:38.回调:view.pages.map@39:33`](request-window.test.mjs.md#s-39-33-39-72)（39 行）
- [`回调:test@29:38.回调:lengths.every@40:26`](request-window.test.mjs.md#s-40-26-40-46)（40 行）
- [`回调:test@29:38.回调:view.pages.reduce@42:30`](request-window.test.mjs.md#s-42-30-42-82)（42 行）
- [`回调:test@29:38.回调:view.pages.some@53:29`](request-window.test.mjs.md#s-53-29-53-64)（53 行）
- [`回调:test@29:38.回调:view.pages.reduce@54:33`](request-window.test.mjs.md#s-54-33-54-64)（54 行）
- [`回调:test@66:35`](request-window.test.mjs.md#s-66-35-103-1)（66 行）
- [`回调:test@66:35.回调:originals.find@89:30`](request-window.test.mjs.md#s-89-30-89-78)（89 行）
- [`回调:test@66:35.回调:JSON.parse(…).map@98:56`](request-window.test.mjs.md#s-98-56-98-73)（98 行）

<a id="s-5-29-18-1"></a>
### `回调:test@5:29`

[源码 5–18 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/request-window.test.mjs#L5) · ArrowFunctionExpression

验证场景：请求窗口字节守恒，工具结果保留在请求页内。通过本测试中的断言检查结果，而不是把函数正常返回当成正确性证明。

```javascript
回调:test@5:29()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`JSON.stringify`、`describeRequestWindow`、`assert.equal`、`Buffer.byteLength`、`view.pages.reduce`。

<a id="s-16-33-16-54"></a>
### `回调:test@5:29.回调:view.pages.reduce@16:33`

[源码 16–16 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/request-window.test.mjs#L16) · ArrowFunctionExpression

累积生成汇总值。它属于 回调:test@5:29 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:view.pages.reduce@16:33(s, p)
```

**输入**

- `s` — `s`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。
- `p` — `p`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `s + p.bytes`

<a id="s-20-32-27-1"></a>
### `回调:test@20:32`

[源码 20–27 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/request-window.test.mjs#L20) · ArrowFunctionExpression

验证场景：请求目录和正文节选有界，超限内容计入未展开部分。通过本测试中的断言检查结果，而不是把函数正常返回当成正确性证明。

```javascript
回调:test@20:32()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`Array.from`、`describeRequestWindow`、`JSON.stringify`、`assert.equal`、`assert.ok`、`view.pages.reduce`。

<a id="s-21-47-21-99"></a>
### `回调:test@20:32.回调:Array.from@21:47`

[源码 21–21 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/request-window.test.mjs#L21) · ArrowFunctionExpression

执行 Array.from 在此位置委托的工作。它属于 回调:test@20:32 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:Array.from@21:47()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `{ role: 'user', content: '🙂'.repeat(4000) }`

**直接调用**：`'🙂'.repeat`。

<a id="s-25-30-25-72"></a>
### `回调:test@20:32.回调:view.pages.reduce@25:30`

[源码 25–25 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/request-window.test.mjs#L25) · ArrowFunctionExpression

累积生成汇总值。它属于 回调:test@20:32 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:view.pages.reduce@25:30(s, p)
```

**输入**

- `s` — `s`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。
- `p` — `p`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `s + Array.from(p.preview).length`

**直接调用**：`Array.from`。

<a id="s-29-38-64-1"></a>
### `回调:test@29:38`

[源码 29–64 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/request-window.test.mjs#L29) · ArrowFunctionExpression

验证场景：预览预算公平分给每个请求页，工具定义另设节选且不重复计字节。通过本测试中的断言检查结果，而不是把函数正常返回当成正确性证明。

```javascript
回调:test@29:38()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`'宿主约束'.repeat`、`Array.from`、`'读取文件并返回有界正文'.repeat`、`JSON.stringify`、`describeRequestWindow`、`assert.equal`、`view.pages.map`、`assert.ok`、`lengths.every`、`Set`、`view.pages.reduce`、`Buffer.byteLength`、`assert.match`、`view.pages.some`、`view.pages.at`。

<a id="s-32-35-32-105"></a>
### `回调:test@29:38.回调:Array.from@32:35`

[源码 32–32 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/request-window.test.mjs#L32) · ArrowFunctionExpression

执行 Array.from 在此位置委托的工作。它属于 回调:test@29:38 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:Array.from@32:35(_, index)
```

**输入**

- `_` — `_`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。
- `index` — `index`：当前列表元素下标。

**返回路径（源码直接表达式）**

- `{ role: 'user', content: ˋ第${index}页正文🙂ˋ.repeat(80) }`

**直接调用**：`ˋ第${index}页正文🙂ˋ.repeat`。

<a id="s-39-33-39-72"></a>
### `回调:test@29:38.回调:view.pages.map@39:33`

[源码 39–39 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/request-window.test.mjs#L39) · ArrowFunctionExpression

逐项生成新表示。它属于 回调:test@29:38 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:view.pages.map@39:33(page)
```

**输入**

- `page` — `page`：当前生成参考页路径。

**返回路径（源码直接表达式）**

- `Array.from(page.preview).length`

**直接调用**：`Array.from`。

<a id="s-40-26-40-46"></a>
### `回调:test@29:38.回调:lengths.every@40:26`

[源码 40–40 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/request-window.test.mjs#L40) · ArrowFunctionExpression

判断是否全部满足条件。它属于 回调:test@29:38 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:lengths.every@40:26(length)
```

**输入**

- `length` — `length`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `length > 0`

<a id="s-42-30-42-82"></a>
### `回调:test@29:38.回调:view.pages.reduce@42:30`

[源码 42–42 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/request-window.test.mjs#L42) · ArrowFunctionExpression

累积生成汇总值。它属于 回调:test@29:38 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:view.pages.reduce@42:30(sum, page)
```

**输入**

- `sum` — `sum`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。
- `page` — `page`：当前生成参考页路径。

**返回路径（源码直接表达式）**

- `sum + Array.from(page.preview).length`

**直接调用**：`Array.from`。

<a id="s-53-29-53-64"></a>
### `回调:test@29:38.回调:view.pages.some@53:29`

[源码 53–53 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/request-window.test.mjs#L53) · ArrowFunctionExpression

判断是否至少一项满足条件。它属于 回调:test@29:38 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:view.pages.some@53:29(page)
```

**输入**

- `page` — `page`：当前生成参考页路径。

**返回路径（源码直接表达式）**

- `page.id === 'request-tools'`

<a id="s-54-33-54-64"></a>
### `回调:test@29:38.回调:view.pages.reduce@54:33`

[源码 54–54 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/request-window.test.mjs#L54) · ArrowFunctionExpression

累积生成汇总值。它属于 回调:test@29:38 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:view.pages.reduce@54:33(sum, page)
```

**输入**

- `sum` — `sum`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。
- `page` — `page`：当前生成参考页路径。

**返回路径（源码直接表达式）**

- `sum + page.bytes`

<a id="s-66-35-103-1"></a>
### `回调:test@66:35`

[源码 66–103 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/request-window.test.mjs#L66) · ArrowFunctionExpression

验证场景：完整脱敏原文保留页尾与工具全文，但排除凭据和重放封套。通过本测试中的断言检查结果，而不是把函数正常返回当成正确性证明。

```javascript
回调:test@66:35()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`'尾'.repeat`、`JSON.stringify`、`describeRequestWindow`、`describeRequestOriginals`、`assert.equal`、`view.pages.entries`、`assert.ok`、`original.content.startsWith`、`original.content.endsWith`、`JSON.parse`、`originals.find`、`assert.match`、`originals.at`、`assert.deepEqual`、`JSON.parse(…).map`、`assert.doesNotMatch`。

<a id="s-89-30-89-78"></a>
### `回调:test@66:35.回调:originals.find@89:30`

[源码 89–89 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/request-window.test.mjs#L89) · ArrowFunctionExpression

找到第一项匹配项。它属于 回调:test@66:35 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:originals.find@89:30(original)
```

**输入**

- `original` — `original`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `original.id === view.pages.at(-1).id`

**直接调用**：`view.pages.at`。

<a id="s-98-56-98-73"></a>
### `回调:test@66:35.回调:JSON.parse(…).map@98:56`

[源码 98–98 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/request-window.test.mjs#L98) · ArrowFunctionExpression

逐项生成新表示。它属于 回调:test@66:35 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:JSON.parse(…).map@98:56(tool)
```

**输入**

- `tool` — `tool`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `tool.name`
