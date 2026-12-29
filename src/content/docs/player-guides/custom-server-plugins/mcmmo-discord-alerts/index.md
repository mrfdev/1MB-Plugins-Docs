---
title: "mcMMO Discord Alerts Guide"
description: "Celebrates mcMMO progress in Discord with top skills every 25 power levels, full profiles every 100 and gold cards every 1,000."
---

## Introduction

The 1MoreBlock Discord celebrates your mcMMO progress in the linked server chat. Train any mcMMO skill and use `/mcstats` to see your total power level.

## How Players Use It

| When you land on | What appears in Discord |
| --- | --- |
| A multiple of 25, like 75 or 125 | A short card with your top three skills |
| A multiple of 100, like 100 or 500 | Your top three plus a full profile of all 19 skills |
| A multiple of 1,000, like 1,000 or 2,000 | A gold trophy celebration with your top three and full profile |

You get the highest matching card. At 1,000, for example, you get a single gold celebration. The alert checks the total after leveling up. Going from 24 straight to 26 skips 25.

## Available Features

- Shows the player and their new mcMMO power level.
- Highlights the top three mcMMO skills at the time of the milestone.
- Groups the full profile into Gathering, Utility and Combat at every 100 levels.
- Uses custom 1MoreBlock Discord emotes for mcMMO skills where available.
- Links to the [mcMMO help thread](https://omgboards.com/threads/260970/) from the title.

## Quick Start

1. Join the Minecraft server.
2. Train mcMMO skills through normal gameplay.
3. Check your progress with `/mcstats`.
4. Reach a power-level milestone.
5. Look for the announcement in Discord.

## Commands

The progress hint lists these commands.

- `/mcstats` shows your mcMMO stats.
- `/mcrank` shows your mcMMO rankings.
- `/mctop` shows top mcMMO players.
- `/mcstats discord` shows mcMMO progress with Discord-oriented formatting when available.

Announcements are automatic. The alert adds no `/mcstats info` command. Use `/mcstats` to check your progress.

## Permissions or Rank Requirements

The alert itself does not add a new player permission. If you can use mcMMO and the related mcMMO commands on the server, your progress can be included when the alert milestone condition is met.

Access to individual mcMMO commands may still depend on normal server permissions, ranks, or mcMMO configuration.

## Rewards, Costs, Limits, and Cooldowns

The Discord alert is informational only.

- It does not grant extra rewards.
- It does not charge players.
- It does not change mcMMO XP gain.
- It only posts at 25-power-level intervals to avoid clutter.

## Placeholders

The alert uses mcMMO PlaceholderAPI values behind the scenes, including the total power level and individual skill levels. Players do not need to type these placeholders.

## Important Notes

- The top skills are calculated at the moment the alert fires.
- Tied skills keep their order in the full profile.
- If you see “Skill summary unavailable,” the milestone still counts. Check your stats in game with `/mcstats`.
- The grouped skill rows can wrap on smaller screens.

## Related Features

- mcMMO skill progression
- DiscordSRV linked chat
- PlaceholderAPI-powered server displays

## Technical Documentation

Maintainers can find setup details in the project documentation.

- [Configuration](https://github.com/mrfdev/1MB-Plugins-Docs/blob/main/project-docs/mcmmo-discord-alerts/docs/configuration.md)
- [Installation](https://github.com/mrfdev/1MB-Plugins-Docs/blob/main/project-docs/mcmmo-discord-alerts/docs/installation.md)
- [Integrations](https://github.com/mrfdev/1MB-Plugins-Docs/blob/main/project-docs/mcmmo-discord-alerts/docs/integrations.md)
- [Troubleshooting](https://github.com/mrfdev/1MB-Plugins-Docs/blob/main/project-docs/mcmmo-discord-alerts/docs/troubleshooting.md)

## Reference Links

- [Technical overview](https://github.com/mrfdev/1MB-Plugins-Docs/blob/main/project-docs/mcmmo-discord-alerts/README.md)
- [Technical documentation folder](https://github.com/mrfdev/1MB-Plugins-Docs/tree/main/project-docs/mcmmo-discord-alerts/docs/)
