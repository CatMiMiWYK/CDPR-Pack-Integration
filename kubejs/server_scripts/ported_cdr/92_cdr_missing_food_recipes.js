// priority: 900
// CDR（1.20.1）→ CDPR 1.21.1 缺失配方补齐（第 2 批，食物类）
// 原则（按用户要求）：任何一条配方只要输入物品 / 标签 / 流体在 1.21.1 包里不存在，就整条跳过，
// 让模组自带的默认配方生效，绝不硬塞一个缺料配方进配方表。
// 已跳过（原因见文件末尾注释块）：
//   create_bic_bit:*                    → 模组未安装
//   create_integrated_farming:roost     → 模组未安装
//   ends_delight:dragon_breath_soda     → 需要 create_central_kitchen 流体，模组未安装
//   ends_delight:chorus_flower_tea      → 同上
//   gateways:gate_pearl                 → 1.21 的 gate_pearl 用组件而不是 NBT 字符串，需单独重构
//   *_shaved_ice 的 sequenced_assembly  → 序列里带流体步，1.21 的 nested_recipe 校验不允许
//   farmersrespite 的 steaming          → 1.21 无此配方类型
//   bakeries:bagel                      → CDR 里 4 条互相冲突的 deploying，语义不明
//   youkaishomecoming:shaved_ice_over_rice → 依赖 createdelight:adzuki_beans_seed，1.21 已无此 id
ServerEvents.recipes((event) => {
  const create = event.recipes.create;

  // 统一的可用性守卫：字符串标签看标签，普通 id 看物品，缺一个就返回 false
  const allOk = (list) => {
    for (let i = 0; i < list.length; i++) {
      const x = list[i];
      if (typeof x !== 'string') continue;
      if (x.charAt(0) === '#') {
        if (!cd_tag_ok(x)) return false;
      } else if (!cd_ing_ok(x)) {
        return false;
      }
    }
    return true;
  };
  const fluidOk = (id) => {
    try {
      return cdFluidExists(String(id));
    } catch (e) {
      return false;
    }
  };

  // ============================================================
  // 1) butchercraft 烤肉 / 肉块：CDR 用「案板切割」把整块肉切成大块烤肉
  //    1.21 的 create.cutting(outputs, input)，1.20 的三参数写法（带刀具）已废弃
  // ============================================================
  const roastCuts = [
    ['butchercraft:beef_roast', 4, 'minecraft:beef'],
    ['butchercraft:cooked_beef_roast', 4, 'minecraft:cooked_beef'],
    ['butchercraft:pork_roast', 4, 'minecraft:porkchop'],
    ['butchercraft:cooked_pork_roast', 4, 'minecraft:cooked_porkchop'],
    ['butchercraft:lamb_roast', 4, 'minecraft:mutton'],
    ['butchercraft:cooked_lamb_roast', 4, 'minecraft:cooked_mutton'],
    ['butchercraft:goat_chop', 2, 'butchercraft:cubed_goat'],
    ['butchercraft:cooked_goat_chop', 2, 'butchercraft:cooked_cubed_goat'],
    ['butchercraft:goat_roast', 4, 'butchercraft:goat_chop'],
    ['butchercraft:cooked_goat_roast', 4, 'butchercraft:cooked_goat_chop'],
  ];
  roastCuts.forEach((r) => {
    if (!allOk([r[0], r[2]])) return;
    // 1.21 的 create.cutting 输出统一用 'Nx id' 字符串数组，和 crushing/milling 一致
    try {
      create
        .cutting([r[1] + 'x ' + r[0]], r[2])
        .id('createdelight:cdr_cutting/' + String(r[0]).split(':')[1]);
    } catch (err) {
      console.warn('[cdr-missing] cutting 跳过 ' + r[0] + ': ' + err);
    }
  });

  // ============================================================
  // 2) collectorsreap 瓶装饮料：玻璃瓶 + 250mb 本模组流体
  // ============================================================
  const bottled = ['collectorsreap:limbo_brew', 'collectorsreap:sweet_recovery'];
  bottled.forEach((id) => {
    const fluid = id; // CDR 里同名流体
    if (!allOk([id, 'minecraft:glass_bottle']) || !fluidOk(fluid)) return;
    try {
      create
        .filling(id, ['minecraft:glass_bottle', Fluid.of(fluid, 250)])
        .id('createdelight:cdr_filling/' + String(id).split(':')[1]);
    } catch (err) {
      console.warn('[cdr-missing] filling 跳过 ' + id + ': ' + err);
    }
  });

  // ============================================================
  // 3) 机械臂点涂（deploying）
  //    标签统一从 #forge: 迁到 1.21 的 #c:，标签不存在就跳过
  // ============================================================
  const deploys = [
    ['fruitsdelight:lemon_tart', ['bakeries:egg_tart', 'fruitsdelight:lemon_slice']],
    ['fruitsdelight:fig_tart', ['bakeries:egg_tart', 'fruitsdelight:fig']],
    ['create_deepfried:raw_donut', ['farmersdelight:wheat_dough', 'minecraft:stick']],
    ['seasonals:sweet_berry_cake', ['neapolitan:chocolate_cake', '#alexscaves:sweet_berries']],
    ['youkaishomecoming:roe_california_roll', ['youkaishomecoming:california_roll', '#c:roe']],
  ];
  deploys.forEach((d) => {
    const out = d[0];
    const ins = d[1];
    if (!allOk([out].concat(ins))) return;
    try {
      cd_deploy(out, ins).id('createdelight:cdr_deploying/' + String(out).split(':')[1]);
    } catch (err) {
      console.warn('[cdr-missing] deploying 跳过 ' + out + ': ' + err);
    }
  });

  // ============================================================
  // 4) 无序合成（刨冰 / 冰沙 / 咸可颂面团）
  // ============================================================
  const shapelessRecipes = [
    ['bakeries:salt_croissant_dough', ['bakeries:croissant_dough', 'vintagedelight:salt_dust']],
    [
      'collectorsreap:tropical_shaved_ice',
      [
        'minecraft:bowl',
        'youkaishomecoming:ice_cube',
        '#c:milk',
        '#c:fruits/strawberry',
        'collectorsreap:pink_dragon_fruit',
      ],
    ],
    [
      'fruitsdelight:hamimelon_shaved_ice',
      [
        'minecraft:glass_bottle',
        'youkaishomecoming:ice_cube',
        '#c:milk',
        'fruitsdelight:hamimelon_slice',
      ],
    ],
    [
      'neapolitan:strawberry_banana_smoothie',
      [
        'minecraft:glass_bottle',
        'youkaishomecoming:ice_cube',
        '#c:milk',
        '#c:fruits/banana',
        '#c:fruits/strawberry',
      ],
    ],
  ];
  shapelessRecipes.forEach((r) => {
    const out = r[0];
    const ins = r[1];
    if (!allOk([out].concat(ins))) return;
    try {
      event.shapeless(out, ins).id('createdelight:cdr_shapeless/' + String(out).split(':')[1]);
    } catch (err) {
      console.warn('[cdr-missing] shapeless 跳过 ' + out + ': ' + err);
    }
  });

  // ============================================================
  // 5) 混合（搅拌）—— 茶叶制绿茶
  // ============================================================
  if (allOk(['farmersrespite:green_tea_leaves', 'youkaishomecoming:tea_leaves'])) {
    try {
      create
        .mixing('farmersrespite:green_tea_leaves', [
          'youkaishomecoming:tea_leaves',
          Fluid.water(100),
        ])
        .id('createdelight:cdr_mixing/green_tea_leaves');
    } catch (err) {
      console.warn('[cdr-missing] mixing 跳过 green_tea_leaves: ' + err);
    }
  }
});
