# SocialGatherings

## Purpose

SocialGatherings adds small social moments around CMI sit/chair behavior, beds, food, chat, fishing, block interaction, looking direction, mining, harvesting, vehicles, projectiles, and `/hat` style play. It is meant for protected town builds such as a campfire beach, a dinner table, a sleepover room, a garden picnic, a library, a market, a minecart track, a boat canal, or a hat-party stage.

The feature is intentionally low-reward. A successful gathering can show titles, sounds, particles, and run optional configured console commands, but it is guarded by type cooldowns, per-player cooldowns, and same-type streak limits so players cannot turn it into an AFK reward machine.

The jar is now a modular host. The existing area-and-requirements behavior lives in the independently switchable `gatherings` module. The seasonal `carnival` module is also installed, but defaults off and has no invented world locations: staff must build, configure, validate, and explicitly open each booth. A shared, opt-in monthly adventure policy is prepared for the custom `lumifae` world. It can pause activity progress between event weekends while leaving the modules loaded and allowing scores and separately whitelisted reward claims. Future activity families such as Town Tours can be added without changing either current module.

## Features

- Configurable party files under `plugins/1MB-CMIAPI/SocialGatherings/parties/`, with all defaults disabled until the town spot is built.
- Default examples for campfire circle, sleepover, dinner party, beach party, hat party, sneak party, dance party, parachute party, balloon ride, cookout, stargazing, fishing circle, garden picnic, forge crew, reading club, market meetup, mining party, minecart tour, boat parade, archery range, bakery shift, snow day, farm harvest, beacon rally, and trail hike.
- Detect CMI sitting through `CMIPlayerSitEvent` and `CMI.getInstance().getAnimationManager().isSitting(player)`.
- Detect CMI portal use through `CMIPortalUseEvent` for maze/checkpoint style parties.
- Also detects Paper player poses for sitting and sleeping, bed events, chat activity, item consumption, fishing activity, recent block breaks, recent bow shots, recent projectile throws, current vehicles, recent block interactions, held items, looking upward, sneaking, jumping, gliding, flint-and-steel/fire-charge heating, jukebox discs, nighttime, and helmet/hat materials.
- Optional area matching by world, center, and radius, so a party can be tied to a specific town build.
- A bounded `/gathering admin inspect <type>` report that describes configured requirements and counts relevant blocks in loaded chunks only. It caps the inspected radius and height and never creates a recurring scanner.
- Optional nearby material checks such as campfires, tables/cakes/candles, sand/water, or any other server-defined block set.
- Minimum participants and duration before the gathering completes.
- Larger configured `great-players` values can be used by staff as a design target for bigger town builds.
- Optional console commands for every participant, one random participant, or a once-per-success console action.
- Per-player opt-out with `/gathering toggle`.
- Clickable invite messages with `/gathering invite <type> <player>`.
- Admin status, enable, disable, reload, and manual trigger commands for beta testing.
- Independent host and module lifecycle controls. The plugin master switch can make the entire jar dormant, while `modules.gatherings.enabled` pauses only the existing gathering engine.
- A dormant Gatherings module cancels its scan task, unregisters its listeners, and clears temporary participation state without deleting party YAML or playerdata.
- An independently dormant Carnival module with Archery Gallery and Reaction Lights foundations, persistent personal bests, virtual tickets, durable leaderboards, and an initially locked prize counter.
- Precise Carnival booth cuboids, explicit player start points, and exact target blocks with captured expected materials. Changed or missing target blocks fail validation and cannot score.
- No Carnival world scanning. One bounded task advances only explicit active sessions; setup inspection checks at most the configured targets, refuses to load chunks, and routine profile/catalog/leaderboard file work runs away from the server thread.
- Independent adventure gates: the monthly schedule and activity-world list control new progress/play, while the reward-world list controls Carnival prize claims without consulting the schedule.

## Player FAQ

### How do I find a gathering and join in?

Use `/gathering types` and `/gathering info <type>` to see its location, required actions, player count, and duration. `/gathering nearby` shows gatherings matching your current area.

### Why did our group not complete the gathering?

Enough eligible players must meet that gathering’s requirements for the required time. Location, recent actions, cooldowns, and participation limits can all matter. Check the gathering’s info before trying again.

### Can I stop participating automatically?

Yes. `/gathering toggle off` opts you out; `/gathering toggle on` lets you participate again.

### Can we repeat a gathering for unlimited rewards?

No. Rewards are optional and limited by the gathering’s cooldowns and repeat rules. Completing a social activity does not guarantee an item or money payout.

### Why is Carnival or the adventure closed?

Staff must enable and open the relevant activity. `/gathering adventure` shows configured adventure openings and world rules. Activity access and prize-claim access can have different restrictions.

## Commands

```text
/gathering
/gathering help
/gathering info
/gathering types [page]
/gathering info <type>
/gathering <type>
/gathering nearby
/gathering toggle [on|off]
/gathering invite <type> <player>
/gathering adventure
/gathering admin status [page]
/gathering admin inspect <type>
/gathering admin trigger <type>
/gathering admin setarea <type> here <radius>
/gathering admin setcenter <type> here
/gathering admin setradius <type> <radius>
/gathering admin show <type>
/gathering admin tp <type>
/gathering admin setportal <type> <start|checkpoint|end|add> <portalName>
/gathering admin validate <type>
/gathering admin enable <type>
/gathering admin disable <type>
/gathering admin modules
/gathering admin module <gatherings|carnival> <on|off>
/gathering admin reload
```

Setup and testing commands:

| Command | Purpose |
| --- | --- |
| `/gathering admin enable <type>` | Enables one party file after the town spot has been built and configured. |
| `/gathering admin disable <type>` | Disables one party file without deleting its YAML setup. |
| `/gathering admin modules` | Shows configured and runtime state for each installed module. |
| `/gathering admin module <gatherings\|carnival> <on\|off>` | Activates or dormants one installed module without changing the plugin master switch or the other module. |
| `/gathering admin status [page]` | Shows enabled state, participant counts, active duration, cooldowns, and latest runtime result. |
| `/gathering adventure` | Shows whether adventure activities are open, the next opening/countdown, and the separate activity/reward world policies. |
| `/gathering admin inspect <type>` | Performs one capped, loaded-chunk-only report of the area, expected materials, items, projectiles, vehicles, and relevant nearby block counts. |
| `/gathering admin setarea <type> here <radius>` | Writes `area.enabled`, `area.world`, `area.center`, and `area.radius` from your current in-game location. |
| `/gathering admin setcenter <type> here` | Moves an existing party area to your current in-game location without changing its radius. |
| `/gathering admin setradius <type> <radius>` | Changes one party area's radius without moving its center. |
| `/gathering admin show <type>` | Prints the current party setup and shows a small particle marker at the center and cardinal radius points when possible. |
| `/gathering admin tp <type>` | Teleports the admin to the configured area center. |
| `/gathering admin setportal <type> <start\|checkpoint\|end\|add> <portalName>` | Updates the CMI portal checkpoint sequence used by maze/trail style parties. |
| `/gathering admin validate <type>` | Checks one party setup for common problems such as missing world, missing clear materials, or permissive requirement lists. |
| `/gathering nearby` | Shows which configured party areas match your current location and how many players are currently eligible. |
| `/gathering info <type>` | Shows where the party is, what players need to do, minimum players, duration, cooldowns, and rewards. |
| `/gathering admin trigger <type>` | Forces a beta-test completion for nearby eligible players. Use this to test effects and rewards, not normal gameplay. |
| `/gathering admin reload` | Reloads config, translations, and party YAML files after file edits. |

Current setup can be done in-game for common area work. The commands write to `parties/<type>.yml` and reload the feature. You can still edit advanced requirements, rewards, materials, durations, and portal windows directly in the party YAML files.

### Carnival commands

```text
/carnival
/carnival games
/carnival play <archery|reaction>
/carnival cancel
/carnival tickets
/carnival scores [archery|reaction]
/carnival leaderboard <archery|reaction> [page]
/carnival prizes
/carnival redeem <prize>
/carnival admin status
/carnival admin validate [archery|reaction]
/carnival admin inspect <archery|reaction>
/carnival admin setpos <archery|reaction> <1|2> <here|looking>
/carnival admin setstart <archery|reaction> here
/carnival admin resetbooth <archery|reaction>
/carnival admin addtarget archery <points> <here|looking>
/carnival admin addtarget reaction <here|looking>
/carnival admin cleartargets <archery|reaction>
/carnival admin enable <archery|reaction>
/carnival admin disable <archery|reaction>
/carnival admin show <archery|reaction>
/carnival admin tp <archery|reaction>
/carnival admin reload
```

Both starter games fail closed until a precise 3D cuboid, a start position inside it, and the minimum number of exact target blocks validate. `here` means the block at the administrator's feet; `looking` means the exact block in their line of sight up to 64 blocks. Registering a target snapshots its material. Validation and marker commands inspect only loaded target chunks and never load a chunk themselves. Archery counts only arrow entities launched by that player during the current Archery session, and a target whose material changed cannot score. Reaction Lights selects one configured block at a time and shows participant-only particles without changing the world build.

Starting a game consumes one daily play and starts its cooldown, even if the player cancels, disconnects, dies, teleports away, leaves the booth, or the adventure window closes. This prevents cancellation from bypassing anti-grind controls. Scores and virtual tickets are stored in shared playerdata under `carnival`; personal-best leaderboards use an atomic, backup-backed module file. Reading scores and redeeming a prize do not require the activity schedule to be open. Redemption checks the prize settings, permission, storage, reward-world rules and item delivery safety.

Aliases:

```text
/gatherings
/partyspot
/chillparty
/funfair
```

Global library examples:

```text
/1mblib debug plugin socialgatherings
/1mblib debug plugin socialgatherings all
/1mblib debug plugin socialgatherings commands
/1mblib config socialgatherings
/1mblib translations reload
```

## Example Commands

```text
/gathering info
/gathering types
/gathering info campfire
/gathering campfire
/gathering info stargazing
/gathering info fishingcircle
/gathering info gardenpicnic
/gathering info forgecrew
/gathering info readingclub
/gathering info marketmeetup
/gathering info miningparty
/gathering info minecarttour
/gathering info boatparade
/gathering info archeryrange
/gathering info bakeryshift
/gathering info snowday
/gathering info farmharvest
/gathering info beaconrally
/gathering info trailhike
/gathering nearby
/gathering adventure
/gathering toggle off
/gathering toggle on
/gathering invite beach Alex
/gathering admin status
/gathering admin inspect dinner
/gathering admin trigger dinner
/gathering admin setarea beach here 18
/gathering admin setcenter dinner here
/gathering admin setradius dinner 10
/gathering admin show beach
/gathering admin tp beach
/gathering admin setportal trailhike start trailhike_start
/gathering admin setportal trailhike checkpoint trailhike_view
/gathering admin setportal trailhike end trailhike_end
/gathering admin validate trailhike
/gathering admin enable beach
/gathering admin disable beach
/gathering admin reload
/carnival admin setpos archery 1 here
/carnival admin setpos archery 2 looking
/carnival admin setstart archery here
/carnival admin addtarget archery 100 looking
/carnival admin inspect archery
/carnival admin validate archery
/carnival admin show archery
```

## Permissions

```text
onembcmi.socialgatherings.use
onembcmi.socialgatherings.toggle
onembcmi.socialgatherings.invite
onembcmi.socialgatherings.admin
onembcmi.socialgatherings.admin.trigger
onembcmi.socialgatherings.admin.reload
onembcmi.carnival.use
onembcmi.carnival.play
onembcmi.carnival.leaderboard
onembcmi.carnival.redeem
onembcmi.carnival.admin
onembcmi.carnival.admin.setup
onembcmi.carnival.admin.reload
```

## Placeholders

```text
%onembcmi_socialgatherings.enabled%
%onembcmi_socialgatherings.debug%
%onembcmi_socialgatherings.modules.gatherings.enabled%
%onembcmi_socialgatherings.modules.carnival.enabled%
%onembcmi_socialgatherings.adventure.open%
%onembcmi_socialgatherings.adventure.schedule.enabled%
%onembcmi_socialgatherings.adventure.next_open%
%onembcmi_socialgatherings.adventure.time_until_open%
%onembcmi_socialgatherings.adventure.time_until_close%
%onembcmi_socialgatherings.adventure.activity_world_allowed%
%onembcmi_socialgatherings.adventure.reward_world_allowed%
%onembcmi_socialgatherings.opted_out%
%onembcmi_socialgatherings.types%
%onembcmi_socialgatherings.runtime.successes%
%onembcmi_socialgatherings.runtime.participants%
%onembcmi_socialgatherings.last.type%
%onembcmi_socialgatherings.last.players%
%onembcmi_socialgatherings.last.at%
%onembcmi_socialgatherings.cache.size%
```

While Carnival is active, its module expansion also provides:

```text
%onembcmi_carnival.enabled%
%onembcmi_carnival.storage.ready%
%onembcmi_carnival.runtime.active_sessions%
%onembcmi_carnival.games.archery.enabled%
%onembcmi_carnival.games.archery.ready%
%onembcmi_carnival.games.reaction.enabled%
%onembcmi_carnival.games.reaction.ready%
%onembcmi_carnival.tickets%
%onembcmi_carnival.session.active%
%onembcmi_carnival.session.game%
%onembcmi_carnival.session.score%
%onembcmi_carnival.archery.best%
%onembcmi_carnival.reaction.best%
```

Use `%onembcmi_socialgatherings.modules.carnival.enabled%` for schedules or menus that must still read the Carnival switch while the module is dormant. Module-specific `onembcmi_carnival` values are intentionally unavailable after its runtime has been stopped.
