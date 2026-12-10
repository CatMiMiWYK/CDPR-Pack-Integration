# 开发手册

本页面向要修改、调试或重新发布整合包的开发者。安装与游玩见[安装指南](../install/README.md)；模组增删见[模组维护](pack.md)；KubeJS 见[脚本指南](kubejs.md)；主菜单见[主菜单与窗口](menu.md)；发布见[打包与发布](../release/README.md)。

## 仓库与分支

| 仓库 | 用途 |
| --- | --- |
| [Jasons-impart/Create-Delight-Project-Rebirth](https://github.com/Jasons-impart/Create-Delight-Project-Rebirth) | 上游基线，保留 1.20.1 Forge 的原始实现 |
| `CDPR-Pack-Integration`（本工作仓） | 1.21.1 NeoForge 移植与打包的工作区 |
| [CatMiMiWYK/Create-Delight-Rebirth-Community-neoforge1.21.1](https://github.com/CatMiMiWYK/Create-Delight-Rebirth-Community-neoforge1.21.1) | 社区版公开仓库，默认分支 `main` 就是 1.21.1 开发主线 |
| [CatMiMiWYK/CDPR-External-Mods](https://github.com/CatMiMiWYK/CDPR-External-Mods) | 无法从公开源直链下载的模组 JAR，Release 资产供 packwiz 描述符引用 |

分支约定：

| 分支 | 内容 |
| --- | --- |
| `main` | 社区版 1.21.1 开发主线，PR、打包、发版都以它为准 |
| `upstream/cdpr` | 上游 CDPR 1.20.1 Forge 基线，只读参考，不合并回 `main` |
| `variant/aeronautics` | 航空学版，从 `main` 拉出，叠加航空学模组、配置、任务与菜单 |
| `port/rebuild` | 历史移植合并态，只保留追溯，不再接收新改动 |
| `feat/mod-<modid>`、`feat/pack-config` 等 | 短期功能分支，PR 回 `main` 后删除 |
| `release/v0.1.x`（可选） | 已发布版本的补丁维护分支，只 cherry-pick 必要修复 |

`main` 由 `port/rebuild` 的移植成果切换而来，历史上与所有 `feat/*` 的并集逐文件一致；新改动一律从 `main` 开分支，不要再向 `port/rebuild` 提交。

## 环境准备

需要 Git、JDK 21、Node.js 22 LTS（含 npm）。Windows 用 PowerShell，Linux/macOS 用 Bash。

```powershell
java -version          # 必须是 21
node -v                # 建议 22.x
npm install
.\devtool.bat setup-tools
.\devtool.bat prepare-pack
.\devtool.bat check
```

Bash 下把 `.\devtool.bat` 换成 `./devtool.sh`。`setup-tools` 安装全局 `@bro-know-my/packwiz`；`prepare-pack` 把 `pack/` 模板展开成根目录的 `pack.toml`、`index.toml`、`PCL/` 等生成文件；`check` 校验工具链、元数据和忽略规则。

`npm install` 会触发 husky。若本机缺少钩子依赖导致安装失败，可先跳过钩子；提交时确认暂存内容无误后再用 `--no-verify`，不要把它当成常规操作。

## 目录速查

| 目录 | 维护内容 |
| --- | --- |
| `mods/` | packwiz 描述符（`*.pw.toml`），按 `common` / `client` / `server` 分端 |
| `config/` | 共享配置，白名单见 `config/.gitignore` |
| `defaultconfigs/` | 新世界默认配置 |
| `kubejs/` | 服务端、客户端、启动脚本，数据包、资源与汉化 |
| `pack/` | 发布模板：`pack.toml`、`variables.txt`、`PCL/Setup.ini` |
| `roots/` | 覆盖文件：`common/`、`client/`、`server/` |
| `resourcepacks/`、`shaderpacks/` | 资源包与光影包描述符 |
| `scripts/` | `devtool.mjs` 与发布校验脚本 |
| `hotai/` | 经确认的字节码补丁（`.badiff`） |
| `docs/` | 安装、开发、迁移、发布文档 |

本机的 `mods/*.jar`、世界、日志、NeoForge 库、导出的 ZIP 都不进 Git；用 `git check-ignore -v -- <路径>` 查具体规则。

## 日常改动流程

1. 在带 `needs-claim` 的 issue 下评论 `/claim`，等自动化设置负责人和 `claimed` 标签。
2. 从 `main` 开分支：`git switch -c feat/mod-example main`。
3. 改描述符、配置或脚本。新增模组按[模组维护](pack.md)选择 `add-curseforge`、`add-github` 或 `add-url`，不要手写下载地址。
4. 同步并刷新：

```powershell
.\devtool.bat install-files
.\devtool.bat generate-integrity-manifest
.\devtool.bat refresh
.\devtool.bat check
git status --short --untracked-files=all
```

5. 按改动范围验证：启动客户端、进服、`/reload`、检查 `logs/latest.log` 与 `logs/createdelight_pack_integrity.json`。
6. 提交并开 PR。提交标题用 `type(scope): 结果`，例如 `fix(kubejs): 修正茶饮灌装配方`。工具或导出逻辑改动跑 `npm run test:devtool`；JS 改动跑 `npm run format:js:check`。

## 构建四个包

在 `main` 上先确认版本与完整性清单，再依次导出。产物落在仓库根目录，不是 `dist/`。

```powershell
.\devtool.bat export-curseforge
.\devtool.bat export-client
.\devtool.bat export-server
.\devtool.bat export-server-installer
```

| 命令 | 产物 | 用途 |
| --- | --- | --- |
| `export-curseforge` | `curseforge-export.zip` | 客户端 CurseForge/Prism 安装包 |
| `export-client` | `client-full.zip` | 客户端全量实例 |
| `export-server` | `server-pack.zip` | 服务端全量包 |
| `export-server-installer` | `server-installer.zip` | 服务端下载型安装包 |

前三个命令导出前会重读本机受管 JAR 并重生成 `kubejs/config/createdelight_pack_integrity_expected.json`；服务端安装包使用已有清单。导出后核对压缩包内的 `mods/` 数量、`config/createdelight_release_info.json` 和分端文件是否符合预期。

## 版本与发布

社区版版本号用 `vMAJOR.MINOR.PATCH-community`，当前基线为 `v0.1.0-community`。发布步骤：

1. `.\devtool.bat set-version <版本>`，同步模板、BCC `modpackVersion`、FancyMenu 窗口标题里的版本段。
2. 重新导出四个包，记录文件大小与 SHA-256。
3. 把产物改成 GitHub 能接受的资产名。GitHub Release 资产名不允许 `[`、`]`，统一用点号：

```text
Client.Create-Delight-Rebirth-Community-v0.1.0-community.zip
Client-Full.Create-Delight-Rebirth-Community-v0.1.0-community.zip
Server.Create-Delight-Rebirth-Community-v0.1.0-community.zip
Server-Installer.Create-Delight-Rebirth-Community-v0.1.0-community.zip
release-info.json
```

4. 打 tag 并推送：`git tag -f v0.1.0-community <commit> && git push backup v0.1.0-community --force`。tag 指向实际打包的提交，不要指向文档提交。
5. 上传并覆盖旧资产：

```powershell
gh release upload v0.1.0-community -R CatMiMiWYK/Create-Delight-Rebirth-Community-neoforge1.21.1 <文件> --clobber
```

6. 更新 Release 正文：模组数、MC/NeoForge 版本、四个包的用途、安装入口、已知问题。正文里的模组数必须与 `index.toml` 和实例实际启用数一致。

## 常见坑

- **主菜单人物重合、皮肤花屏**：`player_entity` 的 `advanced_posx` 用退出按钮宽度做步进，复制元素时步进数没改就会完全重叠，两套皮肤 z-fighting。见[主菜单与窗口](menu.md)。
- **服务端描述符被忽略**：`.gitignore` 的 `server/` 规则会连 `mods/server/` 一起忽略。服务端专用模组放到 `mods/common/`，在描述符里写 `side = "server"`。
- **完整性清单对不上**：先确认 JAR 已下载、嵌套 JAR 的 mod ID 能解析，再重跑 `generate-integrity-manifest`；不要手改预期清单。
- **Release 资产名报 `Validation Failed`**：检查是否带方括号、空格或中文，统一改成点号分隔的 ASCII 名。
- **刷新后索引没变**：`refresh` 只重建 `index.toml`，新增描述符要先放对目录；改模板要先 `prepare-pack`。
- **配置写入后不生效**：FancyMenu、窗口标题、启动脚本需要重启客户端；只有服务端脚本和部分数据包能 `/reload`。
- **文件编码**：配置和脚本统一 UTF-8（无 BOM），否则 FancyMenu/KubeJS 可能读不到中文或直接报解析错误。

## 提交前检查

- [ ] `.\devtool.bat check` 通过
- [ ] `index.toml`、完整性清单与描述符一致
- [ ] 客户端能启动，目标功能实测通过
- [ ] 服务端能启动，进服/握手正常（涉及双端时）
- [ ] `git status --short --untracked-files=all` 没有漏掉的配置或资源
- [ ] 文档与版本号同步更新
