# PassportDiscovery

Category status and collected/missing stamp lists use shared action cards: **State → Remaining → Benefit → Next**. Click a category in `/passport status`, or use `/passport status biome`. Stamp lists provide visible **Details** buttons as well as hover tooltips; the full entry information remains available through `/passport info`. See [Action cards and tooltips](../action-cards.md) for examples and state meanings.

PassportDiscovery is the umbrella discovery-passport plugin for player-facing collection progress. It adds `/passport` and tracks stamps for worlds, warps, visits, biomes, blocks, items, consumables, tools, weapons, armor, kills, mounts, and sustained exploration in shared UUID playerdata.

WarpPassport is retired from the active build for new installs. Its source remains in the repository for reference, but `/passport warp` is the supported path for CMI warp stamps.

## Purpose

- Give players one friendly command family for discovery progress.
- Track real gameplay discoveries from Paper events.
- Keep rewards optional and one-time, while letting completed passports earn generic stamp credits.
- Store long-lived progress under shared `playerdata/<uuid>.yml`.
- Allow each discovery type to be enabled or disabled separately.

## Player FAQ

### How do I find the stamps I am missing?

Use `/passport types`, then `/passport missing <type>` and `/passport info <type> <entry>`. Some stamps need repeated valid actions before they count as complete.

### Why is an action not earning a stamp?

Collection depends on the enabled discovery type, game mode, and activity rules. Vanish, god mode, or CMI fly can pause collection under the default settings. `/passport scan` refreshes supported discoveries around you.

### Can I hide stamp messages without stopping progress?

Yes. `/passport batch off` hides new-stamp batch summaries while tracking continues. `/passport progress off` hides progress messages. Use `/passport batch normal` and `/passport progress on` to show them again.

### How do stamps become rewards?

When stamp trades are enabled, completed passport types provide credits. `/passport stamps` shows available credits, box costs, and claim state. Use `/passport stamps trade <box>` for an affordable box; each box can be traded for once.

## Commands

```text
/passport info
/passport status [type]
/passport stats <type>
/passport types
/passport view <world|warp|visit|biome|block|item|consume|tool|weapon|armor|kill|mount|explore> [page]
/passport missing <world|warp|visit|biome|block|item|consume|tool|weapon|armor|kill|mount|explore|hand> [page]
/passport known <world|warp|visit|biome|block|item|consume|tool|weapon|armor|kill|mount|explore> [page]
/passport info <world|warp|visit|biome|block|item|consume|tool|weapon|armor|kill|mount|explore> <entry>
/passport recent [page]
/passport batch [fast|normal|slow|off|reset]
/passport progress [status|on|off|toggle]
/passport stamps
/passport stamps trade <box>
/passport scan
/passport top [all|world|warp|visit|biome|block|item|consume|tool|weapon|armor|kill|mount|explore]
/passport admin inspect <player|uuid> [type]
/passport admin contents <world|warp|visit|biome|block|item|consume|tool|weapon|armor|kill|mount|explore> [page]
/passport admin eligibility <world|warp|visit|biome|block|item|consume|tool|weapon|armor|kill|mount|explore> <entry>
/passport admin costs
/passport admin costs set <world|warp|visit|biome|block|item|consume|tool|weapon|armor|kill|mount|explore> <cost>
/passport admin costs clear <world|warp|visit|biome|block|item|consume|tool|weapon|armor|kill|mount|explore>
/passport admin overlaps [page]
/passport admin reset <online-player> <type|all> [entry]
/passport admin dump
/passport admin reload
```

Shared debug/config commands:

```text
/1mblib debug plugin passportdiscovery
/1mblib debug plugin passportdiscovery all
/1mblib config passportdiscovery
/1mblib config set passportdiscovery tracking.biome.enabled false
/1mblib translations reload
```

## Examples

```text
/passport
/passport info
/passport status warp
/passport stats warp
/passport view warp
/passport known warp
/passport info warp tree
/passport missing visit
/passport missing hand
/passport status biome
/passport view item
/passport view consume
/passport missing consume
/passport top weapon
/passport missing armor
/passport view kill
/passport view mount
/passport view explore
/passport info explore swimming
/passport recent
/passport recent 2
/passport batch
/passport batch slow
/passport batch off
/passport batch reset
/passport progress
/passport progress off
/passport stamps
/passport stamps trade biome
/passport stamps trade consume
/passport stamps trade visit
/passport top all
/passport top block
/passport scan
/passport admin inspect Alex tool
/passport admin contents weapon
/passport admin contents mount 2
/passport admin eligibility item barrier
/passport admin costs
/passport admin costs set block 2000
/passport admin costs clear block
/passport admin overlaps
/passport admin reset Alex biome minecraft:plains
```

## Permissions

```text
onembcmi.passportdiscovery.use
onembcmi.passportdiscovery.top
onembcmi.passportdiscovery.admin
onembcmi.passportdiscovery.admin.inspect
onembcmi.passportdiscovery.admin.reset
onembcmi.passportdiscovery.admin.reload
```

## Placeholders

```text
%onembcmi_passportdiscovery.enabled%
%onembcmi_passportdiscovery.total.stamps%
%onembcmi_passportdiscovery.world.stamps%
%onembcmi_passportdiscovery.world.progress_percent%
%onembcmi_passportdiscovery.warp.stamps%
%onembcmi_passportdiscovery.warp.known%
%onembcmi_passportdiscovery.warp.missing%
%onembcmi_passportdiscovery.warp.last%
%onembcmi_passportdiscovery.warp.visits%
%onembcmi_passportdiscovery.warp.progress_percent%
%onembcmi_passportdiscovery.warp.runtime.stamps%
%onembcmi_passportdiscovery.warp.runtime.new_stamps%
%onembcmi_passportdiscovery.visit.stamps%
%onembcmi_passportdiscovery.visit.progress_percent%
%onembcmi_passportdiscovery.biome.stamps%
%onembcmi_passportdiscovery.biome.progress_percent%
%onembcmi_passportdiscovery.block.stamps%
%onembcmi_passportdiscovery.block.progress_percent%
%onembcmi_passportdiscovery.item.stamps%
%onembcmi_passportdiscovery.item.progress_percent%
%onembcmi_passportdiscovery.consume.stamps%
%onembcmi_passportdiscovery.consume.progress_percent%
%onembcmi_passportdiscovery.tool.stamps%
%onembcmi_passportdiscovery.tool.progress_percent%
%onembcmi_passportdiscovery.weapon.stamps%
%onembcmi_passportdiscovery.weapon.progress_percent%
%onembcmi_passportdiscovery.armor.stamps%
%onembcmi_passportdiscovery.armor.progress_percent%
%onembcmi_passportdiscovery.kill.stamps%
%onembcmi_passportdiscovery.kill.progress_percent%
%onembcmi_passportdiscovery.mount.stamps%
%onembcmi_passportdiscovery.mount.progress_percent%
%onembcmi_passportdiscovery.explore.stamps%
%onembcmi_passportdiscovery.explore.progress_percent%
%onembcmi_passportdiscovery.runtime.new_stamps%
%onembcmi_passportdiscovery.cache.size%
```
