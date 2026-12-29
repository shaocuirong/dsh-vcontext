# `client/workbench.js`

> 本页由源码结构与人工中文说明组合生成；修改说明请编辑 scripts/document-notes.mjs，再运行 npm run docs:build。

[全部目录](../../README.md) · [方法总索引](../../SYMBOLS.md) · [固定版本源码](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/client/workbench.js)

## 这个文件解决什么问题

上下文画布的交互状态：实际/虚拟切换、分类展开、选择固定来源、分页正文和版本选择。切换对象时清理旧读取，迟到正文不能落到新选择上。

这里的私有辅助方法和回调同样纳入清点；出现在本页不等于模型或 HTTP 调用者拥有调用权限。

## 依赖与阅读顺序

- `import { renderCanvas } from './canvas-view.js';`
- `import { layoutTiles } from './tiles.js';`
- `import { windowMeter } from './window-meter.js';`

本仓库依赖：[`client/canvas-view.js`](canvas-view.js.md)、[`client/tiles.js`](tiles.js.md)、[`client/window-meter.js`](window-meter.js.md)。

## 声明与方法

本文件共 54 个声明。签名保留默认值；返回和异常是静态提取的直接路径，不是运行时类型推断。异步函数返回 Promise，生成器的 yield 不等于普通返回；类的继承方法请沿继承关系阅读。

- [`sourceName`](workbench.js.md#s-8-19-8-343)（8 行）
- [`pageTitle`](workbench.js.md#s-9-18-14-1)（9 行）
- [`requestPages`](workbench.js.md#s-15-21-19-1)（15 行）
- [`boundedPreview`](workbench.js.md#s-20-23-23-1)（20 行）
- [`prettyText`](workbench.js.md#s-26-19-28-1)（26 行）
- [`unifiedLineDiff`](workbench.js.md#s-29-0-55-1)（29 行）
- [`unifiedLineDiff.clip`](workbench.js.md#s-40-15-45-3)（40 行）
- [`unifiedLineDiff.回调:removed.map@47:19`](workbench.js.md#s-47-19-47-66)（47 行）
- [`unifiedLineDiff.回调:added.map@48:17`](workbench.js.md#s-48-17-48-64)（48 行）
- [`createWorkbench`](workbench.js.md#s-58-7-228-1)（58 行）
- [`createWorkbench.ContextCanvas`](workbench.js.md#s-59-2-225-3)（59 行）
- [`createWorkbench.ContextCanvas.回调:React.useEffect@70:20`](workbench.js.md#s-70-20-77-5)（70 行）
- [`createWorkbench.ContextCanvas.回调:React.useEffect@70:20.匿名函数@72`](workbench.js.md#s-72-42-75-7)（72 行）
- [`createWorkbench.ContextCanvas.回调:React.useEffect@70:20.匿名函数@76`](workbench.js.md#s-76-47-76-74)（76 行）
- [`createWorkbench.ContextCanvas.回调:React.useEffect@78:20`](workbench.js.md#s-78-20-82-5)（78 行）
- [`createWorkbench.ContextCanvas.actualCategoryPages`](workbench.js.md#s-87-32-87-118)（87 行）
- [`createWorkbench.ContextCanvas.actualCategoryPages.回调:actualPages.filter@87:99`](workbench.js.md#s-87-99-87-117)（87 行）
- [`createWorkbench.ContextCanvas.回调:all.filter@89:35`](workbench.js.md#s-89-35-91-101)（89 行）
- [`createWorkbench.ContextCanvas.回调:[ ['contract', '宿主指令', 'var(--cv-reference)'], ['history', '历史与工具结果', 'var(--cv-.map@96:10`](workbench.js.md#s-96-10-96-279)（96 行）
- [`createWorkbench.ContextCanvas.回调:[ ['contract', '宿主指令', 'var(--cv-reference)'], ['history', '历史与工具结果', 'var(--cv-.map@96:10.回调:actualPages.filter@96:202`](workbench.js.md#s-96-202-96-220)（96 行）
- [`createWorkbench.ContextCanvas.回调:[ ['contract', '宿主指令', 'var(--cv-reference)'], ['history', '历史与工具结果', 'var(--cv-.map@96:10.回调:actualPages.filter(…).reduce@96:229`](workbench.js.md#s-96-229-96-254)（96 行）
- [`createWorkbench.ContextCanvas.回调:[ ['contract', '宿主指令', 'var(--cv-reference)'], ['history', '历史与工具结果', 'var(--cv-.map(…).filter@96:288`](workbench.js.md#s-96-288-96-304)（96 行）
- [`createWorkbench.ContextCanvas.回调:meter.items.map@98:47`](workbench.js.md#s-98-47-98-80)（98 行）
- [`createWorkbench.ContextCanvas.回调:meterItems.some@99:65`](workbench.js.md#s-99-65-99-92)（99 行）
- [`createWorkbench.ContextCanvas.回调:actualCategoryPages(…).map@100:91`](workbench.js.md#s-100-91-100-141)（100 行）
- [`createWorkbench.ContextCanvas.回调:virtualRows.slice(…).map@100:186`](workbench.js.md#s-100-186-100-246)（100 行）
- [`createWorkbench.ContextCanvas.回调:selectedBase.find@102:97`](workbench.js.md#s-102-97-102-120)（102 行）
- [`createWorkbench.ContextCanvas.回调:requestPages(…).map@106:66`](workbench.js.md#s-106-66-106-93)（106 行）
- [`createWorkbench.ContextCanvas.normalizeHash`](workbench.js.md#s-109-26-109-66)（109 行）
- [`createWorkbench.ContextCanvas.change`](workbench.js.md#s-110-4-117-5)（110 行）
- [`createWorkbench.ContextCanvas.resetRead`](workbench.js.md#s-118-22-118-142)（118 行）
- [`createWorkbench.ContextCanvas.select`](workbench.js.md#s-119-4-125-5)（119 行）
- [`createWorkbench.ContextCanvas.回调:React.useEffect@129:20`](workbench.js.md#s-129-20-155-5)（129 行）
- [`createWorkbench.ContextCanvas.回调:React.useEffect@129:20.fail`](workbench.js.md#s-134-21-134-147)（134 行）
- [`createWorkbench.ContextCanvas.回调:React.useEffect@129:20.回调:Object.entries(…).filter@140:144`](workbench.js.md#s-140-144-140-212)（140 行）
- [`createWorkbench.ContextCanvas.回调:React.useEffect@129:20.回调:request(…).then@141:52`](workbench.js.md#s-141-52-146-9)（141 行）
- [`createWorkbench.ContextCanvas.回调:React.useEffect@129:20.回调:request(…).then@146:11`](workbench.js.md#s-146-11-146-90)（146 行）
- [`createWorkbench.ContextCanvas.回调:React.useEffect@129:20.匿名函数@147`](workbench.js.md#s-147-15-147-39)（147 行）
- [`createWorkbench.ContextCanvas.回调:React.useEffect@129:20.回调:request(…).then@152:50`](workbench.js.md#s-152-50-152-127)（152 行）
- [`createWorkbench.ContextCanvas.回调:React.useEffect@129:20.回调:request(…).then@153:8`](workbench.js.md#s-153-8-153-83)（153 行）
- [`createWorkbench.ContextCanvas.回调:React.useEffect@129:20.匿名函数@154`](workbench.js.md#s-154-13-154-37)（154 行）
- [`createWorkbench.ContextCanvas.回调:requestPages(…).find@156:110`](workbench.js.md#s-156-110-156-135)（156 行）
- [`createWorkbench.ContextCanvas.回调:React.useEffect@161:20`](workbench.js.md#s-161-20-206-5)（161 行）
- [`createWorkbench.ContextCanvas.回调:React.useEffect@161:20.put`](workbench.js.md#s-164-18-164-78)（164 行）
- [`createWorkbench.ContextCanvas.回调:React.useEffect@161:20.readAll`](workbench.js.md#s-175-22-193-7)（175 行）
- [`createWorkbench.ContextCanvas.回调:React.useEffect@161:20.回调:IIFE@194:7`](workbench.js.md#s-194-7-204-7)（194 行）
- [`createWorkbench.ContextCanvas.回调:React.useEffect@161:20.匿名函数@205`](workbench.js.md#s-205-13-205-37)（205 行）
- [`createWorkbench.ContextCanvas.loadVersions`](workbench.js.md#s-209-25-215-5)（209 行）
- [`createWorkbench.ContextCanvas.measure`](workbench.js.md#s-216-20-216-144)（216 行）
- [`createWorkbench.ContextCanvas.回调:all.reduce@217:36`](workbench.js.md#s-217-36-217-103)（217 行）
- [`createWorkbench.ContextCanvas.button`](workbench.js.md#s-218-19-218-134)（218 行）
- [`createWorkbench.ContextCanvas.tileLabel`](workbench.js.md#s-219-22-219-109)（219 行）
- [`createWorkbench.ContextCanvas.回调:items.reduce@221:194`](workbench.js.md#s-221-194-221-215)（221 行）
- [`createWorkbench.ContextCanvas.layoutTiles`](workbench.js.md#s-224-50-224-132)（224 行）

<a id="s-8-19-8-343"></a>
### `sourceName`

[源码 8–8 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/client/workbench.js#L8) · ArrowFunctionExpression

把来源类别转换成用户能读懂的名称。

```javascript
sourceName(page)
```

**输入**

- `page` — `page`：当前生成参考页路径。

**返回路径（源码直接表达式）**

- `page.type === 'request' ? '捕获请求' : page.type === 'category' ? '窗口分类' : page.kind === 'resource' ? '项目资源' : page.source_type === 'history' ? '历史归档' : page.source_type === 'result' ? '工具结果' : page.source_type && page.source_type !== 'plugin'  …（表达式较长，请沿源码位置查看）`

**直接调用**：`Object.hasOwn`。

<a id="s-9-18-14-1"></a>
### `pageTitle`

[源码 9–14 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/client/workbench.js#L9) · ArrowFunctionExpression

生成页的展示标题并避免只靠重复标题区分对象。

```javascript
pageTitle(page)
```

**输入**

- `page` — `page`：当前生成参考页路径。

**返回路径（源码直接表达式）**

- `seq !== undefined ? title + ' · #' + seq : title`

**直接调用**：`sourceName`、`Array.from`、`Array.from(…).slice(…).join`、`Array.from(…).slice`、`/^vctx:\/\/history\/[a-f0-9]+\/(\d+)$/u.exec`。

<a id="s-15-21-19-1"></a>
### `requestPages`

[源码 15–19 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/client/workbench.js#L15) · ArrowFunctionExpression

把捕获窗口的历史/工具结果页与独立工具定义元数据合并为可选择的实际请求页列表，不重复工具页。

```javascript
requestPages(request)
```

**输入**

- `request` — `request`：HTTP 请求或常驻协议请求对象。

**返回路径（源码直接表达式）**

- `tool && typeof tool === 'object' && !Array.isArray(tool) && Object.keys(tool).length > 0 ? [...pages, tool] : pages`

**直接调用**：`Array.isArray`、`Object.keys`。

<a id="s-20-23-23-1"></a>
### `boundedPreview`

[源码 20–23 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/client/workbench.js#L20) · ArrowFunctionExpression

把公开请求预览限制为最多32768个Unicode码点，供完整原文加载期间及不可用时的降级显示。

```javascript
boundedPreview(page)
```

**输入**

- `page` — `page`：当前生成参考页路径。

**返回路径（源码直接表达式）**

- `Array.from(raw).slice(0, 32768).join('')`

**直接调用**：`Array.from(…).slice(…).join`、`Array.from(…).slice`、`Array.from`。

<a id="s-26-19-28-1"></a>
### `prettyText`

[源码 26–28 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/client/workbench.js#L26) · ArrowFunctionExpression

尝试把完整原文格式化为两空格缩进JSON，失败时保留原文本供逐行比较。

```javascript
prettyText(value)
```

**输入**

- `value` — `value`：当前辅助函数要处理的值；具体类型由检查和调用者决定。

**返回路径（源码直接表达式）**

- `JSON.stringify(JSON.parse(value), null, 2)`
- `value`

**直接调用**：`JSON.stringify`、`JSON.parse`。

<a id="s-29-0-55-1"></a>
### `unifiedLineDiff`

[源码 29–55 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/client/workbench.js#L29) · FunctionDeclaration

把新旧完整原文规范化为多行文本并以公共前后缀定位变化，输出有行数和单行上限的按行增删片段。

```javascript
unifiedLineDiff(before, after)
```

**输入**

- `before` — `before`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。
- `after` — `after`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `{ lines: [], removed: 0, added: 0, truncated: false }`
- `{ lines: [{ kind: '@', text: header }, ...lines], removed: removed.length, added: added.length, truncated }`

静态可见返回形状（不含被调方法及展开字段的完整类型）：

- `对象字段：lines、removed、added、truncated`

**直接调用**：`prettyText(…).replace(…).split`、`prettyText(…).replace`、`prettyText`、`oldLines.slice`、`newLines.slice`、`removed.map`、`added.map`、`entries.slice`。

<a id="s-40-15-45-3"></a>
### `unifiedLineDiff.clip`

[源码 40–45 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/client/workbench.js#L40) · ArrowFunctionExpression

把差异中的单行超长文本按Unicode码点裁剪到2000字符上限并标记截断。

```javascript
clip(line)
```

**输入**

- `line` — `line`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `line`
- `points.slice(0, DIFF_LINE_CHARS).join('') + '…'`

**直接调用**：`Array.from`、`points.slice(…).join`、`points.slice`。

<a id="s-47-19-47-66"></a>
### `unifiedLineDiff.回调:removed.map@47:19`

[源码 47–47 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/client/workbench.js#L47) · ArrowFunctionExpression

逐项生成新表示。它属于 unifiedLineDiff 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:removed.map@47:19(line)
```

**输入**

- `line` — `line`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `{ kind: '-', text: '-' + clip(line) }`

**直接调用**：`clip`。

<a id="s-48-17-48-64"></a>
### `unifiedLineDiff.回调:added.map@48:17`

[源码 48–48 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/client/workbench.js#L48) · ArrowFunctionExpression

逐项生成新表示。它属于 unifiedLineDiff 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:added.map@48:17(line)
```

**输入**

- `line` — `line`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `{ kind: '+', text: '+' + clip(line) }`

**直接调用**：`clip`。

<a id="s-58-7-228-1"></a>
### `createWorkbench`

[源码 58–228 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/client/workbench.js#L58) · FunctionDeclaration

创建上下文画布组件工厂。

```javascript
createWorkbench({ React, h, request, formatSize, timeLabel })
```

**输入**

- `{ React, h, request, formatSize, timeLabel }` — `React`：宿主提供的 React 实例。；`h`：React 元素创建函数。；`request`：HTTP 请求或常驻协议请求对象。；`formatSize`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。；`timeLabel`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `{ ContextCanvas }`

静态可见返回形状（不含被调方法及展开字段的完整类型）：

- `对象字段：ContextCanvas`

<a id="s-59-2-225-3"></a>
### `createWorkbench.ContextCanvas`

[源码 59–225 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/client/workbench.js#L59) · FunctionDeclaration

维护选择、分页和版本交互，生成画布视图参数。

```javascript
ContextCanvas({ sessionId, live, directory, pages = [], initialMode = 'actual' })
```

**输入**

- `{ sessionId, live, directory, pages = [], initialMode = 'actual' }` — `sessionId`：宿主提供的稳定会话身份；模型不能跨会话覆盖。；`live`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。；`directory`：当前受控文件目录。；`pages`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。；`initialMode`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `renderCanvas({ h, button, layoutTiles: rows => layoutTiles(rows, aspect * (root && meter && !expanded ? meter.ratio : 1)), mapRef, inspectorRef, narrow, pageTitle, sourceName, forms, colors, mode, setMode, category, setCategory, selected, c …（表达式较长，请沿源码位置查看）`

**直接调用**：`React.useState`、`React.useRef`、`React.useEffect`、`windowMeter`、`Array.isArray`、`Object.keys`、`all.filter`、`Math.min`、`Math.max`、`Math.ceil`、`[ ['contract', '宿主指令', 'var(--cv-reference)'], ['history', '历史与工具结果', 'var(--cv-.map(…).filter`、`[ ['contract', '宿主指令', 'var(--cv-reference)'], ['history', '历史与工具结果', 'var(--cv-.map`、`meter.items.map`、`meterItems.some`、`actualCategoryPages(…).map`、`actualCategoryPages`、`virtualRows.slice(…).map`、`virtualRows.slice`、`selectedBase.find`、`Map`、`requestPages(…).map`、`requestPages`、`JSON.stringify`、`requestPages(…).find`、`all.reduce`、`Number(…).toLocaleString`、`Number`、`formatSize`、`items.reduce`、`boundedPreview`、`renderCanvas`。

<a id="s-70-20-77-5"></a>
### `createWorkbench.ContextCanvas.回调:React.useEffect@70:20`

[源码 70–77 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/client/workbench.js#L70) · ArrowFunctionExpression

同步 React 生命周期并清理旧订阅。它属于 createWorkbench.ContextCanvas 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:React.useEffect@70:20()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `undefined`
- 返回函数或回调，供上层后续调用；内部声明也已单独收录。

静态可见返回形状（不含被调方法及展开字段的完整类型）：

- `函数`

**直接调用**：`ResizeObserver`、`observer.observe`。

<a id="s-72-42-75-7"></a>
### `createWorkbench.ContextCanvas.回调:React.useEffect@70:20.匿名函数@72`

[源码 72–75 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/client/workbench.js#L72) · ArrowFunctionExpression

在当前声明内提供一个就地转换、排序或延迟动作。它没有独立公开接口，调用条件由包围它的声明决定；具体输入与返回表达式见下方。

```javascript
匿名函数@72([entry])
```

**输入**

- `[entry]` — `entry`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`setAspect`、`setNarrow`、`mapRef.current.closest`。

<a id="s-76-47-76-74"></a>
### `createWorkbench.ContextCanvas.回调:React.useEffect@70:20.匿名函数@76`

[源码 76–76 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/client/workbench.js#L76) · ArrowFunctionExpression

在当前声明内提供一个就地转换、排序或延迟动作。它没有独立公开接口，调用条件由包围它的声明决定；具体输入与返回表达式见下方。

```javascript
匿名函数@76()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `observer.disconnect()`

**直接调用**：`observer.disconnect`。

<a id="s-78-20-82-5"></a>
### `createWorkbench.ContextCanvas.回调:React.useEffect@78:20`

[源码 78–82 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/client/workbench.js#L78) · ArrowFunctionExpression

同步 React 生命周期并清理旧订阅。它属于 createWorkbench.ContextCanvas 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:React.useEffect@78:20()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`dialog.showModal`、`dialog.close`。

<a id="s-87-32-87-118"></a>
### `createWorkbench.ContextCanvas.actualCategoryPages`

[源码 87–87 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/client/workbench.js#L87) · ArrowFunctionExpression

按实际请求的分类筛选历史/工具结果页，工具定义分类仅返回独立工具页，不混入历史页。

```javascript
actualCategoryPages(id)
```

**输入**

- `id` — `id`：当前模块的对象身份。

**返回路径（源码直接表达式）**

- `id === 'tools' && toolPage ? [toolPage] : actualPages.filter(p => p.kind === id)`

**直接调用**：`actualPages.filter`。

<a id="s-87-99-87-117"></a>
### `createWorkbench.ContextCanvas.actualCategoryPages.回调:actualPages.filter@87:99`

[源码 87–87 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/client/workbench.js#L87) · ArrowFunctionExpression

筛选保留项。它属于 createWorkbench.ContextCanvas.actualCategoryPages 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:actualPages.filter@87:99(p)
```

**输入**

- `p` — `p`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `p.kind === id`

<a id="s-89-35-91-101"></a>
### `createWorkbench.ContextCanvas.回调:all.filter@89:35`

[源码 89–91 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/client/workbench.js#L89) · ArrowFunctionExpression

筛选保留项。它属于 createWorkbench.ContextCanvas 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:all.filter@89:35(p)
```

**输入**

- `p` — `p`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `filter === 'all' &#124;&#124; filter === 'resource' && p.kind === 'resource' &#124;&#124; filter === 'plugin' && (!p.source_type &#124;&#124; p.source_type === 'plugin') &#124;&#124; filter === 'history' && p.kind !== 'resource' && p.source_type && p.source_type !== 'plugin'`

<a id="s-96-10-96-279"></a>
### `createWorkbench.ContextCanvas.回调:[ ['contract', '宿主指令', 'var(--cv-reference)'], ['history', '历史与工具结果', 'var(--cv-.map@96:10`

[源码 96–96 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/client/workbench.js#L96) · ArrowFunctionExpression

逐项生成新表示。它属于 createWorkbench.ContextCanvas 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:[ ['contract', '宿主指令', 'var(--cv-reference)'], ['history', '历史与工具结果', 'var(--cv-.map@96:10([id, title, color])
```

**输入**

- `[id, title, color]` — `id`：当前模块的对象身份。；`title`：显示标题，不作为唯一身份。；`color`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `{ id, title, color, category: id, bytes: id === 'tools' ? toolPage?.bytes ?? window?.tools_bytes ?? 0 : id === 'other' ? window?.other_bytes ?? 0 : actualPages.filter(p => p.kind === id).reduce((sum, p) => sum + p.bytes, 0), type: 'category …（表达式较长，请沿源码位置查看）`

**直接调用**：`actualPages.filter(…).reduce`、`actualPages.filter`。

<a id="s-96-202-96-220"></a>
### `createWorkbench.ContextCanvas.回调:[ ['contract', '宿主指令', 'var(--cv-reference)'], ['history', '历史与工具结果', 'var(--cv-.map@96:10.回调:actualPages.filter@96:202`

[源码 96–96 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/client/workbench.js#L96) · ArrowFunctionExpression

筛选保留项。它属于 createWorkbench.ContextCanvas 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:actualPages.filter@96:202(p)
```

**输入**

- `p` — `p`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `p.kind === id`

<a id="s-96-229-96-254"></a>
### `createWorkbench.ContextCanvas.回调:[ ['contract', '宿主指令', 'var(--cv-reference)'], ['history', '历史与工具结果', 'var(--cv-.map@96:10.回调:actualPages.filter(…).reduce@96:229`

[源码 96–96 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/client/workbench.js#L96) · ArrowFunctionExpression

累积生成汇总值。它属于 createWorkbench.ContextCanvas 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:actualPages.filter(…).reduce@96:229(sum, p)
```

**输入**

- `sum` — `sum`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。
- `p` — `p`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `sum + p.bytes`

<a id="s-96-288-96-304"></a>
### `createWorkbench.ContextCanvas.回调:[ ['contract', '宿主指令', 'var(--cv-reference)'], ['history', '历史与工具结果', 'var(--cv-.map(…).filter@96:288`

[源码 96–96 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/client/workbench.js#L96) · ArrowFunctionExpression

筛选保留项。它属于 createWorkbench.ContextCanvas 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:[ ['contract', '宿主指令', 'var(--cv-reference)'], ['history', '历史与工具结果', 'var(--cv-.map(…).filter@96:288(p)
```

**输入**

- `p` — `p`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `p.bytes > 0`

<a id="s-98-47-98-80"></a>
### `createWorkbench.ContextCanvas.回调:meter.items.map@98:47`

[源码 98–98 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/client/workbench.js#L98) · ArrowFunctionExpression

逐项生成新表示。它属于 createWorkbench.ContextCanvas 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:meter.items.map@98:47(p)
```

**输入**

- `p` — `p`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `{ ...p, type: 'category' }`

<a id="s-99-65-99-92"></a>
### `createWorkbench.ContextCanvas.回调:meterItems.some@99:65`

[源码 99–99 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/client/workbench.js#L99) · ArrowFunctionExpression

判断是否至少一项满足条件。它属于 createWorkbench.ContextCanvas 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:meterItems.some@99:65(p)
```

**输入**

- `p` — `p`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `p.category === 'tools'`

<a id="s-100-91-100-141"></a>
### `createWorkbench.ContextCanvas.回调:actualCategoryPages(…).map@100:91`

[源码 100–100 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/client/workbench.js#L100) · ArrowFunctionExpression

逐项生成新表示。它属于 createWorkbench.ContextCanvas 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:actualCategoryPages(…).map@100:91(p)
```

**输入**

- `p` — `p`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `{ ...p, type: 'request', injection: 'raw' }`

<a id="s-100-186-100-246"></a>
### `createWorkbench.ContextCanvas.回调:virtualRows.slice(…).map@100:186`

[源码 100–100 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/client/workbench.js#L100) · ArrowFunctionExpression

逐项生成新表示。它属于 createWorkbench.ContextCanvas 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:virtualRows.slice(…).map@100:186(p)
```

**输入**

- `p` — `p`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `{ ...p, type: 'source', display_title: pageTitle(p) }`

**直接调用**：`pageTitle`。

<a id="s-102-97-102-120"></a>
### `createWorkbench.ContextCanvas.回调:selectedBase.find@102:97`

[源码 102–102 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/client/workbench.js#L102) · ArrowFunctionExpression

找到第一项匹配项。它属于 createWorkbench.ContextCanvas 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:selectedBase.find@102:97(p)
```

**输入**

- `p` — `p`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `p.id === chosen.id`

<a id="s-106-66-106-93"></a>
### `createWorkbench.ContextCanvas.回调:requestPages(…).map@106:66`

[源码 106–106 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/client/workbench.js#L106) · ArrowFunctionExpression

逐项生成新表示。它属于 createWorkbench.ContextCanvas 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:requestPages(…).map@106:66(p)
```

**输入**

- `p` — `p`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `[p.id, p.content_hash]`

<a id="s-109-26-109-66"></a>
### `createWorkbench.ContextCanvas.normalizeHash`

[源码 109–109 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/client/workbench.js#L109) · ArrowFunctionExpression

比较内容哈希前移除可选的sha256前缀，避免仅格式差异被误判为内容变化。

```javascript
normalizeHash(value)
```

**输入**

- `value` — `value`：当前辅助函数要处理的值；具体类型由检查和调用者决定。

**返回路径（源码直接表达式）**

- `value?.replace(/^sha256:/u, '')`

**直接调用**：`value.replace`。

<a id="s-110-4-117-5"></a>
### `createWorkbench.ContextCanvas.change`

[源码 110–117 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/client/workbench.js#L110) · FunctionDeclaration

接收用户输入并更新当前表单或偏好状态。

```javascript
change(page)
```

**输入**

- `page` — `page`：当前生成参考页路径。

**返回路径（源码直接表达式）**

- `''`
- `'变化未知'`
- `mode === 'actual' &#124;&#124; manual &#124;&#124; delivery?.coverage?.complete && page.source_type !== 'plugin' ? '新收入' : '变化未知'`
- `!before ? '变化未知' : normalizeHash(before) === normalizeHash(page.content_hash) ? '内容未变' : '内容变更'`

静态可见返回形状（不含被调方法及展开字段的完整类型）：

- `string`

**直接调用**：`requestBase.get`、`Boolean`、`normalizeHash`。

<a id="s-118-22-118-142"></a>
### `createWorkbench.ContextCanvas.resetRead`

[源码 118–118 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/client/workbench.js#L118) · ArrowFunctionExpression

清空旧来源的正文和分页状态。

```javascript
resetRead()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`setReadOffset`、`setHistoryOffsets`、`setReadRef`、`setPreview`、`setVersions`、`setDiff`。

<a id="s-119-4-125-5"></a>
### `createWorkbench.ContextCanvas.select`

[源码 119–125 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/client/workbench.js#L119) · FunctionDeclaration

选择当前对象或路径，并清理相关旧交互状态。

```javascript
select(page)
```

**输入**

- `page` — `page`：当前生成参考页路径。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`resetRead`、`setDetailTab`、`actualCategoryPages`、`setCategory`、`setChosen`、`setDrawer`。

<a id="s-129-20-155-5"></a>
### `createWorkbench.ContextCanvas.回调:React.useEffect@129:20`

[源码 129–155 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/client/workbench.js#L129) · ArrowFunctionExpression

同步 React 生命周期并清理旧订阅。它属于 createWorkbench.ContextCanvas 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:React.useEffect@129:20()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `undefined`
- 返回函数或回调，供上层后续调用；内部声明也已单独收录。

静态可见返回形状（不含被调方法及展开字段的完整类型）：

- `函数`

**直接调用**：`boundedPreview`、`fail`、`setPreview`、`URLSearchParams`、`Object.entries(…).filter`、`Object.entries`、`String`、`request(…).then`、`request`、`Number.isSafeInteger`。

<a id="s-134-21-134-147"></a>
### `createWorkbench.ContextCanvas.回调:React.useEffect@129:20.fail`

[源码 134–134 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/client/workbench.js#L134) · ArrowFunctionExpression

请求原文读取失败或快照不可用时，生成带原因的有界预览回退状态，不把预览冒充原文。

```javascript
fail(reason)
```

**输入**

- `reason` — `reason`：保护、移动或人工评估的说明。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`setPreview`。

<a id="s-140-144-140-212"></a>
### `createWorkbench.ContextCanvas.回调:React.useEffect@129:20.回调:Object.entries(…).filter@140:144`

[源码 140–140 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/client/workbench.js#L140) · ArrowFunctionExpression

筛选保留项。它属于 createWorkbench.ContextCanvas 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:Object.entries(…).filter@140:144([, value])
```

**输入**

- `[, value]` — `value`：当前辅助函数要处理的值；具体类型由检查和调用者决定。

**返回路径（源码直接表达式）**

- `value !== undefined && value !== null && value !== ''`

<a id="s-141-52-146-9"></a>
### `createWorkbench.ContextCanvas.回调:React.useEffect@129:20.回调:request(…).then@141:52`

[源码 141–146 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/client/workbench.js#L141) · ArrowFunctionExpression

处理前一异步操作成功结果。它属于 createWorkbench.ContextCanvas 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:request(…).then@141:52(result)
```

**输入**

- `result` — `result`：操作结果对象。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`fail`、`setPreview`。

<a id="s-146-11-146-90"></a>
### `createWorkbench.ContextCanvas.回调:React.useEffect@129:20.回调:request(…).then@146:11`

[源码 146–146 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/client/workbench.js#L146) · ArrowFunctionExpression

处理前一异步操作成功结果。它属于 createWorkbench.ContextCanvas 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:request(…).then@146:11(error)
```

**输入**

- `error` — `error`：捕获的异常对象。

**返回路径（源码直接表达式）**

- `fail('读取完整原文失败：' + (error?.message ? String(error.message) : '请求未确认'))`

**直接调用**：`fail`、`String`。

<a id="s-147-15-147-39"></a>
### `createWorkbench.ContextCanvas.回调:React.useEffect@129:20.匿名函数@147`

[源码 147–147 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/client/workbench.js#L147) · ArrowFunctionExpression

在当前声明内提供一个就地转换、排序或延迟动作。它没有独立公开接口，调用条件由包围它的声明决定；具体输入与返回表达式见下方。

```javascript
匿名函数@147()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

<a id="s-152-50-152-127"></a>
### `createWorkbench.ContextCanvas.回调:React.useEffect@129:20.回调:request(…).then@152:50`

[源码 152–152 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/client/workbench.js#L152) · ArrowFunctionExpression

处理前一异步操作成功结果。它属于 createWorkbench.ContextCanvas 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:request(…).then@152:50(result)
```

**输入**

- `result` — `result`：操作结果对象。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`setPreview`。

<a id="s-153-8-153-83"></a>
### `createWorkbench.ContextCanvas.回调:React.useEffect@129:20.回调:request(…).then@153:8`

[源码 153–153 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/client/workbench.js#L153) · ArrowFunctionExpression

处理前一异步操作成功结果。它属于 createWorkbench.ContextCanvas 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:request(…).then@153:8(error)
```

**输入**

- `error` — `error`：捕获的异常对象。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`setPreview`。

<a id="s-154-13-154-37"></a>
### `createWorkbench.ContextCanvas.回调:React.useEffect@129:20.匿名函数@154`

[源码 154–154 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/client/workbench.js#L154) · ArrowFunctionExpression

在当前声明内提供一个就地转换、排序或延迟动作。它没有独立公开接口，调用条件由包围它的声明决定；具体输入与返回表达式见下方。

```javascript
匿名函数@154()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

<a id="s-156-110-156-135"></a>
### `createWorkbench.ContextCanvas.回调:requestPages(…).find@156:110`

[源码 156–156 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/client/workbench.js#L156) · ArrowFunctionExpression

找到第一项匹配项。它属于 createWorkbench.ContextCanvas 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:requestPages(…).find@156:110(p)
```

**输入**

- `p` — `p`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `p.id === selected.id`

<a id="s-161-20-206-5"></a>
### `createWorkbench.ContextCanvas.回调:React.useEffect@161:20`

[源码 161–206 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/client/workbench.js#L161) · ArrowFunctionExpression

同步 React 生命周期并清理旧订阅。它属于 createWorkbench.ContextCanvas 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:React.useEffect@161:20()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `undefined`
- 返回函数或回调，供上层后续调用；内部声明也已单独收录。

静态可见返回形状（不含被调方法及展开字段的完整类型）：

- `函数`

**直接调用**：`put`、`baselinePage.content_hash.replace`、`selected.content_hash.replace`、`IIFE`。

<a id="s-164-18-164-78"></a>
### `createWorkbench.ContextCanvas.回调:React.useEffect@161:20.put`

[源码 164–164 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/client/workbench.js#L164) · ArrowFunctionExpression

仅在异步差异计算仍属于当前选择时更新加载、一致、变化或不可用状态，丢弃过期结果。

```javascript
put(value)
```

**输入**

- `value` — `value`：当前辅助函数要处理的值；具体类型由检查和调用者决定。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`setDiff`。

<a id="s-175-22-193-7"></a>
### `createWorkbench.ContextCanvas.回调:React.useEffect@161:20.readAll`

[源码 175–193 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/client/workbench.js#L175) · ArrowFunctionExpression

按偏移分页读取一侧完整脱敏原文，限制256页和200000字符并检查分页推进，供差异对比使用。

```javascript
async readAll(capture, pageId)
```

**输入**

- `capture` — `capture`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。
- `pageId` — `pageId`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `null`
- `{ text, truncated }`

静态可见返回形状（不含被调方法及展开字段的完整类型）：

- `null`
- `对象字段：text、truncated`

**当前声明直接抛出的异常**（被调方法还可能向上传播异常）

- `new Error('返回的原文快照不可用')`
- `new Error('原文分页未推进')`

**直接调用**：`URLSearchParams`、`String`、`request`、`Error`、`Array.from`、`points.slice(…).join`、`points.slice`、`Number`、`Number.isFinite`。

<a id="s-194-7-204-7"></a>
### `createWorkbench.ContextCanvas.回调:React.useEffect@161:20.回调:IIFE@194:7`

[源码 194–204 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/client/workbench.js#L194) · ArrowFunctionExpression

执行 IIFE 在此位置委托的工作。它属于 createWorkbench.ContextCanvas 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
async 回调:IIFE@194:7()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`Promise.all`、`readAll`、`unifiedLineDiff`、`put`、`String`。

<a id="s-205-13-205-37"></a>
### `createWorkbench.ContextCanvas.回调:React.useEffect@161:20.匿名函数@205`

[源码 205–205 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/client/workbench.js#L205) · ArrowFunctionExpression

在当前声明内提供一个就地转换、排序或延迟动作。它没有独立公开接口，调用条件由包围它的声明决定；具体输入与返回表达式见下方。

```javascript
匿名函数@205()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

<a id="s-209-25-215-5"></a>
### `createWorkbench.ContextCanvas.loadVersions`

[源码 209–215 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/client/workbench.js#L209) · ArrowFunctionExpression

加载当前页或资源的固定历史版本入口。

```javascript
async loadVersions()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`URLSearchParams`、`request`、`setVersions`。

<a id="s-216-20-216-144"></a>
### `createWorkbench.ContextCanvas.measure`

[源码 216–216 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/client/workbench.js#L216) · ArrowFunctionExpression

观察容器尺寸并更新画布布局依据。

```javascript
measure(value)
```

**输入**

- `value` — `value`：当前辅助函数要处理的值；具体类型由检查和调用者决定。

**返回路径（源码直接表达式）**

- `root && meter ? Number(value).toLocaleString('en-US', { maximumFractionDigits: 0 }) + ' tokens' : formatSize(value)`

**直接调用**：`Number(…).toLocaleString`、`Number`、`formatSize`。

<a id="s-217-36-217-103"></a>
### `createWorkbench.ContextCanvas.回调:all.reduce@217:36`

[源码 217–217 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/client/workbench.js#L217) · ArrowFunctionExpression

累积生成汇总值。它属于 createWorkbench.ContextCanvas 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:all.reduce@217:36(sum, page)
```

**输入**

- `sum` — `sum`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。
- `page` — `page`：当前生成参考页路径。

**返回路径（源码直接表达式）**

- `sum + (Number.isFinite(page.bytes) ? page.bytes : 0)`

**直接调用**：`Number.isFinite`。

<a id="s-218-19-218-134"></a>
### `createWorkbench.ContextCanvas.button`

[源码 218–218 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/client/workbench.js#L218) · ArrowFunctionExpression

创建画布内带当前状态的操作按钮。

```javascript
button(title, click, props = {})
```

**输入**

- `title` — `title`：显示标题，不作为唯一身份。
- `click` — `click`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。
- `props = {}` — `props`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `h('button', { type: 'button', className: 'cv-btn', onClick: click, ...props }, title)`

**直接调用**：`h`。

<a id="s-219-22-219-109"></a>
### `createWorkbench.ContextCanvas.tileLabel`

[源码 219–219 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/client/workbench.js#L219) · ArrowFunctionExpression

生成包含来源和大小信息的页块标签。

```javascript
tileLabel(page)
```

**输入**

- `page` — `page`：当前生成参考页路径。

**返回路径（源码直接表达式）**

- `page.type === 'category' ? '分类 · 点击展开' : forms[page.injection] ?? forms.unknown`

<a id="s-221-194-221-215"></a>
### `createWorkbench.ContextCanvas.回调:items.reduce@221:194`

[源码 221–221 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/client/workbench.js#L221) · ArrowFunctionExpression

累积生成汇总值。它属于 createWorkbench.ContextCanvas 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:items.reduce@221:194(n, p)
```

**输入**

- `n` — `n`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。
- `p` — `p`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `n + p.bytes`

<a id="s-224-50-224-132"></a>
### `createWorkbench.ContextCanvas.layoutTiles`

[源码 224–224 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/client/workbench.js#L224) · ArrowFunctionExpression

根据可用矩形和有效权重递归分配页块。

```javascript
layoutTiles(rows)
```

**输入**

- `rows` — `rows`：从数据库或宿主读取的记录列表。

**返回路径（源码直接表达式）**

- `layoutTiles(rows, aspect * (root && meter && !expanded ? meter.ratio : 1))`

**直接调用**：`layoutTiles`。
