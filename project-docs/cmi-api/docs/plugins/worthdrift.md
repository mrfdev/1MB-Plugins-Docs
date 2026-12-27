# WorthAudit sale and shop settings

## Purpose

The WorthDrift module in [WorthAudit](worthaudit.md) compares payment reported by CMI sell events with live CMI worth. It also compares configured `Worth.yml` prices with ShopGUI+ item listings to flag prices for staff review.

WorthDrift keeps aggregates for the current session and writes reports to the shared cache on request. ShopGUI+ corrections and generated rows are previews. Staff can persist ignored materials and shop exceptions explicitly.

## Features

- Listen to `CMIPlayerItemsSellEvent` at monitor priority.
- Read per-material sold amounts and payments from CMI's sell event.
- Compare observed unit payment against CMI `WorthManager` / `WorthItem` configured sell price.
- Detect material-level drift when observed average differs from configured worth by configured percent and absolute thresholds.
- Flag high-value materials based on configured or observed unit value.
- Flag player concentration when one player accounts for a large share of a material's observed payment.
- Ask CMI `WorthItem` whether an exploit recipe is known for a material.
- Keep a bounded recent sample list for report context.
- Read saved base values from CMI `plugins/CMI/Saves/Worth.yml` for ShopGUI+ analysis.
- Scan ShopGUI+ `shops/*.yml` item rows and compare configured `buyPrice` against `Worth.yml` value × 100 × quantity by default.
- Flag variant worth keys and metadata-sensitive shop listings for separate review.
- Report per-row ShopGUI+ drift with material, worth value, current shop value, expected shop value, difference, percent drift, file, shop id, entry id, slot, and page.
- Report Worth.yml materials missing from ShopGUI+, ShopGUI+ materials missing from Worth.yml, duplicate ShopGUI+ listings, and configured creative-only / illegal materials.
- Support Markdown exports for GitHub tables or Discord-friendly bullet lists.
- Support configured ShopGUI+ exception lists for known deliberate files, materials, or specific entries.
- Preview valid missing Worth.yml listings for a chosen ShopGUI+ shop file.
- Preview corrections for one material across active ShopGUI+ shops.
- Add ShopGUI+ file or item exceptions from command without hand-editing WorthDrift config.
- Persist ignored material choices in the feature data folder.
- Write timestamped support reports to the shared cache folder.
- Register command, permission, placeholder, and config metadata with `1MB-CMIAPI-LIB`.

## Commands

```text
/worthaudit sales
/worthaudit status drift
/worthaudit sales status
/worthaudit sales top [page]
/worthaudit sales material <material>
/worthaudit sales report
/worthaudit shop [-all|-missing|-drifting|-illegal-items|-not-in-worth|-duplicates] [-valid-only] [-github|-discord] [-limit <rows>]
/worthaudit shop generate <file.yml>
/worthaudit shop fix <material>
/worthaudit shop skip <file:file.yml|item:material>
/worthaudit sales ignored
/worthaudit sales ignore <material>
/worthaudit reload drift
```

Useful examples:

```text
/worthaudit sales status
/worthaudit sales top
/worthaudit sales material DIAMOND
/worthaudit sales material minecraft:diamond
/worthaudit sales report
/worthaudit shop
/worthaudit shop -drifting
/worthaudit shop -missing
/worthaudit shop -missing -discord -valid-only -limit 0
/worthaudit shop -all -github -limit 0
/worthaudit shop -illegal-items -discord
/worthaudit shop -duplicates
/worthaudit shop generate survival_misc.yml
/worthaudit shop fix OAK_LOG
/worthaudit shop skip file:armor.yml
/worthaudit shop skip item:SPAWNER
/worthaudit sales ignore CACTUS
/worthaudit sales ignored
```

## Permissions

```text
onembcmi.worthdrift.use
onembcmi.worthdrift.view
onembcmi.worthdrift.report
onembcmi.worthdrift.fix
onembcmi.worthdrift.ignore
onembcmi.worthdrift.admin
onembcmi.worthdrift.admin.reload
```

These grants default to operators. Status requires `use`. Material details, top results, and ignored-material inspection add `view`. Sale and shop reports add `report`, shop previews and exceptions add `fix`, and persisting ignored sale materials adds `ignore`. Reloading this module accepts `onembcmi.worthdrift.admin.reload` or the WorthAudit host admin grant.

## Placeholders

```text
%onembcmi_worthdrift.enabled%
%onembcmi_worthdrift.events.count%
%onembcmi_worthdrift.items.count%
%onembcmi_worthdrift.payment.total%
%onembcmi_worthdrift.materials.count%
%onembcmi_worthdrift.ignored.count%
%onembcmi_worthdrift.last.result%
%onembcmi_worthdrift.last.issues.count%
%onembcmi_worthdrift.last.drift.count%
%onembcmi_worthdrift.last.high_value.count%
%onembcmi_worthdrift.last.concentration.count%
%onembcmi_worthdrift.shopgui.last.result%
%onembcmi_worthdrift.shopgui.last.drift.count%
%onembcmi_worthdrift.shopgui.last.missing.count%
%onembcmi_worthdrift.shopgui.last.not_in_worth.count%
%onembcmi_worthdrift.shopgui.last.illegal.count%
%onembcmi_worthdrift.cache.size%
```
