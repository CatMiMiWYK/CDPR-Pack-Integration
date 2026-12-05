StartupEvents.registry('item', (e) => {
  let metals = ['tin', 'silver', 'titanium'];
  metals.forEach((metal) => {
    global
      .cdSafeCreate(e, `createdelightcore:${metal}_dust`)
      .maxStackSize(64)
      .translationKey(`item.createdelight.${metal}_dust`)
      .tag(`forge:dusts/${metal}`)
      .tag(`forge:dusts`);
    global
      .cdSafeCreate(e, `createdelightcore:dirty_${metal}_dust`)
      .maxStackSize(64)
      .translationKey(`item.createdelight.dirty_${metal}_dust`)
      .tag(`forge:dirty_dusts/${metal}`)
      .tag(`forge:dirty_dusts`);
  });

  global
    .cdSafeCreate(e, 'createdelightcore:uranium_dust')
    .maxStackSize(64)
    .translationKey('item.createdelight.uranium_dust')
    .tag('neoforge:dusts/uranium')
    .tag('neoforge:dusts');
  global
    .cdSafeCreate(e, 'createdelightcore:enriched_uraniumdust')
    .maxStackSize(64)
    .tag('neoforge:dusts')
    .translationKey('item.createdelight.enriched_uraniumdust');
  global
    .cdSafeCreate(e, 'createdelightcore:depleted_uranium_dust')
    .maxStackSize(64)
    .tag('neoforge:dusts')
    .translationKey('item.createdelight.depleted_uranium_dust');
});
