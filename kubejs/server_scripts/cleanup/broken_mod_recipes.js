// priority: 500
//
// 航空学版 1.21.1（Create-Delight-Project-Rebirth-Community-Aeronautics）
// 模组自带配方里 59 条在本包环境下解析不了，统一在这里移除。
// 来源：logs/kubejs/server.log 里 "Failed to parse recipe"（2026-12-12 09:39-09:40 抓取）
// 细节与逐条 id：D:\CDPR-git-dev\CDPR-缺口清单.md「七、模组自带配方解析失败清单」
//
// 为什么要移除：这 59 条本来就加载不出来（KubeJS 解析失败后回退 vanilla，vanilla 同样读不出），
// 留着只会让 server.log 每次刷 59 行 WARN、JEI 里出现点不开的死配方。
// 为什么不用相似物品顶替产物：产物物品在本版本确实不存在，硬顶只会让人以为配方是好的。
// 恢复方式：模组更新或产物物品回归后，从下面的数组里删掉对应 id 即可。

ServerEvents.recipes((event) => {
  /** @type {string[]} */
  const brokenRecipes = [
    'kaleidoscope_cookery:stockpot/donkey_soup',
    'create:sequenced_assembly/high_sensitivity_color_film_developing',
    'kaleidoscope_chinesefood:stockpot/lamb_pilaf',
    'create:sequenced_assembly/high_sensitivity_black_and_white_film_developing',
    'rainbowcompound:create_sequenced_assembly/radiance_resonant_assembly',
    'rusticdelight:cooking/stuffed_bell_pepper_yellow',
    'rusticdelight:cooking/coffee_braised_beef',
    'rusticdelight:cooking/stuffed_bell_pepper_red',
    'kaleidoscope_chinesefood:stockpot/sichuan_boiled_pork_slices',
    'kaleidoscope_chinesefood:stockpot/wonton_noodles',
    'kaleidoscope_chinesefood:stockpot/century_egg_congee',
    'kaleidoscope_nether:stockpot/chongqing_noodles',
    'kaleidoscope_chinesefood:stockpot/four_joy_meatballs',
    'kaleidoscope_chinesefood:stockpot/sichuan_boiled_pork_slices1',
    'rusticdelight:cooking/stuffed_bell_pepper_green',
    'kaleidoscope_end:stockpot/chorus_flower_tea',
    'kaleidoscope_nether:stockpot/star_stew',
    'kaleidoscope_nether:stockpot/spicy_hoglin_ramen',
    'rusticdelight:pot/cooked_calamari_slice',
    'kaleidoscope_chinesefood:stockpot/sichuan_wonton',
    'corn_delight:cooking/cornbread_stuffing',
    'kaleidoscope_nether:stockpot/magma_cream_soup',
    'kaleidoscope_nether:stockpot/glowing_soup',
    'rusticdelight:cooking/coffee',
    'kaleidoscope_end:stockpot/void_conch_noodle_soup',
    'rainbowcompound:create_sequenced_assembly/shadow_resonant_assembly',
    'kaleidoscope_end:stockpot/dark_dragon_egg_stew',
    'kaleidoscope_nether:stockpot/poisonous_soup',
    'rusticdelight:cooking/dark_coffee',
    'rusticdelight:chopping_board/syrup_cheesecake_slice',
    'kaleidoscope_nether:stockpot/nether_reed_stew',
    'rusticdelight:cooking/chocolate_coffee',
    'rusticdelight:pot/cooked_calamari',
    'kaleidoscope_chinesefood:stockpot/sichuan_boiled_fish',
    'create:sequenced_assembly/black_and_white_film_developing',
    'brewinandchewin:cooking/vegetable_omelet',
    'rusticdelight:cooking/batter',
    'rusticdelight:chopping_board/cherry_blossom_cheesecake_slice',
    'create:sequenced_assembly/color_film_developing',
    'kaleidoscope_end:stockpot/dragon_egg_custard',
    'kaleidoscope_nether:stockpot/luosifen',
    'kaleidoscope_nether:stockpot/soul_soup',
    'kaleidoscope_chinesefood:stockpot/seaweed_egg_drop_soup',
    'kaleidoscope_end:stockpot/shulker_shell_stew',
    'kaleidoscope_cookery:stockpot/tomato_beef_brisket_soup',
    'rusticdelight:cooking/honey_coffee',
    'rusticdelight:cooking/bell_pepper_pasta',
    'kaleidoscope_end:stockpot/dragon_breath_chorus_soup',
    'kaleidoscope_nether:stockpot/sauerkraut_fish',
    'kaleidoscope_nether:stockpot/blaze_soup',
    'rusticdelight:cooking/milk_coffee',
    'kaleidoscope_end:stockpot/mint_noodle_soup',
    'rusticdelight:cooking/syrup',
    'corn_delight:cooking/stuffed_pumpkin_from_cornbread',
    'kaleidoscope_nether:stockpot/wither_bone_soup',
    'kaleidoscope_chinesefood:stockpot/yangrou_paomo',
    'kaleidoscope_chinesefood:stockpot/maocai',
    'rusticdelight:cooking/syrup_coffee',
    'kaleidoscope_nether:stockpot/forgetfulness_soup',
  ];

  let removed = 0;
  brokenRecipes.forEach((id) => {
    try {
      event.remove({ id: id });
      removed++;
    } catch (err) {
      console.warn('[配方清理] 移除失败 ' + id + ': ' + err);
    }
  });
  console.info(`[配方清理] 已移除模组自带的无效配方 ${removed} 条`);
});
