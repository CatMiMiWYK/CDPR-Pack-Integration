// priority: 800
// 由 CDR 创造标签移植
try {
  StartupEvents.modifyCreativeTab('tacz:other', (e) => {
    const add = (arr) => e.add(arr.filter((i) => global.itemStackExists(i)));
    e.remove(['tacz:gun_smith_table']);
  });
  StartupEvents.modifyCreativeTab('tacz:ammo', (e) => {
    const add = (arr) => e.add(arr.filter((i) => global.itemStackExists(i)));
    add(['createdelightcore:incomplete_bullet']);
  });
} catch (err) {
  console.warn('[创造标签跳过] ' + err);
}
