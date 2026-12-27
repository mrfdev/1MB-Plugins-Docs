# JourneyMap

## Purpose

JourneyMap turns playtime into a light player-facing progress map with eras, badges, milestones, and optional rewards.

It does not replace CMI playtime tracking. It reads playtime from configured CMI PlaceholderAPI placeholders when PlaceholderAPI is available, falls back to Paper's playtime statistic when configured, then stores only this plugin's progress state in shared 1MB Library playerdata.

The intended use is a friendly `/journeymap` page where players can see where they are in the server's long story:

- current playtime era
- current badge
- earned milestones
- next milestone and remaining time
- optional one-time milestone rewards

## Features

- Configurable milestone list with id, era, badge, required hours, description, and optional reward commands.
- Playtime source priority from configured PlaceholderAPI candidates such as `%cmi_user_playtime_seconds%`.
- Paper statistic fallback through `Statistic.PLAY_ONE_MINUTE` when CMI/PAPI output is not available.
- Shared playerdata storage for earned milestones, claimed rewards, max known playtime, source, and last refresh time.
- Player commands for status, milestones, rewards, claiming, and refreshing.
- Admin inspect command for cached/online player data.
- Optional automatic reward claiming when rewards are enabled and `rewards.require-claim` is false.
- Registered command, permission, placeholder, config, and debug metadata for `/1mblib debug plugin journeymap all`.

## Progression previews

`/journeymap path` shows your saved badge, the next badge and era, its actual configured payoff, and one later milestone. `/journeymap path chat` provides the same short path in chat; normal status replies also use it. **Check my playtime**, **All journey badges**, **Review rewards**, and **Choose a focus** lead to the existing feature actions.

Choose **Your Journey** in [the main menu](menu.md) to open `/journeymap path` while this feature is active and you have access. The path's nether star beside the close button returns to `/menu` when available.

The preview uses saved progress from the last check. It never refreshes playtime, grants a badge, claims a reward, or changes a focus merely by opening. If the profile has not been checked in this session, it asks you to check instead of assuming zero progress. Meeting a threshold without a recorded badge asks for a fresh check; a saved earned badge stays earned if thresholds change. Reward-disabled and badge-only milestones say so. No later milestone is invented when the configured path ends. See [Progression previews](../progression-previews.md).

## Player FAQ

### Is JourneyMap a map or minimap?

No. This server feature tracks your playtime journey through eras, badges, and milestones. Open `/journeymap` to see your progress.

### How can I see what comes next?

Open `/journeymap path` for your saved badge, the next milestone and one later goal. `/journeymap path chat` is the text version. Use **Check my playtime** to refresh progress, or **Choose a focus** to follow a badge through `/next`.

### Why has my playtime milestone not appeared yet?

Use `/journeymap status` to check the recorded playtime and `/journeymap refresh` to request an update. Progress depends on the server’s playtime source and configured milestone thresholds.

### How do I collect a milestone reward?

Check `/journeymap rewards`. When rewards and manual claiming are enabled, use `/journeymap claim <id>` or `/journeymap claim all`. Earning a badge does not always include a reward; staff choose which milestones pay out.

### Can I claim the same milestone every day?

No. Earned milestones and claimed rewards are stored as lasting progress. A playtime milestone is not a daily repeatable quest.

## Commands

```text
/journeymap
/journeymap help
/journeymap status
/journeymap path [chat]
/journeymap milestones [page]
/journeymap rewards [page]
/journeymap claim [id|all]
/journeymap refresh
/journeymap admin inspect <player>
/journeymap admin reload
```

Aliases:

```text
/jmap
/playjourney
```

Global library examples:

```text
/1mblib debug plugin journeymap
/1mblib debug plugin journeymap commands
/1mblib debug plugin journeymap permissions
/1mblib debug plugin journeymap placeholders
/1mblib debug plugin journeymap config
/1mblib debug plugin journeymap all
/1mblib config journeymap
/1mblib config set journeymap rewards.enabled true
/1mblib translations reload
```

## Example Commands

```text
/journeymap
/journeymap status
/journeymap milestones
/journeymap milestones 2
/journeymap rewards
/journeymap claim all
/journeymap claim settler
/journeymap refresh
/journeymap admin inspect Alex
/journeymap admin reload
```

## Permissions

```text
onembcmi.journeymap.use
onembcmi.journeymap.milestones
onembcmi.journeymap.rewards
onembcmi.journeymap.claim
onembcmi.journeymap.admin
onembcmi.journeymap.admin.reload
```

Default access:

- `use`, `milestones`, `rewards`, and `claim` default to true.
- `admin` and `admin.reload` default to op.

## Placeholders

```text
%onembcmi_journeymap.enabled%
%onembcmi_journeymap.playtime.seconds%
%onembcmi_journeymap.playtime.hours%
%onembcmi_journeymap.current.era%
%onembcmi_journeymap.current.badge%
%onembcmi_journeymap.milestones.earned.count%
%onembcmi_journeymap.milestones.total%
%onembcmi_journeymap.rewards.claimable.count%
%onembcmi_journeymap.rewards.claimed.count%
%onembcmi_journeymap.next.id%
%onembcmi_journeymap.next.remaining_seconds%
%onembcmi_journeymap.last.source%
%onembcmi_journeymap.runtime.earned%
%onembcmi_journeymap.runtime.rewards_claimed%
%onembcmi_journeymap.cache.size%
```

Example checks:

```text
papi parse Alex %onembcmi_journeymap.current.era%
papi parse Alex %onembcmi_journeymap.current.badge%
papi parse Alex %onembcmi_journeymap.next.remaining_seconds%
```
