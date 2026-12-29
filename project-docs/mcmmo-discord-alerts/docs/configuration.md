# Configuration

The marked block in `examples/mcmmo-milestones.yml` contains two DiscordSRV entries. Copy both entries and their YAML anchors into the server's `alerts.yml`. Keep the standard rule above the gold rule.

## Trigger

Both rules listen for the same mcMMO event.

```text
com.gmail.nossr50.events.experience.McMMOPlayerLevelUpEvent
```

Use the fully qualified event name. The rules retain DiscordSRV's default handling of cancelled events.

## Milestone Condition

Each rule reads `%mcmmo_power_level%` for the event player. Missing, unresolved, zero, negative, malformed and out-of-range values fail the condition. A valid total is a positive decimal integer up to 2,147,483,647 without leading zeros.

| Power level | Selected rule | Result |
| --- | --- | --- |
| 24, 26, 49, 51 | Neither | Silent |
| 25, 50, 75, 125 | Standard | Green, top three |
| 100, 200, 900 | Standard | Green, top three and full profile |
| 1,000, 2,000 | Gold | Gold, trophy title, top three and full profile |

DiscordSRV 1.30.5 reads the embed color before evaluating message text. The standard condition requires a multiple of 25 and explicitly excludes multiples of 1,000. The gold condition accepts only multiples of 1,000. The shared description includes the full profile when the total ends in `00`.

The rules are exclusive for the same total. They read the current value at evaluation time and keep no player history. A jump from 24 to 26 can skip 25. Separate events that report the same qualifying total can each produce a message.

## Embed Layout

The first entry defines `&mcmmoWebhook` and `&mcmmoSummary`. The second references those values with `*mcmmoWebhook` and `*mcmmoSummary`. Both entries use the player's display name and power level in the linked title, the player's avatar as the thumbnail and the same progress commands.

The summary uses a folded YAML scalar (`>-`). Keep the expression lines at the same indentation with no blank lines inside `${...}`. DiscordSRV expects one line after YAML folding. The blank line before the progress hint separates it from the expression.

Each summary reads every skill once. It pairs each name with its numeric level, sorts a copy in descending order for `Top Skills` and uses the original order for `Full Profile`. Ties keep their original order. If any skill is missing or invalid, the card keeps its title and commands and points players to `/mcstats` instead of displaying incomplete rankings.

## Skill Coverage

| Group | Skill order | Java list slice |
| --- | --- | --- |
| Gathering | Mining, Excavation, Fishing, Herbalism, Woodcutting | `subList(0,5)` |
| Utility | Smelting, Acrobatics, Salvage, Repair, Alchemy | `subList(5,10)` |
| Combat | Swords, Archery, Taming, Axes, Unarmed, Tridents, Crossbows, Maces, Spears | `subList(10,19)` |

When adding a skill, update the list, slice boundaries, [placeholder reference](placeholders.md) and validator fixtures together. The final index of each slice is exclusive.

## Webhook Appearance

| Setting | 1MB value |
| --- | --- |
| Channel on both rules | `global` |
| Webhook name | `mcMMO` |
| Avatar | `https://omgboards.com/media/1MB-mcMMO-logo.png` |
| Standard color | `#869600` |
| Gold color | `#FFB800` |
| Title link | `https://omgboards.com/threads/260970/` |

## Custom Emotes

The formatter builds each 1MB emote name from `mcmmo` and the lowercase skill, for example `:mcmmomining:` and `:mcmmocrossbows:`. Keep these names when replacing artwork. DiscordSRV resolves them using the destination server's emotes.

## Reload Behavior

Run `./scripts/validate.sh` after updating the example and any local copies. Follow the [installation guide](installation.md) for a controlled reload and test.
