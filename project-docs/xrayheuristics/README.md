# 1MB XRayHeuristics

## Technical Overview

- Player-facing name: `1MB XRayHeuristics`
- Internal plugin name: `xrayheuristics`
- Main command: `/xrayer`
- Current release: `2.0.5-033-j25-26.3`
- Semantic version: `2.0.5`
- Build number: `033`
- Build target: Java `25`
- Gradle and compiler JDK: installed Oracle JDK `25`
- Automated test JDK: installed Oracle JDK `27`
- Maintained test-server runtime: installed Oracle JDK `27`
- Paper compile target: `26.3.build.175-stable`
- Paper server pin: Minecraft `26.3`, build `175`, channel `STABLE`
- Declared `plugin.yml` api-version floor: `26.3`
- CoreProtect compile target: `25.0` with API `13`
- Minimum CoreProtect API accepted at runtime: `11`
- Release artifact: `build/libs/1MB-XRayHeuristics-v2.0.5-033-j25-26.3.jar`
- Plugin data directory: `plugins/1MB-XRayHeuristics/`
- Persistent storage backends: `JSON` or `MYSQL`
- Maintained Java namespace: `com.onemoreblock.coreprotectaddons.xrayheuristics`
- Runtime boundary: reusable `XRayHeuristicsModule` plus a standalone `XRayHeuristicsPlugin` adapter

## Commands

| Command | Purpose | Notes |
| --- | --- | --- |
| `/xrayer info` | Public introduction, quick start, and docs link. | No permission check in the current implementation. |
| `/xrayer help` | Command summary and plugin overview. | Also available from `/xrayer` with no arguments. |
| `/xrayer suspicion [player]` | Show the current live suspicion value. | Requires `xrayheuristics.use` or the legacy suspicion node. |
| `/xrayer debug` | Show build, server, config, storage, and CoreProtect hook status. | Admin-level command. |
| `/xrayer debug help` | Show available debug pages. | Admin-level command. |
| `/xrayer debug permissions` | Show permission nodes and defaults. | Admin-level command. |
| `/xrayer debug commands` | Show command syntax and usage notes. | Admin-level command. |
| `/xrayer debug config` | Show the supported live config values. | Admin-level command. |
| `/xrayer debug set <key> <value>` | Save a supported config key and reload plugin state. | Admin-level command. |
| `/xrayer reload` | Reload `config.yml`, `locale.yml`, and `weights.yml`. | Admin-level command. |
| `/xrayer resetsuspicion [player]` | Clear an in-memory suspicion session. | Admin-level command. |
| `/xrayer <player>` | Manually handle a player as an xrayer. | Admin-level command. |
| `/xrayer vault` | Open the handled-player vault GUI. | Player-only, admin-level command. |
| `/xrayer absolve <player>` | Return stored items and remove a vault entry. | The target must be online. |
| `/xrayer purge <player>` | Remove a vault entry without returning items. | Command path only works for online targets. |

Single-letter aliases are available for several subcommands: `x`, `v`, `r`, `rs`, `s`, `a`, and `p`. The explicit `/xrayer xrayer <player>` form also works, and `/xrayer xrayer` without a player only creates a dummy entry when `AddRandomDummyXrayerIfNoXrayerCommandParameters` is enabled.

## Permissions

| Permission | Default | Effective use |
| --- | --- | --- |
| `xrayheuristics.use` | `op` | Required for `/xrayer suspicion [player]`. |
| `xrayheuristics.admin` | `op` | Required for debug, reload, resets, manual handling, vault, absolve, purge, and the dummy-entry helper. |
| `xrayheuristics.notify` | `op` | Receives automatic handled-player warning messages. |
| `xrayheuristics.ignore` | `false` | Exempts a player from heuristic tracking. |

Legacy nodes are still accepted for compatibility: `AXH.Commands.*`, `AXH.Vault.Purge`, `AXH.XrayerWarning`, and `AXH.Ignore`.

Implementation note: the current code does not enforce a permission check for `/xrayer`, `/xrayer help`, or `/xrayer info`, even though older documentation historically grouped help together with `xrayheuristics.use`.

## Placeholders

The plugin does not register PlaceholderAPI expansions. The verified placeholders are internal placeholders used in config-driven commands and GUI/locale text:

- `{PlayerName}`
- `{TimesDetected}`
- `{HandledTimesAmount}`
- `{FirstTimeDetected}`
- `{LastSeenTime}`

See [docs/placeholders.md](docs/placeholders.md) for exact usage.

## Ore Coverage

The runtime logic currently tracks these ore families:

- Coal: `COAL_ORE`, `DEEPSLATE_COAL_ORE`
- Iron: `IRON_ORE`, `DEEPSLATE_IRON_ORE`, `RAW_IRON_BLOCK`
- Copper: `COPPER_ORE`, `DEEPSLATE_COPPER_ORE`, `RAW_COPPER_BLOCK`
- Gold: `GOLD_ORE`, `DEEPSLATE_GOLD_ORE`
- Redstone: `REDSTONE_ORE`, `DEEPSLATE_REDSTONE_ORE`
- Emerald: `EMERALD_ORE`, `DEEPSLATE_EMERALD_ORE`
- Lapis: `LAPIS_ORE`, `DEEPSLATE_LAPIS_ORE`
- Diamond: `DIAMOND_ORE`, `DEEPSLATE_DIAMOND_ORE`
- Nether gold family: `NETHER_GOLD_ORE`, `GILDED_BLACKSTONE`
- Nether quartz: `NETHER_QUARTZ_ORE`
- Ancient debris: `ANCIENT_DEBRIS`

`RAW_GOLD_BLOCK` is intentionally not tracked.

## Credits

- Original plugin authors: `__Mithrandir__` and `Greymagic27`
- 1MoreBlock maintenance, packaging, compatibility work, and testing: [mrfloris](https://github.com/mrfloris)
- Thanks to everyone who contributed testing and follow-up fixes across the 1MoreBlock Anti-XRay plugin line
