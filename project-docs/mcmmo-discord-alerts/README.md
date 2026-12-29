# mcMMO Discord Alerts

## What This Provides

| Example power levels | Announcement |
| --- | --- |
| 25, 50, 75, 125 | Top three skills with 1MB emotes |
| 100, 200, 900 | Top three and the full 19-skill profile |
| 1,000, 2,000, 3,000 | Gold trophy announcement with the full profile |

Each qualifying total selects one announcement. Every card includes the player's name, power level, mcMMO help link and commands. An unavailable skill replaces the skill section with a short hint to check `/mcstats`.

The central docs site imports this configuration under its custom server plugin category. The public guide covers only the player-visible mcMMO feature. Keep the larger `alerts.yml` private because it also contains operational alerts. The optional `MinecraftDayStart/` example is independent.

## mcMMO Alert Behavior

Both rules listen to `com.gmail.nossr50.events.experience.McMMOPlayerLevelUpEvent`. The current `%mcmmo_power_level%` must be a positive multiple of 25. A jump from 24 to 26 skips the announcement. The rules share a formatter that reads each skill once, sorts numerically and reuses those values for the full profile.
