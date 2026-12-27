# PlaceholderProbe

> PlaceholderProbe is now the Probe module inside `1MB-CMIAPI-Placeholders`. Its config, permissions, placeholders, bounded history, and parsing behavior remain compatible; its command route is now `/_placeholders probe`. See [Placeholders](placeholders.md) for parent lifecycle and migration controls.

## Purpose

PlaceholderProbe is a generic developer and staff utility for safely testing PlaceholderAPI output from console or in game. It is aimed at CMI placeholders, the shared `onembcmi` expansion, and any other PlaceholderAPI expansion that is currently registered.

The first version is intentionally strict: it parses one placeholder token at a time, only accepts input that matches the configured allow pattern, and stores only a small recent history in memory unless a staff member explicitly dumps it to cache.

## Features

- Show PlaceholderAPI loaded state and registered expansion identifiers.
- Search registered PlaceholderAPI expansion identifiers by safe text.
- Parse one allowed placeholder for console, the sender, or a named online player.
- Run a configured sample set for quick CMI and `onembcmi` checks.
- Keep a bounded recent in-memory history of probe inputs and outputs.
- Classify recent output as changed, unchanged, unresolved, empty, or error.
- Show recent stats including slow probes and average parse time.
- Dump recent probe history to the shared cache folder.
- Reject free-form text, spaces, double placeholder markers, and unsafe path fragments by default.
- Register command, permission, placeholder, and config metadata with `1MB-CMIAPI-LIB`.

## Commands

```text
/_placeholders probe status
/_placeholders probe parse <placeholder> [online-player]
/_placeholders probe samples [page] [online-player]
/_placeholders probe identifiers [page]
/_placeholders probe search <text> [page]
/_placeholders probe recent [page]
/_placeholders probe stats
/_placeholders probe clear
/_placeholders probe dump
/_placeholders probe reload
```

The former `/placeholderprobe` and `/pprobe` command labels are retired. Use the nested `/_placeholders probe` route.

Useful examples:

```text
/_placeholders probe parse %onembcmi_global.status.loaded%
/_placeholders probe parse %onembcmi_startupdoctor.last.result%
/_placeholders probe parse %cmi_user_name% Steve
/_placeholders probe identifiers
/_placeholders probe search cmi
/_placeholders probe samples
/_placeholders probe recent
/_placeholders probe stats
/_placeholders probe dump
```

Global library examples:

```text
/1mblib debug plugin placeholderprobe
/1mblib debug plugin placeholderprobe all
/1mblib debug clean cache plugin placeholderprobe
/1mblib config placeholderprobe
/1mblib config set placeholderprobe recent.max 150
/1mblib translations reload
```

## Permissions

```text
onembcmi.placeholderprobe.use
onembcmi.placeholderprobe.parse
onembcmi.placeholderprobe.view
onembcmi.placeholderprobe.dump
onembcmi.placeholderprobe.admin
onembcmi.placeholderprobe.admin.reload
```

## Placeholders

```text
%onembcmi_placeholderprobe.enabled%
%onembcmi_placeholderprobe.placeholderapi.loaded%
%onembcmi_placeholderprobe.identifiers.count%
%onembcmi_placeholderprobe.recent.count%
%onembcmi_placeholderprobe.last.input%
%onembcmi_placeholderprobe.last.output%
%onembcmi_placeholderprobe.last.state%
%onembcmi_placeholderprobe.last.target%
%onembcmi_placeholderprobe.last.elapsed_micros%
%onembcmi_placeholderprobe.last.error%
%onembcmi_placeholderprobe.last.changed%
%onembcmi_placeholderprobe.recent.changed.count%
%onembcmi_placeholderprobe.recent.unchanged.count%
%onembcmi_placeholderprobe.recent.unresolved.count%
%onembcmi_placeholderprobe.recent.empty.count%
%onembcmi_placeholderprobe.recent.error.count%
%onembcmi_placeholderprobe.cache.size%
```
