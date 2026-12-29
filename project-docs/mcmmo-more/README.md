# 1MB mcMMO More

## Current MVP

For version 1.0.3, see the verification record
and [staff commands](docs/commands.md#admin-commands). Existing reset scripts
must request a preview and submit the confirmation for the selected scope.

- command: `/mcmmore`
- custom skill data stored under this plugin's own `playerdata/`
- anti-exploit rules stored under `anti-exploit.yml`
- milestone cosmetic effects stored under `effects.yml`
- optional More-levels to native mcMMO-levels conversion rules stored under `conversion.yml`
- player-facing text stored under `Translations/Locale_EN.yml`
- missing YAML defaults/comments are restored safely on startup and runtime reload
- perk tiers at levels 250, 500, and 1000
- enabled by default: Exploration, Aquatics
- disabled examples: Airborne, Defense, Arcane, Husbandry, Presence, Action
- softdepend on `mcMMO`, `CMI`, `CMILib`, `1MB-CMIAPI-Lib`, and `PlaceholderAPI`
- optional `1MB-CMIAPI-Lib` bridge registration when the shared lib is installed
- PlaceholderAPI identifier: `onembmcmmore`

## Relationship To mcMMO

`1MB-mcMMO-More` adds 1MB-owned skills next to mcMMO. More owns its own profiles
and never patches the upstream JAR or directly edits native data files. Optional
conversion grants native levels through mcMMO's API. Back up both stores together
and follow the [installation and rollback instructions](docs/installation.md).

The tradeoff is that native mcMMO commands and calculations do not automatically include mcMMO More skills.

| Question | Answer |
| --- | --- |
| Does `/mcstats` show Exploration, Aquatics, Airborne, Defense, Arcane, Husbandry, Presence, or Action from this add-on? | No. Use `/mcmmore stats` for your own mcMMO More stats, or `/mcmmore stats <player>` as an admin for known online/offline players. |
| Does `/mctop` show mcMMO More skills? | No. Use `/mcmmore top` for all mcMMO More skills, or `/mcmmore top <skill>` for one skill. |
| Does mcMMO's power level include mcMMO More skills? | No. mcMMO's power level remains only mcMMO's native skills. |
| What is the mcMMO More equivalent of power level? | `/mcmmore stats` sums levels for enabled custom skills. The `%onembmcmmore_power_level%` placeholder includes all configured custom skills, including retained levels in disabled skills. |
| Is there a combined mcMMO plus mcMMO More power total? | `%onembmcmmore_combined_power_level%` adds native mcMMO power from mcMMO's API to the custom placeholder total for display. |

## Commands

- `/mcmmore` or `/mcmmore stats`: show your custom skill stats.
- `/mcmmore stats <player>`: show a known online or offline player's custom skill stats. Requires both `onembmcmmore.command.use` and `onembmcmmore.admin`.
- `/mcmmore skills`: list configured custom skills.
- `/mcmmore skills convert`: list More skills that can be converted into native mcMMO levels when conversion is enabled.
- `/mcmmore skills convert <skill>`: show native mcMMO target skills for one More skill.
- `/mcmmore skills convert <skill> <mcmmo-skill>`: quote a conversion and show a short-lived clickable confirmation.
- `/mcmmore skills convert <skill> <mcmmo-skill> confirm <token>`: confirm an exact quoted conversion.
- `/mcmmore convert`: shorter form of `/mcmmore skills convert`, with the same optional arguments.
- `/mcmmore help [skill]`: show permission-aware help, or explain one skill and its perk tiers.
- `/mcmmore activate <skill>`: activate the best unlocked perk tier for a skill.
- `/mcmmore top`: show compact top lists for every configured skill.
- `/mcmmore top <skill>`: show the detailed top list for one skill.
- `/mcmmore info`: show plugin info, version/build, starter commands, integration mode, and the docs URL.
- `/mcmmore validate` checks the five managed files without changing anything.
- `/mcmmore reload` validates and applies settings, restarts tracking and lists changed keys.
- `/mcmmore why <online-player> <skill>` checks current XP eligibility.
- `/mcmmore debug watch <online-player> [skill]` summarizes gains and blocked attempts privately for up to 30 seconds. Use `/mcmmore debug watch stop` to finish early.
- `/mcmmore reset <online-player> <skill|all>` previews the UUID, levels and XP. Submit the suggested command ending in `confirm <token>` within 30 seconds to reset the selected progress. Conversion spending and history stay intact.
- `/mcmmore debug [page]`: show admin diagnostics for status, build/runtime versions, commands, permissions, placeholders, config, health, players, and skills.
- `/mcmmore debug skills <add|set|remove> <online-player> <skill> <levels>`: mutate a player's custom skill level for live testing.
- `/mcmmore debug reload <all|config|conversion|locale>`: reload runtime state without using standalone reload-style commands.
- `/mcmmore debug set <config> <key> <value>`: set a guarded scalar or list value in `config.yml`, `conversion.yml`, `anti-exploit.yml`, `effects.yml`, or `Translations/Locale_EN.yml`, then reload runtime config.

The help output uses the prefix once as a header. Safe complete commands such as `/mcmmore stats`, `/mcmmore skills`, `/mcmmore help`, `/mcmmore info`, `/mcmmore top`, and `/mcmmore debug` are clickable in chat.

mcMMO itself registers `/mcmmoreloadlocale` and `/mcreloadlocale`. To avoid confusing those with `/mcmmore`, this plugin hides those mcMMO locale reload commands from non-admin tab suggestions by default with `commands.hide-mcmmo-reload-locale-suggestions: true`.

## Permissions

- `onembmcmmore.command.use`: allows `/mcmmore`, `stats`, `skills`, `help`, `activate`, and `info`. Activation also requires the skill permission. Default: true.
- `onembmcmmore.command.top`: allows `/mcmmore top`. Default: true.
- `onembmcmmore.command.convert`: allows using conversion commands when `conversion.yml` has conversion enabled. Default: true.
- `onembmcmmore.admin` grants validation, reload, reset and player diagnostics to staff. Operators have it by default.
- `onembmcmmore.skills.exploration`: allows earning Exploration XP when enabled. Default: false.
- `onembmcmmore.skills.aquatics`: allows earning Aquatics XP when enabled. Default: false.
- `onembmcmmore.skills.airborne`: allows earning Airborne XP when enabled. Default: false.
- `onembmcmmore.skills.defense`: allows earning Defense XP when enabled. Default: false.
- `onembmcmmore.skills.arcane`: allows earning Arcane XP when enabled. Default: false.
- `onembmcmmore.skills.husbandry`: allows earning Husbandry XP when enabled. Default: false.
- `onembmcmmore.skills.presence`: allows earning Presence XP when enabled. Default: false.
- `onembmcmmore.skills.action`: allows earning Action XP when enabled. Default: false.

Conversion also requires path permissions unless the sender has `onembmcmmore.admin`:

- `onembmcmmore.convert.<more-skill>`: allows opening conversion offers for one More skill.
- `onembmcmmore.convert.<more-skill>.<mcmmo-skill>`: allows converting that More skill into one native mcMMO target.

Conversion permission examples:

```text
lp group default permission set onembmcmmore.command.convert true
lp group default permission set onembmcmmore.convert.exploration true
lp group default permission set onembmcmmore.convert.exploration.mining true
lp group default permission set onembmcmmore.convert.exploration.excavation true
```

Skill permissions are always required for XP. A disabled skill never grants XP, even if a player already has its permission. If the skill is enabled later, players who already have `onembmcmmore.skills.<skillname>` can start earning it immediately.

LuckPerms example:

```text
lp group default permission set onembmcmmore.skills.exploration true
```

Any future configured skill uses the same permission pattern:

```text
onembmcmmore.skills.<skillname>
```

## Perks

Each configured parent skill can define milestone perks at levels `250`, `500`, and `1000`. Perks are intentionally simpler than mcMMO abilities: one activation command, one cooldown, short potion effects, and optional lunge movement.

Use:

```text
/mcmmore help exploration
/mcmmore activate exploration
```

Tab completion for `/mcmmore activate <skill>` suggests enabled skills that the sender has unlocked by permission and that have perks configured, even before the player reaches the first perk tier.

Default perk direction:

- Exploration: Speed II at 250, Speed III plus lunge at 500, Speed V plus stronger lunge at 1000.
- Aquatics: Dolphin's Grace and Water Breathing, scaling into Conduit Power at 1000.
- Airborne: Slow Falling and mobility bursts for elytra, riptide, levitation, wind-charge, and falling traversal. Disabled by default while tuning.
- Defense: short Resistance/Absorption activations for shield blocks and hostile hits survived. Disabled by default while tuning.
- Arcane: short Luck/Night Vision/Glowing activations for enchanting-table, anvil-combine, and Dragon Breath collection work. Disabled by default while economy checks are tuned.
- Husbandry: short Regeneration/Luck activations for successful animal breeding. Disabled by default while farm-density checks are tuned.
- Presence: an automatic record of eligible active play, with no activated perks. Disabled by default.
- Action: reserved for future wrecking/impact-style sources. Disabled by default.

## Eligibility

Custom skill XP and perk activation are survival-only. Creative, spectator, adventure, flying, non-mount vehicle movement, and dead players are blocked. Exploration can optionally count real ridable mounts through its `mounted_travel` source; boats, minecarts, and non-mount vehicles are ignored by code.

Presence applies the same eligibility rules and is stricter about activity. A qualifying sample needs either a recent server-visible action that resets Paper's idle timer, or real displacement while forward, backward, left, right, or jump input is currently held. The reset must be observed after joining, so Paper's freshly initialized idle timer is not mistaken for activity; movement qualifies only while it is actually sampled. Logging in and doing nothing, sleeping, vehicles, and blocked states do not advance its qualifying window. Passive movement or a held key against a wall is not activity evidence by itself, and teleport-sized jumps are rejected. By default, a full `60` qualifying seconds awards `1` Presence XP, interrupted progress resets, and the flat `60` XP level curve makes one level roughly one eligible active hour. Presence is disabled by default and has no perks.

New installations use `tracking.allow-god-mode: false`. Migration preserves an explicit `true`. Review it before deployment. Setting `enabled: false` stops XP, perks and conversion while keeping read-only commands and administration available.

With `tracking.block-vanished: true`, skill XP and perk activation are blocked when CMI reports that the player is vanished. The shared 1MB CMIAPI helper takes precedence when available. The direct CMI fallback is controlled by `tracking.use-cmi-player-state`.

## Placeholders

PlaceholderAPI placeholders use the unique identifier `onembmcmmore`.

- `%onembmcmmore_enabled%`: plugin master switch state.
- `%onembmcmmore_mcmmo_present%`: whether mcMMO is installed.
- `%onembmcmmore_mcmmo_enabled%`: whether mcMMO is enabled.
- `%onembmcmmore_cmiapi_bridge_available%`: whether the bridge is enabled in config and `1MB-CMIAPI-Lib` is running.
- `%onembmcmmore_cmiapi_bridge_registered%`: whether mcMMO More registered with the 1MB CMIAPI feature registry.
- `%onembmcmmore_cmiapi_bridge_status%`: short bridge status for debug scoreboards or admin views.
- `%onembmcmmore_skill_count%`: number of configured custom skills.
- `%onembmcmmore_mcmmo_power_level%`: native mcMMO power level read from mcMMO's API, or `0` when mcMMO is unavailable.
- `%onembmcmmore_power_level%`: sum of the player's configured custom skill levels.
- `%onembmcmmore_combined_power_level%`: native mcMMO power plus mcMMO More custom power for display-only scoreboards.
- `%onembmcmmore_level_<skill>%`: player's level for a skill.
- `%onembmcmmore_xp_<skill>%`: player's current XP toward the next level.
- `%onembmcmmore_xp_needed_<skill>%`: XP needed for the next level.
- `%onembmcmmore_xp_remaining_<skill>%`: remaining XP to the next level.
- `%onembmcmmore_total_xp_<skill>%`: player's total earned XP for a skill.
- `%onembmcmmore_source_xp_<skill>_<source>%`: player's total earned XP from one source under a parent skill.
- `%onembmcmmore_source_total_xp_<skill>_<source>%`: alias for source total XP.
- `%onembmcmmore_source_percent_<skill>_<source>%`: percent of the parent skill's total XP that came from one source.
- `%onembmcmmore_skill_enabled_<skill>%`: whether a skill is enabled in config.
- `%onembmcmmore_skill_icon_<skill>%`: configured Unicode icon for a skill.
- `%onembmcmmore_skill_display_<skill>%`: configured display name for a skill.
- `%onembmcmmore_skill_visual_<skill>%`: configured icon plus display name for a skill.
- `%onembmcmmore_skill_permission_<skill>%`: permission required to earn that skill.
- `%onembmcmmore_skill_unlocked_<skill>%`: whether the online player has that skill permission.
- `%onembmcmmore_perk_level_<skill>%`: highest unlocked perk milestone level, or `0`.
- `%onembmcmmore_perk_next_level_<skill>%`: next perk milestone level, or `0`.
- `%onembmcmmore_perk_cooldown_<skill>%`: remaining perk cooldown seconds for the player.
- `%onembmcmmore_top_name_<skill>_<rank>%`: leaderboard player name at rank 1-100.
- `%onembmcmmore_top_level_<skill>_<rank>%`: leaderboard level at rank 1-100.
- `%onembmcmmore_top_total_xp_<skill>_<rank>%`: leaderboard total XP at rank 1-100.

Placeholder examples:

```text
%onembmcmmore_combined_power_level%
%onembmcmmore_level_exploration%
%onembmcmmore_xp_remaining_aquatics%
%onembmcmmore_source_xp_exploration_running%
%onembmcmmore_source_percent_aquatics_diving%
%onembmcmmore_source_xp_arcane_dragon_breath%
%onembmcmmore_level_presence%
%onembmcmmore_source_xp_presence_active_play%
%onembmcmmore_skill_unlocked_airborne%
%onembmcmmore_skill_unlocked_defense%
%onembmcmmore_skill_unlocked_arcane%
%onembmcmmore_skill_unlocked_husbandry%
%onembmcmmore_perk_level_exploration%
%onembmcmmore_perk_cooldown_exploration%
%onembmcmmore_top_name_exploration_1%
%onembmcmmore_top_level_exploration_1%
```
