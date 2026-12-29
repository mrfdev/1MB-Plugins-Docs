---
title: "XMas Tree Guide"
description: "Plant, grow, and celebrate upgradeable Christmas trees with presents, streaks, milestones, and preserved legacy event trees."
---

XMas Tree is the 1MoreBlock Christmas tree event plugin. You plant a magical spruce sapling, feed it ingredients, grow it through several stages, and collect presents that appear below the tree during the event.

Returning players can keep preserved trees from previous years where the server data still has them. Winter 2026 also adds a `super_tree` level so old trees can become useful again instead of being left behind.

## Quick Start

If the server says the event is dormant, regular tree/crystal/present gameplay is paused. Your existing trees and items stay in place until staff opens the event.

If your server uses AutoSell, turn it off in `/autosell` before crafting or using crystals, feeding or dismantling trees, opening presents or claiming journal rewards. If AutoSell is on, the action stops and nothing is used or claimed. After switching it off, wait for any safety save and retry. Keep it off until you have collected all drops and refund-container contents.

1. Get a Christmas Crystal from staff, or craft one by placing four diamonds around an emerald in a cross.
2. Place a spruce sapling where you want your tree.
3. Right-click the sapling while holding the Christmas Crystal.
4. Right-click your tree with the ingredients shown in chat.
5. When all ingredients are complete, right-click the tree again to grow it.
6. Check below grown trees for presents and right-click presents to claim rewards.
7. Use `/xmastree journal` and `/xmastree milestones` to track your event progress.

## Commands

| Command | What It Does |
| --- | --- |
| `/xmastree` | Shows the current plugin/event status. |
| `/xmastree help` | Shows the available command list. |
| `/xmastree info` | Shows a short in-game event guide and the canonical docs link. |
| `/xmastree menu` or `/xmastree gui` | Opens the in-game guide menu with crystal, tree, and present instructions, plus event progress links. |
| `/xmastree journal` | Shows your trees, gift totals, streaks, milestone count, and recent tree/milestone history. |
| `/xmastree journal gui` | Opens the journal GUI. |
| `/xmastree milestones` | Shows your personal milestone progress and claim state. |
| `/xmastree milestones claim <key>` | Claims a ready personal milestone reward. |
| `/xmastree community` | Shows community-wide gift milestone progress. |

Most admin commands are hidden behind staff permissions and are documented in the technical command reference.

## Permissions and Rank Requirements

The player-facing commands are available by default unless the server changes permissions:

| Permission | Default | Allows |
| --- | --- | --- |
| `onembxmastree.command.status` | Everyone | `/xmastree` |
| `onembxmastree.command.help` | Everyone | `/xmastree help` |
| `onembxmastree.command.info` | Everyone | `/xmastree info`, `/xmastree menu`, and `/xmastree gui` |
| `onembxmastree.command.journal` | Everyone | `/xmastree journal` and `/xmastree journal gui` |
| `onembxmastree.command.milestones` | Everyone | `/xmastree milestones` |
| `onembxmastree.command.milestones.claim` | Everyone | `/xmastree milestones claim <key>` |
| `onembxmastree.command.community` | Everyone | `/xmastree community` |

If a command does not work for your rank, ask staff whether the event is active and whether that command is enabled for your group.

## Rewards, Costs, Limits, and Cooldowns

Trees cost the ingredients shown in chat. Hold the listed ingredient and right-click the tree to feed it in. If more than one of an ingredient is needed, repeat until the counter is complete.

Use ordinary emeralds for emerald requirements. Christmas Crystals, including recognized old crystals, are protected from being spent as upgrade ingredients. If a crystal from an older event will not plant, hold it in your main hand and ask staff to verify and convert it.

Each account can own a limited number of XMas trees. The default limit is `3`, but server staff can change it.

Presents can appear below grown trees while the event is active. Present rewards come from the server's configured gift pool, so exact rewards may change between years.

Wait for a confirmation after planting, feeding or picking up a present. Stay in the same world and keep the item in your hand. If the action is refused, correct the reason and try again. Make inventory space before claiming crystals. When a message asks for staff review, keep the reward reference and ask staff to verify the result before retrying.

Milestones are one-time claims. You can build progress by opening presents:

- daily gift milestones reward activity on one server-local day
- streak milestones reward opening gifts on consecutive days
- total gift milestones reward event-wide gift openings
- community milestones reward the whole server when enough presents are opened by everyone

During the event, break your tree’s trunk or sapling, then try again within 10 seconds to confirm removal. After the event ends, breaking it can remove it immediately. When refunds are enabled, look for your upgrade materials in a chest or barrel at the tree, in your inventory, or on the ground.

## Important Notes

- Use a spruce sapling for new trees.
- Tree growth needs enough empty space around the tree.
- If you had a tree from a previous year, staff may preserve it and may give you another crystal for the new event.
- Use `/xmastree menu` to review the steps in game.

## Placeholders

Players normally do not type placeholders directly, but the server may use them in holograms, scoreboards, or menus. Examples include:

- `%onembxmastree_event.status%`
- `%onembxmastree_event.ends_in%`
- `%onembxmastree_player.trees%`
- `%onembxmastree_player.gifts_today%`
- `%onembxmastree_player.streak_current%`
- `%onembxmastree_community.gifts_opened%`

## Related Features

XMas Tree can be shown in CMI holograms, scoreboards, PlaceholderAPI-aware menus, and community event displays. Staff may also connect milestone rewards to kits, money, toasts, broadcasts, or extra present spawns.

## Technical Documentation

Technical reference: [README](https://github.com/mrfdev/1MB-Plugins-Docs/blob/main/project-docs/xmas-tree/README.md)

Canonical public docs: [docs.1moreblock.com/custom-server-plugins/xmas-tree/](https://docs.1moreblock.com/custom-server-plugins/xmas-tree/)

## Reference Links

- [Technical overview](https://github.com/mrfdev/1MB-Plugins-Docs/blob/main/project-docs/xmas-tree/README.md)
- [Technical documentation folder](https://github.com/mrfdev/1MB-Plugins-Docs/tree/main/project-docs/xmas-tree/docs/)
