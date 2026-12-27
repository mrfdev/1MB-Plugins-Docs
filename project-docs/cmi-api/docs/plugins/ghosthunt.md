# Halloween Ghost Hunt

## Available Features

- a six-row `/ghosthunt` overview with progress, waves, streaks, rewards, history, help, and shared Hunt/server-menu returns
- configurable annual editions such as `halloween_2026`, each linked to the reusable `ghost` theme
- event-bound setup heads with a unique id, event id, theme, texture variant, world, coordinates, region, wave, and placement timestamp
- one private collection opportunity per Ghost per player; a discovery never removes the head for anyone else
- four cumulative six-Ghost waves, independent day-wave rewards, and perfect all-24 completion
- four independently claimable daily CMI kit rewards plus one perfect-weekend bonus box
- nine bundled Ghost head textures, randomized when a setup head is placed and then persisted for that location
- private themed holograms for available, caught, and later-day Ghosts, with particles only on currently available and uncaught locations
- `/ghosthunt hint` direction-and-distance guidance to the nearest eligible Ghost, without exposing an id or coordinates
- a private capture effect that raises a temporary outfitted Ghost, plays its sound and particles, then removes it
- `/ghosthunt effects <full|reduced|off>` plus a GUI toggle; every mode retains full participation and reward eligibility
- a configurable Haunting Chain bonus that awards points but does not count as a find or alter perfect-completion fairness
- configured-edition history and claims through each edition's snapshot, phase, claim-deadline, and reward-world rules; disabled-theme fallback is limited to immutable `ACTIVE`/`CLAIMING` editions
- guarded `/hunt admin event` selection with preflight, immutable snapshot verification, force protection for a live switch, and an audit record
- an isolated `debug_halloween_2026` namespace with any-world testing and live reward commands suppressed by default
- migration backups for older registry, state, event, reward, theme, and CoconutHunt playerdata schemas
- chunk-indexed proximity searches with hard candidate, hologram, particle, sound, and effect caps

## Player Experience

While the hunt is live, run `/ghosthunt`, then use `Visit the Halloween world` to travel to the event. Right-click an unlocked Ghost head with the main hand. Left-clicking is not a discovery action. Every Ghost stays in the world for other players and counts only once per player for that edition.

Nearby snapshot heads use private TextDisplay labels: orange `Ghost Hunt: Uncaught` for a currently available Ghost, green `Ghost Hunt: Caught` after that player finds it, and purple `Ghost Hunt: Unlocks Day <day>` before its wave. Soul spotting particles appear only for the orange, unlocked-and-uncaught state. Another player's capture never changes what the viewer sees.

The overview shows the current event phase and day, cumulative availability, personal found total, progress through the current six-head wave, the four-wave completion record, five earned rewards, discovered ids, event history, and effect preference. Every six-row page uses the shared footer: the viewer's skinned head in bottom-left slot 45 opens personal progress and shows the edition, finds, daily count, compact time until the next Europe/Amsterdam midnight reset, streak, Ghost Point balance, earned/spent points, and community contribution. After the hunt ends, the player head replaces daily/reset/streak instructions with a clear ended message, the inclusive claim deadline, saved finds and reward information. For 2026, earned rewards and the point shop remain available through **10 November**, closing at **00:00 on 11 November Europe/Amsterdam**. Halloween travel closes automatically and asks players to try again next year. Direct footer shortcuts open `/doors` and `/hv`; those events retain their November 7 collection deadline. Back, the Ghost Hunt overview, `All Event Hunts`, `Back to Server /menu`, and Close occupy the standard navigation slots. The help page posts a complete, explicitly clickable documentation URL in chat without putting the long URL in item lore.

Ghost reward cards use the shared Event Hunts status legend: gray `Locked`, yellow `In progress`, orange `Ready to claim`, green `Claimed`, and red `Delivery needs attention`. A recorded Halloween claim whose durable CMI delivery receipt is not finalized is visibly red instead of being presented as safely completed. This is a read-only translation of the existing eligibility, claim marker, and transaction journal; claim and delivery rules are unchanged.

Each daily wave contains exactly six Ghosts. Finding all six immutable snapshot heads assigned to wave 1 earns `daily_1`, even when they are found on day 2 or later. Finding day 1's six heads and day 2's six heads on day 2 earns both kits. A mix of incomplete waves does not substitute for completing one wave. Every unlocked wave stays available until hunting ends. Capturing all 24 snapshot Ghosts unlocks the fifth reward, the completion bonus box. Earned kits may be claimed in the configured reward worlds through November 10.

The next-midnight countdown remains passive GUI lore. The Ghost wave calendar shows complete, available, and future waves. The old daily-target reminder is suppressed for wave rewards because earlier waves and their kits do not expire at midnight; collection ends only at the configured event end. Calendar-day find totals and streaks remain statistics and do not gate Ghost kits.

`/ghosthunt hint` searches only the active snapshot for Ghosts that are unlocked, enabled, in the player's current valid hunt world, and not yet found by that player. It reports a broad distance band and relative direction such as nearby, behind, or more to the left. It never sends the Ghost id, block coordinates, or a teleport command, and a persisted cooldown prevents hint spam.

The visual modes are:

| Mode | Behavior |
| --- | --- |
| `full` | Private holograms, configured particles and sounds, close-encounter message, capture animation, and rate-limited brief Darkness. |
| `reduced` | Private holograms, one-third particle counts, quieter and less frequent sounds, and no close-encounter Darkness. |
| `off` | No private proximity/discovery holograms, particles, sounds, titles, or Darkness. Discovery and rewards still work normally. |

Darkness is short, non-stacking, and applied only when the player does not already have Darkness. It has its own cooldown and never removes or modifies another potion effect. The first close encounter with a particular Ghost is persisted so walking around one location cannot repeatedly startle the same player.

The Haunting Chain continues when several unique Ghosts are found inside the configured time window. Its bonus is added only to Ghost Points. It never inserts another found id, participation date, collection milestone, or perfect-completion condition.

On capture, a private temporary marker armor stand rises above the location in dyed leather chest, leg, and boot armor, with a Ghost head and a randomized supported armor trim. The effect poofs away after its short animation and is also cleaned up on quit, world change, reload, or plugin disable. A single humanoid cannot display a leather chestplate and an elytra at the same time because both occupy the chest equipment slot, so the stable effect uses the themed chestplate and no elytra.

## Player FAQ

### How do I catch a Ghost or get a hint?

During the event, right-click an unlocked Ghost with your main hand. It counts once for you and remains available for others. `/ghosthunt hint` gives direction and distance guidance toward an eligible uncaught Ghost, with a cooldown.

### Can I catch up on a missed day and still earn every daily kit?

Yes. Complete the six heads assigned to each unlocked wave before the hunt ends. Completing both day 1 and day 2 on day 2 earns both kits. Completing all four waves on the final hunt day earns all four kits and the all-24 bonus.

### What is required for the perfect-weekend reward?

The 2026 bonus requires all 24 Ghosts, regardless of the dates on which they were found. Catching up all 24 on the final date qualifies for the bonus. Each wave’s six heads also earns that wave’s kit, including when completed later.

### How do I collect earned kits?

Open `/ghosthunt rewards` and claim in a configured reward world before the edition’s claim deadline. Read any AutoSell or delivery message; a reward needing staff attention is not another collection goal. The bundled 2026 weekend profile awards four wave kits and one completion bonus. Earned kits remain claimable through November 10 inclusive.

### Where can I spend Ghost Points?

The November 2026 shop closed after November 10. The [shop details](ghosthunt.md#november-2026-ghost-point-shop) list the two bundles and the choice of a Bat, Fox or Cat MobHat. During an active edition, use `/ghosthunt shop` to see its offers. An edition without a shop directs you to **Earned Rewards**.

### Can I reduce the effects without losing progress?

Yes. `/ghosthunt effects reduced` lowers effects and removes close-encounter Darkness. `/ghosthunt effects off` hides the private effects entirely. Both modes retain discovery and reward eligibility.

## Commands

Player commands:

```text
/ghosthunt
/ghosthunt info
/ghosthunt help
/ghosthunt progress
/ghosthunt milestones
/ghosthunt streak
/ghosthunt community
/ghosthunt rewards
/ghosthunt points
/ghosthunt shop
/ghosthunt claim <reward-id|all> [event-id]
/ghosthunt history [event-id]
/ghosthunt hint
/ghosthunt effects <full|reduced|off>
```

`/ghosthunt history` lists configured Ghost editions while the theme is enabled. If the theme is disabled, player access is limited to editions that are `ACTIVE` or `CLAIMING` and already have an immutable snapshot. `/ghosthunt claim daily_1 halloween_2026` targets the first wave's kit, while `/ghosthunt claim all halloween_2026` claims every eligible reward from that edition in safe order. Both remain bound to its snapshot, phase, claim deadline, and reward-world rules. `/ghosthunt` is the public plugin command. The separate CMI `/ghost` emote alias remains untouched and does not forward plugin arguments.

Themed staff commands:

```text
/ghosthunt admin reload
/ghosthunt admin status
/ghosthunt admin enabled <true|false>
/ghosthunt admin debug <true|false>
/ghosthunt admin expected <count|production>
/ghosthunt admin day <1-4|off>
/ghosthunt admin date <yyyy-mm-dd|off>
/ghosthunt admin event <validate|snapshot|start|end>
/ghosthunt admin event force-mutation --confirm
/ghosthunt admin event snapshot --force-confirm
/ghosthunt admin ghost give [amount] [unlock-day]
/ghosthunt admin ghost register [unlock-day]
/ghosthunt admin ghost inspect
/ghosthunt admin ghost <enable|disable|remove>
/ghosthunt admin ghost list [page]
/ghosthunt admin ghost validate
/ghosthunt admin ghost waves auto [days] [seed]
/ghosthunt admin inspect <player>
/ghosthunt admin inspect <player> day <1-4> [page]
/ghosthunt admin inspect <player> rewards [page]
/ghosthunt admin rewards retry <online-player> <reward-id> [--force-confirm]
/ghosthunt admin reset player <player> [event-id] <--dry-run|--confirm>
/ghosthunt admin reset event <--dry-run|--confirm>
/ghosthunt admin report [event-id]
/ghosthunt admin shop regrant <online-player> <legacy-offer-id>
/ghosthunt admin points add <online-player-or-uuid> <1-1000000>
```

Canonical production selection:

```text
/hunt admin event list
/hunt admin reload
/hunt admin event status <event-id>
/hunt admin event activate <event-id> --dry-run
/hunt admin event activate <event-id> --confirm
/hunt admin event activate <event-id> --force-confirm
```

`/ghosthunt admin reload` reloads the shared Event Hunts host, including enabled Doors runtime. It preserves Doors configuration and progression, but clears a dormant prepared Doors administration session; run `/doors admin prepare` again if needed. Avoid concurrent Doors editing during a host reload. Module-only switches do not reload sibling modules.

Setup mutations are event-bound. A Coconut command cannot enable, disable, or remove a Ghost, and a setup head referencing an unknown/mismatched theme or event is refused.

The text-only player inspection works from chat and console. Its day pages compare found ids against the immutable Ghost snapshot and provide copyable teleport commands plus revalidated in-game CMI mail actions for missing locations. Reward pages distinguish claimed, ready, earned-but-blocked, and not-earned rewards, print the exact reason, and show retained durable claim transaction evidence. For the five Halloween entitlements, finalization requires CMI acquisition and inventory/drop delivery evidence, not merely console-command acceptance.

## Permissions

| Permission | Default | Purpose |
| --- | --- | --- |
| `onembcmi.GhostHunt.use` | true | Open Ghost Hunt, history, help, and effect controls; discover Ghosts. |
| `onembcmi.GhostHunt.progress` | true | View personal, wave, streak, community, and point progress. |
| `onembcmi.GhostHunt.rewards` | true | View configured rewards and perfect completion. |
| `onembcmi.GhostHunt.claim` | true | Claim eligible current or historical rewards in allowed worlds. |
| `onembcmi.GhostHunt.hint` | true | Request cooldown-protected direction/distance guidance without coordinates. |
| `onembcmi.GhostHunt.shop` | true | Use configured Ghost Point offers. |
| `onembcmi.GhostHunt.admin` | false | Parent for all Ghost Hunt staff permissions. |
| `onembcmi.GhostHunt.admin.reload` | false | Reload the shared host files, caches, visuals, lifecycle tasks, and enabled modules. |
| `onembcmi.GhostHunt.admin.debug` | false | Select and control isolated Halloween debug state. |
| `onembcmi.GhostHunt.admin.event` | false | Toggle only Ghost Hunt and validate its snapshots/event lifecycle actions. |
| `onembcmi.GhostHunt.admin.ghost` | false | Give/place/register/inspect/change/remove/validate Ghosts and assign waves. |
| `onembcmi.GhostHunt.admin.points` | op | Add points to an online player’s current Ghost edition without changing finds, claims or purchases. |
| `onembcmi.GhostHunt.admin.inspect` | false | Inspect daily finds, missing locations, reward reasons/transactions, and recorded shop delivery. |
| `onembcmi.GhostHunt.admin.rewards` | false | Retry an eligible unresolved Halloween CMI kit delivery; finalized deliveries cannot be replayed. |
| `onembcmi.GhostHunt.admin.reset` | false | Run guarded player or debug-event resets. |
| `onembcmi.GhostHunt.admin.report` | false | Export event reports. |
| `onembcmi.Hunt.admin.reload` | false | Reload the Event Hunts host configuration, registries, and all modules. |
| `onembcmi.Hunt.admin.preflight` | false | Run the read-only aggregate or per-module readiness report. |
| `onembcmi.Hunt.admin.event` | false | List, preflight, and activate production editions with `/hunt`. |

Admin permissions default false, including for operators, except `.admin.points`, which defaults to operators. The canonical activation command also accepts either themed `.admin.event` node. Console is trusted for non-player administration; GUI, targeted-block, discovery, claim, and purchase actions still require a player where applicable.

## PlaceholderAPI

```text
%onembcmi_GhostHunt.enabled%
%onembcmi_GhostHunt.event.id%
%onembcmi_GhostHunt.event.state%
%onembcmi_GhostHunt.event.day%
%onembcmi_GhostHunt.event.days_total%
%onembcmi_GhostHunt.event.time_remaining%
%onembcmi_GhostHunt.ghosts.registered%
%onembcmi_GhostHunt.ghosts.expected%
%onembcmi_GhostHunt.ghosts.available%
%onembcmi_GhostHunt.player.found%
%onembcmi_GhostHunt.player.total%
%onembcmi_GhostHunt.player.percent%
%onembcmi_GhostHunt.player.remaining%
%onembcmi_GhostHunt.player.today%
%onembcmi_GhostHunt.player.streak.current%
%onembcmi_GhostHunt.player.streak.best%
%onembcmi_GhostHunt.player.points%
%onembcmi_GhostHunt.player.claimable%
%onembcmi_GhostHunt.player.perfect_eligible%
%onembcmi_GhostHunt.player.effects%
%onembcmi_GhostHunt.player.haunting_chain%
%onembcmi_GhostHunt.player.haunting_chain_best%
%onembcmi_GhostHunt.community.total%
%onembcmi_GhostHunt.community.today%
%onembcmi_GhostHunt.community.target%
%onembcmi_GhostHunt.community.percent%
%onembcmi_GhostHunt.community.player_contribution%
%onembcmi_GhostHunt.runtime.hologram_provider%
```

The Ghost namespace is a runtime alias served by the same feature plugin. Reads use cached event-specific data and never claim, spend, discover, or dispatch a command.

Configured command replacements include:

```text
{player} {uuid} {event} {edition} {date} {day}
{ghost_id} {collectible_id} {coconut_id} {theme} {currency}
{found} {total} {points_earned} {points_balance}
{milestone} {streak} {community_total} {community_milestone} {mob_type}
```

The legacy `{coconut_id}` replacement remains populated with the same collectible id so existing shared hook templates remain compatible.

## Reward Safety

Use `/ghosthunt rewards` to claim an earned kit. The 2026 edition offered four wave kits and one completion bonus. Keep any delivery reference if a claim needs attention. Staff can check the CMI kit receipt and inventory or drop records before deciding whether a retry is safe.

## November 2026 Ghost Point shop

This edition offered two bundles and a choice of one MobHat. Purchases closed on **November 11, 2026 at 00:00 Europe/Amsterdam**.

| Offer | Ghost Points | Contents / limit |
| --- | ---: | --- |
| Ghost Hunter’s Farewell | 20 | Last Light of Halloween soul lantern, The Last Haunting disc 13, Ghostwatch 2026 signed book, 16 pumpkin pies. Once per edition. |
| After-Hunt Supplies | 20 | 8 diamonds, 16 golden carrots, 64 dark oak logs, 64 deepslate bricks, 32 torches. Once per edition. |
| Bat, Fox, or Cat MobHat | 24 | Unlock exactly one selected type. The three offers share one choice limit per edition. Existing owned types are marked in the menu. |
