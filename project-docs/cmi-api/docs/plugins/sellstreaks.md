# SellStreaks

## Purpose

SellStreaks is a player-fun plugin that rewards players for varied CMI selling, daily market goals, and healthier sell behavior. It tracks today's CMI sell profile for each player, shows the next variety reward threshold, and gives staff a small daily market-goal tool.

Version 1 uses command output instead of a CMILib inventory GUI. The core sell-event tracking and reward rules are intentionally testable first; a GUI can be added as a second-depth pass once the economy behavior feels right.

## Features

- Listen to `CMIPlayerItemsSellEvent`.
- Track daily sell events, item count, payment total, unique materials, material amounts, and one-item spam streaks.
- Reset player sell profiles automatically when the calendar date changes.
- Store long-lived SellStreak data inside shared UUID playerdata.
- Load and save daily market goals in the feature data folder.
- Let staff set a daily goal with `/sellstreak admin setgoal <material> <amount>`.
- Reward configurable variety thresholds such as `3:25`, `5:75`, and `10:200`.
- Reward completed daily material goals.
- Enforce a configurable daily reward cap per player.
- Ignore configured materials from SellStreak tracking and rewards.
- Pause reward progress when a player keeps repeating one single-material sell past the configured spam streak limit.
- Use Vault economy, usually backed by CMI economy, for money rewards when enabled.
- Read CMI worth values for daily goal display.
- Register command, permission, placeholder, and config metadata with `1MB-CMIAPI-LIB`.

## Player FAQ

### Is this the same progress as AutoSell?

No. SellStreaks listens for successful CMI item sales and maintains its own goals. Check `/sellstreak status`; do not assume an AutoSell sale also counts here.

### How do I claim a SellStreaks reward?

There is no separate claim command. When rewards are enabled, qualifying CMI sales trigger them automatically. `/sellstreak goals` shows what to work toward.

### Why did repeated sales stop giving rewards?

Daily reward caps, material exclusions, and variety requirements can limit progress. Selling the same material repeatedly is not an unlimited reward source; check your status and goals.

### Do daily goals carry over to tomorrow?

Daily goals and daily limits use the server’s calendar day and reset for the next day. Check `/sellstreak status` for the current day’s progress.

## Commands

```text
/sellstreak
/sellstreak info
/sellstreak status
/sellstreak goals [page]
/sellstreak top [page]
/sellstreak admin inspect <player>
/sellstreak admin setgoal <material> <amount>
/sellstreak admin reload
```

SellStreaks intentionally registers no aliases. Use `/sellstreak`.

Useful examples:

```text
/sellstreak
/sellstreak info
/sellstreak goals
/sellstreak top
/sellstreak admin inspect Alex
/sellstreak admin setgoal DIAMOND 16
/sellstreak admin setgoal minecraft:emerald 32
```

Global library examples:

```text
/1mblib debug plugin sellstreaks
/1mblib debug plugin sellstreaks all
/1mblib debug clean playerdata plugin sellstreaks --dry-run
/1mblib config sellstreaks
/1mblib config set sellstreaks rewards.enabled false
/1mblib config set sellstreaks anti-spam.max-one-item-streak 8
/1mblib translations reload
```

## Permissions

```text
onembcmi.sellstreaks.use
onembcmi.sellstreaks.goals
onembcmi.sellstreaks.top
onembcmi.sellstreaks.admin
onembcmi.sellstreaks.admin.setgoal
onembcmi.sellstreaks.admin.reload
```

## Placeholders

```text
%onembcmi_sellstreaks.enabled%
%onembcmi_sellstreaks.date%
%onembcmi_sellstreaks.sell_events%
%onembcmi_sellstreaks.items%
%onembcmi_sellstreaks.payment%
%onembcmi_sellstreaks.unique_materials%
%onembcmi_sellstreaks.goals.completed%
%onembcmi_sellstreaks.goals.total%
%onembcmi_sellstreaks.next.variety.threshold%
%onembcmi_sellstreaks.one_item_spam_streak%
%onembcmi_sellstreaks.runtime.rewards%
%onembcmi_sellstreaks.runtime.reward_total%
%onembcmi_sellstreaks.cache.size%
```
