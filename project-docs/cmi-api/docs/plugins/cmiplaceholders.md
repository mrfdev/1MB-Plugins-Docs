# CMIPlaceholderCheck

> CMIPlaceholderCheck is now the Catalog module inside `1MB-CMIAPI-Placeholders`. Its config, permissions, placeholders, and lookup behavior remain compatible; its command route is now `/_placeholders catalog`. See [Placeholders](placeholders.md) for parent lifecycle and migration controls.

## Purpose

CMIPlaceholderCheck is a staff lookup helper for finding placeholders before they are used in CMI aliases, schedules, signs, holograms, tips, docs, or support replies.

It is inspired by CMI's `/cmi checkcommands` and `/cmi checkperms` style of quick lookups, but it keeps the command surface separate and safe:

```text
/_placeholders catalog check <keyword>
```

The plugin does not hijack CMI internals. If `/cmi checkplaceholders <keyword>` is desired, the clean approach is to make a CMI alias that forwards to `/_placeholders catalog check <keyword>` while keeping this plugin responsible for the actual lookup.

## Features

- Search a placeholder catalog by keyword.
- List the full placeholder catalog with pagination.
- Filter placeholders by source plugin or PlaceholderAPI expansion.
- Parse one concrete placeholder and show the example output.
- Seed known CMI, PlaceholderAPI, Vault, and LuckPerms placeholder examples from config.
- Add live `onembcmi` placeholders from the shared 1MB-CMIAPI placeholder registry.
- Add live PlaceholderAPI expansion identifiers as wildcard lookup entries.
- Show context notes, permission notes, and source notes where known.
- Register command, permission, placeholder, config, and debug metadata with `1MB-CMIAPI-LIB`.

## Commands

```text
/_placeholders catalog
/_placeholders catalog help
/_placeholders catalog status
/_placeholders catalog check <keyword> [page]
/_placeholders catalog list [page]
/_placeholders catalog plugin <plugin> [page]
/_placeholders catalog example <placeholder> [player]
/_placeholders catalog reload
```

The former `/cmiplaceholders`, `/cmipholders`, and `/checkplaceholders` command labels are retired. Use the nested `/_placeholders catalog` route.

Useful examples:

```text
/_placeholders catalog status
/_placeholders catalog check cmi
/_placeholders catalog check balance
/_placeholders catalog check onembcmi
/_placeholders catalog list
/_placeholders catalog list 2
/_placeholders catalog plugin CMI
/_placeholders catalog plugin PlaceholderAPI
/_placeholders catalog plugin onembcmi
/_placeholders catalog example %cmi_user_name% Alex
/_placeholders catalog example %onembcmi_global.status.loaded%
/_placeholders catalog reload
```

Global library examples:

```text
/1mblib debug plugin cmiplaceholders
/1mblib debug plugin cmiplaceholders commands
/1mblib debug plugin cmiplaceholders permissions
/1mblib debug plugin cmiplaceholders placeholders
/1mblib debug plugin cmiplaceholders config
/1mblib debug plugin cmiplaceholders all
/1mblib config cmiplaceholders
/1mblib config set cmiplaceholders output.entries-per-page 12
```

## Permissions

```text
onembcmi.cmiplaceholders.use
onembcmi.cmiplaceholders.check
onembcmi.cmiplaceholders.view
onembcmi.cmiplaceholders.example
onembcmi.cmiplaceholders.admin.reload
```

`use` controls status/help access. `check` controls keyword searches. `view` controls the full catalog and plugin filters. `example` controls live PlaceholderAPI parsing. `admin.reload` reloads config and translations.

## Placeholders

```text
%onembcmi_cmiplaceholders.enabled%
%onembcmi_cmiplaceholders.catalog.count%
%onembcmi_cmiplaceholders.placeholderapi.loaded%
%onembcmi_cmiplaceholders.identifiers.count%
%onembcmi_cmiplaceholders.last.keyword%
%onembcmi_cmiplaceholders.last.matches%
%onembcmi_cmiplaceholders.last.example.placeholder%
%onembcmi_cmiplaceholders.last.example.output%
%onembcmi_cmiplaceholders.last.example.state%
%onembcmi_cmiplaceholders.cache.size%
```
