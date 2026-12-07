// priority: 900
// 由 CDR main 自动提取的增量（mbd2）。每条配方都做存在性守卫，缺物品时静默跳过。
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
  run(['createdelightcore:andesite_export_bus', 'createdelightcore:andesite_import_bus'], () => {
    e.recipes.kubejs.shapeless(
      'createdelightcore:andesite_export_bus',
      'createdelightcore:andesite_import_bus'
    );
  });
  run(['createdelightcore:andesite_import_bus', 'createdelightcore:andesite_export_bus'], () => {
    e.recipes.kubejs.shapeless(
      'createdelightcore:andesite_import_bus',
      'createdelightcore:andesite_export_bus'
    );
  });
  run(['createdelightcore:steel_export_bus', 'createdelightcore:steel_import_bus'], () => {
    e.recipes.kubejs.shapeless(
      'createdelightcore:steel_export_bus',
      'createdelightcore:steel_import_bus'
    );
  });
  run(['createdelightcore:steel_import_bus', 'createdelightcore:steel_export_bus'], () => {
    e.recipes.kubejs.shapeless(
      'createdelightcore:steel_import_bus',
      'createdelightcore:steel_export_bus'
    );
  });
  run(
    ['createdelightcore:forged_steel_export_bus', 'createdelightcore:forged_steel_import_bus'],
    () => {
      e.recipes.kubejs.shapeless(
        'createdelightcore:forged_steel_export_bus',
        'createdelightcore:forged_steel_import_bus'
      );
    }
  );
  run(
    ['createdelightcore:forged_steel_import_bus', 'createdelightcore:forged_steel_export_bus'],
    () => {
      e.recipes.kubejs.shapeless(
        'createdelightcore:forged_steel_import_bus',
        'createdelightcore:forged_steel_export_bus'
      );
    }
  );



  run(
    [
      'createdelightcore:steel_fan',
      'createdelightcore:forge_steel_fan',
      'ae2:sky_dust',
      'createdelightcore:molten_forged_steel',
    ],
    () => {
      {
        let iner = 'createdelightcore:steel_fan';
        e.recipes.create
          .sequenced_assembly('createdelightcore:forge_steel_fan', iner, [
            cd_step_deploying(iner, iner, 'ae2:sky_dust'),
            e.recipes.create.filling(iner, [
              iner,
              Fluid.of('createdelightcore:molten_forged_steel', 90),
            ]),
            cd_step_pressing(iner, iner),
          ])
          .transitionalItem(iner)
          .loops(4)
          .id('createdelightcore:sequenced_assembly/forge_steel_fan');
      }
    }
  );
  run(
    [
      'createdelightcore:forge_steel_fan',
      'createdelightcore:dragon_steel_fan',
      'ae2:sky_dust',
      'createdelightcore:molten_dragon_steel',
    ],
    () => {
      {
        let iner = 'createdelightcore:forge_steel_fan';
        e.recipes.create
          .sequenced_assembly('createdelightcore:dragon_steel_fan', iner, [
            cd_step_deploying(iner, iner, 'ae2:sky_dust'),
            e.recipes.create.filling(iner, [
              iner,
              FluidIngredients('createdelightcore:molten_dragon_steel', 90),
            ]),
            cd_step_pressing(iner, iner),
          ])
          .transitionalItem(iner)
          .loops(4)
          .id('createdelightcore:sequenced_assembly/dragon_steel_fan');
      }
    }
  );

  run(
    [
      'createdelightcore:life_matter_injector',
      'create:brass_sheet',
      'create:brass_funnel',
      'create:brass_casing',
      'createdelightcore:quality_absorber',
      'vintageimprovements:centrifuge',
    ],
    () => {
      e.recipes.kubejs
        .shaped('createdelightcore:life_matter_injector', ['ABA', 'CDC', 'AEA'], {
          A: 'create:brass_sheet',
          B: 'create:brass_funnel',
          C: 'create:brass_casing',
          D: 'createdelightcore:quality_absorber',
          E: 'vintageimprovements:centrifuge',
        })
        .id('createdelightcore:life_matter_injector');
    }
  );





  run(
    [
      'createdelightcore:supply_commission_table',
      'create:brass_sheet',
      'create:clipboard',
      'create:sturdy_sheet',
      'minecraft:cartography_table',
      'lightmanscurrency:trading_core',
    ],
    () => {
      e.recipes.kubejs
        .shaped('createdelightcore:supply_commission_table', ['FBA', 'CDC', 'AEA'], {
          A: 'create:brass_sheet',
          B: 'create:clipboard',
          C: 'create:sturdy_sheet',
          D: 'minecraft:cartography_table',
          E: 'lightmanscurrency:trading_core',
          F: supplyCommissionCertificate,
        })
        .keepIngredient(supplyCommissionCertificate)
        .id('createdelightcore:supply_commission_table');
    }
  );
  run(
    [
      'createdelightcore:order_requester',
      'create:brass_sheet',
      'create:stock_link',
      'create:packager',
      'create:clipboard',
      'create:redstone_link',
    ],
    () => {
      e.recipes.kubejs
        .shaped('createdelightcore:order_requester', ['FBA', 'CDC', 'AEA'], {
          A: 'create:brass_sheet',
          B: 'create:stock_link',
          C: 'create:packager',
          D: 'create:clipboard',
          E: 'create:redstone_link',
          F: orderRequesterCertificate,
        })
        .keepIngredient(orderRequesterCertificate)
        .id('createdelightcore:order_requester');
    }
  );
  run(
    [
      'createdelightcore:order_board',
      'create:brass_sheet',
      'create:clipboard',
      'minecraft:item_frame',
      'create:stock_link',
      'lightmanscurrency:trading_core',
    ],
    () => {
      e.recipes.kubejs
        .shaped('createdelightcore:order_board', ['FBA', 'CDC', 'AEA'], {
          A: 'create:brass_sheet',
          B: 'create:clipboard',
          C: 'minecraft:item_frame',
          D: 'create:stock_link',
          E: 'lightmanscurrency:trading_core',
          F: orderBoardCertificate,
        })
        .keepIngredient(orderBoardCertificate)
        .id('createdelightcore:order_board');
    }
  );
  run(
    [
      'createdelightcore:order_submission_port',
      'create:brass_sheet',
      'create:packager',
      'create:brass_funnel',
      'createdelightcore:order_deliverer_item',
      'lightmanscurrency:trading_core',
    ],
    () => {
      e.recipes.kubejs
        .shaped('createdelightcore:order_submission_port', ['FBA', 'CDC', 'AEA'], {
          A: 'create:brass_sheet',
          B: 'create:packager',
          C: 'create:brass_funnel',
          D: 'createdelightcore:order_deliverer_item',
          E: 'lightmanscurrency:trading_core',
          F: orderSubmissionCertificate,
        })
        .keepIngredient(orderSubmissionCertificate)
        .id('createdelightcore:order_submission_port');
    }
  );
  run(['createdelightcore:contract_executor', 'createdelightcore:order_deliverer_item'], () => {
    // e.recipes.kubejs.shapeless(
    //     "createdelightcore:contract_executor",
    //     [
    //         "createdelightcore:order_deliverer_item",
    //         "#create:table_cloths"
    //     ]
    // ).id("createdelightcore:contract_executor");
  });

});
