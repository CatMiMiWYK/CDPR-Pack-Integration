// priority: 900
// 由 CDR main 自动提取的增量（Create Northstar）。每条配方都做存在性守卫，缺物品时静默跳过。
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
    [
      'createdelightcore:fuel_mixtures',
      'createdieselgenerators:gasoline',
      'createdieselgenerators:diesel',
    ],
    () => {
      e.recipes.create
        .mixing(Fluid.of('createdelightcore:fuel_mixtures', 100), [
          Fluid.of('createdieselgenerators:gasoline', 50),
          Fluid.of('createdieselgenerators:diesel', 50),
        ])
        .id('createdelightcore:recipes/fuel_mixtures');
    }
  );
  run(
    [
      'createdelightcore:fuel_mixtures',
      'createdieselgenerators:gasoline',
      'createdieselgenerators:biodiesel',
    ],
    () => {
      e.recipes.create
        .mixing(Fluid.of('createdelightcore:fuel_mixtures', 200), [
          Fluid.of('createdieselgenerators:gasoline', 50),
          Fluid.of('createdieselgenerators:biodiesel', 75),
        ])
        .id('createdelightcore:sub_recipes/fuel_mixtures');
    }
  );
  run(
    [
      'createdelightcore:ice_lubricating_oil',
      'createdelightcore:lubricating_oil',
      'createdelightcore:ice_dragon_blood',
    ],
    () => {
      e.recipes.create.mixing(Fluid.of('createdelightcore:ice_lubricating_oil', 500), [
        Fluid.of('createdelightcore:lubricating_oil', 250),
        Fluid.of('createdelightcore:ice_dragon_blood', 25),
      ]);
    }
  );
});

// 12-12 修正：以下标签原本写在错误的 tags 事件里（item/block/fluid 混用），按真实类型归位
