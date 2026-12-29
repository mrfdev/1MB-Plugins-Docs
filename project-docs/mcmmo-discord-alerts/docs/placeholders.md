# Placeholders

The two milestone rules use PlaceholderAPI values for the player who triggered the level-up. The shared formatter constructs each skill key from the lowercase skill name and reads it once per summary. For example, `Mining` produces `%mcmmo_level_mining%` and the 1MB emote `:mcmmomining:`.

## Power Level

| Placeholder | Meaning |
| --- | --- |
| `%mcmmo_power_level%` | Current total power level. Used for the conditions, title and full-profile decision. |

## Gathering Skills

| Placeholder | Skill |
| --- | --- |
| `%mcmmo_level_excavation%` | Excavation |
| `%mcmmo_level_fishing%` | Fishing |
| `%mcmmo_level_herbalism%` | Herbalism |
| `%mcmmo_level_mining%` | Mining |
| `%mcmmo_level_woodcutting%` | Woodcutting |

## Utility Skills

| Placeholder | Skill |
| --- | --- |
| `%mcmmo_level_acrobatics%` | Acrobatics |
| `%mcmmo_level_alchemy%` | Alchemy |
| `%mcmmo_level_repair%` | Repair |
| `%mcmmo_level_salvage%` | Salvage |
| `%mcmmo_level_smelting%` | Smelting |

## Combat Skills

| Placeholder | Skill |
| --- | --- |
| `%mcmmo_level_archery%` | Archery |
| `%mcmmo_level_axes%` | Axes |
| `%mcmmo_level_crossbows%` | Crossbows |
| `%mcmmo_level_maces%` | Maces |
| `%mcmmo_level_swords%` | Swords |
| `%mcmmo_level_spears%` | Spears |
| `%mcmmo_level_taming%` | Taming |
| `%mcmmo_level_tridents%` | Tridents |
| `%mcmmo_level_unarmed%` | Unarmed |

## DiscordSRV Placeholders

The embed also uses DiscordSRV placeholders such as `{displayname}` and `{embedavatarurl}` for player-facing display.

## Missing or invalid values

- An invalid power level or zero suppresses the announcement.
- A skill level of zero is valid. An empty, unresolved, negative, non-integer or out-of-range skill value replaces the entire skill section with a short message. The milestone title and progress commands still appear.
- Use the [test commands](commands.md#maintainer-commands) to check registration. The fallback handles invalid values returned by PlaceholderAPI. A missing plugin or an exception in an expansion still needs investigation.
