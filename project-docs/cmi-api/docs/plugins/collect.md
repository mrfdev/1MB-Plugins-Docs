# Collect

Collect adds a seasonal `/collect` event GUI where players submit normal gameplay items, build event score, occasionally discover virtual lucky finds, climb daily and weekly leaderboards, build event streaks, claim earned keepsake rewards, and trade duplicate reward keepsakes back into event score. The first configured event is `summer_2026`, but the same plugin can also host Valentines, Halloween, and Christmas events by changing `events.yml`.

The submission flow is intentionally safe: players do not drag items into the GUI. Instead, the Submit button scans their normal inventory storage for the current week's configured materials, removes only untouched vanilla item stacks, and adds the amount to their event totals. Armor slots and offhand are not touched. Renamed, lored, damaged, enchanted, custom-model, PDC, or otherwise modified items are ignored and stay in the player's inventory.

## Player Flow

Players run:

```text
/collect
```

You can also choose **Collect** in [the main menu](menu.md) while this feature is active and you have access. Its nether star beside the close button returns to `/menu` by default; staff can customize `gui.menu-command`.

The GUI uses the shared light-blue glass border and includes:

- an index page with event state, current week, stats, leaderboards, and reward access
- a collect items page with this week's visible item list and a safe submit button
- a personal stats page with today, week, month, all-event, and streak totals
- personal best highlights and visible event-score totals
- virtual Lucky Find totals from rare capped bonus rolls during valid submissions
- global leaderboards for daily, weekly, monthly, and all-event standings
- highlighted top 3 player heads on leaderboard pages, with richer score, streak, participation, and top-item lore
- a Hall of Fame archive page for reviewing configured event winners after the event
- a reward claim page for participation, streak, personal milestones, daily top 10, weekly top 10, monthly top 10, and all-event top 10 rewards
- a Trash to Treasure exchange page for trading duplicate Collect reward items into event score
- a clickable community goal tile when enabled, showing your contribution, shared score progress and the actual configured point booster
- a scavenger hunt tile when the daily bonus item is active or waiting for enough online players
- the player head in the bottom-left with personal event totals
- an event guide book next to the player head, opening the configured CMI `collectevent` ctext page for that player
- a bottom-right close button and a nearby `/menu` return button

Future weeks stay hidden by default and show as mystery content until their week starts. The current-week GUI tile shows when the next hidden week unlocks, using the real event date or the active admin debug date override.

## Player FAQ

### How do I submit items, and which slots are checked?

Use `/collect items` to review the current list, then `/collect submit`. It scans normal inventory storage, including the hotbar, for accepted vanilla items; do not drag items into the menu. Armor and offhand stay untouched.

### Why are some of my items ignored?

Only the current week’s configured materials count. Renamed, enchanted, damaged, or otherwise customized items are excluded. Future weeks can remain hidden until their start date.

### How can I see my part in a community goal?

Use `/collect community` or `/collect community chat` to see the active shared goal, your saved contribution and the configured benefit. `/collect next` opens a useful community step, and `/next focus choose collect` lets you pin an available goal.

### Why is my event score higher than my item count?

Event score can include configured bonuses such as Lucky Finds, streaks, scavenger rewards, or community boosts. Lucky Finds are virtual progress, so they do not necessarily appear as an item in your inventory.

### When can I collect leaderboard rewards?

Open `/collect rewards`. Ranking rewards normally require the relevant day, week, month, or event to finish first. Claim before the event’s displayed reward deadline, and follow any inventory or AutoSell instructions.

### Can I trade away duplicate keepsakes?

`/collect exchange` offers eligible duplicates from the active event. It preserves one copy per matching reward claim, so different-looking or different-claim rewards are not automatically interchangeable.

## Commands

```text
/collect
/collect info
/collect help
/collect items
/collect submit
/collect stats
/collect leaderboard [daily|weekly|monthly|event]
/collect hall [event-id]
/collect rewards
/collect exchange
/collect community [chat|retry]
/collect next [chat]
/collect admin reload
/collect admin debug <true|false>
/collect admin week <1|2|3|4|off>
/collect admin day <1-28|off>
/collect admin date <yyyy-mm-dd|off>
/collect admin event <event-id>
/collect admin inspect <player>
/collect admin reset <player> <event-id>
/collect admin report <event-id>
/collect admin feed
/collect admin scavenger <start|clear>
/collect debug setday <1-28|off>
/collect debug all
```

Examples:

```text
/collect
/collect items
/collect submit
/collect leaderboard daily
/collect hall summer_2026
/collect rewards
/collect exchange
/collect admin debug true
/collect admin week 2
/collect admin day 14
/collect admin date 2026-07-14
/collect admin event summer_2026
/collect admin inspect Alex
/collect admin report summer_2026
/collect admin feed
/collect admin scavenger start
```

Console can use the non-GUI admin commands. Players use `/collect` in game.

## Rewards

Rewards are configured in `rewards.yml` and are intentionally not too overpowered by default. The plugin creates PDC-marked keepsake items and can also run narrow, configured console reward commands such as CMI money, CMI exp, CMI kits, CMI mail, `give`, or LuckPerms commands.

Default claim groups:

- participation reward after submitting at least one configured item
- streak reward after the configured streak target
- personal milestone rewards at configurable event-score thresholds
- daily top 10 rewards for completed days
- weekly top 10 rewards for completed weeks
- monthly top 10 rewards after the event month is complete
- all-event top 10 rewards after the 28-day event ends

Weekly top rewards use a series option by default. Repeat winners receive the next missing piece in a chainmail relic set, so one player can gradually complete the series instead of receiving the same item every time. The plugin stores exact awarded series pieces in shared playerdata, so future claims prefer missing configured materials before duplicates.

Once a player has completed the configured series, `series.complete-alternative` can swap future repeat wins to an alternate keepsake such as an echo shard, trophy item, or cosmetic reward. This keeps repeat winners rewarded without flooding them with duplicate armor pieces.

Claimed reward items include PDC metadata for the event id, category, period, rank, score, owner, claim id, series id/piece when relevant, and event edition year. Their lore also includes the event name, edition year, rank/score, period, and item id so old event rewards remain museum-friendly collectibles after the event is over.

## Trash To Treasure

`/collect exchange` opens a duplicate reward trade-in page. The GUI scans the player's normal inventory storage for PDC-marked Collect reward items from the active event. A trade button appears only when the player has more than one copy with the same reward claim id, so one museum keepsake remains protected.

By default, the exchange:

- only accepts Collect reward items from the active event
- only accepts items owned by the player who is trading them
- only works while event submissions are open
- removes exactly one duplicate copy after a confirmation screen
- adds configurable event score, not cosmetics or command rewards
- updates daily, weekly, monthly, and all-event score totals

The feature is intended for duplicate top-10 or series rewards that a player already collected. It should not become a way to grind new cosmetics; the trade values are small, capped, and configured in `config.yml`.

## Lucky Finds

Lucky Finds are virtual bonus discoveries that can happen during `/collect submit`. They do not create physical items, so there is no extra inventory item to lose, trade, rename, duplicate, or confuse with event rewards.

The roll only happens after Collect has already removed valid untouched vanilla items for the active week. Empty submits, modified items, custom items, and invalid worlds do not roll. If a lucky find succeeds, the player receives a chat note such as:

```text
Lucky find: Summer Glass Gem discovered while sorting your collection. +250 event score.
```

By default, Lucky Finds are capped per player per event day. They add event score directly and are stored as separate stats for reporting and balancing.

## Hall Of Fame

`/collect hall` opens the Hall of Fame archive GUI. It lists configured events and rebuilds the all-event top 10 from saved playerdata, so staff and players can review winners even after the event is over. Console can also run `/collect hall <event-id>` to print the archive ranking.

The archive is intentionally read-only. It does not hand out rewards by itself; rewards remain handled by the regular claim page and configured claim window.

## Scavenger Hunt

When `scavenger.enabled` is true, Collect can start one daily scavenger hunt during an active event after the configured minimum number of players are online. The hunt randomly picks one item from the current visible week and makes that item worth extra score for the configured duration.

Players see the current hunt on the index page and the matching item is called out on the items page. The score bonus only applies while the hunt is still active and only to the matching submitted item count, capped by `scavenger.max-items-per-submit`.

Admins can test the flow with:

```text
/collect admin scavenger start
/collect admin scavenger clear
```

`start` forces today's hunt to start when the current week has valid items. `clear` removes today's runtime hunt state so it can be tested again.

## Permissions

```text
onembcmi.collect.use
onembcmi.collect.submit
onembcmi.collect.stats
onembcmi.collect.leaderboard
onembcmi.collect.rewards
onembcmi.collect.admin
onembcmi.collect.reload
onembcmi.collect.debug
onembcmi.collect.inspect
onembcmi.collect.reset
onembcmi.collect.test
onembcmi.collect.report
onembcmi.collect.feed
```

Player-facing permissions default to true. `onembcmi.collect.rewards` covers both reward claiming and `/collect exchange`. Admin permissions default to false, including the parent `onembcmi.collect.admin`, so owner-level staff should be granted access explicitly through LuckPerms.

## Your community contribution

Open `/collect community` for your saved contribution, shared remaining score and the actual configured benefit. Successful submission and exchange receipts explain the score they added. There is no rank requirement. The page links to accepted items and lets you pin the shared goal; `/collect community chat` provides a text view. `/collect community retry` retries failed background score loading without resetting contributions. See [Community contribution](../community-contribution.md) for availability, shared next/focus integration and recovery details.
