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
  run(
    ['createdelightcore:control_configuration_module', 'createdelightcore:brass_control_component'],
    () => {
      e.recipes.createdelightcore
        .configuration_module_refill(
          'createdelightcore:control_configuration_module',
          ['createdelightcore:brass_control_component'],
          4
        )
        .id('createdelightcore:control_configuration_module_refill');
    }
  );
  run(
    [
      'createdelightcore:fluid_configuration_module',
      'createdelightcore:copper_fluid_component',
      'createdelightcore:sealed_joint_component',
    ],
    () => {
      e.recipes.createdelightcore
        .configuration_module_refill(
          'createdelightcore:fluid_configuration_module',
          ['createdelightcore:copper_fluid_component', 'createdelightcore:sealed_joint_component'],
          8
        )
        .id('createdelightcore:fluid_configuration_module_refill');
    }
  );
  run(
    [
      'createdelightcore:kinetic_configuration_module',
      'createdelightcore:kinetic_transmission_component',
    ],
    () => {
      e.recipes.createdelightcore
        .configuration_module_refill(
          'createdelightcore:kinetic_configuration_module',
          ['createdelightcore:kinetic_transmission_component'],
          4
        )
        .id('createdelightcore:kinetic_configuration_module_refill');
    }
  );
  run(
    ['createdelightcore:logistics_configuration_module', 'createdelightcore:logic_component'],
    () => {
      e.recipes.createdelightcore
        .configuration_module_refill(
          'createdelightcore:logistics_configuration_module',
          ['createdelightcore:logic_component'],
          4
        )
        .id('createdelightcore:logistics_configuration_module_refill');
    }
  );
  run(
    [
      'createdelightcore:structural_configuration_module',
      'createdelightcore:andesite_structure_component',
    ],
    () => {
      e.recipes.createdelightcore
        .configuration_module_refill(
          'createdelightcore:structural_configuration_module',
          ['createdelightcore:andesite_structure_component'],
          4
        )
        .id('createdelightcore:structural_configuration_module_refill');
    }
  );
});

ServerEvents.tags('item', (e) => {
  const add = (tag, ids) => {
    const ok = ids.filter((id) => !id.includes(':') || global.cdrHasItem(id));
    if (!ok.length) return;
    try {
      e.add(tag, ok);
    } catch (err) {
      console.warn('[CDR标签跳过] ' + err);
    }
  };
  add('createdelightcore:snowman_cooler_fuel/regular', ['minecraft:ice']);
});

ServerEvents.tags('block', (e) => {
  const add = (tag, ids) => {
    const ok = ids.filter((id) => !id.includes(':') || global.cdrHasBlock(id));
    if (!ok.length) return;
    try {
      e.add(tag, ok);
    } catch (err) {
      console.warn('[CDR标签跳过] ' + err);
    }
  };
  add('minecraft:dirt', ['createdelightcore:luna_soil', 'createdelightcore:phantom_compost']);
  add('minecraft:mushroom_grow_block', [
    'createdelightcore:luna_soil',
    'createdelightcore:phantom_compost',
  ]);
  add('minecraft:crops', ['createdelightcore:graycotton']);
  add('createdelightcore:phantom_compost_activators', [
    'createdelightcore:luna_soil',
    'createdelightcore:luna_soil_farmland',
    'createdelightcore:phantom_compost',
    'createdelightcore:fire_lily_cluster',
    'iceandfire:fire_lily',
    'createdelightcore:frost_lily_cluster',
    'iceandfire:frost_lily',
    'createdelightcore:lightning_lily_cluster',
    'iceandfire:lightning_lily',
  ]);
  add('c:ingots', ['createdelightcore:forged_steel_ingot']);
  add('c:ingots/forged_steel', ['createdelightcore:forged_steel_ingot']);
  add('c:plates', ['createdelightcore:forged_steel_sheet']);
  add('c:plates/forged_steel', ['createdelightcore:forged_steel_sheet']);
});
