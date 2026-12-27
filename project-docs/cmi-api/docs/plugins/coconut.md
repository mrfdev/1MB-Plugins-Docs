# Coconut Hunt

## Available Features

- a polished six-row `/coconut` overview that can open from any world
- one permanently collectible copy of every snapshot coconut per player
- seven cumulative daily waves, so late players can catch up on locations
- immutable event snapshots that keep the denominator and perfect reward stable
- personal collection milestones at 5, 10, 25, 50, and all 70 finds
- daily participation streak milestones from day 1 through day 7
- a personal perfect-completion checklist and configurable 2027 reward kit
- Coconut Points with earned, spent, balance, and source totals
- capped nearby-player bonus points without shared discovery credit
- unique community discovery totals, daily goals, contribution gates, and claims
- a configurable event shop with MobHat cosmetics, repeatable kits, fixed or one-of-many random delivery commands, confirmation, and support recovery
- an authored 25-point Summer Consumables & Fireworks kit plus a disabled 5-point randomized Summer Secret template
- a bundled coconut head texture with optional custom texture override and automatic loaded-head refresh
- private per-player Paper TextDisplay holograms, particles, spotting sounds, and discovery effects
- configurable discovery-title timing plus clear current-wave completion guidance
- concise hoverable reward/offer failures that identify the clicked entry and exact missing progress
- setup heads, registration, inspection, enable/disable, removal, validation, and deterministic wave assignment
- optional event cuboids without requiring WorldGuard
- isolated debug event data that is active on day 1 by default, can switch to a 15-head Coconut test target, and keeps reward commands off by default
- guarded one-player resets and complete debug-event resets that preserve registered heads and configuration
- restart-safe event lifecycle hooks and offline participant-end processing
- safe allowlisted command hooks for lifecycle, discovery, claims, and purchases
- shared playerdata persistence, global community state, staff reports, and cached placeholders
- configured-edition history and exact old-event claims through each edition's claim deadline
- guarded `/hunt admin event` preflight and activation with immutable-snapshot verification and an audit record

## Player Experience

Run `/coconut` from any allowed information world, then use `Visit the Summer Beach` to reach the hunt. The shared footer opens your progress, goes back, returns to the Coconut Hunt overview, opens the shared `/hunt` index or `/menu`, and closes the GUI. The help page can post the clickable player-guide URL in chat.

Right-click an unlocked coconut with your main hand to discover it. Left-clicking is not a discovery action. Each private hologram is a compact `☀`: gold means you have not found that coconut, while green means you have. Green sparkles distinguish an unlocked gold coconut from one waiting for a future wave; future-wave and already-found coconuts do not sparkle. Each coconut counts once for you and remains available to every other player. Seven cumulative waves unlock during the event, so missed locations stay available later; missed participation days do not.

The overview and related pages show:

- the current event day, unlocked cumulative waves, next unlock, and time remaining
- personal `found / total` progress, remaining coconuts, and a wave-by-wave breakdown
- today's participation, current and best streaks, and the seven-day calendar
- a passive countdown to the next local-midnight reset, including the configured timezone
- collection, streak, community, and perfect rewards using the shared `Locked`, `In progress`, `Ready to claim`, `Claimed`, and `Delivery needs attention` states
- Coconut Point balance, earned and spent totals, and a readable earning history
- community totals, the daily goal, next target, and personal contribution
- event-shop offers with requirements, prices, repeatability or ownership state, and purchase confirmation
- private proximity hints, spotting effects, discovery celebrations, and the `Visit the Summer Beach` action

The other pages cover wave progress, collection milestones, the seven-day calendar, community rewards, all claims, the perfect-completion checklist, Coconut Points, the event shop, help, and a discovered-coconut list. Undiscovered coordinates are never shown to normal players.

Reward cards use a consistent text-and-color legend shared with Ghost and Doors: gray means `Locked`, yellow `In progress`, orange `Ready to claim`, green `Claimed`, and red `Delivery needs attention`. The main rewards page repeats this legend. These labels only translate Coconut's existing phase, eligibility, claim marker, and durable delivery receipt; they do not change when a reward is earned or delivered.

Every standard six-row page uses the same fixed footer. The viewer's skinned head occupies bottom-left slot 45 and opens personal progress; its lore shows the edition, found and daily totals, a compact local-midnight countdown, streak, Coconut Point balance, earned/spent points, and community contribution. Coconut's existing once-per-event-day seasonal login reminder remains unchanged; the new near-midnight contextual chat reminder is intentionally limited to Ghost and Doors. `Back` returns to the prior Coconut Hunt page, the nether star returns to the Coconut Hunt overview, `All Event Hunts` opens `/hunt`, `Back to Server /menu` closes the event GUI and runs `/menu`, and the barrier closes the inventory. The help page's `Player Documentation` button keeps the long URL out of item lore; clicking it closes the GUI and posts the complete clickable `https://docs.1moreblock.com/player-guides/plugins/coconut/` link in chat. Coconut Points use a gold-nugget icon, and the MobHat shop uses an emerald trading icon rather than an unresolved player head.

The first discovery is saved before side effects, counts once for that player and once for the community, awards configured points, and gives a private celebration. The title uses configurable fade/stay timing and remains fully visible for 60 ticks (three seconds) by default. Completing the last coconut assigned to a wave produces a distinct completion title, chat guidance to check `/coconut rewards`, and the current Coconut Point balance. Repeated clicks only show a cooldown-protected `Already found` response. Future-wave coconuts remain locked until their configured day.

Clicking a locked reward or unavailable shop offer sends one short chat line. Hovering that line shows the exact reward/offer name and a specific reason such as remaining finds, required streak, community target, personal contribution, or incomplete perfect-reward checks.

Found coconuts are permanent for the edition and are never spent. Coconut Points are the spendable value.

## Player FAQ

### Can I play Coconut Hunt right now?

Check `/hunt` for the event state and dates. The preserved Summer 2027 edition is provisional and disabled by default; a preview page does not mean discoveries are open.

### How do I collect a coconut, and does it disappear for others?

Right-click an unlocked hunt coconut with your main hand. Each coconut counts once for you in that edition and remains available for everyone else. Left-clicking does not collect it.

### Can I catch up if I miss a day?

Older waves stay available after unlocking, so you can catch up on finds. Missed participation dates do not count retroactively toward your daily streak.

### How do I claim rewards or fix a blocked claim?

Open `/coconut rewards` or use `/coconut claim all` in an allowed reward world before the claim deadline. Hover a failure message for missing progress. Give staff the reference if it says delivery needs attention.

### Does buying something spend my discovered coconuts?

No. Finds remain part of your edition collection. Shop purchases spend Coconut Points; review each offer’s cost and repeatability before confirming.

## Rewards And Perfect Completion

Collection and streak rewards are earned separately and remain claimable from event start through the claim deadline. Shop purchases use the same active/claim-window boundary. Community rewards require both the configured global threshold and the configured minimum personal contribution.

Claims, shop purchases, and staff regrants use durable idempotent receipts. Claim/purchase markers and Coconut Point changes are saved before command delivery, and each command boundary is checkpointed. Interrupted or ambiguous delivery remains visible through `/coconut debug transactions` instead of reopening the claim or charging again.

The perfect 2027 reward requires all of the following:

- every coconut id in the immutable snapshot was found
- valid participation occurred on every configured event date, completing the seven-day participation streak
- the perfect reward was not already claimed

Intermediate collection, streak, and community rewards do not need to be claimed first. `Claim all` still processes normal eligible rewards before the perfect reward so players receive their point bonuses in a natural order. The default perfect command is:

```text
cmi kit coconut_reward_box_2027 {player} -s
```

Confirm that this CMI kit exists before launch. Community success is not part of personal perfect eligibility.

## Commands

Player commands:

```text
/coconut
/coconut info
/coconut progress
/coconut help
/coconut milestones
/coconut streak
/coconut community
/coconut rewards
/coconut points
/coconut shop
/coconut claim <reward-id|all> [event-id]
/coconut history [event-id]
```

### Player Command Reference

| Command | What It Does | Example |
| --- | --- | --- |
| `/coconut` | Opens the six-row Coconut Hunt overview. | `/coconut` |
| `/coconut info` | Shows the event introduction, current state, and documentation URL. | `/coconut info` |
| `/coconut progress` | Opens personal found totals and cumulative wave progress. | `/coconut progress` |
| `/coconut help` | Opens the player help GUI with the clickable documentation action. | `/coconut help` |
| `/coconut milestones` | Opens personal coconut collection milestones and reward states. | `/coconut milestones` |
| `/coconut streak` | Opens the seven-day participation calendar and streak totals. | `/coconut streak` |
| `/coconut community` | Opens community totals, goals, rewards, and personal contribution. | `/coconut community` |
| `/coconut rewards` | Opens all collection, streak, community, and perfect reward states. | `/coconut rewards` |
| `/coconut points` | Opens Coconut Point balance, earned/spent totals, and earning history. | `/coconut points` |
| `/coconut shop` | Opens the confirmation-gated Coconut Points event shop. | `/coconut shop` |
| `/coconut claim all` | Claims every currently eligible reward in the correct dependency order. | `/coconut claim all` |
| `/coconut history [event-id]` | Lists configured Coconut editions or opens one exact current/historical edition. | `/coconut history summer_2027` |

Players normally claim one selected reward from its GUI button. The direct form is `/coconut claim <reward-id|all> [event-id]`; the optional event id keeps old-edition claims bound to that edition's own snapshot, claim deadline, reward worlds, and claim records.

Staff commands:

```text
/coconut admin reload
/coconut admin status
/coconut admin enabled <true|false>
/coconut admin debug <true|false>
/coconut admin expected <count|production>
/coconut admin day <1-7|off>
/coconut admin date <yyyy-mm-dd|off>
/coconut admin event validate
/coconut admin event snapshot [--force-confirm]
/coconut admin event start
/coconut admin event end
/coconut admin event force-mutation --confirm
/coconut admin coconut give [amount] [unlock-day]
/coconut admin coconut register [unlock-day]
/coconut admin coconut inspect
/coconut admin coconut enable
/coconut admin coconut disable
/coconut admin coconut remove
/coconut admin coconut list [page]
/coconut admin coconut validate
/coconut admin coconut waves auto [days] [seed]
/coconut admin inspect <player>
/coconut admin inspect <player> day <1-7> [page]
/coconut admin inspect <player> rewards [page]
/coconut admin reset player <player> [event-id] --dry-run
/coconut admin reset player <player> [event-id] --confirm
/coconut admin reset event --dry-run
/coconut admin reset event --confirm
/coconut admin report [event-id]
/coconut admin shop regrant <online-player> <offer-id>
/coconut admin kititems give <online-player> summer_consumables
/hunt admin event list
/hunt admin reload
/hunt admin event status <event-id>
/hunt admin event activate <event-id> --dry-run
/hunt admin event activate <event-id> <--confirm|--force-confirm>
```

Admin player resolution uses the shared safe cached/online resolver. The text-only inspect overview works from chat or console and links to fixed five-row pages for each event day and for configured rewards. Day pages compare the player's finds with the immutable event snapshot. Missing rows expose a copyable CMI teleport command; in-game staff can click the missing entry to teleport or click the mail action to send that still-missing location to the player's cached real name. The server revalidates the event, snapshot entry, missing state, CMI provider, permission, and a short mail cooldown when the action runs.

Reward inspection classifies every configured reward as claimed, ready, earned but blocked, or not earned. It prints the exact current eligibility or claim-window reason and, when retained, the durable claim transaction id, state, accepted command count, attempts, update time, and detail. Coconut retains its legacy allowlisted console-command delivery: a finalized transaction proves that the server accepted the configured commands, not the contents or later behavior of a separate kit or command provider. Legacy or compacted claims can therefore have a claim marker without retained external-delivery evidence. Halloween's five kit entitlements instead use verified CMI acquisition and inventory/drop receipts described in [Halloween Ghost Hunt](ghosthunt.md#reward-safety).

Every reset requires an explicit dry-run or confirmation. The complete event reset is debug-only and preserves configuration and setup; production has only the guarded per-player form. Event start/end hooks and each daily wave hook use durable at-most-once keys, including catch-up after restart.

## Examples

```text
/coconut
/coconut progress
/coconut streak
/coconut community
/coconut rewards
/coconut claim all
/coconut points
/coconut shop
/coconut help
```

## Permissions

| Permission | Default | Purpose |
| --- | --- | --- |
| `onembcmi.CoconutHunt.use` | true | Open the overview and information. |
| `onembcmi.CoconutHunt.progress` | true | View progress, milestones, streak, community, and points. |
| `onembcmi.CoconutHunt.rewards` | true | View the reward pages. |
| `onembcmi.CoconutHunt.claim` | true | Claim eligible rewards in allowed worlds. |
| `onembcmi.CoconutHunt.shop` | true | Use the Coconut Points shop. |
| `onembcmi.CoconutHunt.admin` | false | Parent for every CoconutHunt admin permission and status. |
| `onembcmi.CoconutHunt.admin.reload` | false | Reload all CoconutHunt files and runtime caches. |
| `onembcmi.CoconutHunt.admin.debug` | false | Toggle debug and set its expected count or date/day overrides. |
| `onembcmi.CoconutHunt.admin.event` | false | Toggle only Coconut Hunt and validate/manage its lifecycle and snapshots. |
| `onembcmi.CoconutHunt.admin.coconut` | false | Manage setup heads, registry entries, and waves. |
| `onembcmi.CoconutHunt.admin.inspect` | false | Inspect daily finds/missing locations, reward reasons/transactions, and regrant recorded shop purchases. |
| `onembcmi.CoconutHunt.admin.reset` | false | Dry-run or confirm a player reset or isolated debug-event reset. |
| `onembcmi.CoconutHunt.admin.report` | false | Write event reports. |
| `onembcmi.CoconutHunt.admin.kititems` | false | Generate an authored reward-kit sample atomically for an online player. |
| `onembcmi.Hunt.admin.reload` | false | Reload the Event Hunts host configuration, registries, and all modules. |
| `onembcmi.Hunt.admin.preflight` | false | Run the read-only aggregate or per-module readiness report. |
| `onembcmi.Hunt.admin.event` | false | List, preflight, and activate production editions with `/hunt`. |

Admin permissions default false, including for operators. Individual child permissions work without requiring the parent node.
Direct server console is trusted for non-player admin commands; player-only GUI, setup-item, targeted-block, discovery, claim, and purchase actions still require an in-game player.

## PlaceholderAPI

```text
%onembcmi_CoconutHunt.enabled%
%onembcmi_CoconutHunt.event.id%
%onembcmi_CoconutHunt.event.state%
%onembcmi_CoconutHunt.event.day%
%onembcmi_CoconutHunt.event.days_total%
%onembcmi_CoconutHunt.event.time_remaining%
%onembcmi_CoconutHunt.coconuts.registered%
%onembcmi_CoconutHunt.coconuts.expected%
%onembcmi_CoconutHunt.coconuts.available%
%onembcmi_CoconutHunt.player.found%
%onembcmi_CoconutHunt.player.total%
%onembcmi_CoconutHunt.player.percent%
%onembcmi_CoconutHunt.player.remaining%
%onembcmi_CoconutHunt.player.today%
%onembcmi_CoconutHunt.player.streak.current%
%onembcmi_CoconutHunt.player.streak.best%
%onembcmi_CoconutHunt.player.points%
%onembcmi_CoconutHunt.player.claimable%
%onembcmi_CoconutHunt.player.perfect_eligible%
%onembcmi_CoconutHunt.community.total%
%onembcmi_CoconutHunt.community.today%
%onembcmi_CoconutHunt.community.target%
%onembcmi_CoconutHunt.community.percent%
%onembcmi_CoconutHunt.community.player_contribution%
%onembcmi_CoconutHunt.runtime.hologram_provider%
```

Reads use loaded cached profile, snapshot, and community state and do not claim rewards, mutate progress, or dispatch commands.
