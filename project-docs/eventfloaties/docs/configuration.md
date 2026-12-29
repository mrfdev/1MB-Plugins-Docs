# Summer Floaties Configuration

## `event`

| Setting | Default | Description |
| --- | --- | --- |
| `event.required-blueprints` | eight summer IDs | Exact set of canonical, unique blueprint IDs. Missing or extra files and unparseable blocks prevent activation. Older custom events without this key keep dynamic registration. |
| `event.edition-id` | `summer-2026` | Immutable event-season identity used in lifetime entitlement uniqueness. Use a new ID for a future season and restart to activate it. |
| `event.live` | `true` | Controls whether normal players can claim rewards. Set false for a quiet setup window. |

When `event.live: false`:

- Normal players cannot claim rewards.
- Admins can still use `/floatie` for real matching tests.
- Successful admin tests do not save progress.
- Reward commands, broadcasts, sounds, and particles do not run.

When `event.live: true`, successful checks save progress and run configured rewards.

## `scanner`

| Setting | Default | Description |
| --- | --- | --- |
| `scanner.search-radius-xz` | `8` | How far from the player's block the scanner tries possible origins in X/Z. |
| `scanner.search-radius-y` | `5` | How far above/below the player the scanner tries possible origins. |
| `scanner.environment-radius` | `1` | Radius around the origin for water/beach environment checks. |
| `scanner.allowed-worlds` | `general`, `wild`, `cave`, `acid`, `oneblock`, `skyblock`, `skygrid` | Case-insensitive world names permitted for normal checks. A non-empty list blocks unlisted worlds. |
| `scanner.disabled-worlds` | `spawn`, `end`, `nether`, `summer` | Case-insensitive world names blocked for normal checks. Admin debug still works. |
| `scanner.cooldowns.global-seconds` | `15` | Shared cooldown after a normal scan finds a result. Admins bypass the cooldown check. Set to `0` to disable it. |
| `scanner.cooldowns.player-seconds` | `60` | Per-player cooldown after a normal scan finds a result. Admins bypass the cooldown check. Set to `0` to disable it. |
| `scanner.default-match-mode` | `SMART` | Match mode for newly saved blueprints. |
| `scanner.allow-rotation` | `true` | Allows 0/90/180/270 degree rotations. |
| `scanner.require-token` | `true` | Requires a matching token unless the player has admin/bypass permission. |
| `scanner.report-missing-limit` | `6` | Maximum missing/wrong spots shown to admins. |
| `scanner.capture-ignore-materials` | air, water, lava, barrier, quartz building blocks, diamond block | Materials skipped when saving blueprints. Permanent helper materials are also removed from older blueprint files on reload. |

`SMART` matching requires the same material, ignores waterlogged differences, and treats connection-sensitive blocks such as glass panes by material.

The disabled list wins when a name appears in both lists. With an empty allowed list, only the disabled list restricts world access. Keep `summer` disabled so players cannot claim demonstration builds.

## Inspection Tile Environment Rules

If the blueprint omits an explicit `environment`, the plugin infers it from the saved origin block. If the blueprint omits that block, it checks the block one below the origin.

- `LIGHT_BLUE_STAINED_GLASS` - the floatie requires nearby water.
- `CUT_SANDSTONE` - the floatie requires nearby sand.

The scanner checks surrounding columns at the origin's Y level and one block below. Waterlogged blocks count as water. Sand, red sand, and suspicious sand count as sand.

## `token`

| Setting | Default | Description |
| --- | --- | --- |
| `token.material` | `NAUTILUS_SHELL` | Material used for secure event tokens. |
| `token.custom-model-data` | `250711` | First float in the CustomModelData component. Use `0` to omit it. |
| `token.name` | gradient Summer Floatie Token | Token display name. Supports `<floatie>` and `<id>`. |
| `token.lore` | player instructions | Token lore. Supports `<floatie>` and `<id>`. |

Tokens store the floatie ID as a string in the `eventfloaties:floatie_id` PersistentDataContainer key. Players keep their tokens after completion.

## `messages`

Messages use MiniMessage formatting and are sent with the configured `messages.prefix` where applicable.

Common placeholders include:

- `<floatie>`
- `<percent>`
- `<band>`
- `<completed>`
- `<total>`
- `<seconds>`
- `<owner>`
