# XMas Tree Configuration

Main config file:

```text
plugins/X-Mas/config.yml
```

The plugin preserves existing admin-edited values while adding missing defaults and missing bundled comments when it loads config. Most settings apply with `/xmastree reload`; the exceptions are noted below.

## Core Settings

| Key | Default | Reload Behavior | Notes |
| --- | --- | --- | --- |
| `core.dormant.enabled` | `true` | `/xmastree reload`; live-toggleable | Overrides the season switch and end date. Public gameplay and announcements stay paused. |
| `core.dormant.owner-uuids` | `[]` | `/xmastree reload` | Explicit actual server UUIDs. OP/admin permissions alone do not grant access. Console retains configuration access. |
| `core.dormant.test-worlds` | `[]` | `/xmastree reload` | Exact private world names. No private gameplay until configured. Restrict world access separately. |
| `core.plugin-enabled` | `true` | `/xmastree reload`; also live-toggleable with `/xmastree debug toggle core.plugin-enabled true\|false` | Public event switch. Dormant owner tests ignore it and the end date. |
| `core.locale` | `en` | `/xmastree reload` | Loads `plugins/X-Mas/translations/locale_<locale>.yml`. |
| `core.tree-limit` | `3` | `/xmastree reload` | Applies to future placement checks. |
| `core.holiday-ends.enabled` | `true` | `/xmastree reload`; live-toggleable | Enables time-based event shutdown. |
| `core.holiday-ends.date` | `10-01-2027 03-33-33` | `/xmastree reload` | Format is `dd-MM-yyyy HH-mm-ss`. |
| `core.holiday-ends.resource-back` | `true` | `/xmastree reload`; live-toggleable | Returns actually spent upgrade materials when a tree is destroyed after confirmation. |
| `core.update-speed` | `7` ticks | Restart required | Main tree update task cadence. Restart after changing this value so the scheduled cadence matches the gift cooldown conversion. |
| `core.particles-delay` | `35` ticks | Restart required | Particle task cadence. |
| `core.particles-enabled` | `true` | `/xmastree reload`; live-toggleable | Global particle switch. |
| `core.sounds.grow.first-volume` | `0.5` | `/xmastree reload` | First accepted item sound volume. Use `0.0` for silent and `1.0` for full volume. |
| `core.sounds.grow.repeat-volume` | `0.2` | `/xmastree reload` | Repeated accepted item sound volume for the same material requirement. |

## Inventory Tooltips

`gui.auto-wrap-tooltips` defaults to `false` and keeps authored lines in the player menu, journal, and gift manager. Set it to `true` for automatic Minecraft tooltip wrapping. Run `/xmastree reload` and reopen the menu to apply the change.

## Luck

| Key | Default | Reload Behavior | Notes |
| --- | --- | --- | --- |
| `xmas.luck.enabled` | `false` | `/xmastree reload`; live-toggleable | When disabled, presents always use the main gift pool. |
| `xmas.luck.chance` | `75` | `/xmastree reload` | Percent chance for the normal gift outcome when luck is enabled. |

## Presents and Gifts

`xmas.presents` controls the player-head textures used for present blocks. Modern entries should be `textures.minecraft.net` URLs. Old player-name entries still load as legacy data, but diagnostics warn about them.

`xmas.gifts` controls rewards from opened presents. Supported formats:

```yaml
xmas:
 gifts:
  - DIAMOND
  - EMERALD:3
  - item: GOLD_INGOT
    weight: 10
```

Supported gift entry forms:

- `MATERIAL`
- `MATERIAL:AMOUNT`
- Base64 item strings saved by `/xmastree gifts addhand`
- weighted entries with `item` and positive whole-number `weight`

Invalid modern material names, legacy material names, malformed texture URLs, and unsafe texture URL hosts are skipped and surfaced in reload/debug diagnostics.

Use `/xmastree gifts gui [page]` for the in-game gift manager. It copies exact held items without consuming them, revalidates entries before editing or removal, and publishes a live pool change only after the background `config.yml` write succeeds. The text commands remain available for console use and scripted staff workflows.

## Milestones

Milestones live under:

```yaml
xmas:
 milestones:
  player:
  community:
```

Supported milestone fields:

| Field | Notes |
| --- | --- |
| `enabled` | `true` or `false`. |
| `type` | Player milestones support `daily_gifts`, `total_gifts`, and `streak_days`. Community milestones support `community_gifts`. |
| `target` | Whole number `1` or higher. |
| `display-name` | Name shown in milestone commands and journals. |
| `reward-commands` | Ordered steps. External commands pause for console verification. |

The following tokens are available in reward commands.

- `{player}`
- `{claimer}`
- `{uuid}` for the claiming player’s server UUID
- `{milestone}`
- `{display_name}`
- `{target}`
- `{progress}`

Example:

```yaml
reward-commands:
 - cmi kit christmas {player}
 - cmi money give {player} 250
 - cmi toast {player} -t:task -icon:EMERALD {display_name} complete!
```

A built-in self crystal or tree giveaway is checked directly. Each external command, including a CMI kit or currency change, requires [delivery verification](installation.md#transaction-recovery). Do not change a milestone key, type, target or command list during recovery. Use `lp user {uuid} ...` for a player-specific grant. A console claim has no player UUID and cannot grant a LuckPerms user reward.

Milestone definition changes apply with `/xmastree reload`. Existing progress and claim state are stored in `progress.yml` and are not reset by changing config.

## Tree Levels

Use valid item materials and whole ingredient counts from 1 to 65,536 per material. Invalid prices, impossible event dates and malformed sections are refused before applying new prices or access settings. For simple gifts use a count from 1 through that material's maximum stack size. Invalid amounts are skipped. Namespaced item IDs such as `minecraft:ice_crystal:1` work alongside existing material names and serialized items. No new item enters an existing gift pool automatically.

Legacy `ITEM_SNOWBALL` particles render through `ITEM` with a snowball, keeping the configured count. The current API also accepts `FREEZING`. Test particles with real clients before changing the visual defaults.

Tree stages live under `xmas.tree-lvl`:

- `sapling`
- `small_tree`
- `tree`
- `magic_tree`
- `super_tree`

Each stage can define:

- `gift-cooldown`
- `particles.ambient`
- `particles.swag`
- `particles.body`
- `lvlup` material requirements for the next stage

Use modern Paper/Bukkit material names for `lvlup`. Use the names defined by the exact target API. [Paper 26.4.1 particle API](https://jd.papermc.io/paper/26.4.1/org/bukkit/Particle.html)

For `ITEM`, set `item` to a valid item material such as `SNOWBALL`. Existing `ITEM_SNOWBALL` entries use the snowball item effect with their configured count and offsets.

`/xmastree reload` refreshes stage definitions for loaded trees, including particles and the cooldown used to start the next present timer. Each existing tree keeps its current timer and saved remaining ingredients. Keep the original stage costs when preserving older refunds, which use the configured costs to infer what players paid.

## World Aliases and Migration

Legacy world-name remapping lives under:

```yaml
migration:
 world-aliases:
  general: world
  wild: world
```

Aliases let old `trees.yml` records load in renamed worlds without rewriting data. To rewrite saved world names, use:

```text
/xmastree data migrate-world <from> <to>
/xmastree data migrate-world <from> <to> apply
```

The `apply` form creates a backup before writing and should be followed by a restart before testing migrated legacy trees.

## Translation and Theme

Player/admin messages, the chat prefix, and theme aliases live in:

```text
plugins/X-Mas/translations/locale_en.yml
```

MiniMessage is supported. The bundled locale uses semantic tags such as `<xm-text>`, `<xm-accent>`, `<xm-label>`, `<xm-command>`, `<xm-success>`, `<xm-warning>`, `<xm-error>`, and `<xm-info>`.

The default chat and console prefix is `[🎄 /xmastree]`. Tree removal finishes with “Your tree is packed away. Thanks for spreading Christmas cheer!”; refund delivery has its own message. Existing translation values are preserved when a jar is upgraded. To adopt this wording in an older installation, update `format.prefix`, `format.console-prefix` and `messages.tree.destroy-complete` in the active locale, then run `/xmastree reload`. Leave crystal names and lore unchanged when editing these messages. Check the icon with the actual client/resource pack.
