# WorthAudit recipe and trade settings

## Purpose

The WorthHelper module in [WorthAudit](worthaudit.md) is a staff tool for reviewing CMI `Worth.yml` values against the recipes, materials, and enabled vanilla villager-trade catalog of the running Paper server. It is meant to help staff find missing worth entries, recipe-derived price pressure, and possible craft/sell or villager-conversion loops before making manual economy changes.

The module reads the saved CMI inputs and writes audit reports. Treat suggested `cmi setworth` commands as review text for a manual economy change.

## Features

- Read direct item worth values from `plugins/CMI/Saves/Worth.yml`.
- Read CMI `Worth.AutoGenerate.PriceIncrease` from `plugins/CMI/config.yml`.
- Enumerate Paper item materials for the running server version.
- Inspect shaped, shapeless, cooking, stonecutting, smithing, and transmute recipes where Paper exposes enough information.
- Read the matching Minecraft server's bundled `villager_trade` JSON definitions for all 13 villager professions and the wandering trader.
- Parse and cache the bundled trade catalog asynchronously.
- Resolve nested vanilla trade tags and use the bundled `trade_rebalance` overlay only when Paper reports that datapack enabled.
- Use only reviewed Minecraft trade schemas. Existing configurations may retain an earlier reviewed version.
- Compare each fixed vanilla trade's complete base input worth against its output worth.
- Report theoretical first-ingredient discount-floor findings separately from base-price findings.
- Put item-component and output-modifier trades, including enchanted equipment and explorer maps, in the metadata-sensitive review queue.
- Compare current CMI worth against both the raw recipe cost and CMI's policy-adjusted target.
- Mirror CMI `generateworth` semantics by applying the configured percentage and truncating the result to two decimal places.
- Use cheapest priced ingredient choices when a recipe accepts alternatives.
- Skip variant CMI worth keys such as enchantment-specific entries for the base material scan.
- Flag missing direct worth values outside the configured review blacklist.
- Mark potions, tipped arrows, ominous bottles, creative/test blocks, spawn eggs, spawners, trial spawners, and vaults as manual-review surfaces.
- Include `/buy` impact context using the configured worth-to-buy multiplier.
- Export Discord-friendly Markdown reports with suggested `cmi setworth` commands in fenced `yml` code blocks.
- Register command, permission, placeholder, config, and debug metadata with `1MB-CMIAPI-LIB`.

## Commands

```text
/worthaudit
/worthaudit status helper
/worthaudit item <material>
/worthaudit scan [page]
/worthaudit missing [page]
/worthaudit recipes <material> [page]
/worthaudit trades [material] [page]
/worthaudit export
/worthaudit reload helper
```

Useful examples:

```text
/worthaudit status helper
/worthaudit scan
/worthaudit missing
/worthaudit recipes diamond_block
/worthaudit recipes minecraft:iron_ingot
/worthaudit trades
/worthaudit trades chainmail_helmet
/worthaudit export
```

The shared library routes host diagnostics through WorthAudit. Edit recipe and trade settings in `plugins/1MB-CMIAPI/WorthHelper/config.yml`, then reload the module with the following commands.

```text
/1mblib debug plugin worthaudit all
/1mblib config worthaudit
/worthaudit reload helper
```

## Permissions

```text
onembcmi.worthhelper.use
onembcmi.worthhelper.scan
onembcmi.worthhelper.view
onembcmi.worthhelper.export
onembcmi.worthhelper.admin
onembcmi.worthhelper.admin.reload
```

These grants default to operators. Status requires `use`. Scan adds `scan`, missing materials, recipe details, and trade details add `view`, and report export adds `export`. Reloading this module accepts `onembcmi.worthhelper.admin.reload` or the WorthAudit host admin grant.

## Placeholders

```text
%onembcmi_worthhelper.enabled%
%onembcmi_worthhelper.last.result%
%onembcmi_worthhelper.last.materials%
%onembcmi_worthhelper.last.recipes%
%onembcmi_worthhelper.last.suggestions%
%onembcmi_worthhelper.last.missing%
%onembcmi_worthhelper.last.trade_catalog%
%onembcmi_worthhelper.last.trade_base_risks%
%onembcmi_worthhelper.last.trade_discount_risks%
%onembcmi_worthhelper.last.worth_entries%
%onembcmi_worthhelper.cache.size%
```
