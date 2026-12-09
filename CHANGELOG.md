# 更新日志

社区版版本号规则：`vMAJOR.MINOR.PATCH-community`；MC 版本与加载器写在 Release 标题里，不塞进 Tag 名。

## v0.1.0-community · 1.21.1 NeoForge 移植基线

首个社区基线，取自 `port/rebuild`（`d3ce156`），8,311 个路径。

### 新增

- KubeJS 服务端 / 启动 / 客户端脚本按模组归位，`_cdr_delta` 的 204 个 `run()` 块合并进各模组 `cdr_recipes.js`
- 数据包：配方、标签、战利品、进度；停用内容归档到 `kubejs/data-disabled`（`.disabled` 不加载）
- 资源：贴图、模型、中英语言文件，命名空间按 JIA 规范统一
- 配置：`createdelightcore-common.toml`、JEI 黑名单、FancyMenu 主菜单布局
- 任务书：FTB Quests 41 章
- 描述符：26 个 packwiz 描述符，CDC 指向 `createdelightcore-2.0.0.7-fix.jar`，新增 `traveloptics-1.21.1-7.2.0.jar`，外部 Release 直链 + sha256 校验
- 文档：移植交接、缺口清单、状态与问题记录

### 已知缺口

- `trueuuid` 未接入，仅有候选评估
- `art_of_forging` 无仓库内描述符
- 6 组 `cdr_recipes.js` / `cdr_recipes_migrated.js` 待逐条比对
- 186 个平铺配方 id 待清理

### 说明

本版本只提供源码基线，不附带整合包二进制。
