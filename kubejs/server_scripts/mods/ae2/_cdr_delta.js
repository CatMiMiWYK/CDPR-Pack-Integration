// priority: 900
// 由 CDR main 自动提取的增量（AE2）。每条配方都做存在性守卫，缺物品时静默跳过。
ServerEvents.recipes((event) => {
  const e = event;
  const run = (ids, fn) => {
    if (!ids.every((id) => !id.includes(':') || global.cdrHasItem(id))) return;
    try {
      fn();
    } catch (err) {
      console.warn('[CDR增量跳过] ' + err);
    }
  };
  run(['ae2:energy_cell'], () => {
    event.recipes.create_new_age
      .energising(
        'ae2:energy_cell',
        Item.of('ae2:energy_cell', { 'ae2:stored_energy': 200000.0 }).weakNBT(),
        400000
      )
      .id('createdelightcore:energising/energy_cell');
  });
  run(['ae2:dense_energy_cell'], () => {
    event.recipes.create_new_age
      .energising(
        'ae2:dense_energy_cell',
        Item.of('ae2:dense_energy_cell', { 'ae2:stored_energy': 1600000.0 }).weakNBT(),
        3200000
      )
      .id('createdelightcore:energising/dense_energy_cell');
  });
  run(['megacells:mega_energy_cell'], () => {
    event.recipes.create_new_age
      .energising(
        'megacells:mega_energy_cell',
        Item.of('megacells:mega_energy_cell', { 'ae2:stored_energy': 12800000.0 }).weakNBT(),
        25600000
      )
      .id('createdelightcore:energising/mega_energy_cell');
  });
  run(['ae2:fluix_covered_cable'], () => {
    event.recipes.create_dragons_plus
      .freezing(
        'ae2:fluix_covered_cable',
        Ingredient.of('#ae2:covered_cable').subtract('ae2:fluix_covered_cable')
      )
      .id('createdelightcore:fan_freezing/fluix_covered_cable');
  });
  run(['ae2:fluix_glass_cable'], () => {
    event.recipes.create_dragons_plus
      .freezing(
        'ae2:fluix_glass_cable',
        Ingredient.of('#ae2:glass_cable').subtract('ae2:fluix_glass_cable')
      )
      .id('createdelightcore:fan_freezing/fluix_glass_cable');
  });
  run(['ae2:fluix_covered_dense_cable'], () => {
    event.recipes.create_dragons_plus
      .freezing(
        'ae2:fluix_covered_dense_cable',
        Ingredient.of('#ae2:covered_dense_cable').subtract('ae2:fluix_covered_dense_cable')
      )
      .id('createdelightcore:fan_freezing/fluix_covered_dense_cable');
  });
  run(['ae2:fluix_smart_cable'], () => {
    event.recipes.create_dragons_plus
      .freezing(
        'ae2:fluix_smart_cable',
        Ingredient.of('#ae2:smart_cable').subtract('ae2:fluix_smart_cable')
      )
      .id('createdelightcore:fan_freezing/fluix_smart_cable');
  });
  run(['ae2:fluix_smart_dense_cable'], () => {
    event.recipes.create_dragons_plus
      .freezing(
        'ae2:fluix_smart_dense_cable',
        Ingredient.of('#ae2:smart_dense_cable').subtract('ae2:fluix_smart_dense_cable')
      )
      .id('createdelightcore:fan_freezing/smart_dense_cable');
  });
});

// 12-12 修正：以下标签原本写在错误的 tags 事件里（item/block/fluid 混用），按真实类型归位
