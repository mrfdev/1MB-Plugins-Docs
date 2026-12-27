# Potions

Potions adds a locked admin-only `/_potions` forge for creating custom event potion items. It is meant for owner/staff preparation of kit rewards, event crates, and limited seasonal prizes, not for normal player use.

Generated items are real Paper/Bukkit potion items with custom `PotionEffect` data stored on the item. The plugin also stamps each item with PersistentDataContainer identity so staff can inspect it later and disable the matching configured potion id if a reward needs to be retired.

## Player FAQ

### How do I get these custom potions?

They are supplied through configured events, kits, or staff rewards. `/potions` inspects an item you already have; it is not a player potion shop.

### How can I check what a potion does?

Hold the marked event potion and run `/potions` or `/potions inspect`. The inspection shows its effect, duration, form, stored drink cost, and whether use is blocked.

### Can drinking a potion cost money or XP?

Yes. A marked potion can have a money or EXP-level cost stored when it is created. Check `/potions` before drinking it; owning the bottle does not necessarily mean it is free to use.

### Why is my event potion blocked?

The server can disable particular event potions. If inspection says yours is disabled or unknown, ask staff about that potion’s ID; changing its name does not enable it.

## Commands

```text
/potions
/potions inspect
/potions info
/potions help
/_potions
/_potions status
/_potions list [page]
/_potions give <player> <id> [potion|splash|lingering] [variant] [amount]
/_potions give <id> [potion|splash|lingering] [variant] [amount]
/_potions bundle <player> <collection-id> [potion|splash|lingering] [variant|random] [amount-per-potion]
/_potions bundle <collection-id> [potion|splash|lingering] [variant|random] [amount-per-potion]
/_potions set <id> <field> <value>
/_potions inspect
/_potions inspect <player>
/_potions enable <id>
/_potions disable <id>
/_potions reload
/_potions info
/_potions help
/_potions debug permissions
/_potions debug config
/_potions debug all
```

`/potions` is the player-facing command. It does not open the admin forge and does not require a permission node. When a player holds a Potions event item in either hand, `/potions` shows safe details: potion id, enabled/disabled state, form, effect, duration, stored drink cost, collection metadata, and whether the item is currently blocked. The clickable `[Potions]` prefix runs `/potions` so players can inspect the item behind a success/cost message.

Console usage should include a target player:

```text
_potions give Alex wizard_view_iii potion 1 1
_potions give Alex wizard_view_iii splash 2 4
_potions bundle Alex wizard potion 1 1
_potions bundle Alex wizard splash random 1
_potions set wizard_view_iii duration-minutes 15
_potions set wizard_view_iii money-cost 1500
_potions set wizard_view_iii exp-level-cost 1
_potions inspect Alex
_potions disable wizard_view_iii
_potions enable wizard_view_iii
_potions reload
```

The bare `/_potions` command opens the admin GUI for an authorized player. From direct console it prints status instead. All non-GUI management commands work from direct console without requiring a LuckPerms grant, while players still need the explicit Potions permission nodes for `/_potions`.

Potion style names also work as command aliases. For example, a generated display name such as `Azure Power III` is suggested as `azure_power_iii` and resolves back to the configured PDC id, so `/_potions disable azure_power_iii` disables the matching base potion definition for already-created items.

In game, an authorized admin can use the shorter self-target form:

```text
/_potions give wizard_view_iii lingering 3 1
```

Typing `/_potions` in game opens the forge GUI:

1. Pick normal, splash, or lingering.
2. Pick a category such as Vision, Movement, Mining, Combat, or Survival.
3. Pick a configured potion definition.
4. Pick one of up to 14 generated name/lore variants in a 4/3/4/3 layout.
5. Click Create Potion to add one item to your inventory.

The same GUI also has a Collection Bundles path. It lists configured collections, then lets an admin create one normal, splash, or lingering item for every enabled potion in that collection. This is meant for event sets such as five Wizard potions where each yearly event gives out one collectible item.

The Configure Potions path edits existing definitions in `potions.yml`. An admin can toggle a potion id, cycle particle presets, adjust level, duration, money cost, and EXP level cost with buttons, clear costs, and then create a fresh item from the updated definition. Shift-clicking the adjustment buttons uses larger steps.

Safe scalar edits can be made from console or in game:

```text
/_potions set miner_rush_iii level 4
/_potions set moonwell_gills_ii duration-minutes 15
/_potions set wizard_view_iii particle-preset moon_crystal
/_potions set wizard_view_iii success-message The {title} clears the night around you.
/_potions set wizard_view_iii collection-type Wizard
```

Supported fields are `level`, `duration-seconds`, `duration-minutes`, `money-cost`, `exp-level-cost`, `particle-preset`, `success-message`, `success-sound`, `collection-enabled`, `collection-id`, `collection-type`, `collection-index`, and `collection-size`.

`/_potions set` and the GUI configuration buttons update the definition in `potions.yml`; they do not rewrite already-created items. New items snapshot their display lore, effect level/duration, and drink cost into the item. Existing items keep their generated lore and stored cost, but disabling a potion id still blocks matching marked items while Potions is installed.

## Permissions

```text
onembcmi.potions.admin
onembcmi.potions.give
onembcmi.potions.bundle
onembcmi.potions.set
onembcmi.potions.toggle
onembcmi.potions.inspect
onembcmi.potions.reload
onembcmi.potions.debug
```

`onembcmi.potions.admin` defaults to `false` in `plugin.yml`. Grant it explicitly through LuckPerms to trusted owner-level staff. Operator status alone does not receive this permission from this plugin's defaults. Direct console is allowed to run the non-GUI management commands.

Potions uses the shared feature-prefix system with visible prefix name `Potions`. The default symbol is `⚗` from `plugins/1MB-CMIAPI/CMIAPILIB/config.yml` under `locale.prefix-unicodes.potions`.
