# `lib/client.js`

> 本页由源码结构与人工中文说明组合生成；修改说明请编辑 scripts/document-notes.mjs，再运行 npm run docs:build。

[全部目录](../../README.md) · [方法总索引](../../SYMBOLS.md) · [固定版本源码](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js)

## 这个文件解决什么问题

由 client/index.js 构建出的浏览器脚本。以下方法为打包后的实际声明，业务解释对应 client/ 原文件；应修改源文件并运行 build:client，不能手改产物。

这是构建产物，声明可能经过重命名；业务修改请回到 client/ 对应源码。

## 依赖与阅读顺序

没有静态 import 声明，或此文件是配置/文档/图片。

## 声明与方法

本文件共 237 个声明。签名保留默认值；返回和异常是静态提取的直接路径，不是运行时类型推断。异步函数返回 Promise，生成器的 yield 不等于普通返回；类的继承方法请沿继承关系阅读。

- [`回调:IIFE@2:1`](client.js.md#s-2-1-1178-1)（2 行）
- [`回调:IIFE@2:1.createDashboard`](client.js.md#s-4-2-64-3)（4 行）
- [`回调:IIFE@2:1.createDashboard.Dashboard`](client.js.md#s-5-11-63-5)（5 行）
- [`回调:IIFE@2:1.createDashboard.Dashboard.回调:[["activity", "变化记录"], ["actions", "调度操作"], ["evidence", "来源恢复"], ["memory", "活动.map@25:203`](client.js.md#s-25-203-25-352)（25 行）
- [`回调:IIFE@2:1.createDashboard.Dashboard.回调:[["activity", "变化记录"], ["actions", "调度操作"], ["evidence", "来源恢复"], ["memory", "活动.map@25:203.onClick`](client.js.md#s-25-318-25-342)（25 行）
- [`回调:IIFE@2:1.createDashboard.Dashboard.回调:[["宿主状态", model.session_bridge], ["调度遥测", model.workbench?.control], ["请求准入", mo.map@26:534`](client.js.md#s-26-534-26-613)（26 行）
- [`回调:IIFE@2:1.createDashboard.Dashboard.回调:groups.map@44:26`](client.js.md#s-44-26-56-80)（44 行）
- [`回调:IIFE@2:1.createDashboard.Dashboard.回调:groups.map@44:26.onClick`](client.js.md#s-48-23-48-43)（48 行）
- [`回调:IIFE@2:1.createDashboard.Dashboard.回调:groups.map@44:26.onKeyDown`](client.js.md#s-49-25-55-15)（49 行）
- [`回调:IIFE@2:1.renderCanvas`](client.js.md#s-67-2-246-3)（67 行）
- [`回调:IIFE@2:1.renderCanvas.form`](client.js.md#s-69-17-69-65)（69 行）
- [`回调:IIFE@2:1.renderCanvas.回调:v.layoutTiles(…).map@70:45`](client.js.md#s-70-45-94-5)（70 行）
- [`回调:IIFE@2:1.renderCanvas.回调:v.layoutTiles(…).map@70:45.onClick`](client.js.md#s-82-19-82-39)（82 行）
- [`回调:IIFE@2:1.renderCanvas.回调:[["all", "全部"], ["plugin", "工作页"], ["history", "历史来源"], ["resource", "项目资源"]].map@98:165`](client.js.md#s-98-165-103-52)（98 行）
- [`回调:IIFE@2:1.renderCanvas.回调:[["all", "全部"], ["plugin", "工作页"], ["history", "历史来源"], ["resource", "项目资源"]].map@98:165.回调:button@98:196`](client.js.md#s-98-196-103-5)（98 行）
- [`回调:IIFE@2:1.renderCanvas.回调:v.items.map@104:81`](client.js.md#s-104-81-104-109)（104 行）
- [`回调:IIFE@2:1.renderCanvas.回调:v.root ? v.items.map((p2) => [p2.title, p2.color]) : [["原文", v.colors.raw], ["引用.map@104:273`](client.js.md#s-104-273-104-364)（104 行）
- [`回调:IIFE@2:1.renderCanvas.回调:button@129:23`](client.js.md#s-129-23-133-9)（129 行）
- [`回调:IIFE@2:1.renderCanvas.回调:v.fallbackCategories.find@134:81`](client.js.md#s-134-81-134-109)（134 行）
- [`回调:IIFE@2:1.renderCanvas.回调:button@139:148`](client.js.md#s-139-148-139-180)（139 行）
- [`回调:IIFE@2:1.renderCanvas.回调:v.items.map@140:75`](client.js.md#s-140-75-145-7)（140 行）
- [`回调:IIFE@2:1.renderCanvas.回调:v.items.map@140:75.onClick`](client.js.md#s-142-110-142-130)（142 行）
- [`回调:IIFE@2:1.renderCanvas.回调:button@150:22`](client.js.md#s-150-22-150-66)（150 行）
- [`回调:IIFE@2:1.renderCanvas.回调:button@151:22`](client.js.md#s-151-22-151-53)（151 行）
- [`回调:IIFE@2:1.renderCanvas.changeRef`](client.js.md#s-154-22-159-5)（154 行）
- [`回调:IIFE@2:1.renderCanvas.回调:button@163:58`](client.js.md#s-163-58-163-79)（163 行）
- [`回调:IIFE@2:1.renderCanvas.回调:v.versions.items.map@164:160`](client.js.md#s-164-160-164-230)（164 行）
- [`回调:IIFE@2:1.renderCanvas.回调:v.versions.items.map@164:160.回调:button@164:187`](client.js.md#s-164-187-164-211)（164 行）
- [`回调:IIFE@2:1.renderCanvas.回调:p.representations ?? [].map@165:76`](client.js.md#s-165-76-165-145)（165 行）
- [`回调:IIFE@2:1.renderCanvas.回调:p.representations ?? [].map@165:76.回调:button@165:104`](client.js.md#s-165-104-165-127)（165 行）
- [`回调:IIFE@2:1.renderCanvas.回调:IIFE@167:53`](client.js.md#s-167-53-172-5)（167 行）
- [`回调:IIFE@2:1.renderCanvas.回调:d.lines ?? [].map@187:111`](client.js.md#s-187-111-187-304)（187 行）
- [`回调:IIFE@2:1.renderCanvas.回调:[["body", "原文"], ["injected", "实际注入"], ["diff", "变化对比"]].map@199:149`](client.js.md#s-199-149-199-268)（199 行）
- [`回调:IIFE@2:1.renderCanvas.回调:[["body", "原文"], ["injected", "实际注入"], ["diff", "变化对比"]].map@199:149.回调:button@199:180`](client.js.md#s-199-180-199-204)（199 行）
- [`回调:IIFE@2:1.renderCanvas.回调:button@206:22`](client.js.md#s-206-22-209-9)（206 行）
- [`回调:IIFE@2:1.renderCanvas.回调:button@210:22`](client.js.md#s-210-22-213-9)（210 行）
- [`回调:IIFE@2:1.renderCanvas.回调:[ ["来源", v.sourceName(p)], ["占用", p.unit === "tokens" ? ˋ${p.bytes} tokens（估算）ˋ .map@220:12`](client.js.md#s-220-12-220-101)（220 行）
- [`回调:IIFE@2:1.renderCanvas.onClose`](client.js.md#s-226-149-226-173)（226 行）
- [`回调:IIFE@2:1.renderCanvas.onKeyDown`](client.js.md#s-226-186-228-7)（226 行）
- [`回调:IIFE@2:1.renderCanvas.回调:button@229:106`](client.js.md#s-229-106-229-130)（229 行）
- [`回调:IIFE@2:1.renderCanvas.回调:[["actual", "实际上下文"], ["virtual", "虚拟上下文"]].map@235:137`](client.js.md#s-235-137-241-66)（235 行）
- [`回调:IIFE@2:1.renderCanvas.回调:[["actual", "实际上下文"], ["virtual", "虚拟上下文"]].map@235:137.回调:button@235:168`](client.js.md#s-235-168-241-7)（235 行）
- [`回调:IIFE@2:1.renderCanvas.回调:button@242:117`](client.js.md#s-242-117-242-246)（242 行）
- [`回调:IIFE@2:1.renderCanvas.回调:button@242:117.回调:v.all.map@242:209`](client.js.md#s-242-209-242-241)（242 行）
- [`回调:IIFE@2:1.renderCanvas.回调:button@242:313`](client.js.md#s-242-313-242-345)（242 行）
- [`回调:IIFE@2:1.layoutTiles`](client.js.md#s-249-2-273-3)（249 行）
- [`回调:IIFE@2:1.layoutTiles.回调:items.filter@251:30`](client.js.md#s-251-30-251-85)（251 行）
- [`回调:IIFE@2:1.layoutTiles.回调:items.filter(…).map@251:91`](client.js.md#s-251-91-251-125)（251 行）
- [`回调:IIFE@2:1.layoutTiles.回调:items.filter(…).map(…).sort@251:132`](client.js.md#s-251-132-251-190)（251 行）
- [`回调:IIFE@2:1.layoutTiles.split`](client.js.md#s-253-4-270-5)（253 行）
- [`回调:IIFE@2:1.layoutTiles.split.回调:group.reduce@259:33`](client.js.md#s-259-33-259-69)（259 行）
- [`回调:IIFE@2:1.windowMeter`](client.js.md#s-276-2-294-3)（276 行）
- [`回调:IIFE@2:1.windowMeter.回调:definitions.filter@289:37`](client.js.md#s-289-37-289-105)（289 行）
- [`回调:IIFE@2:1.windowMeter.回调:definitions.filter(…).map@289:111`](client.js.md#s-289-111-289-201)（289 行）
- [`回调:IIFE@2:1.windowMeter.回调:items.reduce@290:29`](client.js.md#s-290-29-290-64)（290 行）
- [`回调:IIFE@2:1.sourceName`](client.js.md#s-300-19-300-345)（300 行）
- [`回调:IIFE@2:1.pageTitle`](client.js.md#s-301-18-306-3)（301 行）
- [`回调:IIFE@2:1.requestPages`](client.js.md#s-307-21-311-3)（307 行）
- [`回调:IIFE@2:1.boundedPreview`](client.js.md#s-312-23-315-3)（312 行）
- [`回调:IIFE@2:1.prettyText`](client.js.md#s-320-19-326-3)（320 行）
- [`回调:IIFE@2:1.unifiedLineDiff`](client.js.md#s-327-2-353-3)（327 行）
- [`回调:IIFE@2:1.unifiedLineDiff.clip`](client.js.md#s-338-17-343-5)（338 行）
- [`回调:IIFE@2:1.unifiedLineDiff.回调:removed.map@345:21`](client.js.md#s-345-21-345-70)（345 行）
- [`回调:IIFE@2:1.unifiedLineDiff.回调:added.map@346:19`](client.js.md#s-346-19-346-68)（346 行）
- [`回调:IIFE@2:1.createWorkbench`](client.js.md#s-354-2-608-3)（354 行）
- [`回调:IIFE@2:1.createWorkbench.ContextCanvas`](client.js.md#s-355-4-606-5)（355 行）
- [`回调:IIFE@2:1.createWorkbench.ContextCanvas.回调:React.useEffect@366:22`](client.js.md#s-366-22-374-7)（366 行）
- [`回调:IIFE@2:1.createWorkbench.ContextCanvas.回调:React.useEffect@366:22.匿名函数@368`](client.js.md#s-368-44-371-9)（368 行）
- [`回调:IIFE@2:1.createWorkbench.ContextCanvas.回调:React.useEffect@366:22.匿名函数@373`](client.js.md#s-373-15-373-42)（373 行）
- [`回调:IIFE@2:1.createWorkbench.ContextCanvas.回调:React.useEffect@375:22`](client.js.md#s-375-22-379-7)（375 行）
- [`回调:IIFE@2:1.createWorkbench.ContextCanvas.actualCategoryPages`](client.js.md#s-384-34-384-124)（384 行）
- [`回调:IIFE@2:1.createWorkbench.ContextCanvas.actualCategoryPages.回调:actualPages.filter@384:103`](client.js.md#s-384-103-384-123)（384 行）
- [`回调:IIFE@2:1.createWorkbench.ContextCanvas.回调:all.filter@386:37`](client.js.md#s-386-37-386-279)（386 行）
- [`回调:IIFE@2:1.createWorkbench.ContextCanvas.回调:[ ["contract", "宿主指令", "var(--cv-reference)"], ["history", "历史与工具结果", "var(--cv-.map@393:12`](client.js.md#s-393-12-393-294)（393 行）
- [`回调:IIFE@2:1.createWorkbench.ContextCanvas.回调:[ ["contract", "宿主指令", "var(--cv-reference)"], ["history", "历史与工具结果", "var(--cv-.map@393:12.回调:actualPages.filter@393:215`](client.js.md#s-393-215-393-235)（393 行）
- [`回调:IIFE@2:1.createWorkbench.ContextCanvas.回调:[ ["contract", "宿主指令", "var(--cv-reference)"], ["history", "历史与工具结果", "var(--cv-.map@393:12.回调:actualPages.filter(…).reduce@393:244`](client.js.md#s-393-244-393-269)（393 行）
- [`回调:IIFE@2:1.createWorkbench.ContextCanvas.回调:[ ["contract", "宿主指令", "var(--cv-reference)"], ["history", "历史与工具结果", "var(--cv-.map(…).filter@393:303`](client.js.md#s-393-303-393-321)（393 行）
- [`回调:IIFE@2:1.createWorkbench.ContextCanvas.回调:meter.items.map@395:49`](client.js.md#s-395-49-395-84)（395 行）
- [`回调:IIFE@2:1.createWorkbench.ContextCanvas.回调:meterItems.some@396:66`](client.js.md#s-396-66-396-95)（396 行）
- [`回调:IIFE@2:1.createWorkbench.ContextCanvas.回调:actualCategoryPages(…).map@397:93`](client.js.md#s-397-93-397-145)（397 行）
- [`回调:IIFE@2:1.createWorkbench.ContextCanvas.回调:virtualRows.slice(…).map@397:190`](client.js.md#s-397-190-397-252)（397 行）
- [`回调:IIFE@2:1.createWorkbench.ContextCanvas.回调:selectedBase.find@399:99`](client.js.md#s-399-99-399-124)（399 行）
- [`回调:IIFE@2:1.createWorkbench.ContextCanvas.回调:requestPages(…).map@402:68`](client.js.md#s-402-68-402-97)（402 行）
- [`回调:IIFE@2:1.createWorkbench.ContextCanvas.normalizeHash`](client.js.md#s-405-28-405-70)（405 行）
- [`回调:IIFE@2:1.createWorkbench.ContextCanvas.change`](client.js.md#s-406-6-413-7)（406 行）
- [`回调:IIFE@2:1.createWorkbench.ContextCanvas.resetRead`](client.js.md#s-414-24-421-7)（414 行）
- [`回调:IIFE@2:1.createWorkbench.ContextCanvas.select`](client.js.md#s-422-6-434-7)（422 行）
- [`回调:IIFE@2:1.createWorkbench.ContextCanvas.回调:React.useEffect@437:22`](client.js.md#s-437-22-490-7)（437 行）
- [`回调:IIFE@2:1.createWorkbench.ContextCanvas.回调:React.useEffect@437:22.fail`](client.js.md#s-442-23-444-11)（442 行）
- [`回调:IIFE@2:1.createWorkbench.ContextCanvas.回调:React.useEffect@437:22.回调:Object.entries(…).filter@459:147`](client.js.md#s-459-147-459-212)（459 行）
- [`回调:IIFE@2:1.createWorkbench.ContextCanvas.回调:React.useEffect@437:22.回调:request(…).then@460:55`](client.js.md#s-460-55-468-11)（460 行）
- [`回调:IIFE@2:1.createWorkbench.ContextCanvas.回调:React.useEffect@437:22.回调:request(…).then@468:13`](client.js.md#s-468-13-468-94)（468 行）
- [`回调:IIFE@2:1.createWorkbench.ContextCanvas.回调:React.useEffect@437:22.匿名函数@469`](client.js.md#s-469-17-471-11)（469 行）
- [`回调:IIFE@2:1.createWorkbench.ContextCanvas.回调:React.useEffect@437:22.回调:request(…).then@480:10`](client.js.md#s-480-10-482-11)（480 行）
- [`回调:IIFE@2:1.createWorkbench.ContextCanvas.回调:React.useEffect@437:22.回调:request(…).then@483:10`](client.js.md#s-483-10-485-11)（483 行）
- [`回调:IIFE@2:1.createWorkbench.ContextCanvas.回调:React.useEffect@437:22.匿名函数@487`](client.js.md#s-487-15-489-9)（487 行）
- [`回调:IIFE@2:1.createWorkbench.ContextCanvas.回调:requestPages(…).find@491:112`](client.js.md#s-491-112-491-139)（491 行）
- [`回调:IIFE@2:1.createWorkbench.ContextCanvas.回调:React.useEffect@503:22`](client.js.md#s-503-22-584-7)（503 行）
- [`回调:IIFE@2:1.createWorkbench.ContextCanvas.回调:React.useEffect@503:22.put`](client.js.md#s-506-20-508-9)（506 行）
- [`回调:IIFE@2:1.createWorkbench.ContextCanvas.回调:React.useEffect@503:22.readAll`](client.js.md#s-543-24-566-9)（543 行）
- [`回调:IIFE@2:1.createWorkbench.ContextCanvas.回调:React.useEffect@503:22.回调:IIFE@567:9`](client.js.md#s-567-9-580-9)（567 行）
- [`回调:IIFE@2:1.createWorkbench.ContextCanvas.回调:React.useEffect@503:22.匿名函数@581`](client.js.md#s-581-15-583-9)（581 行）
- [`回调:IIFE@2:1.createWorkbench.ContextCanvas.loadVersions`](client.js.md#s-587-27-596-7)（587 行）
- [`回调:IIFE@2:1.createWorkbench.ContextCanvas.measure`](client.js.md#s-597-22-597-148)（597 行）
- [`回调:IIFE@2:1.createWorkbench.ContextCanvas.回调:all.reduce@598:38`](client.js.md#s-598-38-598-105)（598 行）
- [`回调:IIFE@2:1.createWorkbench.ContextCanvas.button`](client.js.md#s-599-21-599-138)（599 行）
- [`回调:IIFE@2:1.createWorkbench.ContextCanvas.tileLabel`](client.js.md#s-600-24-600-113)（600 行）
- [`回调:IIFE@2:1.createWorkbench.ContextCanvas.回调:items.reduce@602:196`](client.js.md#s-602-196-602-217)（602 行）
- [`回调:IIFE@2:1.createWorkbench.ContextCanvas.layoutTiles`](client.js.md#s-605-52-605-136)（605 行）
- [`回调:IIFE@2:1.http`](client.js.md#s-611-2-623-3)（611 行）
- [`回调:IIFE@2:1.http.回调:setTimeout@613:31`](client.js.md#s-613-31-613-55)（613 行）
- [`回调:IIFE@2:1.post`](client.js.md#s-624-13-624-152)（624 行）
- [`回调:IIFE@2:1.query`](client.js.md#s-625-14-625-146)（625 行）
- [`回调:IIFE@2:1.query.回调:Object.entries(…).filter@625:95`](client.js.md#s-625-95-625-144)（625 行）
- [`回调:IIFE@2:1.requestId`](client.js.md#s-626-18-626-114)（626 行）
- [`回调:IIFE@2:1.normalizePrefs`](client.js.md#s-628-2-636-3)（628 行）
- [`回调:IIFE@2:1.createPreferences`](client.js.md#s-637-2-665-3)（637 行）
- [`回调:IIFE@2:1.createPreferences.get`](client.js.md#s-646-11-646-22)（646 行）
- [`回调:IIFE@2:1.createPreferences.subscribe`](client.js.md#s-647-15-650-7)（647 行）
- [`回调:IIFE@2:1.createPreferences.subscribe.匿名函数@649`](client.js.md#s-649-15-649-47)（649 行）
- [`回调:IIFE@2:1.createPreferences.save`](client.js.md#s-651-10-663-7)（651 行）
- [`回调:IIFE@2:1.createHooks`](client.js.md#s-666-2-727-3)（666 行）
- [`回调:IIFE@2:1.createHooks.useQuery`](client.js.md#s-667-4-692-5)（667 行）
- [`回调:IIFE@2:1.createHooks.useQuery.回调:React.useEffect@670:22`](client.js.md#s-670-22-690-7)（670 行）
- [`回调:IIFE@2:1.createHooks.useQuery.回调:React.useEffect@670:22.load`](client.js.md#s-672-21-683-9)（672 行）
- [`回调:IIFE@2:1.createHooks.useQuery.回调:React.useEffect@670:22.load.回调:setState@679:33`](client.js.md#s-679-33-679-120)（679 行）
- [`回调:IIFE@2:1.createHooks.useQuery.回调:React.useEffect@670:22.匿名函数@686`](client.js.md#s-686-15-689-9)（686 行）
- [`回调:IIFE@2:1.createHooks.useQuery.refresh`](client.js.md#s-691-74-691-102)（691 行）
- [`回调:IIFE@2:1.createHooks.useQuery.refresh.回调:setEpoch@691:89`](client.js.md#s-691-89-691-101)（691 行）
- [`回调:IIFE@2:1.createHooks.useCommand`](client.js.md#s-693-4-725-5)（693 行）
- [`回调:IIFE@2:1.createHooks.useCommand.execute`](client.js.md#s-696-6-719-7)（696 行）
- [`回调:IIFE@2:1.createHooks.useCommand.execute.回调:Object.entries(…).filter@698:94`](client.js.md#s-698-94-698-125)（698 行）
- [`回调:IIFE@2:1.createHooks.useCommand.acknowledge`](client.js.md#s-720-46-724-7)（720 行）
- [`回调:IIFE@2:1.size`](client.js.md#s-730-13-730-196)（730 行）
- [`回调:IIFE@2:1.time`](client.js.md#s-731-13-731-119)（731 行）
- [`回调:IIFE@2:1.createPrimitives`](client.js.md#s-732-2-750-3)（732 行）
- [`回调:IIFE@2:1.createPrimitives.Button`](client.js.md#s-733-19-733-119)（733 行）
- [`回调:IIFE@2:1.createPrimitives.Card`](client.js.md#s-734-17-734-167)（734 行）
- [`回调:IIFE@2:1.createPrimitives.Notice`](client.js.md#s-735-19-740-5)（735 行）
- [`回调:IIFE@2:1.createPrimitives.Field`](client.js.md#s-741-18-746-5)（741 行）
- [`回调:IIFE@2:1.createPrimitives.Field.onChange`](client.js.md#s-745-114-745-151)（745 行）
- [`回调:IIFE@2:1.createPrimitives.Toggle`](client.js.md#s-747-19-747-202)（747 行）
- [`回调:IIFE@2:1.createPrimitives.Toggle.onChange`](client.js.md#s-747-160-747-191)（747 行）
- [`回调:IIFE@2:1.createPrimitives.Details`](client.js.md#s-748-20-748-146)（748 行）
- [`回调:IIFE@2:1.createPanels`](client.js.md#s-753-2-1038-3)（753 行）
- [`回调:IIFE@2:1.createPanels.Activity`](client.js.md#s-756-4-768-5)（756 行）
- [`回调:IIFE@2:1.createPanels.Activity.回调:events.find@759:30`](client.js.md#s-759-30-759-54)（759 行）
- [`回调:IIFE@2:1.createPanels.Activity.回调:[["已确认缩减", size2(model.activity?.confirmed_reduction_bytes)], ["待执行", model.acti.map@763:191`](client.js.md#s-763-191-763-306)（763 行）
- [`回调:IIFE@2:1.createPanels.Activity.回调:events.slice(…).map@764:79`](client.js.md#s-764-79-764-229)（764 行）
- [`回调:IIFE@2:1.createPanels.Activity.回调:events.slice(…).map@764:79.onClick`](client.js.md#s-764-126-764-148)（764 行）
- [`回调:IIFE@2:1.createPanels.Preferences`](client.js.md#s-769-4-781-5)（769 行）
- [`回调:IIFE@2:1.createPanels.Preferences.change`](client.js.md#s-771-21-771-92)（771 行）
- [`回调:IIFE@2:1.createPanels.Preferences.回调:[["enabled", "启用工作台"], ["showTab", "会话标签页"], ["showPanel", "右侧面板"], ["compact", .map@775:104`](client.js.md#s-775-104-775-217)（775 行）
- [`回调:IIFE@2:1.createPanels.Preferences.回调:[["enabled", "启用工作台"], ["showTab", "会话标签页"], ["showPanel", "右侧面板"], ["compact", .map@775:104.change`](client.js.md#s-775-175-775-214)（775 行）
- [`回调:IIFE@2:1.createPanels.Preferences.change`](client.js.md#s-776-109-776-157)（776 行）
- [`回调:IIFE@2:1.createPanels.Preferences.change`](client.js.md#s-777-109-777-160)（777 行）
- [`回调:IIFE@2:1.createPanels.Preferences.onClick`](client.js.md#s-778-29-778-51)（778 行）
- [`回调:IIFE@2:1.createPanels.Parameters`](client.js.md#s-782-4-824-5)（782 行）
- [`回调:IIFE@2:1.createPanels.Parameters.write`](client.js.md#s-785-20-787-7)（785 行）
- [`回调:IIFE@2:1.createPanels.Parameters.configure`](client.js.md#s-788-24-788-83)（788 行）
- [`回调:IIFE@2:1.createPanels.Parameters.回调:[["l1_enabled", "自动归档聊天与工具历史"], ["l2_enabled", "自动整理插件在线页"], ["l1_open_results_e.map@798:212`](client.js.md#s-798-212-798-384)（798 行）
- [`回调:IIFE@2:1.createPanels.Parameters.回调:[["l1_enabled", "自动归档聊天与工具历史"], ["l2_enabled", "自动整理插件在线页"], ["l1_open_results_e.map@798:212.change`](client.js.md#s-798-357-798-381)（798 行）
- [`回调:IIFE@2:1.createPanels.Parameters.回调:[65536, 131072, 262144, 0].map@800:81`](client.js.md#s-800-81-800-245)（800 行）
- [`回调:IIFE@2:1.createPanels.Parameters.回调:[65536, 131072, 262144, 0].map@800:81.onClick`](client.js.md#s-800-160-800-201)（800 行）
- [`回调:IIFE@2:1.createPanels.Parameters.回调:[["session_max_tokens", "会话容量"], ["project_max_tokens", "项目容量"], ["high_watermar.map@807:143`](client.js.md#s-807-143-813-12)（807 行）
- [`回调:IIFE@2:1.createPanels.Parameters.回调:[["session_max_tokens", "会话容量"], ["project_max_tokens", "项目容量"], ["high_watermar.map@807:143.change`](client.js.md#s-812-20-812-112)（812 行）
- [`回调:IIFE@2:1.createPanels.Parameters.onClick`](client.js.md#s-814-65-814-195)（814 行）
- [`回调:IIFE@2:1.createPanels.Parameters.onClick.回调:Object.entries(…).filter@814:141`](client.js.md#s-814-141-814-160)（814 行）
- [`回调:IIFE@2:1.createPanels.Parameters.onClick.回调:Object.entries(…).filter(…).map@814:166`](client.js.md#s-814-166-814-192)（814 行）
- [`回调:IIFE@2:1.createPanels.Parameters.回调:[["contextIntegration", "窗口计量"], ["requestAdmission", "请求准入"], ["nativeEvidence".map@820:136`](client.js.md#s-820-136-820-274)（820 行）
- [`回调:IIFE@2:1.createPanels.HistoryActions`](client.js.md#s-825-4-844-5)（825 行）
- [`回调:IIFE@2:1.createPanels.HistoryActions.run`](client.js.md#s-828-18-836-7)（828 行）
- [`回调:IIFE@2:1.createPanels.TaskPanel`](client.js.md#s-845-4-880-5)（845 行）
- [`回调:IIFE@2:1.createPanels.TaskPanel.回调:React.useEffect@849:22`](client.js.md#s-849-22-852-7)（849 行）
- [`回调:IIFE@2:1.createPanels.TaskPanel.mutate`](client.js.md#s-853-21-855-7)（853 行）
- [`回调:IIFE@2:1.createPanels.TaskPanel.回调:state.context.path.map@859:55`](client.js.md#s-859-55-859-69)（859 行）
- [`回调:IIFE@2:1.createPanels.TaskPanel.onClick`](client.js.md#s-867-55-867-168)（867 行）
- [`回调:IIFE@2:1.createPanels.TaskPanel.onClick`](client.js.md#s-875-99-875-138)（875 行）
- [`回调:IIFE@2:1.createPanels.Sources`](client.js.md#s-881-4-943-5)（881 行）
- [`回调:IIFE@2:1.createPanels.Sources.save`](client.js.md#s-893-19-905-7)（893 行）
- [`回调:IIFE@2:1.createPanels.Sources.onClick`](client.js.md#s-910-29-914-9)（910 行）
- [`回调:IIFE@2:1.createPanels.Sources.回调:list.data?.result?.items ?? [].map@916:85`](client.js.md#s-916-85-919-89)（916 行）
- [`回调:IIFE@2:1.createPanels.Sources.回调:list.data?.result?.items ?? [].map@916:85.onClick`](client.js.md#s-916-131-919-9)（916 行）
- [`回调:IIFE@2:1.createPanels.Sources.onClick`](client.js.md#s-920-60-920-105)（920 行）
- [`回调:IIFE@2:1.createPanels.Sources.onClick`](client.js.md#s-927-74-927-113)（927 行）
- [`回调:IIFE@2:1.createPanels.Sources.回调:result?.sources ?? [].map@928:41`](client.js.md#s-928-41-931-36)（928 行）
- [`回调:IIFE@2:1.createPanels.Sources.回调:result?.sources ?? [].map@928:41.onClick`](client.js.md#s-928-91-931-11)（928 行）
- [`回调:IIFE@2:1.createPanels.Operations`](client.js.md#s-944-4-978-5)（944 行）
- [`回调:IIFE@2:1.createPanels.Operations.run`](client.js.md#s-947-18-953-7)（947 行）
- [`回调:IIFE@2:1.createPanels.Operations.回调:results.data?.projection?.candidates ?? [].map@962:99`](client.js.md#s-962-99-962-338)（962 行）
- [`回调:IIFE@2:1.createPanels.Operations.回调:results.data?.projection?.candidates ?? [].map@962:99.onClick`](client.js.md#s-962-213-962-279)（962 行）
- [`回调:IIFE@2:1.createPanels.Operations.回调:results.data?.projection?.results ?? [].filter@963:99`](client.js.md#s-963-99-963-123)（963 行）
- [`回调:IIFE@2:1.createPanels.Operations.回调:results.data?.projection?.results ?? [].filter(…).map@963:129`](client.js.md#s-963-129-963-269)（963 行）
- [`回调:IIFE@2:1.createPanels.Operations.回调:results.data?.projection?.results ?? [].filter(…).map@963:129.onClick`](client.js.md#s-963-197-963-249)（963 行）
- [`回调:IIFE@2:1.createPanels.Operations.onClick`](client.js.md#s-972-108-972-134)（972 行）
- [`回调:IIFE@2:1.createPanels.Operations.onClick`](client.js.md#s-973-57-973-83)（973 行）
- [`回调:IIFE@2:1.createPanels.Snapshots`](client.js.md#s-979-4-1009-5)（979 行）
- [`回调:IIFE@2:1.createPanels.Snapshots.act`](client.js.md#s-983-18-991-7)（983 行）
- [`回调:IIFE@2:1.createPanels.Snapshots.onClick`](client.js.md#s-997-64-997-83)（997 行）
- [`回调:IIFE@2:1.createPanels.Snapshots.onClick`](client.js.md#s-998-92-998-111)（998 行）
- [`回调:IIFE@2:1.createPanels.Snapshots.回调:data.data?.snapshots?.snapshots ?? [].map@999:55`](client.js.md#s-999-55-1005-9)（999 行）
- [`回调:IIFE@2:1.createPanels.Snapshots.回调:data.data?.snapshots?.snapshots ?? [].map@999:55.onClick`](client.js.md#s-1003-66-1003-96)（1003 行）
- [`回调:IIFE@2:1.createPanels.Snapshots.回调:data.data?.snapshots?.snapshots ?? [].map@999:55.onClick`](client.js.md#s-1004-66-1004-94)（1004 行）
- [`回调:IIFE@2:1.createPanels.Policy`](client.js.md#s-1010-4-1036-5)（1010 行）
- [`回调:IIFE@2:1.createPanels.Policy.onChange`](client.js.md#s-1021-43-1021-94)（1021 行）
- [`回调:IIFE@2:1.createPanels.Policy.回调:[["threshold_then_turns", "阈值后按轮次"], ["manual", "手动"], ["turns", "按轮次"], ["thres.map@1022:135`](client.js.md#s-1022-135-1022-192)（1022 行）
- [`回调:IIFE@2:1.createPanels.Policy.回调:[["every_n", "间隔轮次"], ["threshold_pct", "触发占用（%）"], ["target_pct", "目标占用（%）"], [.map@1025:123`](client.js.md#s-1025-123-1025-257)（1025 行）
- [`回调:IIFE@2:1.createPanels.Policy.回调:[["every_n", "间隔轮次"], ["threshold_pct", "触发占用（%）"], ["target_pct", "目标占用（%）"], [.map@1025:123.change`](client.js.md#s-1025-207-1025-254)（1025 行）
- [`回调:IIFE@2:1.createPanels.Policy.onClick`](client.js.md#s-1026-100-1032-11)（1026 行）
- [`回调:IIFE@2:1.createClient`](client.js.md#s-1071-2-1174-3)（1071 行）
- [`回调:IIFE@2:1.createClient.notify`](client.js.md#s-1083-19-1085-5)（1083 行）
- [`回调:IIFE@2:1.createClient.usePreferences`](client.js.md#s-1086-4-1090-5)（1086 行）
- [`回调:IIFE@2:1.createClient.usePreferences.回调:React.useEffect@1088:22`](client.js.md#s-1088-22-1088-57)（1088 行）
- [`回调:IIFE@2:1.createClient.useSession`](client.js.md#s-1091-4-1124-5)（1091 行）
- [`回调:IIFE@2:1.createClient.useSession.回调:React.useEffect@1093:22`](client.js.md#s-1093-22-1097-7)（1093 行）
- [`回调:IIFE@2:1.createClient.useSession.回调:React.useEffect@1093:22.listener`](client.js.md#s-1094-25-1094-51)（1094 行）
- [`回调:IIFE@2:1.createClient.useSession.回调:React.useEffect@1093:22.listener.回调:update@1094:38`](client.js.md#s-1094-38-1094-50)（1094 行）
- [`回调:IIFE@2:1.createClient.useSession.回调:React.useEffect@1093:22.匿名函数@1096`](client.js.md#s-1096-15-1096-54)（1096 行）
- [`回调:IIFE@2:1.createClient.useSession.回调:React.useEffect@1100:22`](client.js.md#s-1100-22-1108-7)（1100 行）
- [`回调:IIFE@2:1.createClient.useSession.回调:React.useEffect@1100:22.回调:post(…).then@1104:75`](client.js.md#s-1104-75-1107-9)（1104 行）
- [`回调:IIFE@2:1.createClient.useSession.回调:React.useEffect@1100:22.回调:post(…).then@1107:11`](client.js.md#s-1107-11-1107-32)（1107 行）
- [`回调:IIFE@2:1.createClient.useSession.toggle`](client.js.md#s-1113-20-1122-9)（1113 行）
- [`回调:IIFE@2:1.createClient.SessionToggle`](client.js.md#s-1125-4-1147-5)（1125 行）
- [`回调:IIFE@2:1.createClient.SessionToggle.onClick`](client.js.md#s-1133-19-1143-11)（1133 行）
- [`回调:IIFE@2:1.createClient.savePreferences`](client.js.md#s-1148-114-1148-148)（1148 行）
- [`回调:IIFE@2:1.createClient.Surface`](client.js.md#s-1149-4-1158-5)（1149 行）
- [`回调:IIFE@2:1.createClient.Settings`](client.js.md#s-1159-4-1162-5)（1159 行）
- [`回调:IIFE@2:1.createClient.Settings.save`](client.js.md#s-1161-116-1161-150)（1161 行）
- [`回调:IIFE@2:1.createClient.apply`](client.js.md#s-1163-4-1172-5)（1163 行）
- [`回调:IIFE@2:1.createClient.apply.register`](client.js.md#s-1166-23-1166-162)（1166 行）
- [`回调:IIFE@2:1.createClient.apply.register.回调:ctx.effect@1166:64`](client.js.md#s-1166-64-1166-143)（1166 行）
- [`回调:IIFE@2:1.createClient.apply.register.回调:ctx.effect@1166:64.回调:slots.inject@1166:89`](client.js.md#s-1166-89-1166-142)（1166 行）
- [`回调:IIFE@2:1.createClient.apply.label`](client.js.md#s-1167-72-1167-86)（1167 行）
- [`回调:IIFE@2:1.createClient.apply.回调:register@1167:90`](client.js.md#s-1167-90-1167-118)（1167 行）
- [`回调:IIFE@2:1.createClient.apply.回调:register@1168:62`](client.js.md#s-1168-62-1168-112)（1168 行）
- [`回调:IIFE@2:1.createClient.apply.回调:register@1169:68`](client.js.md#s-1169-68-1169-82)（1169 行）
- [`回调:IIFE@2:1.createClient.apply.label`](client.js.md#s-1171-71-1171-84)（1171 行）

<a id="s-2-1-1178-1"></a>
### `回调:IIFE@2:1`

[源码 2–1178 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L2) · ArrowFunctionExpression

执行 IIFE 在此位置委托的工作。它属于 回调:IIFE@2:1 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:IIFE@2:1()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`Object.freeze`、`rules.replaceAll`、`window.__ModuleLoader__.load`。

<a id="s-4-2-64-3"></a>
### `回调:IIFE@2:1.createDashboard`

[源码 4–64 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L4) · FunctionDeclaration

创建工作台顶层 React 组件工厂。

```javascript
createDashboard({ React, h, hooks, ui, views, panels, styles: styles2, query: query2, time: time2, savePreferences })
```

**输入**

- `{ React, h, hooks, ui, views, panels, styles: styles2, query: query2, time: time2, savePreferences }` — `React`：宿主提供的 React 实例。；`h`：React 元素创建函数。；`hooks`：由运行层创建的查询和命令 hooks。；`ui`：宿主公开 UI 组件。；`views`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。；`panels`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。；`styles2`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。；`query2`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。；`time2`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。；`savePreferences`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- 返回函数或回调，供上层后续调用；内部声明也已单独收录。

静态可见返回形状（不含被调方法及展开字段的完整类型）：

- `函数`

<a id="s-5-11-63-5"></a>
### `回调:IIFE@2:1.createDashboard.Dashboard`

[源码 5–63 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L5) · FunctionExpression

渲染工作台当前主入口及其内容。

```javascript
Dashboard({ sessionId, prefs, initialTab = "actual" })
```

**输入**

- `{ sessionId, prefs, initialTab = "actual" }` — `sessionId`：宿主提供的稳定会话身份；模型不能跨会话覆盖。；`prefs`：浏览器展示偏好。；`initialTab`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `h( "div", { "data-vctx-dashboard": "", className: prefs.compact ? "cv-compact" : "" }, h("style", null, styles2), h("div", { className: "cv-layout" }, h( "main", { className: "cv-main" }, h( "header", { className: "cv-head" }, h("div", null …（表达式较长，请沿源码位置查看）`

**直接调用**：`React.useState`、`["monitor", "actions", "memory", "evidence", "diagnostics"].includes`、`hooks.useQuery`、`query2`、`h`、`[["activity", "变化记录"], ["actions", "调度操作"], ["evidence", "来源恢复"], ["memory", "活动.map`、`[["宿主状态", model.session_bridge], ["调度遥测", model.workbench?.control], ["请求准入", mo.map`、`time2`、`groups.map`。

<a id="s-25-203-25-352"></a>
### `回调:IIFE@2:1.createDashboard.Dashboard.回调:[["activity", "变化记录"], ["actions", "调度操作"], ["evidence", "来源恢复"], ["memory", "活动.map@25:203`

[源码 25–25 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L25) · ArrowFunctionExpression

逐项生成新表示。它属于 回调:IIFE@2:1.createDashboard.Dashboard 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:[["activity", "变化记录"], ["actions", "调度操作"], ["evidence", "来源恢复"], ["memory", "活动.map@25:203([id, title])
```

**输入**

- `[id, title]` — `id`：当前模块的对象身份。；`title`：显示标题，不作为唯一身份。

**返回路径（源码直接表达式）**

- `h("button", { key: id, role: "tab", type: "button", "aria-selected": activityTab === id, onClick: () => setActivityTab(id) }, title)`

**直接调用**：`h`。

<a id="s-25-318-25-342"></a>
### `回调:IIFE@2:1.createDashboard.Dashboard.回调:[["activity", "变化记录"], ["actions", "调度操作"], ["evidence", "来源恢复"], ["memory", "活动.map@25:203.onClick`

[源码 25–25 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L25) · ArrowFunctionExpression

响应此位置的点击事件，调用当前组件绑定的动作。

```javascript
onClick()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `setActivityTab(id)`

**直接调用**：`setActivityTab`。

<a id="s-26-534-26-613"></a>
### `回调:IIFE@2:1.createDashboard.Dashboard.回调:[["宿主状态", model.session_bridge], ["调度遥测", model.workbench?.control], ["请求准入", mo.map@26:534`

[源码 26–26 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L26) · ArrowFunctionExpression

逐项生成新表示。它属于 回调:IIFE@2:1.createDashboard.Dashboard 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:[["宿主状态", model.session_bridge], ["调度遥测", model.workbench?.control], ["请求准入", mo.map@26:534([title, value])
```

**输入**

- `[title, value]` — `title`：显示标题，不作为唯一身份。；`value`：当前辅助函数要处理的值；具体类型由检查和调用者决定。

**返回路径（源码直接表达式）**

- `h(ui.Card, { key: title, title }, h(ui.Details, { value }))`

**直接调用**：`h`。

<a id="s-44-26-56-80"></a>
### `回调:IIFE@2:1.createDashboard.Dashboard.回调:groups.map@44:26`

[源码 44–56 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L44) · ArrowFunctionExpression

逐项生成新表示。它属于 回调:IIFE@2:1.createDashboard.Dashboard 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:groups.map@44:26([id, icon, title], index)
```

**输入**

- `[id, icon, title]` — `id`：当前模块的对象身份。；`icon`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。；`title`：显示标题，不作为唯一身份。
- `index` — `index`：当前列表元素下标。

**返回路径（源码直接表达式）**

- `h("button", { type: "button", key: id, "aria-current": section === id ? "page" : void 0, onClick: () => setSection(id), onKeyDown: (e) => { if (!["ArrowRight", "ArrowLeft", "ArrowDown", "ArrowUp"].includes(e.key)) return; e.preventDefault() …（表达式较长，请沿源码位置查看）`

**直接调用**：`h`。

<a id="s-48-23-48-43"></a>
### `回调:IIFE@2:1.createDashboard.Dashboard.回调:groups.map@44:26.onClick`

[源码 48–48 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L48) · ArrowFunctionExpression

响应此位置的点击事件，调用当前组件绑定的动作。

```javascript
onClick()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `setSection(id)`

**直接调用**：`setSection`。

<a id="s-49-25-55-15"></a>
### `回调:IIFE@2:1.createDashboard.Dashboard.回调:groups.map@44:26.onKeyDown`

[源码 49–55 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L49) · ArrowFunctionExpression

按当前位置的键盘规则处理导航或关闭。

```javascript
onKeyDown(e)
```

**输入**

- `e` — `e`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`["ArrowRight", "ArrowLeft", "ArrowDown", "ArrowUp"].includes`、`e.preventDefault`、`["ArrowRight", "ArrowDown"].includes`、`setSection`、`e.currentTarget.parentElement.children.computed.focus`。

<a id="s-67-2-246-3"></a>
### `回调:IIFE@2:1.renderCanvas`

[源码 67–246 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L67) · FunctionDeclaration

按视图参数渲染空间画布、列表和正文检查器。

```javascript
renderCanvas(v)
```

**输入**

- `v` — `v`：画布当前视图参数。

**返回路径（源码直接表达式）**

- `h("div", null, toolbar, h("div", { className: "cv-canvas-grid" }, canvas, inspector), note)`

**直接调用**：`v.layoutTiles(…).map`、`v.layoutTiles`、`h`、`Number(…).toLocaleString`、`Number`、`100 - v.meter.ratio * 100.toFixed`、`[["all", "全部"], ["plugin", "工作页"], ["history", "历史来源"], ["resource", "项目资源"]].map`、`v.root ? v.items.map((p2) => [p2.title, p2.color]) : [["原文", v.colors.raw], ["引用.map`、`v.items.map`、`v.meter.total / v.meter.capacity * 100.toFixed`、`v.meter.free / v.meter.capacity * 100.toFixed`、`button`、`v.fallbackCategories.find`、`Math.min`、`Number.isSafeInteger`、`v.versions.items.map`、`p.representations ?? [].map`、`IIFE`、`d.lines ?? [].map`、`v.change`、`form`、`v.sourceName`、`v.pageTitle`、`v.tileLabel`、`[["body", "原文"], ["injected", "实际注入"], ["diff", "变化对比"]].map`、`[ ["来源", v.sourceName(p)], ["占用", p.unit === "tokens" ? ˋ${p.bytes} tokens（估算）ˋ .map`、`v.formatSize`、`p.content_hash.replace(…).slice`、`p.content_hash.replace`、`[["actual", "实际上下文"], ["virtual", "虚拟上下文"]].map`、`v.timeLabel`。

<a id="s-69-17-69-65"></a>
### `回调:IIFE@2:1.renderCanvas.form`

[源码 69–69 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L69) · ArrowFunctionExpression

组合画布当前表单的展示内容。

```javascript
form(p2)
```

**输入**

- `p2` — `p2`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `v.forms[p2.injection] ?? v.forms.unknown`

<a id="s-70-45-94-5"></a>
### `回调:IIFE@2:1.renderCanvas.回调:v.layoutTiles(…).map@70:45`

[源码 70–94 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L70) · ArrowFunctionExpression

逐项生成新表示。它属于 回调:IIFE@2:1.renderCanvas 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:v.layoutTiles(…).map@70:45(page)
```

**输入**

- `page` — `page`：当前生成参考页路径。

**返回路径（源码直接表达式）**

- `h("div", { key: page.id, className: "cv-tile", style: { left: ˋ${page.x}%ˋ, top: ˋ${page.y}%ˋ, width: ˋ${page.width}%ˋ, height: ˋ${page.height}%ˋ } }, tile)`

**直接调用**：`v.change`、`["内容变更", "新收入"].includes`、`h`、`v.measure`、`v.sourceName`。

<a id="s-82-19-82-39"></a>
### `回调:IIFE@2:1.renderCanvas.回调:v.layoutTiles(…).map@70:45.onClick`

[源码 82–82 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L82) · ArrowFunctionExpression

响应此位置的点击事件，调用当前组件绑定的动作。

```javascript
onClick()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `v.select(page)`

**直接调用**：`v.select`。

<a id="s-98-165-103-52"></a>
### `回调:IIFE@2:1.renderCanvas.回调:[["all", "全部"], ["plugin", "工作页"], ["history", "历史来源"], ["resource", "项目资源"]].map@98:165`

[源码 98–103 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L98) · ArrowFunctionExpression

逐项生成新表示。它属于 回调:IIFE@2:1.renderCanvas 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:[["all", "全部"], ["plugin", "工作页"], ["history", "历史来源"], ["resource", "项目资源"]].map@98:165([id, label])
```

**输入**

- `[id, label]` — `id`：当前模块的对象身份。；`label`：用户可读的标签，或验证错误的字段名。

**返回路径（源码直接表达式）**

- `button(label, () => { v.setFilter(id); v.setOffset(0); v.setChosen(null); v.setDrawer(false); }, { key: id, "aria-pressed": v.filter === id })`

**直接调用**：`button`。

<a id="s-98-196-103-5"></a>
### `回调:IIFE@2:1.renderCanvas.回调:[["all", "全部"], ["plugin", "工作页"], ["history", "历史来源"], ["resource", "项目资源"]].map@98:165.回调:button@98:196`

[源码 98–103 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L98) · ArrowFunctionExpression

执行 button 在此位置委托的工作。它属于 回调:IIFE@2:1.renderCanvas 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:button@98:196()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`v.setFilter`、`v.setOffset`、`v.setChosen`、`v.setDrawer`。

<a id="s-104-81-104-109"></a>
### `回调:IIFE@2:1.renderCanvas.回调:v.items.map@104:81`

[源码 104–104 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L104) · ArrowFunctionExpression

逐项生成新表示。它属于 回调:IIFE@2:1.renderCanvas 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:v.items.map@104:81(p2)
```

**输入**

- `p2` — `p2`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `[p2.title, p2.color]`

<a id="s-104-273-104-364"></a>
### `回调:IIFE@2:1.renderCanvas.回调:v.root ? v.items.map((p2) => [p2.title, p2.color]) : [["原文", v.colors.raw], ["引用.map@104:273`

[源码 104–104 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L104) · ArrowFunctionExpression

逐项生成新表示。它属于 回调:IIFE@2:1.renderCanvas 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:v.root ? v.items.map((p2) => [p2.title, p2.color]) : [["原文", v.colors.raw], ["引用.map@104:273([text, color])
```

**输入**

- `[text, color]` — `text`：待处理文本。；`color`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `h("span", { key: text }, h("i", { style: { background: color } }), text)`

**直接调用**：`h`。

<a id="s-129-23-133-9"></a>
### `回调:IIFE@2:1.renderCanvas.回调:button@129:23`

[源码 129–133 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L129) · ArrowFunctionExpression

执行 button 在此位置委托的工作。它属于 回调:IIFE@2:1.renderCanvas 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:button@129:23()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`v.setCategory`、`v.setChosen`、`v.setDrawer`。

<a id="s-134-81-134-109"></a>
### `回调:IIFE@2:1.renderCanvas.回调:v.fallbackCategories.find@134:81`

[源码 134–134 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L134) · ArrowFunctionExpression

找到第一项匹配项。它属于 回调:IIFE@2:1.renderCanvas 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:v.fallbackCategories.find@134:81(p2)
```

**输入**

- `p2` — `p2`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `p2.id === v.category`

<a id="s-139-148-139-180"></a>
### `回调:IIFE@2:1.renderCanvas.回调:button@139:148`

[源码 139–139 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L139) · ArrowFunctionExpression

执行 button 在此位置委托的工作。它属于 回调:IIFE@2:1.renderCanvas 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:button@139:148()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `v.setShowList(!v.showList)`

**直接调用**：`v.setShowList`。

<a id="s-140-75-145-7"></a>
### `回调:IIFE@2:1.renderCanvas.回调:v.items.map@140:75`

[源码 140–145 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L140) · ArrowFunctionExpression

逐项生成新表示。它属于 回调:IIFE@2:1.renderCanvas 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:v.items.map@140:75(page)
```

**输入**

- `page` — `page`：当前生成参考页路径。

**返回路径（源码直接表达式）**

- `h( "button", { type: "button", className: "cv-page-row", key: page.id, "aria-pressed": p?.id === page.id, onClick: () => v.select(page) }, h("span", null, h("strong", null, page.display_title &#124;&#124; page.title &#124;&#124; page.id), h("small", null, page …（表达式较长，请沿源码位置查看）`

**直接调用**：`h`、`v.sourceName`、`v.measure`。

<a id="s-142-110-142-130"></a>
### `回调:IIFE@2:1.renderCanvas.回调:v.items.map@140:75.onClick`

[源码 142–142 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L142) · ArrowFunctionExpression

响应此位置的点击事件，调用当前组件绑定的动作。

```javascript
onClick()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `v.select(page)`

**直接调用**：`v.select`。

<a id="s-150-22-150-66"></a>
### `回调:IIFE@2:1.renderCanvas.回调:button@150:22`

[源码 150–150 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L150) · ArrowFunctionExpression

执行 button 在此位置委托的工作。它属于 回调:IIFE@2:1.renderCanvas 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:button@150:22()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `v.setOffset(Math.max(0, v.start - 20))`

**直接调用**：`v.setOffset`、`Math.max`。

<a id="s-151-22-151-53"></a>
### `回调:IIFE@2:1.renderCanvas.回调:button@151:22`

[源码 151–151 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L151) · ArrowFunctionExpression

执行 button 在此位置委托的工作。它属于 回调:IIFE@2:1.renderCanvas 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:button@151:22()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `v.setOffset(v.start + 20)`

**直接调用**：`v.setOffset`。

<a id="s-154-22-159-5"></a>
### `回调:IIFE@2:1.renderCanvas.changeRef`

[源码 154–159 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L154) · ArrowFunctionExpression

切换当前固定版本并重新开始读取。

```javascript
changeRef(ref)
```

**输入**

- `ref` — `ref`：实际返回的固定引用，不猜测 ID 或版本。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`v.setReadRef`、`v.setReadOffset`、`v.setHistoryOffsets`、`v.setDetailTab`。

<a id="s-163-58-163-79"></a>
### `回调:IIFE@2:1.renderCanvas.回调:button@163:58`

[源码 163–163 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L163) · ArrowFunctionExpression

执行 button 在此位置委托的工作。它属于 回调:IIFE@2:1.renderCanvas 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:button@163:58()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `changeRef(null)`

**直接调用**：`changeRef`。

<a id="s-164-160-164-230"></a>
### `回调:IIFE@2:1.renderCanvas.回调:v.versions.items.map@164:160`

[源码 164–164 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L164) · ArrowFunctionExpression

逐项生成新表示。它属于 回调:IIFE@2:1.renderCanvas 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:v.versions.items.map@164:160(row)
```

**输入**

- `row` — `row`：单条数据库或宿主记录。

**返回路径（源码直接表达式）**

- `button(row.label, () => changeRef(row.ref), { key: row.ref })`

**直接调用**：`button`。

<a id="s-164-187-164-211"></a>
### `回调:IIFE@2:1.renderCanvas.回调:v.versions.items.map@164:160.回调:button@164:187`

[源码 164–164 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L164) · ArrowFunctionExpression

执行 button 在此位置委托的工作。它属于 回调:IIFE@2:1.renderCanvas 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:button@164:187()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `changeRef(row.ref)`

**直接调用**：`changeRef`。

<a id="s-165-76-165-145"></a>
### `回调:IIFE@2:1.renderCanvas.回调:p.representations ?? [].map@165:76`

[源码 165–165 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L165) · ArrowFunctionExpression

逐项生成新表示。它属于 回调:IIFE@2:1.renderCanvas 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:p.representations ?? [].map@165:76(row)
```

**输入**

- `row` — `row`：单条数据库或宿主记录。

**返回路径（源码直接表达式）**

- `button("摘要 · 未测试", () => changeRef(row.id), { key: row.id })`

**直接调用**：`button`。

<a id="s-165-104-165-127"></a>
### `回调:IIFE@2:1.renderCanvas.回调:p.representations ?? [].map@165:76.回调:button@165:104`

[源码 165–165 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L165) · ArrowFunctionExpression

执行 button 在此位置委托的工作。它属于 回调:IIFE@2:1.renderCanvas 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:button@165:104()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `changeRef(row.id)`

**直接调用**：`changeRef`。

<a id="s-167-53-172-5"></a>
### `回调:IIFE@2:1.renderCanvas.回调:IIFE@167:53`

[源码 167–172 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L167) · ArrowFunctionExpression

执行 IIFE 在此位置委托的工作。它属于 回调:IIFE@2:1.renderCanvas 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:IIFE@167:53()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `h("div", { className: "cv-original-body" }, notice, textBody)`

**直接调用**：`Boolean`、`h`。

<a id="s-187-111-187-304"></a>
### `回调:IIFE@2:1.renderCanvas.回调:d.lines ?? [].map@187:111`

[源码 187–187 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L187) · ArrowFunctionExpression

逐项生成新表示。它属于 回调:IIFE@2:1.renderCanvas 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:d.lines ?? [].map@187:111(line, index)
```

**输入**

- `line` — `line`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。
- `index` — `index`：当前列表元素下标。

**返回路径（源码直接表达式）**

- `h("span", { key: index, className: "cv-diff-line " + (line.kind === "+" ? "is-add" : line.kind === "-" ? "is-del" : "is-meta"), "data-diff-kind": line.kind }, line.text + "\n")`

**直接调用**：`h`。

<a id="s-199-149-199-268"></a>
### `回调:IIFE@2:1.renderCanvas.回调:[["body", "原文"], ["injected", "实际注入"], ["diff", "变化对比"]].map@199:149`

[源码 199–199 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L199) · ArrowFunctionExpression

逐项生成新表示。它属于 回调:IIFE@2:1.renderCanvas 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:[["body", "原文"], ["injected", "实际注入"], ["diff", "变化对比"]].map@199:149([id, title])
```

**输入**

- `[id, title]` — `id`：当前模块的对象身份。；`title`：显示标题，不作为唯一身份。

**返回路径（源码直接表达式）**

- `button(title, () => v.setDetailTab(id), { key: id, role: "tab", "aria-selected": v.detailTab === id })`

**直接调用**：`button`。

<a id="s-199-180-199-204"></a>
### `回调:IIFE@2:1.renderCanvas.回调:[["body", "原文"], ["injected", "实际注入"], ["diff", "变化对比"]].map@199:149.回调:button@199:180`

[源码 199–199 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L199) · ArrowFunctionExpression

执行 button 在此位置委托的工作。它属于 回调:IIFE@2:1.renderCanvas 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:button@199:180()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `v.setDetailTab(id)`

**直接调用**：`v.setDetailTab`。

<a id="s-206-22-209-9"></a>
### `回调:IIFE@2:1.renderCanvas.回调:button@206:22`

[源码 206–209 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L206) · ArrowFunctionExpression

执行 button 在此位置委托的工作。它属于 回调:IIFE@2:1.renderCanvas 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:button@206:22()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`v.setReadOffset`、`v.historyOffsets.at`、`v.setHistoryOffsets`、`v.historyOffsets.slice`。

<a id="s-210-22-213-9"></a>
### `回调:IIFE@2:1.renderCanvas.回调:button@210:22`

[源码 210–213 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L210) · ArrowFunctionExpression

执行 button 在此位置委托的工作。它属于 回调:IIFE@2:1.renderCanvas 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:button@210:22()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`v.setHistoryOffsets`、`v.setReadOffset`。

<a id="s-220-12-220-101"></a>
### `回调:IIFE@2:1.renderCanvas.回调:[ ["来源", v.sourceName(p)], ["占用", p.unit === "tokens" ? ˋ${p.bytes} tokens（估算）ˋ .map@220:12`

[源码 220–220 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L220) · ArrowFunctionExpression

逐项生成新表示。它属于 回调:IIFE@2:1.renderCanvas 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:[ ["来源", v.sourceName(p)], ["占用", p.unit === "tokens" ? `${p.bytes} tokens（估算）` .map@220:12([key, value])
```

**输入**

- `[key, value]` — `key`：当前单元、对象或字段的键。；`value`：当前辅助函数要处理的值；具体类型由检查和调用者决定。

**返回路径（源码直接表达式）**

- `h("div", { key }, h("span", null, key), h("span", null, String(value)))`

**直接调用**：`h`、`String`。

<a id="s-226-149-226-173"></a>
### `回调:IIFE@2:1.renderCanvas.onClose`

[源码 226–226 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L226) · ArrowFunctionExpression

关闭当前检查器或模态内容。

```javascript
onClose()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `v.setDrawer(false)`

**直接调用**：`v.setDrawer`。

<a id="s-226-186-228-7"></a>
### `回调:IIFE@2:1.renderCanvas.onKeyDown`

[源码 226–228 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L226) · ArrowFunctionExpression

按当前位置的键盘规则处理导航或关闭。

```javascript
onKeyDown(e)
```

**输入**

- `e` — `e`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`v.setDrawer`。

<a id="s-229-106-229-130"></a>
### `回调:IIFE@2:1.renderCanvas.回调:button@229:106`

[源码 229–229 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L229) · ArrowFunctionExpression

执行 button 在此位置委托的工作。它属于 回调:IIFE@2:1.renderCanvas 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:button@229:106()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `v.setDrawer(false)`

**直接调用**：`v.setDrawer`。

<a id="s-235-137-241-66"></a>
### `回调:IIFE@2:1.renderCanvas.回调:[["actual", "实际上下文"], ["virtual", "虚拟上下文"]].map@235:137`

[源码 235–241 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L235) · ArrowFunctionExpression

逐项生成新表示。它属于 回调:IIFE@2:1.renderCanvas 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:[["actual", "实际上下文"], ["virtual", "虚拟上下文"]].map@235:137([id, title])
```

**输入**

- `[id, title]` — `id`：当前模块的对象身份。；`title`：显示标题，不作为唯一身份。

**返回路径（源码直接表达式）**

- `button(title, () => { v.setMode(id); v.setCategory(null); v.setChosen(null); v.resetRead(); v.setDrawer(false); }, { key: id, role: "tab", "aria-selected": v.mode === id })`

**直接调用**：`button`。

<a id="s-235-168-241-7"></a>
### `回调:IIFE@2:1.renderCanvas.回调:[["actual", "实际上下文"], ["virtual", "虚拟上下文"]].map@235:137.回调:button@235:168`

[源码 235–241 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L235) · ArrowFunctionExpression

执行 button 在此位置委托的工作。它属于 回调:IIFE@2:1.renderCanvas 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:button@235:168()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`v.setMode`、`v.setCategory`、`v.setChosen`、`v.resetRead`、`v.setDrawer`。

<a id="s-242-117-242-246"></a>
### `回调:IIFE@2:1.renderCanvas.回调:button@242:117`

[源码 242–242 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L242) · ArrowFunctionExpression

执行 button 在此位置委托的工作。它属于 回调:IIFE@2:1.renderCanvas 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:button@242:117()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `v.setManual(v.manual ? null : { at: Date.now(), sources: Object.fromEntries(v.all.map((p2) => [p2.id, p2.content_hash])) })`

**直接调用**：`v.setManual`、`Date.now`、`Object.fromEntries`、`v.all.map`。

<a id="s-242-209-242-241"></a>
### `回调:IIFE@2:1.renderCanvas.回调:button@242:117.回调:v.all.map@242:209`

[源码 242–242 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L242) · ArrowFunctionExpression

逐项生成新表示。它属于 回调:IIFE@2:1.renderCanvas 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:v.all.map@242:209(p2)
```

**输入**

- `p2` — `p2`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `[p2.id, p2.content_hash]`

<a id="s-242-313-242-345"></a>
### `回调:IIFE@2:1.renderCanvas.回调:button@242:313`

[源码 242–242 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L242) · ArrowFunctionExpression

执行 button 在此位置委托的工作。它属于 回调:IIFE@2:1.renderCanvas 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:button@242:313()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `v.setExpanded(!v.expanded)`

**直接调用**：`v.setExpanded`。

<a id="s-249-2-273-3"></a>
### `回调:IIFE@2:1.layoutTiles`

[源码 249–273 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L249) · FunctionDeclaration

根据可用矩形和有效权重递归分配页块。

```javascript
layoutTiles(items, aspect = 1)
```

**输入**

- `items` — `items`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。
- `aspect = 1` — `aspect`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `result`

**直接调用**：`Number.isFinite`、`items.filter(…).map(…).sort`、`items.filter(…).map`、`items.filter`、`split`。

<a id="s-251-30-251-85"></a>
### `回调:IIFE@2:1.layoutTiles.回调:items.filter@251:30`

[源码 251–251 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L251) · ArrowFunctionExpression

筛选保留项。它属于 回调:IIFE@2:1.layoutTiles 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:items.filter@251:30(item)
```

**输入**

- `item` — `item`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `Number.isFinite(item.bytes) && item.bytes > 0`

**直接调用**：`Number.isFinite`。

<a id="s-251-91-251-125"></a>
### `回调:IIFE@2:1.layoutTiles.回调:items.filter(…).map@251:91`

[源码 251–251 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L251) · ArrowFunctionExpression

逐项生成新表示。它属于 回调:IIFE@2:1.layoutTiles 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:items.filter(…).map@251:91(item, index)
```

**输入**

- `item` — `item`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。
- `index` — `index`：当前列表元素下标。

**返回路径（源码直接表达式）**

- `{ item, index }`

<a id="s-251-132-251-190"></a>
### `回调:IIFE@2:1.layoutTiles.回调:items.filter(…).map(…).sort@251:132`

[源码 251–251 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L251) · ArrowFunctionExpression

比较两项以确定顺序。它属于 回调:IIFE@2:1.layoutTiles 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:items.filter(…).map(…).sort@251:132(a, b)
```

**输入**

- `a` — `a`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。
- `b` — `b`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `b.item.bytes - a.item.bytes &#124;&#124; a.index - b.index`

<a id="s-253-4-270-5"></a>
### `回调:IIFE@2:1.layoutTiles.split`

[源码 253–270 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L253) · FunctionDeclaration

选择分割方向并递归分配子矩形。

```javascript
split(group, x, y, width, height)
```

**输入**

- `group` — `group`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。
- `x` — `x`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。
- `y` — `y`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。
- `width` — `width`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。
- `height` — `height`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`result.push`、`group.reduce`、`Math.abs`、`split`、`group.slice`。

<a id="s-259-33-259-69"></a>
### `回调:IIFE@2:1.layoutTiles.split.回调:group.reduce@259:33`

[源码 259–259 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L259) · ArrowFunctionExpression

累积生成汇总值。它属于 回调:IIFE@2:1.layoutTiles.split 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:group.reduce@259:33(sum2, row)
```

**输入**

- `sum2` — `sum2`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。
- `row` — `row`：单条数据库或宿主记录。

**返回路径（源码直接表达式）**

- `sum2 + row.item.bytes`

<a id="s-276-2-294-3"></a>
### `回调:IIFE@2:1.windowMeter`

[源码 276–294 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L276) · FunctionDeclaration

把上下文占用和容量转成可显示的窗口比例与范围。

```javascript
windowMeter(meter)
```

**输入**

- `meter` — `meter`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `null`
- `{ total, capacity, free: Math.max(0, capacity - total), ratio: Math.min(1, total / capacity), items }`

静态可见返回形状（不含被调方法及展开字段的完整类型）：

- `null`
- `对象字段：total、capacity、free、ratio、items`

**直接调用**：`Number.isFinite`、`definitions.filter(…).map`、`definitions.filter`、`items.reduce`、`items.push`、`Math.max`、`Math.min`。

<a id="s-289-37-289-105"></a>
### `回调:IIFE@2:1.windowMeter.回调:definitions.filter@289:37`

[源码 289–289 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L289) · ArrowFunctionExpression

筛选保留项。它属于 回调:IIFE@2:1.windowMeter 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:definitions.filter@289:37([key])
```

**输入**

- `[key]` — `key`：当前单元、对象或字段的键。

**返回路径（源码直接表达式）**

- `Number.isFinite(composition[key]) && composition[key] > 0`

**直接调用**：`Number.isFinite`。

<a id="s-289-111-289-201"></a>
### `回调:IIFE@2:1.windowMeter.回调:definitions.filter(…).map@289:111`

[源码 289–289 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L289) · ArrowFunctionExpression

逐项生成新表示。它属于 回调:IIFE@2:1.windowMeter 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:definitions.filter(…).map@289:111([id, title, category, color])
```

**输入**

- `[id, title, category, color]` — `id`：当前模块的对象身份。；`title`：显示标题，不作为唯一身份。；`category`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。；`color`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `{ id, title, category, color, bytes: composition[id] }`

<a id="s-290-29-290-64"></a>
### `回调:IIFE@2:1.windowMeter.回调:items.reduce@290:29`

[源码 290–290 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L290) · ArrowFunctionExpression

累积生成汇总值。它属于 回调:IIFE@2:1.windowMeter 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:items.reduce@290:29(count, item)
```

**输入**

- `count` — `count`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。
- `item` — `item`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `count + item.bytes`

<a id="s-300-19-300-345"></a>
### `回调:IIFE@2:1.sourceName`

[源码 300–300 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L300) · ArrowFunctionExpression

把来源类别转换成用户能读懂的名称。

```javascript
sourceName(page)
```

**输入**

- `page` — `page`：当前生成参考页路径。

**返回路径（源码直接表达式）**

- `page.type === "request" ? "捕获请求" : page.type === "category" ? "窗口分类" : page.kind === "resource" ? "项目资源" : page.source_type === "history" ? "历史归档" : page.source_type === "result" ? "工具结果" : page.source_type && page.source_type !== "plugin"  …（表达式较长，请沿源码位置查看）`

**直接调用**：`Object.hasOwn`。

<a id="s-301-18-306-3"></a>
### `回调:IIFE@2:1.pageTitle`

[源码 301–306 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L301) · ArrowFunctionExpression

生成页的展示标题并避免只靠重复标题区分对象。

```javascript
pageTitle(page)
```

**输入**

- `page` — `page`：当前生成参考页路径。

**返回路径（源码直接表达式）**

- `seq !== void 0 ? title + " · #" + seq : title`

**直接调用**：`sourceName`、`Array.from`、`Array.from(…).slice(…).join`、`Array.from(…).slice`、`/^vctx:\/\/history\/[a-f0-9]+\/(\d+)$/u.exec`。

<a id="s-307-21-311-3"></a>
### `回调:IIFE@2:1.requestPages`

[源码 307–311 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L307) · ArrowFunctionExpression

内部辅助声明 requestPages，服务于本文件上方列出的客户端构建逻辑。输入、返回和直接调用见下方；没有独立对外权限。

```javascript
requestPages(request)
```

**输入**

- `request` — `request`：HTTP 请求或常驻协议请求对象。

**返回路径（源码直接表达式）**

- `tool && typeof tool === "object" && !Array.isArray(tool) && Object.keys(tool).length > 0 ? [...pages, tool] : pages`

**直接调用**：`Array.isArray`、`Object.keys`。

<a id="s-312-23-315-3"></a>
### `回调:IIFE@2:1.boundedPreview`

[源码 312–315 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L312) · ArrowFunctionExpression

内部辅助声明 boundedPreview，服务于本文件上方列出的客户端构建逻辑。输入、返回和直接调用见下方；没有独立对外权限。

```javascript
boundedPreview(page)
```

**输入**

- `page` — `page`：当前生成参考页路径。

**返回路径（源码直接表达式）**

- `Array.from(raw).slice(0, 32768).join("")`

**直接调用**：`Array.from(…).slice(…).join`、`Array.from(…).slice`、`Array.from`。

<a id="s-320-19-326-3"></a>
### `回调:IIFE@2:1.prettyText`

[源码 320–326 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L320) · ArrowFunctionExpression

内部辅助声明 prettyText，服务于本文件上方列出的客户端构建逻辑。输入、返回和直接调用见下方；没有独立对外权限。

```javascript
prettyText(value)
```

**输入**

- `value` — `value`：当前辅助函数要处理的值；具体类型由检查和调用者决定。

**返回路径（源码直接表达式）**

- `JSON.stringify(JSON.parse(value), null, 2)`
- `value`

**直接调用**：`JSON.stringify`、`JSON.parse`。

<a id="s-327-2-353-3"></a>
### `回调:IIFE@2:1.unifiedLineDiff`

[源码 327–353 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L327) · FunctionDeclaration

内部辅助声明 unifiedLineDiff，服务于本文件上方列出的客户端构建逻辑。输入、返回和直接调用见下方；没有独立对外权限。

```javascript
unifiedLineDiff(before, after)
```

**输入**

- `before` — `before`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。
- `after` — `after`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `{ lines: [], removed: 0, added: 0, truncated: false }`
- `{ lines: [{ kind: "@", text: header }, ...lines], removed: removed.length, added: added.length, truncated }`

静态可见返回形状（不含被调方法及展开字段的完整类型）：

- `对象字段：lines、removed、added、truncated`

**直接调用**：`prettyText(…).replace(…).split`、`prettyText(…).replace`、`prettyText`、`oldLines.slice`、`newLines.slice`、`removed.map`、`added.map`、`entries.slice`。

<a id="s-338-17-343-5"></a>
### `回调:IIFE@2:1.unifiedLineDiff.clip`

[源码 338–343 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L338) · ArrowFunctionExpression

内部辅助声明 clip，服务于本文件上方列出的客户端构建逻辑。输入、返回和直接调用见下方；没有独立对外权限。

```javascript
clip(line)
```

**输入**

- `line` — `line`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `line`
- `points.slice(0, DIFF_LINE_CHARS).join("") + "…"`

**直接调用**：`Array.from`、`points.slice(…).join`、`points.slice`。

<a id="s-345-21-345-70"></a>
### `回调:IIFE@2:1.unifiedLineDiff.回调:removed.map@345:21`

[源码 345–345 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L345) · ArrowFunctionExpression

逐项生成新表示。它属于 回调:IIFE@2:1.unifiedLineDiff 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:removed.map@345:21(line)
```

**输入**

- `line` — `line`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `{ kind: "-", text: "-" + clip(line) }`

**直接调用**：`clip`。

<a id="s-346-19-346-68"></a>
### `回调:IIFE@2:1.unifiedLineDiff.回调:added.map@346:19`

[源码 346–346 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L346) · ArrowFunctionExpression

逐项生成新表示。它属于 回调:IIFE@2:1.unifiedLineDiff 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:added.map@346:19(line)
```

**输入**

- `line` — `line`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `{ kind: "+", text: "+" + clip(line) }`

**直接调用**：`clip`。

<a id="s-354-2-608-3"></a>
### `回调:IIFE@2:1.createWorkbench`

[源码 354–608 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L354) · FunctionDeclaration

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

<a id="s-355-4-606-5"></a>
### `回调:IIFE@2:1.createWorkbench.ContextCanvas`

[源码 355–606 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L355) · FunctionDeclaration

维护选择、分页和版本交互，生成画布视图参数。

```javascript
ContextCanvas({ sessionId, live, directory, pages = [], initialMode = "actual" })
```

**输入**

- `{ sessionId, live, directory, pages = [], initialMode = "actual" }` — `sessionId`：宿主提供的稳定会话身份；模型不能跨会话覆盖。；`live`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。；`directory`：当前受控文件目录。；`pages`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。；`initialMode`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `renderCanvas({ h, button, layoutTiles: (rows) => layoutTiles(rows, aspect * (root && meter && !expanded ? meter.ratio : 1)), mapRef, inspectorRef, narrow, pageTitle, sourceName, forms, colors, mode, setMode, category, setCategory, selected, …（表达式较长，请沿源码位置查看）`

**直接调用**：`React.useState`、`React.useRef`、`React.useEffect`、`windowMeter`、`Array.isArray`、`Object.keys`、`all.filter`、`Math.min`、`Math.max`、`Math.ceil`、`[ ["contract", "宿主指令", "var(--cv-reference)"], ["history", "历史与工具结果", "var(--cv-.map(…).filter`、`[ ["contract", "宿主指令", "var(--cv-reference)"], ["history", "历史与工具结果", "var(--cv-.map`、`meter.items.map`、`meterItems.some`、`actualCategoryPages(…).map`、`actualCategoryPages`、`virtualRows.slice(…).map`、`virtualRows.slice`、`selectedBase.find`、`Map`、`requestPages(…).map`、`requestPages`、`JSON.stringify`、`requestPages(…).find`、`all.reduce`、`Number(…).toLocaleString`、`Number`、`formatSize`、`items.reduce`、`boundedPreview`、`renderCanvas`。

<a id="s-366-22-374-7"></a>
### `回调:IIFE@2:1.createWorkbench.ContextCanvas.回调:React.useEffect@366:22`

[源码 366–374 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L366) · ArrowFunctionExpression

同步 React 生命周期并清理旧订阅。它属于 回调:IIFE@2:1.createWorkbench.ContextCanvas 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:React.useEffect@366:22()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `void 0`
- 返回函数或回调，供上层后续调用；内部声明也已单独收录。

静态可见返回形状（不含被调方法及展开字段的完整类型）：

- `函数`

**直接调用**：`ResizeObserver`、`observer.observe`。

<a id="s-368-44-371-9"></a>
### `回调:IIFE@2:1.createWorkbench.ContextCanvas.回调:React.useEffect@366:22.匿名函数@368`

[源码 368–371 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L368) · ArrowFunctionExpression

在当前声明内提供一个就地转换、排序或延迟动作。它没有独立公开接口，调用条件由包围它的声明决定；具体输入与返回表达式见下方。

```javascript
匿名函数@368([entry])
```

**输入**

- `[entry]` — `entry`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`setAspect`、`setNarrow`、`mapRef.current.closest`。

<a id="s-373-15-373-42"></a>
### `回调:IIFE@2:1.createWorkbench.ContextCanvas.回调:React.useEffect@366:22.匿名函数@373`

[源码 373–373 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L373) · ArrowFunctionExpression

在当前声明内提供一个就地转换、排序或延迟动作。它没有独立公开接口，调用条件由包围它的声明决定；具体输入与返回表达式见下方。

```javascript
匿名函数@373()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `observer.disconnect()`

**直接调用**：`observer.disconnect`。

<a id="s-375-22-379-7"></a>
### `回调:IIFE@2:1.createWorkbench.ContextCanvas.回调:React.useEffect@375:22`

[源码 375–379 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L375) · ArrowFunctionExpression

同步 React 生命周期并清理旧订阅。它属于 回调:IIFE@2:1.createWorkbench.ContextCanvas 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:React.useEffect@375:22()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`dialog.showModal`、`dialog.close`。

<a id="s-384-34-384-124"></a>
### `回调:IIFE@2:1.createWorkbench.ContextCanvas.actualCategoryPages`

[源码 384–384 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L384) · ArrowFunctionExpression

内部辅助声明 actualCategoryPages，服务于本文件上方列出的客户端构建逻辑。输入、返回和直接调用见下方；没有独立对外权限。

```javascript
actualCategoryPages(id)
```

**输入**

- `id` — `id`：当前模块的对象身份。

**返回路径（源码直接表达式）**

- `id === "tools" && toolPage ? [toolPage] : actualPages.filter((p) => p.kind === id)`

**直接调用**：`actualPages.filter`。

<a id="s-384-103-384-123"></a>
### `回调:IIFE@2:1.createWorkbench.ContextCanvas.actualCategoryPages.回调:actualPages.filter@384:103`

[源码 384–384 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L384) · ArrowFunctionExpression

筛选保留项。它属于 回调:IIFE@2:1.createWorkbench.ContextCanvas.actualCategoryPages 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:actualPages.filter@384:103(p)
```

**输入**

- `p` — `p`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `p.kind === id`

<a id="s-386-37-386-279"></a>
### `回调:IIFE@2:1.createWorkbench.ContextCanvas.回调:all.filter@386:37`

[源码 386–386 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L386) · ArrowFunctionExpression

筛选保留项。它属于 回调:IIFE@2:1.createWorkbench.ContextCanvas 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:all.filter@386:37(p)
```

**输入**

- `p` — `p`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `filter === "all" &#124;&#124; filter === "resource" && p.kind === "resource" &#124;&#124; filter === "plugin" && (!p.source_type &#124;&#124; p.source_type === "plugin") &#124;&#124; filter === "history" && p.kind !== "resource" && p.source_type && p.source_type !== "plugin"`

<a id="s-393-12-393-294"></a>
### `回调:IIFE@2:1.createWorkbench.ContextCanvas.回调:[ ["contract", "宿主指令", "var(--cv-reference)"], ["history", "历史与工具结果", "var(--cv-.map@393:12`

[源码 393–393 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L393) · ArrowFunctionExpression

逐项生成新表示。它属于 回调:IIFE@2:1.createWorkbench.ContextCanvas 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:[ ["contract", "宿主指令", "var(--cv-reference)"], ["history", "历史与工具结果", "var(--cv-.map@393:12([id, title2, color])
```

**输入**

- `[id, title2, color]` — `id`：当前模块的对象身份。；`title2`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。；`color`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `{ id, title: title2, color, category: id, bytes: id === "tools" ? toolPage?.bytes ?? window2?.tools_bytes ?? 0 : id === "other" ? window2?.other_bytes ?? 0 : actualPages.filter((p) => p.kind === id).reduce((sum, p) => sum + p.bytes, 0), typ …（表达式较长，请沿源码位置查看）`

**直接调用**：`actualPages.filter(…).reduce`、`actualPages.filter`。

<a id="s-393-215-393-235"></a>
### `回调:IIFE@2:1.createWorkbench.ContextCanvas.回调:[ ["contract", "宿主指令", "var(--cv-reference)"], ["history", "历史与工具结果", "var(--cv-.map@393:12.回调:actualPages.filter@393:215`

[源码 393–393 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L393) · ArrowFunctionExpression

筛选保留项。它属于 回调:IIFE@2:1.createWorkbench.ContextCanvas 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:actualPages.filter@393:215(p)
```

**输入**

- `p` — `p`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `p.kind === id`

<a id="s-393-244-393-269"></a>
### `回调:IIFE@2:1.createWorkbench.ContextCanvas.回调:[ ["contract", "宿主指令", "var(--cv-reference)"], ["history", "历史与工具结果", "var(--cv-.map@393:12.回调:actualPages.filter(…).reduce@393:244`

[源码 393–393 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L393) · ArrowFunctionExpression

累积生成汇总值。它属于 回调:IIFE@2:1.createWorkbench.ContextCanvas 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:actualPages.filter(…).reduce@393:244(sum, p)
```

**输入**

- `sum` — `sum`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。
- `p` — `p`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `sum + p.bytes`

<a id="s-393-303-393-321"></a>
### `回调:IIFE@2:1.createWorkbench.ContextCanvas.回调:[ ["contract", "宿主指令", "var(--cv-reference)"], ["history", "历史与工具结果", "var(--cv-.map(…).filter@393:303`

[源码 393–393 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L393) · ArrowFunctionExpression

筛选保留项。它属于 回调:IIFE@2:1.createWorkbench.ContextCanvas 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:[ ["contract", "宿主指令", "var(--cv-reference)"], ["history", "历史与工具结果", "var(--cv-.map(…).filter@393:303(p)
```

**输入**

- `p` — `p`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `p.bytes > 0`

<a id="s-395-49-395-84"></a>
### `回调:IIFE@2:1.createWorkbench.ContextCanvas.回调:meter.items.map@395:49`

[源码 395–395 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L395) · ArrowFunctionExpression

逐项生成新表示。它属于 回调:IIFE@2:1.createWorkbench.ContextCanvas 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:meter.items.map@395:49(p)
```

**输入**

- `p` — `p`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `{ ...p, type: "category" }`

<a id="s-396-66-396-95"></a>
### `回调:IIFE@2:1.createWorkbench.ContextCanvas.回调:meterItems.some@396:66`

[源码 396–396 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L396) · ArrowFunctionExpression

判断是否至少一项满足条件。它属于 回调:IIFE@2:1.createWorkbench.ContextCanvas 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:meterItems.some@396:66(p)
```

**输入**

- `p` — `p`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `p.category === "tools"`

<a id="s-397-93-397-145"></a>
### `回调:IIFE@2:1.createWorkbench.ContextCanvas.回调:actualCategoryPages(…).map@397:93`

[源码 397–397 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L397) · ArrowFunctionExpression

逐项生成新表示。它属于 回调:IIFE@2:1.createWorkbench.ContextCanvas 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:actualCategoryPages(…).map@397:93(p)
```

**输入**

- `p` — `p`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `{ ...p, type: "request", injection: "raw" }`

<a id="s-397-190-397-252"></a>
### `回调:IIFE@2:1.createWorkbench.ContextCanvas.回调:virtualRows.slice(…).map@397:190`

[源码 397–397 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L397) · ArrowFunctionExpression

逐项生成新表示。它属于 回调:IIFE@2:1.createWorkbench.ContextCanvas 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:virtualRows.slice(…).map@397:190(p)
```

**输入**

- `p` — `p`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `{ ...p, type: "source", display_title: pageTitle(p) }`

**直接调用**：`pageTitle`。

<a id="s-399-99-399-124"></a>
### `回调:IIFE@2:1.createWorkbench.ContextCanvas.回调:selectedBase.find@399:99`

[源码 399–399 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L399) · ArrowFunctionExpression

找到第一项匹配项。它属于 回调:IIFE@2:1.createWorkbench.ContextCanvas 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:selectedBase.find@399:99(p)
```

**输入**

- `p` — `p`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `p.id === chosen.id`

<a id="s-402-68-402-97"></a>
### `回调:IIFE@2:1.createWorkbench.ContextCanvas.回调:requestPages(…).map@402:68`

[源码 402–402 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L402) · ArrowFunctionExpression

逐项生成新表示。它属于 回调:IIFE@2:1.createWorkbench.ContextCanvas 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:requestPages(…).map@402:68(p)
```

**输入**

- `p` — `p`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `[p.id, p.content_hash]`

<a id="s-405-28-405-70"></a>
### `回调:IIFE@2:1.createWorkbench.ContextCanvas.normalizeHash`

[源码 405–405 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L405) · ArrowFunctionExpression

规范化来源版本哈希，便于核对读取是否变化。

```javascript
normalizeHash(value)
```

**输入**

- `value` — `value`：当前辅助函数要处理的值；具体类型由检查和调用者决定。

**返回路径（源码直接表达式）**

- `value?.replace(/^sha256:/u, "")`

**直接调用**：`value.replace`。

<a id="s-406-6-413-7"></a>
### `回调:IIFE@2:1.createWorkbench.ContextCanvas.change`

[源码 406–413 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L406) · FunctionDeclaration

接收用户输入并更新当前表单或偏好状态。

```javascript
change(page)
```

**输入**

- `page` — `page`：当前生成参考页路径。

**返回路径（源码直接表达式）**

- `""`
- `"变化未知"`
- `mode === "actual" &#124;&#124; manual &#124;&#124; delivery?.coverage?.complete && page.source_type !== "plugin" ? "新收入" : "变化未知"`
- `!before ? "变化未知" : normalizeHash(before) === normalizeHash(page.content_hash) ? "内容未变" : "内容变更"`

静态可见返回形状（不含被调方法及展开字段的完整类型）：

- `string`

**直接调用**：`requestBase.get`、`Boolean`、`normalizeHash`。

<a id="s-414-24-421-7"></a>
### `回调:IIFE@2:1.createWorkbench.ContextCanvas.resetRead`

[源码 414–421 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L414) · ArrowFunctionExpression

清空旧来源的正文和分页状态。

```javascript
resetRead()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`setReadOffset`、`setHistoryOffsets`、`setReadRef`、`setPreview`、`setVersions`、`setDiff`。

<a id="s-422-6-434-7"></a>
### `回调:IIFE@2:1.createWorkbench.ContextCanvas.select`

[源码 422–434 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L422) · FunctionDeclaration

选择当前对象或路径，并清理相关旧交互状态。

```javascript
select(page)
```

**输入**

- `page` — `page`：当前生成参考页路径。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`resetRead`、`setDetailTab`、`actualCategoryPages`、`setCategory`、`setChosen`、`setDrawer`。

<a id="s-437-22-490-7"></a>
### `回调:IIFE@2:1.createWorkbench.ContextCanvas.回调:React.useEffect@437:22`

[源码 437–490 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L437) · ArrowFunctionExpression

同步 React 生命周期并清理旧订阅。它属于 回调:IIFE@2:1.createWorkbench.ContextCanvas 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:React.useEffect@437:22()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `void 0`
- 返回函数或回调，供上层后续调用；内部声明也已单独收录。
- 返回函数或回调，供上层后续调用；内部声明也已单独收录。

静态可见返回形状（不含被调方法及展开字段的完整类型）：

- `函数`

**直接调用**：`boundedPreview`、`fail`、`setPreview`、`URLSearchParams`、`Object.entries(…).filter`、`Object.entries`、`String`、`request(…).then`、`request`、`Number.isSafeInteger`。

<a id="s-442-23-444-11"></a>
### `回调:IIFE@2:1.createWorkbench.ContextCanvas.回调:React.useEffect@437:22.fail`

[源码 442–444 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L442) · ArrowFunctionExpression

立即抛出当前模块定义的受控异常。

```javascript
fail(reason)
```

**输入**

- `reason` — `reason`：保护、移动或人工评估的说明。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`setPreview`。

<a id="s-459-147-459-212"></a>
### `回调:IIFE@2:1.createWorkbench.ContextCanvas.回调:React.useEffect@437:22.回调:Object.entries(…).filter@459:147`

[源码 459–459 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L459) · ArrowFunctionExpression

筛选保留项。它属于 回调:IIFE@2:1.createWorkbench.ContextCanvas 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:Object.entries(…).filter@459:147([, value])
```

**输入**

- `[, value]` — `value`：当前辅助函数要处理的值；具体类型由检查和调用者决定。

**返回路径（源码直接表达式）**

- `value !== void 0 && value !== null && value !== ""`

<a id="s-460-55-468-11"></a>
### `回调:IIFE@2:1.createWorkbench.ContextCanvas.回调:React.useEffect@437:22.回调:request(…).then@460:55`

[源码 460–468 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L460) · ArrowFunctionExpression

处理前一异步操作成功结果。它属于 回调:IIFE@2:1.createWorkbench.ContextCanvas 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:request(…).then@460:55(result)
```

**输入**

- `result` — `result`：操作结果对象。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`fail`、`setPreview`。

<a id="s-468-13-468-94"></a>
### `回调:IIFE@2:1.createWorkbench.ContextCanvas.回调:React.useEffect@437:22.回调:request(…).then@468:13`

[源码 468–468 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L468) · ArrowFunctionExpression

处理前一异步操作成功结果。它属于 回调:IIFE@2:1.createWorkbench.ContextCanvas 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:request(…).then@468:13(error)
```

**输入**

- `error` — `error`：捕获的异常对象。

**返回路径（源码直接表达式）**

- `fail("读取完整原文失败：" + (error?.message ? String(error.message) : "请求未确认"))`

**直接调用**：`fail`、`String`。

<a id="s-469-17-471-11"></a>
### `回调:IIFE@2:1.createWorkbench.ContextCanvas.回调:React.useEffect@437:22.匿名函数@469`

[源码 469–471 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L469) · ArrowFunctionExpression

在当前声明内提供一个就地转换、排序或延迟动作。它没有独立公开接口，调用条件由包围它的声明决定；具体输入与返回表达式见下方。

```javascript
匿名函数@469()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

<a id="s-480-10-482-11"></a>
### `回调:IIFE@2:1.createWorkbench.ContextCanvas.回调:React.useEffect@437:22.回调:request(…).then@480:10`

[源码 480–482 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L480) · ArrowFunctionExpression

处理前一异步操作成功结果。它属于 回调:IIFE@2:1.createWorkbench.ContextCanvas 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:request(…).then@480:10(result)
```

**输入**

- `result` — `result`：操作结果对象。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`setPreview`。

<a id="s-483-10-485-11"></a>
### `回调:IIFE@2:1.createWorkbench.ContextCanvas.回调:React.useEffect@437:22.回调:request(…).then@483:10`

[源码 483–485 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L483) · ArrowFunctionExpression

处理前一异步操作成功结果。它属于 回调:IIFE@2:1.createWorkbench.ContextCanvas 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:request(…).then@483:10(error)
```

**输入**

- `error` — `error`：捕获的异常对象。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`setPreview`。

<a id="s-487-15-489-9"></a>
### `回调:IIFE@2:1.createWorkbench.ContextCanvas.回调:React.useEffect@437:22.匿名函数@487`

[源码 487–489 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L487) · ArrowFunctionExpression

在当前声明内提供一个就地转换、排序或延迟动作。它没有独立公开接口，调用条件由包围它的声明决定；具体输入与返回表达式见下方。

```javascript
匿名函数@487()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

<a id="s-491-112-491-139"></a>
### `回调:IIFE@2:1.createWorkbench.ContextCanvas.回调:requestPages(…).find@491:112`

[源码 491–491 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L491) · ArrowFunctionExpression

找到第一项匹配项。它属于 回调:IIFE@2:1.createWorkbench.ContextCanvas 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:requestPages(…).find@491:112(p)
```

**输入**

- `p` — `p`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `p.id === selected.id`

<a id="s-503-22-584-7"></a>
### `回调:IIFE@2:1.createWorkbench.ContextCanvas.回调:React.useEffect@503:22`

[源码 503–584 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L503) · ArrowFunctionExpression

同步 React 生命周期并清理旧订阅。它属于 回调:IIFE@2:1.createWorkbench.ContextCanvas 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:React.useEffect@503:22()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `void 0`
- 返回函数或回调，供上层后续调用；内部声明也已单独收录。

静态可见返回形状（不含被调方法及展开字段的完整类型）：

- `函数`

**直接调用**：`put`、`baselinePage.content_hash.replace`、`selected.content_hash.replace`、`IIFE`。

<a id="s-506-20-508-9"></a>
### `回调:IIFE@2:1.createWorkbench.ContextCanvas.回调:React.useEffect@503:22.put`

[源码 506–508 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L506) · ArrowFunctionExpression

内部辅助声明 put，服务于本文件上方列出的客户端构建逻辑。输入、返回和直接调用见下方；没有独立对外权限。

```javascript
put(value)
```

**输入**

- `value` — `value`：当前辅助函数要处理的值；具体类型由检查和调用者决定。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`setDiff`。

<a id="s-543-24-566-9"></a>
### `回调:IIFE@2:1.createWorkbench.ContextCanvas.回调:React.useEffect@503:22.readAll`

[源码 543–566 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L543) · ArrowFunctionExpression

内部辅助声明 readAll，服务于本文件上方列出的客户端构建逻辑。输入、返回和直接调用见下方；没有独立对外权限。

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

- `new Error("返回的原文快照不可用")`
- `new Error("原文分页未推进")`

**直接调用**：`URLSearchParams`、`String`、`request`、`Error`、`Array.from`、`points.slice(…).join`、`points.slice`、`Number`、`Number.isFinite`。

<a id="s-567-9-580-9"></a>
### `回调:IIFE@2:1.createWorkbench.ContextCanvas.回调:React.useEffect@503:22.回调:IIFE@567:9`

[源码 567–580 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L567) · ArrowFunctionExpression

执行 IIFE 在此位置委托的工作。它属于 回调:IIFE@2:1.createWorkbench.ContextCanvas 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
async 回调:IIFE@567:9()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`Promise.all`、`readAll`、`unifiedLineDiff`、`put`、`String`。

<a id="s-581-15-583-9"></a>
### `回调:IIFE@2:1.createWorkbench.ContextCanvas.回调:React.useEffect@503:22.匿名函数@581`

[源码 581–583 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L581) · ArrowFunctionExpression

在当前声明内提供一个就地转换、排序或延迟动作。它没有独立公开接口，调用条件由包围它的声明决定；具体输入与返回表达式见下方。

```javascript
匿名函数@581()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

<a id="s-587-27-596-7"></a>
### `回调:IIFE@2:1.createWorkbench.ContextCanvas.loadVersions`

[源码 587–596 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L587) · ArrowFunctionExpression

加载当前页或资源的固定历史版本入口。

```javascript
async loadVersions()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`URLSearchParams`、`request`、`setVersions`。

<a id="s-597-22-597-148"></a>
### `回调:IIFE@2:1.createWorkbench.ContextCanvas.measure`

[源码 597–597 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L597) · ArrowFunctionExpression

观察容器尺寸并更新画布布局依据。

```javascript
measure(value)
```

**输入**

- `value` — `value`：当前辅助函数要处理的值；具体类型由检查和调用者决定。

**返回路径（源码直接表达式）**

- `root && meter ? Number(value).toLocaleString("en-US", { maximumFractionDigits: 0 }) + " tokens" : formatSize(value)`

**直接调用**：`Number(…).toLocaleString`、`Number`、`formatSize`。

<a id="s-598-38-598-105"></a>
### `回调:IIFE@2:1.createWorkbench.ContextCanvas.回调:all.reduce@598:38`

[源码 598–598 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L598) · ArrowFunctionExpression

累积生成汇总值。它属于 回调:IIFE@2:1.createWorkbench.ContextCanvas 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:all.reduce@598:38(sum, page)
```

**输入**

- `sum` — `sum`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。
- `page` — `page`：当前生成参考页路径。

**返回路径（源码直接表达式）**

- `sum + (Number.isFinite(page.bytes) ? page.bytes : 0)`

**直接调用**：`Number.isFinite`。

<a id="s-599-21-599-138"></a>
### `回调:IIFE@2:1.createWorkbench.ContextCanvas.button`

[源码 599–599 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L599) · ArrowFunctionExpression

创建画布内带当前状态的操作按钮。

```javascript
button(title2, click, props = {})
```

**输入**

- `title2` — `title2`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。
- `click` — `click`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。
- `props = {}` — `props`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `h("button", { type: "button", className: "cv-btn", onClick: click, ...props }, title2)`

**直接调用**：`h`。

<a id="s-600-24-600-113"></a>
### `回调:IIFE@2:1.createWorkbench.ContextCanvas.tileLabel`

[源码 600–600 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L600) · ArrowFunctionExpression

生成包含来源和大小信息的页块标签。

```javascript
tileLabel(page)
```

**输入**

- `page` — `page`：当前生成参考页路径。

**返回路径（源码直接表达式）**

- `page.type === "category" ? "分类 · 点击展开" : forms[page.injection] ?? forms.unknown`

<a id="s-602-196-602-217"></a>
### `回调:IIFE@2:1.createWorkbench.ContextCanvas.回调:items.reduce@602:196`

[源码 602–602 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L602) · ArrowFunctionExpression

累积生成汇总值。它属于 回调:IIFE@2:1.createWorkbench.ContextCanvas 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:items.reduce@602:196(n, p)
```

**输入**

- `n` — `n`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。
- `p` — `p`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `n + p.bytes`

<a id="s-605-52-605-136"></a>
### `回调:IIFE@2:1.createWorkbench.ContextCanvas.layoutTiles`

[源码 605–605 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L605) · ArrowFunctionExpression

根据可用矩形和有效权重递归分配页块。

```javascript
layoutTiles(rows)
```

**输入**

- `rows` — `rows`：从数据库或宿主读取的记录列表。

**返回路径（源码直接表达式）**

- `layoutTiles(rows, aspect * (root && meter && !expanded ? meter.ratio : 1))`

**直接调用**：`layoutTiles`。

<a id="s-611-2-623-3"></a>
### `回调:IIFE@2:1.http`

[源码 611–623 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L611) · FunctionDeclaration

发起同源 HTTP 请求，解析 JSON 并核对服务返回状态。

```javascript
async http(path, options = {})
```

**输入**

- `path` — `path`：资源相对路径；存储构造器中表示数据库路径。
- `options = {}` — `options`：当前入口支持的可选字段对象；不意味着任意键都接受。

**返回路径（源码直接表达式）**

- `value`

**当前声明直接抛出的异常**（被调方法还可能向上传播异常）

- `Object.assign(new Error(value.error ?? "请求未确认"), { code: value.error_code })`

**直接调用**：`AbortController`、`setTimeout`、`fetch`、`response.json`、`Object.assign`、`Error`、`clearTimeout`。

<a id="s-613-31-613-55"></a>
### `回调:IIFE@2:1.http.回调:setTimeout@613:31`

[源码 613–613 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L613) · ArrowFunctionExpression

在计时结束时处理当前等待。它属于 回调:IIFE@2:1.http 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:setTimeout@613:31()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `controller.abort()`

**直接调用**：`controller.abort`。

<a id="s-624-13-624-152"></a>
### `回调:IIFE@2:1.post`

[源码 624–624 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L624) · ArrowFunctionExpression

用 JSON 正文发起同源 POST。

```javascript
post(path, body)
```

**输入**

- `path` — `path`：资源相对路径；存储构造器中表示数据库路径。
- `body` — `body`：请求正文或响应正文。

**返回路径（源码直接表达式）**

- `http(path, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body), timeoutMs: 6e4 })`

**直接调用**：`http`、`JSON.stringify`。

<a id="s-625-14-625-146"></a>
### `回调:IIFE@2:1.query`

[源码 625–625 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L625) · ArrowFunctionExpression

将非空查询参数编码到 URL。

```javascript
query(path, params)
```

**输入**

- `path` — `path`：资源相对路径；存储构造器中表示数据库路径。
- `params` — `params`：当前入口允许的参数对象。

**返回路径（源码直接表达式）**

- `path + "?" + new URLSearchParams(Object.entries(params).filter(([, value]) => value !== void 0 && value !== null))`

**直接调用**：`URLSearchParams`、`Object.entries(…).filter`、`Object.entries`。

<a id="s-625-95-625-144"></a>
### `回调:IIFE@2:1.query.回调:Object.entries(…).filter@625:95`

[源码 625–625 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L625) · ArrowFunctionExpression

筛选保留项。它属于 回调:IIFE@2:1.query 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:Object.entries(…).filter@625:95([, value])
```

**输入**

- `[, value]` — `value`：当前辅助函数要处理的值；具体类型由检查和调用者决定。

**返回路径（源码直接表达式）**

- `value !== void 0 && value !== null`

<a id="s-626-18-626-114"></a>
### `回调:IIFE@2:1.requestId`

[源码 626–626 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L626) · ArrowFunctionExpression

创建一次显式写意图的请求身份，重试应复用原身份。

```javascript
requestId()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `window.crypto?.randomUUID?.() ?? ˋui-${Date.now()}-${Math.random().toString(36).slice(2)}ˋ`

**直接调用**：`window.crypto.randomUUID`、`Date.now`、`Math.random(…).toString(…).slice`、`Math.random(…).toString`、`Math.random`。

<a id="s-628-2-636-3"></a>
### `回调:IIFE@2:1.normalizePrefs`

[源码 628–636 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L628) · FunctionDeclaration

把浏览器保存的偏好清理为支持的字段和值。

```javascript
normalizePrefs(input = {})
```

**输入**

- `input = {}` — `input`：工具/HTTP 参数对象；vctx 外层 input 字段则是编码后的 JSON 字符串。

**返回路径（源码直接表达式）**

- `value`

**直接调用**：`Number.isFinite`、`Math.max`、`Math.min`、`Math.round`。

<a id="s-637-2-665-3"></a>
### `回调:IIFE@2:1.createPreferences`

[源码 637–665 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L637) · FunctionDeclaration

创建浏览器展示偏好存储与订阅器。

```javascript
createPreferences(storage)
```

**输入**

- `storage` — `storage`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `{ get: () => value, subscribe(listener) { listeners.add(listener); return () => listeners.delete(listener); }, save(patch) { value = normalizePrefs({ ...value, ...patch }); let persisted = false; try { if (storage?.setItem) { storage.setIte …（表达式较长，请沿源码位置查看）`

静态可见返回形状（不含被调方法及展开字段的完整类型）：

- `对象字段：get、subscribe、save`

**直接调用**：`Set`、`JSON.parse`、`storage.getItem`、`normalizePrefs`。

<a id="s-646-11-646-22"></a>
### `回调:IIFE@2:1.createPreferences.get`

[源码 646–646 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L646) · ArrowFunctionExpression

读取当前存储、宿主服务或偏好对象中的指定值。

```javascript
get()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `value`

<a id="s-647-15-650-7"></a>
### `回调:IIFE@2:1.createPreferences.subscribe`

[源码 647–650 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L647) · FunctionExpression

注册状态变化监听并返回取消订阅方法。

```javascript
subscribe(listener)
```

**输入**

- `listener` — `listener`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- 返回函数或回调，供上层后续调用；内部声明也已单独收录。

静态可见返回形状（不含被调方法及展开字段的完整类型）：

- `函数`

**直接调用**：`listeners.add`。

<a id="s-649-15-649-47"></a>
### `回调:IIFE@2:1.createPreferences.subscribe.匿名函数@649`

[源码 649–649 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L649) · ArrowFunctionExpression

在当前声明内提供一个就地转换、排序或延迟动作。它没有独立公开接口，调用条件由包围它的声明决定；具体输入与返回表达式见下方。

```javascript
匿名函数@649()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `listeners.delete(listener)`

**直接调用**：`listeners.delete`。

<a id="s-651-10-663-7"></a>
### `回调:IIFE@2:1.createPreferences.save`

[源码 651–663 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L651) · FunctionExpression

保存当前面板或偏好中的显式修改。

```javascript
save(patch)
```

**输入**

- `patch` — `patch`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `persisted`

**直接调用**：`normalizePrefs`、`storage.setItem`、`JSON.stringify`、`listener`。

<a id="s-666-2-727-3"></a>
### `回调:IIFE@2:1.createHooks`

[源码 666–727 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L666) · FunctionDeclaration

创建查询与写命令的 React hooks。

```javascript
createHooks(React)
```

**输入**

- `React` — `React`：宿主提供的 React 实例。

**返回路径（源码直接表达式）**

- `{ useQuery, useCommand }`

静态可见返回形状（不含被调方法及展开字段的完整类型）：

- `对象字段：useQuery、useCommand`

<a id="s-667-4-692-5"></a>
### `回调:IIFE@2:1.createHooks.useQuery`

[源码 667–692 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L667) · FunctionDeclaration

加载、轮询并更新当前查询状态，同时处理失效响应。

```javascript
useQuery(url, interval = 0)
```

**输入**

- `url` — `url`：当前请求 URL。
- `interval = 0` — `interval`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `{ ...state.url === url ? state : { loading: true }, refresh: () => setEpoch((n) => n + 1) }`

静态可见返回形状（不含被调方法及展开字段的完整类型）：

- `对象字段：...展开来源、refresh`

**直接调用**：`React.useState`、`React.useEffect`。

<a id="s-670-22-690-7"></a>
### `回调:IIFE@2:1.createHooks.useQuery.回调:React.useEffect@670:22`

[源码 670–690 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L670) · ArrowFunctionExpression

同步 React 生命周期并清理旧订阅。它属于 回调:IIFE@2:1.createHooks.useQuery 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:React.useEffect@670:22()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- 返回函数或回调，供上层后续调用；内部声明也已单独收录。

静态可见返回形状（不含被调方法及展开字段的完整类型）：

- `函数`

**直接调用**：`load`、`setInterval`。

<a id="s-672-21-683-9"></a>
### `回调:IIFE@2:1.createHooks.useQuery.回调:React.useEffect@670:22.load`

[源码 672–683 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L672) · ArrowFunctionExpression

加载当前选中查询的最新数据。

```javascript
async load()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`http`、`setState`、`Date.now`。

<a id="s-679-33-679-120"></a>
### `回调:IIFE@2:1.createHooks.useQuery.回调:React.useEffect@670:22.load.回调:setState@679:33`

[源码 679–679 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L679) · ArrowFunctionExpression

执行 setState 在此位置委托的工作。它属于 回调:IIFE@2:1.createHooks.useQuery 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:setState@679:33(old)
```

**输入**

- `old` — `old`：更新前的对象版本或视图。

**返回路径（源码直接表达式）**

- `{ ...old.url === url ? old : {}, url, loading: false, error: error.message }`

<a id="s-686-15-689-9"></a>
### `回调:IIFE@2:1.createHooks.useQuery.回调:React.useEffect@670:22.匿名函数@686`

[源码 686–689 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L686) · ArrowFunctionExpression

在当前声明内提供一个就地转换、排序或延迟动作。它没有独立公开接口，调用条件由包围它的声明决定；具体输入与返回表达式见下方。

```javascript
匿名函数@686()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`clearInterval`。

<a id="s-691-74-691-102"></a>
### `回调:IIFE@2:1.createHooks.useQuery.refresh`

[源码 691–691 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L691) · ArrowFunctionExpression

重读当前投影或查询，核对是否仍属于原会话。

```javascript
refresh()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `setEpoch((n) => n + 1)`

**直接调用**：`setEpoch`。

<a id="s-691-89-691-101"></a>
### `回调:IIFE@2:1.createHooks.useQuery.refresh.回调:setEpoch@691:89`

[源码 691–691 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L691) · ArrowFunctionExpression

执行 setEpoch 在此位置委托的工作。它属于 回调:IIFE@2:1.createHooks.useQuery.refresh 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:setEpoch@691:89(n)
```

**输入**

- `n` — `n`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `n + 1`

<a id="s-693-4-725-5"></a>
### `回调:IIFE@2:1.createHooks.useCommand`

[源码 693–725 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L693) · FunctionDeclaration

维护提交中、成功、失败和未确认写入状态。

```javascript
useCommand()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `{ ...status, execute, acknowledge() { ref.current.attempt = null; ref.current.uncertain = false; setStatus({ message: "已结束上次尝试。" }); } }`

静态可见返回形状（不含被调方法及展开字段的完整类型）：

- `对象字段：...展开来源、execute、acknowledge`

**直接调用**：`React.useRef`、`React.useState`。

<a id="s-696-6-719-7"></a>
### `回调:IIFE@2:1.createHooks.useCommand.execute`

[源码 696–719 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L696) · FunctionDeclaration

执行已验证操作或消费者回调，传播当前模块生命周期约束。

```javascript
async execute(path, body)
```

**输入**

- `path` — `path`：资源相对路径；存储构造器中表示数据库路径。
- `body` — `body`：请求正文或响应正文。

**返回路径（源码直接表达式）**

- `null`
- `result`

静态可见返回形状（不含被调方法及展开字段的完整类型）：

- `null`

**直接调用**：`JSON.stringify`、`Object.fromEntries`、`Object.entries(…).filter`、`Object.entries`、`setStatus`、`structuredClone`、`post`。

<a id="s-698-94-698-125"></a>
### `回调:IIFE@2:1.createHooks.useCommand.execute.回调:Object.entries(…).filter@698:94`

[源码 698–698 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L698) · ArrowFunctionExpression

筛选保留项。它属于 回调:IIFE@2:1.createHooks.useCommand.execute 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:Object.entries(…).filter@698:94([key])
```

**输入**

- `[key]` — `key`：当前单元、对象或字段的键。

**返回路径（源码直接表达式）**

- `key !== "request_id"`

<a id="s-720-46-724-7"></a>
### `回调:IIFE@2:1.createHooks.useCommand.acknowledge`

[源码 720–724 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L720) · FunctionExpression

确认已显示的命令状态，使后续显式意图可重新开始。

```javascript
acknowledge()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`setStatus`。

<a id="s-730-13-730-196"></a>
### `回调:IIFE@2:1.size`

[源码 730–730 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L730) · ArrowFunctionExpression

将字节数格式化为 B、KB、MB；缺少有效值时显示未知，门对象同名 getter 则返回占用数。

```javascript
size(value)
```

**输入**

- `value` — `value`：当前辅助函数要处理的值；具体类型由检查和调用者决定。

**返回路径（源码直接表达式）**

- `!Number.isFinite(value) ? "未知" : value >= 1048576 ? ˋ${(value / 1048576).toFixed(1)} MBˋ : value >= 1024 ? ˋ${(value / 1024).toFixed(1)} KBˋ : ˋ${value.toLocaleString()} Bˋ`

**直接调用**：`Number.isFinite`、`value / 1048576.toFixed`、`value / 1024.toFixed`、`value.toLocaleString`。

<a id="s-731-13-731-119"></a>
### `回调:IIFE@2:1.time`

[源码 731–731 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L731) · ArrowFunctionExpression

把有效时间格式化为本地可读字符串，缺失时保留未记录。

```javascript
time(value)
```

**输入**

- `value` — `value`：当前辅助函数要处理的值；具体类型由检查和调用者决定。

**返回路径（源码直接表达式）**

- `Number.isFinite(value) ? new Date(value).toLocaleTimeString("zh-CN", { hour12: false }) : "未记录"`

**直接调用**：`Number.isFinite`、`Date(…).toLocaleTimeString`、`Date`。

<a id="s-732-2-750-3"></a>
### `回调:IIFE@2:1.createPrimitives`

[源码 732–750 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L732) · FunctionDeclaration

创建基础 React 展示控件。

```javascript
createPrimitives(h)
```

**输入**

- `h` — `h`：React 元素创建函数。

**返回路径（源码直接表达式）**

- `{ Button, Card, Notice, Field, Toggle, Details }`

静态可见返回形状（不含被调方法及展开字段的完整类型）：

- `对象字段：Button、Card、Notice、Field、Toggle、Details`

<a id="s-733-19-733-119"></a>
### `回调:IIFE@2:1.createPrimitives.Button`

[源码 733–733 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L733) · ArrowFunctionExpression

渲染具有当前可用状态和点击行为的按钮。

```javascript
Button({ children, ...props })
```

**输入**

- `{ children, ...props }` — `children`：React 子元素或待遍历子节点。；`props`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `h("button", { type: "button", className: "cv-btn", ...props }, children)`

**直接调用**：`h`。

<a id="s-734-17-734-167"></a>
### `回调:IIFE@2:1.createPrimitives.Card`

[源码 734–734 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L734) · ArrowFunctionExpression

渲染可复用内容容器。

```javascript
Card({ title, hint, children })
```

**输入**

- `{ title, hint, children }` — `title`：显示标题，不作为唯一身份。；`hint`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。；`children`：React 子元素或待遍历子节点。

**返回路径（源码直接表达式）**

- `h("section", { className: "cv-card" }, h("h3", null, title), hint && h("p", { className: "cv-small" }, hint), children)`

**直接调用**：`h`。

<a id="s-735-19-740-5"></a>
### `回调:IIFE@2:1.createPrimitives.Notice`

[源码 735–740 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L735) · ArrowFunctionExpression

显示提示、错误或等待状态。

```javascript
Notice({ state })
```

**输入**

- `{ state }` — `state`：当前账本/流程状态。

**返回路径（源码直接表达式）**

- `h( "div", { role: state.error ? "alert" : "status", className: state.error ? "cv-notice" : "cv-small" }, state.busy ? "正在保存…" : state.error ?? state.message ?? "", state.error && state.acknowledge && h(Button, { onClick: state.acknowledge } …（表达式较长，请沿源码位置查看）`

**直接调用**：`h`。

<a id="s-741-18-746-5"></a>
### `回调:IIFE@2:1.createPrimitives.Field`

[源码 741–746 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L741) · ArrowFunctionExpression

渲染带标签的输入字段并转发修改。

```javascript
Field({ label, value, change, type = "text", ...props })
```

**输入**

- `{ label, value, change, type = "text", ...props }` — `label`：用户可读的标签，或验证错误的字段名。；`value`：当前辅助函数要处理的值；具体类型由检查和调用者决定。；`change`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。；`type`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。；`props`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `h( "label", { className: "cv-field" }, h("span", null, label), h(type === "textarea" ? "textarea" : "input", { type: type === "textarea" ? void 0 : type, value, onChange: (event) => change(event.target.value), ...props }) )`

**直接调用**：`h`。

<a id="s-745-114-745-151"></a>
### `回调:IIFE@2:1.createPrimitives.Field.onChange`

[源码 745–745 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L745) · ArrowFunctionExpression

响应此位置的输入变化，更新组件绑定的字段。

```javascript
onChange(event)
```

**输入**

- `event` — `event`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `change(event.target.value)`

**直接调用**：`change`。

<a id="s-747-19-747-202"></a>
### `回调:IIFE@2:1.createPrimitives.Toggle`

[源码 747–747 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L747) · ArrowFunctionExpression

渲染布尔开关并转发修改。

```javascript
Toggle({ label, checked, change, disabled })
```

**输入**

- `{ label, checked, change, disabled }` — `label`：用户可读的标签，或验证错误的字段名。；`checked`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。；`change`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。；`disabled`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `h("label", { className: "cv-toggle" }, h("input", { type: "checkbox", checked, disabled, onChange: (e) => change(e.target.checked) }), label)`

**直接调用**：`h`。

<a id="s-747-160-747-191"></a>
### `回调:IIFE@2:1.createPrimitives.Toggle.onChange`

[源码 747–747 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L747) · ArrowFunctionExpression

响应此位置的输入变化，更新组件绑定的字段。

```javascript
onChange(e)
```

**输入**

- `e` — `e`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `change(e.target.checked)`

**直接调用**：`change`。

<a id="s-748-20-748-146"></a>
### `回调:IIFE@2:1.createPrimitives.Details`

[源码 748–748 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L748) · ArrowFunctionExpression

渲染可展开的详细内容。

```javascript
Details({ title = "查看诊断数据", value })
```

**输入**

- `{ title = "查看诊断数据", value }` — `title`：显示标题，不作为唯一身份。；`value`：当前辅助函数要处理的值；具体类型由检查和调用者决定。

**返回路径（源码直接表达式）**

- `h("details", null, h("summary", null, title), h("pre", null, JSON.stringify(value, null, 2)))`

**直接调用**：`h`、`JSON.stringify`。

<a id="s-753-2-1038-3"></a>
### `回调:IIFE@2:1.createPanels`

[源码 753–1038 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L753) · FunctionDeclaration

创建各类业务面板组件。

```javascript
createPanels({ React, h, ui, hooks, size: size2, time: time2 })
```

**输入**

- `{ React, h, ui, hooks, size: size2, time: time2 }` — `React`：宿主提供的 React 实例。；`h`：React 元素创建函数。；`ui`：宿主公开 UI 组件。；`hooks`：由运行层创建的查询和命令 hooks。；`size2`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。；`time2`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `{ Activity, Preferences, Parameters, HistoryActions, TaskPanel, Sources, Operations, Snapshots, Policy }`

静态可见返回形状（不含被调方法及展开字段的完整类型）：

- `对象字段：Activity、Preferences、Parameters、HistoryActions、TaskPanel、Sources、Operations、Snapshots、Policy`

<a id="s-756-4-768-5"></a>
### `回调:IIFE@2:1.createPanels.Activity`

[源码 756–768 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L756) · FunctionDeclaration

显示有时间和回执依据的活动记录。

```javascript
Activity({ model })
```

**输入**

- `{ model }` — `model`：可选本地语义模型名称或路径。

**返回路径（源码直接表达式）**

- `h( Card, { title: "变化记录", hint: "回执中的变化量与来源大小分别计量；排队和未确认操作不计收益。" }, h("div", { className: "cv-metrics" }, ...[["已确认缩减", size2(model.activity?.confirmed_reduction_bytes)], ["待执行", model.activity?.queued ?? 0], ["待核对", model.activity?.failed  …（表达式较长，请沿源码位置查看）`

**直接调用**：`React.useState`、`events.find`、`h`、`[["已确认缩减", size2(model.activity?.confirmed_reduction_bytes)], ["待执行", model.acti.map`、`size2`、`events.slice(…).map`、`events.slice`。

<a id="s-759-30-759-54"></a>
### `回调:IIFE@2:1.createPanels.Activity.回调:events.find@759:30`

[源码 759–759 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L759) · ArrowFunctionExpression

找到第一项匹配项。它属于 回调:IIFE@2:1.createPanels.Activity 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:events.find@759:30(e)
```

**输入**

- `e` — `e`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `e.id === selected`

<a id="s-763-191-763-306"></a>
### `回调:IIFE@2:1.createPanels.Activity.回调:[["已确认缩减", size2(model.activity?.confirmed_reduction_bytes)], ["待执行", model.acti.map@763:191`

[源码 763–763 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L763) · ArrowFunctionExpression

逐项生成新表示。它属于 回调:IIFE@2:1.createPanels.Activity 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:[["已确认缩减", size2(model.activity?.confirmed_reduction_bytes)], ["待执行", model.acti.map@763:191([title, value])
```

**输入**

- `[title, value]` — `title`：显示标题，不作为唯一身份。；`value`：当前辅助函数要处理的值；具体类型由检查和调用者决定。

**返回路径（源码直接表达式）**

- `h("div", { key: title }, h("span", { className: "cv-small" }, title), h("strong", null, value))`

**直接调用**：`h`。

<a id="s-764-79-764-229"></a>
### `回调:IIFE@2:1.createPanels.Activity.回调:events.slice(…).map@764:79`

[源码 764–764 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L764) · ArrowFunctionExpression

逐项生成新表示。它属于 回调:IIFE@2:1.createPanels.Activity 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:events.slice(…).map@764:79(event)
```

**输入**

- `event` — `event`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `h(Button, { key: event.id, onClick: () => choose(event.id) }, ˋ${time2(event.created_at)} · ${event.title &#124;&#124; event.kind} · ${event.state}ˋ)`

**直接调用**：`h`、`time2`。

<a id="s-764-126-764-148"></a>
### `回调:IIFE@2:1.createPanels.Activity.回调:events.slice(…).map@764:79.onClick`

[源码 764–764 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L764) · ArrowFunctionExpression

响应此位置的点击事件，调用当前组件绑定的动作。

```javascript
onClick()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `choose(event.id)`

**直接调用**：`choose`。

<a id="s-769-4-781-5"></a>
### `回调:IIFE@2:1.createPanels.Preferences`

[源码 769–781 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L769) · FunctionDeclaration

显示并保存浏览器展示偏好。

```javascript
Preferences({ value, save })
```

**输入**

- `{ value, save }` — `value`：当前辅助函数要处理的值；具体类型由检查和调用者决定。；`save`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `h( Card, { title: "展示偏好", hint: "作用于当前浏览器，自动保存。会话开关在输入框旁控制。" }, ...[["enabled", "启用工作台"], ["showTab", "会话标签页"], ["showPanel", "右侧面板"], ["compact", "紧凑布局"]].map(([key, label]) => h(Toggle, { key, label, checked: value[key], change: (checked) …（表达式较长，请沿源码位置查看）`

**直接调用**：`React.useState`、`h`、`[["enabled", "启用工作台"], ["showTab", "会话标签页"], ["showPanel", "右侧面板"], ["compact", .map`。

<a id="s-771-21-771-92"></a>
### `回调:IIFE@2:1.createPanels.Preferences.change`

[源码 771–771 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L771) · ArrowFunctionExpression

接收用户输入并更新当前表单或偏好状态。

```javascript
change(patch)
```

**输入**

- `patch` — `patch`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `setNotice(save(patch) ? "设置已保存，立即生效。" : "当前页面已生效，但浏览器保存失败。")`

**直接调用**：`setNotice`、`save`。

<a id="s-775-104-775-217"></a>
### `回调:IIFE@2:1.createPanels.Preferences.回调:[["enabled", "启用工作台"], ["showTab", "会话标签页"], ["showPanel", "右侧面板"], ["compact", .map@775:104`

[源码 775–775 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L775) · ArrowFunctionExpression

逐项生成新表示。它属于 回调:IIFE@2:1.createPanels.Preferences 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:[["enabled", "启用工作台"], ["showTab", "会话标签页"], ["showPanel", "右侧面板"], ["compact", .map@775:104([key, label])
```

**输入**

- `[key, label]` — `key`：当前单元、对象或字段的键。；`label`：用户可读的标签，或验证错误的字段名。

**返回路径（源码直接表达式）**

- `h(Toggle, { key, label, checked: value[key], change: (checked) => change({ [key]: checked }) })`

**直接调用**：`h`。

<a id="s-775-175-775-214"></a>
### `回调:IIFE@2:1.createPanels.Preferences.回调:[["enabled", "启用工作台"], ["showTab", "会话标签页"], ["showPanel", "右侧面板"], ["compact", .map@775:104.change`

[源码 775–775 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L775) · ArrowFunctionExpression

接收用户输入并更新当前表单或偏好状态。

```javascript
change(checked)
```

**输入**

- `checked` — `checked`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `change({ [key]: checked })`

**直接调用**：`change`。

<a id="s-776-109-776-157"></a>
### `回调:IIFE@2:1.createPanels.Preferences.change`

[源码 776–776 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L776) · ArrowFunctionExpression

接收用户输入并更新当前表单或偏好状态。

```javascript
change(n)
```

**输入**

- `n` — `n`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `n !== "" && change({ events: Number(n) })`

**直接调用**：`change`、`Number`。

<a id="s-777-109-777-160"></a>
### `回调:IIFE@2:1.createPanels.Preferences.change`

[源码 777–777 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L777) · ArrowFunctionExpression

接收用户输入并更新当前表单或偏好状态。

```javascript
change(n)
```

**输入**

- `n` — `n`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `n !== "" && change({ refreshMs: Number(n) })`

**直接调用**：`change`、`Number`。

<a id="s-778-29-778-51"></a>
### `回调:IIFE@2:1.createPanels.Preferences.onClick`

[源码 778–778 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L778) · ArrowFunctionExpression

响应此位置的点击事件，调用当前组件绑定的动作。

```javascript
onClick()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `change(defaults)`

**直接调用**：`change`。

<a id="s-782-4-824-5"></a>
### `回调:IIFE@2:1.createPanels.Parameters`

[源码 782–824 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L782) · FunctionDeclaration

显示预算、水位和调度参数并提交修改。

```javascript
Parameters({ sessionId, model, reload })
```

**输入**

- `{ sessionId, model, reload }` — `sessionId`：宿主提供的稳定会话身份；模型不能跨会话覆盖。；`model`：可选本地语义模型名称或路径。；`reload`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `h( "div", { className: "cv-section-stack" }, h( Card, { title: "调度策略", hint: "保存后在下一次满足条件的模型步骤或维护检查生效。" }, ...[["l1_enabled", "自动归档聊天与工具历史"], ["l2_enabled", "自动整理插件在线页"], ["l1_open_results_enabled", "长任务外置已完成读取结果"], ["evidence_directory_ena …（表达式较长，请沿源码位置查看）`

**直接调用**：`useCommand`、`React.useState`、`Number.isSafeInteger`、`Number`、`h`、`[["l1_enabled", "自动归档聊天与工具历史"], ["l2_enabled", "自动整理插件在线页"], ["l1_open_results_e.map`、`[65536, 131072, 262144, 0].map`、`[["session_max_tokens", "会话容量"], ["project_max_tokens", "项目容量"], ["high_watermar.map`、`[["contextIntegration", "窗口计量"], ["requestAdmission", "请求准入"], ["nativeEvidence".map`。

<a id="s-785-20-787-7"></a>
### `回调:IIFE@2:1.createPanels.Parameters.write`

[源码 785–787 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L785) · ArrowFunctionExpression

提交当前参数/页面的显式写入；具体字段见所在模块签名。

```javascript
async write(path, body)
```

**输入**

- `path` — `path`：资源相对路径；存储构造器中表示数据库路径。
- `body` — `body`：请求正文或响应正文。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`command.execute`、`reload`。

<a id="s-788-24-788-83"></a>
### `回调:IIFE@2:1.createPanels.Parameters.configure`

[源码 788–788 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L788) · ArrowFunctionExpression

校验并更新当前模块支持的策略参数。

```javascript
configure(key, value)
```

**输入**

- `key` — `key`：当前单元、对象或字段的键。
- `value` — `value`：当前辅助函数要处理的值；具体类型由检查和调用者决定。

**返回路径（源码直接表达式）**

- `write("/vctx/automation", { [key]: value })`

**直接调用**：`write`。

<a id="s-798-212-798-384"></a>
### `回调:IIFE@2:1.createPanels.Parameters.回调:[["l1_enabled", "自动归档聊天与工具历史"], ["l2_enabled", "自动整理插件在线页"], ["l1_open_results_e.map@798:212`

[源码 798–798 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L798) · ArrowFunctionExpression

逐项生成新表示。它属于 回调:IIFE@2:1.createPanels.Parameters 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:[["l1_enabled", "自动归档聊天与工具历史"], ["l2_enabled", "自动整理插件在线页"], ["l1_open_results_e.map@798:212([key, label])
```

**输入**

- `[key, label]` — `key`：当前单元、对象或字段的键。；`label`：用户可读的标签，或验证错误的字段名。

**返回路径（源码直接表达式）**

- `h(Toggle, { key, label, checked: config?.[key] === true, disabled: command.busy &#124;&#124; typeof config?.[key] !== "boolean", change: (v) => configure(key, v) })`

**直接调用**：`h`。

<a id="s-798-357-798-381"></a>
### `回调:IIFE@2:1.createPanels.Parameters.回调:[["l1_enabled", "自动归档聊天与工具历史"], ["l2_enabled", "自动整理插件在线页"], ["l1_open_results_e.map@798:212.change`

[源码 798–798 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L798) · ArrowFunctionExpression

接收用户输入并更新当前表单或偏好状态。

```javascript
change(v)
```

**输入**

- `v` — `v`：画布当前视图参数。

**返回路径（源码直接表达式）**

- `configure(key, v)`

**直接调用**：`configure`。

<a id="s-800-81-800-245"></a>
### `回调:IIFE@2:1.createPanels.Parameters.回调:[65536, 131072, 262144, 0].map@800:81`

[源码 800–800 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L800) · ArrowFunctionExpression

逐项生成新表示。它属于 回调:IIFE@2:1.createPanels.Parameters 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:[65536, 131072, 262144, 0].map@800:81(value)
```

**输入**

- `value` — `value`：当前辅助函数要处理的值；具体类型由检查和调用者决定。

**返回路径（源码直接表达式）**

- `h(Button, { key: value, disabled: command.busy &#124;&#124; !config, onClick: () => configure("l1_input_budget", value) }, value ? ˋ${value / 1024} Kiˋ : "跟随模型窗口")`

**直接调用**：`h`。

<a id="s-800-160-800-201"></a>
### `回调:IIFE@2:1.createPanels.Parameters.回调:[65536, 131072, 262144, 0].map@800:81.onClick`

[源码 800–800 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L800) · ArrowFunctionExpression

响应此位置的点击事件，调用当前组件绑定的动作。

```javascript
onClick()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `configure("l1_input_budget", value)`

**直接调用**：`configure`。

<a id="s-807-143-813-12"></a>
### `回调:IIFE@2:1.createPanels.Parameters.回调:[["session_max_tokens", "会话容量"], ["project_max_tokens", "项目容量"], ["high_watermar.map@807:143`

[源码 807–813 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L807) · ArrowFunctionExpression

逐项生成新表示。它属于 回调:IIFE@2:1.createPanels.Parameters 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:[["session_max_tokens", "会话容量"], ["project_max_tokens", "项目容量"], ["high_watermar.map@807:143([key, label])
```

**输入**

- `[key, label]` — `key`：当前单元、对象或字段的键。；`label`：用户可读的标签，或验证错误的字段名。

**返回路径（源码直接表达式）**

- `h(Field, { key, type: "number", label, value: key.endsWith("watermark") ? Math.round(Number(values[key]) * 100) : values[key], change: (raw) => setDraft({ ...values, [key]: key.endsWith("watermark") ? Number(raw) / 100 : raw }) })`

**直接调用**：`h`、`key.endsWith`、`Math.round`、`Number`。

<a id="s-812-20-812-112"></a>
### `回调:IIFE@2:1.createPanels.Parameters.回调:[["session_max_tokens", "会话容量"], ["project_max_tokens", "项目容量"], ["high_watermar.map@807:143.change`

[源码 812–812 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L812) · ArrowFunctionExpression

接收用户输入并更新当前表单或偏好状态。

```javascript
change(raw)
```

**输入**

- `raw` — `raw`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `setDraft({ ...values, [key]: key.endsWith("watermark") ? Number(raw) / 100 : raw })`

**直接调用**：`setDraft`、`key.endsWith`、`Number`。

<a id="s-814-65-814-195"></a>
### `回调:IIFE@2:1.createPanels.Parameters.onClick`

[源码 814–814 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L814) · ArrowFunctionExpression

响应此位置的点击事件，调用当前组件绑定的动作。

```javascript
onClick()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `write("/vctx/quota", Object.fromEntries(Object.entries(values).filter(([, v]) => v !== "").map(([k, v]) => [k, Number(v)])))`

**直接调用**：`write`、`Object.fromEntries`、`Object.entries(…).filter(…).map`、`Object.entries(…).filter`、`Object.entries`。

<a id="s-814-141-814-160"></a>
### `回调:IIFE@2:1.createPanels.Parameters.onClick.回调:Object.entries(…).filter@814:141`

[源码 814–814 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L814) · ArrowFunctionExpression

筛选保留项。它属于 回调:IIFE@2:1.createPanels.Parameters.onClick 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:Object.entries(…).filter@814:141([, v])
```

**输入**

- `[, v]` — `v`：画布当前视图参数。

**返回路径（源码直接表达式）**

- `v !== ""`

<a id="s-814-166-814-192"></a>
### `回调:IIFE@2:1.createPanels.Parameters.onClick.回调:Object.entries(…).filter(…).map@814:166`

[源码 814–814 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L814) · ArrowFunctionExpression

逐项生成新表示。它属于 回调:IIFE@2:1.createPanels.Parameters.onClick 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:Object.entries(…).filter(…).map@814:166([k, v])
```

**输入**

- `[k, v]` — `k`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。；`v`：画布当前视图参数。

**返回路径（源码直接表达式）**

- `[k, Number(v)]`

**直接调用**：`Number`。

<a id="s-820-136-820-274"></a>
### `回调:IIFE@2:1.createPanels.Parameters.回调:[["contextIntegration", "窗口计量"], ["requestAdmission", "请求准入"], ["nativeEvidence".map@820:136`

[源码 820–820 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L820) · ArrowFunctionExpression

逐项生成新表示。它属于 回调:IIFE@2:1.createPanels.Parameters 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:[["contextIntegration", "窗口计量"], ["requestAdmission", "请求准入"], ["nativeEvidence".map@820:136([key, title])
```

**输入**

- `[key, title]` — `key`：当前单元、对象或字段的键。；`title`：显示标题，不作为唯一身份。

**返回路径（源码直接表达式）**

- `h("p", { key }, ˋ${title}：${typeof model.ui_config?.[key] === "boolean" ? model.ui_config[key] ? "已启用" : "已关闭" : "未知"}ˋ)`

**直接调用**：`h`。

<a id="s-825-4-844-5"></a>
### `回调:IIFE@2:1.createPanels.HistoryActions`

[源码 825–844 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L825) · FunctionDeclaration

预览历史归档并提交用户明确选择的动作。

```javascript
HistoryActions({ sessionId, reload })
```

**输入**

- `{ sessionId, reload }` — `sessionId`：宿主提供的稳定会话身份；模型不能跨会话覆盖。；`reload`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `h( Card, { title: "历史归档", hint: "完整旧轮次换成恢复引用，原始宿主日志保留。相同预览重试复用同一请求身份。" }, h("p", null, preview ? ˋ可归档 ${preview.count} 条 · ${size2(preview.bytes)} · 保留最近两轮ˋ : data.error ?? "正在读取预览…"), h("div", { className: "cv-filter" }, h(Button, { onClic …（表达式较长，请沿源码位置查看）`

**直接调用**：`useQuery`、`query`、`useCommand`、`h`、`size2`。

<a id="s-828-18-836-7"></a>
### `回调:IIFE@2:1.createPanels.HistoryActions.run`

[源码 828–836 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L828) · ArrowFunctionExpression

运行当前模块的工作单元；装饰器中的 run 负责事务封装。

```javascript
async run()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`requestId`、`Number.isSafeInteger`、`command.execute`、`data.refresh`、`reload`。

<a id="s-845-4-880-5"></a>
### `回调:IIFE@2:1.createPanels.TaskPanel`

[源码 845–880 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L845) · FunctionDeclaration

显示当前任务和进度，提交显式任务操作。

```javascript
TaskPanel({ sessionId, model, reload })
```

**输入**

- `{ sessionId, model, reload }` — `sessionId`：宿主提供的稳定会话身份；模型不能跨会话覆盖。；`model`：可选本地语义模型名称或路径。；`reload`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `h( Card, { title: "活动状态", hint: "目标与下一步通过显式操作更新；报告完成与验证结论分别保存。" }, h("p", null, ˋ活动路径：${state?.context?.path?.map((t) => t.title).join(" → ") &#124;&#124; "未选择任务"}ˋ), focus && h( "div", null, h("p", null, ˋ目标：${focus.goal}ˋ), h("p", null, ˋ下一步：${focu …（表达式较长，请沿源码位置查看）`

**直接调用**：`useCommand`、`React.useState`、`React.useEffect`、`h`、`state.context.path.map(…).join`、`state.context.path.map`、`title.trim`。

<a id="s-849-22-852-7"></a>
### `回调:IIFE@2:1.createPanels.TaskPanel.回调:React.useEffect@849:22`

[源码 849–852 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L849) · ArrowFunctionExpression

同步 React 生命周期并清理旧订阅。它属于 回调:IIFE@2:1.createPanels.TaskPanel 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:React.useEffect@849:22()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`setProgress`、`setNext`。

<a id="s-853-21-855-7"></a>
### `回调:IIFE@2:1.createPanels.TaskPanel.mutate`

[源码 853–855 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L853) · ArrowFunctionExpression

串行执行一个写意图，并保存明确结果或未确认状态。

```javascript
async mutate(action, body)
```

**输入**

- `action` — `action`：已定义的控制或面板动作名称。
- `body` — `body`：请求正文或响应正文。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`command.execute`、`requestId`、`reload`。

<a id="s-859-55-859-69"></a>
### `回调:IIFE@2:1.createPanels.TaskPanel.回调:state.context.path.map@859:55`

[源码 859–859 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L859) · ArrowFunctionExpression

逐项生成新表示。它属于 回调:IIFE@2:1.createPanels.TaskPanel 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:state.context.path.map@859:55(t)
```

**输入**

- `t` — `t`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `t.title`

<a id="s-867-55-867-168"></a>
### `回调:IIFE@2:1.createPanels.TaskPanel.onClick`

[源码 867–867 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L867) · ArrowFunctionExpression

响应此位置的点击事件，调用当前组件绑定的动作。

```javascript
onClick()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `mutate("update", { ref: focus.ref, expected_version: focus.version, summary: progress, next_action: next })`

**直接调用**：`mutate`。

<a id="s-875-99-875-138"></a>
### `回调:IIFE@2:1.createPanels.TaskPanel.onClick`

[源码 875–875 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L875) · ArrowFunctionExpression

响应此位置的点击事件，调用当前组件绑定的动作。

```javascript
onClick()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `mutate("create", { title, goal })`

**直接调用**：`mutate`。

<a id="s-881-4-943-5"></a>
### `回调:IIFE@2:1.createPanels.Sources`

[源码 881–943 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L881) · FunctionDeclaration

查询来源并保存有明确来源的笔记。

```javascript
Sources({ sessionId })
```

**输入**

- `{ sessionId }` — `sessionId`：宿主提供的稳定会话身份；模型不能跨会话覆盖。

**返回路径（源码直接表达式）**

- `h( Card, { title: "来源与恢复", hint: "在有界目录内搜索。笔记是带来源的表示，保留原文且不代表测试通过。" }, h(Field, { label: "搜索来源", value: search, change: setSearch }), h(Button, { onClick: () => { setNeedle(search); setOffset(0); list.refresh(); } }, "搜索"), h("p", { classNa …（表达式较长，请沿源码位置查看）`

**直接调用**：`React.useState`、`useQuery`、`query`、`useCommand`、`h`、`list.data?.result?.items ?? [].map`、`JSON.stringify`、`result?.sources ?? [].map`、`title.trim`、`summary.trim`。

<a id="s-893-19-905-7"></a>
### `回调:IIFE@2:1.createPanels.Sources.save`

[源码 893–905 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L893) · ArrowFunctionExpression

保存当前面板或偏好中的显式修改。

```javascript
async save()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`command.execute`、`requestId`、`list.refresh`、`setSummary`。

<a id="s-910-29-914-9"></a>
### `回调:IIFE@2:1.createPanels.Sources.onClick`

[源码 910–914 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L910) · ArrowFunctionExpression

响应此位置的点击事件，调用当前组件绑定的动作。

```javascript
onClick()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`setNeedle`、`setOffset`、`list.refresh`。

<a id="s-916-85-919-89"></a>
### `回调:IIFE@2:1.createPanels.Sources.回调:list.data?.result?.items ?? [].map@916:85`

[源码 916–919 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L916) · ArrowFunctionExpression

逐项生成新表示。它属于 回调:IIFE@2:1.createPanels.Sources 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:list.data?.result?.items ?? [].map@916:85(item)
```

**输入**

- `item` — `item`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `h(Button, { key: item.ref, onClick: () => { setSelected(item); setReadOffset(0); } }, ˋ${item.kind === "note" ? "摘要 · 未测试" : "原始来源"} · ${item.title &#124;&#124; item.ref}ˋ)`

**直接调用**：`h`。

<a id="s-916-131-919-9"></a>
### `回调:IIFE@2:1.createPanels.Sources.回调:list.data?.result?.items ?? [].map@916:85.onClick`

[源码 916–919 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L916) · ArrowFunctionExpression

响应此位置的点击事件，调用当前组件绑定的动作。

```javascript
onClick()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`setSelected`、`setReadOffset`。

<a id="s-920-60-920-105"></a>
### `回调:IIFE@2:1.createPanels.Sources.onClick`

[源码 920–920 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L920) · ArrowFunctionExpression

响应此位置的点击事件，调用当前组件绑定的动作。

```javascript
onClick()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `setOffset(list.data.result.next_offset)`

**直接调用**：`setOffset`。

<a id="s-927-74-927-113"></a>
### `回调:IIFE@2:1.createPanels.Sources.onClick`

[源码 927–927 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L927) · ArrowFunctionExpression

响应此位置的点击事件，调用当前组件绑定的动作。

```javascript
onClick()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `setReadOffset(result.next_offset)`

**直接调用**：`setReadOffset`。

<a id="s-928-41-931-36"></a>
### `回调:IIFE@2:1.createPanels.Sources.回调:result?.sources ?? [].map@928:41`

[源码 928–931 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L928) · ArrowFunctionExpression

逐项生成新表示。它属于 回调:IIFE@2:1.createPanels.Sources 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:result?.sources ?? [].map@928:41(source)
```

**输入**

- `source` — `source`：原始来源或源文本，语义随模块而定。

**返回路径（源码直接表达式）**

- `h(Button, { key: source.ref, onClick: () => { setSelected(source); setReadOffset(0); } }, "查看来源 " + source.ref)`

**直接调用**：`h`。

<a id="s-928-91-931-11"></a>
### `回调:IIFE@2:1.createPanels.Sources.回调:result?.sources ?? [].map@928:41.onClick`

[源码 928–931 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L928) · ArrowFunctionExpression

响应此位置的点击事件，调用当前组件绑定的动作。

```javascript
onClick()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`setSelected`、`setReadOffset`。

<a id="s-944-4-978-5"></a>
### `回调:IIFE@2:1.createPanels.Operations`

[源码 944–978 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L944) · FunctionDeclaration

显示历史和工具结果的操作入口及作业状态。

```javascript
Operations({ sessionId, model, reload })
```

**输入**

- `{ sessionId, model, reload }` — `sessionId`：宿主提供的稳定会话身份；模型不能跨会话覆盖。；`model`：可选本地语义模型名称或路径。；`reload`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `h( "div", { className: "cv-section-stack" }, h(HistoryActions, { sessionId, reload }), h( Card, { title: "工具结果表示", hint: "仅对宿主列出的合法读取结果执行外置或恢复。任务已排队时不会自动重复提交。" }, h(Button, { onClick: results.refresh }, "刷新候选"), h("div", { className: "cv-fi …（表达式较长，请沿源码位置查看）`

**直接调用**：`useQuery`、`query`、`useCommand`、`h`、`results.data?.projection?.candidates ?? [].map`、`results.data?.projection?.results ?? [].filter(…).map`、`results.data?.projection?.results ?? [].filter`。

<a id="s-947-18-953-7"></a>
### `回调:IIFE@2:1.createPanels.Operations.run`

[源码 947–953 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L947) · ArrowFunctionExpression

运行当前模块的工作单元；装饰器中的 run 负责事务封装。

```javascript
async run(path, body = {})
```

**输入**

- `path` — `path`：资源相对路径；存储构造器中表示数据库路径。
- `body = {}` — `body`：请求正文或响应正文。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`command.execute`、`reload`、`results.refresh`、`job.refresh`。

<a id="s-962-99-962-338"></a>
### `回调:IIFE@2:1.createPanels.Operations.回调:results.data?.projection?.candidates ?? [].map@962:99`

[源码 962–962 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L962) · ArrowFunctionExpression

逐项生成新表示。它属于 回调:IIFE@2:1.createPanels.Operations 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:results.data?.projection?.candidates ?? [].map@962:99(row)
```

**输入**

- `row` — `row`：单条数据库或宿主记录。

**返回路径（源码直接表达式）**

- `h(Button, { key: row.source_seq, disabled: command.busy &#124;&#124; job.data?.job?.status === "running", onClick: () => run("/vctx/results/project", { source_seq: row.source_seq }) }, ˋ外置 ${row.tool_name ?? "工具结果"} · 事件 ${row.source_seq}ˋ)`

**直接调用**：`h`。

<a id="s-962-213-962-279"></a>
### `回调:IIFE@2:1.createPanels.Operations.回调:results.data?.projection?.candidates ?? [].map@962:99.onClick`

[源码 962–962 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L962) · ArrowFunctionExpression

响应此位置的点击事件，调用当前组件绑定的动作。

```javascript
onClick()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `run("/vctx/results/project", { source_seq: row.source_seq })`

**直接调用**：`run`。

<a id="s-963-99-963-123"></a>
### `回调:IIFE@2:1.createPanels.Operations.回调:results.data?.projection?.results ?? [].filter@963:99`

[源码 963–963 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L963) · ArrowFunctionExpression

筛选保留项。它属于 回调:IIFE@2:1.createPanels.Operations 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:results.data?.projection?.results ?? [].filter@963:99(row)
```

**输入**

- `row` — `row`：单条数据库或宿主记录。

**返回路径（源码直接表达式）**

- `row.can_restore`

<a id="s-963-129-963-269"></a>
### `回调:IIFE@2:1.createPanels.Operations.回调:results.data?.projection?.results ?? [].filter(…).map@963:129`

[源码 963–963 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L963) · ArrowFunctionExpression

逐项生成新表示。它属于 回调:IIFE@2:1.createPanels.Operations 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:results.data?.projection?.results ?? [].filter(…).map@963:129(row)
```

**输入**

- `row` — `row`：单条数据库或宿主记录。

**返回路径（源码直接表达式）**

- `h(Button, { key: row.ref, disabled: command.busy, onClick: () => run("/vctx/results/restore", { ref: row.ref }) }, "恢复 " + row.ref)`

**直接调用**：`h`。

<a id="s-963-197-963-249"></a>
### `回调:IIFE@2:1.createPanels.Operations.回调:results.data?.projection?.results ?? [].filter(…).map@963:129.onClick`

[源码 963–963 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L963) · ArrowFunctionExpression

响应此位置的点击事件，调用当前组件绑定的动作。

```javascript
onClick()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `run("/vctx/results/restore", { ref: row.ref })`

**直接调用**：`run`。

<a id="s-972-108-972-134"></a>
### `回调:IIFE@2:1.createPanels.Operations.onClick`

[源码 972–972 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L972) · ArrowFunctionExpression

响应此位置的点击事件，调用当前组件绑定的动作。

```javascript
onClick()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `run("/vctx/compact")`

**直接调用**：`run`。

<a id="s-973-57-973-83"></a>
### `回调:IIFE@2:1.createPanels.Operations.onClick`

[源码 973–973 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L973) · ArrowFunctionExpression

响应此位置的点击事件，调用当前组件绑定的动作。

```javascript
onClick()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `run("/vctx/replace")`

**直接调用**：`run`。

<a id="s-979-4-1009-5"></a>
### `回调:IIFE@2:1.createPanels.Snapshots`

[源码 979–1009 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L979) · FunctionDeclaration

显示资源快照并发起选择、分支或离开固定目标。

```javascript
Snapshots({ sessionId, reload })
```

**输入**

- `{ sessionId, reload }` — `sessionId`：宿主提供的稳定会话身份；模型不能跨会话覆盖。；`reload`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `h( Card, { title: "资源快照", hint: "只切换已登记上下文资源的版本视图，不覆盖磁盘文件。" }, h(Button, { onClick: data.refresh }, "刷新快照"), h(Field, { label: "快照名称", value: label, change: setLabel, maxLength: 256 }), h(Button, { disabled: !target &#124;&#124; command.busy, onClick …（表达式较长，请沿源码位置查看）`

**直接调用**：`useQuery`、`query`、`useCommand`、`React.useState`、`h`、`data.data?.snapshots?.snapshots ?? [].map`。

<a id="s-983-18-991-7"></a>
### `回调:IIFE@2:1.createPanels.Snapshots.act`

[源码 983–991 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L983) · ArrowFunctionExpression

将用户选择的快照动作交给命令状态机。

```javascript
async act(name, ref)
```

**输入**

- `name` — `name`：当前对象、字段或服务的名称。
- `ref` — `ref`：实际返回的固定引用，不猜测 ID 或版本。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`requestId`、`command.execute`、`data.refresh`、`reload`。

<a id="s-997-64-997-83"></a>
### `回调:IIFE@2:1.createPanels.Snapshots.onClick`

[源码 997–997 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L997) · ArrowFunctionExpression

响应此位置的点击事件，调用当前组件绑定的动作。

```javascript
onClick()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `act("create")`

**直接调用**：`act`。

<a id="s-998-92-998-111"></a>
### `回调:IIFE@2:1.createPanels.Snapshots.onClick`

[源码 998–998 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L998) · ArrowFunctionExpression

响应此位置的点击事件，调用当前组件绑定的动作。

```javascript
onClick()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `act("detach")`

**直接调用**：`act`。

<a id="s-999-55-1005-9"></a>
### `回调:IIFE@2:1.createPanels.Snapshots.回调:data.data?.snapshots?.snapshots ?? [].map@999:55`

[源码 999–1005 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L999) · ArrowFunctionExpression

逐项生成新表示。它属于 回调:IIFE@2:1.createPanels.Snapshots 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:data.data?.snapshots?.snapshots ?? [].map@999:55(row)
```

**输入**

- `row` — `row`：单条数据库或宿主记录。

**返回路径（源码直接表达式）**

- `h( "div", { key: row.ref, className: "cv-filter" }, h("span", null, row.label &#124;&#124; row.ref), h(Button, { disabled: !target &#124;&#124; command.busy, onClick: () => act("checkout", row.ref) }, "查看该快照"), h(Button, { disabled: !target &#124;&#124; command.busy, on …（表达式较长，请沿源码位置查看）`

**直接调用**：`h`。

<a id="s-1003-66-1003-96"></a>
### `回调:IIFE@2:1.createPanels.Snapshots.回调:data.data?.snapshots?.snapshots ?? [].map@999:55.onClick`

[源码 1003–1003 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L1003) · ArrowFunctionExpression

响应此位置的点击事件，调用当前组件绑定的动作。

```javascript
onClick()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `act("checkout", row.ref)`

**直接调用**：`act`。

<a id="s-1004-66-1004-94"></a>
### `回调:IIFE@2:1.createPanels.Snapshots.回调:data.data?.snapshots?.snapshots ?? [].map@999:55.onClick`

[源码 1004–1004 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L1004) · ArrowFunctionExpression

响应此位置的点击事件，调用当前组件绑定的动作。

```javascript
onClick()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `act("branch", row.ref)`

**直接调用**：`act`。

<a id="s-1010-4-1036-5"></a>
### `回调:IIFE@2:1.createPanels.Policy`

[源码 1010–1036 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L1010) · FunctionDeclaration

显示并修改工作页替换策略。

```javascript
Policy()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `h( Card, { title: "命名空间工作页策略", hint: "仅影响插件工作页，保存后在下一次步骤检查生效。" }, !value ? h("p", null, data.error ?? "正在读取…") : h( "div", null, h("label", { className: "cv-field" }, "触发方式", h( "select", { value: value.mode, onChange: (e) => setDraft({ ... …（表达式较长，请沿源码位置查看）`

**直接调用**：`useQuery`、`useCommand`、`React.useState`、`h`、`[["threshold_then_turns", "阈值后按轮次"], ["manual", "手动"], ["turns", "按轮次"], ["thres.map`、`[["every_n", "间隔轮次"], ["threshold_pct", "触发占用（%）"], ["target_pct", "目标占用（%）"], [.map`。

<a id="s-1021-43-1021-94"></a>
### `回调:IIFE@2:1.createPanels.Policy.onChange`

[源码 1021–1021 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L1021) · ArrowFunctionExpression

响应此位置的输入变化，更新组件绑定的字段。

```javascript
onChange(e)
```

**输入**

- `e` — `e`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `setDraft({ ...value, mode: e.target.value })`

**直接调用**：`setDraft`。

<a id="s-1022-135-1022-192"></a>
### `回调:IIFE@2:1.createPanels.Policy.回调:[["threshold_then_turns", "阈值后按轮次"], ["manual", "手动"], ["turns", "按轮次"], ["thres.map@1022:135`

[源码 1022–1022 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L1022) · ArrowFunctionExpression

逐项生成新表示。它属于 回调:IIFE@2:1.createPanels.Policy 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:[["threshold_then_turns", "阈值后按轮次"], ["manual", "手动"], ["turns", "按轮次"], ["thres.map@1022:135([id, text])
```

**输入**

- `[id, text]` — `id`：当前模块的对象身份。；`text`：待处理文本。

**返回路径（源码直接表达式）**

- `h("option", { key: id, value: id }, text)`

**直接调用**：`h`。

<a id="s-1025-123-1025-257"></a>
### `回调:IIFE@2:1.createPanels.Policy.回调:[["every_n", "间隔轮次"], ["threshold_pct", "触发占用（%）"], ["target_pct", "目标占用（%）"], [.map@1025:123`

[源码 1025–1025 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L1025) · ArrowFunctionExpression

逐项生成新表示。它属于 回调:IIFE@2:1.createPanels.Policy 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:[["every_n", "间隔轮次"], ["threshold_pct", "触发占用（%）"], ["target_pct", "目标占用（%）"], [.map@1025:123([key, label])
```

**输入**

- `[key, label]` — `key`：当前单元、对象或字段的键。；`label`：用户可读的标签，或验证错误的字段名。

**返回路径（源码直接表达式）**

- `h(Field, { key, type: "number", label, value: value[key], change: (n) => setDraft({ ...value, [key]: Number(n) }) })`

**直接调用**：`h`。

<a id="s-1025-207-1025-254"></a>
### `回调:IIFE@2:1.createPanels.Policy.回调:[["every_n", "间隔轮次"], ["threshold_pct", "触发占用（%）"], ["target_pct", "目标占用（%）"], [.map@1025:123.change`

[源码 1025–1025 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L1025) · ArrowFunctionExpression

接收用户输入并更新当前表单或偏好状态。

```javascript
change(n)
```

**输入**

- `n` — `n`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `setDraft({ ...value, [key]: Number(n) })`

**直接调用**：`setDraft`、`Number`。

<a id="s-1026-100-1032-11"></a>
### `回调:IIFE@2:1.createPanels.Policy.onClick`

[源码 1026–1032 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L1026) · ArrowFunctionExpression

响应此位置的点击事件，调用当前组件绑定的动作。

```javascript
async onClick()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`command.execute`、`setDraft`、`data.refresh`。

<a id="s-1071-2-1174-3"></a>
### `回调:IIFE@2:1.createClient`

[源码 1071–1174 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L1071) · FunctionDeclaration

连接宿主 UI 能力，组合客户端组件并登记入口。

```javascript
createClient(resolve)
```

**输入**

- `resolve` — `resolve`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `{ name: "dsh-virtual-context", inject: ["slots"], apply, Dashboard, Settings, SessionToggle, ...views }`

静态可见返回形状（不含被调方法及展开字段的完整类型）：

- `对象字段：name、inject、apply、Dashboard、Settings、SessionToggle、...展开来源`

**直接调用**：`resolve`、`createPreferences`、`createHooks`、`createPrimitives`、`createWorkbench`、`createPanels`、`Map`、`Set`、`createDashboard`。

<a id="s-1083-19-1085-5"></a>
### `回调:IIFE@2:1.createClient.notify`

[源码 1083–1085 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L1083) · ArrowFunctionExpression

通知当前订阅者状态发生变化。

```javascript
notify()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`listener`。

<a id="s-1086-4-1090-5"></a>
### `回调:IIFE@2:1.createClient.usePreferences`

[源码 1086–1090 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L1086) · FunctionDeclaration

订阅当前浏览器偏好并触发视图更新。

```javascript
usePreferences()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `value`

**直接调用**：`React.useState`、`React.useEffect`。

<a id="s-1088-22-1088-57"></a>
### `回调:IIFE@2:1.createClient.usePreferences.回调:React.useEffect@1088:22`

[源码 1088–1088 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L1088) · ArrowFunctionExpression

同步 React 生命周期并清理旧订阅。它属于 回调:IIFE@2:1.createClient.usePreferences 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:React.useEffect@1088:22()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `preferences.subscribe(update)`

**直接调用**：`preferences.subscribe`。

<a id="s-1091-4-1124-5"></a>
### `回调:IIFE@2:1.createClient.useSession`

[源码 1091–1124 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L1091) · FunctionDeclaration

观察宿主当前会话身份变化。

```javascript
useSession(sessionId)
```

**输入**

- `sessionId` — `sessionId`：宿主提供的稳定会话身份；模型不能跨会话覆盖。

**返回路径（源码直接表达式）**

- `{ enabled: sessionId ? known?.enabled === true : draftSession === true, ready: !sessionId &#124;&#124; Boolean(known), error: state.error, async toggle() { if (!sessionId) { draftSession = draftSession !== true; notify(); return; } const result = awa …（表达式较长，请沿源码位置查看）`

静态可见返回形状（不含被调方法及展开字段的完整类型）：

- `对象字段：enabled、ready、error、toggle`

**直接调用**：`React.useState`、`React.useEffect`、`hooks.useQuery`、`query`、`sessionStates.get`、`Boolean`。

<a id="s-1093-22-1097-7"></a>
### `回调:IIFE@2:1.createClient.useSession.回调:React.useEffect@1093:22`

[源码 1093–1097 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L1093) · ArrowFunctionExpression

同步 React 生命周期并清理旧订阅。它属于 回调:IIFE@2:1.createClient.useSession 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:React.useEffect@1093:22()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- 返回函数或回调，供上层后续调用；内部声明也已单独收录。

静态可见返回形状（不含被调方法及展开字段的完整类型）：

- `函数`

**直接调用**：`sessionListeners.add`。

<a id="s-1094-25-1094-51"></a>
### `回调:IIFE@2:1.createClient.useSession.回调:React.useEffect@1093:22.listener`

[源码 1094–1094 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L1094) · ArrowFunctionExpression

接收宿主会话变化通知并更新当前观察。

```javascript
listener()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `update((n) => n + 1)`

**直接调用**：`update`。

<a id="s-1094-38-1094-50"></a>
### `回调:IIFE@2:1.createClient.useSession.回调:React.useEffect@1093:22.listener.回调:update@1094:38`

[源码 1094–1094 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L1094) · ArrowFunctionExpression

执行 update 在此位置委托的工作。它属于 回调:IIFE@2:1.createClient.useSession 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:update@1094:38(n)
```

**输入**

- `n` — `n`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `n + 1`

<a id="s-1096-15-1096-54"></a>
### `回调:IIFE@2:1.createClient.useSession.回调:React.useEffect@1093:22.匿名函数@1096`

[源码 1096–1096 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L1096) · ArrowFunctionExpression

在当前声明内提供一个就地转换、排序或延迟动作。它没有独立公开接口，调用条件由包围它的声明决定；具体输入与返回表达式见下方。

```javascript
匿名函数@1096()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `sessionListeners.delete(listener)`

**直接调用**：`sessionListeners.delete`。

<a id="s-1100-22-1108-7"></a>
### `回调:IIFE@2:1.createClient.useSession.回调:React.useEffect@1100:22`

[源码 1100–1108 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L1100) · ArrowFunctionExpression

同步 React 生命周期并清理旧订阅。它属于 回调:IIFE@2:1.createClient.useSession 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:React.useEffect@1100:22()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`post(…).then`、`post`。

<a id="s-1104-75-1107-9"></a>
### `回调:IIFE@2:1.createClient.useSession.回调:React.useEffect@1100:22.回调:post(…).then@1104:75`

[源码 1104–1107 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L1104) · ArrowFunctionExpression

处理前一异步操作成功结果。它属于 回调:IIFE@2:1.createClient.useSession 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:post(…).then@1104:75(result)
```

**输入**

- `result` — `result`：操作结果对象。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`sessionStates.set`、`notify`。

<a id="s-1107-11-1107-32"></a>
### `回调:IIFE@2:1.createClient.useSession.回调:React.useEffect@1100:22.回调:post(…).then@1107:11`

[源码 1107–1107 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L1107) · ArrowFunctionExpression

处理前一异步操作成功结果。它属于 回调:IIFE@2:1.createClient.useSession 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:post(…).then@1107:11()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `state.refresh()`

**直接调用**：`state.refresh`。

<a id="s-1113-20-1122-9"></a>
### `回调:IIFE@2:1.createClient.useSession.toggle`

[源码 1113–1122 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L1113) · FunctionExpression

切换当前布尔状态并提交对应入口。

```javascript
async toggle()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`notify`、`post`、`sessionStates.set`。

<a id="s-1125-4-1147-5"></a>
### `回调:IIFE@2:1.createClient.SessionToggle`

[源码 1125–1147 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L1125) · FunctionDeclaration

显示当前会话的上下文工作台开关。

```javascript
SessionToggle({ sessionId })
```

**输入**

- `{ sessionId }` — `sessionId`：宿主提供的稳定会话身份；模型不能跨会话覆盖。

**返回路径（源码直接表达式）**

- `h( "span", null, h(ui.Button, { disabled: busy &#124;&#124; !session.ready, "aria-pressed": session.enabled, onClick: async () => { setBusy(true); try { await session.toggle(); setMessage(""); } catch (error) { setMessage(error.message); } finally {  …（表达式较长，请沿源码位置查看）`

**直接调用**：`useSession`、`React.useState`、`h`。

<a id="s-1133-19-1143-11"></a>
### `回调:IIFE@2:1.createClient.SessionToggle.onClick`

[源码 1133–1143 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L1133) · ArrowFunctionExpression

响应此位置的点击事件，调用当前组件绑定的动作。

```javascript
async onClick()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`setBusy`、`session.toggle`、`setMessage`。

<a id="s-1148-114-1148-148"></a>
### `回调:IIFE@2:1.createClient.savePreferences`

[源码 1148–1148 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L1148) · ArrowFunctionExpression

保存显式展示偏好并通知当前客户端订阅者。

```javascript
savePreferences(patch)
```

**输入**

- `patch` — `patch`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `preferences.save(patch)`

**直接调用**：`preferences.save`。

<a id="s-1149-4-1158-5"></a>
### `回调:IIFE@2:1.createClient.Surface`

[源码 1149–1158 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L1149) · FunctionDeclaration

渲染宿主指定槽位中的工作台内容。

```javascript
Surface({ sessionId, sidebar = false })
```

**输入**

- `{ sessionId, sidebar = false }` — `sessionId`：宿主提供的稳定会话身份；模型不能跨会话覆盖。；`sidebar`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `null`
- `h( "div", { "data-vctx-main-view": sidebar ? void 0 : "" }, !sidebar && h("style", null, "[data-conversation-content]:has([data-vctx-main-view]) [data-composer-seat]{display:none!important}"), session.enabled ? h(Dashboard, { key: sessionId …（表达式较长，请沿源码位置查看）`

静态可见返回形状（不含被调方法及展开字段的完整类型）：

- `null`

**直接调用**：`usePreferences`、`useSession`、`h`。

<a id="s-1159-4-1162-5"></a>
### `回调:IIFE@2:1.createClient.Settings`

[源码 1159–1162 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L1159) · FunctionDeclaration

渲染宿主设置入口中的插件配置。

```javascript
Settings()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `h("div", { "data-vctx-dashboard": "" }, h("style", null, styles), h(panels.Preferences, { value, save: (patch) => preferences.save(patch) }))`

**直接调用**：`usePreferences`、`h`。

<a id="s-1161-116-1161-150"></a>
### `回调:IIFE@2:1.createClient.Settings.save`

[源码 1161–1161 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L1161) · ArrowFunctionExpression

保存当前面板或偏好中的显式修改。

```javascript
save(patch)
```

**输入**

- `patch` — `patch`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `preferences.save(patch)`

**直接调用**：`preferences.save`。

<a id="s-1163-4-1172-5"></a>
### `回调:IIFE@2:1.createClient.apply`

[源码 1163–1172 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L1163) · FunctionDeclaration

将已经验证的候选应用到当前模块拥有的投影。

```javascript
apply(ctx)
```

**输入**

- `ctx` — `ctx`：Harness 提供的插件/Agent 服务上下文。

**返回路径（源码直接表达式）**

- 没有显式返回值；Python 通常为 None，JavaScript 通常为 undefined。异常、生成器 yield 和副作用仍需看对应方法。

**直接调用**：`ctx.get`、`register`。

<a id="s-1166-23-1166-162"></a>
### `回调:IIFE@2:1.createClient.apply.register`

[源码 1166–1166 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L1166) · ArrowFunctionExpression

将客户端入口登记到宿主 UI 槽位。

```javascript
register(name, options, Component)
```

**输入**

- `name` — `name`：当前对象、字段或服务的名称。
- `options` — `options`：当前入口支持的可选字段对象；不意味着任意键都接受。
- `Component` — `Component`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `ctx.effect(() => slots.inject(name, () => slots.register({ name, ...options }, Component)), ˋ上下文工作台：${name}ˋ)`

**直接调用**：`ctx.effect`。

<a id="s-1166-64-1166-143"></a>
### `回调:IIFE@2:1.createClient.apply.register.回调:ctx.effect@1166:64`

[源码 1166–1166 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L1166) · ArrowFunctionExpression

登记并返回清理动作。它属于 回调:IIFE@2:1.createClient.apply.register 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:ctx.effect@1166:64()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `slots.inject(name, () => slots.register({ name, ...options }, Component))`

**直接调用**：`slots.inject`。

<a id="s-1166-89-1166-142"></a>
### `回调:IIFE@2:1.createClient.apply.register.回调:ctx.effect@1166:64.回调:slots.inject@1166:89`

[源码 1166–1166 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L1166) · ArrowFunctionExpression

在宿主依赖就绪时登记服务。它属于 回调:IIFE@2:1.createClient.apply.register 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:slots.inject@1166:89()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `slots.register({ name, ...options }, Component)`

**直接调用**：`slots.register`。

<a id="s-1167-72-1167-86"></a>
### `回调:IIFE@2:1.createClient.apply.label`

[源码 1167–1167 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L1167) · ArrowFunctionExpression

生成宿主入口或 UI 项目的展示标签。

```javascript
label()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `"上下文工作台"`

<a id="s-1167-90-1167-118"></a>
### `回调:IIFE@2:1.createClient.apply.回调:register@1167:90`

[源码 1167–1167 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L1167) · ArrowFunctionExpression

执行 register 在此位置委托的工作。它属于 回调:IIFE@2:1.createClient.apply 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:register@1167:90(props)
```

**输入**

- `props` — `props`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `h(Surface, props)`

**直接调用**：`h`。

<a id="s-1168-62-1168-112"></a>
### `回调:IIFE@2:1.createClient.apply.回调:register@1168:62`

[源码 1168–1168 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L1168) · ArrowFunctionExpression

执行 register 在此位置委托的工作。它属于 回调:IIFE@2:1.createClient.apply 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:register@1168:62(props)
```

**输入**

- `props` — `props`：局部输入；类型和含义由当前调用者及下方检查确定，静态提取不猜测动态类型。

**返回路径（源码直接表达式）**

- `h(Surface, { ...props, sidebar: true })`

**直接调用**：`h`。

<a id="s-1169-68-1169-82"></a>
### `回调:IIFE@2:1.createClient.apply.回调:register@1169:68`

[源码 1169–1169 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L1169) · ArrowFunctionExpression

执行 register 在此位置委托的工作。它属于 回调:IIFE@2:1.createClient.apply 的内部流程，不是另一个公开 API；参数、返回路径和调用对象见下方。

```javascript
回调:register@1169:68()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `"上下文工作台"`

<a id="s-1171-71-1171-84"></a>
### `回调:IIFE@2:1.createClient.apply.label`

[源码 1171–1171 行](https://github.com/shaocuirong/dsh-vcontext/blob/v0.20.0/lib/client.js#L1171) · ArrowFunctionExpression

生成宿主入口或 UI 项目的展示标签。

```javascript
label()
```

**输入**

无显式参数。

**返回路径（源码直接表达式）**

- `"上下文展示"`
