# Summer Floaties Troubleshooting

## `/floatie` says the event is not live

`event.live` is probably `false`.

Staff can run a setup scan in an allowed world while reward storage is ready. Use `/floatie admin debug [id]` for a matching test while storage is still starting or in a blocked world.

Set `event.live: true` only when the event is ready.

## Player needs a token

By default, players need the matching secure floatie token in their inventory.

Check:

- The player has the correct token.
- The token was created by `/floatie admin give`.
- The token id matches the blueprint id.
- The player does not accidentally have a renamed ordinary item instead of a secure token.

## Build is close but not complete

The player should stand on the inspection tile and run `/floatie`.

If auto-detect seems to choose the wrong floatie, use:

```text
/floatie check <id>
```

Staff can use:

```text
/floatie admin debug <id>
```

Admins see the first missing/wrong spots hint when a match is incomplete.

## Water or beach floatie fails

Check the inspection tile and environment:

- `LIGHT_BLUE_STAINED_GLASS` requires nearby water.
- `CUT_SANDSTONE` requires nearby sand.

Nearby means horizontally around the inspection tile at the tile's Y level or one block below.

## Player cannot claim in a world

Normal checks are accepted only in worlds listed under:

```yaml
scanner:
  allowed-worlds:
```

They are also blocked in worlds listed under:

```yaml
scanner:
  disabled-worlds:
```

When the allowed list is non-empty, an unlisted world is blocked. The disabled list takes precedence and is the only world filter when the allowed list is empty.

Admin debug still works in disabled worlds.

## Reward did not arrive

Check:

- `event.live` is `true`.
- The player reached a 100% match.
- Reward storage reports `READY`.
- Structured reward components or the mutually exclusive legacy lists are valid.
- CMI is enabled with a compatible CMILib version when the reward uses CMI.
- The exact kit is enabled, limited to one collection and accessible through `/kits` with the saved LuckPerms node. Inspect permissions by the original server UUID and check CMI usage separately.
- If `/kit` works but `/kits` is unknown, check `Alias.kits.Enabled` in CMI's `Settings/Alias.yml`. Restoring the alias does not require another reward grant.
- If chat shows the prefix alone, merge the six delivery status messages. Check recorded evidence, the UUID permission and kit usage before considering any retry.
- If a token grant was blocked, turn off AutoSell, wait for pending saves to finish, make room for the entire amount and retry. A denied grant does not drop items.

Use:

```text
/floatie admin progress <player>
/floatie admin reward health
/floatie admin reward unresolved
```

to distinguish pending, dispatch-accepted, confirmed, and review-required delivery.

`DISPATCH_ACCEPTED` means Bukkit found a command target. It does not prove that an external plugin durably granted the effect. If the player sees “Delivery needs attention,” inspect the support reference:

```text
/floatie admin reward inspect <operation-id>
```

Then choose exactly one audited recovery action. Confirmation and retry apply to the whole unresolved component set, so verify every component first. Confirm only after all remaining effects are externally verified or manually fulfilled, retry only when evidence proves no effect, or use forced retry only after accepting duplicate risk for every ambiguous component. Legacy-import operations require manual fulfillment and cannot be replayed automatically. Never reset completion to retry a reward.

## A build was already claimed

A completed build origin can only be claimed once by one player for the same floatie id.

Players should build their own floatie at their own base and stand on their own inspection tile.

## Commands do not tab-complete as expected

Scanning with `/floatie` or `/floatie check` requires `eventfloaties.use` or `eventfloaties.admin`. Admin commands and first-level completion for `admin` and `reload` require `eventfloaties.admin`.

Reward recovery uses `eventfloaties.recovery`. If you have recovery access alone, type `/floatie admin reward` followed by the subcommand.

## Placeholder returns `0` or appears as text

For `%summerfloaties_has_token_<id>%`, confirm the player is online, the blueprint is registered and the matching token is in the player's inventory.

If the placeholder appears as text, check its spelling against the [placeholder list](placeholders.md). Confirm PlaceholderAPI was enabled when EventFloaties started and check the startup log for expansion registration.

## Blueprint changes did not apply

After copying or editing blueprint files, run:

```text
/floatie reload
```

or restart the server.

## Auto-Detection Chooses The Wrong Floatie

Current builds rank candidate blueprints by completion percentage, then by the number of matching required blocks and the inspection tile's distance from the player. This prevents a large low-percentage blueprint from winning only because it has more raw matching blocks.

Confirm that the player has the secure token for the intended blueprint and is standing on its inspection tile. As an immediate explicit check, use:

```text
/floatie check <id>
```

Admins can compare the structure without tokens, cooldowns, claims, or rewards:

```text
/floatie admin debug <id>
```
