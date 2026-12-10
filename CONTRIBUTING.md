# 参与开发

感谢参与 Create Delight Rebirth 社区版。这个仓库维护 Minecraft 1.21.1 / NeoForge 整合包的描述符、配置、资源和 KubeJS 脚本，不直接存放模组 JAR。

开始之前先读[开发手册](docs/development/README.md)，里面有环境准备、目录说明、构建与验证命令。

## 快速开始

```powershell
npm install
.\devtool.bat setup-tools
.\devtool.bat prepare-pack
.\devtool.bat check
git switch -c feat/your-change main
```

## 分支与提交

- 日常改动从 `main` 开分支，不要直接改 `main`；`upstream/cdpr` 是只读上游基线，`variant/aeronautics` 只收航空学相关改动。
- 单模组移植用 `feat/mod-<modid>`；配置、界面、任务书用 `feat/pack-config`、`feat/fancymenu`、`feat/quests` 等。
- 提交标题用 `type(scope): 结果`，例如 `fix(kubejs): 修正茶饮灌装配方`、`feat(menu): 主菜单增加第五个人物`。
- 一个 PR 只做一类改动。涉及多个模组时拆开，方便回滚和审查。
- 提交前确认 `git status --short --untracked-files=all`，把需要共享的配置和资源一起纳入。

## 模组改动

- 不提交 `.jar`。新增或更新模组用 `add-curseforge`、`add-github`、`add-url`，由 `devtool` 生成 `*.pw.toml`。
- 描述符按端放：`mods/common/`、`mods/client/`、`mods/server/`。`.gitignore` 的 `server/` 规则会忽略 `mods/server/`，服务端专用模组请放 `mods/common/` 并写 `side = "server"`。
- 无法公开直链的 JAR 上传到 [CDPR-External-Mods](https://github.com/CatMiMiWYK/CDPR-External-Mods)，描述符用 `mode = "url"` + `sha256` 引用。
- 改完跑 `install-files`、`generate-integrity-manifest`、`refresh`、`check`，确认完整性清单与描述符一致。
- 当前发布基线是 397 个启用模组；新增或移除模组会改变这个数字，Release 正文和 `release-info.json` 要同步更新。

## 测试

- 客户端：能启动、进世界、目标功能可用，`logs/latest.log` 无新增报错。
- 服务端：能启动、客户端能进服，握手与模组列表一致。
- 脚本：`/reload` 后配方/标签生效；启动脚本和注册改动必须完整重启。
- 工具与导出代码：`npm run test:devtool`。
- KubeJS 格式：`npm run format:js:check`。

PR 描述里写清楚：改了什么、怎么验证、还有哪些没测。

## 文档

- 安装写 `docs/install/`，开发写 `docs/development/`，发布写 `docs/release/`，迁移历史写 `docs/migration/` 与 `docs/archive/`。
- 新增或移动页面后更新 `docs/README.md` 的入口表。
- 命令以 `scripts/devtool.mjs` 的实际实现为准；版本以 `pack/pack.toml` 和描述符为准。

## 许可

提交即表示同意按仓库 [LICENSE](LICENSE) 分发。第三方模组、材质和脚本沿用各自协议，不要提交来源不明或不允许再分发的文件。
