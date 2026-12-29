# 1MB mcMMO More

## mcMMO Relationship

The plugin appends custom skills alongside mcMMO, but it does not register them as native mcMMO skills.

- `/mcstats` does not show mcMMO More skills. Use `/mcmmore stats`.
- `/mctop` does not show mcMMO More skills. Use `/mcmmore top` or `/mcmmore top <skill>`.
- Native mcMMO power level does not include mcMMO More levels.
- `/mcmmore stats` totals levels in enabled custom skills. `%onembmcmmore_power_level%` includes all configured custom skills, including retained levels in disabled skills.
- `%onembmcmmore_combined_power_level%` adds native mcMMO power to the custom placeholder total for display.

## Commands

- `/mcmmore stats [player]`: show custom skill stats. Supplying a player requires both `onembmcmmore.command.use` and `onembmcmmore.admin`. The command supports online players, saved profiles, and cached offline players.
- `/mcmmore skills`: list configured custom skills.
- `/mcmmore skills convert [skill] [target]`: self-convert eligible More skill levels into native mcMMO levels when conversion is enabled.
- `/mcmmore convert`: shorter form of `/mcmmore skills convert`, with the same optional arguments.
- `/mcmmore help [skill]`: show command help or explain one configured skill, including description, activation, and perk tiers.
- `/mcmmore activate <skill>`: activate the best unlocked perk tier for one skill.
- `/mcmmore top`: show compact top lists for every configured custom skill.
- `/mcmmore top <skill>`: show a detailed leaderboard for one custom skill.
- `/mcmmore info`: show plugin info, version/build, starter commands, integration mode, and the canonical docs URL.
- `/mcmmore validate` checks all five files without writing or applying settings.
- `/mcmmore reload` validates settings, applies them and lists changed keys.
- `/mcmmore why <online-player> <skill>` checks XP eligibility, including rank and skill settings.
- `/mcmmore debug watch <online-player> [skill]` privately summarizes activity for 30 seconds. Use `/mcmmore debug watch stop` to stop early.
- `/mcmmore reset <online-player> <skill|all>` previews progress. To proceed within 30 seconds, submit the suggested command including `confirm <token>`. A missing scope never resets a player. Conversion spending and history are retained.
- `/mcmmore debug [page]`: admin diagnostics for status, build/runtime versions, commands, permissions, placeholders, config, health, player inspect, and skill inspect.
- `/mcmmore debug skills <add|set|remove> <online-player> <skill> <levels>`: admin test command for mutating custom skill levels.
- `/mcmmore debug reload <all|config|conversion|locale>`: admin runtime reload surface.
- `/mcmmore debug set <config> <key> <value>`: admin guarded scalar/list edit for `config.yml`, `conversion.yml`, `anti-exploit.yml`, `effects.yml`, or `Translations/Locale_EN.yml`.

Help and tab suggestions should remain permission-aware.

Help output uses one prefixed header, then unprefixed command rows. Safe complete commands are clickable and run directly; placeholder commands remain hover-only until the sender replaces the arguments.

mcMMO registers `/mcmmoreloadlocale` with alias `/mcreloadlocale`. This plugin hides those labels from non-admin command suggestions when `commands.hide-mcmmo-reload-locale-suggestions: true`, while leaving the real mcMMO command available to senders with `mcmmo.commands.reloadlocale` or `onembmcmmore.admin`.

This plugin registers only `/mcmmore` and `/mmomore`. It does not register standalone commands such as `/mcmmoreloadlocale`.

Debug pages:

- `status`
- `commands`
- `permissions`
- `placeholders`
- `inspect <player>`
- `watch <online-player> [skill]` or `watch stop`
- `skill <skill>`
- `skills <add|set|remove> <online-player> <skill> <levels>`
- `config`
- `health`
- `reload <all|config|conversion|locale>`
- `set <config> <key> <value>`

`/mcmmore debug status` includes plugin version/build, Java build target and release JDK baseline, runtime Java version, Paper target, validated Paper build/channel/jar/checksum, PaperScript baseline, server engine/version, compile-time API dependency versions, detected dependency plugin versions, and the optional 1MB CMIAPI bridge state.

Guarded edits use explicit operations. Wait for each acknowledgement before the next change.

```text
/mcmmore debug set locale prefix.hover-lines list:add &7Extra hover line
/mcmmore debug set effects milestones.skills.exploration.templates list:remove sparkle
/mcmmore debug set config skills.exploration.description list:clear
/mcmmore debug set conversion enabled true
```

Only known scalar/list keys are editable through this command.

`/mcmmore debug skills` is intentionally online-player-only for live testing. `add` and upward `set` operations trigger the normal level-up/perk unlock feedback and milestone effects. The command resets current XP to `0` and normalizes total XP to the formula minimum for the resulting level.

## Permissions

- `onembmcmmore.command.use`: use stats, skills, help, activate, and info commands.
- `onembmcmmore.command.top`: view custom skill leaderboards.
- `onembmcmmore.command.convert`: use conversion commands when conversion is enabled.
- `onembmcmmore.admin` allows validation, reloads, resets, XP watches and diagnostics such as `/mcmmore why <online-player> <skill>`.
- `onembmcmmore.skills.<skill>`: earn a specific configured parent skill when that skill is enabled.
- `onembmcmmore.convert.<more-skill>`: open conversion offers for one More skill.
- `onembmcmmore.convert.<more-skill>.<mcmmo-skill>`: convert one More skill into one native mcMMO target.

Normal help output should not show permission node names.

Skill permissions are required for XP even when a command permission is present. Disabled skills never grant XP. If a player already has `onembmcmmore.skills.airborne` while `skills.airborne.enabled: false`, that player starts earning Airborne XP only after the skill is enabled.

LuckPerms example:

```text
lp group default permission set onembmcmmore.skills.exploration true
lp group default permission set onembmcmmore.convert.exploration true
lp group default permission set onembmcmmore.convert.exploration.mining true
```

## Current Skills

Enabled parent skills by default:

- Exploration: walking, running, sneaking, jumping, and mounted-travel sources. Mounted travel counts real ridable mounts only, not boats or minecarts.
- Aquatics: swimming and diving sources.

Configured but disabled by default:

- Airborne: elytra, riptide, levitation, wind-charge, and falling sources. Disabled while tuning.
- Defense: shield blocks, hostile damage survived, hostile projectiles survived, and optional PvP damage survived. Disabled while tuning.
- Arcane: enchanting table, anvil combine, Dragon Breath collection, and disabled grindstone reclaim sources. Disabled while economy and loop controls are tested.
- Husbandry: successful breeding and disabled care-feeding sources. Disabled while farm-density and cooldown controls are tested.
- Presence: sustained qualifying active play through the `active_play` source. Disabled by default and deliberately awards only 1 XP per eligible minute.
- Action: reserved for future wrecking/impact-style sources.

## Perks

Skill perks are configured under each parent skill in `config.yml` and are controlled by `perks.enabled`.

Default tiers:

- Exploration: `250` Speed II for 6 seconds; `500` Speed III plus lunge for 9 seconds; `1000` Speed V plus stronger lunge for 12 seconds.
- Aquatics: `250` Dolphin's Grace and Water Breathing; `500` stronger Dolphin's Grace; `1000` adds Conduit Power.
- Airborne: `250` Slow Falling; `500` Slow Falling and Speed II; `1000` adds Speed III and lunge.
- Defense: `250` Resistance I and Absorption I; `500` Resistance II and Absorption II; `1000` adds stronger Absorption and Regeneration.
- Arcane: `250` Luck I; `500` Luck II and Night Vision; `1000` adds stronger Luck and Glowing. Dragon Breath collection can feed this parent skill when Arcane is enabled.
- Husbandry: `250` Regeneration I; `500` Regeneration I and Luck I; `1000` stronger Regeneration and Luck.
- Presence: no activated perk tiers. It is an automatic record of eligible active play.

Activation is intentionally simple for now:

```text
/mcmmore activate <skill>
```

Tab completion suggests enabled skills that the sender has unlocked by permission and that have perks configured, even before the first perk tier is reachable.

The command requires the normal command permission, the skill-specific `onembmcmmore.skills.<skill>` permission, the skill to be enabled, and the player's level to meet at least one configured perk tier.

Presence is therefore never suggested by `/mcmmore activate`, even when the skill is enabled and the player has its permission.

## Conversion

Rules live in:

`plugins/1MB-mcMMO-More/conversion.yml`

Conversion is disabled by default. When enabled, players can trade eligible mcMMO More levels for real native mcMMO levels without patching mcMMO or registering new native skills.

Runtime rules:

- one-way online self-conversion only
- ledger spending keeps visible More levels intact but prevents double-spending
- default ratio is `10` More levels for `1` native mcMMO level
- default minimum spend is `250` More levels
- default maximum grant is `25` native mcMMO levels per transaction
- native skill and power caps constrain grants. `require-target-cap-room` allows reducing a quote to fit
- confirmations use expiring tokens and exact quote matching
- conversion history is stored under `conversions.<skill>` in this plugin's playerdata

Default target mapping:

- Exploration: Excavation, Mining
- Aquatics: Fishing, Tridents
- Airborne: Acrobatics, Tridents
- Defense: Acrobatics, Repair
- Arcane: Alchemy, Repair, Salvage disabled
- Husbandry: Taming, Herbalism
- Action and Presence: disabled with no targets

## Eligibility

Custom skill XP and perk activation require:

- `tracking.required-game-mode: SURVIVAL`
- player is alive, online, and not flying
- the source's vehicle policy allows the player's current state; Presence blocks all vehicles, while Exploration's mounted-travel source accepts real ridable mounts but not boats or minecarts
- player is not vanished through CMI when `tracking.block-vanished: true`
- player is not in Bukkit/CMI god mode when `tracking.allow-god-mode: false`

New installations use `tracking.allow-god-mode: false`. Migration preserves an explicit `true`. Review it before deployment. Setting `enabled: false` stops XP, perks and conversion while keeping read-only commands and administration available.

CMI god/vanish checks prefer the shared `1MB-CMIAPI-Lib` player-state helper when the bridge supplies it. The direct CMI fallback is controlled by `tracking.use-cmi-player-state`. To disable both CMI state providers, set `integrations.cmiapi-lib.enabled` and `tracking.use-cmi-player-state` to `false`. Vanish checks use CMI state.

## Presence Active Play

Presence is an opt-in skill and is disabled by default at `skills.presence.enabled`. When enabled, XP also requires `onembmcmmore.skills.presence`. Its only source is `active_play`, and it has no activated perks.

The default rate is 1 XP per qualifying minute. Presence uses `base-xp: 60.0` and `xp-growth: 0.0`, so each level always costs 60 XP: approximately one level per eligible active hour. A source's `xp-per-meter` field is a weight for Presence and other non-movement sources, not a statement that their XP is earned by distance; the parent skill value is only its fallback. Presence's time rate is controlled by `xp-per-minute` in `anti-exploit.yml`.

A full default 60-second window qualifies only while all of the following remain true:

- the shared eligibility checks pass, including required game mode, alive/online state, no flying, no vehicle, CMI vanish blocking, and the configured god-mode policy
- sleeping is not allowed (`allow-sleeping: false`)
- activity has been observed after this join (`require-activity-after-join: true`)
- the player has either performed a recent action recognized by Paper's idle timer, within the default 60-second idle grace, or has real displacement while current movement input is held

The second activity path requires both displacement and current input. A held key against a wall is not enough, and movement without input, such as passive transport or knockback, is not activity evidence on its own. A recent Paper idle-reset action can independently satisfy the first path. Presence must observe that reset after the session begins; Paper's newly initialized low idle duration after login is not treated as an action, and movement only qualifies its current sample. The movement bounds also reject tiny jitter and teleport-sized displacement.

With `reset-progress-when-ineligible: true`, an ineligible sample clears the unfinished qualifying window rather than saving it for later. Credit advances by a fixed number of configured tracking ticks per successful sample, not by elapsed wall-clock time, and award-interval remainder is preserved. If the configured tracking sample period cannot fit at least twice inside the enabled Presence award window, and also its idle-grace window while activity checks are effective, the runtime clamps it to half the shorter applicable window and logs a warning. Scheduler stalls and lag therefore do not create catch-up XP.

## Visuals

Each parent skill has a configurable Unicode `icon` in `config.yml`. Internal ids remain plain keys such as `exploration`, but player-facing messages use the icon plus display name.

Player-facing text lives in:

```text
plugins/1MB-mcMMO-More/Translations/Locale_EN.yml
```

The prefix supports:

- `prefix.text`
- `prefix.hover-title`
- `prefix.hover-lines`
- `prefix.click-command`

The default prefix click command is `/mcmmore info`.

Prefix hover/click events apply only to the prefix text. The trailing separator and message body remain independent so future command rows, stats lines, or notices can define their own hover/click behavior.

## Milestone Effects

Cosmetic milestone effects are configured in:

`plugins/1MB-mcMMO-More/effects.yml`

The default setup plays one player-local particle/sound template when a level-up crosses every 25 levels. `milestones.randomize-templates: true` picks one template from the skill's configured list; setting it false plays every listed template.

Current default templates:

- `confetti`
- `sparkle`
- `airburst`
- `guard`
- `arcane`
- `pasture`
- `aquatic`
- `quiet`

These effects do not affect XP, perks, permissions, mcMMO data, or anti-exploit checks.

## Integrations

mcMMO:

- `softdepend: [mcMMO]`
- startup info reports whether mcMMO is present and enabled.
- custom skills are stored separately from mcMMO because mcMMO does not expose a supported API for registering brand-new primary skills.
- conversion uses mcMMO's public ExperienceAPI reflectively to validate native targets, read current levels/caps, and grant native levels after confirmation.

CMI, CMILib, CMI-API, PlaceholderAPI, LuckPerms, Vault, DiscordSRV:

- `CMI`, `CMILib`, and `1MB-CMIAPI-Lib` are softdepends for startup ordering and optional shared 1MB diagnostics.
- CMI player state is read through the shared `1MB-CMIAPI-Lib` helper when available, otherwise local reflection checks CMI god/timed-god and vanish state; no CMI classes are linked at compile time.
- Vanish blocking follows CMI vanish only, matching `/cmi vanish`.
- `1MB-CMIAPI-Lib` is queried reflectively and, when installed, receives a feature registration for `mcmmomore` with display name `mcMMO More`.
- The 1MB CMIAPI bridge is controlled by `integrations.cmiapi-lib.enabled`. Disabling it leaves mcMMO More fully standalone.
- PlaceholderAPI is optional and registers the `onembmcmmore` expansion when installed.
- LuckPerms, Vault, DiscordSRV, and CMILib are not otherwise called by the current code.
- document any future integration here before or alongside implementation.

## Placeholders

PlaceholderAPI identifier: `onembmcmmore`

- `%onembmcmmore_enabled%`
- `%onembmcmmore_mcmmo_present%`
- `%onembmcmmore_mcmmo_enabled%`
- `%onembmcmmore_cmiapi_bridge_available%`
- `%onembmcmmore_cmiapi_bridge_registered%`
- `%onembmcmmore_cmiapi_bridge_status%`
- `%onembmcmmore_skill_count%`
- `%onembmcmmore_mcmmo_power_level%`
- `%onembmcmmore_power_level%`
- `%onembmcmmore_combined_power_level%`
- `%onembmcmmore_level_<skill>%`
- `%onembmcmmore_xp_<skill>%`
- `%onembmcmmore_xp_needed_<skill>%`
- `%onembmcmmore_xp_remaining_<skill>%`
- `%onembmcmmore_total_xp_<skill>%`
- `%onembmcmmore_source_xp_<skill>_<source>%`
- `%onembmcmmore_source_total_xp_<skill>_<source>%`
- `%onembmcmmore_source_percent_<skill>_<source>%`
- `%onembmcmmore_skill_enabled_<skill>%`
- `%onembmcmmore_skill_icon_<skill>%`
- `%onembmcmmore_skill_display_<skill>%`
- `%onembmcmmore_skill_visual_<skill>%`
- `%onembmcmmore_skill_permission_<skill>%`
- `%onembmcmmore_skill_unlocked_<skill>%`
- `%onembmcmmore_perk_level_<skill>%`
- `%onembmcmmore_perk_next_level_<skill>%`
- `%onembmcmmore_perk_cooldown_<skill>%`
- `%onembmcmmore_top_name_<skill>_<rank>%`
- `%onembmcmmore_top_level_<skill>_<rank>%`
- `%onembmcmmore_top_total_xp_<skill>_<rank>%`

Top placeholders accept ranks `1` through `100`.

Source placeholders use parent skill ids and configured source ids. Examples: `%onembmcmmore_source_xp_exploration_running%`, `%onembmcmmore_source_percent_exploration_mounted_travel%`, `%onembmcmmore_source_xp_aquatics_diving%`, and `%onembmcmmore_source_xp_arcane_dragon_breath%`.
