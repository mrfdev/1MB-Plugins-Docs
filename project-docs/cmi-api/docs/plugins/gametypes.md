# GameTypes

GameTypes is the island menu module in `1MB-Lib-BentoBox`. It detects the player's current BentoBox world when possible and keeps the existing `/gametype` commands and configured `/<game-command> menu` shortcuts. The menu runs independently of the optional markets, events, and other island modules. [BentoBox staff guide](bentobox.md)

The feature is intentionally config-driven. It knows the common 1MoreBlock BentoBox game types, reads simple BentoBox addon-disable lists when they exist, and only runs reviewed player commands from config. It does not create islands directly through an internal API; it closes the GUI and dispatches normal BentoBox player commands such as `/oneblock go`, `/chunkblock chunks`, `/skyblock team`, or `/cave challenges`.

## Player FAQ

### How do I open the menu for a different island game?

Use `/gametype` for world detection or the game index. `/gametype menu <type>`, for example `/gametype menu oneblock`, opens a particular game’s menu.

### Will opening a menu reset my island?

No. Opening the menu only shows available actions. Read each button before using it; actions are handled through the game’s normal commands and rules.

### Why is a button or game missing?

Available buttons depend on installed game addons, server configuration, and your access. The menu cannot provide a feature that the underlying game does not support.

## Commands

| Command | Explanation | Example |
| --- | --- | --- |
| `/gametype` | Opens the detected game type menu for the player's current world. If no BentoBox game type is detected, it opens the GameTypes index. Console receives status output. | `/gametype` |
| `/1mbbento menu [type]` | Opens the same menu as `/gametype menu [type]`. | `/1mbbento menu oneblock` |
| `/gametype menu` | Opens the detected menu from the current world, or the GameTypes index from worlds such as wild, spawn, survival, or skylands. | `/gametype menu` |
| `/gametype menu <type>` | Opens a specific configured menu when world detection is not possible, such as from `/wild`. | `/gametype menu oneblock` |
| `/chunkblock menu` | Opens the ChunkBlock shortcut menu directly. Other `/chunkblock` commands continue to BentoBox unchanged. | `/chunkblock menu` |
| `/gametype status` | Shows loaded hooks, enabled game types, the current world, and detection state. | `/gametype status` |
| `/1mbbento gametypes <action>` | Routes a GameTypes action through the host with the same permissions. | `/1mbbento gametypes status` |
| `/gametype reload` | Reloads GameTypes config and translations. | `/gametype reload` |
| `/gametype info` | Shows the player-friendly intro, starter command, help command, and docs link. | `/gametype info` |
| `/gametype help` | Shows only commands available to the sender. Permission nodes are hidden from normal help. | `/gametype help` |
| `/gametype debug` | Shows module status and diagnostics. | `/gametype debug all` |
| `/gametype debug enable <true\|false>` | Activates or pauses the menu module without changing island module activation. | `/gametype debug enable true` |
| `/gametype debug menu [global\|type]` | Shows the current emergency menu toggles for all menus or one game type. | `/gametype debug menu oneblock` |
| `/gametype debug scan <type>` | Explains why each menu button is visible or hidden, including slot paths and BentoBox addon config scan details. | `/gametype debug scan skyblock` |
| `/gametype debug set <global\|type> <option> <true\|false>` | Enables or disables a menu option live, preserving the commented config file. | `/gametype debug set skyblock biomes false` |
| `/gametype debug permissions` | Lists declared permission nodes. In game this is paginated; console output is not paginated. | `/gametype debug permissions` |

## Game Types

Default configured types:

| Type id | Display | BentoBox/internal name | Command root |
| --- | --- | --- | --- |
| `oneblock` | OneBlock | `AOneBlock` | `/oneblock` |
| `chunkblock` | ChunkBlock | `ChunkBlock` | `/chunkblock` |
| `skyblock` | SkyBlock | `BSkyBlock` | `/skyblock` |
| `acid` | AcidIsland | `AcidIsland` | `/acid` |
| `cave` | CaveBlock | `CaveBlock` | `/cave` |
| `skygrid` | SkyGrid | `SkyGrid` | `/skygrid` |

GameTypes natively routes the exact `/<configured-command> menu` form to the shared menu, for example:

```text
/oneblock menu -> /gametype menu oneblock
/chunkblock menu -> /gametype menu chunkblock
/skyblock menu -> /gametype menu skyblock
/cave menu -> /gametype menu cave
/acid menu -> /gametype menu acid
/skygrid menu -> /gametype menu skygrid
```

This interception is deliberately narrow. `/chunkblock`, `/chunkblock go`, `/chunkblock phases`, `/chunkblock count`, `/chunkblock chunks`, `/chunkblock topblock`, and `/chunkblock ledger` continue to the BentoBox ChunkBlock addon. Existing CMI aliases remain compatible but are no longer required for this exact menu route. Set `commands.intercept-gametype-menu: false` to return all game-root command handling to BentoBox/CMI.

When a player is already inside a configured game world, `/gametype menu` can detect the type from exact configured world names first and optional world-name fragments second.

When a player is not inside a recognized BentoBox game type world, `/gametype` and `/gametype menu` open an index GUI instead of sending an error. The index shows the six configured game types and opens the selected menu directly, so players can still create, visit, or manage islands from hub-style worlds.

Game type menus use the bottom-right button as **Back to Index**, so players can quickly switch among OneBlock, ChunkBlock, SkyBlock, AcidIsland, CaveBlock, and SkyGrid. The index keeps **Close** in the bottom-right and adds **Back to /menu** beside it. Index and game-type titles use a darker teal for contrast against the inventory background.

## Permissions

```text
onembcmi.gametypes.use
onembcmi.gametypes.menu
onembcmi.gametypes.admin
onembcmi.gametypes.admin.reload
onembcmi.gametypes.admin.debug
```

Suggested LuckPerms basics:

```text
lp group default permission set onembcmi.gametypes.use true
lp group default permission set onembcmi.gametypes.menu true
lp group admin permission set onembcmi.gametypes.admin true
```

## Placeholders

```text
%onembcmi_gametypes_detected%
%onembcmi_gametypes_world%
%onembcmi_gametypes_enabled_count%
%onembcmi_gametypes_last_opened%
```

Example checks:

```text
papi parse Alex %onembcmi_gametypes_detected%
papi parse Alex %onembcmi_gametypes_world%
```
