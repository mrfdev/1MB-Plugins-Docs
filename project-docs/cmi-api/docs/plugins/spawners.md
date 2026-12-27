# Spawners

Spawners adds a player-facing `/spawners` shop GUI for buying CMI-managed mob spawners. It discovers supported spawner entity types from the Paper API at runtime, filters the configured lists to what the current server can actually create, and gates every purchase behind the matching CMI permission such as `cmi.placespawner.rabbit`.

The plugin is designed as a safer replacement for loose command shops: players browse categories in a hardened inventory GUI, see which spawners their group has unlocked, pay through the Vault economy provider backed by CMI money, and receive one trusted Paper spawner item at a time.

## Player Flow

Players run:

```text
/spawners
```

The main GUI shows:

- a friendly spawner category selector for farm and companion mob tiers
- an angry spawner category that is browsable but disabled by default
- a restricted spawner category that only appears for staff with the configured restricted permission
- an event spawner category for Valentines, Summer, Halloween, and Christmas selections
- an event progress page showing which yearly event spawners the player has bought and which stock remains
- a sell-to-server section, disabled by default
- a special Silk Touch V pickaxe button, disabled until the exact item details are finalized
- a book that runs the configured CMI ctext guide command
- the player head in the bottom-left with LuckPerms group, CMI/Vault balance, and unlocked friendly count
- an admin-only index button for staff with `onembcmi.spawners.gui`
- a bottom-right button that returns to `/menu`

Subpages use the same light-blue glass border and return to the previous Spawners page instead of immediately opening `/menu`.

Friendly spawners are split by configured tier. The default pages are Global, Member, Builder, and Rogue, and any future configured tier such as Patron gets its own paginated page automatically. The GUI title includes the tier name and page number so players can tell where they are.

Shop entries use matching spawn egg icons when Paper exposes a spawn egg material for that entity type. Entries that are currently buyable for the player receive a hidden-enchant glint; locked, disabled, sold-out, or yearly-limit-reached entries stay visible without the glint.

## Player FAQ

### How do I buy a spawner?

Open `/spawners`, choose a category, and read the entry’s price and requirements. Available entries glint. Review the purchase confirmation and leave inventory space for the spawner.

### Why is a spawner visible but unavailable?

It may need an unlocked tier or placement permission, be disabled, be sold out, or have reached your event purchase limit. Hover the entry for its current reason.

### Can I buy the same event spawner again?

Event spawners can have annual per-player limits and shared stock limits. `/spawners progress` shows your yearly event purchases; a new opportunity still depends on the event being available and stocked.

### Can I sell a spawner back through this shop?

Only if staff have enabled the sell section. It is disabled by default, so purchasing a spawner does not guarantee a buyback option.

## Commands

```text
/spawners
/spawners info
/spawners help
/spawners progress
/spawners reload
/spawners admin reload
/spawners admin give <player> <type> [amount]
/spawners admin gui
/spawners admin disable <type>
/spawners admin enable <type>
/spawners admin setprice <type> <amount>
/spawners admin resetprice <type>
/spawners admin price <base-friendly|angry|restricted|event|sell|pickaxe> <amount>
/spawners admin move <type> <friendly|angry|restricted|event> [tier/event]
/spawners admin tier list
/spawners admin tier create <id> <group> [name] [multiplier]
/spawners admin tier addgroup <tier> <group>
/spawners admin tier removegroup <tier> <group>
/spawners admin tier setmultiplier <tier> <multiplier>
/spawners admin tier setname <tier> <display_name>
/spawners admin setupcommands
/spawners debug item
/spawners debug discovered
/spawners debug all
```

Examples:

```text
/spawners
/spawners progress
/spawners admin gui
/spawners admin setupcommands
/spawners admin give Alex rabbit 1
/spawners admin give Alex cow 4
/spawners admin disable cow
/spawners admin enable cow
/spawners admin setprice rabbit 400000
/spawners admin resetprice rabbit
/spawners admin price angry 750000
/spawners admin move frog friendly builder
/spawners admin move blaze angry
/spawners admin move bee event summer
/spawners admin tier create veteran 1mb_veteran Veteran 1.95
/spawners admin tier addgroup veteran 1mb_ancient
/spawners debug item
/spawners debug discovered
```

Console can use non-GUI admin commands. Players use `/spawners` in game to open the shop, and `/spawners progress` to view yearly event collection progress. Admins with `onembcmi.spawners.gui` can also shift-click a spawner inside the shop GUI to open that spawner's editor instead of buying it.

## Pricing

Default pricing follows the requested progression:

| Category | Default price |
| --- | ---: |
| Global friendly spawners | $350,000 |
| Member friendly tier | 20% higher |
| Builder friendly tier | 44% higher |
| Rogue friendly tier | 73% higher |
| Angry spawners | $750,000 |
| Restricted spawners | $1,000,000 |
| Event spawners | $750,000 |
| Sell-to-server buyback | $150,000 |

The sell section is built but disabled by default. When enabled, it sells one spawner from the player's main hand at a time.

Admins can set one-off prices with `/spawners admin setprice <type> <amount>` or from the spawner editor GUI. These overrides are written under `spawners.price-overrides.<type>` and apply wherever that spawner appears. `/spawners admin resetprice <type>` removes the override and returns the spawner to its category or tier price.

## Default Friendly Tiers

The default config starts with common friendly mobs and gradually unlocks rarer or more decorative mobs:

| Tier | Groups | Spawners |
| --- | --- | --- |
| Global | `default`, `1mb_player` | chicken, cow, pig, sheep |
| Member | `1mb_member`, `1mb_boosted` | rabbit, bee, turtle, cat, wolf, fox, horse, llama |
| Builder | `1mb_builder` | goat, frog, axolotl, camel, donkey, mule, ocelot, parrot, panda, mooshroom |
| Rogue | `1mb_rogue` | sniffer, armadillo, allay, villager, wandering trader, snow golem |

The GUI still checks the actual permission on the player. If a group inherits lower-tier permissions through LuckPerms, the shop naturally follows that inheritance. The exported setup commands are cumulative so a test server can be configured even if inheritance is not already present.

The tier selector is driven by `spawners.friendly.tier-order`. Adding another tier in config or with `/spawners admin tier create <id> <group> [name] [multiplier]` makes it appear as a separate friendly page without needing code changes. This is meant for future LuckPerms groups such as `1mb_veteran`, `1mb_epic`, or `1mb_ancient`; move spawner ids into the new tier with the admin editor or `/spawners admin move <type> friendly <tier>`.

Paper exposes some unusual spawnable entity ids that should not become player shop stock. Spawners hard-filters configured `spawners.blocked-entity-ids` everywhere, including player pages, event pages, and admin give tab suggestions. The default blocklist includes utility/projectile/display entities such as armor stands, mannequins, lightning-like or non-mob entries, minecarts, item frames, display entities, fireballs, arrows, and end crystals.

Hostile or risky mobs can be listed under the angry category, which is browsable but disabled by default. Boss or extreme-risk ids such as wither, ender dragon, warden, and giant live in `spawners.restricted.entities` instead. Restricted spawners only appear in game for senders with `onembcmi.spawners.restricted` or the configured restricted permission, and buying remains controlled separately by `spawners.restricted.enabled`.

## Event Spawners

The event section is meant for seasonal spawner sales:

```text
valentines
summer
halloween
christmas
```

Each event can be enabled or disabled independently. Event spawners track purchases per player and calendar year, so a configured event spawner can be limited to one buy per year.

Data is stored under:

```text
plugins/1MB-CMIAPI/Spawners/players/<uuid>.yml
plugins/1MB-CMIAPI/Spawners/stock.yml
```

`stock.yml` tracks per-year event totals and per-spawner totals when stock caps are enabled. Use `events.<event>.global-stock-per-year` for a whole seasonal pool and `events.<event>.per-spawner-stock-per-year` for each spawner type in that event. Set either value to `-1` for unlimited stock.

If the plugin is uninstalled, already-created spawner items remain normal Paper spawner items with their stored creature type. Annual purchase limits, stock caps, Discord logs, and shop disable switches require the plugin to be installed.

## Permissions

```text
onembcmi.spawners.use
onembcmi.spawners.progress
onembcmi.spawners.buy
onembcmi.spawners.pickaxe
onembcmi.spawners.sell
onembcmi.spawners.admin
onembcmi.spawners.reload
onembcmi.spawners.give
onembcmi.spawners.gui
onembcmi.spawners.setup
onembcmi.spawners.debug
onembcmi.spawners.restricted
```

`onembcmi.spawners.use`, `onembcmi.spawners.progress`, `onembcmi.spawners.buy`, `onembcmi.spawners.pickaxe`, and `onembcmi.spawners.sell` default to true. Admin permissions default to false, including the admin parent, so staff access should be granted explicitly through LuckPerms.

`onembcmi.spawners.restricted` also defaults to false and is intentionally separate from the admin parent. Grant it only to owner-level staff who should browse or admin-give restricted boss/extreme-risk spawner types.

The actual spawner unlocks are not `onembcmi` permissions. They are CMI permissions:

```text
cmi.placespawner.rabbit
cmi.dropspawner.rabbit
```
