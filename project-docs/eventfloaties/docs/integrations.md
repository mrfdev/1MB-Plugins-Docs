# Summer Floaties Integrations

## Paper

The plugin targets Paper 26.4.1 at runtime. Build `048` pins Paper 26.4.1 build 91 (BETA) and uses the Paper/Bukkit API for commands, block scans, particles, sounds, and item metadata.

Paper supplies Adventure/MiniMessage 5.2.0 through the pinned API dependency. Tokens use the supported item factory and read-only PDC view; their existing `eventfloaties:floatie_id` identity and configuration remain unchanged.

## PlaceholderAPI

PlaceholderAPI is optional.

When PlaceholderAPI is installed, Summer Floaties registers the `summerfloaties` expansion. Update scoreboards and menus that used the old `summer_floaties` identifier. [Placeholder reference](placeholders.md)

## CMI and CMILib

Check `plugins/CMI/Settings/Alias.yml` before reopening. The fresh CMI 9.8.12.3 configuration tested here enables `Alias.kit.Enabled` but disables `Alias.kits.Enabled`. The summer server uses both. Preserve the plural alias, `Kits.GUI: true`, the existing nine kit definitions and their `MaxUsages: 1` limits. Test `/kits` as a regular participant after unlocking a kit. An enabled CMI plugin alone cannot verify the alias, GUI, kit contents or player access.

The default bundles and the preserved legacy lists use LuckPerms to unlock kits. Enable the eight `summerevent_floatie_<id>` kits and `summerevent_floatie_reward` in CMI for one collection each. Require the exact kit permission and restrict access before completion. Check that regular participants can open `/kits` in the intended worlds. Do not grant a wildcard. EventFloaties does not edit CMI files or reset CMI usage.

Both platforms use the UUID the server supplies. EventFloaties freezes the request `lp user {uuid} permission set cmi.kit.{kit} true` (or `{all_kit}`). For this exact permanent grant, the adapter uses the loaded LuckPerms user, rejects a conflicting direct deny and saves the direct node asynchronously. Only a successful save with the expected node earns provider confirmation. A timeout or uncertain save requires staff review. CMI messages and the final broadcast can record dispatch acceptance. They provide no evidence of collection. Inspect CMI's usage separately before manual recovery.

Missing required providers block new completion, including an eighth completion whose final bundle needs a missing provider. Direct legacy item commands must match the verified recipient. An accepted item command without independent evidence goes to review. Never change a frozen operation by editing YAML.

## Inventory protection

The optional 1MB Library Core bridge calls the public `rewardDeliverySafety().prepare(player, MANUAL_CLAIM, "EventFloaties")` API before item delivery. The optional lookup isolates licensed classes from the standalone artifact. It uses no Paper internals. A missing Core when AutoSell is present, a disabled provider, pending state, incompatible API or negative result blocks delivery. Retry only after resolving the block. The permission grant and notices do not insert items. CMI controls later kit collection. Admin token grants require capacity for the entire stack or stacks and never drop overflow.

## WorldEdit or FAWE

WorldEdit or FAWE can be useful for staff when copying floatie examples during setup, but Summer Floaties does not require either plugin at runtime.

## Seasonal Event Plugins

Summer Floaties expects another event flow to hand out tokens or floatie boxes. Staff can also give tokens manually with:

```text
/floatie admin give <player> <id> [amount]
```

The command target must be online. The command can be run by staff or dispatched by the console after the matching blueprint has been registered.

## Token Trading

EventFloaties validates tokens but does not provide a shop or exchange menu. Use `1MB-Trades` or another item-trading plugin for goodies.

Generate the authoritative item with `/floatie admin give`, then register that exact item from your hand in the trading system. Every token carries a namespaced PDC value containing its blueprint id. A trade integration must preserve and compare that PDC; matching only `NAUTILUS_SHELL`, display name, or CustomModelData would make different floatie tokens indistinguishable.

Tokens are intentionally not consumed by EventFloaties. A trading plugin may consume them when the player chooses to exchange them.
