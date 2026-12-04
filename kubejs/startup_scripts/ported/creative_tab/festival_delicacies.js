// priority: 800
// 由 CDR 创造标签移植
try {
  StartupEvents.modifyCreativeTab('festival_delicacies:festival_delicacies', (e) => {
    const add = (arr) => e.add(arr.filter((i) => global.itemStackExists(i)));
    add(['createdelightcore:adzuki_beans_seed', 'createdelightcore:artemisia_argyi_seed']);
    e.remove([
      Item.of(
        'festival_delicacies:boiled_dumpling',
        '{BlockEntityTag:{Dumpling:[{Count:1b,id:"festival_delicacies:garlic_chive"},{Count:1b,id:"minecraft:egg"}]}}'
      ),
      Item.of(
        'festival_delicacies:steamed_dumpling',
        '{BlockEntityTag:{Dumpling:[{Count:1b,id:"festival_delicacies:chinese_cabbage_leaf"},{Count:1b,id:"minecraft:cooked_porkchop"}]}}'
      ),
      Item.of(
        'festival_delicacies:steamed_dumpling',
        '{BlockEntityTag:{Dumpling:[{Count:1b,id:"festival_delicacies:chinese_cabbage_leaf"},{Count:1b,id:"minecraft:cooked_porkchop"}]}}'
      ),
      'festival_delicacies:wonton',
    ]);
  });
} catch (err) {
  console.warn('[创造标签跳过] ' + err);
}
