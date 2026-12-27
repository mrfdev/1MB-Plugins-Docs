# Hoppers

## Purpose

Hoppers is a [ServerCheck](servercheck.md) module for live hopper triage during TPS drops. Use `/servercheck hoppers` or the compatible `/_hoppers` command.

It does not disable hoppers, move items, or change Paper/MobFarmManager settings. It gives staff a fast read-only view of loaded hopper pressure: dense hopper chunks, full hopper inventories, blocked outputs, item piles, nearby players, and exact `/cmi tppos` commands so the suspect storage or fishing setup can be inspected quickly.

## Features

- Scans currently loaded chunks for hopper block entities.
- Counts hoppers, full hoppers, blocked-output hoppers, tile entities, item entities, hopper minecarts, players, and chunk hotspots.
- Flags individual suspicious hoppers when the hopper is full or contains items while its output is blocked.
- Checks whether the hopper output block is loaded, is an inventory, and appears to have room for at least one item from the hopper.
- Shows nearby players around suspicious hoppers to help identify fishing/storage activity without guessing in vanish.
- Shows chunk coordinates, region file names, and ready-to-run `/cmi tppos <x> <y> <z> <world>` commands.
- Makes in-game teleport rows clickable and hoverable in hotspot pages such as chunks, regions, hoppers, chains, containers, minecarts, redstone, tickets, chunk inspection, and history.
- Reviews hopper settings in Paper global and world defaults, each loaded world's override file, and MobFarmManager YAML files. Older Paper versions also use the legacy YAML files.
- Reviews live `InventoryMoveItemEvent` listeners so staff can tell whether Paper's `disable-move-event` setting is a lower-risk copy-test or a plugin compatibility risk.
- Turns the researched guide takeaways into `/servercheck hoppers recommend` rows with `looked for`, `found`, `recommend`, test-plan, and sorter-safety fields.
- Shows a compact `/servercheck hoppers risk` summary so staff can see whether the evidence points at storage clogs, item piles, config risk, Spark profiling, or no hopper evidence.
- Groups hotspots by region file with `/servercheck hoppers regions`.
- Filters report pages by world with `/servercheck hoppers world <world>` and inspects one loaded chunk with `/servercheck hoppers chunk <world> <x> <z>` without force-loading it.
- Ranks player-adjacent hopper pressure with `/servercheck hoppers players`, using cooperative coordination wording rather than blame wording.
- Adds read-only deep-dive pages for retained hotspots: `/servercheck hoppers chains`, `/servercheck hoppers containers`, `/servercheck hoppers materials`, `/servercheck hoppers minecarts`, `/servercheck hoppers redstone`, and `/servercheck hoppers tickets`.
- Shows required and optional hook health with `/servercheck hoppers deps`, including CMI, CMILib, 1MB-CMIAPI-LIB, Spark, MobFarmManager, PyroFishingPro, and PlaceholderAPI.
- Shows named MobFarmManager HopperControl copy-test presets with `/servercheck hoppers mfm`, without applying changes.
- Provides hopper-focused Spark helper commands with log markers through `/servercheck hoppers spark`.
- Provides `/servercheck hoppers emergency` and `/servercheck hoppers checklist <id>` so staff have a passive, repeatable TPS-drop workflow without changing server state.
- Provides `/servercheck hoppers track` style repeated samples through `/servercheck hoppers track [seconds]` so staff can watch the hotspot trend while TPS is dropping, including plain trend labels such as `getting worse`, `clearing`, `stable`, and `not hopper-correlated`.
- Provides `/servercheck hoppers watch`, a toggleable staff-only live watch mode that only broadcasts short hopper snapshots when TPS/MSPT crosses the configured threshold.
- Provides `/servercheck hoppers trigger`, an armed TPS/MSPT trigger that starts a passive tracking run automatically during an active drop.
- Provides `/servercheck hoppers baseline`, a healthy-play calibration workflow that suggests Hoppers alert thresholds from median/p95 samples without writing config.
- Provides `/servercheck hoppers compare`, a saved report delta view for before/after storage, MFM, Paper, or Spigot tests.
- Supports timestamped operator notes, external Spark URL attachments, config drift since the previous dump, sanitized `latest.log` slices, and repeat-hotspot history.
- Writes Discord-friendly Markdown reports with `yml` code blocks to the shared cache folder, including a latest report, timestamped archives, an append-only report index, notes, Spark links, config drift, log context, and hotspot history.
- Registers command, permission, placeholder, config, and debug metadata with `1MB-CMIAPI-LIB`.

## Commands

```text
/servercheck hoppers status
/servercheck hoppers scan
/servercheck hoppers findings [page]
/servercheck hoppers recommend [page]
/servercheck hoppers risk
/servercheck hoppers chunks [page]
/servercheck hoppers regions [page]
/servercheck hoppers world <world> [summary|chunks|regions|hoppers|recommend|findings]
/servercheck hoppers chunk <world> <x> <z>
/servercheck hoppers players [global|world <world>|nearby <radius>|chunk <world> <x> <z>]
/servercheck hoppers hoppers [page]
/servercheck hoppers chains [page]
/servercheck hoppers containers [page]
/servercheck hoppers materials [page]
/servercheck hoppers minecarts [page]
/servercheck hoppers redstone [page]
/servercheck hoppers tickets [page]
/servercheck hoppers configs [page]
/servercheck hoppers deps
/servercheck hoppers mfm [presets|gentle|balanced|strong]
/servercheck hoppers spark <status|health|profile|spikes|stop|cancel>
/servercheck hoppers emergency
/servercheck hoppers checklist <id>
/servercheck hoppers track [seconds]
/servercheck hoppers track status
/servercheck hoppers track stop
/servercheck hoppers watch <on|off|toggle|status>
/servercheck hoppers trigger <arm|disarm|status>
/servercheck hoppers baseline <start [minutes]|stop|status|recommend>
/servercheck hoppers compare <before> <after> [page]
/servercheck hoppers note <text>
/servercheck hoppers notes [page|clear]
/servercheck hoppers attach spark <url> [note]
/servercheck hoppers drift [page]
/servercheck hoppers history [page]
/servercheck hoppers dump
/servercheck hoppers reload
```

Useful examples:

```text
/servercheck hoppers scan
/servercheck hoppers findings
/servercheck hoppers recommend
/servercheck hoppers risk
/servercheck hoppers chunks
/servercheck hoppers regions
/servercheck hoppers world general chunks
/servercheck hoppers chunk general 12 -8
/servercheck hoppers players global
/servercheck hoppers hoppers
/servercheck hoppers chains
/servercheck hoppers containers
/servercheck hoppers materials
/servercheck hoppers minecarts
/servercheck hoppers redstone
/servercheck hoppers tickets
/servercheck hoppers configs
/servercheck hoppers deps
/servercheck hoppers mfm presets
/servercheck hoppers spark health
/servercheck hoppers spark profile 300 hopper-drop
/servercheck hoppers spark spikes 100 300 hopper-spikes
/servercheck hoppers emergency
/servercheck hoppers checklist mfm-gentle
/servercheck hoppers track 60
/servercheck hoppers watch on
/servercheck hoppers trigger arm
/servercheck hoppers baseline start 15
/servercheck hoppers compare previous latest
/servercheck hoppers note cleared west fishing storage and reran track
/servercheck hoppers attach spark https://spark.lucko.me/example hopper-drop baseline
/servercheck hoppers drift
/servercheck hoppers history
/servercheck hoppers dump
```

Global library examples:

```text
/servercheck debug hoppers
/servercheck debug hoppers commands
/servercheck debug hoppers permissions
/servercheck debug hoppers placeholders
/servercheck debug hoppers config
/servercheck debug hoppers all
/servercheck hoppers debug config
/servercheck hoppers debug set config scan.max-loaded-chunks-to-scan 12000
```

## Permissions

```text
onembcmi.hoppers.use
onembcmi.hoppers.scan
onembcmi.hoppers.track
onembcmi.hoppers.watch
onembcmi.hoppers.trigger
onembcmi.hoppers.baseline
onembcmi.hoppers.spark
onembcmi.hoppers.notes
onembcmi.hoppers.dump
onembcmi.hoppers.admin
onembcmi.hoppers.admin.reload
```

Normal players receive no Hoppers command access by default. Both routes require `onembcmi.hoppers.use`, and each subcommand enforces its own permission.

`use` controls status/help/info. `scan` controls live scans, report pages, world/chunk/player scopes, report comparison, risk/dependency views, MFM preset views, config drift, hotspot history, emergency guidance, and checklists. `track` controls repeated sampling. `watch` controls staff-only watch broadcasts. `trigger` controls the passive TPS/MSPT auto-sampler. `baseline` controls healthy-play calibration. `spark` requests health reports and controls shared Spark profiling. Hoppers also writes log markers. `notes` writes operator notes and Spark URL attachments into the Hoppers cache. `dump` writes cache reports. `admin` grants full Hoppers access and shared debug. `admin.reload` reloads config and translations.

Suggested grants:

```text
# Owner/full staff
onembcmi.hoppers.admin

# TPS-drop reviewers
onembcmi.hoppers.scan
onembcmi.hoppers.track
onembcmi.hoppers.watch
onembcmi.hoppers.trigger
onembcmi.hoppers.baseline
onembcmi.hoppers.notes

# Trusted profiler/export operators
onembcmi.hoppers.spark
onembcmi.hoppers.dump
```

The `scan`, `track`, `watch`, `trigger`, `baseline`, `spark`, `notes`, `dump`, `admin.reload`, and `admin` permissions include `use` as a child permission in `plugin.yml`, so staff do not need a separate `use` grant when the permissions plugin respects Bukkit permission children.

## Placeholders

```text
%onembcmi_hoppers.enabled%
%onembcmi_hoppers.last.reason%
%onembcmi_hoppers.last.tps.1m%
%onembcmi_hoppers.last.mspt.avg%
%onembcmi_hoppers.last.hoppers.total%
%onembcmi_hoppers.last.hoppers.full%
%onembcmi_hoppers.last.hoppers.clogged%
%onembcmi_hoppers.last.chunks.hotspots%
%onembcmi_hoppers.last.config.signals%
%onembcmi_hoppers.tracking.active%
%onembcmi_hoppers.watch.active%
%onembcmi_hoppers.trigger.armed%
%onembcmi_hoppers.baseline.active%
%onembcmi_hoppers.baseline.samples%
%onembcmi_hoppers.notes.count%
%onembcmi_hoppers.spark.attachments.count%
%onembcmi_hoppers.history.entries%
%onembcmi_hoppers.cache.size%
```
