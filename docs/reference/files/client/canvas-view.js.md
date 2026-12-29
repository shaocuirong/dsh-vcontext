# `client/canvas-view.js`

> 本页由源码结构与人工中文说明组合生成；修改说明请编辑 scripts/document-notes.mjs，再运行 npm run docs:build。

[全部目录](../../README.md) · [方法总索引](../../SYMBOLS.md) · [固定版本源码](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/client/canvas-view.js)

## 这个文件解决什么问题

渲染单一画布、列表和同级检查器；窄容器使用模态抽屉。点击只是预览来源，不会暗中恢复驻留。

这里的私有辅助方法和回调同样纳入清点；出现在本页不等于模型或 HTTP 调用者拥有调用权限。

## 依赖与阅读顺序

没有静态 import 声明，或此文件是配置/文档/图片。

## 声明与方法

本文件共 36 个声明。签名保留默认值；返回和异常是静态提取的直接路径，不是运行时类型推断。异步函数返回 Promise，生成器的 yield 不等于普通返回；类的继承方法请沿继承关系阅读。

- [`renderCanvas`](canvas-view.js.md#s-2-7-88-1)（2 行）
- [`renderCanvas.form`](canvas-view.js.md#s-4-15-4-59)（4 行）
- [`renderCanvas.回调:v.layoutTiles(…).map@5:43`](canvas-view.js.md#s-5-43-14-3)（5 行）
- [`renderCanvas.回调:v.layoutTiles(…).map@5:43.onClick`](canvas-view.js.md#s-10-212-10-232)（10 行）
- [`renderCanvas.回调:[['all', '全部'], ['plugin', '工作页'], ['history', '历史来源'], ['resource', '项目资源']].map@18:163`](canvas-view.js.md#s-18-163-18-322)（18 行）
- [`renderCanvas.回调:[['all', '全部'], ['plugin', '工作页'], ['history', '历史来源'], ['resource', '项目资源']].map@18:163.回调:button@18:194`](canvas-view.js.md#s-18-194-18-275)（18 行）
- [`renderCanvas.回调:v.items.map@19:79`](canvas-view.js.md#s-19-79-19-102)（19 行）
- [`renderCanvas.回调:v.root ? v.items.map(p => [p.title, p.color]) : [['原文', v.colors.raw], ['引用', v..map@19:266`](canvas-view.js.md#s-19-266-19-357)（19 行）
- [`renderCanvas.回调:button@27:111`](canvas-view.js.md#s-27-111-27-180)（27 行）
- [`renderCanvas.回调:v.fallbackCategories.find@28:79`](canvas-view.js.md#s-28-79-28-103)（28 行）
- [`renderCanvas.回调:button@30:146`](canvas-view.js.md#s-30-146-30-178)（30 行）
- [`renderCanvas.回调:v.items.map@31:73`](canvas-view.js.md#s-31-73-32-198)（31 行）
- [`renderCanvas.回调:v.items.map@31:73.onClick`](canvas-view.js.md#s-31-195-31-215)（31 行）
- [`renderCanvas.回调:button@35:20`](canvas-view.js.md#s-35-20-35-64)（35 行）
- [`renderCanvas.回调:button@35:110`](canvas-view.js.md#s-35-110-35-141)（35 行）
- [`renderCanvas.changeRef`](canvas-view.js.md#s-36-20-36-118)（36 行）
- [`renderCanvas.回调:button@38:56`](canvas-view.js.md#s-38-56-38-77)（38 行）
- [`renderCanvas.回调:v.versions.items.map@39:158`](canvas-view.js.md#s-39-158-39-226)（39 行）
- [`renderCanvas.回调:v.versions.items.map@39:158.回调:button@39:183`](canvas-view.js.md#s-39-183-39-207)（39 行）
- [`renderCanvas.回调:p.representations ?? [].map@40:74`](canvas-view.js.md#s-40-74-40-141)（40 行）
- [`renderCanvas.回调:p.representations ?? [].map@40:74.回调:button@40:100`](canvas-view.js.md#s-40-100-40-123)（40 行）
- [`renderCanvas.回调:IIFE@41:51`](canvas-view.js.md#s-41-51-49-3)（41 行）
- [`renderCanvas.回调:d.lines ?? [].map@62:109`](canvas-view.js.md#s-62-109-62-302)（62 行）
- [`renderCanvas.回调:[['body', '原文'], ['injected', '实际注入'], ['diff', '变化对比']].map@73:147`](canvas-view.js.md#s-73-147-73-266)（73 行）
- [`renderCanvas.回调:[['body', '原文'], ['injected', '实际注入'], ['diff', '变化对比']].map@73:147.回调:button@73:178`](canvas-view.js.md#s-73-178-73-202)（73 行）
- [`renderCanvas.回调:button@76:233`](canvas-view.js.md#s-76-233-76-336)（76 行）
- [`renderCanvas.回调:button@77:20`](canvas-view.js.md#s-77-20-77-132)（77 行）
- [`renderCanvas.回调:[['来源', v.sourceName(p)], ['占用', p.unit === 'tokens' ? ˋ${p.bytes} tokens（估算）ˋ :.map@79:199`](canvas-view.js.md#s-79-199-79-288)（79 行）
- [`renderCanvas.onClose`](canvas-view.js.md#s-81-199-81-223)（81 行）
- [`renderCanvas.onKeyDown`](canvas-view.js.md#s-81-236-81-288)（81 行）
- [`renderCanvas.回调:button@82:104`](canvas-view.js.md#s-82-104-82-128)（82 行）
- [`renderCanvas.回调:[['actual', '实际上下文'], ['virtual', '虚拟上下文']].map@83:194`](canvas-view.js.md#s-83-194-83-383)（83 行）
- [`renderCanvas.回调:[['actual', '实际上下文'], ['virtual', '虚拟上下文']].map@83:194.回调:button@83:225`](canvas-view.js.md#s-83-225-83-324)（83 行）
- [`renderCanvas.回调:button@84:115`](canvas-view.js.md#s-84-115-84-239)（84 行）
- [`renderCanvas.回调:button@84:115.回调:v.all.map@84:207`](canvas-view.js.md#s-84-207-84-234)（84 行）
- [`renderCanvas.回调:button@85:71`](canvas-view.js.md#s-85-71-85-103)（85 行）

<a id="s-2-7-88-1"></a>
### `renderCanvas`

[源码 2–88 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/client/canvas-view.js#L2) · FunctionDeclaration

按视图参数渲染空间画布、列表和正文检查器。

```javascript
renderCanvas(v)
```

**输入**

- `v` — `v`：画布当前视图参数。

**返回路径（源码直接表达式）**

- `h('div', null, toolbar, h('div', { className: 'cv-canvas-grid' }, canvas, inspector), note)`

**直接调用**：`v.layoutTiles(…).map`、`v.layoutTiles`、`h`、`Number(…).toLocaleString`、`Number`、`100 - v.meter.ratio * 100.toFixed`、`[['all', '全部'], ['plugin', '工作页'], ['history', '历史来源'], ['resource', '项目资源']].map`、`v.root ? v.items.map(p => [p.title, p.color]) : [['原文', v.colors.raw], ['引用', v..map`、`v.items.map`、`v.meter.total / v.meter.capacity * 100.toFixed`、`v.meter.free / v.meter.capacity * 100.toFixed`、`button`、`v.fallbackCategories.find`、`Math.min`、`Number.isSafeInteger`、`v.versions.items.map`、`p.representations ?? [].map`、`IIFE`、`d.lines ?? [].map`、`v.change`、`form`、`v.sourceName`、`v.pageTitle`、`v.tileLabel`、`[['body', '原文'], ['injected', '实际注入'], ['diff', '变化对比']].map`、`[['来源', v.sourceName(p)], ['占用', p.unit === 'tokens' ? ˋ${p.bytes} tokens（估算）ˋ :.map`、`v.formatSize`、`p.content_hash.replace(…).slice`、`p.content_hash.replace`、`[['actual', '实际上下文'], ['virtual', '虚拟上下文']].map`、`v.timeLabel`。

<a id="s-4-15-4-59"></a>
### `renderCanvas.form`

[源码 4–4 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/client/canvas-view.js#L4) · ArrowFunctionExpression

组合画布当前表单的展示内容。

```javascript
form(p)
```

**输入**

- `p` — `p`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `v.forms[p.injection] ?? v.forms.unknown`

<a id="s-5-43-14-3"></a>
### `renderCanvas.回调:v.layoutTiles(…).map@5:43`

[源码 5–14 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/client/canvas-view.js#L5) · ArrowFunctionExpression

逐项生成新表示。它属于 renderCanvas 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:v.layoutTiles(…).map@5:43(page)
```

**输入**

- `page` — `page`：当前生成参考页路径。

**返回路径（源码直接表达式）**

- `h('div', { key: page.id, className: 'cv-tile', style: { left: ˋ${page.x}%ˋ, top: ˋ${page.y}%ˋ, width: ˋ${page.width}%ˋ, height: ˋ${page.height}%ˋ } }, tile)`

**直接调用**：`v.change`、`['内容变更', '新收入'].includes`、`h`、`v.measure`、`v.sourceName`。

<a id="s-10-212-10-232"></a>
### `renderCanvas.回调:v.layoutTiles(…).map@5:43.onClick`

[源码 10–10 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/client/canvas-view.js#L10) · ArrowFunctionExpression

响应此位置的点击事件，调用当前组件绑定的动作。

```javascript
onClick()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `v.select(page)`

**直接调用**：`v.select`。

<a id="s-18-163-18-322"></a>
### `renderCanvas.回调:[['all', '全部'], ['plugin', '工作页'], ['history', '历史来源'], ['resource', '项目资源']].map@18:163`

[源码 18–18 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/client/canvas-view.js#L18) · ArrowFunctionExpression

逐项生成新表示。它属于 renderCanvas 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:[['all', '全部'], ['plugin', '工作页'], ['history', '历史来源'], ['resource', '项目资源']].map@18:163([id, label])
```

**输入**

- `[id, label]` — `id`：当前模块的对象身份。；`label`：用户可读的标签，或验证错误的字段名。

**返回路径（源码直接表达式）**

- `button(label, () => { v.setFilter(id); v.setOffset(0); v.setChosen(null); v.setDrawer(false); }, { key: id, 'aria-pressed': v.filter === id })`

**直接调用**：`button`。

<a id="s-18-194-18-275"></a>
### `renderCanvas.回调:[['all', '全部'], ['plugin', '工作页'], ['history', '历史来源'], ['resource', '项目资源']].map@18:163.回调:button@18:194`

[源码 18–18 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/client/canvas-view.js#L18) · ArrowFunctionExpression

执行 button 在此位置委托的工作。它属于 renderCanvas 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:button@18:194()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`v.setFilter`、`v.setOffset`、`v.setChosen`、`v.setDrawer`。

<a id="s-19-79-19-102"></a>
### `renderCanvas.回调:v.items.map@19:79`

[源码 19–19 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/client/canvas-view.js#L19) · ArrowFunctionExpression

逐项生成新表示。它属于 renderCanvas 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:v.items.map@19:79(p)
```

**输入**

- `p` — `p`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `[p.title, p.color]`

<a id="s-19-266-19-357"></a>
### `renderCanvas.回调:v.root ? v.items.map(p => [p.title, p.color]) : [['原文', v.colors.raw], ['引用', v..map@19:266`

[源码 19–19 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/client/canvas-view.js#L19) · ArrowFunctionExpression

逐项生成新表示。它属于 renderCanvas 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:v.root ? v.items.map(p => [p.title, p.color]) : [['原文', v.colors.raw], ['引用', v..map@19:266([text, color])
```

**输入**

- `[text, color]` — `text`：待处理文本。；`color`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `h('span', { key: text }, h('i', { style: { background: color } }), text)`

**直接调用**：`h`。

<a id="s-27-111-27-180"></a>
### `renderCanvas.回调:button@27:111`

[源码 27–27 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/client/canvas-view.js#L27) · ArrowFunctionExpression

执行 button 在此位置委托的工作。它属于 renderCanvas 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:button@27:111()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`v.setCategory`、`v.setChosen`、`v.setDrawer`。

<a id="s-28-79-28-103"></a>
### `renderCanvas.回调:v.fallbackCategories.find@28:79`

[源码 28–28 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/client/canvas-view.js#L28) · ArrowFunctionExpression

找到第一项匹配项。它属于 renderCanvas 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:v.fallbackCategories.find@28:79(p)
```

**输入**

- `p` — `p`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `p.id === v.category`

<a id="s-30-146-30-178"></a>
### `renderCanvas.回调:button@30:146`

[源码 30–30 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/client/canvas-view.js#L30) · ArrowFunctionExpression

执行 button 在此位置委托的工作。它属于 renderCanvas 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:button@30:146()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `v.setShowList(!v.showList)`

**直接调用**：`v.setShowList`。

<a id="s-31-73-32-198"></a>
### `renderCanvas.回调:v.items.map@31:73`

[源码 31–32 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/client/canvas-view.js#L31) · ArrowFunctionExpression

逐项生成新表示。它属于 renderCanvas 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:v.items.map@31:73(page)
```

**输入**

- `page` — `page`：当前生成参考页路径。

**返回路径（源码直接表达式）**

- `h('button', { type: 'button', className: 'cv-page-row', key: page.id, 'aria-pressed': p?.id === page.id, onClick: () => v.select(page) }, h('span', null, h('strong', null, page.display_title &#124;&#124; page.title &#124;&#124; page.id), h('small', null, page. …（表达式较长，请沿源码位置查看）`

**直接调用**：`h`、`v.sourceName`、`v.measure`。

<a id="s-31-195-31-215"></a>
### `renderCanvas.回调:v.items.map@31:73.onClick`

[源码 31–31 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/client/canvas-view.js#L31) · ArrowFunctionExpression

响应此位置的点击事件，调用当前组件绑定的动作。

```javascript
onClick()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `v.select(page)`

**直接调用**：`v.select`。

<a id="s-35-20-35-64"></a>
### `renderCanvas.回调:button@35:20`

[源码 35–35 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/client/canvas-view.js#L35) · ArrowFunctionExpression

执行 button 在此位置委托的工作。它属于 renderCanvas 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:button@35:20()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `v.setOffset(Math.max(0, v.start - 20))`

**直接调用**：`v.setOffset`、`Math.max`。

<a id="s-35-110-35-141"></a>
### `renderCanvas.回调:button@35:110`

[源码 35–35 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/client/canvas-view.js#L35) · ArrowFunctionExpression

执行 button 在此位置委托的工作。它属于 renderCanvas 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:button@35:110()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `v.setOffset(v.start + 20)`

**直接调用**：`v.setOffset`。

<a id="s-36-20-36-118"></a>
### `renderCanvas.changeRef`

[源码 36–36 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/client/canvas-view.js#L36) · ArrowFunctionExpression

切换当前固定版本并重新开始读取。

```javascript
changeRef(ref)
```

**输入**

- `ref` — `ref`：实际返回的固定引用，不猜测 ID 或版本。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`v.setReadRef`、`v.setReadOffset`、`v.setHistoryOffsets`、`v.setDetailTab`。

<a id="s-38-56-38-77"></a>
### `renderCanvas.回调:button@38:56`

[源码 38–38 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/client/canvas-view.js#L38) · ArrowFunctionExpression

执行 button 在此位置委托的工作。它属于 renderCanvas 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:button@38:56()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `changeRef(null)`

**直接调用**：`changeRef`。

<a id="s-39-158-39-226"></a>
### `renderCanvas.回调:v.versions.items.map@39:158`

[源码 39–39 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/client/canvas-view.js#L39) · ArrowFunctionExpression

逐项生成新表示。它属于 renderCanvas 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:v.versions.items.map@39:158(row)
```

**输入**

- `row` — `row`：单条数据库或宿主记录。

**返回路径（源码直接表达式）**

- `button(row.label, () => changeRef(row.ref), { key: row.ref })`

**直接调用**：`button`。

<a id="s-39-183-39-207"></a>
### `renderCanvas.回调:v.versions.items.map@39:158.回调:button@39:183`

[源码 39–39 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/client/canvas-view.js#L39) · ArrowFunctionExpression

执行 button 在此位置委托的工作。它属于 renderCanvas 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:button@39:183()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `changeRef(row.ref)`

**直接调用**：`changeRef`。

<a id="s-40-74-40-141"></a>
### `renderCanvas.回调:p.representations ?? [].map@40:74`

[源码 40–40 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/client/canvas-view.js#L40) · ArrowFunctionExpression

逐项生成新表示。它属于 renderCanvas 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:p.representations ?? [].map@40:74(row)
```

**输入**

- `row` — `row`：单条数据库或宿主记录。

**返回路径（源码直接表达式）**

- `button('摘要 · 未测试', () => changeRef(row.id), { key: row.id })`

**直接调用**：`button`。

<a id="s-40-100-40-123"></a>
### `renderCanvas.回调:p.representations ?? [].map@40:74.回调:button@40:100`

[源码 40–40 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/client/canvas-view.js#L40) · ArrowFunctionExpression

执行 button 在此位置委托的工作。它属于 renderCanvas 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:button@40:100()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `changeRef(row.id)`

**直接调用**：`changeRef`。

<a id="s-41-51-49-3"></a>
### `renderCanvas.回调:IIFE@41:51`

[源码 41–49 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/client/canvas-view.js#L41) · ArrowFunctionExpression

执行 IIFE 在此位置委托的工作。它属于 renderCanvas 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:IIFE@41:51()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `h('div', { className: 'cv-original-body' }, notice, textBody)`

**直接调用**：`Boolean`、`h`。

<a id="s-62-109-62-302"></a>
### `renderCanvas.回调:d.lines ?? [].map@62:109`

[源码 62–62 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/client/canvas-view.js#L62) · ArrowFunctionExpression

逐项生成新表示。它属于 renderCanvas 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:d.lines ?? [].map@62:109(line, index)
```

**输入**

- `line` — `line`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。
- `index` — `index`：当前列表元素下标。

**返回路径（源码直接表达式）**

- `h('span', { key: index, className: 'cv-diff-line ' + (line.kind === '+' ? 'is-add' : line.kind === '-' ? 'is-del' : 'is-meta'), 'data-diff-kind': line.kind }, line.text + '\n')`

**直接调用**：`h`。

<a id="s-73-147-73-266"></a>
### `renderCanvas.回调:[['body', '原文'], ['injected', '实际注入'], ['diff', '变化对比']].map@73:147`

[源码 73–73 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/client/canvas-view.js#L73) · ArrowFunctionExpression

逐项生成新表示。它属于 renderCanvas 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:[['body', '原文'], ['injected', '实际注入'], ['diff', '变化对比']].map@73:147([id, title])
```

**输入**

- `[id, title]` — `id`：当前模块的对象身份。；`title`：显示标题，不作为唯一身份。

**返回路径（源码直接表达式）**

- `button(title, () => v.setDetailTab(id), { key: id, role: 'tab', 'aria-selected': v.detailTab === id })`

**直接调用**：`button`。

<a id="s-73-178-73-202"></a>
### `renderCanvas.回调:[['body', '原文'], ['injected', '实际注入'], ['diff', '变化对比']].map@73:147.回调:button@73:178`

[源码 73–73 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/client/canvas-view.js#L73) · ArrowFunctionExpression

执行 button 在此位置委托的工作。它属于 renderCanvas 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:button@73:178()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `v.setDetailTab(id)`

**直接调用**：`v.setDetailTab`。

<a id="s-76-233-76-336"></a>
### `renderCanvas.回调:button@76:233`

[源码 76–76 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/client/canvas-view.js#L76) · ArrowFunctionExpression

执行 button 在此位置委托的工作。它属于 renderCanvas 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:button@76:233()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`v.setReadOffset`、`v.historyOffsets.at`、`v.setHistoryOffsets`、`v.historyOffsets.slice`。

<a id="s-77-20-77-132"></a>
### `renderCanvas.回调:button@77:20`

[源码 77–77 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/client/canvas-view.js#L77) · ArrowFunctionExpression

执行 button 在此位置委托的工作。它属于 renderCanvas 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:button@77:20()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`v.setHistoryOffsets`、`v.setReadOffset`。

<a id="s-79-199-79-288"></a>
### `renderCanvas.回调:[['来源', v.sourceName(p)], ['占用', p.unit === 'tokens' ? ˋ${p.bytes} tokens（估算）ˋ :.map@79:199`

[源码 79–79 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/client/canvas-view.js#L79) · ArrowFunctionExpression

逐项生成新表示。它属于 renderCanvas 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:[['来源', v.sourceName(p)], ['占用', p.unit === 'tokens' ? `${p.bytes} tokens（估算）` :.map@79:199([key, value])
```

**输入**

- `[key, value]` — `key`：当前单元、对象或字段的键。；`value`：当前辅助函数要处理的值；具体类型由检查和调用者决定。

**返回路径（源码直接表达式）**

- `h('div', { key }, h('span', null, key), h('span', null, String(value)))`

**直接调用**：`h`、`String`。

<a id="s-81-199-81-223"></a>
### `renderCanvas.onClose`

[源码 81–81 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/client/canvas-view.js#L81) · ArrowFunctionExpression

关闭当前检查器或模态内容。

```javascript
onClose()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `v.setDrawer(false)`

**直接调用**：`v.setDrawer`。

<a id="s-81-236-81-288"></a>
### `renderCanvas.onKeyDown`

[源码 81–81 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/client/canvas-view.js#L81) · ArrowFunctionExpression

按当前位置的键盘规则处理导航或关闭。

```javascript
onKeyDown(e)
```

**输入**

- `e` — `e`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`v.setDrawer`。

<a id="s-82-104-82-128"></a>
### `renderCanvas.回调:button@82:104`

[源码 82–82 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/client/canvas-view.js#L82) · ArrowFunctionExpression

执行 button 在此位置委托的工作。它属于 renderCanvas 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:button@82:104()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `v.setDrawer(false)`

**直接调用**：`v.setDrawer`。

<a id="s-83-194-83-383"></a>
### `renderCanvas.回调:[['actual', '实际上下文'], ['virtual', '虚拟上下文']].map@83:194`

[源码 83–83 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/client/canvas-view.js#L83) · ArrowFunctionExpression

逐项生成新表示。它属于 renderCanvas 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:[['actual', '实际上下文'], ['virtual', '虚拟上下文']].map@83:194([id, title])
```

**输入**

- `[id, title]` — `id`：当前模块的对象身份。；`title`：显示标题，不作为唯一身份。

**返回路径（源码直接表达式）**

- `button(title, () => { v.setMode(id); v.setCategory(null); v.setChosen(null); v.resetRead(); v.setDrawer(false); }, { key: id, role: 'tab', 'aria-selected': v.mode === id })`

**直接调用**：`button`。

<a id="s-83-225-83-324"></a>
### `renderCanvas.回调:[['actual', '实际上下文'], ['virtual', '虚拟上下文']].map@83:194.回调:button@83:225`

[源码 83–83 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/client/canvas-view.js#L83) · ArrowFunctionExpression

执行 button 在此位置委托的工作。它属于 renderCanvas 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:button@83:225()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`v.setMode`、`v.setCategory`、`v.setChosen`、`v.resetRead`、`v.setDrawer`。

<a id="s-84-115-84-239"></a>
### `renderCanvas.回调:button@84:115`

[源码 84–84 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/client/canvas-view.js#L84) · ArrowFunctionExpression

执行 button 在此位置委托的工作。它属于 renderCanvas 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:button@84:115()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `v.setManual(v.manual ? null : { at: Date.now(), sources: Object.fromEntries(v.all.map(p => [p.id, p.content_hash])) })`

**直接调用**：`v.setManual`、`Date.now`、`Object.fromEntries`、`v.all.map`。

<a id="s-84-207-84-234"></a>
### `renderCanvas.回调:button@84:115.回调:v.all.map@84:207`

[源码 84–84 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/client/canvas-view.js#L84) · ArrowFunctionExpression

逐项生成新表示。它属于 renderCanvas 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:v.all.map@84:207(p)
```

**输入**

- `p` — `p`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `[p.id, p.content_hash]`

<a id="s-85-71-85-103"></a>
### `renderCanvas.回调:button@85:71`

[源码 85–85 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/client/canvas-view.js#L85) · ArrowFunctionExpression

执行 button 在此位置委托的工作。它属于 renderCanvas 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:button@85:71()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `v.setExpanded(!v.expanded)`

**直接调用**：`v.setExpanded`。
