// priority: 900
// 由 CDR main 自动提取的增量（Create Delight）。每条配方都做存在性守卫，缺物品时静默跳过。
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
  const refillModule = (module, requirements, charge, id) => {
    e.custom({
      type: 'createdelightcore:configuration_module_refill',
      category: 'misc',
      module: { item: module },
      ingredients: requirements.map(([item, count]) => ({
        ingredient: { item: item },
        count: count,
      })),
      charge: charge,
    }).id(id);
  };
  run(
    ['createdelightcore:control_configuration_module', 'createdelightcore:brass_control_component'],
    () =>
      refillModule(
        'createdelightcore:control_configuration_module',
        [['createdelightcore:brass_control_component', 1]],
        4,
        'createdelightcore:control_configuration_module_refill'
      )
  );
  run(
    [
      'createdelightcore:fluid_configuration_module',
      'createdelightcore:copper_fluid_component',
      'createdelightcore:sealed_joint_component',
    ],
    () =>
      refillModule(
        'createdelightcore:fluid_configuration_module',
        [
          ['createdelightcore:copper_fluid_component', 1],
          ['createdelightcore:sealed_joint_component', 1],
        ],
        8,
        'createdelightcore:fluid_configuration_module_refill'
      )
  );
  run(
    [
      'createdelightcore:kinetic_configuration_module',
      'createdelightcore:kinetic_transmission_component',
    ],
    () =>
      refillModule(
        'createdelightcore:kinetic_configuration_module',
        [['createdelightcore:kinetic_transmission_component', 1]],
        4,
        'createdelightcore:kinetic_configuration_module_refill'
      )
  );
  run(
    ['createdelightcore:logistics_configuration_module', 'createdelightcore:logic_component'],
    () =>
      refillModule(
        'createdelightcore:logistics_configuration_module',
        [['createdelightcore:logic_component', 1]],
        4,
        'createdelightcore:logistics_configuration_module_refill'
      )
  );
  run(
    [
      'createdelightcore:structural_configuration_module',
      'createdelightcore:andesite_structure_component',
    ],
    () =>
      refillModule(
        'createdelightcore:structural_configuration_module',
        [['createdelightcore:andesite_structure_component', 1]],
        4,
        'createdelightcore:structural_configuration_module_refill'
      )
  );
});

// 12-12 修正：以下标签原本写在错误的 tags 事件里（item/block/fluid 混用），按真实类型归位
