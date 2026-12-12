// priority: 900
// 由 CDR main 自动提取的增量（Cosmopolitan）。每条配方都做存在性守卫，缺物品时静默跳过。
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
  run(
    ['cosmopolitan:jelly_roll', 'bakeries:cut_cake_base', 'cosmopolitan:berry_syrup_bottle'],
    () => {
      e.recipes.minecraft
        .crafting_shapeless('cosmopolitan:jelly_roll', [
          'bakeries:cut_cake_base',
          'cosmopolitan:berry_syrup_bottle',
        ])
        .id('createdelightcore:farmersdelight/jelly_roll');
    }
  );
});

// 12-12 修正：以下标签原本写在错误的 tags 事件里（item/block/fluid 混用），按真实类型归位
