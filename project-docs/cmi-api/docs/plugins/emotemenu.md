# Emotes

## Purpose

Emotes gives players a GUI for server emotes that are already implemented as CMI alias-editor commands, such as `/cheer`, `/shrug`, `/freeze`, `/cozy`, and similar custom aliases.

The goal is discoverability. Players can still learn and type the real commands directly, but `/emotes` gives them a searchable menu, clear command tooltips, and an online-player picker for emotes that can optionally or always target another player.

## Features

- Opens a GUI with `/emotes`.
- Shows configured emotes as clickable items.
- Lists emotes in compact paginated chat rows with `/emotes list [page]`.
- Item titles show the exact command shape, such as `/cheer [player]` or `/shrug`.
- Item lore explains what the emote does and whether a target is optional or required.
- Includes a writable-book help item that runs the configured CMI ctext/help command.
- Includes a bottom-left search button that opens a Paper text-input dialog, with a safe chat prompt fallback.
- Includes bottom-middle pagination controls.
- Includes a bottom-right barrier close button.
- Includes a Main Menu shortcut beside the close button when Menu is installed and enabled; `/menu` also gets an Emotes button.
- Uses the shared light-blue GUI filler/border material so blocked slots stay visible across resource packs.
- Optional-target emotes open an online-player picker with a clear "no username" option.
- Required-target emotes open an online-player picker without the no-username option.
- CMI aliases with non-player arguments, such as `/nomnom <value>`, can show as suggest-command entries instead of using the player picker.
- Can auto-import CMI alias-editor commands from `plugins/CMI/CustomAlias/1MB-emotes.yml`.
- Simple single-line CMI `ctellraw` aliases are hidden by default; richer aliases with sounds, particles, effects, conditionals, or arguments can be enabled by default.
- Shows imported alias source, inferred target mode, and import issues through local admin/debug commands.
- Gives admins a disabled-emotes GUI page from `/emotes disabled` or the grey dye button, where hidden emotes can be enabled and reloaded.
- Supports `/emotes run <id> [player]` for direct testing.
- Supports local status, config, config set, aliases, and debug pages without needing to leave the feature command.
- Registers command, permission, placeholder, config, and debug metadata with `1MB-CMIAPI-LIB`.

## Player FAQ

### How do I find an emote?

Open `/emotes`, or use `/emotes search <keyword>`. The menu helps you discover the server’s existing emotes; their direct commands still work.

### Why does an emote ask me to pick a player?

Some emotes require an online target. Others allow a target or a “no username” option. Follow the target picker for the emote you selected.

### Why did clicking an emote put a command in my chat?

Some emotes need extra text instead of a player target. The menu prepares the command so you can finish that text and send it yourself.

### Why is an emote unavailable or asking me to wait?

Emotes still follow their access rules and cooldowns. Disabled emotes can be hidden from the menu. Ask staff about a missing favorite rather than repeatedly clicking it.

## Commands

```text
/emotes
/emotes help
/emotes <page>
/emotes search <keyword>
/emotes list [page]
/emotes run <emote> [player]
/emotes status
/emotes info
/emotes aliases [page]
/emotes disabled [page]
/emotes enable <emote>
/emotes disable <emote>
/emotes config [page]
/emotes set <path> <value>
/emotes debug [overview|commands|permissions|placeholders|config|aliases|all] [page]
/emotes reload
/emotes admin status
/emotes admin aliases [page]
/emotes admin disabled [page]
/emotes admin enable <emote>
/emotes admin disable <emote>
/emotes admin config [page]
/emotes admin set <path> <value>
/emotes admin debug [overview|commands|permissions|placeholders|config|aliases|all] [page]
/emotes admin reload
```

Aliases:

```text
No command aliases are registered intentionally. Use `/emotes`.
```

Global library examples:

```text
/1mblib debug plugin emotemenu
/1mblib debug plugin emotemenu commands
/1mblib debug plugin emotemenu permissions
/1mblib debug plugin emotemenu placeholders
/1mblib debug plugin emotemenu config
/1mblib debug plugin emotemenu all
/1mblib config emotemenu
/1mblib config set emotemenu output.page-size 14
/1mblib config set emotemenu output.list-page-size 8
/1mblib translations reload
```

## Example Commands

```text
/emotes
/emotes 2
/emotes search cheer
/emotes search cozy
/emotes list
/emotes list 2
/emotes run cheer
/emotes run cheer Alex
/emotes run nomnom snacks
/emotes run highfive Alex
/emotes status
/emotes info
/emotes aliases
/emotes disabled
/emotes enable cheer
/emotes disable cheer
/emotes config
/emotes set output.page-size 21
/emotes set output.list-page-size 8
/emotes set search.min-length 2
/emotes debug all
/emotes debug commands
/emotes debug permissions
/emotes debug placeholders
/emotes debug config
/emotes debug aliases
/emotes reload
/emotes admin aliases 2
/emotes admin disabled 2
/emotes admin config 2
/emotes admin set aliases.default-icon NAME_TAG
/emotes admin reload
```

## Permissions

```text
onembcmi.emotemenu.use
onembcmi.emotemenu.search
onembcmi.emotemenu.run
onembcmi.emotemenu.admin
onembcmi.emotemenu.admin.aliases
onembcmi.emotemenu.admin.toggle
onembcmi.emotemenu.admin.config
onembcmi.emotemenu.admin.set
onembcmi.emotemenu.admin.debug
onembcmi.emotemenu.admin.reload
```

Default access:

- `use`, `search`, and `run` default to true.
- `admin`, `admin.aliases`, `admin.toggle`, `admin.config`, `admin.set`, `admin.debug`, and `admin.reload` default to op.

## Placeholders

```text
%onembcmi_emotemenu.enabled%
%onembcmi_emotemenu.emotes.count%
%onembcmi_emotemenu.emotes.known.count%
%onembcmi_emotemenu.emotes.disabled.count%
%onembcmi_emotemenu.emotes.config.count%
%onembcmi_emotemenu.aliases.imported.count%
%onembcmi_emotemenu.aliases.enabled.count%
%onembcmi_emotemenu.aliases.files.count%
%onembcmi_emotemenu.aliases.missing.count%
%onembcmi_emotemenu.aliases.skipped.count%
%onembcmi_emotemenu.aliases.last_load%
%onembcmi_emotemenu.opens.count%
%onembcmi_emotemenu.actions.count%
%onembcmi_emotemenu.searches.count%
%onembcmi_emotemenu.last.emote%
%onembcmi_emotemenu.last.player%
%onembcmi_emotemenu.last.target%
%onembcmi_emotemenu.last.run_at%
%onembcmi_emotemenu.cache.size%
```

Example checks:

```text
papi parse Alex %onembcmi_emotemenu.emotes.count%
papi parse Alex %onembcmi_emotemenu.aliases.imported.count%
papi parse Alex %onembcmi_emotemenu.aliases.enabled.count%
papi parse Alex %onembcmi_emotemenu.last.emote%
papi parse Alex %onembcmi_emotemenu.actions.count%
```
