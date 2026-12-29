# XMas Tree Troubleshooting

## The Tree Will Not Grow

Check `/xmastree prep status` from console or an explicitly allowed owner account. Dormant mode is enabled by default, including with an old config. Public gameplay remains paused. Private tests require your actual UUID in `core.dormant.owner-uuids`, an exact allowed world name and no unlisted players in that world; OP alone is insufficient. Shared `wild` should not be allowlisted for private preparation. See [setup](installation.md#dormant-owner-preparation).

X-Mas validates saved trees once after Paper finishes startup. The report names saved worlds that are still unavailable. If a world manager loads a world later, run `/xmastree reload` to refresh cached diagnostics. `/xmastree data validate` checks the saved file and the current world state directly.

Check:

- the event is active, or the player is in an allowed private preparation world
- AutoSell is off, if installed
- the tree has enough empty space for the next stage
- the player is holding the required material
- the material name in config is a modern Paper/Bukkit material name

Use:

```text
/xmastree inspect
```

This reports the next level, remaining requirements, spent resources, chunk and world state, and whether the next level has room. Other players can help feed a tree during an active event.

## Presents Do Not Spawn

Check:

- `core.plugin-enabled`
- `xmas.tree-lvl.<stage>.gift-cooldown`
- tree stage
- present head diagnostics from `/xmastree debug diagnostics`
- the remaining present timer in `/xmastree inspect`

Reloading a stage cooldown leaves the current countdown in place.

## Present Rewards Look Wrong

Use:

```text
/xmastree gifts gui
/xmastree gifts list
/xmastree gifts roll
/xmastree debug diagnostics
```

Invalid material names, unsafe present texture URLs, and malformed Base64 gift entries are skipped and reported in diagnostics. If no valid reward is configured, the present stays in place and opening it does not count toward progress. Restore the gift pool and retry the same present.

If the Gift Manager reports that the pool changed, reopen or refresh it before editing. This is the stale-session guard working as intended. If it reports a save failure, the live pool was not changed; check `config.yml` ownership, free disk space, and the server log before retrying.

## Placeholder Values Are Empty

Check:

- PlaceholderAPI is installed and enabled
- the placeholder starts with `%onembxmastree_`
- player-specific placeholders are being requested in a player context
- `/xmastree debug placeholders` lists the placeholder

## Config Changes Did Not Apply

Most file edits apply with:

```text
/xmastree reload
```

Restart Paper after changing `core.update-speed` or `core.particles-delay`. Reload refreshes stage definitions for already loaded trees and preserves current payments and present timers.
