# Troubleshooting

## Start Here

Run:

```text
/mcmmore info
/mcmmore debug status
```

`/mcmmore info` shows the player-facing plugin info, version/build, starter commands, and official docs URL.

`/mcmmore debug status` shows runtime Java, server version, Paper target, build metadata, dependency plugin versions, PlaceholderAPI expansion state, and CMIAPI bridge state.

## Players Do Not Earn XP

For an online player, run `/mcmmore why Steve exploration`. Keep the full
username, including a leading Bedrock dot. The result checks the current
rank, skill settings, XP rates, level cap and player state. Use
`/mcmmore debug inspect Steve` to compare all skills. Offline records show
stored progress only.

If eligible, run `/mcmmore debug watch Steve exploration` and ask the player
to try the activity. Only the watching admin receives a summary every two
seconds when there is activity. A watch lasts up to 30 seconds. Another
watch replaces it. Use `/mcmmore debug watch stop` to end it early.
Unrecognized actions and events cancelled before the plugin sees them can
produce no report. A watch neither awards XP nor bypasses the filters.

Under the default Aquatics rules, eight consecutive flat swimming samples
can earn XP. A qualifying dive restores flat swimming credit. Distance,
water, repeated-path and region checks still apply.

Check:

- Is the plugin enabled in `config.yml`?
- Is the skill enabled in `config.yml`?
- Does the player have `onembmcmmore.skills.<skill>`?
- Is the player in the required game mode?
- Is the player vanished or in god mode while config blocks that state?
- Is the activity an enabled source under the parent skill?
- Are anti-exploit checks filtering the activity?

## Presence Does Not Award XP

Presence is disabled by default. Check all of the following:

- `skills.presence.enabled` is `true` in `config.yml`.
- The `active_play` source is enabled.
- The player has `onembmcmmore.skills.presence`.
- The player remains alive, online, in the required game mode, and outside any blocked vanish or god-mode state.
- The player is not sleeping.
- Paper recently observed idle-reset activity, or the player actually moved while supplying movement input.
- The player completed the full award window. The default is 60 qualifying seconds for 1 XP.

Raw online time does not qualify. Vehicles are always blocked for Presence. Passive movement and holding a movement key while blocked against a wall do not establish activity on their own.

With `require-activity-after-join: true`, Paper's low idle duration immediately after login is not enough. Presence must observe a real idle reset in that session, or the player must continue deliberate movement on each qualifying sample.

By default, an incomplete Presence window resets whenever the player becomes ineligible. For example, 50 qualifying seconds followed by sleeping, entering a blocked state, or losing permission does not leave 50 seconds banked for later.

With the default formula of 60 base XP and zero growth, one Presence level takes about one eligible active hour. Presence has no activated perks, so `/mcmmore activate presence` is not an XP troubleshooting step.

## `/mcstats` Does Not Show These Skills

That is expected. mcMMO More skills are not native mcMMO skills.

Use:

```text
/mcmmore stats
```

For power displays, use:

```text
%onembmcmmore_power_level%
%onembmcmmore_combined_power_level%
```

## `/mctop` Does Not Show These Skills

That is expected. Use:

```text
/mcmmore top
/mcmmore top <skill>
```

## Conversion Is Disabled

Conversion is disabled by default in `conversion.yml`.

To test in a disposable instance, run `/mcmmore debug set conversion enabled true`
and wait for the acknowledgement. The command applies the change. Use
`/mcmmore debug reload conversion` only after a manual edit to the file.
Check `/mcmmore debug health` for holds and turn conversion off when finished.

Players also need `onembmcmmore.command.convert` and the relevant conversion path permissions.

## PlaceholderAPI Values Are Empty

Check:

- PlaceholderAPI is installed and enabled.
- `/mcmmore debug status` shows the expansion as registered.
- The placeholder uses the `onembmcmmore` identifier.
- Dynamic placeholders use a configured skill id.
- Player-specific placeholders are being resolved for a player.

Presence examples are:

```text
%onembmcmmore_level_presence%
%onembmcmmore_source_xp_presence_active_play%
```

## Missing Defaults Warning

The plugin repairs missing YAML defaults and comments from bundled resources. If a bundled resource cannot be found, rebuild the jar and confirm the YAML files are present under `src/main/resources/`.
