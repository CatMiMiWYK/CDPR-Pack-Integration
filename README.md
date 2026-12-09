# Create Delight Rebirth Community · NeoForge 1.21.1

本仓库是 **Create Delight Rebirth 社区版**，基于 [Create Delight Project Rebirth（齿轮盛宴 R）](https://github.com/Jasons-impart/Create-Delight-Project-Rebirth) 开发，面向 Minecraft 1.21.1 / NeoForge，主体内容是原版 CDR（1.20.1 Forge）向 1.21.1 的全量移植成果。

上游项目由 Jasons-impart 维护；本仓库保存社区侧的移植实现、过程分支与可回溯的按模组改动记录，不代表上游发布版本。

## 这个仓库里有什么

| 内容 | 位置 |
| --- | --- |
| 模组描述符（packwiz，指向外部 Release 直链） | `mods/` |
| 整合包配置、任务书、主菜单布局 | `config/` |
| KubeJS 脚本、数据包、资源与汉化 | `kubejs/` |
| 移植交接、缺口清单与规范说明 | `docs/` |

## 开发

- 环境准备、四个包的构建、验证清单与常见坑：[开发手册](docs/development/README.md)
- 分支、提交、模组改动与 PR 要求：[CONTRIBUTING](CONTRIBUTING.md)
- 主菜单人物与窗口标题：[主菜单与窗口](docs/development/menu.md)
- 全部文档入口：[文档目录](docs/README.md)

## 分支布局

| 分支 | 用途 |
| --- | --- |
| `main` | 上游基线，与 `Jasons-impart/Create-Delight-Project-Rebirth` 的 `main` 对齐 |
| `port/rebuild` | CDR→CDPR 全量移植的合并态（51 个规范化提交 + 描述符/文档补充） |
| `feat/mod-<modid>` | 单个模组的移植改动（≥20 文件的大模组各一条，共 32 条） |
| `feat/smallmods-*`、`feat/core-scripts`、`feat/tags-vanilla`、`feat/data-disabled` | 小模组与公共部分的归集分支 |
| `feat/pack-config`、`feat/fancymenu`、`feat/quests`、`chore/pack-descriptors`、`ci/release-ci`、`docs/port-notes` | 配置、界面、任务书、描述符、发布流程与文档 |

`port/rebuild` 与上述所有 `feat/*` 分支的并集逐文件一致：按分支拆分只是为了让改动可单独审查，合起来就是完整移植。

## 许可

沿用上游协议，完整条款见 [LICENSE](LICENSE)。项目自有代码允许公开查看、学习、修改和非商业再分发；商业使用须事先取得书面授权。自有材质、模型等视觉资产保留所有权利，第三方内容沿用各自协议。

## 相关链接

- 上游仓库：https://github.com/Jasons-impart/Create-Delight-Project-Rebirth
- 上游发布：https://github.com/Jasons-impart/Create-Delight-Project-Rebirth/releases
- 安装与开发文档：`docs/install/README.md`、`docs/DevGuide.md`
