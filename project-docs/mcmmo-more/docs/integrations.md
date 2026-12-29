# Integrations

## mcMMO

mcMMO is optional. More owns its custom skills and player data. Native mcMMO power and level conversion use mcMMO’s API when installed.

Use these mcMMO More equivalents:

| Native mcMMO Need | mcMMO More Command Or Placeholder |
| --- | --- |
| View custom stats | `/mcmmore stats` |
| View custom top lists | `/mcmmore top` or `/mcmmore top <skill>` |
| View power for enabled More skills | `/mcmmore stats` |
| Display power across all configured More skills | `%onembmcmmore_power_level%` |
| Display native plus More power | `%onembmcmmore_combined_power_level%` |

Conversion, when enabled, uses mcMMO's public ExperienceAPI reflectively to validate native targets, read current levels and caps, and grant native levels after confirmation.

## PlaceholderAPI

PlaceholderAPI is optional. When installed, mcMMO More registers the `onembmcmmore` expansion.

The expansion reads live Bukkit, permission and skill state on the primary
thread. A worker calling PlaceholderAPI requests that work from Paper and waits
up to 250 ms. Cancellation, shutdown or a timeout leaves the placeholder
unresolved. Prefer primary-thread requests for frequently refreshed displays.
Top lists combine stored scores and current online progress.

Offline native power uses mcMMO's UUID API on a worker. More returns zero while
the first lookup is pending, caches the result for 30 seconds and drops it on
join. There are at most four concurrent requests and 256 cached UUIDs. These
display values never authorize a conversion.

See [placeholders.md](placeholders.md) for the full list.

## CMI, CMILib, And 1MB-CMIAPI-Lib

CMI and CMILib are optional soft dependencies.

When CMI is present and enabled, mcMMO More can block XP and perk activation for CMI vanished or god-mode players according to config. The plugin prefers shared player-state helper access through `1MB-CMIAPI-Lib` when the shared bridge is enabled and provides state. `tracking.use-cmi-player-state` controls the direct CMI fallback.

When `1MB-CMIAPI-Lib` is installed, mcMMO More can register itself as the `mcmmomore` feature for shared 1MB diagnostics. The add-on still remains standalone and continues to own its commands, configs, skills, and playerdata.

## LuckPerms

mcMMO More uses Bukkit permission checks. Staff can grant command, skill, and conversion permissions through LuckPerms.

Example:

```text
lp group default permission set onembmcmmore.skills.exploration true
```

## Vault

The integrated smoke fixture includes Zrips Vault for the CMI economy stack. mcMMO More uses the mcMMO API to deliver converted levels. See the tested integrations for exact versions.
