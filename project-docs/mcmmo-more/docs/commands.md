# Commands

Main command: `/mcmmore`

Alias: `/mmomore`

Staff lookups keep the full locally known player name, including a leading
Floodgate dot, and reject conflicting offline records. Reloads, profile resets
and debug edits complete asynchronously. Wait for the result before issuing
the next edit. A save error locks that UUID for staff review.

Help and tab completion are permission-aware. Normal help does not show permission node names to players.

## Player Commands

| Command | Description | Permission |
| --- | --- | --- |
| `/mcmmore` | Show your custom skill stats. | `onembmcmmore.command.use` |
| `/mcmmore stats` | Show your custom skill stats. | `onembmcmmore.command.use` |
| `/mcmmore skills` | List configured custom skills. | `onembmcmmore.command.use` |
| `/mcmmore help` | Show available commands. | `onembmcmmore.command.use` |
| `/mcmmore help <skill>` | Explain one skill, its sources, and perk tiers. | `onembmcmmore.command.use` |
| `/mcmmore activate <skill>` | Activate the best unlocked perk tier for a skill. | `onembmcmmore.command.use` plus `onembmcmmore.skills.<skill>` |
| `/mcmmore info` | Show plugin info, version/build, starter commands, and docs. | `onembmcmmore.command.use` |
| `/mcmmore top` | Show compact top lists for every configured skill. | `onembmcmmore.command.top` |
| `/mcmmore top <skill>` | Show a detailed top list for one skill. | `onembmcmmore.command.top` |
| `/mcmmore skills convert` | List More skills that can be converted when conversion is enabled. | `onembmcmmore.command.convert` plus conversion path permissions |
| `/mcmmore skills convert <skill>` | Show native mcMMO target skills for one More skill. | `onembmcmmore.command.convert` plus conversion path permissions |
| `/mcmmore skills convert <skill> <mcmmo-skill>` | Quote a conversion and show a short-lived confirmation. | `onembmcmmore.command.convert` plus conversion path permissions |
| `/mcmmore skills convert <skill> <mcmmo-skill> confirm <token>` | Confirm the exact quoted conversion. | `onembmcmmore.command.convert` plus conversion path permissions |
| `/mcmmore convert` | Shorter form of `/mcmmore skills convert`, with the same optional arguments. | Same as `/mcmmore skills convert` |

Conversion runs in game for the player issuing the command. A changed quote,
permission denial at confirmation, quit, death, world change, relevant reload or expiry invalidates
the offer. Never repeat a pending conversion. Staff should check the stored receipt
and native level before releasing a hold. The `onembmcmmore.admin` permission bypasses the conversion permission checks. See [Conversion Permissions](permissions.md#conversion-permissions) for the permissions required by each path.

## Admin Commands

| Command | Description | Permission |
| --- | --- | --- |
| `/mcmmore stats <player>` | Show a known online or offline player's custom skill stats. | `onembmcmmore.command.use` and `onembmcmmore.admin` |
| `/mcmmore validate` | Check all five YAML files without writing files or applying changes. | `onembmcmmore.admin` |
| `/mcmmore reload` | Save profiles, validate and apply settings, restart tracking and list changed keys. | `onembmcmmore.admin` |
| `/mcmmore why <online-player> <skill>` | Check current XP eligibility, including the exact permission needed. | `onembmcmmore.admin` |
| `/mcmmore reset <online-player> <skill or all>` | Preview the UUID, levels and XP that would be reset. | `onembmcmmore.admin` |
| `/mcmmore reset <online-player> <skill or all> confirm <token>` | Confirm a fresh preview for the same player and scope. | `onembmcmmore.admin` |
| `/mcmmore debug` | Show debug status. | `onembmcmmore.admin` |
| `/mcmmore debug status` | Show plugin, build/runtime, server, dependency, bridge, and feature status. | `onembmcmmore.admin` |
| `/mcmmore debug commands` | List command surfaces. | `onembmcmmore.admin` |
| `/mcmmore debug permissions` | List permissions and current configured skill permissions. | `onembmcmmore.admin` |
| `/mcmmore debug placeholders` | List PlaceholderAPI keys. | `onembmcmmore.admin` |
| `/mcmmore debug inspect <player>` | Inspect saved skill data and, for online players, eligibility for each skill. | `onembmcmmore.admin` |
| `/mcmmore debug watch <online-player> [skill]` | Privately summarize XP gains and filtered activity for up to 30 seconds. | `onembmcmmore.admin` |
| `/mcmmore debug watch stop` | Stop your current watch. | `onembmcmmore.admin` |
| `/mcmmore debug skill <skill>` | Inspect one skill's active rules. | `onembmcmmore.admin` |
| `/mcmmore debug skills <add|set|remove> <online-player> <skill> <levels>` | Mutate custom skill levels for live testing. | `onembmcmmore.admin` |
| `/mcmmore debug config` | Show active config values. | `onembmcmmore.admin` |
| `/mcmmore debug health` | Show runtime health checks. | `onembmcmmore.admin` |
| `/mcmmore debug reload <all|config|conversion|locale>` | Reload selected runtime pieces. | `onembmcmmore.admin` |
| `/mcmmore debug set <config> <key> <value>` | Set guarded scalar/list config values. | `onembmcmmore.admin` |

## Resetting progress

Run `/mcmmore reset Steve exploration` for one skill or `/mcmmore reset Steve all`
for all configured skills, including disabled ones. Omitting the scope shows
usage. Check the UUID and amounts. Clicking the suggested confirmation fills
the chat box. Submit that exact command within 30 seconds to proceed, or let
the preview expire to cancel.

Only the same staff member can confirm. A new reset attempt, reconnect,
configuration update or changed progress invalidates the old preview. A
confirmation cannot be reused. Wait for the save result. The reset clears
levels, current XP, total XP and source totals. Conversion spending and history
are retained. A profile under review cannot be reset.

## Debug Set Config Names

`/mcmmore debug set` accepts these config names:

- `config`
- `conversion`
- `anti-exploit`
- `effects`
- `locale`

List editing uses explicit values such as `list:add`, `list:remove`, and `list:clear` on keys the plugin allows.

## Presence Examples

```text
/mcmmore help presence
/mcmmore top presence
/mcmmore debug skill presence
/mcmmore debug set anti-exploit skills.presence.sources.active_play.idle-grace-seconds 60
```

Presence has no configured perk tiers, so it is intentionally absent from `/mcmmore activate` suggestions.
