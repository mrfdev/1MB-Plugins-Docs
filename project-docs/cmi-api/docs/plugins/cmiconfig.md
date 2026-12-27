# CMIConfig

## Purpose

CMIConfig is a server-owner GUI for carefully toggling selected CMI and CMILib boolean config values without digging through large YAML files during routine maintenance.

The first version focuses on safety: it scans known config files for boolean feature toggles, opens a paginated GUI, requires a confirmation click before writing, creates a timestamped backup, and clearly marks files that may require a full server restart.

## Features

- `/cmiconfig` opens an index GUI for CMI and CMILib config surfaces.
- First page links to CMI `config.yml`, CMI `modules.yml`, selected CMI `Settings/*.yml` files, and CMILib `config.yml` when present.
- Per-file pages show discovered boolean toggles with on/off dye indicators.
- Click a toggle to open a confirmation screen.
- Confirm only, or confirm and run the configured reload command such as `cmi reload`.
- Creates a timestamped backup next to the edited YAML file before writing.
- Uses a targeted line edit so CMI's comments and most formatting are preserved.
- Marks `modules.yml` as restart-recommended because many module changes may not fully apply with `/cmi reload`, even though the GUI can still offer confirm-and-reload.
- Registers command, permission, placeholder, and config metadata with `1MB-CMIAPI-LIB`.

## Commands

```text
/cmiconfig
/cmiconfig open
/cmiconfig status
/cmiconfig scan
/cmiconfig reload
```

Global library examples:

```text
/1mblib debug plugin cmiconfig
/1mblib debug plugin cmiconfig all
/1mblib config cmiconfig
/1mblib config set cmiconfig scan.include-cmi-settings false
/1mblib translations reload
```

## Permissions

```text
onembcmi.cmiconfig.use
onembcmi.cmiconfig.view
onembcmi.cmiconfig.toggle
onembcmi.cmiconfig.reload
onembcmi.cmiconfig.admin
onembcmi.cmiconfig.admin.reload
```

## Placeholders

```text
%onembcmi_cmiconfig.enabled%
%onembcmi_cmiconfig.profiles.count%
%onembcmi_cmiconfig.toggles.count%
%onembcmi_cmiconfig.last.action%
%onembcmi_cmiconfig.cache.size%
```
