# 脚本全量移植批次记录（startup / server）

移植源：`Create-Delight-Remake`（CDR，1.20.1 / Forge）
移植目标：`CDPR-Port`（CDPR，1.21.1 / NeoForge 21.1.251）
落盘位置：`kubejs/{startup,server}_scripts/ported_cdr/<原顶层目录>/<文件>`
生成脚本：`Create-Delight-Project-Rebirth-Dev/scripts/port_all_scripts.py`（`--apply` 写入）

## 一、移植范围与结果

| 类别 | CDR 源 | 本次移植 | 跳过 | 说明 |
|------|--------|----------|------|------|
| startup_scripts | 117 文件 | 72 | 22 个 `@recipes` 类型桩 + 23 个已存在同名 | 68 个落在 `ported_cdr/`（另 4 个在后续修复中转 `.disabled`） |
| server_scripts | 353 文件 | 206 | 0 | 147 个因 basename 已存在于 CDPR 而跳过 |

累计新增脚本 **271 个 / 约 25.4k 行**。

自动转换命中：
- `forge:` → `neoforge:` 共 104 处（startup 7 + server 97）
- `e.remove({id})` → `remove_recipes_id(e, [...])` 3 处
- `ItemEvents.tooltip` → `ItemEvents.modifyTooltips`、`JEIEvents` → `RecipeViewerEvents`、`new ResourceLocation(` → `ResourceLocation.parse(`、`ForgeEvents` → `NeoForgeEvents`：命中 0（CDR 脚本本就没用这些写法）

## 二、1.20 → 1.21 KubeJS API 差异清单（实测）

以下均为**运行期实测**结论，不是推测。

### 2.1 已改名 / 已确认可用

| 1.20 写法 | 1.21 正确写法 |
|-----------|---------------|
| `item.burnTime = n` | `item.setBurnTime(n)` |
| `item.setCraftingRemainingItemFTBL(x)` | `item.setCraftingRemainder(x)` |
| `JsonIO.write(f, JsonIO.of(obj).getAsJsonObject())` | `JsonIO.write(f, obj)`（直接传 JS 对象） |
| `"multiply_total"`（属性 modifier 枚举） | `"add_multiplied_total"` |
| `new ResourceLocation(` | `ResourceLocation.parse(` |

### 2.2 已彻底移除，需要替代方案

| 1.20 API | 状态 | 处置 |
|----------|------|------|
| `ItemEvents.armorTierRegistry` | 移除。`ItemEvents` 只剩 `modification` / `modifyTooltips` | 删块；空气套装防御/韧性本就 0，语义等价 |
| `ClientEvents.init` | 移除。`ClientEvents` 现有：`generateAssets`、`blockEntityRendererRegistry`、`entityRendererRegistry`、`menuScreenRegistry`、`loggedIn`、`loggedOut`、`tick`、`leftDebugInfo`、`rightDebugInfo`、`atlasSpriteRegistry`、`lang`、`particleProviderRegistry`、`highlight` | Tetra 工作台统计条整体隔离 |
| `CapabilityEvents` | 移除（KubeJS 2101 无该类） | `attach_capability.js` 隔离 |
| `NeoForgeEvents` / `ForgeEvents` | 移除（jar 内无该类） | `forge_event.js` 隔离 |
| `item.foodProperties = food => {...}` | `ItemModifications` 无该字段 | `modifier_item.js`（614 行食物体系）隔离，待用 DataComponent 重写 |
| `item.fireResistant` / `item.maxDamage` / `item.maxStackSize` | 同上，均无 | 同上 |
| `FluidBuilder.thinTexture` / `thickTexture` / `bucketColor` / `createAttributes` / `tickDelay` | 全部移除 | 链式调用删除或用 try 包裹 |
| `CropBlockBuilder.dropSeed` | 移除（1.21 由 loot table 控制种子掉落） | 删调用 |
| `ArmorItemBuilder.tier` | 移除 | 删调用 |
| `java.*` 全局（小写） | 不存在；且 `Java.loadClass("java.nio.file.Files")` 被 class filter 拦截 | 改用 KubeJS 自带 `JsonIO` |

### 2.3 `ItemModifications` 实际可用成员（从字节码提取）

`setBurnTime`、`setCraftingRemainder`、`setTier`、`setNameKey`、`disableRepair`、`components` / `overrideComponent`、`item` 字段。

> 1.21 的物品属性走 DataComponent 体系；凡 1.20 的属性直赋值写法都要按此重写。

## 三、CDC 包名变更（重要）

CDR 侧 CDC 为 `io.github.jasonsimpart.createdelightcore.*`；CDPR 侧 `createdelightcore-2.0.0.7.jar` **去掉了 modId 段**，全部为 `io.github.jasonsimpart.*`：

| CDR 类名 | CDPR 实际类名 |
|----------|---------------|
| `...createdelightcore.CDConfig` | `io.github.jasonsimpart.Config` |
| `...createdelightcore.content.order.OrderCandidateFinder` | `io.github.jasonsimpart.content.order.OrderCandidateFinder` |
| `...content.order.data.OrderDataKubeBridge` | `io.github.jasonsimpart.content.order.data.OrderDataKubeBridge` |
| `...content.order.OrderGoodsQuality` / `OrderInfo` / `OrderTypeProperties` | `io.github.jasonsimpart.content.order.*`（同名） |

`00_java_classes.js` 已整体重写为 `global.CDPortTryLoad(name)` 容错加载：任一 `Java.loadClass` 失败只警告并返回 `null`，不再让整张类表崩掉连带所有下游脚本。

缺失类（返回 null）：`solsweetpotato.FoodInstance/FoodList`（mod 未装）、`quality_food.config.QualityConfig`（1.21 改名）、`kubejs.registry.RegistryInfo`、`kubejs.recipe.schema.minecraft.ShapedRecipeSchema`。

## 四、隔离清单（4 个 `.js.disabled`）

| 文件 | 原因 | 影响 |
|------|------|------|
| `_root/attach_capability.js` | `CapabilityEvents` 在 2101 不存在 | tetra 充能物品的能量 capability 失效 |
| `_root/forge_event.js` | `NeoForgeEvents` 不存在 | 9 类 tetra 特殊攻击/防御效果的事件分发不绑定 |
| `_root/modifier_item.js` | `foodProperties` / `maxDamage` / `maxStackSize` / `fireResistant` 全部移除 | 614 行食物数值与效果微调未生效 |
| `_root/effectInWorkbench.js` | `ClientEvents.init` 不存在，且依赖 Tetra 7.0 GUI 结构 | Tetra 工作台自定义统计条不显示 |

## 五、验证状态

- **startup**：`Loaded 99/99 KubeJS startup scripts in 4.1 s with 0 errors and 3 warnings`
- **client**：`Loaded 43/43 KubeJS client scripts in 0.3 s with 0 errors and 0 warnings`
- **启动**：`Game took 139–152 seconds to start`，无 crash
- **语法**：`node --check` 全量通过 — startup 移植 68 个 / server 移植 203 个，**0 语法错误**
- **server 运行期**：**尚未验证**。`--quickPlaySingleplayer` 在 FML `forgeclient` 启动链下不生效（参数确实传入并被 ModLauncher 记录，但游戏停主菜单，无世界加载日志）；世界 `porttest` 的 `DataVersion=3955`（1.21.1）本身兼容。桌面接管授权超时，未能走 GUI 进世界。

## 六、遗留项

1. `server_scripts` 206 个脚本需在进入世界后观察 `Loaded N/N KubeJS server scripts` 及其错误数——当前只有语法级保证。
2. `modifier_item.js` 需按 DataComponent 重写（`DataComponents.FOOD` / `MAX_DAMAGE` / `MAX_STACK_SIZE` / `FIRE_RESISTANT`）。
3. `attach_capability.js` 若需恢复，应改走 NeoForge `RegisterCapabilitiesEvent` 的 Java 侧注册。
4. `effectInWorkbench.js` 依赖 Tetra 7.0 的 `WorkbenchStatsGui` 新结构，需按 7.0 源码重写。
5. `minecraft:generic.max_health` 等 1.21 已去掉 `generic.` 前缀，`registery_mob_effect.js` 目前未报错但建议核对。
