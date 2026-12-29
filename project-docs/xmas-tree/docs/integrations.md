# XMas Tree Integrations

## 1MB Library AutoSell

When `1MB-CMIAPI-AutoSell` is installed, XMas Tree checks its public `RewardDeliveryGuard` in `MANUAL_CLAIM` mode before a player crafts or plants a crystal, feeds or upgrades a tree, dismantles it, collects a present by click or break, or claims a personal milestone. The check applies to the recipient of `/xmastree give` and to players claiming community milestones. The actor's actual server UUID is used, including Bedrock identities; helping someone else's tree checks the helper.

Active AutoSell refuses the action and asks the player to turn it off in `/autosell`. Crystals, ingredients, tree state, presents and claim counters remain unchanged. Pending safety saves also refuse the action; the player retries after saving completes. XMas Tree does not queue a delayed reward or request automatic switching of AutoSell. A blocked dismantle clears its earlier confirmation. During the event, use two fresh breaks after switching AutoSell off.

The integration uses the installed API, without reflection, placeholder parsing, file reads or command dispatch in the action check. Install matching Core and AutoSell builds from the same 1MB Library suite. The maintained compile API is Core `1.0.5 build 918`. The runtime matrix uses matching Core and AutoSell pairs `1.0.4 build 916` and `1.0.5 build 918`. No library classes are bundled. A server without AutoSell continues normally; an installed but disabled, incompatible or failing AutoSell provider blocks these actions and logs a diagnostic until repaired. There is no staff bypass of the item safety guard.

Keep AutoSell off until ground rewards and refund-container contents are collected. This preflight protects the action that creates a reward; it does not intercept later pickups, other players collecting drops, ordinary chest withdrawals, or arbitrary staff-configured commands that reward other recipients. Full-stack client testing remains part of the separate beta checklist.

## PlaceholderAPI

PlaceholderAPI is optional. When installed, XMas Tree registers the `onembxmastree` expansion for holograms, scoreboards, menus, and leaderboard displays.

The reviewed local dependency is PlaceholderAPI `2.12.4-DEV-270`. Synchronous requests read current values. Asynchronous requests read an immutable snapshot refreshed every 20 ticks. See [placeholders.md](placeholders.md) for the complete placeholder table.

## LuckPerms

The extended local checks pair LuckPerms Bukkit `5.5.98` with Library build 916 and `5.5.103` with build 918. Both trigger a Java 27 warning from LuckPerms’ bundled Commodore library while registering Brigadier suggestions. Preserve the warning and review it when updating LuckPerms or the JVM. The checks use isolated data and make no permission changes on an existing installation.

Use LuckPerms or another permissions plugin to assign granular permissions:

- player groups usually receive the default `true` permissions
- staff groups can receive command-specific admin permissions
- full admins can receive `onembxmastree.admin`

Use the claimant's actual server UUID for LuckPerms user rewards. For example, `lp user {uuid} permission set event.elf true` targets the current Java or Floodgate identity. The renderer recognizes `luckperms`, `lp`, `perm`, `perms`, `permission` and `permissions` with `user` or `u`. It converts a matching stored name token or UUID to the verified user ID. A missing, conflicting or unresolved recipient blocks the plan. Group targets and non-user arguments retain their configured meaning. The recorded actor UUID stays fixed during retries. No web profile lookup is used.

## Paper API

The compile target is Paper 26.4.1 BETA build 91 with Java 25 bytecode. The same binary is exercised on builds 90 and 91 with Oracle Java 27. The optional NoSplitLines integration has a separate scope. X-Mas owns its menu tooltip policy and preserves other item components.
