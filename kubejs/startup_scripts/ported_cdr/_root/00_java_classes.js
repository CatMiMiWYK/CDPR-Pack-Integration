// priority: 1200
// 移植自 CDR，类名按 CDC 2.0.0.7（io.github.jasonsimpart.*）与 NeoForge 1.21 校正；
// 缺失类返回 null，避免单点失败导致整表崩掉。

// 以下类在当前模组组合里已确认「不存在且无同类替代」：模组被重写、或 API 整块移除。
// 保留引用只为兼容旧脚本，加载失败时静默返回 null，不再刷 warning。
global.CDPortKnownAbsent = {
  'com.tarinoita.solsweetpotato.tracking.FoodInstance':
    "Sol's Sweet Potato 未安装，食物记录改由 solcarrot / sollimepie 提供",
  'com.tarinoita.solsweetpotato.tracking.FoodList': '同上',
  'de.cadentem.quality_food.config.QualityConfig':
    'quality_food 2.3.x 已拆成 ServerConfig / ClientConfig / FarmlandConfig',
  'com.github.alexthe666.iceandfire.entity.EntityDragonBase':
    'IceAndFireCE 重写，com.github.alexthe666 包整体不存在',
  'com.github.alexthe666.iceandfire.entity.props.EntityDataProvider':
    'IceAndFireCE 已移除 props 包',
  'com.lowdragmc.mbd2.api.recipe.ingredient.FluidIngredient':
    'Multiblocked2 21.0.6 的 ingredient 包只剩 EntityIngredient',
  'com.lowdragmc.mbd2.api.recipe.ingredient.SizedIngredient': '同上',
  'com.lowdragmc.lowdraglib.side.fluid.FluidStack':
    'LDLib2 包名整体改为 com.lowdragmc.lowdraglib2.*，该类不存在',
  'com.lowdragmc.lowdraglib.gui.widget.SelectorWidget':
    'LDLib2 控件改到 gui/ui/elements，无同名控件',
  'com.lowdragmc.lowdraglib.gui.widget.SwitchWidget':
    'LDLib2 对应 Switch / SwitchElement，API 不同',
  'com.lowdragmc.lowdraglib.gui.texture.ResourceBorderTexture':
    'LDLib2 改为 gui/texture/ColorBorderTexture，API 不同',
  'dev.latvian.mods.kubejs.core.FluidStackKJS':
    'KubeJS 2101 的 core 接口不对外开放，Java.loadClass 取不到（类本身在 jar 里）',
};

global.CDPortTryLoad = function (name) {
  try {
    return Java.loadClass(name);
  } catch (err) {
    if (!global.CDPortKnownAbsent[name]) {
      console.warn('[CDPort] class missing: ' + name);
    }
    return null;
  }
};

global.CDStartupJavaClasses = (function () {
  let L = global.CDPortTryLoad;
  return {
    // Lightman's Currency
    $AuctionTradeData: L(
      'io.github.lightman314.lightmanscurrency.common.traders.auction.tradedata.AuctionTradeData'
    ),
    $ItemTradeData: L(
      'io.github.lightman314.lightmanscurrency.common.traders.item.tradedata.ItemTradeData'
    ),
    $PlayerListing: L(
      'io.github.lightman314.lightmanscurrency.common.traders.rules.types.PlayerListing'
    ),
    $TraderAPI: L('io.github.lightman314.lightmanscurrency.api.traders.TraderAPI'),
    $TraderData: L('io.github.lightman314.lightmanscurrency.api.traders.TraderData'),
    $TraderDataCache: L(
      'io.github.lightman314.lightmanscurrency.common.data.types.TraderDataCache'
    ),
    CoinValue: L('io.github.lightman314.lightmanscurrency.api.money.value.builtin.CoinValue'),
    MoneyAPI: L('io.github.lightman314.lightmanscurrency.api.money.MoneyAPI'),
    CoinAPI: L('io.github.lightman314.lightmanscurrency.api.money.coins.CoinAPI'),

    // Common startup integrations
    $BrassDroneEntity: L('net.mcreator.createstuffadditions.entity.BrassDroneEntity'),
    $CustomPortalBuilder: L('net.kyrptonaught.customportalapi.api.CustomPortalBuilder'),
    $FoodBuilder: L('dev.latvian.mods.kubejs.item.FoodBuilder'),
    $FoodInstance: L('com.tarinoita.solsweetpotato.tracking.FoodInstance'),
    $FoodList: L('com.tarinoita.solsweetpotato.tracking.FoodList'),
    $ItemEffect: L('se.mickelus.tetra.effect.ItemEffect'),
    $ModularItem: L('se.mickelus.tetra.items.modular.ModularItem'),
    $OrderCandidateFinder: L('io.github.jasonsimpart.content.order.OrderCandidateFinder'),
    $OrderDataKubeBridge: L('io.github.jasonsimpart.content.order.data.OrderDataKubeBridge'),
    $OrderGoodsQuality: L('io.github.jasonsimpart.content.order.OrderGoodsQuality'),
    $OrderInfo: L('io.github.jasonsimpart.content.order.OrderInfo'),
    $OrderTypeProperties: L('io.github.jasonsimpart.content.order.OrderTypeProperties'),
    $PackageItem: L('com.simibubi.create.content.logistics.box.PackageItem'),
    $QualityConfig: L('de.cadentem.quality_food.config.QualityConfig'),
    $QualityUtils: L('de.cadentem.quality_food.util.QualityUtils'),

    // Minecraft / NeoForge / CDC
    ForgeRegistries: L('net.minecraft.core.registries.BuiltInRegistries'),
    CDConfig: L('io.github.jasonsimpart.Config'),
  };
})();

global.CDLightmansCurrencyApi = {
  CoinValue: global.CDStartupJavaClasses.CoinValue,
  MoneyAPI: global.CDStartupJavaClasses.MoneyAPI,
  CoinAPI: global.CDStartupJavaClasses.CoinAPI,
  ForgeRegistries: global.CDStartupJavaClasses.ForgeRegistries,
  CDConfig: global.CDStartupJavaClasses.CDConfig,
  AuctionTradeData: global.CDStartupJavaClasses.$AuctionTradeData,
  TraderAPI: global.CDStartupJavaClasses.$TraderAPI,
  TraderData: global.CDStartupJavaClasses.$TraderData,
  ItemTradeData: global.CDStartupJavaClasses.$ItemTradeData,
  PlayerListing: global.CDStartupJavaClasses.$PlayerListing,
  TraderDataCache: global.CDStartupJavaClasses.$TraderDataCache,
};

global.CDStartupJavaClasses.getTetraWorkbenchStats = function () {
  if (this.TetraWorkbenchStats == null) {
    let L = global.CDPortTryLoad;
    this.TetraWorkbenchStats = {
      $StatFormat: L('se.mickelus.tetra.gui.stats.getter.StatFormat'),
      $StatGetterEffectEfficiency: L(
        'se.mickelus.tetra.gui.stats.getter.StatGetterEffectEfficiency'
      ),
      $TooltipGetterMultiValue: L('se.mickelus.tetra.gui.stats.getter.TooltipGetterMultiValue'),
      $WorkbenchStatsGui: L('se.mickelus.tetra.blocks.workbench.gui.WorkbenchStatsGui'),
      $StatsHelper: L('se.mickelus.tetra.gui.stats.StatsHelper'),
      $LabelGetterBasic: L('se.mickelus.tetra.gui.stats.getter.LabelGetterBasic'),
      $StatGetterEffectLevel: L('se.mickelus.tetra.gui.stats.getter.StatGetterEffectLevel'),
      $TooltipGetterInteger: L('se.mickelus.tetra.gui.stats.getter.TooltipGetterInteger'),
      $HoloStatsGui: L('se.mickelus.tetra.items.modular.impl.holo.gui.craft.HoloStatsGui'),
      $GuiStatBar: L('se.mickelus.tetra.gui.stats.bar.GuiStatBar'),
    };
  }
  return this.TetraWorkbenchStats;
};
