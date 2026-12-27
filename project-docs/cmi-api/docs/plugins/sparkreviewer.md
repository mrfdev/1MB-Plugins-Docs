# SparkReviewer

## Purpose

SparkReviewer is a [ServerCheck](servercheck.md) module for performance triage. Use `/servercheck spark` for the canonical routes.

It does not replace Spark. Spark is still the source of truth for CPU profiling during an active lag event. SparkReviewer adds the workflow around Spark: named test markers, runtime snapshots, latest.log review, Paper/Bukkit/Spigot config review, MobFarmManager hopper-control clues, CMI status, entity/chunk summaries, and before/after comparison for stress tests.

The normal workflow is:

```text
/servercheck spark review
/servercheck spark stress mfm-on 180
# change only the MFM hopper-control state and reload/restart as needed
/servercheck spark stress mfm-off 180
/servercheck spark compare mfm-on mfm-off
/servercheck spark logs
/servercheck spark dump
```

## Features

- Captures live TPS, average MSPT when Paper exposes it, memory usage, player count, world count, and CMI/CMILib/Spark/MobFarmManager status.
- Counts loaded entities per world, including living entities, monsters, animals, item drops, projectiles, vehicles, hopper minecarts, tile entities, and hopper blocks in scanned loaded chunks.
- Lists chunk hotspots by entity/item/hopper/tile count.
- Reviews relevant settings from Paper defaults, `paper-world.yml` in each loaded world's actual directory, MobFarmManager, and selected CMI config files. Older Paper versions also use the legacy Bukkit and Spigot files.
- Reviews Paper bundled Spark enablement from `config/paper-global.yml` when present.
- Reviews `logs/latest.log` for startup `Done (...)`, shutdown/save lines, Spark report URLs, SparkReviewer markers, `Can't keep up!`, watchdog/stall lines, warnings, errors, and exceptions.
- Dispatches Spark health and profiler commands from a single command surface.
- Writes named snapshots for before/after comparisons such as `mfm-on` versus `mfm-off`.
- Writes support-friendly dumps to the shared cache folder.
- Ships an offline Python companion script for copied server folders.
- Registers command, permission, placeholder, config, and debug metadata with `1MB-CMIAPI-LIB`.

## Commands

```text
/servercheck spark status
/servercheck spark review
/servercheck spark findings [page]
/servercheck spark entities [page]
/servercheck spark chunks [page]
/servercheck spark configs [page]
/servercheck spark logs [page]
/servercheck spark mfm [page]
/servercheck spark capture <label>
/servercheck spark compare <before> <after> [page]
/servercheck spark spark status
/servercheck spark health
/servercheck spark start [seconds] [label]
/servercheck spark stop [label]
/servercheck spark cancel
/servercheck spark stress <label> [seconds]
/servercheck spark dump
/servercheck spark reload
```

Compatibility commands. The older roots still accept their existing argument forms.

```text
/sparkreviewer
/sreview
/spreview
```

Useful examples:

```text
/servercheck spark review
/servercheck spark findings
/servercheck spark entities
/servercheck spark chunks
/servercheck spark configs
/servercheck spark logs
/servercheck spark mfm
/servercheck spark health
/servercheck spark start 180 farm-test
/servercheck spark stress mfm-on 180
/servercheck spark stress mfm-off 180
/servercheck spark compare mfm-on mfm-off
/servercheck spark dump
```

Module diagnostics and configuration:

```text
/servercheck debug spark
/servercheck debug spark commands
/servercheck debug spark permissions
/servercheck debug spark placeholders
/servercheck debug spark config
/servercheck debug spark all
/servercheck debug spark set config spark.default-seconds 300
```

## Permissions

```text
onembcmi.sparkreviewer.use
onembcmi.sparkreviewer.review
onembcmi.sparkreviewer.capture
onembcmi.sparkreviewer.compare
onembcmi.sparkreviewer.spark
onembcmi.sparkreviewer.dump
onembcmi.sparkreviewer.admin
onembcmi.sparkreviewer.admin.reload
```

`use` controls status/help. `review` controls live review pages. `capture` writes named snapshots. `compare` reads named snapshots. `spark` requests health reports and controls shared Spark profiling. Grant it only to trusted operators. `dump` writes cache reports. `admin` is used by the shared debug fallback. `admin.reload` reloads config and translations.

## Placeholders

```text
%onembcmi_sparkreviewer.enabled%
%onembcmi_sparkreviewer.last.reason%
%onembcmi_sparkreviewer.last.concerns.count%
%onembcmi_sparkreviewer.last.tps.1m%
%onembcmi_sparkreviewer.last.mspt.avg%
%onembcmi_sparkreviewer.last.entities.total%
%onembcmi_sparkreviewer.last.hoppers.loaded%
%onembcmi_sparkreviewer.last.spark.urls.count%
%onembcmi_sparkreviewer.snapshots.count%
%onembcmi_sparkreviewer.cache.size%
```
