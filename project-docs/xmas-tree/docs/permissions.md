# XMas Tree Permissions

Dormant mode adds an explicit UUID allowlist **in addition to** these permissions. OP/admin does not bypass `core.dormant.owner-uuids`. `/xmastree prep` uses `onembxmastree.command.test`; private gameplay also requires an allowlisted world without unlisted players present. Console can configure and inspect. See [setup](installation.md#dormant-owner-preparation).

Reward reconciliation requires the actual server console, data access and dormant mode off. No player grant or OP status unlocks this operation. Use `lp user <actual-server-uuid>` for individual grants. Resolve the UUID from trusted server records and never substitute a player name, nickname or manufactured ID.

All current permissions use the `onembxmastree` namespace.

| Permission | Default | Description |
| --- | --- | --- |
| `onembxmastree.admin` | `op` | Umbrella permission for all XMas Tree commands and override actions. |
| `onembxmastree.command.status` | `true` | Allows viewing `/xmastree` status output. |
| `onembxmastree.command.help` | `true` | Allows viewing `/xmastree help`. |
| `onembxmastree.command.info` | `true` | Allows `/xmastree info`, `/xmastree menu`, and `/xmastree gui`. |
| `onembxmastree.command.give` | `op` | Allows `/xmastree give <player>`. |
| `onembxmastree.command.gifts` | `op` | Allows `/xmastree gifts`, including GUI, list, roll, remove, weight, and spawn actions. |
| `onembxmastree.command.addhand` | `op` | Allows `/xmastree gifts addhand` and `/xmastree addhand`. |
| `onembxmastree.command.reload` | `op` | Allows `/xmastree reload`. |
| `onembxmastree.command.inspect` | `op` | Allows `/xmastree inspect`. |
| `onembxmastree.command.test` | `op` | Allows `/xmastree test`, `/xmastree prep`, and reward previews. The previews also require the base milestones or community permission. |
| `onembxmastree.command.data` | `op` | Allows data backups, validation, reports, world migration, and legacy present and crystal conversion. |
| `onembxmastree.command.migrate-legacy.crystal` | `false` | Allows dry-run and apply for legacy crystals. Grant to staff who can verify the source items. |
| `onembxmastree.command.smoke` | `op` | Allows `/xmastree smoke`. |
| `onembxmastree.command.journal` | `true` | Allows `/xmastree journal` and `/xmastree journal gui`. |
| `onembxmastree.command.milestones` | `true` | Allows `/xmastree milestones`. |
| `onembxmastree.command.milestones.claim` | `true` | Allows `/xmastree milestones claim <key>` together with `onembxmastree.command.milestones`. |
| `onembxmastree.command.community` | `true` | Allows `/xmastree community`. |
| `onembxmastree.command.community.claim` | `op` | Allows `/xmastree community claim <key> confirm` together with `onembxmastree.command.community`. |
| `onembxmastree.command.debug` | `op` | Allows `/xmastree debug [section\|page]`. |
| `onembxmastree.command.debug.toggle` | `op` | Allows `/xmastree debug toggle <key> true\|false`. |
| `onembxmastree.command.end` | `op` | Allows `/xmastree end`. |
| `onembxmastree.tree.override` | `op` | Allows viewing and managing other players' trees where supported. |

## Migration Note

The old legacy `xmas.admin` permission is not the active admin permission for this fork. Use `onembxmastree.admin` and the granular `onembxmastree.command.*` permissions for the 2026 event.
