# KitStreaks

## Purpose

KitStreaks listens for CMI kit claim events and turns them into configurable streaks, milestone calendars, and optional rewards.

The twist is that it is not limited to one daily streak. A player can have:

- a broad track such as `daily`, matching any tracked kit
- per-kit streaks, such as `kit:starter`
- custom tracks that match multiple kit names, such as `events` or `builder`
- milestone sets such as 7, 14, 21, 28, and 365 days

It does not replace CMI's kit manager, cooldowns, permissions, GUI, or kit usage data. It listens to `CMIUserKitAcquireEvent` and stores only 1MB Library streak metadata in shared playerdata.

## Features

- Tracks successful CMI kit claims through `CMIUserKitAcquireEvent`.
- Supports a whitelist of tracked kits, exact ignored kits, and ignored kit prefixes for plugin-delivered reward kits.
- Records both per-kit streaks and configurable track streaks.
- Default tracks are prepared for `daily`, `starter`, and `events`.
- Default milestones include 7, 14, 21, 28, and 365 day style goals.
- Shows streak health as safe today, due today, grace, or missed.
- Supports optional milestone reward commands.
- Supports claim-based rewards or automatic reward execution on earn.
- Provides player status, tracks, kits, calendar, rewards, top, claim, and admin inspect/reset commands.
- Registers command, permission, placeholder, config, and debug metadata with `1MB-CMIAPI-LIB`.

## Player guidance

Open `/kitstreak guide [track|kit:<kit>] [chat]` for qualifying kits, exact calendar windows, shared Now/Next/Later previews and lasting achievements. `/kitstreak status` uses the short chat guidance; `/kitstreak next` and `/next` offer one relevant track. One accepted claim that advances several tracks gives one secured-day acknowledgement. Same-date repeats do not repeat it.

Choose **Kit Streaks** in [the main menu](menu.md) to open `/kitstreak guide` while this feature is active and you have access. The guide's nether star beside the close button returns to `/menu` when available.

An optional due reminder uses the shared `/guidance` budget and preferences. It does not send a reminder per track or announce a lost streak. See [Streak guidance](../streak-guidance.md) for boundaries, grace, milestone/reward wording and controls.

## Player FAQ

### Which kit claims count toward my streak?

Successful claims of tracked CMI kits count. Check `/kitstreak tracks` and `/kitstreak kits`; excluded kits and failed or cancelled claims do not advance a streak.

### Why did claiming another kit not add a streak day?

By default, each track advances at most once per calendar day. Several kits can belong to the same track, so claiming all of them that day does not create several streak days.

### What happens if I miss a day?

Your next qualifying claim checks the allowed gap between claim dates. A gap beyond the configured allowance restarts the current streak. Use `/kitstreak calendar` and `/kitstreak status` to review your progress.

### How do I collect streak rewards?

Use `/kitstreak rewards` to see the configured rewards. If manual claims are enabled, `/kitstreak claim all` collects eligible rewards. Some tracks may have no reward commands or may pay automatically.

## Commands

```text
/kitstreak info
/kitstreak status [track|kit:<kit>]
/kitstreak guide [track|kit:<kit>] [chat]
/kitstreak next [other|help]
/kitstreak tracks [page]
/kitstreak kits [page]
/kitstreak calendar [track|kit:<kit>] [page]
/kitstreak rewards [page]
/kitstreak claim [track|all] [milestone|all]
/kitstreak top [track] [page]
/kitstreak admin inspect <player>
/kitstreak admin reset <player> [all|track|kit] [id]
/kitstreak admin reload
```

Aliases:

```text
/kitstreaks
/kstreak
```

Global library examples:

```text
/1mblib debug plugin kitstreaks
/1mblib debug plugin kitstreaks commands
/1mblib debug plugin kitstreaks permissions
/1mblib debug plugin kitstreaks placeholders
/1mblib debug plugin kitstreaks config
/1mblib debug plugin kitstreaks all
/1mblib config kitstreaks
/1mblib config set kitstreaks rewards.enabled true
/1mblib translations reload
```

## Example Commands

```text
/kitstreak info
/kitstreak status
/kitstreak status daily
/kitstreak status kit:starter
/kitstreak tracks
/kitstreak kits
/kitstreak calendar
/kitstreak calendar daily
/kitstreak calendar kit:starter
/kitstreak rewards
/kitstreak claim all
/kitstreak claim daily 7
/kitstreak top daily
/kitstreak admin inspect Alex
/kitstreak admin reset Alex track daily
/kitstreak admin reset Alex kit starter
/kitstreak admin reset Alex all
/kitstreak admin reload
```

## Permissions

```text
onembcmi.kitstreaks.use
onembcmi.kitstreaks.calendar
onembcmi.kitstreaks.rewards
onembcmi.kitstreaks.claim
onembcmi.kitstreaks.top
onembcmi.kitstreaks.admin
onembcmi.kitstreaks.admin.reset
onembcmi.kitstreaks.admin.reload
```

Default access:

- `use`, `calendar`, `rewards`, `claim`, and `top` default to true.
- `admin`, `admin.reset`, and `admin.reload` default to op.

## Placeholders

```text
%onembcmi_kitstreaks.enabled%
%onembcmi_kitstreaks.default.track%
%onembcmi_kitstreaks.current.streak%
%onembcmi_kitstreaks.current.best%
%onembcmi_kitstreaks.current.health%
%onembcmi_kitstreaks.claims.total%
%onembcmi_kitstreaks.tracks.count%
%onembcmi_kitstreaks.kits.count%
%onembcmi_kitstreaks.claimable.count%
%onembcmi_kitstreaks.claimed.count%
%onembcmi_kitstreaks.last.player%
%onembcmi_kitstreaks.last.kit%
%onembcmi_kitstreaks.last.track%
%onembcmi_kitstreaks.last.claimed_at%
%onembcmi_kitstreaks.track.<track>.streak%
%onembcmi_kitstreaks.track.<track>.best%
%onembcmi_kitstreaks.track.<track>.health%
%onembcmi_kitstreaks.kit.<kit>.streak%
%onembcmi_kitstreaks.kit.<kit>.best%
%onembcmi_kitstreaks.runtime.claims%
%onembcmi_kitstreaks.runtime.milestones%
%onembcmi_kitstreaks.runtime.rewards%
%onembcmi_kitstreaks.cache.size%
```

Example checks:

```text
papi parse Alex %onembcmi_kitstreaks.current.streak%
papi parse Alex %onembcmi_kitstreaks.current.health%
papi parse Alex %onembcmi_kitstreaks.track.daily.streak%
papi parse Alex %onembcmi_kitstreaks.kit.starter.best%
```

## How Streaks Work

When CMI fires `CMIUserKitAcquireEvent`, KitStreaks checks:

- the feature is enabled
- the event is not cancelled
- the kit name is not ignored
- the kit name does not start with an ignored prefix such as `vote_tier_`
- if `tracking.tracked-kits` is empty, all non-ignored kits are tracked
- if `tracking.tracked-kits` is not empty, only listed kits are tracked
- the player has `onembcmi.kitstreaks.use`

Then it updates:

- the specific kit streak, such as `kit:starter`
- every configured track that matches the kit, such as `daily`

With `tracking.one-streak-step-per-day: true`, repeated claims of the same kit or track on the same calendar day update totals and timestamps but do not increase the streak more than once.

`streak.max-gap-days` controls how strict streak continuation is. The default `1` means a player must claim on consecutive calendar days. Higher values can create a softer rhythm for event kits or weekly-style tracks. A value of `3` permits two extra missed dates; the midnight after the third date closes the continuation window. Boundaries use `time.zone`, including daylight-saving changes.

VoteTokens reward kits are ignored by default through `tracking.ignored-kit-prefixes: [vote_tier_]`. These kits are CMI-kit delivery commands for GUI trades, not player `/kit` claims, so they should not advance KitStreaks even when an operator or admin has access to the kit.
