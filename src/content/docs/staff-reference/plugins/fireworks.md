---
title: "Fireworks Administration"
description: "Staff guide to Fireworks commands and permissions."
---

Fireworks is an independently authored, staff-managed catalogue and creator for cosmetic celebration items. Players activate the items they receive without a command or permission. Administration uses `/_fireworks`; normal players have no command surface, shop, editor, or permission requirement for use.

## Commands and permissions

All commands and suggestions require `onembcmi.fireworks.admin` in game. It defaults to false, including for operators, and grants the narrower child permissions below unless explicitly denied. Direct console can manage the feature; RCON is not a supported administrative source. GUI creation, editing, and preview require an in-game administrator.

| Command | Child permission | Purpose |
| --- | --- | --- |
| `/_fireworks gui` | `gui` | Browse the catalogue or resume a retained preview draft. |
| `/_fireworks list [page]` | `admin` | List IDs, revisions, and activation status, including retired records. |
| `/_fireworks give <player> <id> <amount> [receipt-uuid]` | `give` | Deliver 1–64 items, subject to the configured delivery maximum. |
| `/_fireworks inspect [player]` | `inspect` | Inspect the recipient's main-hand item and its stored identity keys. |
| `/_fireworks create` | `edit` | Start a new guided design. |
| `/_fireworks edit <id>` | `edit` | Draft the next revision of an existing design. |
| `/_fireworks enable <id>` | `toggle` | Allow all retained revisions of an ID to activate. |
| `/_fireworks disable <id>` | `toggle` | Make existing items inert without deleting them. |
| `/_fireworks retire <id>` | `toggle` | Permanently retire an ID; it cannot be enabled or reused. |
| `/_fireworks preview <id>` | `preview` | Preview a saved design without consuming an item. |
| `/_fireworks stop` | `stop` | Clean up active shows and pause activation. |
| `/_fireworks resume` | `stop` | Resume activation, still subject to all protection and limits. |
| `/_fireworks reload` | `reload` | Reload settings and catalogue with activation blocked during validation. |
| `/_fireworks info\|help\|admin\|status` | `admin` | Standard staff information and administration. |
| `/_fireworks debug [status\|config\|permissions\|commands\|all]` | `debug` | Diagnostics and the Shared Library debug surface. |
| `/_fireworks debug enable <true\|false>` | `debug` and shared lifecycle permission | Activate or make the feature dormant while its Paper plugin remains loaded. |

Child permissions are prefixed with `onembcmi.fireworks.`. Grant the feature admin permission to an intended staff group using the server's existing permissions workflow. Any player-targeted LuckPerms operation must use that player's authoritative server UUID.

Give recipients must be online and resolve through trusted local player identity records. Real names, including Floodgate prefixes, and authoritative UUIDs are accepted by the shared resolver. The GUI gives items to the administrator; the command also targets other online players. Grants require enough room for the entire amount and never drop overflow. Each grant has a durable receipt. Reuse the same receipt when checking a retry; uncertain inventory mutations require manual receipt and inventory review, with no automatic replay.

`commands.root` selects an additional root on restart, without changing item identity. The permission-locked `/_fireworks` root remains a recovery route. A conflicting or invalid root is rejected. Example values omit the slash.

## Guided creator

The catalogue is paginated. Selecting an entry opens inspection, edit, preview, enable/disable, and give controls. Publishing, previewing, and giving are separate actions.

1. Choose a trigger: firework rocket, brewing stand, blaze rod, amethyst shard, paper, or firework star.
2. Add up to twelve effect stages. Each stage has its own start time, interval, repetition count, pattern, particle, palette, height, spread, and sound.
3. Choose a total show duration of 15–30 seconds. Every stage must finish inside it.
4. Enter a display name through the scoped chat prompt. MiniMessage colours are supported. Input expires after 60 seconds; `cancel` returns to the draft.
5. Choose a stable lowercase ID for a new design, then review and save.

Patterns include fountain, burst, rocket, ring, and spiral. Particle choices include firework sparks, end rods, happy-villager particles, electric sparks, soul flames, and coloured dust. Rocket stages support the game's firework shapes, primary and fade palettes, trail, and flicker. Nine palette choices include single colours and coordinated multicolour combinations. Sounds are chosen from a bounded list rather than arbitrary keys.

Numeric choices are deliberately bounded. A rejected edit leaves the entire draft unchanged. For example, increasing an interval may require reducing the repetition count first. The review page shows the cumulative explicit particle upper bound per viewer, including rocket ascent. Native stages show that calculated budget instead of offering particle/density controls that do not change native effects. Rocket stages must leave enough time for their final flight and detonation before the show ends. Previews obey normal location checks, capacity, rendering limits, and cooldowns.

The designer uses the Shared Library GUI's owner/session inventory holder and input guard. Shift-click, drag, double-click, hotbar/offhand swap, drop, creative slot manipulation, and stale queued actions do not take or activate its display items. Every action rechecks permissions and the current draft; saving checks the catalogue revision again.

Ordinary close, quit, world change, or feature shutdown discards unsaved drafts. A preview intentionally retains its draft for reopening through the GUI command. Drafts expire after ten minutes of inactivity. Chat input and draft state are cleared during shutdown.

## Items, revisions, and activation

Native items carry a versioned, namespaced identity pointing to a catalogue ID and immutable revision. Display names and lore do not grant authority. Editing creates a new revision for newly issued items; old items retain their published effect. Disabled and retired IDs block every retained revision. The initial catalogue has `golden_fountain`, `starlight_rockets`, and `garden_celebration`, all independently authored examples.

The catalogue retains at most 256 IDs and 32 revisions per ID. Retirement preserves the record and prevents reuse. It does not erase player items or offer an automatic exchange.

To activate, hold an eligible item in either hand and right-click the top of a solid, noninteractive block in an approved location. The deferred action rechecks the player, exact hand stack, definition status, protection, cooldown, and capacity before consuming **one item**, including in creative mode. Adventure and spectator activation is rejected. A brewing stand fountain uses a temporary display entity, without placing a usable brewing inventory or producing block drops.

Marked items are guarded against accidental vanilla placement and use through dispensers, crossbows, elytra boosting, crafting, anvils, grindstones, smithing, and relevant inventory processing paths. Native items and validated adopted legacy mappings keep these guards while the feature is dormant, without a rendering task or catalogue read. Ordinary unmarked items retain ordinary gameplay. Item copies remaining after consumption keep their complete original metadata.

Paper's crossbow-load event does not identify the selected ammunition, so loading a crossbow is refused while any managed firework rocket is in the player's inventory. Move special rockets into storage before loading a crossbow with ordinary ammunition.

A denied activation leaves the item intact. A show that has already begun is a consumed cosmetic action: disconnect, death, a world change, unload, shutdown, or crash can end it without replay or an automatic item refund. Cooldowns survive reconnects in the same runtime; they do not persist through a server restart.
