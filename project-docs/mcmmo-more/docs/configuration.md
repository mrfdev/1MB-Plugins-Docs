# Configuration

## Files

| File | Purpose | Reload |
| --- | --- | --- |
| `config.yml` | Master switch, commands, integrations, tracking, XP formula, perks, and skill definitions. | `/mcmmore reload` or `/mcmmore debug reload config` |
| `anti-exploit.yml` | Movement, event, and active-play filters for XP sources. | `/mcmmore reload` or `/mcmmore debug reload config` |
| `effects.yml` | Cosmetic milestone particle/sound templates. | `/mcmmore reload` or `/mcmmore debug reload config` |
| `conversion.yml` | More-levels to native mcMMO-levels conversion rules. | `/mcmmore reload` or `/mcmmore debug reload conversion` |
| `Translations/Locale_EN.yml` | Player-facing messages and prefix hover/click text. | `/mcmmore reload` or `/mcmmore debug reload locale` |

## Main Config Sections

- `enabled`: master switch for the add-on.
- `commands.hide-mcmmo-reload-locale-suggestions`: hides mcMMO's `/mcmmoreloadlocale` and `/mcreloadlocale` suggestions from non-admin players.
- `integrations.cmiapi-lib.enabled`: optional registration with `1MB-CMIAPI-Lib`.
- `tracking`: sampling, autosave, game-mode, god-mode, CMI vanish/god checks, and movement bounds. `tracking.use-cmi-player-state` controls the direct CMI fallback. Disable it and `integrations.cmiapi-lib.enabled` to turn off both CMI state sources.
- `formula`: default max level and XP growth settings.
- `perks`: global perk toggle and default cooldown.
- `messages`: runtime message toggles such as actionbar XP feedback.
- `skills`: configured parent skills, sources, icons, display names, XP rules, and perk tiers.

## Skill Model

Configured parent skills are stable public IDs, such as `exploration`, `aquatics`, `airborne`, `defense`, `arcane`, `husbandry`, and `presence`.

Sources feed their parent skill. For example:

- Exploration can include walking, running, sneaking, jumping, and mounted travel.
- Aquatics can include swimming and diving.
- Arcane can include enchanting, anvil work, grindstone work when enabled, and Dragon Breath bottle collection.
- Presence uses the `active_play` source to reward qualifying active-play windows.

Skill XP still requires both the skill to be enabled and the player to have `onembmcmmore.skills.<skill>`.

For movement sources, `xp-per-meter` is a distance rate. For non-movement sources, including event-backed skills and Presence, each source's `xp-per-meter` is a weight retained by the shared skill schema. The parent skill value is only the default used when a source omits its own weight. Presence's actual time rate comes from `skills.presence.sources.active_play.xp-per-minute` in `anti-exploit.yml`.

## Presence Active Play

Presence is configured under `skills.presence` but is disabled by default. Enabling it also requires granting `onembmcmmore.skills.presence`; the `active_play` source is enabled by default. Presence records eligible play automatically and intentionally has no activated perks.

The default formula is `base-xp: 60.0` with `xp-growth: 0.0`. Together with `xp-per-minute: 1.0`, every Presence level costs 60 XP and therefore represents approximately one eligible active hour.

Presence timing and anti-AFK rules live under `skills.presence.sources.active_play` in `anti-exploit.yml`:

- `checks-enabled: true` enables the Presence-specific activity and sleeping checks.
- `xp-per-minute: 1.0` sets the time rate before the shared source weight and multiplier are applied.
- `award-interval-seconds: 60` requires a full 60-second qualifying window before XP is awarded.
- `idle-grace-seconds: 60` treats a Paper idle-reset action as recent for 60 seconds.
- `require-activity-after-join: true` prevents joining or reconnecting from qualifying by itself.
- `reset-progress-when-ineligible: true` discards a partial window when any sample becomes ineligible instead of pausing it for later.
- `allow-sleeping: false` prevents sleeping time from qualifying.
- `min-distance-per-sample` and `max-distance-per-sample` bound deliberate movement and reject stationary jitter or teleport-sized samples.

Keep global, Presence, and `active_play` anti-exploit `enabled` values plus `checks-enabled` set to `true` for the default anti-AFK behavior. Those anti-exploit switches control filtering; turning one off bypasses Presence-specific activity checks rather than disabling the skill source. To stop earning, disable `skills.presence.enabled` or `skills.presence.sources.active_play.enabled` in `config.yml`.

After joining, a player must demonstrate activity. A sample qualifies when the player has either performed a recent action that Paper recognizes as resetting its idle timer, or has real displacement while movement input is currently held. Presence tracks an observed idle reset separately, so Paper's newly initialized low idle duration after login is not mistaken for an action; movement only qualifies the samples where it is actually present. A held key against a wall and passive transport do not qualify as activity evidence on their own; ordinary AFK time without a recent qualifying action does not qualify.

If a player loses permission, the next sample stops credit. With
`reset-progress-when-ineligible: false`, the qualifying ticks pause until
permission and fresh activity return. With the default `true`, they reset.
In both cases activity observed before or while denied cannot be reused.

The shared skill-eligibility checks still apply throughout the window: the player must be online, alive, in the required game mode, not flying, not in a vehicle, not blocked by CMI vanish, and not blocked by the configured god-mode policy. Presence grants fixed configured tracking-tick credit per successful sample and preserves any counter remainder when an award interval completes. If `tracking.sample-interval-ticks` is too coarse to provide at least two samples inside the enabled Presence award interval, and also the idle-grace window while activity checks are effective, the runtime period is clamped to half the shorter applicable window and the plugin logs a warning. It does not convert delayed wall-clock time into extra credit, so a lag spike or stalled scheduler cannot catch up an award afterward.

## Runtime Editing

Run `/mcmmore validate` after editing files. It checks all five documents
against the bundled defaults in memory. It applies no changes, creates no
files and leaves pending confirmations alone. Missing files use bundled
defaults for this check. Fix the reported file and key, then validate again.
For broken YAML, look for the reported line and column.

When ready, run `/mcmmore reload`. The plugin reports how many settings
changed and names up to three without printing their values. If a check
fails, the previous settings remain active. Invalid startup files prevent
tracking from starting, except that invalid conversion rules in otherwise
readable YAML disable conversion alone. Review the log before opening access.

Known keys require the expected YAML type. Use `true` or `false` for
switches, whole numbers for intervals and finite numbers for XP rates.
Validation covers skill and source identifiers, ranges, list entries,
effect names, template references, inherited movement limits and enabled
conversion paths. An exchange must be able to meet its minimum spend within
the maximum grant. Unrecognized extension keys are preserved.

Use distinct IDs after case and hyphen normalization. The skill ID `all`
is reserved for reset previews. The maximum level is limited to 1,000,000
to bound level calculations. XP formula inputs are limited to `1e100` to
avoid arithmetic overflow. These limits leave the default progression unchanged.

`/mcmmore debug set <config> <key> <value>` supports guarded scalar and list edits for known keys only. It is intended for safe live testing, not as a full YAML editor.

Wait for acknowledgement after each change. A second edit during a pending
update is refused. Malformed YAML and linked config files are rejected. The
plugin reads a fresh set of documents before applying a full reload. Existing
values, unknown keys and explicit comments are retained.

Choose a list operation and supply a value when adding or removing an entry.

```text
list:add <value>
list:remove <value>
list:clear
```
