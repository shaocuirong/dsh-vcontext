# `tests/client.test.mjs`

> 本页由源码结构与人工中文说明组合生成；修改说明请编辑 scripts/document-notes.mjs，再运行 npm run docs:build。

[全部目录](../../README.md) · [方法总索引](../../SYMBOLS.md) · [固定版本源码](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs)

## 这个文件解决什么问题

回归测试：client。覆盖同名功能的输入、边界和结果约束。 下方列出测试场景与所有辅助声明；fixture 是合成环境，不是生产会话。

这里的私有辅助方法和回调同样纳入清点；出现在本页不等于模型或 HTTP 调用者拥有调用权限。

## 依赖与阅读顺序

- `import test from 'node:test';`
- `import assert from 'node:assert/strict';`
- `import { readFile } from 'node:fs/promises';`
- `import { createPreferences, normalizePrefs, createHooks } from '../client/runtime.js';`

本仓库依赖：[`client/runtime.js`](../client/runtime.js.md)。

## 验证场景（原始用例名）

- 偏好兼容已有保存值，限制范围并报告持久化失败
- 宿主五个插槽注册和生命周期清理
- 请求切换时不展示前一会话的数据，刷新失败保留旧数据并标注
- 提交互斥且不自动重试，未知失败后的显式重试保留请求身份
- 实际窗口展开请求页，捕获与成功交付分别表达
- 低占用窗口默认展开分类，容量条保留真实比例并可切回完整窗口
- 统一页查看固定版本并按真实偏移翻页，正文标签按哈希比较
- 重复工具标题显示来源序号，大小未知的页仍可从列表选择读取
- 虚拟上下文按驻留层显示插件页类别，检查器标签一致，无层历史页保持原逻辑
- 实际请求页通过 request-page 读取完整原文并复用分段翻页与切换重置
- 实际请求原文加载期间先显示有界预览，完成后显示完整原文
- 实际请求页在 originals_available=false 时回退有界节选并标注不可用
- 实际请求原文读取失败时回退有界节选并标注不可用
- 实际窗口工具定义独立成页并读取完整原文，不混入历史请求页
- 实际注入页签展示同一完整原文当前段并注明载荷与窗口交付边界
- 实际请求变化对比同哈希直接说明一致，不读取基准原文
- 实际请求变化对比全量读取两侧原文并输出 pretty-print 简单前后缀差异
- 实际请求变化对比在基准无此页时标为新收入
- 实际请求变化对比无基准时明确说明原因
- 实际请求变化对比在原文不可用时明确说明原因
- 实际请求变化对比读取基准原文失败时明确说明不可用
- 实际请求变化对比对超长差异有界展示并标注截断

## 声明与方法

本文件共 224 个声明。签名保留默认值；返回和异常是静态提取的直接路径，不是运行时类型推断。异步函数返回 Promise，生成器的 yield 不等于普通返回；类的继承方法请沿继承关系阅读。

- [`renderer`](client.test.mjs.md#s-6-0-16-1)（6 行）
- [`renderer.createElement`](client.test.mjs.md#s-9-19-9-90)（9 行）
- [`renderer.useState`](client.test.mjs.md#s-10-12-10-326)（10 行）
- [`renderer.useState.匿名函数@10`](client.test.mjs.md#s-10-158-10-322)（10 行）
- [`renderer.useRef`](client.test.mjs.md#s-11-10-11-97)（11 行）
- [`renderer.useEffect`](client.test.mjs.md#s-12-13-12-245)（12 行）
- [`renderer.useEffect.回调:dependencies.some@12:104`](client.test.mjs.md#s-12-104-12-140)（12 行）
- [`renderer.useEffect.回调:pending.push@12:158`](client.test.mjs.md#s-12-158-12-239)（12 行）
- [`renderer.render`](client.test.mjs.md#s-14-2-14-315)（14 行）
- [`renderer.render.匿名函数@14`](client.test.mjs.md#s-14-209-14-242)（14 行）
- [`expand`](client.test.mjs.md#s-17-0-17-109)（17 行）
- [`all`](client.test.mjs.md#s-18-0-18-246)（18 行）
- [`text`](client.test.mjs.md#s-19-0-19-123)（19 行）
- [`text.回调:all(…).filter@19:46`](client.test.mjs.md#s-19-46-19-109)（19 行）
- [`find`](client.test.mjs.md#s-20-0-20-122)（20 行）
- [`find.回调:all(…).find@20:55`](client.test.mjs.md#s-20-55-20-118)（20 行）
- [`load`](client.test.mjs.md#s-21-0-27-1)（21 行）
- [`load.randomUUID`](client.test.mjs.md#s-23-41-23-64)（23 行）
- [`load.getItem`](client.test.mjs.md#s-23-93-23-103)（23 行）
- [`load.setItem`](client.test.mjs.md#s-23-112-23-117)（23 行）
- [`load.load`](client.test.mjs.md#s-23-147-23-179)（23 行）
- [`load.回调:definition.factory@26:28`](client.test.mjs.md#s-26-28-26-82)（26 行）
- [`回调:test@29:31`](client.test.mjs.md#s-29-31-34-1)（29 行）
- [`回调:test@29:31.getItem`](client.test.mjs.md#s-30-45-30-111)（30 行）
- [`回调:test@29:31.setItem`](client.test.mjs.md#s-30-120-30-153)（30 行）
- [`回调:test@36:24`](client.test.mjs.md#s-36-24-41-1)（36 行）
- [`回调:test@36:24.get`](client.test.mjs.md#s-38-22-38-144)（38 行）
- [`回调:test@36:24.get.inject`](client.test.mjs.md#s-38-39-38-70)（38 行）
- [`回调:test@36:24.get.register`](client.test.mjs.md#s-38-82-38-141)（38 行）
- [`回调:test@36:24.get.register.匿名函数@38`](client.test.mjs.md#s-38-130-38-138)（38 行）
- [`回调:test@36:24.effect`](client.test.mjs.md#s-38-154-38-190)（38 行）
- [`回调:test@36:24.回调:effects.every@40:26`](client.test.mjs.md#s-40-26-40-64)（40 行）
- [`回调:test@43:37`](client.test.mjs.md#s-43-37-49-1)（43 行）
- [`回调:test@43:37.匿名函数@45`](client.test.mjs.md#s-45-21-45-146)（45 行）
- [`回调:test@43:37.匿名函数@45.json`](client.test.mjs.md#s-45-106-45-141)（45 行）
- [`回调:test@43:37.回调:r.render@46:29`](client.test.mjs.md#s-46-29-46-54)（46 行）
- [`回调:test@43:37.回调:r.render@47:58`](client.test.mjs.md#s-47-58-47-83)（47 行）
- [`回调:test@43:37.回调:r.render@48:39`](client.test.mjs.md#s-48-39-48-64)（48 行）
- [`回调:test@51:36`](client.test.mjs.md#s-51-36-59-1)（51 行）
- [`回调:test@51:36.匿名函数@53`](client.test.mjs.md#s-53-21-53-174)（53 行）
- [`回调:test@51:36.匿名函数@53.json`](client.test.mjs.md#s-53-143-53-169)（53 行）
- [`回调:test@51:36.回调:r.render@54:29`](client.test.mjs.md#s-54-29-54-53)（54 行）
- [`回调:test@51:36.回调:r.render@55:90`](client.test.mjs.md#s-55-90-55-114)（55 行）
- [`回调:test@61:30`](client.test.mjs.md#s-61-30-75-1)（61 行）
- [`回调:test@61:30.回调:r.render@64:28`](client.test.mjs.md#s-64-28-64-64)（64 行）
- [`回调:test@61:30.回调:find@65:13`](client.test.mjs.md#s-65-13-65-68)（65 行）
- [`回调:test@61:30.回调:r.render@66:24`](client.test.mjs.md#s-66-24-66-60)（66 行）
- [`回调:test@61:30.回调:find@67:13`](client.test.mjs.md#s-67-13-67-64)（67 行）
- [`回调:test@61:30.回调:r.render@68:24`](client.test.mjs.md#s-68-24-68-60)（68 行）
- [`回调:test@61:30.回调:all(…).filter@70:32`](client.test.mjs.md#s-70-32-70-75)（70 行）
- [`回调:test@61:30.回调:find@71:26`](client.test.mjs.md#s-71-26-71-69)（71 行）
- [`回调:test@61:30.回调:grid.props.children.map@72:43`](client.test.mjs.md#s-72-43-72-54)（72 行）
- [`回调:test@61:30.回调:find@73:25`](client.test.mjs.md#s-73-25-73-66)（73 行）
- [`回调:test@77:38`](client.test.mjs.md#s-77-38-88-1)（77 行）
- [`回调:test@77:38.render`](client.test.mjs.md#s-80-17-80-53)（80 行）
- [`回调:test@77:38.回调:find@82:26`](client.test.mjs.md#s-82-26-82-66)（82 行）
- [`回调:test@77:38.回调:find@83:27`](client.test.mjs.md#s-83-27-83-56)（83 行）
- [`回调:test@77:38.回调:find@86:13`](client.test.mjs.md#s-86-13-86-61)（86 行）
- [`回调:test@77:38.回调:find@87:26`](client.test.mjs.md#s-87-26-87-66)（87 行）
- [`回调:test@90:36`](client.test.mjs.md#s-90-36-100-1)（90 行）
- [`回调:test@90:36.匿名函数@92`](client.test.mjs.md#s-92-21-92-337)（92 行）
- [`回调:test@90:36.匿名函数@92.json`](client.test.mjs.md#s-92-190-92-332)（92 行）
- [`回调:test@90:36.render`](client.test.mjs.md#s-94-17-94-94)（94 行）
- [`回调:test@90:36.回调:find@96:13`](client.test.mjs.md#s-96-13-96-64)（96 行）
- [`回调:test@90:36.回调:find@98:13`](client.test.mjs.md#s-98-13-98-63)（98 行）
- [`回调:test@90:36.回调:find@99:13`](client.test.mjs.md#s-99-13-99-58)（99 行）
- [`回调:test@102:37`](client.test.mjs.md#s-102-37-116-1)（102 行）
- [`回调:test@102:37.匿名函数@104`](client.test.mjs.md#s-104-21-104-173)（104 行）
- [`回调:test@102:37.匿名函数@104.json`](client.test.mjs.md#s-104-94-104-168)（104 行）
- [`回调:test@102:37.回调:[10, 11].map@105:29`](client.test.mjs.md#s-105-29-106-107)（105 行）
- [`回调:test@102:37.render`](client.test.mjs.md#s-107-17-107-94)（107 行）
- [`回调:test@102:37.回调:all(…).filter@110:32`](client.test.mjs.md#s-110-32-110-70)（110 行）
- [`回调:test@102:37.回调:find@111:13`](client.test.mjs.md#s-111-13-111-61)（111 行）
- [`回调:test@102:37.回调:all(…).find@113:29`](client.test.mjs.md#s-113-29-113-98)（113 行）
- [`回调:test@118:44`](client.test.mjs.md#s-118-44-140-1)（118 行）
- [`回调:test@118:44.匿名函数@120`](client.test.mjs.md#s-120-21-120-129)（120 行）
- [`回调:test@118:44.匿名函数@120.json`](client.test.mjs.md#s-120-52-120-126)（120 行）
- [`回调:test@118:44.render`](client.test.mjs.md#s-127-17-127-94)（127 行）
- [`回调:test@118:44.回调:find@130:28`](client.test.mjs.md#s-130-28-130-79)（130 行）
- [`回调:test@118:44.回调:find@132:33`](client.test.mjs.md#s-132-33-132-78)（132 行）
- [`回调:test@118:44.回调:find@134:33`](client.test.mjs.md#s-134-33-134-56)（134 行）
- [`回调:test@118:44.回调:find@134:59`](client.test.mjs.md#s-134-59-134-105)（134 行）
- [`回调:test@118:44.回调:find@136:33`](client.test.mjs.md#s-136-33-136-70)（136 行）
- [`回调:test@118:44.回调:find@137:28`](client.test.mjs.md#s-137-28-137-74)（137 行）
- [`回调:test@118:44.回调:meta.props.children.map@138:38`](client.test.mjs.md#s-138-38-138-54)（138 行）
- [`回调:test@142:48`](client.test.mjs.md#s-142-48-191-1)（142 行）
- [`回调:test@142:48.匿名函数@144`](client.test.mjs.md#s-144-21-152-3)（144 行）
- [`回调:test@142:48.匿名函数@144.json`](client.test.mjs.md#s-148-59-148-221)（148 行）
- [`回调:test@142:48.匿名函数@144.json`](client.test.mjs.md#s-149-31-149-195)（149 行）
- [`回调:test@142:48.匿名函数@144.json`](client.test.mjs.md#s-151-29-151-188)（151 行）
- [`回调:test@142:48.render`](client.test.mjs.md#s-158-17-158-74)（158 行）
- [`回调:test@142:48.回调:find@160:13`](client.test.mjs.md#s-160-13-160-68)（160 行）
- [`回调:test@142:48.回调:find@162:31`](client.test.mjs.md#s-162-31-162-84)（162 行）
- [`回调:test@142:48.回调:find@163:36`](client.test.mjs.md#s-163-36-163-80)（163 行）
- [`回调:test@142:48.inspector`](client.test.mjs.md#s-165-20-165-61)（165 行）
- [`回调:test@142:48.inspector.回调:find@165:37`](client.test.mjs.md#s-165-37-165-60)（165 行）
- [`回调:test@142:48.回调:find@170:13`](client.test.mjs.md#s-170-13-170-58)（170 行）
- [`回调:test@142:48.回调:find@175:26`](client.test.mjs.md#s-175-26-175-71)（175 行）
- [`回调:test@142:48.回调:find@176:13`](client.test.mjs.md#s-176-13-176-58)（176 行）
- [`回调:test@142:48.回调:find@180:13`](client.test.mjs.md#s-180-13-180-58)（180 行）
- [`回调:test@142:48.回调:find@183:13`](client.test.mjs.md#s-183-13-183-66)（183 行）
- [`回调:test@142:48.回调:find@189:26`](client.test.mjs.md#s-189-26-189-71)（189 行）
- [`回调:test@142:48.回调:find@190:26`](client.test.mjs.md#s-190-26-190-71)（190 行）
- [`回调:test@193:36`](client.test.mjs.md#s-193-36-212-1)（193 行）
- [`回调:test@193:36.匿名函数@196`](client.test.mjs.md#s-196-21-196-78)（196 行）
- [`回调:test@193:36.匿名函数@196.匿名函数@196`](client.test.mjs.md#s-196-39-196-77)（196 行）
- [`回调:test@193:36.render`](client.test.mjs.md#s-199-17-199-74)（199 行）
- [`回调:test@193:36.回调:find@201:13`](client.test.mjs.md#s-201-13-201-68)（201 行）
- [`回调:test@193:36.回调:find@202:13`](client.test.mjs.md#s-202-13-202-66)（202 行）
- [`回调:test@193:36.回调:find@203:24`](client.test.mjs.md#s-203-24-203-70)（203 行）
- [`回调:test@193:36.json`](client.test.mjs.md#s-206-33-206-151)（206 行）
- [`回调:test@193:36.匿名函数@207`](client.test.mjs.md#s-207-20-207-53)（207 行）
- [`回调:test@193:36.回调:find@209:20`](client.test.mjs.md#s-209-20-209-66)（209 行）
- [`回调:test@214:55`](client.test.mjs.md#s-214-55-233-1)（214 行）
- [`回调:test@214:55.匿名函数@216`](client.test.mjs.md#s-216-21-216-97)（216 行）
- [`回调:test@214:55.render`](client.test.mjs.md#s-219-17-219-74)（219 行）
- [`回调:test@214:55.回调:find@221:13`](client.test.mjs.md#s-221-13-221-68)（221 行）
- [`回调:test@214:55.回调:find@222:13`](client.test.mjs.md#s-222-13-222-66)（222 行）
- [`回调:test@214:55.回调:find@223:24`](client.test.mjs.md#s-223-24-223-70)（223 行）
- [`回调:test@214:55.回调:all(…).some@227:30`](client.test.mjs.md#s-227-30-227-75)（227 行）
- [`回调:test@214:55.回调:find@228:13`](client.test.mjs.md#s-228-13-228-59)（228 行）
- [`回调:test@214:55.回调:find@229:20`](client.test.mjs.md#s-229-20-229-66)（229 行）
- [`回调:test@235:32`](client.test.mjs.md#s-235-32-250-1)（235 行）
- [`回调:test@235:32.匿名函数@237`](client.test.mjs.md#s-237-21-237-104)（237 行）
- [`回调:test@235:32.render`](client.test.mjs.md#s-240-17-240-74)（240 行）
- [`回调:test@235:32.回调:find@242:13`](client.test.mjs.md#s-242-13-242-68)（242 行）
- [`回调:test@235:32.回调:find@243:13`](client.test.mjs.md#s-243-13-243-66)（243 行）
- [`回调:test@235:32.回调:find@244:26`](client.test.mjs.md#s-244-26-244-72)（244 行）
- [`回调:test@252:37`](client.test.mjs.md#s-252-37-291-1)（252 行）
- [`回调:test@252:37.匿名函数@256`](client.test.mjs.md#s-256-21-261-3)（256 行）
- [`回调:test@252:37.匿名函数@256.json`](client.test.mjs.md#s-260-29-260-162)（260 行）
- [`回调:test@252:37.render`](client.test.mjs.md#s-266-17-266-74)（266 行）
- [`回调:test@252:37.回调:find@268:13`](client.test.mjs.md#s-268-13-268-65)（268 行）
- [`回调:test@252:37.回调:find@269:23`](client.test.mjs.md#s-269-23-269-64)（269 行）
- [`回调:test@252:37.回调:all(…).filter@270:31`](client.test.mjs.md#s-270-31-270-68)（270 行）
- [`回调:test@252:37.回调:find@271:25`](client.test.mjs.md#s-271-25-271-77)（271 行）
- [`回调:test@252:37.回调:find@273:31`](client.test.mjs.md#s-273-31-273-75)（273 行）
- [`回调:test@252:37.回调:find@278:24`](client.test.mjs.md#s-278-24-278-70)（278 行）
- [`回调:test@252:37.回调:find@280:13`](client.test.mjs.md#s-280-13-280-59)（280 行）
- [`回调:test@252:37.回调:find@281:20`](client.test.mjs.md#s-281-20-281-66)（281 行）
- [`回调:test@252:37.回调:find@284:13`](client.test.mjs.md#s-284-13-284-59)（284 行）
- [`回调:test@252:37.回调:find@285:13`](client.test.mjs.md#s-285-13-285-68)（285 行）
- [`回调:test@252:37.回调:find@286:19`](client.test.mjs.md#s-286-19-286-60)（286 行）
- [`回调:test@252:37.回调:all(…).filter@287:31`](client.test.mjs.md#s-287-31-287-68)（287 行）
- [`回调:test@252:37.回调:find@288:30`](client.test.mjs.md#s-288-30-288-75)（288 行）
- [`回调:test@293:38`](client.test.mjs.md#s-293-38-322-1)（293 行）
- [`回调:test@293:38.匿名函数@295`](client.test.mjs.md#s-295-21-300-3)（295 行）
- [`回调:test@293:38.匿名函数@295.json`](client.test.mjs.md#s-298-56-298-176)（298 行）
- [`回调:test@293:38.匿名函数@295.json`](client.test.mjs.md#s-299-29-299-147)（299 行）
- [`回调:test@293:38.render`](client.test.mjs.md#s-303-17-303-74)（303 行）
- [`回调:test@293:38.回调:find@305:13`](client.test.mjs.md#s-305-13-305-68)（305 行）
- [`回调:test@293:38.回调:find@306:13`](client.test.mjs.md#s-306-13-306-66)（306 行）
- [`回调:test@293:38.回调:find@307:31`](client.test.mjs.md#s-307-31-307-77)（307 行）
- [`回调:test@293:38.回调:find@308:13`](client.test.mjs.md#s-308-13-308-59)（308 行）
- [`回调:test@293:38.回调:find@309:24`](client.test.mjs.md#s-309-24-309-70)（309 行）
- [`回调:test@293:38.回调:find@315:13`](client.test.mjs.md#s-315-13-315-58)（315 行）
- [`回调:test@293:38.回调:find@318:20`](client.test.mjs.md#s-318-20-318-66)（318 行）
- [`回调:test@324:34`](client.test.mjs.md#s-324-34-347-1)（324 行）
- [`回调:test@324:34.匿名函数@326`](client.test.mjs.md#s-326-21-330-3)（326 行）
- [`回调:test@324:34.匿名函数@326.json`](client.test.mjs.md#s-329-29-329-147)（329 行）
- [`回调:test@324:34.render`](client.test.mjs.md#s-336-17-336-74)（336 行）
- [`回调:test@324:34.回调:find@338:13`](client.test.mjs.md#s-338-13-338-68)（338 行）
- [`回调:test@324:34.回调:find@339:13`](client.test.mjs.md#s-339-13-339-66)（339 行）
- [`回调:test@324:34.回调:find@340:13`](client.test.mjs.md#s-340-13-340-59)（340 行）
- [`回调:test@324:34.回调:find@341:26`](client.test.mjs.md#s-341-26-341-72)（341 行）
- [`回调:test@324:34.回调:calls.every@346:27`](client.test.mjs.md#s-346-27-346-55)（346 行）
- [`回调:test@349:49`](client.test.mjs.md#s-349-49-385-1)（349 行）
- [`回调:test@349:49.segment`](client.test.mjs.md#s-353-18-356-3)（353 行）
- [`回调:test@349:49.匿名函数@357`](client.test.mjs.md#s-357-21-363-3)（357 行）
- [`回调:test@349:49.匿名函数@357.json`](client.test.mjs.md#s-362-29-362-63)（362 行）
- [`回调:test@349:49.render`](client.test.mjs.md#s-369-17-369-74)（369 行）
- [`回调:test@349:49.回调:find@371:13`](client.test.mjs.md#s-371-13-371-68)（371 行）
- [`回调:test@349:49.回调:find@372:13`](client.test.mjs.md#s-372-13-372-66)（372 行）
- [`回调:test@349:49.回调:find@373:13`](client.test.mjs.md#s-373-13-373-59)（373 行）
- [`回调:test@349:49.回调:find@374:26`](client.test.mjs.md#s-374-26-374-72)（374 行）
- [`回调:test@349:49.回调:calls.some@382:23`](client.test.mjs.md#s-382-23-382-72)（382 行）
- [`回调:test@349:49.回调:calls.some@383:23`](client.test.mjs.md#s-383-23-383-72)（383 行）
- [`回调:test@349:49.回调:calls.some@384:23`](client.test.mjs.md#s-384-23-384-71)（384 行）
- [`回调:test@387:29`](client.test.mjs.md#s-387-29-409-1)（387 行）
- [`回调:test@387:29.匿名函数@389`](client.test.mjs.md#s-389-21-393-3)（389 行）
- [`回调:test@387:29.匿名函数@389.json`](client.test.mjs.md#s-392-29-392-146)（392 行）
- [`回调:test@387:29.render`](client.test.mjs.md#s-400-17-400-74)（400 行）
- [`回调:test@387:29.回调:find@402:13`](client.test.mjs.md#s-402-13-402-68)（402 行）
- [`回调:test@387:29.回调:find@403:13`](client.test.mjs.md#s-403-13-403-66)（403 行）
- [`回调:test@387:29.回调:find@404:13`](client.test.mjs.md#s-404-13-404-59)（404 行）
- [`回调:test@387:29.回调:find@405:26`](client.test.mjs.md#s-405-26-405-72)（405 行）
- [`回调:test@387:29.回调:calls.every@408:27`](client.test.mjs.md#s-408-27-408-56)（408 行）
- [`回调:test@411:27`](client.test.mjs.md#s-411-27-429-1)（411 行）
- [`回调:test@411:27.匿名函数@413`](client.test.mjs.md#s-413-21-416-3)（413 行）
- [`回调:test@411:27.匿名函数@413.json`](client.test.mjs.md#s-415-29-415-144)（415 行）
- [`回调:test@411:27.render`](client.test.mjs.md#s-419-17-419-74)（419 行）
- [`回调:test@411:27.回调:find@421:13`](client.test.mjs.md#s-421-13-421-68)（421 行）
- [`回调:test@411:27.回调:find@422:13`](client.test.mjs.md#s-422-13-422-66)（422 行）
- [`回调:test@411:27.回调:find@423:13`](client.test.mjs.md#s-423-13-423-59)（423 行）
- [`回调:test@411:27.回调:find@424:26`](client.test.mjs.md#s-424-26-424-72)（424 行）
- [`回调:test@431:30`](client.test.mjs.md#s-431-30-453-1)（431 行）
- [`回调:test@431:30.匿名函数@433`](client.test.mjs.md#s-433-21-437-3)（433 行）
- [`回调:test@431:30.匿名函数@433.json`](client.test.mjs.md#s-436-29-436-146)（436 行）
- [`回调:test@431:30.render`](client.test.mjs.md#s-443-17-443-74)（443 行）
- [`回调:test@431:30.回调:find@445:13`](client.test.mjs.md#s-445-13-445-68)（445 行）
- [`回调:test@431:30.回调:find@446:13`](client.test.mjs.md#s-446-13-446-66)（446 行）
- [`回调:test@431:30.回调:find@447:13`](client.test.mjs.md#s-447-13-447-59)（447 行）
- [`回调:test@431:30.回调:find@448:26`](client.test.mjs.md#s-448-26-448-72)（448 行）
- [`回调:test@431:30.回调:calls.every@452:27`](client.test.mjs.md#s-452-27-452-56)（452 行）
- [`回调:test@455:33`](client.test.mjs.md#s-455-33-477-1)（455 行）
- [`回调:test@455:33.匿名函数@457`](client.test.mjs.md#s-457-21-462-3)（457 行）
- [`回调:test@455:33.匿名函数@457.json`](client.test.mjs.md#s-461-29-461-146)（461 行）
- [`回调:test@455:33.render`](client.test.mjs.md#s-468-17-468-74)（468 行）
- [`回调:test@455:33.回调:find@470:13`](client.test.mjs.md#s-470-13-470-68)（470 行）
- [`回调:test@455:33.回调:find@471:13`](client.test.mjs.md#s-471-13-471-66)（471 行）
- [`回调:test@455:33.回调:find@472:13`](client.test.mjs.md#s-472-13-472-59)（472 行）
- [`回调:test@455:33.回调:find@473:26`](client.test.mjs.md#s-473-26-473-72)（473 行）
- [`回调:test@455:33.回调:calls.some@476:23`](client.test.mjs.md#s-476-23-476-52)（476 行）
- [`回调:test@479:31`](client.test.mjs.md#s-479-31-504-1)（479 行）
- [`回调:test@479:31.make`](client.test.mjs.md#s-481-15-481-133)（481 行）
- [`回调:test@479:31.make.回调:Array.from@481:84`](client.test.mjs.md#s-481-84-481-130)（481 行）
- [`回调:test@479:31.匿名函数@483`](client.test.mjs.md#s-483-21-488-3)（483 行）
- [`回调:test@479:31.匿名函数@483.json`](client.test.mjs.md#s-487-29-487-162)（487 行）
- [`回调:test@479:31.render`](client.test.mjs.md#s-494-17-494-74)（494 行）
- [`回调:test@479:31.回调:find@496:13`](client.test.mjs.md#s-496-13-496-68)（496 行）
- [`回调:test@479:31.回调:find@497:13`](client.test.mjs.md#s-497-13-497-66)（497 行）
- [`回调:test@479:31.回调:find@498:13`](client.test.mjs.md#s-498-13-498-59)（498 行）
- [`回调:test@479:31.回调:find@499:26`](client.test.mjs.md#s-499-26-499-72)（499 行）
- [`回调:test@479:31.回调:all(…).filter@501:33`](client.test.mjs.md#s-501-33-501-134)（501 行）

<a id="s-6-0-16-1"></a>
### `renderer`

[源码 6–16 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L6) · FunctionDeclaration

内部辅助声明 renderer，服务于本文件上方列出的测试场景。输入、返回和直接调用见下方；没有独立对外权限。

```javascript
renderer()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `{ React, render }`

静态可见返回形状（不含被调方法及展开字段的完整类型）：

- `对象字段：React、render`

<a id="s-9-19-9-90"></a>
### `renderer.createElement`

[源码 9–9 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L9) · ArrowFunctionExpression

内部辅助声明 createElement，服务于本文件上方列出的测试场景。输入、返回和直接调用见下方；没有独立对外权限。

```javascript
createElement(type, props, ...children)
```

**输入**

- `type` — `type`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。
- `props` — `props`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。
- `...children` — `children`：React 子元素或待遍历子节点。

**返回路径（源码直接表达式）**

- `{ type, props: { ...props, children } }`

<a id="s-10-12-10-326"></a>
### `renderer.useState`

[源码 10–10 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L10) · FunctionExpression

内部辅助声明 useState，服务于本文件上方列出的测试场景。输入、返回和直接调用见下方；没有独立对外权限。

```javascript
useState(initial)
```

**输入**

- `initial` — `initial`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `[slots[i].value, next => { const value = typeof next === 'function' ? next(slots[i].value) : next; if (!Object.is(value, slots[i].value)) { slots[i].value = value; dirty = true; } }]`

静态可见返回形状（不含被调方法及展开字段的完整类型）：

- `数组`

**直接调用**：`initial`。

<a id="s-10-158-10-322"></a>
### `renderer.useState.匿名函数@10`

[源码 10–10 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L10) · ArrowFunctionExpression

在当前声明内提供一个就地转换、排序或延迟动作。它没有独立公开接口，调用条件由包围它的声明决定；具体输入与返回表达式见下方。

```javascript
匿名函数@10(next)
```

**输入**

- `next` — `next`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`next`、`Object.is`。

<a id="s-11-10-11-97"></a>
### `renderer.useRef`

[源码 11–11 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L11) · FunctionExpression

内部辅助声明 useRef，服务于本文件上方列出的测试场景。输入、返回和直接调用见下方；没有独立对外权限。

```javascript
useRef(initial)
```

**输入**

- `initial` — `initial`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `slots[i] ?? (slots[i] = { current: initial })`

<a id="s-12-13-12-245"></a>
### `renderer.useEffect`

[源码 12–12 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L12) · FunctionExpression

内部辅助声明 useEffect，服务于本文件上方列出的测试场景。输入、返回和直接调用见下方；没有独立对外权限。

```javascript
useEffect(effect, dependencies)
```

**输入**

- `effect` — `effect`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。
- `dependencies` — `dependencies`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`dependencies.some`、`pending.push`。

<a id="s-12-104-12-140"></a>
### `renderer.useEffect.回调:dependencies.some@12:104`

[源码 12–12 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L12) · ArrowFunctionExpression

判断是否至少一项满足条件。它属于 renderer.useEffect 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:dependencies.some@12:104(v, n)
```

**输入**

- `v` — `v`：画布当前视图参数。
- `n` — `n`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `!Object.is(old.deps[n], v)`

**直接调用**：`Object.is`。

<a id="s-12-158-12-239"></a>
### `renderer.useEffect.回调:pending.push@12:158`

[源码 12–12 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L12) · ArrowFunctionExpression

执行 pending.push 在此位置委托的工作。它属于 renderer.useEffect 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:pending.push@12:158()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`old.cleanup`、`effect`。

<a id="s-14-2-14-315"></a>
### `renderer.render`

[源码 14–14 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L14) · FunctionDeclaration

生成插件注入文本；只有宿主后续请求使用它才影响模型输入。

```javascript
async render(component)
```

**输入**

- `component` — `component`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `tree`

**当前声明直接抛出的异常**（被调方法还可能向上传播异常）

- `new Error('render did not settle')`

**直接调用**：`component`、`effect`、`Promise`、`Error`。

<a id="s-14-209-14-242"></a>
### `renderer.render.匿名函数@14`

[源码 14–14 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L14) · ArrowFunctionExpression

在当前声明内提供一个就地转换、排序或延迟动作。它没有独立公开接口，调用条件由包围它的声明决定；具体输入与返回表达式见下方。

```javascript
匿名函数@14(resolve)
```

**输入**

- `resolve` — `resolve`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `setTimeout(resolve, 0)`

**直接调用**：`setTimeout`。

<a id="s-17-0-17-109"></a>
### `expand`

[源码 17–17 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L17) · FunctionDeclaration

有界展开来源边并返回继续定位信息，不读取所有正文。

```javascript
expand(node)
```

**输入**

- `node` — `node`：当前 AST 或证据遍历节点。

**返回路径（源码直接表达式）**

- `node`

**直接调用**：`node.type`。

<a id="s-18-0-18-246"></a>
### `all`

[源码 18–18 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L18) · FunctionDeclaration

内部辅助声明 all，服务于本文件上方列出的测试场景。输入、返回和直接调用见下方；没有独立对外权限。

```javascript
all(node)
```

**输入**

- `node` — `node`：当前 AST 或证据遍历节点。

**返回路径（源码直接表达式）**

- `[]`
- `node.flatMap(all)`
- `[node]`
- `[node, ...(node.props.children ?? []).flatMap(all)]`

静态可见返回形状（不含被调方法及展开字段的完整类型）：

- `数组`

**直接调用**：`expand`、`Array.isArray`、`node.flatMap`、`node.props.children ?? [].flatMap`。

<a id="s-19-0-19-123"></a>
### `text`

[源码 19–19 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L19) · FunctionDeclaration

规范化或读取文本值；所处模块决定是校验、展示还是 AST 源码切片。

```javascript
text(node)
```

**输入**

- `node` — `node`：当前 AST 或证据遍历节点。

**返回路径（源码直接表达式）**

- `all(node).filter(value => typeof value === 'string' &#124;&#124; typeof value === 'number').join(' ')`

**直接调用**：`all(…).filter(…).join`、`all(…).filter`、`all`。

<a id="s-19-46-19-109"></a>
### `text.回调:all(…).filter@19:46`

[源码 19–19 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L19) · ArrowFunctionExpression

筛选保留项。它属于 text 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:all(…).filter@19:46(value)
```

**输入**

- `value` — `value`：当前辅助函数要处理的值；具体类型由检查和调用者决定。

**返回路径（源码直接表达式）**

- `typeof value === 'string' &#124;&#124; typeof value === 'number'`

<a id="s-20-0-20-122"></a>
### `find`

[源码 20–20 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L20) · FunctionDeclaration

查找未知来源的候选，不把候选当成精确固定引用。

```javascript
find(node, predicate)
```

**输入**

- `node` — `node`：当前 AST 或证据遍历节点。
- `predicate` — `predicate`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `all(node).find(value => value && typeof value === 'object' && predicate(value))`

**直接调用**：`all(…).find`、`all`。

<a id="s-20-55-20-118"></a>
### `find.回调:all(…).find@20:55`

[源码 20–20 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L20) · ArrowFunctionExpression

找到第一项匹配项。它属于 find 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:all(…).find@20:55(value)
```

**输入**

- `value` — `value`：当前辅助函数要处理的值；具体类型由检查和调用者决定。

**返回路径（源码直接表达式）**

- `value && typeof value === 'object' && predicate(value)`

**直接调用**：`predicate`。

<a id="s-21-0-27-1"></a>
### `load`

[源码 21–27 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L21) · FunctionDeclaration

加载当前选中查询的最新数据。

```javascript
async load(React)
```

**输入**

- `React` — `React`：宿主提供的 React 实例。

**返回路径（源码直接表达式）**

- `definition.factory(name => { assert.equal(name, 'react'); return React; })`

**直接调用**：`Function(…)`、`Function`、`readFile`、`URL`、`assert.equal`、`definition.factory`。

<a id="s-23-41-23-64"></a>
### `load.randomUUID`

[源码 23–23 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L23) · ArrowFunctionExpression

内部辅助声明 randomUUID，服务于本文件上方列出的测试场景。输入、返回和直接调用见下方；没有独立对外权限。

```javascript
randomUUID()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `'request-fixture'`

<a id="s-23-93-23-103"></a>
### `load.getItem`

[源码 23–23 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L23) · ArrowFunctionExpression

内部辅助声明 getItem，服务于本文件上方列出的测试场景。输入、返回和直接调用见下方；没有独立对外权限。

```javascript
getItem()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `null`

<a id="s-23-112-23-117"></a>
### `load.setItem`

[源码 23–23 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L23) · FunctionExpression

内部辅助声明 setItem，服务于本文件上方列出的测试场景。输入、返回和直接调用见下方；没有独立对外权限。

```javascript
setItem()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

<a id="s-23-147-23-179"></a>
### `load.load`

[源码 23–23 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L23) · ArrowFunctionExpression

加载当前选中查询的最新数据。

```javascript
load(value)
```

**输入**

- `value` — `value`：当前辅助函数要处理的值；具体类型由检查和调用者决定。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

<a id="s-26-28-26-82"></a>
### `load.回调:definition.factory@26:28`

[源码 26–26 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L26) · ArrowFunctionExpression

执行 definition.factory 在此位置委托的工作。它属于 load 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:definition.factory@26:28(name)
```

**输入**

- `name` — `name`：当前对象、字段或服务的名称。

**返回路径（源码直接表达式）**

- `React`

**直接调用**：`assert.equal`。

<a id="s-29-31-34-1"></a>
### `回调:test@29:31`

[源码 29–34 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L29) · ArrowFunctionExpression

验证场景：偏好兼容已有保存值，限制范围并报告持久化失败。通过本测试中的断言检查结果，而不是把函数正常返回当成正确性证明。

```javascript
回调:test@29:31()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`createPreferences`、`assert.equal`、`store.get`、`store.save`、`normalizePrefs`。

<a id="s-30-45-30-111"></a>
### `回调:test@29:31.getItem`

[源码 30–30 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L30) · ArrowFunctionExpression

内部辅助声明 getItem，服务于本文件上方列出的测试场景。输入、返回和直接调用见下方；没有独立对外权限。

```javascript
getItem()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `JSON.stringify({ schema: 2, enabled: false, events: 99999 })`

**直接调用**：`JSON.stringify`。

<a id="s-30-120-30-153"></a>
### `回调:test@29:31.setItem`

[源码 30–30 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L30) · FunctionExpression

内部辅助声明 setItem，服务于本文件上方列出的测试场景。输入、返回和直接调用见下方；没有独立对外权限。

```javascript
setItem()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**当前声明直接抛出的异常**（被调方法还可能向上传播异常）

- `new Error('denied')`

**直接调用**：`Error`。

<a id="s-36-24-41-1"></a>
### `回调:test@36:24`

[源码 36–41 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L36) · ArrowFunctionExpression

验证场景：宿主五个插槽注册和生命周期清理。通过本测试中的断言检查结果，而不是把函数正常返回当成正确性证明。

```javascript
async 回调:test@36:24()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`renderer`、`load`、`client.apply`、`assert.equal`、`assert.ok`、`names.includes`、`effects.every`。

<a id="s-38-22-38-144"></a>
### `回调:test@36:24.get`

[源码 38–38 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L38) · ArrowFunctionExpression

读取当前存储、宿主服务或偏好对象中的指定值。

```javascript
get()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `{ inject: (_name, callback) => callback(), register: (options) => { names.push(options.name); return () => {}; } }`

<a id="s-38-39-38-70"></a>
### `回调:test@36:24.get.inject`

[源码 38–38 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L38) · ArrowFunctionExpression

内部辅助声明 inject，服务于本文件上方列出的测试场景。输入、返回和直接调用见下方；没有独立对外权限。

```javascript
inject(_name, callback)
```

**输入**

- `_name` — `_name`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。
- `callback` — `callback`：由当前受控入口调用的函数。

**返回路径（源码直接表达式）**

- `callback()`

**直接调用**：`callback`。

<a id="s-38-82-38-141"></a>
### `回调:test@36:24.get.register`

[源码 38–38 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L38) · ArrowFunctionExpression

将客户端入口登记到宿主 UI 槽位。

```javascript
register(options)
```

**输入**

- `options` — `options`：当前入口支持的可选字段对象；不意味着任意键都接受。

**返回路径（源码直接表达式）**

- 返回函数或回调，供上层后续调用；内部声明也已单独收录。

静态可见返回形状（不含被调方法及展开字段的完整类型）：

- `函数`

**直接调用**：`names.push`。

<a id="s-38-130-38-138"></a>
### `回调:test@36:24.get.register.匿名函数@38`

[源码 38–38 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L38) · ArrowFunctionExpression

在当前声明内提供一个就地转换、排序或延迟动作。它没有独立公开接口，调用条件由包围它的声明决定；具体输入与返回表达式见下方。

```javascript
匿名函数@38()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

<a id="s-38-154-38-190"></a>
### `回调:test@36:24.effect`

[源码 38–38 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L38) · ArrowFunctionExpression

内部辅助声明 effect，服务于本文件上方列出的测试场景。输入、返回和直接调用见下方；没有独立对外权限。

```javascript
effect(callback)
```

**输入**

- `callback` — `callback`：由当前受控入口调用的函数。

**返回路径（源码直接表达式）**

- `effects.push(callback())`

**直接调用**：`effects.push`、`callback`。

<a id="s-40-26-40-64"></a>
### `回调:test@36:24.回调:effects.every@40:26`

[源码 40–40 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L40) · ArrowFunctionExpression

判断是否全部满足条件。它属于 回调:test@36:24 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:effects.every@40:26(effect)
```

**输入**

- `effect` — `effect`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `typeof effect === 'function'`

<a id="s-43-37-49-1"></a>
### `回调:test@43:37`

[源码 43–49 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L43) · ArrowFunctionExpression

验证场景：请求切换时不展示前一会话的数据，刷新失败保留旧数据并标注。通过本测试中的断言检查结果，而不是把函数正常返回当成正确性证明。

```javascript
async 回调:test@43:37()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`renderer`、`createHooks`、`r.render`、`assert.equal`、`state.refresh`、`assert.match`。

<a id="s-45-21-45-146"></a>
### `回调:test@43:37.匿名函数@45`

[源码 45–45 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L45) · ArrowFunctionExpression

在当前声明内提供一个就地转换、排序或延迟动作。它没有独立公开接口，调用条件由包围它的声明决定；具体输入与返回表达式见下方。

```javascript
async 匿名函数@45(address)
```

**输入**

- `address` — `address`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `{ ok: true, json: async () => ({ ok: true, address }) }`

静态可见返回形状（不含被调方法及展开字段的完整类型）：

- `对象字段：ok、json`

**当前声明直接抛出的异常**（被调方法还可能向上传播异常）

- `new Error('offline')`

**直接调用**：`Error`。

<a id="s-45-106-45-141"></a>
### `回调:test@43:37.匿名函数@45.json`

[源码 45–45 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L45) · ArrowFunctionExpression

内部辅助声明 json，服务于本文件上方列出的测试场景。输入、返回和直接调用见下方；没有独立对外权限。

```javascript
async json()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `{ ok: true, address }`

<a id="s-46-29-46-54"></a>
### `回调:test@43:37.回调:r.render@46:29`

[源码 46–46 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L46) · ArrowFunctionExpression

执行 r.render 在此位置委托的工作。它属于 回调:test@43:37 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:r.render@46:29()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `hooks.useQuery(url)`

**直接调用**：`hooks.useQuery`。

<a id="s-47-58-47-83"></a>
### `回调:test@43:37.回调:r.render@47:58`

[源码 47–47 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L47) · ArrowFunctionExpression

执行 r.render 在此位置委托的工作。它属于 回调:test@43:37 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:r.render@47:58()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `hooks.useQuery(url)`

**直接调用**：`hooks.useQuery`。

<a id="s-48-39-48-64"></a>
### `回调:test@43:37.回调:r.render@48:39`

[源码 48–48 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L48) · ArrowFunctionExpression

执行 r.render 在此位置委托的工作。它属于 回调:test@43:37 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:r.render@48:39()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `hooks.useQuery(url)`

**直接调用**：`hooks.useQuery`。

<a id="s-51-36-59-1"></a>
### `回调:test@51:36`

[源码 51–59 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L51) · ArrowFunctionExpression

验证场景：提交互斥且不自动重试，未知失败后的显式重试保留请求身份。通过本测试中的断言检查结果，而不是把函数正常返回当成正确性证明。

```javascript
async 回调:test@51:36()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`renderer`、`createHooks`、`r.render`、`state.execute`、`assert.equal`、`assert.match`。

<a id="s-53-21-53-174"></a>
### `回调:test@51:36.匿名函数@53`

[源码 53–53 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L53) · ArrowFunctionExpression

在当前声明内提供一个就地转换、排序或延迟动作。它没有独立公开接口，调用条件由包围它的声明决定；具体输入与返回表达式见下方。

```javascript
async 匿名函数@53(_url, init)
```

**输入**

- `_url` — `_url`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。
- `init` — `init`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `{ ok: true, json: async () => ({ ok: true }) }`

静态可见返回形状（不含被调方法及展开字段的完整类型）：

- `对象字段：ok、json`

**当前声明直接抛出的异常**（被调方法还可能向上传播异常）

- `new Error('lost')`

**直接调用**：`calls.push`、`JSON.parse`、`Error`。

<a id="s-53-143-53-169"></a>
### `回调:test@51:36.匿名函数@53.json`

[源码 53–53 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L53) · ArrowFunctionExpression

内部辅助声明 json，服务于本文件上方列出的测试场景。输入、返回和直接调用见下方；没有独立对外权限。

```javascript
async json()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `{ ok: true }`

<a id="s-54-29-54-53"></a>
### `回调:test@51:36.回调:r.render@54:29`

[源码 54–54 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L54) · ArrowFunctionExpression

执行 r.render 在此位置委托的工作。它属于 回调:test@51:36 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:r.render@54:29()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `hooks.useCommand()`

**直接调用**：`hooks.useCommand`。

<a id="s-55-90-55-114"></a>
### `回调:test@51:36.回调:r.render@55:90`

[源码 55–55 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L55) · ArrowFunctionExpression

执行 r.render 在此位置委托的工作。它属于 回调:test@51:36 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:r.render@55:90()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `hooks.useCommand()`

**直接调用**：`hooks.useCommand`。

<a id="s-61-30-75-1"></a>
### `回调:test@61:30`

[源码 61–75 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L61) · ArrowFunctionExpression

验证场景：实际窗口展开请求页，捕获与成功交付分别表达。通过本测试中的断言检查结果，而不是把函数正常返回当成正确性证明。

```javascript
async 回调:test@61:30()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`renderer`、`load`、`r.render`、`find(…).props.onClick`、`find`、`assert.match`、`text`、`assert.equal`、`all(…).filter`、`all`、`assert.deepEqual`、`grid.props.children.map`。

<a id="s-64-28-64-64"></a>
### `回调:test@61:30.回调:r.render@64:28`

[源码 64–64 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L64) · ArrowFunctionExpression

执行 r.render 在此位置委托的工作。它属于 回调:test@61:30 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:r.render@64:28()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `client.ContextCanvas({ live })`

**直接调用**：`client.ContextCanvas`。

<a id="s-65-13-65-68"></a>
### `回调:test@61:30.回调:find@65:13`

[源码 65–65 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L65) · ArrowFunctionExpression

找到第一项匹配项。它属于 回调:test@61:30 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:find@65:13(n)
```

**输入**

- `n` — `n`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `n.type === 'button' && n.props.title === '历史与工具结果'`

<a id="s-66-24-66-60"></a>
### `回调:test@61:30.回调:r.render@66:24`

[源码 66–66 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L66) · ArrowFunctionExpression

执行 r.render 在此位置委托的工作。它属于 回调:test@61:30 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:r.render@66:24()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `client.ContextCanvas({ live })`

**直接调用**：`client.ContextCanvas`。

<a id="s-67-13-67-64"></a>
### `回调:test@61:30.回调:find@67:13`

[源码 67–67 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L67) · ArrowFunctionExpression

找到第一项匹配项。它属于 回调:test@61:30 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:find@67:13(n)
```

**输入**

- `n` — `n`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `n.type === 'button' && n.props.title === '请求页'`

<a id="s-68-24-68-60"></a>
### `回调:test@61:30.回调:r.render@68:24`

[源码 68–68 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L68) · ArrowFunctionExpression

执行 r.render 在此位置委托的工作。它属于 回调:test@61:30 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:r.render@68:24()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `client.ContextCanvas({ live })`

**直接调用**：`client.ContextCanvas`。

<a id="s-70-32-70-75"></a>
### `回调:test@61:30.回调:all(…).filter@70:32`

[源码 70–70 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L70) · ArrowFunctionExpression

筛选保留项。它属于 回调:test@61:30 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:all(…).filter@70:32(n)
```

**输入**

- `n` — `n`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `n?.props?.className === 'cv-map-shell'`

<a id="s-71-26-71-69"></a>
### `回调:test@61:30.回调:find@71:26`

[源码 71–71 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L71) · ArrowFunctionExpression

找到第一项匹配项。它属于 回调:test@61:30 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:find@71:26(n)
```

**输入**

- `n` — `n`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `n.props.className === 'cv-canvas-grid'`

<a id="s-72-43-72-54"></a>
### `回调:test@61:30.回调:grid.props.children.map@72:43`

[源码 72–72 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L72) · ArrowFunctionExpression

逐项生成新表示。它属于 回调:test@61:30 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:grid.props.children.map@72:43(n)
```

**输入**

- `n` — `n`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `n.type`

<a id="s-73-25-73-66"></a>
### `回调:test@61:30.回调:find@73:25`

[源码 73–73 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L73) · ArrowFunctionExpression

找到第一项匹配项。它属于 回调:test@61:30 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:find@73:25(n)
```

**输入**

- `n` — `n`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `n.props.className === 'cv-map-shell'`

<a id="s-77-38-88-1"></a>
### `回调:test@77:38`

[源码 77–88 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L77) · ArrowFunctionExpression

验证场景：低占用窗口默认展开分类，容量条保留真实比例并可切回完整窗口。通过本测试中的断言检查结果，而不是把函数正常返回当成正确性证明。

```javascript
async 回调:test@77:38()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`renderer`、`load`、`r.render`、`assert.equal`、`find`、`assert.match`、`text`、`find(…).props.onClick`。

<a id="s-80-17-80-53"></a>
### `回调:test@77:38.render`

[源码 80–80 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L80) · ArrowFunctionExpression

生成插件注入文本；只有宿主后续请求使用它才影响模型输入。

```javascript
render()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `client.ContextCanvas({ live })`

**直接调用**：`client.ContextCanvas`。

<a id="s-82-26-82-66"></a>
### `回调:test@77:38.回调:find@82:26`

[源码 82–82 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L82) · ArrowFunctionExpression

找到第一项匹配项。它属于 回调:test@77:38 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:find@82:26(n)
```

**输入**

- `n` — `n`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `n.props.className === 'cv-map-used'`

<a id="s-83-27-83-56"></a>
### `回调:test@77:38.回调:find@83:27`

[源码 83–83 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L83) · ArrowFunctionExpression

找到第一项匹配项。它属于 回调:test@77:38 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:find@83:27(n)
```

**输入**

- `n` — `n`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `n.props.role === 'meter'`

<a id="s-86-13-86-61"></a>
### `回调:test@77:38.回调:find@86:13`

[源码 86–86 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L86) · ArrowFunctionExpression

找到第一项匹配项。它属于 回调:test@77:38 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:find@86:13(n)
```

**输入**

- `n` — `n`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `n.type === 'button' && text(n) === '查看完整窗口'`

**直接调用**：`text`。

<a id="s-87-26-87-66"></a>
### `回调:test@77:38.回调:find@87:26`

[源码 87–87 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L87) · ArrowFunctionExpression

找到第一项匹配项。它属于 回调:test@77:38 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:find@87:26(n)
```

**输入**

- `n` — `n`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `n.props.className === 'cv-map-used'`

<a id="s-90-36-100-1"></a>
### `回调:test@90:36`

[源码 90–100 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L90) · ArrowFunctionExpression

验证场景：统一页查看固定版本并按真实偏移翻页，正文标签按哈希比较。通过本测试中的断言检查结果，而不是把函数正常返回当成正确性证明。

```javascript
async 回调:test@90:36()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`renderer`、`load`、`'a'.repeat`、`r.render`、`find(…).props.onClick`、`find`、`'b'.repeat`、`assert.match`、`text`。

<a id="s-92-21-92-337"></a>
### `回调:test@90:36.匿名函数@92`

[源码 92–92 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L92) · ArrowFunctionExpression

在当前声明内提供一个就地转换、排序或延迟动作。它没有独立公开接口，调用条件由包围它的声明决定；具体输入与返回表达式见下方。

```javascript
async 匿名函数@92(address)
```

**输入**

- `address` — `address`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `{ ok: true, json: async () => ({ ok: true, result: { content: offset ? '后段' : '前段', offset, next_offset: offset + 3, total_chars: 6, has_more: offset === 0 } }) }`

静态可见返回形状（不含被调方法及展开字段的完整类型）：

- `对象字段：ok、json`

**直接调用**：`calls.push`、`String`、`Number`、`URL(…).searchParams.get`、`URL`。

<a id="s-92-190-92-332"></a>
### `回调:test@90:36.匿名函数@92.json`

[源码 92–92 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L92) · ArrowFunctionExpression

内部辅助声明 json，服务于本文件上方列出的测试场景。输入、返回和直接调用见下方；没有独立对外权限。

```javascript
async json()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `{ ok: true, result: { content: offset ? '后段' : '前段', offset, next_offset: offset + 3, total_chars: 6, has_more: offset === 0 } }`

<a id="s-94-17-94-94"></a>
### `回调:test@90:36.render`

[源码 94–94 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L94) · ArrowFunctionExpression

生成插件注入文本；只有宿主后续请求使用它才影响模型输入。

```javascript
render()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `client.ContextCanvas({ sessionId: 's', pages, initialMode: 'virtual' })`

**直接调用**：`client.ContextCanvas`。

<a id="s-96-13-96-64"></a>
### `回调:test@90:36.回调:find@96:13`

[源码 96–96 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L96) · ArrowFunctionExpression

找到第一项匹配项。它属于 回调:test@90:36 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:find@96:13(n)
```

**输入**

- `n` — `n`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `n.type === 'button' && text(n) === '基准：最近成功请求'`

**直接调用**：`text`。

<a id="s-98-13-98-63"></a>
### `回调:test@90:36.回调:find@98:13`

[源码 98–98 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L98) · ArrowFunctionExpression

找到第一项匹配项。它属于 回调:test@90:36 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:find@98:13(n)
```

**输入**

- `n` — `n`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `n.type === 'button' && n.props.title === '甲页'`

<a id="s-99-13-99-58"></a>
### `回调:test@90:36.回调:find@99:13`

[源码 99–99 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L99) · ArrowFunctionExpression

找到第一项匹配项。它属于 回调:test@90:36 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:find@99:13(n)
```

**输入**

- `n` — `n`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `n.type === 'button' && text(n) === '下一段'`

**直接调用**：`text`。

<a id="s-102-37-116-1"></a>
### `回调:test@102:37`

[源码 102–116 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L102) · ArrowFunctionExpression

验证场景：重复工具标题显示来源序号，大小未知的页仍可从列表选择读取。通过本测试中的断言检查结果，而不是把函数正常返回当成正确性证明。

```javascript
async 回调:test@102:37()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`renderer`、`load`、`[10, 11].map`、`r.render`、`assert.match`、`text`、`assert.equal`、`all(…).filter`、`all`、`find(…).props.onClick`、`find`、`all(…).find`、`assert.ok`、`row.props.onClick`、`decodeURIComponent`。

<a id="s-104-21-104-173"></a>
### `回调:test@102:37.匿名函数@104`

[源码 104–104 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L104) · ArrowFunctionExpression

在当前声明内提供一个就地转换、排序或延迟动作。它没有独立公开接口，调用条件由包围它的声明决定；具体输入与返回表达式见下方。

```javascript
async 匿名函数@104(address)
```

**输入**

- `address` — `address`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `{ ok: true, json: async () => ({ ok: true, result: { content: '固定来源正文', has_more: false } }) }`

静态可见返回形状（不含被调方法及展开字段的完整类型）：

- `对象字段：ok、json`

**直接调用**：`calls.push`、`String`。

<a id="s-104-94-104-168"></a>
### `回调:test@102:37.匿名函数@104.json`

[源码 104–104 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L104) · ArrowFunctionExpression

内部辅助声明 json，服务于本文件上方列出的测试场景。输入、返回和直接调用见下方；没有独立对外权限。

```javascript
async json()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `{ ok: true, result: { content: '固定来源正文', has_more: false } }`

<a id="s-105-29-106-107"></a>
### `回调:test@102:37.回调:[10, 11].map@105:29`

[源码 105–106 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L105) · ArrowFunctionExpression

逐项生成新表示。它属于 回调:test@102:37 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:[10, 11].map@105:29(seq)
```

**输入**

- `seq` — `seq`：宿主事件或步骤的序号。

**返回路径（源码直接表达式）**

- `{ id: 'history-' + seq, source_type: 'history', source_seq: seq, source_ref: ˋvctx://history/${'a'.repeat(16)}/${seq}ˋ, title: 'vctx', bytes: seq === 10 ? 100 : null }`

**直接调用**：`'a'.repeat`。

<a id="s-107-17-107-94"></a>
### `回调:test@102:37.render`

[源码 107–107 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L107) · ArrowFunctionExpression

生成插件注入文本；只有宿主后续请求使用它才影响模型输入。

```javascript
render()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `client.ContextCanvas({ sessionId: 's', pages, initialMode: 'virtual' })`

**直接调用**：`client.ContextCanvas`。

<a id="s-110-32-110-70"></a>
### `回调:test@102:37.回调:all(…).filter@110:32`

[源码 110–110 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L110) · ArrowFunctionExpression

筛选保留项。它属于 回调:test@102:37 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:all(…).filter@110:32(n)
```

**输入**

- `n` — `n`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `n?.props?.className === 'cv-tile'`

<a id="s-111-13-111-61"></a>
### `回调:test@102:37.回调:find@111:13`

[源码 111–111 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L111) · ArrowFunctionExpression

找到第一项匹配项。它属于 回调:test@102:37 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:find@111:13(n)
```

**输入**

- `n` — `n`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `n.type === 'button' && text(n) === '页面列表 ☷'`

**直接调用**：`text`。

<a id="s-113-29-113-98"></a>
### `回调:test@102:37.回调:all(…).find@113:29`

[源码 113–113 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L113) · ArrowFunctionExpression

找到第一项匹配项。它属于 回调:test@102:37 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:all(…).find@113:29(n)
```

**输入**

- `n` — `n`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `n?.props?.className === 'cv-page-row' && text(n).includes('#11')`

**直接调用**：`text(…).includes`、`text`。

<a id="s-118-44-140-1"></a>
### `回调:test@118:44`

[源码 118–140 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L118) · ArrowFunctionExpression

验证场景：虚拟上下文按驻留层显示插件页类别，检查器标签一致，无层历史页保持原逻辑。通过本测试中的断言检查结果，而不是把函数正常返回当成正确性证明。

```javascript
async 回调:test@118:44()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`renderer`、`load`、`r.render`、`find`、`assert.ok`、`assert.equal`、`text`、`tile.props.onClick`、`meta.props.children.map(…).includes`、`meta.props.children.map`。

<a id="s-120-21-120-129"></a>
### `回调:test@118:44.匿名函数@120`

[源码 120–120 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L120) · ArrowFunctionExpression

在当前声明内提供一个就地转换、排序或延迟动作。它没有独立公开接口，调用条件由包围它的声明决定；具体输入与返回表达式见下方。

```javascript
async 匿名函数@120()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `{ ok: true, json: async () => ({ ok: true, result: { content: '固定来源正文', has_more: false } }) }`

<a id="s-120-52-120-126"></a>
### `回调:test@118:44.匿名函数@120.json`

[源码 120–120 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L120) · ArrowFunctionExpression

内部辅助声明 json，服务于本文件上方列出的测试场景。输入、返回和直接调用见下方；没有独立对外权限。

```javascript
async json()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `{ ok: true, result: { content: '固定来源正文', has_more: false } }`

<a id="s-127-17-127-94"></a>
### `回调:test@118:44.render`

[源码 127–127 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L127) · ArrowFunctionExpression

生成插件注入文本；只有宿主后续请求使用它才影响模型输入。

```javascript
render()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `client.ContextCanvas({ sessionId: 's', pages, initialMode: 'virtual' })`

**直接调用**：`client.ContextCanvas`。

<a id="s-130-28-130-79"></a>
### `回调:test@118:44.回调:find@130:28`

[源码 130–130 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L130) · ArrowFunctionExpression

找到第一项匹配项。它属于 回调:test@118:44 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:find@130:28(n)
```

**输入**

- `n` — `n`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `n.type === 'button' && n.props.title === title`

<a id="s-132-33-132-78"></a>
### `回调:test@118:44.回调:find@132:33`

[源码 132–132 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L132) · ArrowFunctionExpression

找到第一项匹配项。它属于 回调:test@118:44 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:find@132:33(n)
```

**输入**

- `n` — `n`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `n.props.className === 'cv-tile-subtitle'`

<a id="s-134-33-134-56"></a>
### `回调:test@118:44.回调:find@134:33`

[源码 134–134 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L134) · ArrowFunctionExpression

找到第一项匹配项。它属于 回调:test@118:44 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:find@134:33(n)
```

**输入**

- `n` — `n`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `n.type === 'aside'`

<a id="s-134-59-134-105"></a>
### `回调:test@118:44.回调:find@134:59`

[源码 134–134 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L134) · ArrowFunctionExpression

找到第一项匹配项。它属于 回调:test@118:44 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:find@134:59(n)
```

**输入**

- `n` — `n`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `n.props.className === 'cv-inspector-body'`

<a id="s-136-33-136-70"></a>
### `回调:test@118:44.回调:find@136:33`

[源码 136–136 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L136) · ArrowFunctionExpression

找到第一项匹配项。它属于 回调:test@118:44 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:find@136:33(n)
```

**输入**

- `n` — `n`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `n.props.className === 'cv-label'`

<a id="s-137-28-137-74"></a>
### `回调:test@118:44.回调:find@137:28`

[源码 137–137 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L137) · ArrowFunctionExpression

找到第一项匹配项。它属于 回调:test@118:44 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:find@137:28(n)
```

**输入**

- `n` — `n`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `n.props.className === 'cv-inspector-meta'`

<a id="s-138-38-138-54"></a>
### `回调:test@118:44.回调:meta.props.children.map@138:38`

[源码 138–138 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L138) · ArrowFunctionExpression

逐项生成新表示。它属于 回调:test@118:44 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:meta.props.children.map@138:38(row)
```

**输入**

- `row` — `row`：单条数据库或宿主记录。

**返回路径（源码直接表达式）**

- `text(row)`

**直接调用**：`text`。

<a id="s-142-48-191-1"></a>
### `回调:test@142:48`

[源码 142–191 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L142) · ArrowFunctionExpression

验证场景：实际请求页通过 request-page 读取完整原文并复用分段翻页与切换重置。通过本测试中的断言检查结果，而不是把函数正常返回当成正确性证明。

```javascript
async 回调:test@142:48()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`renderer`、`load`、`'a'.repeat`、`'b'.repeat`、`r.render`、`find(…).props.onClick`、`find`、`assert.equal`、`text`、`firstTile.props.onClick`、`assert.deepEqual`、`assert.match`、`inspector`。

<a id="s-144-21-152-3"></a>
### `回调:test@142:48.匿名函数@144`

[源码 144–152 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L144) · ArrowFunctionExpression

在当前声明内提供一个就地转换、排序或延迟动作。它没有独立公开接口，调用条件由包围它的声明决定；具体输入与返回表达式见下方。

```javascript
async 匿名函数@144(address)
```

**输入**

- `address` — `address`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `{ ok: true, json: async () => ({ ok: true, result: { content: '完整尾部证据', offset: 10, next_offset: 16, total_chars: 16, has_more: false, content_hash: 'a'.repeat(64), bytes: 120 } }) }`
- `{ ok: true, json: async () => ({ ok: true, result: { content: '完整开头-预览外正文', offset: 0, next_offset: 10, total_chars: 16, has_more: true, content_hash: 'a'.repeat(64), bytes: 120 } }) }`
- `{ ok: true, json: async () => ({ ok: true, result: { content: '第二页完整原文', offset: 0, next_offset: 8, total_chars: 8, has_more: false, content_hash: 'b'.repeat(64), bytes: 80 } }) }`

静态可见返回形状（不含被调方法及展开字段的完整类型）：

- `对象字段：ok、json`

**直接调用**：`URL`、`String`、`Object.fromEntries`、`calls.push`。

<a id="s-148-59-148-221"></a>
### `回调:test@142:48.匿名函数@144.json`

[源码 148–148 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L148) · ArrowFunctionExpression

内部辅助声明 json，服务于本文件上方列出的测试场景。输入、返回和直接调用见下方；没有独立对外权限。

```javascript
async json()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `{ ok: true, result: { content: '完整尾部证据', offset: 10, next_offset: 16, total_chars: 16, has_more: false, content_hash: 'a'.repeat(64), bytes: 120 } }`

**直接调用**：`'a'.repeat`。

<a id="s-149-31-149-195"></a>
### `回调:test@142:48.匿名函数@144.json`

[源码 149–149 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L149) · ArrowFunctionExpression

内部辅助声明 json，服务于本文件上方列出的测试场景。输入、返回和直接调用见下方；没有独立对外权限。

```javascript
async json()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `{ ok: true, result: { content: '完整开头-预览外正文', offset: 0, next_offset: 10, total_chars: 16, has_more: true, content_hash: 'a'.repeat(64), bytes: 120 } }`

**直接调用**：`'a'.repeat`。

<a id="s-151-29-151-188"></a>
### `回调:test@142:48.匿名函数@144.json`

[源码 151–151 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L151) · ArrowFunctionExpression

内部辅助声明 json，服务于本文件上方列出的测试场景。输入、返回和直接调用见下方；没有独立对外权限。

```javascript
async json()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `{ ok: true, result: { content: '第二页完整原文', offset: 0, next_offset: 8, total_chars: 8, has_more: false, content_hash: 'b'.repeat(64), bytes: 80 } }`

**直接调用**：`'b'.repeat`。

<a id="s-158-17-158-74"></a>
### `回调:test@142:48.render`

[源码 158–158 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L158) · ArrowFunctionExpression

生成插件注入文本；只有宿主后续请求使用它才影响模型输入。

```javascript
render()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `client.ContextCanvas({ sessionId: 'sess-1', live })`

**直接调用**：`client.ContextCanvas`。

<a id="s-160-13-160-68"></a>
### `回调:test@142:48.回调:find@160:13`

[源码 160–160 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L160) · ArrowFunctionExpression

找到第一项匹配项。它属于 回调:test@142:48 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:find@160:13(n)
```

**输入**

- `n` — `n`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `n.type === 'button' && n.props.title === '历史与工具结果'`

<a id="s-162-31-162-84"></a>
### `回调:test@142:48.回调:find@162:31`

[源码 162–162 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L162) · ArrowFunctionExpression

找到第一项匹配项。它属于 回调:test@142:48 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:find@162:31(n)
```

**输入**

- `n` — `n`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `n.type === 'button' && n.props.title === '请求页 1'`

<a id="s-163-36-163-80"></a>
### `回调:test@142:48.回调:find@163:36`

[源码 163–163 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L163) · ArrowFunctionExpression

找到第一项匹配项。它属于 回调:test@142:48 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:find@163:36(n)
```

**输入**

- `n` — `n`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `n.props.className === 'cv-tile-preview'`

<a id="s-165-20-165-61"></a>
### `回调:test@142:48.inspector`

[源码 165–165 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L165) · ArrowFunctionExpression

内部辅助声明 inspector，服务于本文件上方列出的测试场景。输入、返回和直接调用见下方；没有独立对外权限。

```javascript
inspector()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `find(tree, n => n.type === 'aside')`

**直接调用**：`find`。

<a id="s-165-37-165-60"></a>
### `回调:test@142:48.inspector.回调:find@165:37`

[源码 165–165 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L165) · ArrowFunctionExpression

找到第一项匹配项。它属于 回调:test@142:48.inspector 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:find@165:37(n)
```

**输入**

- `n` — `n`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `n.type === 'aside'`

<a id="s-170-13-170-58"></a>
### `回调:test@142:48.回调:find@170:13`

[源码 170–170 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L170) · ArrowFunctionExpression

找到第一项匹配项。它属于 回调:test@142:48 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:find@170:13(n)
```

**输入**

- `n` — `n`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `n.type === 'button' && text(n) === '下一段'`

**直接调用**：`text`。

<a id="s-175-26-175-71"></a>
### `回调:test@142:48.回调:find@175:26`

[源码 175–175 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L175) · ArrowFunctionExpression

找到第一项匹配项。它属于 回调:test@142:48 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:find@175:26(n)
```

**输入**

- `n` — `n`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `n.type === 'button' && text(n) === '下一段'`

**直接调用**：`text`。

<a id="s-176-13-176-58"></a>
### `回调:test@142:48.回调:find@176:13`

[源码 176–176 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L176) · ArrowFunctionExpression

找到第一项匹配项。它属于 回调:test@142:48 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:find@176:13(n)
```

**输入**

- `n` — `n`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `n.type === 'button' && text(n) === '上一段'`

**直接调用**：`text`。

<a id="s-180-13-180-58"></a>
### `回调:test@142:48.回调:find@180:13`

[源码 180–180 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L180) · ArrowFunctionExpression

找到第一项匹配项。它属于 回调:test@142:48 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:find@180:13(n)
```

**输入**

- `n` — `n`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `n.type === 'button' && text(n) === '下一段'`

**直接调用**：`text`。

<a id="s-183-13-183-66"></a>
### `回调:test@142:48.回调:find@183:13`

[源码 183–183 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L183) · ArrowFunctionExpression

找到第一项匹配项。它属于 回调:test@142:48 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:find@183:13(n)
```

**输入**

- `n` — `n`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `n.type === 'button' && n.props.title === '请求页 2'`

<a id="s-189-26-189-71"></a>
### `回调:test@142:48.回调:find@189:26`

[源码 189–189 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L189) · ArrowFunctionExpression

找到第一项匹配项。它属于 回调:test@142:48 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:find@189:26(n)
```

**输入**

- `n` — `n`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `n.type === 'button' && text(n) === '上一段'`

**直接调用**：`text`。

<a id="s-190-26-190-71"></a>
### `回调:test@142:48.回调:find@190:26`

[源码 190–190 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L190) · ArrowFunctionExpression

找到第一项匹配项。它属于 回调:test@142:48 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:find@190:26(n)
```

**输入**

- `n` — `n`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `n.type === 'button' && text(n) === '下一段'`

**直接调用**：`text`。

<a id="s-193-36-212-1"></a>
### `回调:test@193:36`

[源码 193–212 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L193) · ArrowFunctionExpression

验证场景：实际请求原文加载期间先显示有界预览，完成后显示完整原文。通过本测试中的断言检查结果，而不是把函数正常返回当成正确性证明。

```javascript
async 回调:test@193:36()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`renderer`、`load`、`'a'.repeat`、`r.render`、`find(…).props.onClick`、`find`、`assert.match`、`text`、`resolveFetch`、`Promise`、`assert.doesNotMatch`。

<a id="s-196-21-196-78"></a>
### `回调:test@193:36.匿名函数@196`

[源码 196–196 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L196) · ArrowFunctionExpression

在当前声明内提供一个就地转换、排序或延迟动作。它没有独立公开接口，调用条件由包围它的声明决定；具体输入与返回表达式见下方。

```javascript
匿名函数@196()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `new Promise(resolve => { resolveFetch = resolve; })`

**直接调用**：`Promise`。

<a id="s-196-39-196-77"></a>
### `回调:test@193:36.匿名函数@196.匿名函数@196`

[源码 196–196 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L196) · ArrowFunctionExpression

在当前声明内提供一个就地转换、排序或延迟动作。它没有独立公开接口，调用条件由包围它的声明决定；具体输入与返回表达式见下方。

```javascript
匿名函数@196(resolve)
```

**输入**

- `resolve` — `resolve`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

<a id="s-199-17-199-74"></a>
### `回调:test@193:36.render`

[源码 199–199 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L199) · ArrowFunctionExpression

生成插件注入文本；只有宿主后续请求使用它才影响模型输入。

```javascript
render()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `client.ContextCanvas({ sessionId: 'sess-1', live })`

**直接调用**：`client.ContextCanvas`。

<a id="s-201-13-201-68"></a>
### `回调:test@193:36.回调:find@201:13`

[源码 201–201 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L201) · ArrowFunctionExpression

找到第一项匹配项。它属于 回调:test@193:36 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:find@201:13(n)
```

**输入**

- `n` — `n`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `n.type === 'button' && n.props.title === '历史与工具结果'`

<a id="s-202-13-202-66"></a>
### `回调:test@193:36.回调:find@202:13`

[源码 202–202 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L202) · ArrowFunctionExpression

找到第一项匹配项。它属于 回调:test@193:36 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:find@202:13(n)
```

**输入**

- `n` — `n`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `n.type === 'button' && n.props.title === '请求页 1'`

<a id="s-203-24-203-70"></a>
### `回调:test@193:36.回调:find@203:24`

[源码 203–203 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L203) · ArrowFunctionExpression

找到第一项匹配项。它属于 回调:test@193:36 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:find@203:24(n)
```

**输入**

- `n` — `n`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `n.props.className === 'cv-inspector-body'`

<a id="s-206-33-206-151"></a>
### `回调:test@193:36.json`

[源码 206–206 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L206) · ArrowFunctionExpression

内部辅助声明 json，服务于本文件上方列出的测试场景。输入、返回和直接调用见下方；没有独立对外权限。

```javascript
async json()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `{ ok: true, result: { content: '已加载完整原文', offset: 0, next_offset: 8, has_more: false, total_chars: 8 } }`

<a id="s-207-20-207-53"></a>
### `回调:test@193:36.匿名函数@207`

[源码 207–207 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L207) · ArrowFunctionExpression

在当前声明内提供一个就地转换、排序或延迟动作。它没有独立公开接口，调用条件由包围它的声明决定；具体输入与返回表达式见下方。

```javascript
匿名函数@207(resolve)
```

**输入**

- `resolve` — `resolve`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `setTimeout(resolve, 0)`

**直接调用**：`setTimeout`。

<a id="s-209-20-209-66"></a>
### `回调:test@193:36.回调:find@209:20`

[源码 209–209 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L209) · ArrowFunctionExpression

找到第一项匹配项。它属于 回调:test@193:36 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:find@209:20(n)
```

**输入**

- `n` — `n`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `n.props.className === 'cv-inspector-body'`

<a id="s-214-55-233-1"></a>
### `回调:test@214:55`

[源码 214–233 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L214) · ArrowFunctionExpression

验证场景：实际请求页在 originals_available=false 时回退有界节选并标注不可用。通过本测试中的断言检查结果，而不是把函数正常返回当成正确性证明。

```javascript
async 回调:test@214:55()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`renderer`、`load`、`'a'.repeat`、`r.render`、`find(…).props.onClick`、`find`、`assert.match`、`text`、`assert.equal`、`all(…).some`、`all`。

<a id="s-216-21-216-97"></a>
### `回调:test@214:55.匿名函数@216`

[源码 216–216 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L216) · ArrowFunctionExpression

在当前声明内提供一个就地转换、排序或延迟动作。它没有独立公开接口，调用条件由包围它的声明决定；具体输入与返回表达式见下方。

```javascript
async 匿名函数@216(address)
```

**输入**

- `address` — `address`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**当前声明直接抛出的异常**（被调方法还可能向上传播异常）

- `new Error('不应请求原文')`

**直接调用**：`calls.push`、`String`、`Error`。

<a id="s-219-17-219-74"></a>
### `回调:test@214:55.render`

[源码 219–219 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L219) · ArrowFunctionExpression

生成插件注入文本；只有宿主后续请求使用它才影响模型输入。

```javascript
render()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `client.ContextCanvas({ sessionId: 'sess-1', live })`

**直接调用**：`client.ContextCanvas`。

<a id="s-221-13-221-68"></a>
### `回调:test@214:55.回调:find@221:13`

[源码 221–221 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L221) · ArrowFunctionExpression

找到第一项匹配项。它属于 回调:test@214:55 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:find@221:13(n)
```

**输入**

- `n` — `n`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `n.type === 'button' && n.props.title === '历史与工具结果'`

<a id="s-222-13-222-66"></a>
### `回调:test@214:55.回调:find@222:13`

[源码 222–222 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L222) · ArrowFunctionExpression

找到第一项匹配项。它属于 回调:test@214:55 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:find@222:13(n)
```

**输入**

- `n` — `n`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `n.type === 'button' && n.props.title === '请求页 1'`

<a id="s-223-24-223-70"></a>
### `回调:test@214:55.回调:find@223:24`

[源码 223–223 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L223) · ArrowFunctionExpression

找到第一项匹配项。它属于 回调:test@214:55 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:find@223:24(n)
```

**输入**

- `n` — `n`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `n.props.className === 'cv-inspector-body'`

<a id="s-227-30-227-75"></a>
### `回调:test@214:55.回调:all(…).some@227:30`

[源码 227–227 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L227) · ArrowFunctionExpression

判断是否至少一项满足条件。它属于 回调:test@214:55 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:all(…).some@227:30(n)
```

**输入**

- `n` — `n`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `n.type === 'button' && text(n) === '下一段'`

**直接调用**：`text`。

<a id="s-228-13-228-59"></a>
### `回调:test@214:55.回调:find@228:13`

[源码 228–228 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L228) · ArrowFunctionExpression

找到第一项匹配项。它属于 回调:test@214:55 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:find@228:13(n)
```

**输入**

- `n` — `n`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `n.type === 'button' && text(n) === '实际注入'`

**直接调用**：`text`。

<a id="s-229-20-229-66"></a>
### `回调:test@214:55.回调:find@229:20`

[源码 229–229 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L229) · ArrowFunctionExpression

找到第一项匹配项。它属于 回调:test@214:55 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:find@229:20(n)
```

**输入**

- `n` — `n`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `n.props.className === 'cv-inspector-body'`

<a id="s-235-32-250-1"></a>
### `回调:test@235:32`

[源码 235–250 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L235) · ArrowFunctionExpression

验证场景：实际请求原文读取失败时回退有界节选并标注不可用。通过本测试中的断言检查结果，而不是把函数正常返回当成正确性证明。

```javascript
async 回调:test@235:32()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`renderer`、`load`、`'a'.repeat`、`r.render`、`find(…).props.onClick`、`find`、`assert.match`、`text`、`assert.equal`。

<a id="s-237-21-237-104"></a>
### `回调:test@235:32.匿名函数@237`

[源码 237–237 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L237) · ArrowFunctionExpression

在当前声明内提供一个就地转换、排序或延迟动作。它没有独立公开接口，调用条件由包围它的声明决定；具体输入与返回表达式见下方。

```javascript
async 匿名函数@237(address)
```

**输入**

- `address` — `address`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**当前声明直接抛出的异常**（被调方法还可能向上传播异常）

- `new Error('snapshot gone')`

**直接调用**：`calls.push`、`String`、`Error`。

<a id="s-240-17-240-74"></a>
### `回调:test@235:32.render`

[源码 240–240 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L240) · ArrowFunctionExpression

生成插件注入文本；只有宿主后续请求使用它才影响模型输入。

```javascript
render()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `client.ContextCanvas({ sessionId: 'sess-1', live })`

**直接调用**：`client.ContextCanvas`。

<a id="s-242-13-242-68"></a>
### `回调:test@235:32.回调:find@242:13`

[源码 242–242 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L242) · ArrowFunctionExpression

找到第一项匹配项。它属于 回调:test@235:32 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:find@242:13(n)
```

**输入**

- `n` — `n`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `n.type === 'button' && n.props.title === '历史与工具结果'`

<a id="s-243-13-243-66"></a>
### `回调:test@235:32.回调:find@243:13`

[源码 243–243 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L243) · ArrowFunctionExpression

找到第一项匹配项。它属于 回调:test@235:32 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:find@243:13(n)
```

**输入**

- `n` — `n`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `n.type === 'button' && n.props.title === '请求页 1'`

<a id="s-244-26-244-72"></a>
### `回调:test@235:32.回调:find@244:26`

[源码 244–244 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L244) · ArrowFunctionExpression

找到第一项匹配项。它属于 回调:test@235:32 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:find@244:26(n)
```

**输入**

- `n` — `n`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `n.props.className === 'cv-inspector-body'`

<a id="s-252-37-291-1"></a>
### `回调:test@252:37`

[源码 252–291 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L252) · ArrowFunctionExpression

验证场景：实际窗口工具定义独立成页并读取完整原文，不混入历史请求页。通过本测试中的断言检查结果，而不是把函数正常返回当成正确性证明。

```javascript
async 回调:test@252:37()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`renderer`、`load`、`'c'.repeat`、`'a'.repeat`、`r.render`、`find(…).props.onClick`、`find`、`assert.equal`、`all(…).filter`、`all`、`assert.ok`、`text`、`tile.props.onClick`、`assert.match`、`assert.doesNotMatch`。

<a id="s-256-21-261-3"></a>
### `回调:test@252:37.匿名函数@256`

[源码 256–261 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L256) · ArrowFunctionExpression

在当前声明内提供一个就地转换、排序或延迟动作。它没有独立公开接口，调用条件由包围它的声明决定；具体输入与返回表达式见下方。

```javascript
async 匿名函数@256(address)
```

**输入**

- `address` — `address`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `{ ok: true, json: async () => ({ ok: true, result: { content, offset: 0, next_offset: content.length, total_chars: content.length, has_more: false } }) }`

静态可见返回形状（不含被调方法及展开字段的完整类型）：

- `对象字段：ok、json`

**直接调用**：`URL`、`String`、`Object.fromEntries`、`calls.push`。

<a id="s-260-29-260-162"></a>
### `回调:test@252:37.匿名函数@256.json`

[源码 260–260 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L260) · ArrowFunctionExpression

内部辅助声明 json，服务于本文件上方列出的测试场景。输入、返回和直接调用见下方；没有独立对外权限。

```javascript
async json()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `{ ok: true, result: { content, offset: 0, next_offset: content.length, total_chars: content.length, has_more: false } }`

<a id="s-266-17-266-74"></a>
### `回调:test@252:37.render`

[源码 266–266 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L266) · ArrowFunctionExpression

生成插件注入文本；只有宿主后续请求使用它才影响模型输入。

```javascript
render()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `client.ContextCanvas({ sessionId: 'sess-1', live })`

**直接调用**：`client.ContextCanvas`。

<a id="s-268-13-268-65"></a>
### `回调:test@252:37.回调:find@268:13`

[源码 268–268 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L268) · ArrowFunctionExpression

找到第一项匹配项。它属于 回调:test@252:37 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:find@268:13(n)
```

**输入**

- `n` — `n`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `n.type === 'button' && n.props.title === '工具定义'`

<a id="s-269-23-269-64"></a>
### `回调:test@252:37.回调:find@269:23`

[源码 269–269 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L269) · ArrowFunctionExpression

找到第一项匹配项。它属于 回调:test@252:37 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:find@269:23(n)
```

**输入**

- `n` — `n`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `n.props.className === 'cv-map-shell'`

<a id="s-270-31-270-68"></a>
### `回调:test@252:37.回调:all(…).filter@270:31`

[源码 270–270 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L270) · ArrowFunctionExpression

筛选保留项。它属于 回调:test@252:37 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:all(…).filter@270:31(n)
```

**输入**

- `n` — `n`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `n.props?.className === 'cv-tile'`

<a id="s-271-25-271-77"></a>
### `回调:test@252:37.回调:find@271:25`

[源码 271–271 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L271) · ArrowFunctionExpression

找到第一项匹配项。它属于 回调:test@252:37 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:find@271:25(n)
```

**输入**

- `n` — `n`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `n.type === 'button' && n.props.title === '工具定义'`

<a id="s-273-31-273-75"></a>
### `回调:test@252:37.回调:find@273:31`

[源码 273–273 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L273) · ArrowFunctionExpression

找到第一项匹配项。它属于 回调:test@252:37 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:find@273:31(n)
```

**输入**

- `n` — `n`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `n.props.className === 'cv-tile-preview'`

<a id="s-278-24-278-70"></a>
### `回调:test@252:37.回调:find@278:24`

[源码 278–278 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L278) · ArrowFunctionExpression

找到第一项匹配项。它属于 回调:test@252:37 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:find@278:24(n)
```

**输入**

- `n` — `n`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `n.props.className === 'cv-inspector-body'`

<a id="s-280-13-280-59"></a>
### `回调:test@252:37.回调:find@280:13`

[源码 280–280 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L280) · ArrowFunctionExpression

找到第一项匹配项。它属于 回调:test@252:37 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:find@280:13(n)
```

**输入**

- `n` — `n`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `n.type === 'button' && text(n) === '变化对比'`

**直接调用**：`text`。

<a id="s-281-20-281-66"></a>
### `回调:test@252:37.回调:find@281:20`

[源码 281–281 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L281) · ArrowFunctionExpression

找到第一项匹配项。它属于 回调:test@252:37 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:find@281:20(n)
```

**输入**

- `n` — `n`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `n.props.className === 'cv-inspector-body'`

<a id="s-284-13-284-59"></a>
### `回调:test@252:37.回调:find@284:13`

[源码 284–284 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L284) · ArrowFunctionExpression

找到第一项匹配项。它属于 回调:test@252:37 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:find@284:13(n)
```

**输入**

- `n` — `n`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `n.type === 'button' && text(n) === '全部窗口'`

**直接调用**：`text`。

<a id="s-285-13-285-68"></a>
### `回调:test@252:37.回调:find@285:13`

[源码 285–285 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L285) · ArrowFunctionExpression

找到第一项匹配项。它属于 回调:test@252:37 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:find@285:13(n)
```

**输入**

- `n` — `n`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `n.type === 'button' && n.props.title === '历史与工具结果'`

<a id="s-286-19-286-60"></a>
### `回调:test@252:37.回调:find@286:19`

[源码 286–286 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L286) · ArrowFunctionExpression

找到第一项匹配项。它属于 回调:test@252:37 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:find@286:19(n)
```

**输入**

- `n` — `n`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `n.props.className === 'cv-map-shell'`

<a id="s-287-31-287-68"></a>
### `回调:test@252:37.回调:all(…).filter@287:31`

[源码 287–287 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L287) · ArrowFunctionExpression

筛选保留项。它属于 回调:test@252:37 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:all(…).filter@287:31(n)
```

**输入**

- `n` — `n`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `n.props?.className === 'cv-tile'`

<a id="s-288-30-288-75"></a>
### `回调:test@252:37.回调:find@288:30`

[源码 288–288 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L288) · ArrowFunctionExpression

找到第一项匹配项。它属于 回调:test@252:37 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:find@288:30(n)
```

**输入**

- `n` — `n`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `n.props.className === 'cv-tile-subtitle'`

<a id="s-293-38-322-1"></a>
### `回调:test@293:38`

[源码 293–322 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L293) · ArrowFunctionExpression

验证场景：实际注入页签展示同一完整原文当前段并注明载荷与窗口交付边界。通过本测试中的断言检查结果，而不是把函数正常返回当成正确性证明。

```javascript
async 回调:test@293:38()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`renderer`、`load`、`'d'.repeat`、`r.render`、`find(…).props.onClick`、`find`、`assert.match`、`text`、`assert.doesNotMatch`、`assert.equal`。

<a id="s-295-21-300-3"></a>
### `回调:test@293:38.匿名函数@295`

[源码 295–300 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L295) · ArrowFunctionExpression

在当前声明内提供一个就地转换、排序或延迟动作。它没有独立公开接口，调用条件由包围它的声明决定；具体输入与返回表达式见下方。

```javascript
async 匿名函数@295(address)
```

**输入**

- `address` — `address`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `{ ok: true, json: async () => ({ ok: true, result: { content: '载荷第二段尾部', offset: 7, next_offset: 14, has_more: false, total_chars: 14 } }) }`
- `{ ok: true, json: async () => ({ ok: true, result: { content: '完整载荷第一段', offset: 0, next_offset: 7, has_more: true, total_chars: 14 } }) }`

静态可见返回形状（不含被调方法及展开字段的完整类型）：

- `对象字段：ok、json`

**直接调用**：`URL`、`String`、`Object.fromEntries`、`calls.push`。

<a id="s-298-56-298-176"></a>
### `回调:test@293:38.匿名函数@295.json`

[源码 298–298 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L298) · ArrowFunctionExpression

内部辅助声明 json，服务于本文件上方列出的测试场景。输入、返回和直接调用见下方；没有独立对外权限。

```javascript
async json()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `{ ok: true, result: { content: '载荷第二段尾部', offset: 7, next_offset: 14, has_more: false, total_chars: 14 } }`

<a id="s-299-29-299-147"></a>
### `回调:test@293:38.匿名函数@295.json`

[源码 299–299 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L299) · ArrowFunctionExpression

内部辅助声明 json，服务于本文件上方列出的测试场景。输入、返回和直接调用见下方；没有独立对外权限。

```javascript
async json()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `{ ok: true, result: { content: '完整载荷第一段', offset: 0, next_offset: 7, has_more: true, total_chars: 14 } }`

<a id="s-303-17-303-74"></a>
### `回调:test@293:38.render`

[源码 303–303 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L303) · ArrowFunctionExpression

生成插件注入文本；只有宿主后续请求使用它才影响模型输入。

```javascript
render()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `client.ContextCanvas({ sessionId: 'sess-1', live })`

**直接调用**：`client.ContextCanvas`。

<a id="s-305-13-305-68"></a>
### `回调:test@293:38.回调:find@305:13`

[源码 305–305 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L305) · ArrowFunctionExpression

找到第一项匹配项。它属于 回调:test@293:38 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:find@305:13(n)
```

**输入**

- `n` — `n`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `n.type === 'button' && n.props.title === '历史与工具结果'`

<a id="s-306-13-306-66"></a>
### `回调:test@293:38.回调:find@306:13`

[源码 306–306 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L306) · ArrowFunctionExpression

找到第一项匹配项。它属于 回调:test@293:38 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:find@306:13(n)
```

**输入**

- `n` — `n`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `n.type === 'button' && n.props.title === '请求页 1'`

<a id="s-307-31-307-77"></a>
### `回调:test@293:38.回调:find@307:31`

[源码 307–307 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L307) · ArrowFunctionExpression

找到第一项匹配项。它属于 回调:test@293:38 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:find@307:31(n)
```

**输入**

- `n` — `n`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `n.props.className === 'cv-inspector-body'`

<a id="s-308-13-308-59"></a>
### `回调:test@293:38.回调:find@308:13`

[源码 308–308 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L308) · ArrowFunctionExpression

找到第一项匹配项。它属于 回调:test@293:38 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:find@308:13(n)
```

**输入**

- `n` — `n`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `n.type === 'button' && text(n) === '实际注入'`

**直接调用**：`text`。

<a id="s-309-24-309-70"></a>
### `回调:test@293:38.回调:find@309:24`

[源码 309–309 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L309) · ArrowFunctionExpression

找到第一项匹配项。它属于 回调:test@293:38 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:find@309:24(n)
```

**输入**

- `n` — `n`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `n.props.className === 'cv-inspector-body'`

<a id="s-315-13-315-58"></a>
### `回调:test@293:38.回调:find@315:13`

[源码 315–315 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L315) · ArrowFunctionExpression

找到第一项匹配项。它属于 回调:test@293:38 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:find@315:13(n)
```

**输入**

- `n` — `n`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `n.type === 'button' && text(n) === '下一段'`

**直接调用**：`text`。

<a id="s-318-20-318-66"></a>
### `回调:test@293:38.回调:find@318:20`

[源码 318–318 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L318) · ArrowFunctionExpression

找到第一项匹配项。它属于 回调:test@293:38 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:find@318:20(n)
```

**输入**

- `n` — `n`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `n.props.className === 'cv-inspector-body'`

<a id="s-324-34-347-1"></a>
### `回调:test@324:34`

[源码 324–347 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L324) · ArrowFunctionExpression

验证场景：实际请求变化对比同哈希直接说明一致，不读取基准原文。通过本测试中的断言检查结果，而不是把函数正常返回当成正确性证明。

```javascript
async 回调:test@324:34()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`renderer`、`load`、`'e'.repeat`、`r.render`、`find(…).props.onClick`、`find`、`assert.match`、`text`、`assert.equal`、`calls.every`。

<a id="s-326-21-330-3"></a>
### `回调:test@324:34.匿名函数@326`

[源码 326–330 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L326) · ArrowFunctionExpression

在当前声明内提供一个就地转换、排序或延迟动作。它没有独立公开接口，调用条件由包围它的声明决定；具体输入与返回表达式见下方。

```javascript
async 匿名函数@326(address)
```

**输入**

- `address` — `address`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `{ ok: true, json: async () => ({ ok: true, result: { content: '同哈希原文内容', offset: 0, next_offset: 7, has_more: false, total_chars: 7 } }) }`

静态可见返回形状（不含被调方法及展开字段的完整类型）：

- `对象字段：ok、json`

**直接调用**：`URL`、`String`、`Object.fromEntries`、`calls.push`。

<a id="s-329-29-329-147"></a>
### `回调:test@324:34.匿名函数@326.json`

[源码 329–329 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L329) · ArrowFunctionExpression

内部辅助声明 json，服务于本文件上方列出的测试场景。输入、返回和直接调用见下方；没有独立对外权限。

```javascript
async json()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `{ ok: true, result: { content: '同哈希原文内容', offset: 0, next_offset: 7, has_more: false, total_chars: 7 } }`

<a id="s-336-17-336-74"></a>
### `回调:test@324:34.render`

[源码 336–336 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L336) · ArrowFunctionExpression

生成插件注入文本；只有宿主后续请求使用它才影响模型输入。

```javascript
render()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `client.ContextCanvas({ sessionId: 'sess-1', live })`

**直接调用**：`client.ContextCanvas`。

<a id="s-338-13-338-68"></a>
### `回调:test@324:34.回调:find@338:13`

[源码 338–338 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L338) · ArrowFunctionExpression

找到第一项匹配项。它属于 回调:test@324:34 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:find@338:13(n)
```

**输入**

- `n` — `n`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `n.type === 'button' && n.props.title === '历史与工具结果'`

<a id="s-339-13-339-66"></a>
### `回调:test@324:34.回调:find@339:13`

[源码 339–339 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L339) · ArrowFunctionExpression

找到第一项匹配项。它属于 回调:test@324:34 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:find@339:13(n)
```

**输入**

- `n` — `n`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `n.type === 'button' && n.props.title === '请求页 1'`

<a id="s-340-13-340-59"></a>
### `回调:test@324:34.回调:find@340:13`

[源码 340–340 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L340) · ArrowFunctionExpression

找到第一项匹配项。它属于 回调:test@324:34 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:find@340:13(n)
```

**输入**

- `n` — `n`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `n.type === 'button' && text(n) === '变化对比'`

**直接调用**：`text`。

<a id="s-341-26-341-72"></a>
### `回调:test@324:34.回调:find@341:26`

[源码 341–341 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L341) · ArrowFunctionExpression

找到第一项匹配项。它属于 回调:test@324:34 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:find@341:26(n)
```

**输入**

- `n` — `n`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `n.props.className === 'cv-inspector-body'`

<a id="s-346-27-346-55"></a>
### `回调:test@324:34.回调:calls.every@346:27`

[源码 346–346 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L346) · ArrowFunctionExpression

判断是否全部满足条件。它属于 回调:test@324:34 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:calls.every@346:27(c)
```

**输入**

- `c` — `c`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `c.capture === 'cap-new'`

<a id="s-349-49-385-1"></a>
### `回调:test@349:49`

[源码 349–385 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L349) · ArrowFunctionExpression

验证场景：实际请求变化对比全量读取两侧原文并输出 pretty-print 简单前后缀差异。通过本测试中的断言检查结果，而不是把函数正常返回当成正确性证明。

```javascript
async 回调:test@349:49()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`renderer`、`load`、`JSON.stringify`、`'a'.repeat`、`'b'.repeat`、`r.render`、`find(…).props.onClick`、`find`、`text`、`assert.match`、`assert.doesNotMatch`、`assert.ok`、`calls.some`。

<a id="s-353-18-356-3"></a>
### `回调:test@349:49.segment`

[源码 353–356 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L353) · ArrowFunctionExpression

内部辅助声明 segment，服务于本文件上方列出的测试场景。输入、返回和直接调用见下方；没有独立对外权限。

```javascript
segment(textValue, offset)
```

**输入**

- `textValue` — `textValue`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。
- `offset` — `offset`：分页起点；文本按 Unicode 码点，列表按条目，UI 历史预览有独立口径。

**返回路径（源码直接表达式）**

- `{ content: points.slice(offset, end).join(''), offset, next_offset: end, total_chars: points.length, has_more: end < points.length }`

静态可见返回形状（不含被调方法及展开字段的完整类型）：

- `对象字段：content、offset、next_offset、total_chars、has_more`

**直接调用**：`Array.from`、`Math.min`、`points.slice(…).join`、`points.slice`。

<a id="s-357-21-363-3"></a>
### `回调:test@349:49.匿名函数@357`

[源码 357–363 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L357) · ArrowFunctionExpression

在当前声明内提供一个就地转换、排序或延迟动作。它没有独立公开接口，调用条件由包围它的声明决定；具体输入与返回表达式见下方。

```javascript
async 匿名函数@357(address)
```

**输入**

- `address` — `address`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `{ ok: true, json: async () => ({ ok: true, result }) }`

静态可见返回形状（不含被调方法及展开字段的完整类型）：

- `对象字段：ok、json`

**直接调用**：`URL`、`String`、`Object.fromEntries`、`calls.push`、`segment`、`Number`、`'b'.repeat`、`'a'.repeat`。

<a id="s-362-29-362-63"></a>
### `回调:test@349:49.匿名函数@357.json`

[源码 362–362 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L362) · ArrowFunctionExpression

内部辅助声明 json，服务于本文件上方列出的测试场景。输入、返回和直接调用见下方；没有独立对外权限。

```javascript
async json()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `{ ok: true, result }`

<a id="s-369-17-369-74"></a>
### `回调:test@349:49.render`

[源码 369–369 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L369) · ArrowFunctionExpression

生成插件注入文本；只有宿主后续请求使用它才影响模型输入。

```javascript
render()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `client.ContextCanvas({ sessionId: 'sess-1', live })`

**直接调用**：`client.ContextCanvas`。

<a id="s-371-13-371-68"></a>
### `回调:test@349:49.回调:find@371:13`

[源码 371–371 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L371) · ArrowFunctionExpression

找到第一项匹配项。它属于 回调:test@349:49 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:find@371:13(n)
```

**输入**

- `n` — `n`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `n.type === 'button' && n.props.title === '历史与工具结果'`

<a id="s-372-13-372-66"></a>
### `回调:test@349:49.回调:find@372:13`

[源码 372–372 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L372) · ArrowFunctionExpression

找到第一项匹配项。它属于 回调:test@349:49 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:find@372:13(n)
```

**输入**

- `n` — `n`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `n.type === 'button' && n.props.title === '请求页 1'`

<a id="s-373-13-373-59"></a>
### `回调:test@349:49.回调:find@373:13`

[源码 373–373 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L373) · ArrowFunctionExpression

找到第一项匹配项。它属于 回调:test@349:49 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:find@373:13(n)
```

**输入**

- `n` — `n`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `n.type === 'button' && text(n) === '变化对比'`

**直接调用**：`text`。

<a id="s-374-26-374-72"></a>
### `回调:test@349:49.回调:find@374:26`

[源码 374–374 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L374) · ArrowFunctionExpression

找到第一项匹配项。它属于 回调:test@349:49 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:find@374:26(n)
```

**输入**

- `n` — `n`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `n.props.className === 'cv-inspector-body'`

<a id="s-382-23-382-72"></a>
### `回调:test@349:49.回调:calls.some@382:23`

[源码 382–382 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L382) · ArrowFunctionExpression

判断是否至少一项满足条件。它属于 回调:test@349:49 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:calls.some@382:23(c)
```

**输入**

- `c` — `c`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `c.capture === 'cap-base' && c.offset === '0'`

<a id="s-383-23-383-72"></a>
### `回调:test@349:49.回调:calls.some@383:23`

[源码 383–383 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L383) · ArrowFunctionExpression

判断是否至少一项满足条件。它属于 回调:test@349:49 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:calls.some@383:23(c)
```

**输入**

- `c` — `c`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `c.capture === 'cap-base' && c.offset !== '0'`

<a id="s-384-23-384-71"></a>
### `回调:test@349:49.回调:calls.some@384:23`

[源码 384–384 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L384) · ArrowFunctionExpression

判断是否至少一项满足条件。它属于 回调:test@349:49 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:calls.some@384:23(c)
```

**输入**

- `c` — `c`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `c.capture === 'cap-new' && c.offset !== '0'`

<a id="s-387-29-409-1"></a>
### `回调:test@387:29`

[源码 387–409 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L387) · ArrowFunctionExpression

验证场景：实际请求变化对比在基准无此页时标为新收入。通过本测试中的断言检查结果，而不是把函数正常返回当成正确性证明。

```javascript
async 回调:test@387:29()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`renderer`、`load`、`'a'.repeat`、`'z'.repeat`、`r.render`、`find(…).props.onClick`、`find`、`assert.match`、`text`、`assert.equal`、`calls.every`。

<a id="s-389-21-393-3"></a>
### `回调:test@387:29.匿名函数@389`

[源码 389–393 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L389) · ArrowFunctionExpression

在当前声明内提供一个就地转换、排序或延迟动作。它没有独立公开接口，调用条件由包围它的声明决定；具体输入与返回表达式见下方。

```javascript
async 匿名函数@389(address)
```

**输入**

- `address` — `address`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `{ ok: true, json: async () => ({ ok: true, result: { content: '新增页面原文', offset: 0, next_offset: 6, has_more: false, total_chars: 6 } }) }`

静态可见返回形状（不含被调方法及展开字段的完整类型）：

- `对象字段：ok、json`

**直接调用**：`URL`、`String`、`Object.fromEntries`、`calls.push`。

<a id="s-392-29-392-146"></a>
### `回调:test@387:29.匿名函数@389.json`

[源码 392–392 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L392) · ArrowFunctionExpression

内部辅助声明 json，服务于本文件上方列出的测试场景。输入、返回和直接调用见下方；没有独立对外权限。

```javascript
async json()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `{ ok: true, result: { content: '新增页面原文', offset: 0, next_offset: 6, has_more: false, total_chars: 6 } }`

<a id="s-400-17-400-74"></a>
### `回调:test@387:29.render`

[源码 400–400 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L400) · ArrowFunctionExpression

生成插件注入文本；只有宿主后续请求使用它才影响模型输入。

```javascript
render()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `client.ContextCanvas({ sessionId: 'sess-1', live })`

**直接调用**：`client.ContextCanvas`。

<a id="s-402-13-402-68"></a>
### `回调:test@387:29.回调:find@402:13`

[源码 402–402 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L402) · ArrowFunctionExpression

找到第一项匹配项。它属于 回调:test@387:29 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:find@402:13(n)
```

**输入**

- `n` — `n`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `n.type === 'button' && n.props.title === '历史与工具结果'`

<a id="s-403-13-403-66"></a>
### `回调:test@387:29.回调:find@403:13`

[源码 403–403 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L403) · ArrowFunctionExpression

找到第一项匹配项。它属于 回调:test@387:29 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:find@403:13(n)
```

**输入**

- `n` — `n`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `n.type === 'button' && n.props.title === '请求页 1'`

<a id="s-404-13-404-59"></a>
### `回调:test@387:29.回调:find@404:13`

[源码 404–404 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L404) · ArrowFunctionExpression

找到第一项匹配项。它属于 回调:test@387:29 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:find@404:13(n)
```

**输入**

- `n` — `n`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `n.type === 'button' && text(n) === '变化对比'`

**直接调用**：`text`。

<a id="s-405-26-405-72"></a>
### `回调:test@387:29.回调:find@405:26`

[源码 405–405 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L405) · ArrowFunctionExpression

找到第一项匹配项。它属于 回调:test@387:29 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:find@405:26(n)
```

**输入**

- `n` — `n`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `n.props.className === 'cv-inspector-body'`

<a id="s-408-27-408-56"></a>
### `回调:test@387:29.回调:calls.every@408:27`

[源码 408–408 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L408) · ArrowFunctionExpression

判断是否全部满足条件。它属于 回调:test@387:29 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:calls.every@408:27(c)
```

**输入**

- `c` — `c`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `c.capture !== 'cap-base'`

<a id="s-411-27-429-1"></a>
### `回调:test@411:27`

[源码 411–429 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L411) · ArrowFunctionExpression

验证场景：实际请求变化对比无基准时明确说明原因。通过本测试中的断言检查结果，而不是把函数正常返回当成正确性证明。

```javascript
async 回调:test@411:27()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`renderer`、`load`、`'a'.repeat`、`r.render`、`find(…).props.onClick`、`find`、`assert.match`、`text`、`assert.equal`。

<a id="s-413-21-416-3"></a>
### `回调:test@411:27.匿名函数@413`

[源码 413–416 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L413) · ArrowFunctionExpression

在当前声明内提供一个就地转换、排序或延迟动作。它没有独立公开接口，调用条件由包围它的声明决定；具体输入与返回表达式见下方。

```javascript
async 匿名函数@413(address)
```

**输入**

- `address` — `address`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `{ ok: true, json: async () => ({ ok: true, result: { content: '当前原文', offset: 0, next_offset: 4, has_more: false, total_chars: 4 } }) }`

静态可见返回形状（不含被调方法及展开字段的完整类型）：

- `对象字段：ok、json`

**直接调用**：`calls.push`、`String`。

<a id="s-415-29-415-144"></a>
### `回调:test@411:27.匿名函数@413.json`

[源码 415–415 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L415) · ArrowFunctionExpression

内部辅助声明 json，服务于本文件上方列出的测试场景。输入、返回和直接调用见下方；没有独立对外权限。

```javascript
async json()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `{ ok: true, result: { content: '当前原文', offset: 0, next_offset: 4, has_more: false, total_chars: 4 } }`

<a id="s-419-17-419-74"></a>
### `回调:test@411:27.render`

[源码 419–419 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L419) · ArrowFunctionExpression

生成插件注入文本；只有宿主后续请求使用它才影响模型输入。

```javascript
render()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `client.ContextCanvas({ sessionId: 'sess-1', live })`

**直接调用**：`client.ContextCanvas`。

<a id="s-421-13-421-68"></a>
### `回调:test@411:27.回调:find@421:13`

[源码 421–421 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L421) · ArrowFunctionExpression

找到第一项匹配项。它属于 回调:test@411:27 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:find@421:13(n)
```

**输入**

- `n` — `n`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `n.type === 'button' && n.props.title === '历史与工具结果'`

<a id="s-422-13-422-66"></a>
### `回调:test@411:27.回调:find@422:13`

[源码 422–422 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L422) · ArrowFunctionExpression

找到第一项匹配项。它属于 回调:test@411:27 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:find@422:13(n)
```

**输入**

- `n` — `n`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `n.type === 'button' && n.props.title === '请求页 1'`

<a id="s-423-13-423-59"></a>
### `回调:test@411:27.回调:find@423:13`

[源码 423–423 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L423) · ArrowFunctionExpression

找到第一项匹配项。它属于 回调:test@411:27 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:find@423:13(n)
```

**输入**

- `n` — `n`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `n.type === 'button' && text(n) === '变化对比'`

**直接调用**：`text`。

<a id="s-424-26-424-72"></a>
### `回调:test@411:27.回调:find@424:26`

[源码 424–424 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L424) · ArrowFunctionExpression

找到第一项匹配项。它属于 回调:test@411:27 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:find@424:26(n)
```

**输入**

- `n` — `n`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `n.props.className === 'cv-inspector-body'`

<a id="s-431-30-453-1"></a>
### `回调:test@431:30`

[源码 431–453 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L431) · ArrowFunctionExpression

验证场景：实际请求变化对比在原文不可用时明确说明原因。通过本测试中的断言检查结果，而不是把函数正常返回当成正确性证明。

```javascript
async 回调:test@431:30()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`renderer`、`load`、`'a'.repeat`、`'b'.repeat`、`r.render`、`find(…).props.onClick`、`find`、`assert.match`、`text`、`assert.equal`、`calls.every`。

<a id="s-433-21-437-3"></a>
### `回调:test@431:30.匿名函数@433`

[源码 433–437 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L433) · ArrowFunctionExpression

在当前声明内提供一个就地转换、排序或延迟动作。它没有独立公开接口，调用条件由包围它的声明决定；具体输入与返回表达式见下方。

```javascript
async 匿名函数@433(address)
```

**输入**

- `address` — `address`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `{ ok: true, json: async () => ({ ok: true, result: { content: '当前捕获原文', offset: 0, next_offset: 6, has_more: false, total_chars: 6 } }) }`

静态可见返回形状（不含被调方法及展开字段的完整类型）：

- `对象字段：ok、json`

**直接调用**：`URL`、`String`、`Object.fromEntries`、`calls.push`。

<a id="s-436-29-436-146"></a>
### `回调:test@431:30.匿名函数@433.json`

[源码 436–436 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L436) · ArrowFunctionExpression

内部辅助声明 json，服务于本文件上方列出的测试场景。输入、返回和直接调用见下方；没有独立对外权限。

```javascript
async json()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `{ ok: true, result: { content: '当前捕获原文', offset: 0, next_offset: 6, has_more: false, total_chars: 6 } }`

<a id="s-443-17-443-74"></a>
### `回调:test@431:30.render`

[源码 443–443 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L443) · ArrowFunctionExpression

生成插件注入文本；只有宿主后续请求使用它才影响模型输入。

```javascript
render()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `client.ContextCanvas({ sessionId: 'sess-1', live })`

**直接调用**：`client.ContextCanvas`。

<a id="s-445-13-445-68"></a>
### `回调:test@431:30.回调:find@445:13`

[源码 445–445 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L445) · ArrowFunctionExpression

找到第一项匹配项。它属于 回调:test@431:30 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:find@445:13(n)
```

**输入**

- `n` — `n`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `n.type === 'button' && n.props.title === '历史与工具结果'`

<a id="s-446-13-446-66"></a>
### `回调:test@431:30.回调:find@446:13`

[源码 446–446 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L446) · ArrowFunctionExpression

找到第一项匹配项。它属于 回调:test@431:30 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:find@446:13(n)
```

**输入**

- `n` — `n`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `n.type === 'button' && n.props.title === '请求页 1'`

<a id="s-447-13-447-59"></a>
### `回调:test@431:30.回调:find@447:13`

[源码 447–447 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L447) · ArrowFunctionExpression

找到第一项匹配项。它属于 回调:test@431:30 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:find@447:13(n)
```

**输入**

- `n` — `n`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `n.type === 'button' && text(n) === '变化对比'`

**直接调用**：`text`。

<a id="s-448-26-448-72"></a>
### `回调:test@431:30.回调:find@448:26`

[源码 448–448 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L448) · ArrowFunctionExpression

找到第一项匹配项。它属于 回调:test@431:30 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:find@448:26(n)
```

**输入**

- `n` — `n`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `n.props.className === 'cv-inspector-body'`

<a id="s-452-27-452-56"></a>
### `回调:test@431:30.回调:calls.every@452:27`

[源码 452–452 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L452) · ArrowFunctionExpression

判断是否全部满足条件。它属于 回调:test@431:30 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:calls.every@452:27(c)
```

**输入**

- `c` — `c`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `c.capture !== 'cap-base'`

<a id="s-455-33-477-1"></a>
### `回调:test@455:33`

[源码 455–477 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L455) · ArrowFunctionExpression

验证场景：实际请求变化对比读取基准原文失败时明确说明不可用。通过本测试中的断言检查结果，而不是把函数正常返回当成正确性证明。

```javascript
async 回调:test@455:33()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`renderer`、`load`、`'a'.repeat`、`'b'.repeat`、`r.render`、`find(…).props.onClick`、`find`、`assert.match`、`text`、`assert.ok`、`calls.some`。

<a id="s-457-21-462-3"></a>
### `回调:test@455:33.匿名函数@457`

[源码 457–462 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L457) · ArrowFunctionExpression

在当前声明内提供一个就地转换、排序或延迟动作。它没有独立公开接口，调用条件由包围它的声明决定；具体输入与返回表达式见下方。

```javascript
async 匿名函数@457(address)
```

**输入**

- `address` — `address`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `{ ok: true, json: async () => ({ ok: true, result: { content: '当前捕获原文', offset: 0, next_offset: 6, has_more: false, total_chars: 6 } }) }`

静态可见返回形状（不含被调方法及展开字段的完整类型）：

- `对象字段：ok、json`

**当前声明直接抛出的异常**（被调方法还可能向上传播异常）

- `new Error('baseline snapshot gone')`

**直接调用**：`URL`、`String`、`Object.fromEntries`、`calls.push`、`Error`。

<a id="s-461-29-461-146"></a>
### `回调:test@455:33.匿名函数@457.json`

[源码 461–461 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L461) · ArrowFunctionExpression

内部辅助声明 json，服务于本文件上方列出的测试场景。输入、返回和直接调用见下方；没有独立对外权限。

```javascript
async json()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `{ ok: true, result: { content: '当前捕获原文', offset: 0, next_offset: 6, has_more: false, total_chars: 6 } }`

<a id="s-468-17-468-74"></a>
### `回调:test@455:33.render`

[源码 468–468 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L468) · ArrowFunctionExpression

生成插件注入文本；只有宿主后续请求使用它才影响模型输入。

```javascript
render()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `client.ContextCanvas({ sessionId: 'sess-1', live })`

**直接调用**：`client.ContextCanvas`。

<a id="s-470-13-470-68"></a>
### `回调:test@455:33.回调:find@470:13`

[源码 470–470 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L470) · ArrowFunctionExpression

找到第一项匹配项。它属于 回调:test@455:33 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:find@470:13(n)
```

**输入**

- `n` — `n`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `n.type === 'button' && n.props.title === '历史与工具结果'`

<a id="s-471-13-471-66"></a>
### `回调:test@455:33.回调:find@471:13`

[源码 471–471 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L471) · ArrowFunctionExpression

找到第一项匹配项。它属于 回调:test@455:33 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:find@471:13(n)
```

**输入**

- `n` — `n`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `n.type === 'button' && n.props.title === '请求页 1'`

<a id="s-472-13-472-59"></a>
### `回调:test@455:33.回调:find@472:13`

[源码 472–472 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L472) · ArrowFunctionExpression

找到第一项匹配项。它属于 回调:test@455:33 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:find@472:13(n)
```

**输入**

- `n` — `n`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `n.type === 'button' && text(n) === '变化对比'`

**直接调用**：`text`。

<a id="s-473-26-473-72"></a>
### `回调:test@455:33.回调:find@473:26`

[源码 473–473 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L473) · ArrowFunctionExpression

找到第一项匹配项。它属于 回调:test@455:33 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:find@473:26(n)
```

**输入**

- `n` — `n`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `n.props.className === 'cv-inspector-body'`

<a id="s-476-23-476-52"></a>
### `回调:test@455:33.回调:calls.some@476:23`

[源码 476–476 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L476) · ArrowFunctionExpression

判断是否至少一项满足条件。它属于 回调:test@455:33 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:calls.some@476:23(c)
```

**输入**

- `c` — `c`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `c.capture === 'cap-base'`

<a id="s-479-31-504-1"></a>
### `回调:test@479:31`

[源码 479–504 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L479) · ArrowFunctionExpression

验证场景：实际请求变化对比对超长差异有界展示并标注截断。通过本测试中的断言检查结果，而不是把函数正常返回当成正确性证明。

```javascript
async 回调:test@479:31()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`renderer`、`load`、`make`、`'a'.repeat`、`'b'.repeat`、`r.render`、`find(…).props.onClick`、`find`、`assert.match`、`text`、`all(…).filter`、`all`、`assert.ok`。

<a id="s-481-15-481-133"></a>
### `回调:test@479:31.make`

[源码 481–481 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L481) · ArrowFunctionExpression

组装当前模块的有界响应或固定证据对象。

```javascript
make(tag)
```

**输入**

- `tag` — `tag`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `JSON.stringify(Object.fromEntries(Array.from({ length: 260 }, (_, index) => ['k' + index, tag + '-' + index])))`

**直接调用**：`JSON.stringify`、`Object.fromEntries`、`Array.from`。

<a id="s-481-84-481-130"></a>
### `回调:test@479:31.make.回调:Array.from@481:84`

[源码 481–481 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L481) · ArrowFunctionExpression

执行 Array.from 在此位置委托的工作。它属于 回调:test@479:31.make 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:Array.from@481:84(_, index)
```

**输入**

- `_` — `_`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。
- `index` — `index`：当前列表元素下标。

**返回路径（源码直接表达式）**

- `['k' + index, tag + '-' + index]`

<a id="s-483-21-488-3"></a>
### `回调:test@479:31.匿名函数@483`

[源码 483–488 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L483) · ArrowFunctionExpression

在当前声明内提供一个就地转换、排序或延迟动作。它没有独立公开接口，调用条件由包围它的声明决定；具体输入与返回表达式见下方。

```javascript
async 匿名函数@483(address)
```

**输入**

- `address` — `address`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `{ ok: true, json: async () => ({ ok: true, result: { content, offset: 0, next_offset: content.length, has_more: false, total_chars: content.length } }) }`

静态可见返回形状（不含被调方法及展开字段的完整类型）：

- `对象字段：ok、json`

**直接调用**：`URL`、`String`、`Object.fromEntries`。

<a id="s-487-29-487-162"></a>
### `回调:test@479:31.匿名函数@483.json`

[源码 487–487 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L487) · ArrowFunctionExpression

内部辅助声明 json，服务于本文件上方列出的测试场景。输入、返回和直接调用见下方；没有独立对外权限。

```javascript
async json()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `{ ok: true, result: { content, offset: 0, next_offset: content.length, has_more: false, total_chars: content.length } }`

<a id="s-494-17-494-74"></a>
### `回调:test@479:31.render`

[源码 494–494 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L494) · ArrowFunctionExpression

生成插件注入文本；只有宿主后续请求使用它才影响模型输入。

```javascript
render()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `client.ContextCanvas({ sessionId: 'sess-1', live })`

**直接调用**：`client.ContextCanvas`。

<a id="s-496-13-496-68"></a>
### `回调:test@479:31.回调:find@496:13`

[源码 496–496 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L496) · ArrowFunctionExpression

找到第一项匹配项。它属于 回调:test@479:31 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:find@496:13(n)
```

**输入**

- `n` — `n`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `n.type === 'button' && n.props.title === '历史与工具结果'`

<a id="s-497-13-497-66"></a>
### `回调:test@479:31.回调:find@497:13`

[源码 497–497 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L497) · ArrowFunctionExpression

找到第一项匹配项。它属于 回调:test@479:31 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:find@497:13(n)
```

**输入**

- `n` — `n`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `n.type === 'button' && n.props.title === '请求页 1'`

<a id="s-498-13-498-59"></a>
### `回调:test@479:31.回调:find@498:13`

[源码 498–498 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L498) · ArrowFunctionExpression

找到第一项匹配项。它属于 回调:test@479:31 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:find@498:13(n)
```

**输入**

- `n` — `n`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `n.type === 'button' && text(n) === '变化对比'`

**直接调用**：`text`。

<a id="s-499-26-499-72"></a>
### `回调:test@479:31.回调:find@499:26`

[源码 499–499 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L499) · ArrowFunctionExpression

找到第一项匹配项。它属于 回调:test@479:31 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:find@499:26(n)
```

**输入**

- `n` — `n`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `n.props.className === 'cv-inspector-body'`

<a id="s-501-33-501-134"></a>
### `回调:test@479:31.回调:all(…).filter@501:33`

[源码 501–501 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/tests/client.test.mjs#L501) · ArrowFunctionExpression

筛选保留项。它属于 回调:test@479:31 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:all(…).filter@501:33(n)
```

**输入**

- `n` — `n`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `typeof n?.props?.className === 'string' && n.props.className.split(' ').includes('cv-diff-line')`

**直接调用**：`n.props.className.split(…).includes`、`n.props.className.split`。
