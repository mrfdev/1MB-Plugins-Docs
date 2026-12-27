# LavaBoots

LavaBoots adds finite event boots that help players move through lava without becoming a permanent fire-immunity perk. The boots are dyed leather boots with a fake glint and fake lore enchants, but the actual behavior is controlled by PersistentDataContainer markers while this plugin is installed.

The feature is meant for event kits, reward boxes, seasonal prizes, museum collections, and special server-owner giveaways. There is no crafting recipe by default.

## Player Flow

A player can wear LavaBoots and enter lava in an allowed world. While the boots still have charge and durability, the plugin assists horizontal movement in lava, gives short fire-resistance windows, plays optional sounds/particles, and lets the player sprint for a small burst with a cooldown. Sneaking brakes movement so they can stop drifting.

The boots remain finite:

- They spend stored charge seconds while active.
- Magma cream or fire charge in the offhand can add charge while the player is in lava.
- They take real leather-boot durability damage over time.
- They cannot be repaired, enchanted, grindstoned, smithing-table modified, anvil-repaired, mcMMO repair-block repaired, or protected through common repair/anvil player commands.
- They are not soulbound or owner-bound, so they can be traded, sold, dropped, or lost.

Levels I, II, and III are normal Lava tiers. Levels IV and V are rare event tiers and also grant lava vision while active.

If the plugin is uninstalled, the item remains as a named dyed leather boot with lore and PDC data, but the movement assist stops. Any short potion windows already applied expire naturally, so the item does not create permanent effects. While the plugin is running, LavaBoots-owned potion effects are removed shortly after leaving lava so players need another way to stay safe outside lava. Future plugin upgrades can keep reading the stored PDC schema, item id, level, theme, profile, charge, and collection data.

## Player FAQ

### How do I get LavaBoots?

They come from configured event kits, prizes, or giveaways. There is no crafting recipe by default. `/lavaboots status` helps you inspect your boots.

### Do they make me permanently immune to fire?

No. Their lava assistance requires an allowed world, remaining charge, and durability. The effects are short-lived and end after leaving lava, so do not rely on them for general fire protection.

### How do I recharge them?

When fuel is enabled, hold magma cream or a fire charge in your offhand while using the boots in lava. Fuel is consumed when charge is low enough. Recharging does not restore leather durability.

### Can I repair them or keep them after dying?

The boots are designed to wear out, and common repair, enchanting, and modification routes are blocked. They are not soulbound, so they can be traded, dropped, or lost like other items.

## Commands

```text
/lavaboots
/lavaboots status
/lavaboots info
/lavaboots help
/lavaboots admin give <player> <level> [theme] [profile] [amount]
/lavaboots admin gui [player]
/lavaboots admin list [levels|themes|profiles|disabled]
/lavaboots admin inspect <player>
/lavaboots admin disableitem <item-id>
/lavaboots admin enableitem <item-id>
/lavaboots admin reload
/lavaboots admin debug item [player]
/lavaboots debug item [player]
/lavaboots debug all
```

Examples:

```text
/lavaboots
/lavaboots admin give Alex 1 blacksmith steady 1
/lavaboots admin give Alex 3 summer_crystal steady 1
/lavaboots admin give Alex 5 ancient_forge sparked 1
/lavaboots admin gui Alex
/lavaboots admin list themes
/lavaboots admin inspect Alex
/lavaboots admin disableitem summer_crystal_3_ab12cd34
/lavaboots debug item
```

Console can use the non-GUI admin commands. In-game admins can use `/lavaboots admin gui` to pick a target, level, theme, and behavior profile, then create the selected boots.

## Levels

Default levels:

| Level | Fire resistance window | Speed level | Lava vision | Starting charge | Max charge |
| --- | ---: | ---: | --- | ---: | ---: |
| Lava I | 10 seconds | I | no | 120s | 180s |
| Lava II | 20 seconds | II | no | 180s | 300s |
| Lava III | 30 seconds | III | no | 240s | 420s |
| Lava IV | 40 seconds | IV | yes | 300s | 540s |
| Lava V | 50 seconds | V | yes | 360s | 660s |

These values are configurable in `config.yml`. The speed effect is refreshed in short windows while the player is in lava; the main lava movement is also helped by a capped velocity assist so it stays anti-cheat friendly.

## Themes And Profiles

Default themes:

```text
blacksmith
netherwalker
summer_crystal
ancient_forge
emberglass
```

Each theme controls the display name gradient, leather dye color, collection label, and lore lines. The default Summer Crystal theme includes the 1MoreBlock 15-year crystal lore.

Default behavior profiles:

```text
steady
sparked
fragile
```

Profiles alter charge amount, durability drain interval, assist strength, and sprint burst strength. They let admins make one pair last longer, move hotter, or feel more fragile without changing the visible Lava level.

## Permissions

```text
onembcmi.lavaboots.use
onembcmi.lavaboots.admin
onembcmi.lavaboots.give
onembcmi.lavaboots.gui
onembcmi.lavaboots.inspect
onembcmi.lavaboots.toggle
onembcmi.lavaboots.reload
onembcmi.lavaboots.debug
```

`onembcmi.lavaboots.use` defaults to true so players can inspect their own boots. Admin permissions default to false, including the parent `onembcmi.lavaboots.admin`, so owner-level staff should be granted access explicitly through LuckPerms. Direct server console can run non-GUI admin commands.
