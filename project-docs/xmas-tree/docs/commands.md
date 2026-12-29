# XMas Tree Commands

## Player Commands

| Command | Permission | Description |
| --- | --- | --- |
| `/xmastree` | `onembxmastree.command.status` | Shows plugin version, event status, auto-end, refund status, tree count, and owner count. |
| `/xmastree help` | `onembxmastree.command.help` | Shows the command list. |
| `/xmastree info` | `onembxmastree.command.info` | Shows a short player guide and the canonical docs link. |
| `/xmastree menu` or `/xmastree gui` | `onembxmastree.command.info` | Opens the player guide menu with planting, growth, presents, and event progress. |
| `/xmastree journal [player]` | `onembxmastree.command.journal` | Shows tree count, highest tree level, gift totals, streaks, claimable milestones, tree history, and claimed milestone history. Viewing another player requires `onembxmastree.tree.override`. |
| `/xmastree journal gui [player]` | `onembxmastree.command.journal` | Opens the journal GUI for yourself or, with override permission, another player. |
| `/xmastree milestones [player]` | `onembxmastree.command.milestones` | Shows personal milestone progress and claim state. Viewing another player requires `onembxmastree.tree.override`. |
| `/xmastree milestones claim <key>` | `onembxmastree.command.milestones` and `onembxmastree.command.milestones.claim` | Claims a ready personal milestone reward for yourself. |
| `/xmastree community` | `onembxmastree.command.community` | Shows server-wide community milestone progress. |

## Gift Management

| Command | Permission | Description |
| --- | --- | --- |
| `/xmastree gifts` | `onembxmastree.command.gifts` | Spawns presents under loaded XMas trees. During dormant preparation, only trees in the allowed player’s private world are included. |
| `/xmastree gifts spawn` | `onembxmastree.command.gifts` | Explicit form of `/xmastree gifts`. |
| `/xmastree gifts gui [page]` | `onembxmastree.command.gifts` | Opens the paginated 1MB-styled gift manager. Gift cards open a weight editor and a separate explicit removal confirmation screen. |
| `/xmastree gifts list [page]` | `onembxmastree.command.gifts` | Lists configured gift rewards by index, weight, and roll chance. |
| `/xmastree gifts roll` | `onembxmastree.command.gifts` | Previews one weighted random gift roll without giving it to anyone. |
| `/xmastree gifts remove <index>` | `onembxmastree.command.gifts` | Removes a configured gift reward by list index. |
| `/xmastree gifts weight <index> <weight>` | `onembxmastree.command.gifts` | Sets a positive whole-number roll weight for a gift reward. |
| `/xmastree gifts addhand` | `onembxmastree.command.addhand` | Adds the held item to the gift pool and saves it to `config.yml`. |
| `/xmastree addhand` | `onembxmastree.command.addhand` | Short form for `/xmastree gifts addhand`. |

The GUI uses a light-blue outer border, a player-head card in the bottom-left corner, and the shared 1MB footer layout. All inventory clicks and drags are blocked except exact left-click actions registered by the active session. A weight edit or removal is rejected if the gift pool changed after the screen opened. Removal requires a separate confirmation screen, and a failed config save does not alter the live gift pool. The Add Held Item button is shown only to staff who also have `onembxmastree.command.addhand`; it copies the exact main-hand item without consuming it.

If gift-manager permission is revoked while an accepted edit is saving, that edit still completes, and its current menu closes when completion arrives. Restoring permission allows a fresh usable session. A late completion cannot replace or close another inventory opened in the meantime.

While a gift save is pending, `/xmastree reload`, `/xmastree debug toggle ...` and `/xmastree end` return a busy message; retry after the save completes. Automatic event end retries on a later update tick. These paths never wait for the background gift writer. Existing presents remain intact when the configured reward pool is empty or entirely invalid, including when players try to break them; they can be collected after the pool is repaired.
