# WorldSnapshot module

## Purpose

WorldSnapshot is a read-only [ServerCheck](servercheck.md) module for recording the settings of loaded worlds.

It is meant for before-and-after checks when changing gamerules, CMI world-related settings, sleep/night behavior, teleport/respawn behavior, random teleport settings, world limits, or other operational toggles that can be hard to remember later.

The normal workflow is:

```text
/servercheck worlds capture
# make a test change
/servercheck worlds diff
```

`/servercheck worlds capture` stores the current state as an in-memory baseline. `/servercheck worlds diff` compares the current settings with that baseline and leaves it available for further comparisons.

## Features

- Captures Paper world settings for each loaded included world.
- Captures all gamerules through Paper's current game-rule registry.
- Captures selected volatile runtime fields such as time, storm, players, and loaded chunks for display.
- Excludes volatile runtime fields from diffs by default so time/weather/player movement does not create noisy diffs.
- Scans selected CMI YAML files for world-related and operational toggle paths.
- Shows a compact world list with environment, difficulty, the animal spawn limit, monster spawning, autosave, and distance settings.
- Shows detailed entries for one world with pagination.
- Compares the current state against the stored baseline.
- Dumps the stored baseline to the shared cache folder.
- Keeps WorldSnapshot's permissions, placeholders, config, and translations under ServerCheck.

## Commands

```text
/servercheck worlds
/servercheck worlds help
/servercheck worlds status
/servercheck worlds capture
/servercheck worlds refresh
/servercheck worlds list [page]
/servercheck worlds world <world> [page]
/servercheck worlds diff [world|all] [page]
/servercheck worlds dump
/servercheck worlds reload
```

Compatibility commands:

```text
/worldsnapshot
/wsnapshot
/wrules
```

Each compatibility command accepts the original subcommands. When the module is active, running a compatibility command without arguments captures a baseline. `/servercheck worlds` without arguments shows status.

Module administration:

```text
/servercheck admin module worlds true
/servercheck admin module worlds false
/servercheck admin reload worlds
/servercheck debug worlds
```

Shared Library config commands still accept the WorldSnapshot id.

```text
/1mblib config worldsnapshot
/1mblib config set worldsnapshot diff.include-volatile-runtime true
/1mblib config set worldsnapshot snapshot.include-seed false
```

`/1mblib config set worldsnapshot enabled true|false` is a compatibility route to the same module switch.

## Permissions

```text
onembcmi.worldsnapshot.use
onembcmi.worldsnapshot.capture
onembcmi.worldsnapshot.view
onembcmi.worldsnapshot.diff
onembcmi.worldsnapshot.dump
onembcmi.worldsnapshot.admin.reload
```

`use` opens the operational commands and status. Grant the matching action permission alongside it. `capture` controls baseline capture. `view` controls world list and per-world detail pages. `diff` controls before-and-after comparisons. `dump` controls cache report writing. `admin.reload` reloads config and translations. ServerCheck's module switch requires `onembcmi.servercheck.admin`.

## Placeholders

```text
%onembcmi_worldsnapshot.enabled%
%onembcmi_worldsnapshot.worlds.count%
%onembcmi_worldsnapshot.entries.count%
%onembcmi_worldsnapshot.gamerules.count%
%onembcmi_worldsnapshot.cmi.entries.count%
%onembcmi_worldsnapshot.last.reason%
%onembcmi_worldsnapshot.last.time%
%onembcmi_worldsnapshot.last.diffs.count%
%onembcmi_worldsnapshot.cache.size%
```
