# PlaceholderHealth

> PlaceholderHealth is now the Health module inside `1MB-CMIAPI-Placeholders`. Its config, permissions, placeholders, sample checks, and reports remain compatible; its command route is now `/_placeholders health`. See [Placeholders](placeholders.md) for parent lifecycle and migration controls.

## Purpose

PlaceholderHealth is a read-only server-owner monitor for PlaceholderAPI output. It is meant for the known placeholders that matter to server operations, CMI holograms, ctext pages, ajLeaderboards, and 1MB feature dashboards.

It is different from PlaceholderProbe: PlaceholderProbe is for ad hoc single-placeholder testing, while PlaceholderHealth runs a configured sample set and reports whether each sample looks healthy.

## Features

- Parse configured PlaceholderAPI samples only.
- Support server-level samples and online-player-required samples.
- Flag unresolved placeholders, `%...%` output, errors, empty values, and slow parse times.
- Show ok/warn/error rows in the trusted direct server console or in game for permitted admins.
- Export the latest or freshly-run check as a Discord-friendly Markdown report.
- Register build, hook, command, permission, placeholder, and config metadata through `1MB-CMIAPI-LIB`.
- Stay passive: it never edits PlaceholderAPI, CMI, holograms, configs, or playerdata.

## Commands

```text
/_placeholders health
/_placeholders health info
/_placeholders health help
/_placeholders health check [player]
/_placeholders health list [page]
/_placeholders health export [player]
/_placeholders health reload
/_placeholders health debug [overview|health|hooks|commands|permissions|placeholders|config|all] [page]
```

Examples:

```text
/_placeholders health check Alex
/_placeholders health list
/_placeholders health export Alex
/_placeholders health debug placeholders
/_placeholders health debug all
```

## Permissions

```text
onembcmi.placeholderhealth.admin
onembcmi.placeholderhealth.check
onembcmi.placeholderhealth.list
onembcmi.placeholderhealth.export
onembcmi.placeholderhealth.reload
onembcmi.placeholderhealth.debug
```

All nodes default to false. The direct server console may run the read-only `check` and `list` routes without a permission attachment. Player senders still need the corresponding node, and `export`/`reload` remain permission-gated. Grant `onembcmi.placeholderhealth.admin` only to owner-level staff, or grant individual read/export nodes to trusted technical staff.

## Placeholders

```text
%onembcmi_placeholderhealth.enabled%
%onembcmi_placeholderhealth.placeholderapi.loaded%
%onembcmi_placeholderhealth.samples.count%
%onembcmi_placeholderhealth.last.status%
%onembcmi_placeholderhealth.last.ok%
%onembcmi_placeholderhealth.last.warn%
%onembcmi_placeholderhealth.last.error%
%onembcmi_placeholderhealth.last.target%
%onembcmi_placeholderhealth.checks.run%
%onembcmi_placeholderhealth.exports.written%
```
