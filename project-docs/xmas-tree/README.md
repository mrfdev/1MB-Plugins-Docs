# 1MB X-Mas Tree

## Features

- Dormant out-of-season mode, enabled by default, with explicit owner UUIDs and private test worlds. Public gameplay freezes while owners configure and test privately.
- Magic Christmas Crystal item for planting event trees.
- Upgradeable spruce tree levels with configurable material requirements.
- Random present spawning under grown trees.
- Configurable present head skins using Mojang texture URLs.
- Configurable gift table using modern material names or saved exact items.
- Safe in-game gift manager with the 1MB light-blue border, player-head corner card, paginated gift list, weight editor, explicit removal confirmation, and `/menu` footer action.
- X-Mas guide, journal and gift manager tooltips keep the line breaks authored in each menu.
- MiniMessage support for locale strings, crystal display text, and plugin messages.
- Existing `plugins/X-Mas/trees.yml` data remains the event data source.
- Optional resource refunds when a tree is destroyed or cleaned up after the event.
- Configurable per-stage particles, including the snowball item effect and legacy particle aliases.
- `/xmastree debug` sections for `status`, `commands`, `permissions`, `placeholders`, `config`, and `diagnostics`, plus live global boolean toggles.
- `/xmastree smoke` staff sanity checks for post-build and post-reload testing.
- Single primary `/xmastree` command; `/xmas` is no longer registered by this plugin.
- Optional PlaceholderAPI placeholders for CMI holograms, ajLeaderboards, scoreboards, and menus.
- Legacy `trees.yml` world-name alias support for renamed destination worlds.
- Comment-preserving `config.yml` syncing that keeps admin values while safely adding missing defaults and missing template comments.
- Present heads are tagged with plugin PDC data, so gift handling no longer depends on deprecated skull profile reads.
- Present head textures use Paper's typed `Bukkit.createProfile` and `ResolvableProfile` APIs without reflection.
- Generated build metadata keeps status/debug output aligned with the Gradle release version, Paper target, API coordinate, Java target, and jar name.

## Permissions

| Permission | Default | Description |
| --- | --- | --- |
| `onembxmastree.admin` | `op` | Umbrella permission for all XMas Tree commands and override actions. |
| `onembxmastree.command.status` | `true` | Allows viewing `/xmastree` status output. |
| `onembxmastree.command.help` | `true` | Allows viewing `/xmastree help`. |
| `onembxmastree.command.info` | `true` | Allows viewing `/xmastree info`. |
| `onembxmastree.command.give` | `op` | Allows `/xmastree give <player>`. |
| `onembxmastree.command.gifts` | `op` | Allows `/xmastree gifts`, including GUI, list, roll, remove, weight, and spawn actions. |
| `onembxmastree.command.addhand` | `op` | Allows `/xmastree gifts addhand` and `/xmastree addhand`. |
| `onembxmastree.command.reload` | `op` | Allows `/xmastree reload`. |
| `onembxmastree.command.inspect` | `op` | Allows `/xmastree inspect`. |
| `onembxmastree.command.test` | `op` | Allows `/xmastree test sound`, `/xmastree test particle`, and `/xmastree test refund`. |
| `onembxmastree.command.data` | `op` | Allows data backups, validation, reports, world migration and staff-approved legacy item conversion. |
| `onembxmastree.command.smoke` | `op` | Allows `/xmastree smoke`. |
| `onembxmastree.command.journal` | `true` | Allows `/xmastree journal` and `/xmastree journal gui`. |
| `onembxmastree.command.milestones` | `true` | Allows `/xmastree milestones`. |
| `onembxmastree.command.milestones.claim` | `true` | Allows `/xmastree milestones claim <key>`. |
| `onembxmastree.command.community` | `true` | Allows `/xmastree community`. |
| `onembxmastree.command.community.claim` | `op` | Allows `/xmastree community claim <key> confirm`. |
| `onembxmastree.command.debug` | `op` | Allows `/xmastree debug [section\|page]`. |
| `onembxmastree.command.debug.toggle` | `op` | Allows `/xmastree debug toggle <key> true\|false`. |
| `onembxmastree.command.end` | `op` | Allows `/xmastree end`. |
| `onembxmastree.tree.override` | `op` | Allows managing other players' trees. |

## Player flow

Players can receive a Christmas Crystal from an admin, or craft one with diamonds around an emerald in a cross shape. Right-click a spruce sapling with the crystal to create a magic tree.

After planting, players right-click the tree with the configured level-up materials. The requirement header is short in chat and includes a hover hint that explains the ingredients must be fed into the tree by right-clicking while holding them. When all requirements for a level are complete, right-click the tree again to grow it. The 2026 fork adds a fifth hardcoded `super_tree` stage after `magic_tree`, giving returning players a new upgrade target without invalidating their preserved legacy trees. Presents spawn around grown trees while the event is enabled.

Opening presents records event progress in `progress.yml`. Players can use `/xmastree journal`, `/xmastree journal gui`, and `/xmastree milestones` to see daily gift claims, total gift claims, streaks, ready milestone rewards, recent tree history, and claimed milestone history. Community progress is visible with `/xmastree community`; staff can preview community milestone rewards with `/xmastree community test <key>` and claim ready community milestones with `/xmastree community claim <key> confirm`.

Configure personal and community milestone rewards under `xmas.milestones.*.<key>.reward-commands`. The plugin checks each remaining plan before delivery. A self-targeted `xmastree give` checks inventory capacity. A built-in `xmastree gifts` step requires an actual placed present. External commands run from the console and pause for [staff verification](docs/installation.md#transaction-recovery) at each step. A leading slash is optional.

| Token | Meaning |
| --- | --- |
| `{player}`, `{claimer}` | Player name or community claimant name |
| `{uuid}` | Actual server UUID of the claiming player, including Floodgate identities |
| `{milestone}`, `{display_name}` | Milestone key and label |
| `{target}`, `{progress}` | Configured target and recorded progress |

LuckPerms user rewards always require a verified player UUID. Keep group targets and other providers' required arguments intact. The following example would need a separate delivery check after each external step.

```yaml
reward-commands:
 - cmi kit christmas {player}
 - cmi money give {player} 250
 - cmi toast {player} -t:task -icon:EMERALD {display_name} complete!
 - cmi broadcast ! <gold>{display_name}</gold> reached: {progress}/{target}
```

The bundled community milestones are:

- `gifts_100`: 100 community gift opens, runs `/xmastree gifts` once.
- `gifts_250`: 250 community gift opens, runs `/xmastree gifts` twice.
- `gifts_500`: 500 community gift opens, runs `/xmastree gifts` three times.

Tree and present actions first reserve a site. The plugin writes immutable snapshots on an ordered worker and keeps uncertain sites locked in `pending-actions/`. Milestone steps have a separate ledger in `progress.yml`. Use `/xmastree data backup all` for paired tree and progress snapshots. The [operator guide](docs/installation.md#transaction-recovery) covers console review, matched rollback and the additional data a full backup needs.

If `core.holiday-ends.resource-back` is enabled, confirmed tree destruction returns the upgrade materials that were actually spent on the tree. The plugin tries to place a chest first, then a barrel, then the player's inventory, and finally drops any overflow at the tree location.

Ingredient accept sounds can be tuned live in `config.yml` under `core.sounds.grow`. Use `0.0` for silent, `0.1` for quiet, `0.5` for half volume, and `1.0` for full volume. `/xmastree reload` applies the new values without a server restart.

Admins can preview those sound values with `/xmastree test sound first` and `/xmastree test sound repeat`. Particle configuration can be previewed with `/xmastree test particle sapling`, `/xmastree test particle small_tree`, `/xmastree test particle tree`, `/xmastree test particle magic_tree`, or `/xmastree test particle super_tree`. Refund delivery can be safely reviewed with `/xmastree test refund`, `/xmastree test refund nearest <player>`, or `/xmastree test refund <tree-uuid>` without changing the tree or giving any items. Tree support checks should use `/xmastree inspect`, which reports owner, UUID, world/chunk state, progression, remaining requirements, refund preview, present timers, and nearby present state.
