# `scripts/doctor.mjs`

> 本页由源码结构与人工中文说明组合生成；修改说明请编辑 scripts/document-notes.mjs，再运行 npm run docs:build。

[全部目录](../../README.md) · [方法总索引](../../SYMBOLS.md) · [固定版本源码](https://github.com/shaocuirong/dsh-vcontext/blob/v0.19.0/scripts/doctor.mjs)

## 这个文件解决什么问题

只读检查 Node、Python 和宿主 SDK 是否可用，并报告默认路径。它不打开正式数据库，也不会替用户改机器配置。

这里的私有辅助方法和回调同样纳入清点；出现在本页不等于模型或 HTTP 调用者拥有调用权限。

## 依赖与阅读顺序

- `import { spawnSync } from 'node:child_process';`
- `import { readFileSync } from 'node:fs';`
- `import { createRequire } from 'node:module';`
- `import { resolveConfig } from '../adapter/config.mjs';`

本仓库依赖：[`adapter/config.mjs`](../adapter/config.mjs.md)。

## 声明与方法

本文件共 6 个声明。签名保留默认值；返回和异常是静态提取的直接路径，不是运行时类型推断。异步函数返回 Promise，生成器的 yield 不等于普通返回；类的继承方法请沿继承关系阅读。

- [`versionOf`](doctor.mjs.md#s-10-18-10-150)（10 行）
- [`numericVersion`](doctor.mjs.md#s-11-23-11-82)（11 行）
- [`atLeast`](doctor.mjs.md#s-12-16-16-1)（12 行）
- [`回调:sdkPackages.map@19:52`](doctor.mjs.md#s-19-52-19-83)（19 行）
- [`回调:sdkPackages.filter@23:77`](doctor.mjs.md#s-23-77-23-115)（23 行）
- [`回调:sdkPackages.filter(…).every@23:123`](doctor.mjs.md#s-23-123-28-1)（23 行）

<a id="s-10-18-10-150"></a>
### `versionOf`

[源码 10–10 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.19.0/scripts/doctor.mjs#L10) · ArrowFunctionExpression

读取已安装依赖的 package.json 版本，用于只读诊断。

```javascript
versionOf(name)
```

**输入**

- `name` — `name`：当前对象、字段或服务的名称。

**返回路径（源码直接表达式）**

- `JSON.parse(readFileSync(require.resolve(name + '/package.json'), 'utf8')).version`
- `null`

静态可见返回形状（不含被调方法及展开字段的完整类型）：

- `null`

**直接调用**：`JSON.parse`、`readFileSync`、`require.resolve`。

<a id="s-11-23-11-82"></a>
### `numericVersion`

[源码 11–11 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.19.0/scripts/doctor.mjs#L11) · ArrowFunctionExpression

解析版本号前三段数字，供最低版本比较。

```javascript
numericVersion(value)
```

**输入**

- `value` — `value`：当前辅助函数要处理的值；具体类型由检查和调用者决定。

**返回路径（源码直接表达式）**

- `String(value).split('-')[0].split('.').map(Number)`

**直接调用**：`String(…).split(…).computed.split(…).map`、`String(…).split(…).computed.split`、`String(…).split`、`String`。

<a id="s-12-16-16-1"></a>
### `atLeast`

[源码 12–16 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.19.0/scripts/doctor.mjs#L12) · ArrowFunctionExpression

按数字段比较版本，判断运行时是否满足最低要求。

```javascript
atLeast(actual, minimum)
```

**输入**

- `actual` — `actual`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。
- `minimum` — `minimum`：允许的最小值。

**返回路径（源码直接表达式）**

- `(a[i] ?? 0) > (b[i] ?? 0)`
- `true`

静态可见返回形状（不含被调方法及展开字段的完整类型）：

- `boolean`

**直接调用**：`numericVersion`。

<a id="s-19-52-19-83"></a>
### `回调:sdkPackages.map@19:52`

[源码 19–19 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.19.0/scripts/doctor.mjs#L19) · ArrowFunctionExpression

逐项生成新表示。它属于 回调:sdkPackages.map@19:52 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:sdkPackages.map@19:52(name)
```

**输入**

- `name` — `name`：当前对象、字段或服务的名称。

**返回路径（源码直接表达式）**

- `[name, versionOf(name)]`

**直接调用**：`versionOf`。

<a id="s-23-77-23-115"></a>
### `回调:sdkPackages.filter@23:77`

[源码 23–23 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.19.0/scripts/doctor.mjs#L23) · ArrowFunctionExpression

筛选保留项。它属于 回调:sdkPackages.filter@23:77 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:sdkPackages.filter@23:77(name)
```

**输入**

- `name` — `name`：当前对象、字段或服务的名称。

**返回路径（源码直接表达式）**

- `name !== '@deepseek-ai/cordis'`

<a id="s-23-123-28-1"></a>
### `回调:sdkPackages.filter(…).every@23:123`

[源码 23–28 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.19.0/scripts/doctor.mjs#L23) · ArrowFunctionExpression

判断是否全部满足条件。它属于 回调:sdkPackages.filter(…).every@23:123 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:sdkPackages.filter(…).every@23:123(name)
```

**输入**

- `name` — `name`：当前对象、字段或服务的名称。

**返回路径（源码直接表达式）**

- `false`
- `major === requiredMajor && minor === requiredMinor && atLeast(version, dshMinimum)`

静态可见返回形状（不含被调方法及展开字段的完整类型）：

- `boolean`

**直接调用**：`numericVersion`、`atLeast`。
