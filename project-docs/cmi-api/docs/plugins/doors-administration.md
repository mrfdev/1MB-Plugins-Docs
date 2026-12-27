# Door Hunt administration (shared Hunt module)

## Player behavior

A player's recommended entry point is `/doors` or `/doors info`. It opens a
server-owned Halloween menu with the event window, today's progress, hint and
travel actions, statistics, journal, quests, rewards, seasons, the public guide,
and links to the sibling Coconut and Ghost hunts. Its first action is to use
`/halloween`, find a closed door with a golden
pressure plate in front, then knock three times within five seconds with an
empty main hand. The golden plate is a world-builder's visual route marker;
the plugin does not persist it as separate route data or require it to award a
knock. Health does, however, validate loaded markers against the registered
side so staff can repair a confusing route before opening the event.

A player with `totdoors.play` stands on that registered side of the closed door
and left-clicks it three times with an empty main hand within five seconds. The
plugin prevents damage to the registered door and its support block, verifies
the daily per-door limit, and durably prepares the interaction. Tricks dispatch
their configured commands immediately. Treats save their exact CMI kit variant
as a claim-later Treat Bag receipt instead of filling the player's Halloween-world inventory.
Every successful result also selects one small item-only CMI candy kit from
`hdc01` through `hdc10` for immediate delivery. Its separate `TREAT_BAG` receipt
(`door-candy:hdcXX`) is saved atomically with the main result without incrementing
visits or statistics again. After the main result is durably recorded, only this candy
receipt is automatically claimed, exempt from the manual world list. CMI can
drop overflow beside a full inventory. A disconnect before dispatch leaves the
candy waiting for `/doors treatbag`; the main treat is never automatically
claimed as part of candy delivery. A possibly delivered candy claim closes with
audit evidence and does not replay or block other claims.
Install the bundled candy definitions by copying `config/cmi/kits/HalloweenDoorCandies.yml` to `plugins/CMI/Kits/HalloweenDoorCandies.yml` before starting the server.
Clicking a registered door while holding an item gives a customizable
`empty-hand-required` hint. That reminder is limited to once every five seconds
per player to prevent chat spam; held-item clicks never count as knocks.

By default, a player can complete each currently eligible open-season door once
per Amsterdam calendar day. The `/doors` overview shows successful eligible doors as
`completed / eligible total` without coordinates. `/doors hint` points
toward the nearest unfinished eligible door in the same world using
distance/direction language; it never reveals a door ID or coordinates. The
15-minute hint cooldown is saved in the player's UUID YAML and survives
reconnects/restarts.

When gameplay is unavailable, the overview shows the public event state while
still teaching the future workflow and showing the configured dates. A staff
debug test does not expose a false live state to ordinary players.

## Player statistics, journals, quests, and milestones

All player history is keyed by UUID and season ID. The public player commands
never disclose an undiscovered door's ID, key, coordinates, or staff notes:

```text
/doors stats [season]
/doors journal [season] [page]
/doors quests [stream] [season]
/doors treatbag [season]
/doors rewards [season]
```

`stats` shows successful interactions, unique doors, frozen-roster total,
treats/tricks selected, hints, active days, current/longest streak, completed
districts, earned milestones, and whether imported history is partial.
`journal` lists only doors that player discovered, with their frozen display
name, district, difficulty, and successful-visit count. It deliberately omits
coordinates. `quests` displays enabled progression streams and every milestone
target; one season ID by itself selects that retained season, and the canonical
two-argument form is strictly stream then season. `treatbag` opens the existing
**Your Halloween Treat Bag** page directly for the current or a retained season.
`rewards` remains the broader hub with links to that season's repeatable Treat
Bag and the separate durable milestone-award ledger. Both commands use the
existing `totdoors.command.rewards` permission; no new permission is required.
Every selected treat is one receipt even when the same variant is earned on
multiple days. Disabling or changing a current progression stream does not hide
or relabel an already-earned annual milestone kit.

`progression.yml` defines streams driven by these metrics: unique doors,
successful interactions, treats, tricks, hints, longest streak, completed
districts, and completed milestones in other enabled streams. A named district
is complete after the player discovers every frozen-roster door assigned to
it; `unassigned` is excluded. The bundled `Halloween Quests` stream counts
milestones earned in other enabled streams, rather than arbitrary external
quests. Milestone IDs and targets are stable season data; changing them after
players begin can change future evaluation, so finalize the catalogue before
opening the event. Historical quest calculations necessarily use the currently
loaded stream targets; the earned-reward ledger remains the historical source
of truth.

A milestone in a `unique-doors` stream may use `target: all`. It resolves to
that season's frozen nonempty roster size, so the annual Master of Doors goal
automatically follows 59, 60, 61, or any future route size. `all` is rejected
for other metrics and remains unresolved for an empty draft roster. Existing
untouched `all-sixty-doors.target: 60` defaults migrate to `all` without
renaming the stable milestone/reward IDs; customized numeric targets remain
unchanged.

## Complete preferred command reference

Angle brackets mean a required value; square brackets mean an optional value.
Commands may be run from console unless the description says a player is
required.

| Syntax | Permission | Purpose/example |
| --- | --- | --- |
| `/doors` | `totdoors.command.info` | Player entry point; open the Halloween overview with `/halloween` travel, event window, progress, hints, feature pages, sibling hunts, and public guide. Bare `/totdoors` is equivalent for a player. |
| `/doors help` | none | Open the graphical player quick-start; console retains the compact text reference. |
| `/doors info` | `totdoors.command.info` | Open the same player overview menu as `/doors`; console retains the full text status. |
| `/doors hint` | `totdoors.command.hint` | Player-only direction hint toward an unfinished door. |
| `/doors stats [season]` | `totdoors.command.stats` | Player-only GUI for seasonal totals, streaks, districts, and baseline status; console retains text output. |
| `/doors journal [season] [page]` | `totdoors.command.journal` | Player-only paginated GUI of discovered doors; never leaks undiscovered locations. |
| `/doors quests [stream] [season]` | `totdoors.command.quests` | Open all enabled streams or one stream's metric/milestone progress for the current or a retained season. |
| `/doors treatbag [season]` | `totdoors.command.rewards` | Open Your Halloween Treat Bag directly for the current or a retained season; claim saved treats and waiting candy gifts. |
| `/doors trade` | `totdoors.command.rewards` | Preview and confirm the once-per-season candy exchange. |
| `/doors rewards [season]` | `totdoors.command.rewards` | Open the broader reward hub linking the Treat Bag, separate durable milestone reward states, and `/kits` shortcuts. |
| `/totdoors admin help` | `totdoors.admin.status` | Show preferred staff controls. |
| `/totdoors admin status` | `totdoors.admin.status` | Show health, runtime state, current season, eligible/registered doors, streams, rewards, and dates. |
| `/totdoors admin prepare` | `totdoors.admin.prepare` | Load saved Door data for location administration and private inspection while leaving public module, event and season settings unchanged; existing season/reward/statistics tools still require an active module. |
| `/totdoors admin inspect <on\|off\|status\|next>` | `totdoors.admin.inspect` | Player-only private physical-door checklist; no rewards or progression. `next` also requires teleport permission. |
| `/totdoors admin inspect list [page]` | `totdoors.admin.inspect` | Player-only checked/pending list with coordinates; clickable teleports also require `totdoors.admin.teleport`. |
| `/hunt admin preflight [all\|coconut\|ghost\|doors]` | `onembcmi.Hunt.admin.preflight` | Run the read-only Event Hunts readiness report; the Doors target reuses this module's complete live health report. |
| `/totdoors admin mode <scheduled\|active\|dormant>` | `totdoors.admin.mode` | Persist the operational mode. Example: `/totdoors admin mode dormant`. |
| `/totdoors admin schedule show` | `totdoors.admin.schedule` | Show effective dates and config/override source. |
| `/totdoors admin schedule <start\|end> <yyyy-MM-dd> <HH:mm>` | `totdoors.admin.schedule` | Replace one boundary. Example: `/totdoors admin schedule end 2026-11-03 23:59`. |
| `/totdoors admin schedule window <start-date> <start-time> <end-date> <end-time>` | `totdoors.admin.schedule` | Atomically replace both boundaries. |
| `/totdoors admin schedule reset` | `totdoors.admin.schedule` | Remove both runtime date overrides. |
| `/totdoors admin season status` | `totdoors.admin.season.view` | Show current lifecycle state, frozen roster, and currently usable door count. |
| `/totdoors admin season list` | `totdoors.admin.season.view` | List every retained yearly season. |
| `/totdoors admin season create <id> <display-name...>` | `totdoors.admin.season.manage` | Create a draft season; example: `/totdoors admin season create halloween-2027 Halloween 2027`. |
| `/totdoors admin season switch <id>` | `totdoors.admin.season.manage` | Select the season used by gameplay, progression, placeholders, and reports. |
| `/totdoors admin season open` | `totdoors.admin.season.manage` | Open the current draft and freeze enabled-door metadata/roster. |
| `/totdoors admin season close confirm` | `totdoors.admin.season.manage` | Stop gameplay/new statistics for the current open season. |
| `/totdoors admin season archive confirm` | `totdoors.admin.season.manage` | Archive the current closed season. |
| `/totdoors admin season roster refresh confirm` | `totdoors.admin.season.manage` | Re-freeze the current open season after intentional route changes. |
| `/totdoors admin setupitem give [player]` | `totdoors.admin.setupitem.give` | Give the PDC-protected Door Setup Tool to self or another online player. |
| `/totdoors admin door <id\|key\|target> [show]` | `totdoors.admin.list` | Inspect all metadata for a numeric ID, stable key, or targeted registration. |
| `/totdoors admin door <id\|key\|target> set <name\|district\|hint\|difficulty\|enabled\|reward-pool\|notes> <value...>` | `totdoors.admin.door.edit` | Validate and atomically save one metadata field. |
| `/totdoors admin door <id\|key\|target> move target [north\|east\|south\|west]` | `totdoors.admin.door.edit` | Player-only relocation to the targeted replacement; preserve ID, key and metadata, plus knock side when omitted. |
| `/totdoors admin door <id\|key\|target> move <world> <x> <y> <z> [north\|east\|south\|west]` | `totdoors.admin.door.edit` | Relocate to validated block coordinates without resetting progress; selecting the existing door by `target` requires a player. |
| `/totdoors admin register [double]` | `totdoors.admin.register` | Player-only targeted registration. Coordinate forms are also accepted. |
| `/totdoors admin doors [page]` | `totdoors.admin.list` | List ten registrations per page with clickable player teleports. |
| `/totdoors admin teleport <id>` | `totdoors.admin.teleport` | Player-only safe teleport beside a registration. |
| `/totdoors admin delete <id>` | `totdoors.admin.delete` | Delete one registration. |
| `/totdoors admin unregister <id>` | `totdoors.admin.delete` | Explicit alias for deleting one registration, including when the physical door is already missing. |
| `/totdoors admin delete all confirm` | `totdoors.admin.delete-all` | Delete all registrations after literal confirmation. |
| `/totdoors admin reload` | `totdoors.admin.reload` | Validate/reload config, both reward catalogues, progression, locale, doors, seasons, and runtime state asynchronously. |
| `/totdoors admin reset <player\|uuid\|all> confirm` | `totdoors.admin.reset` | Reset one online-name/UUID profile or archive/reset all format-4 profiles. |
| `/totdoors admin stats summary [season]` | `totdoors.admin.stats.view` | Show aggregate season totals. |
| `/totdoors admin stats player <player\|uuid> [season]` | `totdoors.admin.stats.view` | Show one player's private season statistics. |
| `/totdoors admin stats leaderboard [season] [page]` | `totdoors.admin.stats.view` | Show paginated ranking by unique doors, then interactions. |
| `/totdoors admin stats export <public\|discord> [season]` | `totdoors.admin.stats.export` | Asynchronously create a privacy-reduced shareable Markdown report. |
| `/totdoors admin stats export staff [season]` | `totdoors.admin.stats.export.staff` | Asynchronously create the private staff report. |
| `/totdoors admin stats export all [season]` | both export nodes | Asynchronously create every report scope. |
| `/totdoors admin rewards status` | `totdoors.admin.rewards.view` | Show stream/milestone counts, enabled reward count, and provider availability. |
| `/totdoors admin rewards audit [season]` | `totdoors.admin.rewards.audit` | Private all-profile scan for ambiguous immediate `PREPARED` or Treat Bag `CLAIMING` transactions and milestone awards; normal claimable treats are not warnings. |
| `/totdoors admin rewards preflight [all\|reward-id]` | `totdoors.admin.rewards.preflight` | Read-only provider/top-level-kit validation; `all` covers configured daily CMI variant kits and every milestone kit. |
| `/totdoors admin rewards <enable\|disable> <all\|reward-id>` | `totdoors.admin.rewards.configure` | Persist milestone prize availability; enabling queues eligible earned claims without paying them immediately. |
| `/doors admin rewards expiry show [season]` | `totdoors.admin.rewards.configure` | Show the selected season's exclusive claim deadline and whether its claim period is open. |
| `/doors admin rewards expiry set <yyyy-MM-dd> <HH:mm> [season]` | `totdoors.admin.rewards.configure` | Set or extend the deadline using the configured timezone; reject invalid or ambiguous local times. |
| `/doors admin rewards expiry clear [season]` | `totdoors.admin.rewards.configure` | Remove the deadline while preserving all claim history. |
| `/totdoors admin rewards reconcile <online-player\|all-online>` | `totdoors.admin.rewards.reconcile` | Queue eligible already-earned online-player milestone claims. |
| `/totdoors admin rewards resolve award <online-player> <season> <milestone-id> <dispatched\|failed> confirm` | `totdoors.admin.rewards.resolve` | After external verification, record an ambiguous milestone outcome without dispatching. |
| `/totdoors admin rewards resolve transaction <online-player> <transaction-uuid> <dispatched\|failed> confirm` | `totdoors.admin.rewards.resolve` | After external verification, record an ambiguous random-reward outcome without dispatching. |
| `/totdoors debug status` | `totdoors.admin.debug.view` | Show effective debug/runtime state. |
| `/totdoors debug <on\|off\|toggle>` | `totdoors.admin.debug.toggle` | Persist the outside-schedule debug bypass. |
| `/totdoors debug health` | `totdoors.admin.debug.view` | Run live startup-equivalent checks. |
| `/totdoors debug target` | `totdoors.admin.debug.view` | Player-only inspection of the block targeted within 12 blocks. |
| `/totdoors debug build` | `totdoors.admin.debug.view` | Show artifact, Java, Paper, API, and runtime details. |
| `/totdoors debug commands` | `totdoors.admin.debug.view` | Print the command catalog, behavior, and per-command permission. |
| `/totdoors debug permissions` | `totdoors.admin.debug.view` | Print every permission node. |
| `/totdoors debug placeholders` | `totdoors.admin.debug.view` | Print every PlaceholderAPI token. |
| `/totdoors debug report` | `totdoors.admin.debug.view` | Print status, health, build, commands, permissions, and placeholders. |

## Complete permission reference

| Permission | Default | Grants |
| --- | --- | --- |
| `totdoors.play` | all players | Interact with registered doors. |
| `totdoors.command.info` | all players | Use `/doors` and `/doors info`. |
| `totdoors.command.hint` | all players | Use `/doors hint`. |
| `totdoors.command.stats` | all players | View personal seasonal statistics. |
| `totdoors.command.journal` | all players | View only personally discovered doors. |
| `totdoors.command.quests` | all players | View progression streams and milestones. |
| `totdoors.command.rewards` | all players | Use `/doors treatbag` and `/doors rewards` to view and claim personal Treat Bag receipts and claim earned milestone rewards. |
| `totdoors.admin` | operators | Aggregate of every `totdoors.admin.*` node below. |
| `totdoors.admin.status` | operators | View admin status/help. |
| `totdoors.admin.prepare` | operators | Load Door location administration and private inspection while keeping public gameplay settings unchanged. |
| `totdoors.admin.inspect` | operators | Start, stop and view a private physical-door inspection session and its checklist. |
| `totdoors.admin.mode` | operators | Change scheduled/active/dormant mode. |
| `totdoors.admin.schedule` | operators | Show and change event dates. |
| `totdoors.admin.season.view` | operators | View current/history season state and frozen rosters. |
| `totdoors.admin.season.manage` | operators | Create, switch, open, close, archive, and refresh seasons. |
| `totdoors.admin.register` | operators | Register single/double doors. |
| `totdoors.admin.list` | operators | List door IDs and coordinates. |
| `totdoors.admin.setupitem.give` | operators | Give the PDC-protected Door Setup Tool. |
| `totdoors.admin.door.edit` | operators | Edit validated door metadata or move an existing registration while preserving its identity. |
| `totdoors.admin.teleport` | operators | Teleport to registered doors. |
| `totdoors.admin.delete` | operators | Delete one registration. |
| `totdoors.admin.delete-all` | operators | Delete every registration after confirmation. |
| `totdoors.admin.reload` | operators | Reload plugin data/configuration. |
| `totdoors.admin.reset` | operators | Reset player interaction/hint data. |
| `totdoors.admin.stats.view` | operators | View private player, aggregate, and leaderboard statistics. |
| `totdoors.admin.stats.export` | operators | Write privacy-reduced public/Discord Markdown reports. |
| `totdoors.admin.stats.export.staff` | operators | Write private staff reports containing UUIDs, coordinates, and notes. |
| `totdoors.admin.rewards.view` | operators | View special reward/provider status. |
| `totdoors.admin.rewards.audit` | operators | Privately scan every stored UUID profile and expose ambiguous reward references for recovery. |
| `totdoors.admin.rewards.preflight` | operators | Scan and validate configured CMI-kit claims. |
| `totdoors.admin.rewards.configure` | operators | Enable or disable milestone prize definitions and configure seasonal claim deadlines. |
| `totdoors.admin.rewards.reconcile` | operators | Queue eligible durably earned milestone claims for online players. |
| `totdoors.admin.rewards.resolve` | operators | Record externally verified ambiguous immediate `PREPARED` or Treat Bag `CLAIMING` outcomes without replaying delivery. |
| `totdoors.admin.debug.view` | operators | View debug, health, build, command, permission, placeholder, and target reports. |
| `totdoors.admin.debug.toggle` | operators | Enable/disable/toggle debug calendar bypass. |
| `totdoors.admin.debug.test` | operators | Earn door results and use hints through an enabled out-of-window debug bypass; also see its private debug-active state. |

Grant staff `totdoors.admin` for the complete tool set, or grant only the
specific nodes their role requires. `totdoors.admin.delete-all` is deliberately
separate from `totdoors.admin.delete`.

## Complete PlaceholderAPI reference

PlaceholderAPI is optional. The internal expansion identifier is `totdoors`;
no separate eCloud expansion download is required.

| Placeholder | Player required | Value |
| --- | --- | --- |
| `%totdoors_version%` | no | Full runtime plugin version, formatted `3.0.0-NNN`. |
| `%totdoors_build%` | no | Three-digit build number. |
| `%totdoors_state%` | no | Public scheduled event state. Placeholder requests never expose the permission-gated staff debug bypass, including for online staff. |
| `%totdoors_ready%` | no | `true` after asynchronous startup completes. |
| `%totdoors_active%` | no | `true` only when ordinary-player calendar gameplay and the current season are open. It remains `false` for an out-of-window staff debug test. |
| `%totdoors_mode%` | no | `scheduled`, `active`, or `dormant`. |
| `%totdoors_debug%` | no | Whether the staff debug calendar switch is enabled; this alone never grants ordinary-player gameplay. |
| `%totdoors_event_start%` | no | Effective localized event start and timezone. |
| `%totdoors_event_end%` | no | Effective localized event end and timezone. |
| `%totdoors_event_timezone%` | no | Configured timezone ID. |
| `%totdoors_claims_open%` | no | Whether the current season is within its reward claim period; other claim safety checks still apply. |
| `%totdoors_claims_expire_at%` | no | The current season's exclusive localized claim deadline, or no expiry. |
| `%totdoors_door_total%` | no | Number of registered door setups. |
| `%totdoors_daily_completed%` | yes | Player's successful unique doors today; `0` when no loaded profile is available. |
| `%totdoors_daily_total%` | no | Current live eligible-door count, not every registration. |
| `%totdoors_daily_remaining%` | yes | Eligible total minus that player's eligible doors completed today. |
| `%totdoors_hint_ready%` | yes | Whether the player's persisted hint cooldown is ready. |
| `%totdoors_hint_cooldown_seconds%` | yes | Remaining hint cooldown in whole seconds. |
| `%totdoors_season_id%` | no | Current stable season ID, for example `halloween-2026`. |
| `%totdoors_season_name%` | no | Current season display name. |
| `%totdoors_season_state%` | no | `draft`, `open`, `closed`, or `archived`. |
| `%totdoors_season_roster_total%` | no | Frozen roster size, which may differ from live eligibility. |
| `%totdoors_season_interactions%` | yes | Player's successful interactions in the current season. |
| `%totdoors_season_unique_doors%` | yes | Player's unique stable door keys in the current season. |
| `%totdoors_season_treats%` | yes | Current-season treat selections. |
| `%totdoors_season_tricks%` | yes | Current-season trick selections. |
| `%totdoors_season_hints%` | yes | Current-season persisted hint requests. |
| `%totdoors_season_active_days%` | yes | Distinct current-season interaction dates. |
| `%totdoors_season_current_streak%` | yes | Consecutive interaction-day streak ending today. |
| `%totdoors_season_longest_streak%` | yes | Longest interaction-day streak in the current season. |
| `%totdoors_season_districts_found%` | yes | Non-`unassigned` districts where the player found at least one door. |
| `%totdoors_milestones_earned%` | yes | Number of current-season milestone awards. |
| `%totdoors_special_rewards_earned%` | yes | Number of current-season special rewards earned. |
| `%totdoors_special_reward_grants_dispatched%` | yes | Provider batches recorded as processed; includes retained historical unlocks. |
| `%totdoors_stream_<id>_progress%` | yes | Current value of the configured stream metric. |
| `%totdoors_stream_<id>_next_target%` | yes | Next numeric target, or `complete`. |
| `%totdoors_stream_<id>_next_milestone%` | yes | Next milestone ID, or `complete`. |
| `%totdoors_stream_<id>_complete%` | yes | Whether every milestone in that configured stream is earned. |
| `%totdoors_milestone_<id>_earned%` | yes | `true` when that configured milestone is durably earned. |
| `%totdoors_reward_<id>_state%` | yes | `not-earned`, `disabled`, `pending`, `claimable`, `dispatched`, or `failed`. |

The canonical shared-library forms for the deadline are
`%onembcmi_DoorHunt.claims.open%` and
`%onembcmi_DoorHunt.claims.expire.at%`. They resolve the same current-season
values as the `totdoors` aliases and do not load player files or expose private
reward history.

No PlaceholderAPI token reveals a registration ID or coordinate. Player
values are served from the in-memory UUID profile only; PlaceholderAPI never
blocks the server thread to load an offline YAML file. A missing/not-yet-loaded
profile returns neutral zero/false/not-earned values. Dynamic `<id>` is a real
configured lowercase stream, milestone, or reward ID, for example:

```text
%totdoors_stream_door-discovery_progress%
%totdoors_milestone_first-knock_earned%
%totdoors_reward_first-knock_state%
```

Examples:

```text
/papi parse --null %totdoors_version%
/papi parse --null %totdoors_state%
/papi parse me %totdoors_daily_completed%/%totdoors_daily_total%
```
