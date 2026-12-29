---
title: "1MB mcMMO More Guide"
description: "Adds 1MoreBlock-owned grindable skills alongside mcMMO without patching mcMMO itself."
---

## Introduction

1MB mcMMO More adds extra 1MoreBlock skills next to mcMMO. These skills are tracked by this add-on, so they do not appear inside normal mcMMO commands such as `/mcstats` or `/mctop`.

Use `/mcmmore info` in game to see the installed version, starting commands, and the official documentation link.

## How Players Use It

You earn mcMMO More XP by doing enabled activities while your rank has permission for that skill. For example, Exploration can reward natural travel, Aquatics can reward water movement, and Presence can reward eligible active play when staff enable it.

Staff can enable more skill groups over time. If you already have the permission for a skill that is currently disabled, you start earning that skill once staff turn it on.

## Available Features

- Exploration: land movement such as walking, running, sneaking, jumping, and mounted travel when enabled.
- Aquatics: swimming and diving when enabled.
- Airborne: flight-like movement such as elytra, riptide, levitation, wind-charge, and falling routes when enabled.
- Defense: surviving shield blocks, hostile hits, and projectiles when enabled.
- Arcane: enchanting, anvil work, and Dragon Breath bottle collection when enabled.
- Husbandry: successful animal breeding when enabled.
- Presence: sustained eligible active play at a deliberately low rate when enabled. Presence is disabled by default.
- Action: reserved for a future activity theme.

## Quick Start

1. Run `/mcmmore info` to confirm the add-on is loaded and to open the docs link.
2. Run `/mcmmore stats` to see your levels in enabled mcMMO More skills.
3. Run `/mcmmore skills` to see configured skills and whether they are enabled.
4. Run `/mcmmore help <skill>` to learn what that skill does and what perks it unlocks.
5. Run `/mcmmore top` to see top lists for all mcMMO More skills.

## Commands

- `/mcmmore info`: show plugin info, version/build, starter commands, and docs.
- `/mcmmore stats`: show your levels and XP for enabled mcMMO More skills.
- `/mcmmore skills`: list configured skill groups.
- `/mcmmore help`: show commands available to you.
- `/mcmmore help <skill>`: explain a skill and its perk tiers.
- `/mcmmore activate <skill>`: activate your best unlocked perk for that skill.
- `/mcmmore top`: show compact top lists for every configured skill.
- `/mcmmore top <skill>`: show the top list for one skill.
- `/mcmmore skills convert`: show conversion options when conversion is enabled.
- `/mcmmore skills convert <skill>`: show the native mcMMO targets available for one More skill.
- `/mcmmore skills convert <skill> <mcmmo-skill>`: quote a conversion when available.
- `/mcmmore skills convert <skill> <mcmmo-skill> confirm <token>`: confirm the exact quoted conversion.
- `/mcmmore convert`: shorter form of `/mcmmore skills convert`, with the same optional arguments.

## Permissions Or Rank Requirements

Your rank must have the matching skill permission before you can earn XP:

```text
onembmcmmore.skills.<skill>
```

Example:

```text
onembmcmmore.skills.exploration
```

Having a permission does not force a skill to be active. If the skill is disabled by staff, it will not grant XP until staff enable it.

Presence follows the same two-part rule: staff must enable the Presence skill, and your rank must have `onembmcmmore.skills.presence`. Neither setting is enough on its own.

## Rewards, Costs, Limits, And Cooldowns

Skills can unlock simple perks at levels 250, 500, and 1000. Perks are activated with `/mcmmore activate <skill>` and then go on cooldown.

The default perk themes are:

- Exploration: short speed and movement bursts.
- Aquatics: short water movement and breathing effects.
- Airborne: short fall-control and mobility effects.
- Defense: short defensive effects.
- Arcane: short focus-style utility effects.
- Husbandry: short calm/regeneration-style effects.

Presence has no activated perks. It records eligible active play only.

When staff enable conversion and grant your rank access to a conversion path, the quote shows what you spend and how many native mcMMO levels you receive. Click `[Confirm]` or run the command shown in chat before the quote expires. Under the default rules, the More level shown in your stats stays the same and the spent levels are deducted from your eligible conversion balance.

Confirm once and wait for the result. If you die, change worlds, leave the
server or let the quote expire before confirming, request a fresh quote.
If the server says a conversion is pending or needs review, keep any
transaction ID it shows and ask staff for help. Do not retry the exchange.

## How Presence Works

Presence is disabled by default. When staff enable it and grant your rank the matching permission, its `active_play` source grants 1 XP for each completed qualifying minute.

The default Presence formula uses 60 base XP and no growth. This means one level represents about one eligible active hour at the default rate.

A sample qualifies when either of these is true:

- Paper recently observed an action that resets its idle timer, such as interacting, digging, placing, changing held items, swinging an arm, chatting, or using an entity.
- You actually moved while supplying movement input.

Raw online time is not enough. Passive movement or holding a movement key against a wall does not prove activity by itself. Sleeping, vehicles, idle time without recent qualifying action, and states blocked by the normal Survival, vanish, or god-mode rules do not count.

Paper's newly initialized idle timer is not accepted as activity after login. With the default post-join check, Presence must observe a real idle-timer reset in the current session before its grace period can qualify stationary samples; deliberate movement qualifies only the samples where that movement is present.

Presence awards complete 60-second windows. By default, becoming ineligible resets the current window. If staff allow partial progress to pause while you lack permission, you still need fresh activity after permission returns.

## Placeholders

Scoreboards may use PlaceholderAPI values from this add-on. The most common ones are:

- `%onembmcmmore_power_level%`: your total across all configured mcMMO More skills, including retained levels in disabled skills.
- `%onembmcmmore_combined_power_level%`: native mcMMO power plus that configured-skills total for display.
- `%onembmcmmore_level_<skill>%`: your level for a skill.
- `%onembmcmmore_xp_remaining_<skill>%`: XP left until the next level.
- `%onembmcmmore_level_presence%`: your Presence level.
- `%onembmcmmore_source_xp_presence_active_play%`: your total Presence XP from eligible active play.
- `%onembmcmmore_top_name_<skill>_<rank>%`: top player name for a skill rank.

## Important Notes

- Normal mcMMO commands do not show mcMMO More skills.
- Use `/mcmmore stats` instead of `/mcstats` for these custom skills.
- Use `/mcmmore top` instead of `/mctop` for these custom leaderboards.
- Creative, spectator, vanished, or otherwise blocked states may stop XP or perk activation.
- Staff can tune skills, perks, conversion, and feedback over time.

## Related Features

mcMMO More is designed to live next to mcMMO. Native mcMMO levels remain owned by mcMMO, while this add-on owns its own custom skills and playerdata.

## Technical Documentation

Technical docs: https://docs.1moreblock.com/custom-server-plugins/mcmmo-more/

## Reference Links

- [Technical overview](https://github.com/mrfdev/1MB-Plugins-Docs/blob/main/project-docs/mcmmo-more/README.md)
- [Technical documentation folder](https://github.com/mrfdev/1MB-Plugins-Docs/tree/main/project-docs/mcmmo-more/docs/)
