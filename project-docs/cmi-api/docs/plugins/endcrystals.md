# EndCrystals

EndCrystals is the 1MB-CMIAPI merge of the standalone `1MB-EndCrystals` project. It protects blocks and selected entity types from end crystal explosions, optionally blocks players or player-fired projectiles from breaking decorative crystals, and keeps The End configurable for vanilla dragon-fight behavior.

Use it when you want end crystals to explode normally without chewing up builds, item frames, paintings, display entities, boats, minecarts, armor stands, dropped items, or other configured protected entities.

## Commands

```text
/_endcrystals
/_endcrystals info
/_endcrystals help
/_endcrystals status
/_endcrystals reload
/_endcrystals toggle [setting] [true|false]
/_endcrystals config [page]
/_endcrystals set <path> <value>
/_endcrystals debug [status|commands|permissions|placeholders|config|protected|toggles|all] [page]
/_endcrystals debug set config <path> <value>
```

## Example Commands

```text
/_endcrystals info
/_endcrystals status
/_endcrystals toggle list
/_endcrystals toggle protection.prevent-block-damage false
/_endcrystals toggle protection.allow-player-break-in-the-end true
/_endcrystals debug all
/_endcrystals debug protected 2
/_endcrystals config
/_endcrystals set debug.log-crystal-breaks true
```

## Permissions

Primary 1MB-CMIAPI nodes:

```text
onembcmi.endcrystals.use
onembcmi.endcrystals.admin
onembcmi.endcrystals.debug
onembcmi.endcrystals.reload
onembcmi.endcrystals.toggle
onembcmi.endcrystals.config
onembcmi.endcrystals.set
onembcmi.endcrystals.break
```

Legacy standalone nodes are preserved:

```text
onembendcrystals.admin
onembendcrystals.debug
onembendcrystals.reload
onembendcrystals.toggle
onembendcrystals.break
```

`onembcmi.endcrystals.use` defaults to everyone. Management and break-bypass nodes default to false so access must be granted explicitly through LuckPerms or your permission plugin.

## Placeholders

```text
%onembcmi_endcrystals.enabled%
%onembcmi_endcrystals.protection.block_damage%
%onembcmi_endcrystals.protection.player_break%
%onembcmi_endcrystals.protection.projectile_break%
%onembcmi_endcrystals.protection.entity_damage%
%onembcmi_endcrystals.protection.allow_end_break%
%onembcmi_endcrystals.protection.clear_yield%
%onembcmi_endcrystals.runtime.block_events%
%onembcmi_endcrystals.runtime.break_blocks%
%onembcmi_endcrystals.runtime.entity_blocks%
%onembcmi_endcrystals.runtime.tracked_explosions%
%onembcmi_endcrystals.protected_types.count%
```

Examples:

```text
/papi parse me %onembcmi_endcrystals.enabled%
/papi parse me %onembcmi_endcrystals.runtime.block_events%
/papi parse me %onembcmi_endcrystals.protection.allow_end_break%
```
