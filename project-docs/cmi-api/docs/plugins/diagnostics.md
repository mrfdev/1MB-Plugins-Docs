# Diagnostics

## Purpose

Diagnostics is removable owner tooling for live server investigations.

It is not a player feature. It is meant for short periods where we need better evidence than `lost connection: Disconnected` or a vague client-side message. Drop the jar in, restart, reproduce the issue, then share the generated log with Codex or staff for review. When the investigation is over, the jar and `plugins/1MB-CMIAPI/Diagnostics/` folder can be removed again.

The first probe is `debug-disconnected`, built for generic disconnects, AFK disconnect reports, CMI AFK transitions, protocol bridge clues, chat/component serialization clues, item metadata clues, and shutdown/restart edge cases.

## Features

- Records player joins, quits, Bukkit kick events, CMI kick events, CMI AFK enter/leave/kick events, and enough context to tell whether a disconnect had a kick event or was just a generic quit.
- Tracks per-player recent command context, block movement, interactions, open inventory title, teleports, world changes, damage, AFK state, and join duration.
- Snapshots player state at quit: world, location, ping, address redacted by default, game mode, health, food, flight flags, sleep state, open inventory, CMI AFK state, and tracked AFK state.
- Adds packet-adjacent context when available: client brand, locale, client view distance, Paper protocol version, ViaVersion player/server protocol data, Floodgate Bedrock player data, Geyser connection data, and relevant bridge/plugin versions.
- Adds a compact inventory packet summary for serialization suspects: held item, offhand, armor, selected slot, non-empty slot count, metadata-heavy slot count, and a capped list of items with display names, lore, enchantments, custom model data, PDC keys, or non-basic meta.
- Snapshots nearby entity counts, sampled permission nodes, sampled plugin versions, online count, memory, Java, Paper/Bukkit version, TPS, and MSPT when the server exposes them.
- Keeps a small in-memory server-log ring buffer. Disconnect records include recent log lines before the quit and append a short after-context a few seconds later.
- Writes timestamped log files directly under `plugins/1MB-CMIAPI/Diagnostics/`, plus `disconnected-latest.log` for the newest run.
- Provides `/_diagnostics dump [player]` for a point-in-time support snapshot even when nobody disconnected.
- Registers command, permission, placeholder, config, and debug metadata with `1MB-CMIAPI-LIB`.
- Uses one command only: `/_diagnostics`. There are no command aliases.

## Commands

```text
/_diagnostics status
/_diagnostics recent [page]
/_diagnostics files [page]
/_diagnostics dump [player]
/_diagnostics reload
/_diagnostics debug
/_diagnostics debug all
```

Useful examples:

```text
/_diagnostics status
/_diagnostics recent
/_diagnostics files
/_diagnostics dump
/_diagnostics dump Alex
/_diagnostics reload
/_diagnostics debug config
/_diagnostics debug set config debug-disconnected.enabled false
```

Global library examples:

```text
/1mblib debug plugin diagnostics
/1mblib debug plugin diagnostics commands
/1mblib debug plugin diagnostics permissions
/1mblib debug plugin diagnostics placeholders
/1mblib debug plugin diagnostics config
/1mblib debug plugin diagnostics all
/1mblib config diagnostics
/1mblib config set diagnostics debug-disconnected.enabled false
```

## Permissions

```text
onembcmi.diagnostics.use
onembcmi.diagnostics.view
onembcmi.diagnostics.dump
onembcmi.diagnostics.admin
onembcmi.diagnostics.admin.reload
```

`use` allows `/_diagnostics status`. `view` allows recent summaries and file listings. `dump` writes point-in-time snapshots. `admin` allows shared debug pages. `admin.reload` reloads config and translations.

Normal players should not receive Diagnostics permissions. Operator status alone does not unlock the command because all Diagnostics permission defaults are `false`.

Console can run `_diagnostics` commands without a permission lock. In-game players must have an explicit Diagnostics permission node; otherwise even help, info, and tab completion are denied.

## Placeholders

```text
%onembcmi_diagnostics.enabled%
%onembcmi_diagnostics.debug_disconnected.enabled%
%onembcmi_diagnostics.disconnects.recent.count%
%onembcmi_diagnostics.disconnects.last.player%
%onembcmi_diagnostics.disconnects.last.reason%
%onembcmi_diagnostics.log.file%
```
