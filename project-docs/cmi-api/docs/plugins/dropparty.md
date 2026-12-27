# DropParty

## Purpose

DropParty runs timed events in a dedicated world where sulfur geysers launch approved survival loot around the arena. Players keep moving between vents, collect what they can, and claim their finds after returning to their usual game mode.

The story is the Emberwell: deep pressure below the island carries forgotten supplies through sulfur vents. Players keep the unstable vents moving by running around the arena, then return to their normal game world to claim what the Emberwell recovered.

The jar installs in dormant mode with `enabled: false`. Paper still shows it green in `/plugins`, while `/dropparty debug enable true` activates the complete feature after staff have reviewed the world, party definitions, vents, loot pools, and permissions.

## How Players Use It

Available features include:

### Player Experience

- A light-blue `/dropparty` schedule GUI with active-party glint and detail pages for story, timing, loot, rules, and travel.
- CMI-backed travel to the active DropParty arena.
- Natural sulfur-geyser effects and special item eruptions.
- Movement-based participation that prevents idling directly over one vent.
- A personal event collection that lets every game mode participate; `/dropparty claim` moves the finds after leaving the party world, while items that do not fit remain stored.
- Personal totals, unique geysers, parties joined, fastest pickup, and top-collector boards.
- Short, staff-thrown mini DropParties during other events.

The main GUI uses the shared hardened GUI service. The bottom-left head shows the viewer's stored collection and stats, the center controls provide navigation/help, the compass returns to `/menu`, and the bottom-right barrier closes the inventory.

## Player FAQ

### How do I join a DropParty?

Open `/dropparty` for the schedule and event details. When a party is active, use its travel option to reach the arena. The feature may remain closed until staff enable a reviewed event.

### Why can I not pick up loot while standing at a vent?

Collection requires enough recent movement inside the arena, an eligible game mode, and join access. Move between vents; idling over one geyser does not qualify.

### Where does the loot I collect go?

It is saved in your personal DropParty collection. Leave the party world and run `/dropparty claim` to move it into your normal inventory. Items that do not fit remain stored.

### Why is my claim blocked?

Item claims require AutoSell off and a permitted claim location. Follow the message. If it reports an unresolved previous delivery, ask staff to inspect it before another attempt.

## Commands

```text
/dropparty
/dropparty menu [page]
/dropparty status
/dropparty claim
/dropparty stats
/dropparty top [page]
/dropparty info
/dropparty help
```

## Event Behavior

A full DropParty has three runtime phases:

1. `idle`: no party is running.
2. `countdown`: a scheduled or manual party is announced and shown through titles and a boss bar.
3. `active`: valid loaded geysers erupt until the configured duration ends.

Manual countdowns are intentionally limited to `0`, `15`, `30`, or `60` minutes. A definition may omit `scheduled-at` and remain a reusable staff-triggered party. Scheduled definitions can begin automatically when `schedule.auto-start` is true.

An active vent still has to match the configured structure. Saving coordinates alone is not sufficient. Unloaded chunks are skipped; DropParty never loads or generates terrain just to validate or erupt a vent.

Default recognized structure:

- vent block: `MAGMA_BLOCK`
- base directly below: `BEDROCK`
- nearby marker within the configured radius: `SULFUR`
- nearby fluid within the configured radius: `WATER`

These material names are config-driven. A practical build can place bedrock below a magma vent, then use the new sulfur and water blocks as visible parts of the geyser.

## Mini DropParty

Give a staff member a throwable flare:

```text
/dropparty admin mini give
/dropparty admin mini give <player> [seconds] [pool]
```

Right-click launches a marked snowball. Its landing point becomes a temporary virtual vent:

- no blocks are placed, broken, replaced, or ignited
- the world does not have to be the dedicated DropParty world
- particles, sounds, and approved loot spawn inside the configured radius
- the same PDC identity, anti-idle checks, durable vault, claim safety, and item lifetime apply
- duration is bounded from 15 through 300 seconds

The default is a 60-second mini party using the `standard` pool.

## Permissions

Player nodes default true:

```text
onembcmi.dropparty.use
onembcmi.dropparty.join
onembcmi.dropparty.claim
onembcmi.dropparty.stats
```

Staff nodes default false:

```text
onembcmi.dropparty.admin
onembcmi.dropparty.admin.menu
onembcmi.dropparty.admin.edit
onembcmi.dropparty.admin.start
onembcmi.dropparty.admin.geyser
onembcmi.dropparty.admin.loot
onembcmi.dropparty.admin.mini
onembcmi.dropparty.admin.recovery
onembcmi.dropparty.admin.reload
onembcmi.dropparty.admin.debug
```

The parent grants all children. Direct console is trusted for non-GUI staff commands.

## Placeholders

```text
%onembcmi_dropparty_active%
%onembcmi_dropparty_name%
%onembcmi_dropparty_time_left%
%onembcmi_dropparty_collected%
%onembcmi_dropparty_vault_items%
```

Offline player-specific values return `0`; vault/stat caches are populated for online players.
