# `adapter/request-window.mjs`

> 本页由源码结构与人工中文说明组合生成；修改说明请编辑 scripts/document-notes.mjs，再运行 npm run docs:build。

[全部目录](../../README.md) · [方法总索引](../../SYMBOLS.md) · [固定版本源码](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/adapter/request-window.mjs)

## 这个文件解决什么问题

把模型窗口、输入估算和输出预留整理成一个可解释的窗口视图。展示哪些量已知、剩余空间如何算，避免把来源大小当成请求大小。

相关设计研究：[R2](../../../REFERENCES.md#r2)。链接解释采纳点和差异，不代表此文件完整复现论文或继承其效果结论。

这里的私有辅助方法和回调同样纳入清点；出现在本页不等于模型或 HTTP 调用者拥有调用权限。

## 依赖与阅读顺序

- `import { createHash } from 'node:crypto';`

## 声明与方法

本文件共 16 个声明。签名保留默认值；返回和异常是静态提取的直接路径，不是运行时类型推断。异步函数返回 Promise，生成器的 yield 不等于普通返回；类的继承方法请沿继承关系阅读。

- [`sha256`](request-window.mjs.md#s-8-0-10-1)（8 行）
- [`sanitize`](request-window.mjs.md#s-13-0-15-1)（13 行）
- [`sanitize.回调:JSON.stringify@14:42`](request-window.mjs.md#s-14-42-14-98)（14 行）
- [`analyze`](request-window.mjs.md#s-17-0-34-1)（17 行）
- [`previewOf`](request-window.mjs.md#s-36-0-40-1)（36 行）
- [`clip`](request-window.mjs.md#s-42-0-46-1)（42 行）
- [`readable`](request-window.mjs.md#s-48-0-68-1)（48 行）
- [`readable.回调:value.map@52:45`](request-window.mjs.md#s-52-45-52-78)（52 行）
- [`messageExcerpt`](request-window.mjs.md#s-70-0-94-1)（70 行）
- [`describeRequestWindow`](request-window.mjs.md#s-97-7-126-1)（97 行）
- [`describeRequestWindow.回调:pageGroups.map@100:32`](request-window.mjs.md#s-100-32-100-71)（100 行）
- [`describeRequestWindow.回调:pageGroups.map@104:31`](request-window.mjs.md#s-104-31-113-3)（104 行）
- [`describeRequestWindow.回调:IIFE@116:35`](request-window.mjs.md#s-116-35-121-3)（116 行）
- [`describeRequestWindow.回调:pages.reduce@122:35`](request-window.mjs.md#s-122-35-122-66)（122 行）
- [`describeRequestOriginals`](request-window.mjs.md#s-129-7-142-1)（129 行）
- [`describeRequestOriginals.回调:groups.slice(…).map@131:45`](request-window.mjs.md#s-131-45-136-3)（131 行）

<a id="s-8-0-10-1"></a>
### `sha256`

[源码 8–10 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/adapter/request-window.mjs#L8) · FunctionDeclaration

计算请求页规范化内容或工具定义的稳定十六进制哈希，供版本比较与差异判断。

```javascript
sha256(text)
```

**输入**

- `text` — `text`：待处理文本。

**返回路径（源码直接表达式）**

- `createHash('sha256').update(text).digest('hex')`

**直接调用**：`createHash(…).update(…).digest`、`createHash(…).update`、`createHash`。

<a id="s-13-0-15-1"></a>
### `sanitize`

[源码 13–15 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/adapter/request-window.mjs#L13) · FunctionDeclaration

递归移除凭据、授权头、请求头、重放封套等不进工作台的字段，返回可安全展示和保存的请求数据。

```javascript
sanitize(value)
```

**输入**

- `value` — `value`：当前辅助函数要处理的值；具体类型由检查和调用者决定。

**返回路径（源码直接表达式）**

- `JSON.parse(JSON.stringify(value, (key, item) => EXCLUDED_KEYS.has(key) ? undefined : item))`

**直接调用**：`JSON.parse`、`JSON.stringify`。

<a id="s-14-42-14-98"></a>
### `sanitize.回调:JSON.stringify@14:42`

[源码 14–14 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/adapter/request-window.mjs#L14) · ArrowFunctionExpression

执行 JSON.stringify 在此位置委托的工作。它属于 sanitize 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:JSON.stringify@14:42(key, item)
```

**输入**

- `key` — `key`：当前单元、对象或字段的键。
- `item` — `item`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `EXCLUDED_KEYS.has(key) ? undefined : item`

**直接调用**：`EXCLUDED_KEYS.has`。

<a id="s-17-0-34-1"></a>
### `analyze`

[源码 17–34 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/adapter/request-window.mjs#L17) · FunctionDeclaration

解析已脱敏请求并分出连续的合同/历史消息组与独立工具定义，供预览和完整原文共用。

```javascript
analyze(serialized)
```

**输入**

- `serialized` — `serialized`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `{ groups, tools, toolsJson, toolsPresent }`

静态可见返回形状（不含被调方法及展开字段的完整类型）：

- `对象字段：groups、tools、toolsJson、toolsPresent`

**直接调用**：`JSON.parse`、`sanitize`、`['system', 'developer'].includes`、`groups.push`、`current.messages.push`、`JSON.stringify`、`Array.isArray`。

<a id="s-36-0-40-1"></a>
### `previewOf`

[源码 36–40 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/adapter/request-window.mjs#L36) · FunctionDeclaration

从请求页正文开头截取指定数量的Unicode码点，有限预览不冒充完整原文。

```javascript
previewOf(body, count)
```

**输入**

- `body` — `body`：请求正文或响应正文。
- `count` — `count`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `''`
- `characters.slice(0, count).join('')`

静态可见返回形状（不含被调方法及展开字段的完整类型）：

- `string`

**直接调用**：`Array.from`、`body.slice`、`Math.max`、`characters.slice(…).join`、`characters.slice`。

<a id="s-42-0-46-1"></a>
### `clip`

[源码 42–46 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/adapter/request-window.mjs#L42) · FunctionDeclaration

把单行摘要压缩并截断到给定码点上限，供瓦片节选使用。

```javascript
clip(text, maximum = EXCERPT_CHARS)
```

**输入**

- `text` — `text`：待处理文本。
- `maximum = EXCERPT_CHARS` — `maximum`：允许的最大值或正文大小。

**返回路径（源码直接表达式）**

- `characters.join('')`
- `characters.slice(0, maximum - 1).join('') + '…'`

**直接调用**：`Array.from`、`String(…).replace(…).trim`、`String(…).replace`、`String`、`characters.join`、`characters.slice(…).join`、`characters.slice`。

<a id="s-48-0-68-1"></a>
### `readable`

[源码 48–68 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/adapter/request-window.mjs#L48) · FunctionDeclaration

从消息块、工具结果或工具定义提取可读文字摘要，不执行其中任何内容。

```javascript
readable(value, depth = 0)
```

**输入**

- `value` — `value`：当前辅助函数要处理的值；具体类型由检查和调用者决定。
- `depth = 0` — `depth`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `''`
- `value`
- `String(value)`
- `value.map(item => readable(item, depth + 1)).filter(Boolean).join(' ')`
- `value.text`
- `value.content`
- `readable(value.content, depth + 1)`
- `name ? ˋ[工具调用 ${name}]ˋ : '[工具调用]'`
- `readable(value.function, depth + 1)`
- `ˋ${value.name}: ${value.description}ˋ`
- `value.name`
- `value.description`

静态可见返回形状（不含被调方法及展开字段的完整类型）：

- `string`

**直接调用**：`String`、`Array.isArray`、`value.map(…).filter(…).join`、`value.map(…).filter`、`value.map`、`readable`。

<a id="s-52-45-52-78"></a>
### `readable.回调:value.map@52:45`

[源码 52–52 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/adapter/request-window.mjs#L52) · ArrowFunctionExpression

逐项生成新表示。它属于 readable 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:value.map@52:45(item)
```

**输入**

- `item` — `item`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `readable(item, depth + 1)`

**直接调用**：`readable`。

<a id="s-70-0-94-1"></a>
### `messageExcerpt`

[源码 70–94 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/adapter/request-window.mjs#L70) · FunctionDeclaration

合并请求页前几条可读消息形成最多120码点的摘要；只有结构化文本无法提取时才回退原始序列化片段。

```javascript
messageExcerpt(messages, fallback)
```

**输入**

- `messages` — `messages`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。
- `fallback` — `fallback`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `excerpt &#124;&#124; clip(fallback)`

**直接调用**：`Array.isArray`、`pieces.push`、`readable`、`pieces.join`、`parts.push`、`Array.from`、`clip`、`parts.join`。

<a id="s-97-7-126-1"></a>
### `describeRequestWindow`

[源码 97–126 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/adapter/request-window.mjs#L97) · FunctionDeclaration

合并模型窗口、输入和输出预留，计算可解释的窗口状态。

```javascript
describeRequestWindow(serialized)
```

**输入**

- `serialized` — `serialized`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `{ unit: 'json_bytes', total, pages, ...(toolPage ? { tool_page: toolPage } : {}), tools_bytes: toolBytes, other_bytes: total - represented, truncated: groups.length > pages.length, scope: 'captured_request', delivery: 'unknown' }`

静态可见返回形状（不含被调方法及展开字段的完整类型）：

- `对象字段：unit、total、pages、...展开来源、tools_bytes、other_bytes、truncated、scope、delivery`

**直接调用**：`analyze`、`groups.slice`、`pageGroups.map`、`Math.max`、`Math.min`、`Math.floor`、`Buffer.byteLength`、`IIFE`、`pages.reduce`。

<a id="s-100-32-100-71"></a>
### `describeRequestWindow.回调:pageGroups.map@100:32`

[源码 100–100 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/adapter/request-window.mjs#L100) · ArrowFunctionExpression

逐项生成新表示。它属于 describeRequestWindow 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:pageGroups.map@100:32(group)
```

**输入**

- `group` — `group`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `JSON.stringify(group.messages)`

**直接调用**：`JSON.stringify`。

<a id="s-104-31-113-3"></a>
### `describeRequestWindow.回调:pageGroups.map@104:31`

[源码 104–113 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/adapter/request-window.mjs#L104) · ArrowFunctionExpression

逐项生成新表示。它属于 describeRequestWindow 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:pageGroups.map@104:31(group, index)
```

**输入**

- `group` — `group`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。
- `index` — `index`：当前列表元素下标。

**返回路径（源码直接表达式）**

- `{ id: ˋrequest-page-${index}ˋ, kind: group.contract ? 'contract' : 'history', title: group.contract ? '宿主指令' : ˋ请求页 ${index + 1}ˋ, bytes, content_hash: sha256(body), message_count: group.messages.length, preview, excerpt: messageExcerpt(gro …（表达式较长，请沿源码位置查看）`

静态可见返回形状（不含被调方法及展开字段的完整类型）：

- `对象字段：id、kind、title、bytes、content_hash、message_count、preview、excerpt、truncated`

**直接调用**：`Buffer.byteLength`、`previewOf`、`sha256`、`messageExcerpt`。

<a id="s-116-35-121-3"></a>
### `describeRequestWindow.回调:IIFE@116:35`

[源码 116–121 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/adapter/request-window.mjs#L116) · ArrowFunctionExpression

执行 IIFE 在此位置委托的工作。它属于 describeRequestWindow 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:IIFE@116:35()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `{ id: 'request-tools', kind: 'tools', title: '工具定义', bytes: toolBytes, content_hash: sha256(toolsJson), preview, excerpt: clip(readable(tools)) &#124;&#124; clip(toolsJson), truncated: toolsJson.length > preview.length }`

静态可见返回形状（不含被调方法及展开字段的完整类型）：

- `对象字段：id、kind、title、bytes、content_hash、preview、excerpt、truncated`

**直接调用**：`previewOf`、`sha256`、`clip`、`readable`。

<a id="s-122-35-122-66"></a>
### `describeRequestWindow.回调:pages.reduce@122:35`

[源码 122–122 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/adapter/request-window.mjs#L122) · ArrowFunctionExpression

累积生成汇总值。它属于 describeRequestWindow 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:pages.reduce@122:35(sum, page)
```

**输入**

- `sum` — `sum`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。
- `page` — `page`：当前生成参考页路径。

**返回路径（源码直接表达式）**

- `sum + page.bytes`

<a id="s-129-7-142-1"></a>
### `describeRequestOriginals`

[源码 129–142 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/adapter/request-window.mjs#L129) · FunctionDeclaration

生成仅驻留插件进程闭包的完整脱敏请求页与工具定义原文，保留页尾和工具全文供按需分页读取。

```javascript
describeRequestOriginals(serialized)
```

**输入**

- `serialized` — `serialized`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `originals`

**直接调用**：`analyze`、`groups.slice(…).map`、`groups.slice`、`originals.push`、`Buffer.byteLength`、`sha256`。

<a id="s-131-45-136-3"></a>
### `describeRequestOriginals.回调:groups.slice(…).map@131:45`

[源码 131–136 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/adapter/request-window.mjs#L131) · ArrowFunctionExpression

逐项生成新表示。它属于 describeRequestOriginals 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:groups.slice(…).map@131:45(group, index)
```

**输入**

- `group` — `group`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。
- `index` — `index`：当前列表元素下标。

**返回路径（源码直接表达式）**

- `{ id: ˋrequest-page-${index}ˋ, kind: group.contract ? 'contract' : 'history', title: group.contract ? '宿主指令' : ˋ请求页 ${index + 1}ˋ, bytes: Buffer.byteLength(content, 'utf8') - 2, content, content_hash: sha256(content) }`

静态可见返回形状（不含被调方法及展开字段的完整类型）：

- `对象字段：id、kind、title、bytes、content、content_hash`

**直接调用**：`JSON.stringify`、`Buffer.byteLength`、`sha256`。
