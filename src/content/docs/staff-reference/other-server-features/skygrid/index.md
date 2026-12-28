---
title: "SkyGrid Staff Reference"
description: "Public-safe commands, permissions, configuration, integrations, and troubleshooting notes for SkyGrid."
editUrl: "https://github.com/mrfdev/1MB-Plugins-Docs/edit/main/catalog/other-server-features/skygrid/staff-guide.md"
---

SkyGrid is loaded as a BentoBox game-mode add-on. On 1MoreBlock, players use `/skygrid` and staff administer the mode through `/adminskygrid`.

> Verify destructive, economy-changing, permission-changing, and player-data commands against the installed build and an approved support case before running them.

## Commands

| Command | Permission | Purpose |
| --- | --- | --- |
| `/adminskygrid` | `skygrid.admin.*` | Shows the SkyGrid administration surface on 1MoreBlock. |
| `/bentobox version` | `bentobox.admin.version` | Reports BentoBox and add-on versions. |
| `/bentobox reload` | `bentobox.admin.reload` | Reloads BentoBox and add-ons after reviewed configuration changes. |

## Permissions

| Permission | Purpose | Suggested access |
| --- | --- | --- |
| `skygrid.island.*` | Typical namespace for player island actions. | Player ranks, selectively |
| `skygrid.admin.*` | Typical namespace for mode administration. | Senior staff only |
| `bentobox.admin.*` | BentoBox-wide administration. | Server administrators only |

## Placeholders

| Placeholder | Purpose |
| --- | --- |
| `%skygrid_island_name%` | Typical PlaceholderAPI island-name pattern; verify the exact expansion in the installed build. |
| `%skygrid_island_owner%` | Typical island-owner pattern; verify before publishing it in a menu. |

## Configuration and integrations

- BentoBox owns the island database and protection model; avoid editing game-mode data by hand while the server is running.
- Challenges, Level, Warps, Border, Limits, Biomes, and other add-ons attach to this mode according to their per-world configuration.
- The command roots are `/skygrid` for players and `/adminskygrid` for staff; permission nodes keep the `skygrid` namespace.

## Examples

```text
/adminskygrid
/bentobox version
/bentobox reload
```

## Troubleshooting

- Use `/bentobox version` to confirm that the game mode and required add-ons loaded.
- Check that the affected world is listed for both the game mode and the add-on involved in the report.
- For island ownership problems, collect the player UUID, game mode, island ID, and exact command before changing data.

## Official references

- [BentoBox documentation](https://docs.bentobox.world/en/latest/)
- [SkyGrid source](https://github.com/BentoBoxWorld/SkyGrid)

## Reference Links

- [Player guide](/player-guides/other-server-features/skygrid/)
- [Curated source notes](https://github.com/mrfdev/1MB-Plugins-Docs/tree/main/catalog/other-server-features/skygrid/)
- [Official plugin documentation](https://github.com/BentoBoxWorld/SkyGrid)
