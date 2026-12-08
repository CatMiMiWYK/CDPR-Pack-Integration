// priority: 790
// Kinetic Pixel（Create Firearms Patch）在 1.21.1 无对应版本。
// 按口径：保留物品注册，仅用于配方的材料/中间产物，不实现任何功能。
// 原模组素材已无处可取，这里统一借用语义相近的现有贴图并挂 translationKey，
// 避免 JEI 里出现原始 id 与粉黑格。
StartupEvents.registry('item', (e) => {
  const TEX = {
    ammunitionbox: 'minecraft:item/bundle',
    andesitealloycompressionsheet: 'create:item/iron_sheet',
    bambooshell: 'minecraft:item/bamboo',
    barrel: 'minecraft:item/iron_ingot',
    barrelloot: 'minecraft:item/iron_nugget',
    barrelreuse: 'minecraft:item/iron_nugget',
    brasscompressionsheet: 'create:item/brass_sheet',
    componenttemplate: 'minecraft:item/paper',
    emptygascylinder: 'minecraft:item/bucket',
    enderalloycompressionsheet: 'create:item/sturdy_sheet',
    enderalloyingot: 'create:item/brass_ingot',
    enderalloyingotloot: 'create:item/brass_ingot',
    endercsloot: 'minecraft:item/ender_pearl',
    firearmworktable: 'minecraft:item/crafting_table',
    gascylinder: 'minecraft:item/bucket',
    graycotton: 'minersdelight:block/gossypium',
    graycottonseed: 'minersdelight:block/gossypium',
    heatpoweredfirearmblueprint: 'minecraft:item/paper',
    kineticpixel: 'create:item/precision_mechanism',
    laboratorialfirearmblueprint: 'minecraft:item/paper',
    magicpoweredfirearmblueprint: 'minecraft:item/paper',
    nitropropellant: 'minecraft:item/gunpowder',
    pistonexciter: 'minecraft:item/piston',
    pistonloot: 'minecraft:item/piston',
    pressurepoweredfirearmblueprint: 'minecraft:item/paper',
    shellloot: 'minecraft:item/gold_nugget',
    specialsteelcompressionsheet: 'create:item/sturdy_sheet',
    specialsteelingot: 'create:item/sturdy_sheet',
    strikerexciter: 'minecraft:item/flint_and_steel',
    strikerloot: 'minecraft:item/flint',
    tableloot: 'minecraft:item/crafting_table',
    wastedbarrel: 'minecraft:item/iron_ingot',
  };
  const IDS = Object.keys(TEX);
  IDS.forEach((id) => {
    const full = 'kinetic_pixel:' + id;
    try {
      if (BuiltInRegistries.ITEM.containsKey(full)) return;
    } catch (err) {
      // 注册表不可用时直接继续尝试注册
    }
    try {
      e.create(full)
        .texture(TEX[id])
        .translationKey('item.kinetic_pixel.' + id);
    } catch (err) {
      console.warn('[kinetic_pixel 占位注册跳过] ' + full + ': ' + err);
    }
  });
});

StartupEvents.registry('block', (e) => {
  const IDS = ['graycotton0', 'graycotton1', 'graycotton2', 'graycotton3', 'graycotton4', 'graycotton5'];
  IDS.forEach((id) => {
    const full = 'kinetic_pixel:' + id;
    try {
      if (BuiltInRegistries.BLOCK.containsKey(full)) return;
    } catch (err) {
      // 同上
    }
    try {
      e.create(full)
        .soundType('grass')
        .hardness(0)
        .resistance(0)
        .textureAll('minersdelight:block/gossypium')
        .translationKey('block.kinetic_pixel.' + id);
    } catch (err) {
      console.warn('[kinetic_pixel 占位方块跳过] ' + full + ': ' + err);
    }
  });
});
