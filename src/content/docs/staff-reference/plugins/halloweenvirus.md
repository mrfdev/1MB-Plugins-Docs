---
title: "Halloween Virus Administration"
description: "Staff guide to Halloween Virus commands and permissions."
---

## Command reference

Player commands are `/hv`, `/hv info`, `/hv help`, `/hv book`, `/hv journal`, `/hv notes`, `/hv seal`, `/hv outbreak`, `/hv worlds`, `/hv hints [world-key]`, `/hv collect`, `/hv claim`, `/hv community`, `/hv effects <full|reduced|off>`, and `/hv reminders [on|off]`. The first opens the six-row collection GUI. The story book and second menu page explain the event and current world/mob hints. The field journal unlocks collection chapters; notes record eligible regional combat and the Seal provides an optional ending. `/hv outbreak` reports temporary regional focus and the weekly schedule. The two direct transaction commands apply the same checks as their GUI buttons. Player routes require an in-game player and the existing `onembcmi.HalloweenVirus.use` permission; Community Challenges additionally require `onembcmi.HalloweenVirus.community`. Console uses the corresponding staff status routes.

### Delayed join invitations

An enabled, active hunt sends one private invitation about 90 seconds after a player joins. Delivery rechecks that the player is still online, has HV access, has fewer than 23 recorded sherds, and has not dismissed reminders for this event edition. Dormant, scheduled, unavailable and reward-only phases stay silent for these hunt invitations. Leaving cancels the pending invitation; reconnecting starts the full delay again. Settings reloads do not requeue an already handled login. Players present during initial module startup receive the same delay from startup.

The default text introduces the scary fall season, spreading virus, 23 sherds and reward claim dates. **[/hv]** opens the menu; **[Don't remind me again]** saves the player's opt-out. `/hv reminders` reports the current preference: `off` hides both later join invitations and the reward-claim reminder; `on` restores future join invitations and an unsent reward reminder when eligible. These commands also work while the event is dormant, provided the module and storage are available. The click includes its original event ID, so an old-season button cannot mute another edition. Saving must succeed before an acknowledgement is shown; a failed save does not silently claim that reminders were disabled.

| Setting | Default | Accepted values |
| --- | --- | --- |
| `announcements.join.enabled` | `true` | Boolean; independent of periodic and manual broadcasts. |
| `announcements.join.delay-seconds` | `90` | Whole seconds from 60 through 120. |
| `announcements.join.message` | Fall-season virus invitation | 1–500 characters of plain text on one line; menu and dismissal buttons are appended automatically. |

Use the existing `/hv admin set <path> <value>` while dormant, or edit the config and `/hv admin reload`. Missing defaults migrate automatically without changing existing announcements. `/hv admin status` shows the global switch and delay; `/hv admin inspect <player|uuid>` shows that player's saved choice. `/hv help`, `/hv debug commands` and tab completion include the player command.

Dismissal is saved by authoritative UUID and `event.id` in `ledger.yml` as `players.<edition>.<uuid>.invitation-dismissed`. Missing values mean invitations are enabled, and existing ledgers require no eager rewrite. Both collection reset modes preserve it; a deliberately new edition starts with a fresh preference. This never consumes sherds, changes rewards or affects effects preferences. The main-thread heartbeat keeps only pending UUIDs and join times, with no per-player scheduled tasks; disk writes use the existing storage worker. Quit and runtime shutdown release pending entries. Choosing a preference also cancels that login's pending invitation before its save.

### Reward-claim reminder

One private reminder per **player UUID and event edition** points a player with all 23 recorded sherds to `/hv` when claims are available. It uses the actual claim calendar, including **25 October through 7 November in Europe/Amsterdam**, and continues through the **2–7 November claims-only period**. Players already online beyond the join delay are checked when claims open; offline players wait for their next eligible login. Completion, permission grants, opting back in, claim resumption or a corrected reward kit can make a waiting online player eligible later without another login.

Delivery requires an online, alive player in Survival with HV access, a complete saved collection, no pending collection or reward, no delivered reward, no busy HV action, reminder opt-in and no saved reminder receipt. The module, ledger and claim settings must be ready, claims open and reward preflight clear. It waits while claims are paused or the placeholder reward is blocked. It does not require inventory space to display the notice; the normal claim checks still apply when the player chooses to claim. The message includes the current claim dates and the same `/hv`/dismissal buttons, and never executes a claim or opens a GUI automatically.

| Setting | Default | Accepted values |
| --- | --- | --- |
| `announcements.reward-reminder.enabled` | `true` | Boolean; independent of hunt invitations and broadcasts. |
| `announcements.reward-reminder.delay-seconds` | `90` | Whole seconds from 60 through 120 after joining or plugin startup. |
| `announcements.reward-reminder.message` | Completed-collection reward notice | 1–500 characters of plain text on one line; claim dates and buttons are appended. |

Existing configs gain these missing defaults automatically. Use `/hv admin set <path> <value>` while dormant, or edit the config and `/hv admin reload`. Status/debug output shows the switches and delays; `/hv admin inspect <player|uuid>` reports the saved receipt. The existing `/hv reminders off` preference applies to both kinds of private reminder; staff broadcasts remain independent.

The existing heartbeat tracks only online UUIDs, join times and this session's notification edition, with no extra timer per player. It sends at most one notice per heartbeat and permits only one pending receipt write, using the existing storage worker. The optional schema-1 field `players.<edition>.<uuid>.reward-reminder-sent` defaults false without rewriting old ledgers. After sending, the worker saves it atomically; normal relogs, settings reloads, restarts, preference toggles and either progress reset preserve a committed receipt. A new edition has its own receipt. No sherd, reward transaction, drop balance or collection state is changed.

Chat has no client acknowledgement. If the server crashes between sending and saving, or storage fails, the notice can repeat on a later reconnect/restart; storage failure is logged and the current session is suppressed. Quit releases the session entry, shutdown clears the tracker and already queued writes drain with the normal storage worker. These notification receipts never serve as proof of reward delivery.

### Staff commands

| Staff command | Purpose |
| --- | --- |
| `/hv admin status` | Show activation, ledger, kit, world, and encounter readiness. |
| `/hv admin report [1-168] [all\|world-key]` | Staff balance totals, default 24 hourly buckets, with natural and admin test encounters separated; requires `admin.inspect`. |
| `/hv admin rewardtrophy [online-player\|uuid]` | Give the 2026 trophy and general story-book templates for reward-kit setup. Defaults to yourself; console must supply an online recipient. |
| `/hv admin bonus <1\|2\|3> [online-player\|uuid]` | Give that Community Challenge's keepsake and general story-book templates for `hvbonus1`, `hvbonus2` or `hvbonus3`. Requires `admin.rewardtrophy`; console names an online recipient. |
| `/hv admin community status` | Inspect Community Challenge dates, targets, personal thresholds, progress and reward readiness. |
| `/hv admin community pause` | Pause community participation without stopping the original sherd hunt. |
| `/hv admin community resume` | Resume community participation within its configured dates. |
| `/hv admin community cap <0-1000000>` | Set the per-player daily pumpkin cap live; `0` removes the cap. Already recorded donations remain counted. |
| `/hv admin community inspect <player\|uuid>` | Inspect personal challenge progression and unresolved contribution/reward evidence; requires `admin.inspect`. |
| `/hv admin community resolve <player\|uuid> <contribution\|1\|2\|3> <delivered\|retry> --confirm` | Reconcile a specific community submission or unresolved challenge reward after checking inventory evidence; requires `admin.reconcile` and the recipient online. |
| `/hv admin validate` | Check current configuration, mapped worlds, sherd/reward CMI templates and safety gates, including the three community reward kits. |
| `/hv admin reload` | Reload the Halloween Virus configuration and runtime. |
| `/hv admin start` | Deliberately start the event for authorized players. |
| `/hv admin auto` | Arm saved hunt dates and enable the HV module; preserve a manual hunt only when the module is already enabled and that hunt is active. |
| `/hv admin stop` | Stop new event actions and clean up owned infected mobs. |
| `/hv admin announce` | Announce the active event and its gameplay introduction. |
| `/hv admin schedule <start> <end>` | Replace hunt start/end ISO instants, select automatic mode, and enable the HV module. |
| `/hv admin world <key> <actual-world>` | Map an event region to an existing server world. |
| `/hv admin set <config-path> <value>` | Edit an existing scalar or list setting while the event is dormant, then validate it. |
| `/hv admin spawn <mob> [variant]` | Create a real infected encounter, optionally choosing an eligible variant such as `boss`; normal safety checks and drop rules still apply. |
| `/hv admin appearance [world-key]` | Read configured regional names, outfit profiles and boss outline colors for all regions or one logical region. Console supported. |
| `/hv admin cleanup [all\|loaded-world]` | Remove loaded event-owned mobs and projectiles in all worlds or one named loaded world, without rewards. |
| `/hv admin spawning status` | Show the persisted spawning pause, natural conversion percentage, and current infected count. |
| `/hv admin spawning pause` | Stop new natural infections and staff test spawns; leave existing encounters and the collection open. |
| `/hv admin spawning resume` | Resume spawning under the configured schedule, rules, caps, and cooldowns. |
| `/hv admin spawning rate <percent>` | Set the natural conversion chance from 0 to 100 percent, including decimals, without ending existing encounters. |
| `/hv admin drops <status\|strict\|credited>` | Inspect or change the saved drop eligibility rule live. `strict` requires a player finishing blow and is the default; `credited` restores the previous recent-hit rule. |
| `/hv admin signatures <status\|on\|off>` | Inspect or toggle telegraphed regional boss moves live. |
| `/hv admin signatures move <world-key> <none\|rush\|guard\|pulse>` | Set the move for one logical region; existing bosses use updated settings. |
| `/hv admin signatures cooldown <seconds>` | Set the delay between boss moves to a whole 10–120 seconds. |
| `/hv admin outbreak [status]` | Inspect the current regional focus, effective chance, expiry and weekly rotation. |
| `/hv admin outbreak start <world-key> <minutes> [multiplier]` | Start a manual focus in an enabled loaded region for 1–1440 whole minutes at 1–5 times the base chance; default multiplier 2. |
| `/hv admin outbreak cancel` | Clear a manual focus and suppress the currently selected scheduled window until its expiry. |
| `/hv admin outbreak rotation <on\|off>` | Enable or disable the weekly rotation; a manual focus is separate. |
| `/hv admin outbreak rotation day <weekday> <world-key\|none>` | Assign one weekday to a logical region or skip that day. |
| `/hv admin outbreak rotation <time\|duration\|multiplier> <value>` | Set the daily `HH:mm` start, 1–1440 whole minutes or 1–5 multiplier. |
| `/hv admin particles [status]` | Inspect the global particle switch, boss/infected aura types, intensity and distance counts. |
| `/hv admin particles <on\|off\|types\|reset>` | Toggle particles, list supported aura types, or reset both aura profiles while preserving the global switch. |
| `/hv admin particles type <boss\|infected> <particle>` | Change the selected aura's particle type live, including already spawned encounters. |
| `/hv admin particles intensity <boss\|infected> <0.25-4>` | Set a bounded density multiplier for full effects; reduced/off preferences still apply. |
| `/hv admin glow [status\|colors]` | Inspect regional boss outline settings or list supported colors. |
| `/hv admin glow <on\|off> <world-key\|all>` | Enable or disable boss outlines live for one logical region or all configured regions. |
| `/hv admin glow color <world-key> <color>` | Change one region's boss outline color live, preserving its enabled/disabled setting. |
| `/hv admin friendly <status\|on\|off>` | Inspect or toggle optional infected animal packs; turning off removes active infected animals on the next encounter pulse. |
| `/hv admin friendly duration <60-120>` | Set the chase duration in seconds for newly created packs. |
| `/hv admin friendly mobs <world-key> <types\|none>` | Choose comma-separated supported animal types for one logical region, or clear that region's animal list. |
| `/hv admin claimwindow <first-day> <last-day> [time-zone]` | Set inclusive reward claim dates in `YYYY-MM-DD` format and optionally their named time zone. |
| `/hv admin claims <status\|pause\|resume>` | Inspect or pause/resume completion claims without stopping a live hunt. |
| `/hv admin rewarditem mark <hvreward\|hvbonus1\|hvbonus2\|hvbonus3>` | Mark one fresh held special item as a protected template for that kit. Save the marked item back into the CMI kit. Requires `admin.pdc`. |
| `/hv admin rewarditem unmark` | Remove only the held fresh template marker. Issued rewards and sherds cannot be unmarked. Requires `admin.pdc`. |
| `/hv admin rewarditems <kit> <inspect\|selected\|legacy>` | Inspect entry-by-entry protection or save the selection mode live. Console supported; requires `admin.pdc`. |
| `/hv admin inspect <uuid-or-online-player>` | Inspect collection, pending operations, and reward state for that identity. |
| `/hv admin reset <player\|uuid> [collection] [--confirm <reason>]` | Preview or clear a player's collection for the current edition; retain any claimed-reward lock. |
| `/hv admin reset <player\|uuid> all [--confirm <reason>]` | Also clear the reward claim so the player can earn another after collecting all 23 again. |
| `/hv admin resolve <uuid-or-online-player> <collection\|reward> <delivered\|retry> --confirm` | Reconcile a specific unresolved operation after inspecting its evidence. |
| `/hv debug status` | Show runtime health and blockers. |
| `/hv debug commands` | List commands and descriptions. |
| `/hv debug permissions` | List the exact permission nodes. |
| `/hv debug placeholders` | List registered PlaceholderAPI values. |
| `/hv debug config` | Show configuration and storage details. |
| `/hv debug pdc` | Inspect event identity on inventory items. |
| `/hv debug pdc hand` | Inspect the exact held copy and state whether it has HV modification protection. |
| `/hv debug pdc stamp` | Explicitly authenticate matching legacy kit sherd samples in the staff player's inventory. |

Read the current command and permission catalog before delegating staff access. The staff test-spawn and PDC inventory commands require an in-game player. Scheduling and `auto`, spawning, drop eligibility, signature moves, regional outbreaks, particle and boss outline controls, cleanup, claim-window controls, and player resets also work from console without the leading `/`. Administrative player identities use authoritative server UUIDs; no Mojang lookup or generated name UUID is a fallback.

## Preparing the trophy and story book

Run `/hv admin rewardtrophy` in game with **two empty storage inventory slots**. It gives one shimmering **Virus Survivor 2026** echo shard and one signed written book, **The Autumn We Endured**, with eight short pages about the fall-season adventure and its place within `/halloween`. The book author is **1MoreBlock**; neither item includes a player name, personal progress or CMI substitution tokens. The trophy uses the native glint override, without unsafe enchantments or combat bonuses. Each item has a maximum stack size of one.

Permission: `onembcmi.HalloweenVirus.admin.rewardtrophy`, also included in `onembcmi.HalloweenVirus.admin`. This authoring permission defaults to false and is separate from event controls and player participation. The command works while dormant and while the placeholder reward kit is still blocked. You may repeat it deliberately for spare templates; it does not complete a collection or record/deliver a player's event claim.

Console usage is `hv admin rewardtrophy <online-player|uuid>`. In game, the optional recipient works too. Names must exactly match a real online username, case-insensitively, preserving the Floodgate prefix such as `.Player`; UUID targeting uses the actual server UUID. No external identity lookup or offline delivery occurs. Dead/offline recipients and players with a busy HV inventory transaction are rejected. If there is insufficient room for both items, neither is given and nothing drops on the ground.

When finalizing `hvreward`, add these **authoring copies** through your normal CMI kit editor. The command does not edit, replace or enable any CMI kit. The small `hv_keepsake` PDC marker identifies their cosmetic design only; it is not collection authentication or a reward issuance id. These templates remain editable and reusable. **Never save copies already delivered by `/hv claim` back into a kit.** In `selected` mode, mark these authoring copies with `/hv admin rewarditem mark hvreward` before saving them into CMI. The authoring marker is distinct from the issuance stamp. Normal HV claims clone the selected templates, preserve the book/components and add fresh issue, recipient and transaction identities for each protected copy. That issued reward then receives the existing HV item-modification protection. Moving, storing, trading and reading follow the existing rules.

Run `/hv admin validate` after completing the whole kit. These two safe templates do not remove restrictions on other placeholder items, change the claim dates, grant public access or bypass collection requirements. This command intentionally creates the commemorative **2026** design; changing the event id does not rewrite its story/year. `/hv help`, `/hv debug commands`, `/hv debug permissions` and tab completion list the command; `/hv debug pdc` also shows the cosmetic keepsake marker.

## Community Challenges

The collection menu links to **Community Challenges**, also available with `/hv community`. Participation requires **both** `onembcmi.HalloweenVirus.use` and the separate **`onembcmi.HalloweenVirus.community`** permission. The community node defaults to **false, including for operators**, and is not a child granted by `onembcmi.HalloweenVirus.admin`. Existing HV participants therefore retain the original adventure while staff deliberately open the new challenges. Players without challenge access see a locked collection-menu card; they cannot open the challenge pages, receive Night Watch kill credit, accept or submit supply quests, donate pumpkins or claim challenge rewards.

Players with challenge access can participate before completing their 23-sherd collection. Claiming **any** community reward still requires all 23 recorded sherds, that stage's personal minimum, its shared goal, safe prepared kit contents and an open reward claim window. The primary `hvreward` claim is independent and does not need to have been claimed first. Giving challenge access does not bypass any of these checks.

The overview labels its sword, carved pumpkin and barrel **Community Challenge: #1**, **#2** and **#3**, respectively. Short hover text separates each player's contribution and minimum from the shared progress and explains the next unlock. Full requirements, dates and claim conditions remain on the individual challenge pages. The bottom-left player heads in the collection and community menus summarize the sherd collection and all three personal requirements, distinguishing locked, not started, in progress and minimum met. Partial deliveries to an active supply quest remain visible before its first Supply Credit is earned; merely accepting a quest is not a contribution. When helping players, distinguish **Minimum met** from reward availability: it satisfies the personal requirement and unlocks the next stage where applicable, but never bypasses the community goal, 23-sherd requirement or claim dates.

A completed supply quest closes after awarding its saved credit. Inactive quest pages show recipe requirements rather than zeroed delivery progress. After meeting the personal minimum, players can explicitly start an **Optional Delivery**; its ingredient counters belong to the new delivery, while earned Supply Credits remain saved. Check the saved credit total when a player reports that their ingredients returned to zero after completion.

The default contribution period begins **2 October 2026 at 00:00** and ends **25 October at 00:00**, in **Europe/Amsterdam**, including all of 24 October. Claims use the existing HV claim window, **25 October through 7 November**. Both the event lifecycle and community participation switch apply; installing the update does not override a dormant or disabled HV module or grant the community permission. Existing live events receive the community defaults without resetting collections, settings or kit contents. Community contributions are separate from the infected spawning end date.

### Permission-controlled test and public opening

After installing the complete new JAR set and restarting, grant the community node only to the intended owner and alt accounts. These **console** examples use placeholders for each account's actual server UUID; resolve those locally from trusted server records, including a Floodgate account's real server UUID. Do not substitute usernames in LuckPerms user operations. Each test account must also have its usual `onembcmi.HalloweenVirus.use` access.

```text
lp user <owner-server-uuid> permission set onembcmi.HalloweenVirus.community true
lp user <alt-server-uuid> permission set onembcmi.HalloweenVirus.community true
```

Review the effective permission for a regular player and each tester with `lp user <actual-server-uuid> permission check onembcmi.HalloweenVirus.community`. LuckPerms wildcard and inherited grants still apply: an existing broad grant can already include this node. If a group should be excluded, use an explicit false for that intended group and verify the tester's effective permission after their individual grant. Do not assume the default can override an administrator's existing permission configuration.

When testing is accepted, grant the node to each intended participant group:

```text
lp group <group-id> permission set onembcmi.HalloweenVirus.community true
```

These permission changes take effect live; no further restart or event stop/start is needed. Players can reopen `/hv` to see their access. To exclude an account deliberately, set its node to `false`; removing an individual grant alone can leave inherited group or wildcard access effective. Revocation blocks new actions and rechecks queued inventory effects before items are changed. It preserves recorded kills, donations, quest progress and claims; already committed contributions remain counted. Restoring access lets a player continue within the normal dates and requirements, without retroactive credit for kills made while excluded.

Use this separate permission to test challenges while the existing public sherd hunt continues. `/hv admin bonus`, staff status, settings and recovery commands retain their existing granular admin permissions and do not require the participant community node. `community pause` is a different control: it pauses contributions for everyone, including testers, so leave participation enabled when testing selected accounts.

The default progression is:

1. **Regional Night Watch:** each listed world's configured quota must finish. The starting total is 1,825 eligible naturally spawned mob kills; each participant needs 10%, rounded up, or **183** personal kills from any eligible region. This unlocks pumpkin deliveries without waiting for community completion.
2. **Light the Last Lantern:** the community needs **75,000 carved pumpkins**. A participant needs **576**, with a starting daily cap of **750**. This unlocks Autumn Relief. The cap resets at the community time zone's midnight, persists across reconnects/restarts and can be changed live through `community cap`. A value of zero means unlimited; raising the cap does not erase donations already counted for that day.
3. **Autumn Relief Stockpile:** players accept a supply quest and deliver its whole recipe, possibly in several submissions. Finishing one gives a saved personal Supply Credit. The community must complete **three quests in each of four categories**. Repeats are optional; a credit is recorded progress, never a transferable inventory token.

The [player guide](https://github.com/mrfdev/1MB-Plugins-Docs/blob/main/project-docs/cmi-api/docs/plugins/halloweenvirus.md#community-challenges) lists all starting world quotas, eligible mobs and supply recipes. Quest requirements use exact materials, including white wool, oak planks and the 26.3 poplar/shelf-mushroom/shrub materials. These are approachable alternatives for island farmers, builders, combat players and woodland explorers. They are not permanent player roles or a requirement to complete every recipe personally.

Community completion never closes participation early. The bars cap at 100%, but recorded totals can exceed the target. Further kills in a completed region and further supplies in a completed category can satisfy a late player's own requirement through 24 October. A full region does not substitute for another region's missing quota. Players see that additional item deliveries are consumed for personal catch-up. Donation totals never increase the personal minimum; only an intentional staff configuration change can alter requirements.

Night Watch uses the community world's mob list independently of the infected variant pool. It resolves logical world keys through the existing HV world mappings. Natural spawn origin and an eligible Survival player finishing blow are required; command/egg/plugin-created mobs, spawners, trial spawners and automatic environmental kills do not count. Staff `/hv admin spawn` encounters cannot be used to inflate the challenge. Do not assume a successful infected test-spawn is a Night Watch acceptance test. Community tracking does not spawn additional entities or scan loaded chunks for mobs.

For item deliveries, the player confirms a displayed amount from their own inventory. Matching vanilla items are consumed, with exact recipe deficits and daily pumpkin allowance revalidated. Custom names, lore, enchantments, PDC and modified item data are not accepted as plain supplies. Do not place event or other custom items in a recipe as a workaround; they remain protected from accidental consumption. See the recovery guidance below before reconciling a submission that needs review.

### Community settings and live controls

Run `hv admin community status` from console or `/hv admin community status` in game. `pause` and `resume` operate the community participation switch; they preserve existing progress. `cap` supports an emergency last-days increase without a restart. Existing `/hv admin claims pause` and `resume` control reward availability within the dates, and `/hv admin stop` stops the event. A pause does not erase stored goals, donations or credits.

Other balance changes use the existing dormant-only `/hv admin set <path> <value>` flow. Review changes first: lowering a goal or changing the personal percentage can immediately change qualification. Do not change the edition id to reset one challenge or make a player eligible again. The main settings are:

| Setting | Starting value / purpose |
| --- | --- |
| `community.enabled` | `true`, subject to the HV event lifecycle and each participant's separate community permission. |
| `community.timezone` | `Europe/Amsterdam`, including pumpkin day boundaries. |
| `community.starts-on` | `2026-10-02`, inclusive local date. |
| `community.ends-exclusive` | `2026-10-25`; the last contribution day is 24 October. |
| `community.watch.personal-percent` | `10`; personal minimum is the configured combined kill target times this percentage, rounded up. |
| `community.worlds.<key>.enabled` | Include this logical region's community quota. |
| `community.worlds.<key>.target` | Required community kills in this region. |
| `community.worlds.<key>.mobs` | Eligible mob types for its Night Watch kills. |
| `community.pumpkins.target` | `75000`, shared total. |
| `community.pumpkins.personal-minimum` | `576`, required personal donations and supply-stage unlock. |
| `community.pumpkins.daily-cap` | `750`; use the dedicated live `cap` command, with `0` for unlimited. |
| `community.quests.<key>.enabled` | Include the quest category. |
| `community.quests.<key>.title` | Player-facing quest name. |
| `community.quests.<key>.target` | `3`, required completed quests in this category. |
| `community.quests.<key>.items.<MATERIAL>` | Exact material and whole quantity per accepted supply quest. |

Do not blindly enable all community regions on a server missing some event worlds. Review their mappings and accessibility before the opening. A required but inaccessible region prevents full community completion. Set appropriate region targets and eligible mobs while dormant, then use validation and the GUI's live requirements as the reference.

### Preparing the three challenge kits

Use the following in game with two empty storage slots, or add an exact online username/server UUID when using console:

```text
/hv admin bonus 1
/hv admin bonus 2
/hv admin bonus 3
```

Each command creates two reusable authoring samples:

| Kit to prepare | Keepsake | General story book |
| --- | --- | --- |
| `hvbonus1` | **Sigil of the Night Watch**, a shimmering amethyst shard | **The Watch We Kept** |
| `hvbonus2` | **Lanternkeeper's Wax Seal**, a shimmering honeycomb | **The Last Lantern** |
| `hvbonus3` | **Hearthkeeper's Token**, a shimmering brick | **Before the Long Night** |

Each book has four short pages, author **1MoreBlock**, no player name and no executable links. The keepsakes use native glint, without combat bonuses or unsafe enchantments. Every sample has a maximum stack size of one. The `hv_keepsake` identity is cosmetic: carrying, copying or trading these samples does not earn a Supply Credit, qualify for a challenge or grant a claim.

These commands use the same `onembcmi.HalloweenVirus.admin.rewardtrophy` permission and online-recipient/capacity rules as the original trophy command. They work while dormant and do not edit CMI kits, grant progress or record a real player's reward. Add the fresh samples to the corresponding kit through the CMI kit editor, alongside any reviewed extra reward items. **Never put an already-issued player reward back into a kit.** In `selected` mode, mark each fresh special sample for its matching kit with `/hv admin rewarditem mark <kit>`. The claim path replaces that authoring marker with fresh reward/recipient/transaction identity when the kit is actually awarded.

Run `/hv admin validate` after editing the kits. Missing or unsafe bonus kits block the corresponding claims, not collecting sherds or contributing to the challenges. Normal above-maximum-enchantment and nested-item safeguards also apply to bonus rewards. The command samples do not bypass restrictions on other kit entries. Finalizing a kit does not automatically grant its contents to previous participants; qualifying players claim it in the appropriate challenge page during the claim window.

### Community transaction recovery

Use `/hv admin community inspect <player|uuid>` before recovery. Submissions and each of the three reward claims have durable transaction evidence. A pending operation is blocked from being repeated automatically; reconnecting or restarting must not consume another set of ingredients or issue another kit while the original outcome is uncertain.

Community player receipts are kept with the native player inventory save. A receipt that disagrees with the ledger blocks further inventory actions for staff review, including a newer receipt left behind after rolling back only the ledger. Keep the community ledger and player inventory backups together. The recipient must be online for receipt reconciliation. A `delivered` decision can also acknowledge the latest already-completed contribution's receipt after staff verify its inventory outcome; it never credits the contribution a second time.

The recovery command is `/hv admin community resolve <player|uuid> <contribution|1|2|3> <delivered|retry> --confirm`. For `contribution`, **delivered** means the recorded items really were removed for the donation, so the pending contribution should be credited; **retry** means the items were not removed and the reservation can be cleared for a fresh deliberate submission. For a numbered reward, **delivered** records the original kit as received; **retry** is only appropriate after verifying that it was not received. Check player inventory/storage and the recorded transaction before choosing. This command is not a progress grant or a way to replay an already delivered reward.

Recipe requirements are recorded when a supply quest is accepted. There is one active quest per player, with no switch/cancel action that discards previously consumed deliveries. Completion grants one credit and clears that active quest; accepting another is deliberate. Changing an active recipe's ingredients or quantities blocks further submission against that mismatched recipe. Restore the original requirements to continue it; do not replace its progress by editing storage. Presentation and community targets are separate from the frozen ingredient fingerprint. Edition changes and manual file rollback are not recovery tools.

## Staff balance report

Use `/hv admin report` for the latest 24 hourly buckets, `/hv admin report 1 wild` for the current hour in Wilderness, or `/hv admin report 168 all` for the retained week. Console and players with `onembcmi.HalloweenVirus.admin.inspect` can use it, including while the event is dormant. The existing `onembcmi.HalloweenVirus.admin` umbrella also grants access. Help, debug command descriptions and tab completion include the route.

Each row shows **spawns / eligible kills / sherds placed**, separately for natural infections and `/hv admin spawn` encounters. Spawns count successful conversions, including infected animal packs. Kills count confirmed, uncancelled deaths satisfying the configured drop eligibility rule and normal protection checks. In default strict mode this includes a player finishing blow, so environmental finishes do not count. The optional credited mode also counts environmental finishes with valid recent player kill credit. Cleanup, expiry and cancelled deaths never inflate eligible kills. Sherds count actual valid item entities placed after issuance, not random-roll successes, pickups or player submissions. A kill near an hour boundary can have its eventual drop in the following bucket. Do not interpret a small sample as a guaranteed 75% ratio or divide kills by spawns as a success rate for the same cohort.

**Completions** count successful normal deposits that reach 23/23, attributed to the world where the final submission began. They include another completion after a staff reset and exclude staff reconciliation. They are not unique participants, regional collection completion or proof of where items were earned: trading and submissions in spawn are valid. The all-world total includes unmapped submission worlds, summarized separately. Configured world keys resolve to their current actual world IDs; changing a mapping leaves old-world totals in the other/unmapped summary.

Statistics begin on installation of this feature, without inventing earlier history. Hourly buckets use UTC boundaries (the displayed timestamps use the event time zone); the current hour is partial. The report prints its window and tracking start. Retention is 168 buckets, with at most 64 distinct world rows plus an overflow row per hour. An edition change starts fresh diagnostic totals; player resets do not erase them.

`balance.yml` sits alongside `ledger.yml` in the HV data directory and is **diagnostic only**. Counters contain no player UUIDs, entity references or item metadata. The existing serialized storage worker loads, aggregates and atomically saves them approximately every 60 seconds and on clean runtime shutdown. A crash, full shutdown queue or failed save can lose unsaved counters; the report is not an audit or reward authority. Failed saves keep in-memory totals for retry and display a warning. A corrupt/missing-primary-with-backup report is preserved and disables statistics, without blocking the hunt or modifying the player ledger; after staff repair, `/hv admin reload` retries loading. Only one report and one periodic save may be pending at a time.

## Permissions

`onembcmi.HalloweenVirus.use` and `onembcmi.HalloweenVirus.community` both default to false, including for operators. Grant them deliberately; the latter adds Community Challenges to existing HV access. Installing the module never grants public participation automatically. `onembcmi.HalloweenVirus.admin` and its granular children also default to false, and the admin parent does not grant community participation. External wildcard or inherited permissions still apply. Use `/hv debug permissions` for the command-specific children and descriptions registered in the running build.

| Permission | Purpose |
| --- | --- |
| `onembcmi.HalloweenVirus.use` | Original player GUI, information, journals/notes/Seal, outbreak status, collection, claim, and preferences; also required alongside the community node. |
| `onembcmi.HalloweenVirus.community` | Additional access to challenge menus, eligible Night Watch kill credit, supply quests, pumpkin submissions and challenge reward claims. Defaults false, including for operators; not included in the HV admin parent. |
| `onembcmi.HalloweenVirus.admin` | Parent for Halloween Virus administration. |
| `onembcmi.HalloweenVirus.admin.event` | Start, stop, automatic arming, status, validation, reload, configuration, scheduling, spawning, drop eligibility, regional outbreaks, boss signatures, particles, boss outlines and friendly-animal controls, appearance diagnostics, cleanup, reward claim dates/pause, and community status/pause/resume/cap. |
| `onembcmi.HalloweenVirus.admin.announce` | Announce the outbreak to permitted players. |
| `onembcmi.HalloweenVirus.admin.spawn` | Spawn bounded staff test encounters. |
| `onembcmi.HalloweenVirus.admin.inspect` | Inspect player progress, community progress, unresolved operations and the staff balance report. |
| `onembcmi.HalloweenVirus.admin.reconcile` | Confirm reconciliation of unresolved original or community operations and verified community contribution receipts. |
| `onembcmi.HalloweenVirus.admin.reset` | Preview and confirm per-player collection resets. |
| `onembcmi.HalloweenVirus.admin.reset.reward` | Additionally permit the `all` reset mode; also requires `admin.reset`. |
| `onembcmi.HalloweenVirus.admin.debug` | Read command, permission, placeholder, configuration, and runtime diagnostics. |
| `onembcmi.HalloweenVirus.admin.pdc` | Inspect inventory identity, authenticate legacy sherd copies and select fresh protected reward templates. |
| `onembcmi.HalloweenVirus.admin.rewardtrophy` | Give reusable 2026 trophy and Community Challenge keepsake/story-book templates to yourself or an online recipient. |

Group-targeted LuckPerms grants use the intended group id. Individual grants use the real server UUID, including Floodgate players. Keep staff mutation permissions separate from the general player access node.

## PlaceholderAPI

These values read cached event and UUID progress snapshots. They do not consume fragments, claim rewards, load chunks, or run commands.

| Placeholder | Value |
| --- | --- |
| `%onembcmi_HalloweenVirus.state%` | Human-readable runtime/schedule state, including blockers. |
| `%onembcmi_HalloweenVirus.live%` | Whether the module is currently active. |
| `%onembcmi_HalloweenVirus.event%` | Current event-edition id. |
| `%onembcmi_HalloweenVirus.end%` | Configured hunt end in the displayed local time zone, or dates-awaiting-review text. |
| `%onembcmi_HalloweenVirus.collected%` | Number of distinct recorded fragments. |
| `%onembcmi_HalloweenVirus.remaining%` | Number of missing fragment types. |
| `%onembcmi_HalloweenVirus.claimable%` | Whether the online player can claim under the window, progress, setup and saved receipt; false for offline/asynchronous evaluation. Inventory capacity is checked at execution. |
| `%onembcmi_HalloweenVirus.claim_window%` | Inclusive first/last claim dates and named time zone. |
| `%onembcmi_HalloweenVirus.claims_open%` | Whether the current event state and date window permit claims. |
| `%onembcmi_HalloweenVirus.spawning_paused%` | Whether spawning is paused or blocked by a pending/failed settings save; other activation/protection/load gates still apply. |
| `%onembcmi_HalloweenVirus.spawn_rate%` | Configured base conversion percentage per eligible natural spawn, before a regional outbreak multiplier. |
| `%onembcmi_HalloweenVirus.reward%` | Durable reward state. |
| `%onembcmi_HalloweenVirus.effects%` | `full`, `reduced`, or `off` preference for the current edition. |
| `%onembcmi_HalloweenVirus.journal_unlocked%` | Story chapters available from the player's saved collection, including the opening chapter; 1 without a player context. |
| `%onembcmi_HalloweenVirus.journal_total%` | Total story chapters, currently 7. |
| `%onembcmi_HalloweenVirus.field_notes%` | Number of regional notes saved for this UUID and edition; 0 without a player context. |
| `%onembcmi_HalloweenVirus.seal_solved%` | Whether this UUID has saved the optional Seal ending for this edition; false without a player context. |
| `%onembcmi_HalloweenVirus.outbreak_world%` | Active regional focus's logical world key, or an empty string when there is no active focus. |
| `%onembcmi_HalloweenVirus.outbreak_ends%` | Active regional focus's exclusive end as an ISO instant, or an empty string. |
| `%onembcmi_HalloweenVirus.community_1_percent%` | Shared Night Watch completion percentage, capped at 100; surplus in one world cannot substitute for another world's quota. |
| `%onembcmi_HalloweenVirus.community_2_percent%` | Shared carved-pumpkin completion percentage, capped at 100. |
| `%onembcmi_HalloweenVirus.community_3_percent%` | Shared Autumn Relief completion percentage, capped at 100; every configured quest category must reach its target. |
| `%onembcmi_HalloweenVirus.community_kills%` | This player's recorded eligible Night Watch kills, or 0 without a player context. |
| `%onembcmi_HalloweenVirus.community_pumpkins%` | This player's recorded carved-pumpkin donations, or 0 without a player context. |
| `%onembcmi_HalloweenVirus.community_credits%` | This player's earned Supply Credits, or 0 without a player context. |

## Worlds, mobs, and fragment pools

World names are exact server identifiers. A display label such as **The End** is not enough to authorize a world. Map each logical region to an existing loaded test world before enabling its encounters. Unlisted worlds are denied. Creating worlds is an owner action; the plugin does not create them, load absent worlds, or force-load chunks.

Every region begins disabled pending mapping and protection review. The starting mappings and mob sets are `end` → `minecraft:the_end` (Enderman), `general` → `general` (Bogged), `nether` → `minecraft:the_nether` (Wither Skeleton, Piglin), `wild` → `wild` (Zombie, Husk, Drowned), `cave` → `cave` (Skeleton, Spider), `acid` → `acidisland` (Drowned, Zombie), `skyblock` → `bskyblock` (Skeleton, Zombie), `oneblock` → `oneblock` (Spider, Zombie), `chunkblock` → `chunkblock` (Zombie, Spider), and `skygrid` → `skygrid` (Skeleton, Spider). Verify these against the actual server instead of assuming an installed world exists.

| Region key | Display region | Kits |
| --- | --- | --- |
| `end` | The End | `hv01`, `hv02` |
| `general` | General World | `hv21` |
| `nether` | The Nether | `hv03`, `hv04`, `hv05` |
| `wild` | The Wilderness | `hv06`, `hv07`, `hv08` |
| `cave` | Cave World | `hv09`, `hv10` |
| `acid` | Acid World | `hv11`, `hv12`, `hv23` |
| `skyblock` | Skyblock | `hv13`, `hv14` |
| `oneblock` | Oneblock | `hv15`, `hv16`, `hv22` |
| `chunkblock` | Chunkblock | `hv17`, `hv18` |
| `skygrid` | Skygrid | `hv19`, `hv20` |

General World is a separate logical region, mapped to the actual world `general`, with `BOGGED` as its only starting hostile type. It starts disabled pending the same mapping and protection review as other regions. Confirm that the world contains usable swamp or mangrove swamp habitat: [Minecraft’s official Bogged description](https://www.minecraft.net/en-us/article/minecraft-java-edition-1-21) lists those natural spawning biomes. Bogged from trial spawners, eggs and commands do not enter the automatic infection path. Staff can use `/hv admin spawn BOGGED boss` in an enabled General World for an explicit test; that remains subject to the normal test-spawn gates.

The one-time regional upgrade moves `hv21` out of the End pool and into General World while retaining all other configured pool entries. Endermen outside the logical `end` region are replaced with spiders, except in General World where they become Bogged. Other configured mob types are retained and duplicate entries are removed. This leaves Oneblock with spiders and zombies in the starting configuration; the other game-type defaults already use Overworld mobs. Existing custom Nether/End mob choices other than Endermen are not silently removed: review those lists against your intended world theme.

Collected `hv21` remains collected. Authentic unused `hv21` copies found in the End still work, including after a trade. No kit is renamed, renumbered, recaptured or restamped, and no player progress is reset. The edition, issued-item identity and spent-item rules are unchanged. A newly added General region remains disabled until staff review and enable it; this can temporarily leave `hv21` available only through existing copies and trades.

Selections are balanced per recipient UUID and event edition: choose randomly among the least-issued types in the eligible world pool, then durably advance the selected type's count. The 75% default drop roll is separate from this choice. Trading does not rewrite issuance history. A delivery interrupted after reserving a selection can advance the balance without delivering an item; it does not cause an automatic duplicate payout.

The regular infected mob set uses existing vanilla combat behavior: zombies, husks, drowned, skeletons, strays, bogged, wither skeletons, endermen, shulkers, spiders, cave spiders, piglins, and piglin brutes. World rules must choose an appropriate subset. Optional animal packs use a separate supported chase goal and require explicit configuration, described below. Other passive mobs, such as bats, remain unsupported. A mob must support the configured natural-spawn path to appear without a staff test spawn.

### Finding and testing encounters

`/cmi spawnmob` does not trigger random infection: automatic conversion accepts only untouched natural spawns. The default chance is 1.5% per eligible natural spawn, with a 90-second participant cooldown and the configured encounter caps. For a direct test, enter an enabled world with a matching mob, such as `wild` for zombies, use Survival with god mode and vanish off, and move at least 120 blocks from that world's spawn. Look at solid ground within 24 blocks with two clear blocks above it, then run `/hv admin spawn ZOMBIE` while the event is active. Both your location and the mob location must pass protection checks and the default 96-block spawn safety radius.

The command reports the actual blocking condition, including unsafe ground, game mode, active vanish, invulnerability, missing access, spawn distance, world border, protection denial, server load, and encounter caps. Vanish eligibility uses CMI’s supported API and the player’s existing local UUID record. A fresh CMI vanish check also honors compatible vanish-provider flags. Missing CMI, missing cached identity, or an API failure blocks combat participation until the integration is available; the check performs no external identity lookup. Staff-spawned infected mobs use the same weighted variants and eligible-kill loot rules as natural encounters; the command bypasses the random conversion chance and player spawn cooldown, but not the spawning pause, world/protection rules, or caps. These explicit test spawns use Bukkit's `CUSTOM` spawn reason and remain subject to installed plugins' spawn-event rules; they are not `NATURAL` spawns.

CoreProtect 25's `coreprotect:entity_origin` byte-array tag records an ordinary mob's original location for audit logging. HV accepts and preserves that exact tag during natural infection and staff test spawns. Other PDC keys, including other CoreProtect keys, remain protected, as do custom names, scoreboard tags, NPC/pet markers, leashes and mounts. No CoreProtect configuration change is needed. If a test spawn fails after creating its candidate, the command identifies the actual rejection, including a bounded list of blocking PDC key names or an outfit warning to check in console. It does not expose stored values. Older builds could incorrectly report “No eligible variant” for these failures even when the requested boss variant was configured.

Encounter caps, minimum/maximum player distance, cooldowns, lifetimes, health, damage, scale, variant weights, and effects are runtime-controlled. Use the in-game guide and config diagnostics for the installed settings. Normal infected and boss variants must remain recognizable and escapable. A permitted kill creates at most one fragment; parties can share the physical item, not claim a second personal copy for every contributor.

Particles are private visual effects for permitted, online, alive viewers within 24 blocks who can see the infected mob. With `encounters.particles: true`, `/hv effects full` emits the configured aura about once per second, spread around the mob's body. At intensity `1`, ordinary infected emit 16/10/5 particles within 8/16/24 blocks; bosses emit 48/32/16. Both profiles default to purple Witch particles. `reduced` keeps one particle every four seconds regardless of intensity, and `off` emits none. Nearby-player queries and per-pulse viewer budgets cap full effects at 96 particles per player and reduced effects at eight, shared across encounters even in a crowd. Client particle settings still apply. God mode, vanish, and non-Survival modes do not suppress these private visuals. They still block combat participation, new test spawns, and fragment rewards. Viewers alone do not keep an encounter alive: without an eligible combat participant, the normal disengagement timer still removes it. For a visual test, spawn an encounter in eligible Survival first, then enable god mode and compare `full`, `reduced`, and `off` before that timer expires.

Change aura settings during the event, without stopping HV or restarting the server. Wait for each saved-status response before the next change:

```text
/hv admin particles status
/hv admin particles types
/hv admin particles type boss END_ROD
/hv admin particles intensity boss 1.5
/hv admin particles type infected SOUL
/hv admin particles intensity infected 0.5
```

These changes apply to existing and newly spawned encounters on their next due effects pulse and persist across restarts. They do not clear mobs, pause spawning, invalidate collection/claim actions, close menus, or change player preferences. Invalid values are rejected before saving, and a failed save leaves the prior visuals active. Supported types are `WITCH`, `SOUL`, `SOUL_FIRE_FLAME`, `END_ROD`, `ENCHANT`, `PORTAL`, `REVERSE_PORTAL`, `CRIMSON_SPORE`, `WARPED_SPORE`, `SMOKE`, and `FLAME`. Type names are case-insensitive; `minecraft:end_rod` is also accepted. Types that need extra item/block/color data or emit additional bursts are excluded from this bounded aura setting.

Intensity accepts finite values from `0.25` to `4`. It multiplies the distance-based full count, rounded to an integer and capped by the shared viewer budget; raising it does not bypass reduced/off preferences. For example, boss intensity `1.5` requests 72/48/24 particles at the three distance bands. `/hv admin particles reset` restores both types to `WITCH` and both intensities to `1`, retaining the global enabled/disabled state. `/hv admin particles off` and `on` toggle the existing global particle switch, including completion particles; completion sounds remain separately controlled. Aura types and intensity affect encounters only, so the completion celebration retains its own colors and counts.

| Setting | Default | Purpose |
| --- | --- | --- |
| `encounters.particles` | `true` | Existing global switch for encounter and completion particles. |
| `encounters.aura.boss.particle` | `WITCH` | Boss aura type. |
| `encounters.aura.boss.intensity` | `1.0` | Boss density multiplier, 0.25–4. |
| `encounters.aura.infected.particle` | `WITCH` | Ordinary infected aura type. |
| `encounters.aura.infected.intensity` | `1.0` | Ordinary infected density multiplier, 0.25–4. |

Upgrades fill missing aura settings automatically, retain an existing `encounters.particles: false`, and preserve already configured aura values. No new permission or placeholder is needed; `/hv help`, `/hv debug commands`, `/hv debug config` and tab completion expose the controls.

The initial conversion chance is 1.5% of eligible natural spawns, with infected/boss weights 9:1. Spawners, eggs, breeding, other plugin spawns, named mobs, pets, and existing herds are excluded. Passive animals are eligible only through the separately enabled friendly-animal settings. The eligible Survival player must be both the tracked last attacker (directly or through their projectile) and Bukkit's credited killer, with a positive, uncancelled hit in the previous 30 seconds and no more than 64 blocks separation. The default strict rule additionally requires that player's attack or projectile to deliver the finishing blow.

### Player finishing blows and automated farms

```text
/hv admin drops status
/hv admin drops strict
/hv admin drops credited
```

These commands work live in game and console with `onembcmi.HalloweenVirus.admin.event` (or the admin umbrella). Omit `/` in console. They save `encounters.require-player-finishing-blow` asynchronously and apply to existing and new encounters without clearing mobs, pausing spawning, closing menus, resetting collections or interrupting reward claims. A failed save retains the previous rule; status shows the published rule while a save is pending. Help, debug command/config listings, tab completion and the main admin status expose this control.

`strict` sets the value to `true`, the default for both fresh and upgraded configurations. The lethal `EntityDeathEvent` damage source must identify the credited player as attacker and either that same player as the direct attacker (ordinary/sweeping melee, mace smash or spear) or a projectile shot by that player. It rejects lava, falling, cramming, drowning and other environmental finishes even when Paper still credits a recent player hit. Burning after Fire Aspect/Flame, passive Thorns damage, pets, golems, TNT and lingering potion clouds are not qualifying finishing attacks. A projectile impact, including a thrown trident or splash potion's immediate damage, may qualify; a later burning or poison tick does not.

`credited` explicitly sets the value to `false` and restores the previous recent-hit/kill-credit behavior, including environmental finishing damage with valid recent player credit. Both modes retain existing Survival/access, contributor, range, world, protection, cancellation and once-only issuance checks, followed by the unchanged configured drop chance. An existing explicit `false` survives later upgrades. Malformed non-boolean configuration values are rejected. A death awaiting its next-tick confirmation must satisfy strict mode if it was enabled at death or at confirmation; switching modes cannot retroactively relax that pending death.

This prevents fully automatic finishing from qualifying under strict mode; it does not detect farms or autoclickers. A player who manually finishes a weakened mob still qualifies. The extra check reads the existing death event's entity references and compares UUIDs/types once per owned death. It adds no polling task, damage history, entity scan or disk operation. Player names and sherd trading remain unrelated to combat eligibility.

Default limits are 48 owned mobs globally, 12 per world, and three near a player. New encounters use a 90-second player cooldown and pause when measured MSPT exceeds 45. Mobs expire after 600 seconds and disengage after 60 seconds. Event tasks inspect the bounded owned set instead of globally scanning every entity every tick.

### Adjusting a live outbreak

Use the dedicated spawning controls while the hunt is live; they save without despawning existing encounters or changing player progress:

```text
/hv admin spawning status
/hv admin spawning rate 0.5
/hv admin spawning pause
/hv admin cleanup all
/hv admin spawning rate 1.5
/hv admin spawning resume
```

`rate 0.5` means a 0.5% conversion chance for each eligible natural spawn. It is not a multiplier for vanilla mob spawning, and it does not change the fragment drop chance. `rate 0` stops natural conversions but still permits explicit staff test spawns; `pause` stops both. Pausing leaves existing infected active and eligible for normal combat drops. Caps, cooldowns, protections, and load limits always remain in force, including at 100%.

To stop further infections and remove existing ones, pause first, then clean up. `/hv admin cleanup wild` targets the actual loaded world named `wild`; omitted scope or `all` targets all loaded worlds. Only HV-owned entities and their projectiles are removed, using removal rather than combat death, so no loot or experience is awarded. Ordinary mobs remain. Cleanup cancels queued conversions globally, including with a single-world scope, but does not pause future spawning. It never loads worlds or chunks; stale tagged infected are removed when their entities load later. Spawning pause and rate persist across restarts. A failed spawning-settings save keeps new spawning blocked until a successful retry or reload.

### Temporary regional outbreaks

Regional outbreaks temporarily multiply the natural infection chance in one enabled region. They do not change the base rate, vanilla spawn frequency, fragment pools, the 75% default kill-drop roll or the balanced fragment selection. Other regions keep the base chance. The effective chance is capped at 100%; a zero base chance remains zero. Hunt dates, global spawning pause, protection checks, eligible players, load limits, caps and cooldowns remain authoritative.

These commands work live and from console under `onembcmi.HalloweenVirus.admin.event`. Use a logical region key, such as `wild`, and wait for each save confirmation:

```text
/hv admin outbreak status
/hv admin outbreak start wild 120 2
/hv admin outbreak cancel
/hv admin outbreak rotation day monday wild
/hv admin outbreak rotation time 18:00
/hv admin outbreak rotation duration 120
/hv admin outbreak rotation multiplier 2
/hv admin outbreak rotation on
```

Manual starts require an active hunt, unpaused spawning, a positive base chance and an enabled, loaded region. Duration is a whole **1–1440 minutes**; multiplier is **1–5**, including decimals, and defaults to 2 when omitted. A manual focus takes precedence over the rotation while it lasts. Starting an effective focus sends an announcement to permitted online players; `/hv outbreak` and staff status show its expiry and the weekly schedule. An unavailable hunt, spawning state or world is reported as waiting, without granting a boost.

The weekly rotation is **off by default**. Its starting configuration is:

| Setting | Default |
| --- | --- |
| `outbreaks.rotation.enabled` | `false` |
| `outbreaks.rotation.start-time` | `18:00`, strict 24-hour `HH:mm` |
| `outbreaks.rotation.duration-minutes` | `120` |
| `outbreaks.rotation.multiplier` | `2.0` |
| `outbreaks.rotation.days.monday` | `wild` |
| `outbreaks.rotation.days.tuesday` | `nether` |
| `outbreaks.rotation.days.wednesday` | `end` |
| `outbreaks.rotation.days.thursday` | `cave` |
| `outbreaks.rotation.days.friday` | `skyblock` |
| `outbreaks.rotation.days.saturday` | `skygrid` |
| `outbreaks.rotation.days.sunday` | `oneblock` |

The rotation uses `rewards.time-zone`, **Europe/Amsterdam** by default, so its clock matches the claim calendar. A duration measures elapsed minutes from the local start and may cross midnight. Use the full weekday name and `none` to skip a day, for example `/hv admin outbreak rotation day sunday none`. Disabled or unloaded regions receive no effective boost.

`cancel` clears a manual focus and suppresses the current scheduled window until that window ends; it does not disable later days. Turning rotation off leaves a manual focus intact. Pause prevents a boost while paused but does not extend its original expiry; resuming may reactivate its remaining time. `/hv admin stop` cancels the current focus and stops the event. Nothing reopens encounters during claims-only grace or after the hunt closes.

Manual expiry and cancellation are saved under `outbreaks.manual.*`, `outbreaks.suppressed-until` and `outbreaks.suppression-run`. Expired boosts are rejected by time on every use, including after restart; expiry needs no successful config write to restore the base chance. Live edits share the serialized settings-save gate. Invalid settings leave the current configuration unchanged, and failed spawning-related saves keep new spawning blocked until a successful retry or reload. These controls do not clear player progress or remove existing infected mobs.

### Regional boss signature moves

Signature moves start **enabled** with conservative settings. They apply only to managed boss variants, excluding animal packs. Ordinary infected retain their existing attacks. The Wilderness (`wild`) and Acid (`acid`) default to `rush`; the Nether to `pulse`; End, General, Cave and all four sky/island regions default to `guard`. Custom region keys default to `none` unless configured.

- `rush`: a short horizontal movement toward the target, only from the ground and into a loaded, permitted destination.
- `guard`: temporarily multiply incoming damage by 0.65 by default, a 35% reduction.
- `pulse`: use a normal cancellable damage event, then a modest native knockback only if damage takes effect and the target remains eligible. Existing variant damage rules apply.
- `none`: no signature move in that region.

The target receives a readable action-bar warning before the move, even with `/hv effects off`. The default warning lasts at least two seconds; cooldown is 20 seconds and requires a visible eligible target within six blocks. Losing the target, changing settings or failing protection checks cancels the pending move. Signatures create no terrain changes, extra entities, equipment drops or additional fragment rolls.

```text
/hv admin signatures status
/hv admin signatures cooldown 30
/hv admin signatures move nether guard
/hv admin signatures off
/hv admin signatures on
```

These commands work live and from console with `onembcmi.HalloweenVirus.admin.event`. Existing bosses read successfully saved settings on the encounter pulse. Turning signatures off leaves the mobs and their ordinary combat/drop rules intact. Additional tuning is available in configuration while dormant:

| Setting under `encounters.signatures` | Default | Accepted values |
| --- | --- | --- |
| `enabled` | `true` | Boolean |
| `cooldown-seconds` | `20` | Whole 10–120 seconds |
| `windup-seconds` | `2` | Whole 2–5 seconds |
| `range` | `6.0` | 2–8 blocks |
| `rush-strength` | `0.45` | 0.1–0.65 |
| `pulse-strength` | `0.25` | 0.05–0.35 |
| `guard-seconds` | `3` | Whole 1–5 seconds |
| `guarded-damage-multiplier` | `0.65` | 0.5–0.9 |

Set individual moves under `worlds.<key>.signature-move`. Review actual client readability and knockback balance before public launch, especially on narrow terrain. The starting sky/island moves use guard, which does not push players.

### Optional infected animal packs

This feature starts **off**, and every region's `friendly-mobs` list starts empty. It only considers new vanilla `NATURAL` spawns of `COW`, `SHEEP`, `PIG`, `CHICKEN`, `RABBIT`, and `MOOSHROOM`. Both the global friendly switch and the region list must allow the animal. Configure a logical world key such as `wild`, not its display label:

```text
/hv admin friendly status
/hv admin friendly mobs wild COW,SHEEP,CHICKEN
/hv admin friendly duration 90
/hv admin friendly on
```

All four commands work from console and require `onembcmi.HalloweenVirus.admin.event` in game. The existing world must be enabled and pass protection checks. To remove the feature, use `/hv admin friendly off`; already infected animals are removed on the next encounter pulse without loot. `friendly mobs wild none` clears the optional animal types for that logical region. Global `/hv admin spawning pause` instead prevents new infections while leaving existing packs to finish normally.

Every animal has its own normal infection roll. Nearby animals that are already being infected can join a non-full pack targeting the same eligible player; the plugin does not scan and infect an ordinary herd or spawn extra animals. A join must satisfy the same natural-spawn, minimum player distance, world/protection, load, and global/world/nearby cap checks. Joining an existing pack bypasses only that participant's spawn cooldown and never resets it. Staff can explicitly create a test encounter with `/hv admin spawn COW` after enabling that type for the world.

| Setting | Default | Allowed values |
| --- | --- | --- |
| `encounters.friendly.enabled` | `false` | Explicit opt-in switch. |
| `encounters.friendly.chase-seconds` | `90` | 60–120 seconds for new packs. |
| `encounters.friendly.max-pack-size` | `3` | 2–6 infected animals; all general encounter caps still apply. |
| `encounters.friendly.pack-radius` | `24` | 8–32 blocks for joining a pack. |
| `encounters.friendly.speed` | `1.15` | Pathfinding speed multiplier from 0.5 to 1.5. |
| `encounters.friendly.attack-damage` | `2` | Base contact damage from 0 to 6; `0` makes packs chase without attacking. |
| `worlds.<key>.friendly-mobs` | `[]` | Supported animal types for that logical region. |

Use the dedicated commands for live toggling, species selection, and duration. Other scalar tuning uses the usual dormant configuration workflow. Each pack shares one target UUID and a fixed deadline; joining animals inherit its remaining time. Joining or adjusting the configured duration does not extend an active pack. A shorter general encounter lifetime can end a pack sooner. Animals use a bounded Paper chase goal, retaining an existing vanilla float goal where present, and attempt contact attacks no more than once every 1.5 seconds with line of sight. Base damage is still scaled by the chosen infected variant: with shipped multipliers, `2` becomes `2.5` for ordinary infected or `3` for bosses, before normal damage handling.

Named or baby animals, owned/PDC-marked or scoreboard-tagged animals, leashed animals, vehicle/passenger animals, tamed animals, and breeding spawns are excluded. These checks are repeated before conversion. Existing ordinary animals are not converted. Once infected, animal interactions, breeding, shearing, and egg drops are blocked so the encounter cannot become a farm or pet. Vanilla attacks and other ordinary AI goals are replaced by the controlled chase behavior.

Quitting, dying, or changing worlds ends the target's pack without moving it to another player or resetting its deadline. Loss of eligibility, unsafe positions, chunk unload, shutdown, and the usual encounter checks also remove or disengage the encounter safely. At the hard deadline, remaining owned animals are **removed without loot**, not cured or returned to a herd. Eligible combat kills use the same world sherd pool and fragment chance as other infected; normal animal loot is suppressed.

### Regional boss outlines

Boss variants have a native glowing outline by default, including Endermen, spiders, shulkers and optional animal bosses that cannot wear humanoid outfits. Ordinary infected do not receive it. Each region controls the outline through two appearance settings:

| Setting | Default | Purpose |
| --- | --- | --- |
| `worlds.<key>.appearance.boss-glow` | `true` | Enable the identifying outline for boss variants in this region. |
| `worlds.<key>.appearance.boss-glow-color` | Regional color below | Choose a Minecraft named color; custom regions default to `dark_red`. |

| Region key | Default outline color |
| --- | --- |
| `wild` | `dark_red` |
| `general` | `dark_green` |
| `nether` | `red` |
| `end` | `black` |
| `cave` | `gold` |
| `acid` | `green` |
| `skyblock` | `blue` |
| `oneblock` | `light_purple` |
| `chunkblock` | `yellow` |
| `skygrid` | `aqua` (cyan) |

These are logical region keys, so the chosen colors follow a region when its actual world is remapped. Upgrades fill missing settings automatically and preserve saved choices. Colors use the 16 Minecraft named colors, not dye hex values or random palettes. `cyan` is accepted and saved as `aqua`; `/hv admin glow colors` lists the supported names. Black may blend into the End's dark background, so check it in game and choose a brighter color if needed.

Use the live controls with `onembcmi.HalloweenVirus.admin.event`, in game or console. Wait for each save confirmation before the next change:

```text
/hv admin glow status
/hv admin glow colors
/hv admin glow color wild dark_red
/hv admin glow color skygrid cyan
/hv admin glow off end
/hv admin glow color end dark_purple
/hv admin glow on end
```

Changing a color does not enable a region whose outline is off. Use `/hv admin glow off all` or `on all` to toggle every configured region together. Valid changes are saved asynchronously before taking effect, persist across restarts, and update existing bosses on the next encounter pulse, about one second later. No reload or event stop is needed. These commands leave encounters, spawning, open menus, collection and reward actions running. Invalid values or a failed save leave the previous outline settings active.

This identifying outline is independent of `/hv effects full|reduced|off`, `encounters.particles`, and particle intensity. Minecraft can render it through walls within the mob's normal entity tracking range. It is not limited to eligible event participants or to the 24-block private particle radius; it does not extend entity tracking or load chunks.

HV maintains its own marked teams on the main scoreboard and each distinct scoreboard currently used by online players. It does not replace player scoreboards, objectives, or existing teams. If another plugin owns a boss's scoreboard entry or takes control of its team or color, that external state takes precedence and the displayed color may differ. Entries and owned empty teams are released as encounters end, viewers switch scoreboards, or HV stops. The same bounded encounter pulse performs maintenance; there is no separate repeating glow task.

### Configurable appearance

Regional appearance now supports named bosses, dyed leather armor, armor trims, and suitable weapons through Paper's supported item/equipment API. Ordinary infected retain the default `Infected {mob}` name and their vanilla equipment unless given an outfit. Bosses use the following initial profiles:

| World key | Boss name | Outfit | Leather dye | Trim pattern / material |
| --- | --- | --- | --- | --- |
| `end` | `Void Herald {mob}` | `end-boss` | `#7E38C4` | `eye` / `amethyst` |
| `nether` | `Ashen Overlord {mob}` | `nether-boss` | `#C43822` | `snout` / `quartz` |
| `wild` | `Thornbound Stalker {mob}` | `wild-boss` | `#326B2A` | `sentry` / `emerald` |
| `general` | `Marshbound Harrier {mob}` | `general-boss` | `#556B2F` | `wild` / `copper` |
| `cave` | `Echo Warden {mob}` | `cave-boss` | `#273B50` | `ward` / `diamond` |
| `acid` | `Caustic Reaver {mob}` | `acid-boss` | `#8AAE1E` | `coast` / `redstone` |
| `skyblock` | `Skyborne Harbinger {mob}` | `skyblock-boss` | `#64BDE9` | `spire` / `gold` |
| `oneblock` | `Fractured Sentinel {mob}` | `oneblock-boss` | `#D08C3F` | `rib` / `copper` |
| `chunkblock` | `Rift Marshal {mob}` | `chunkblock-boss` | `#866A55` | `vex` / `iron` |
| `skygrid` | `Gridbound Revenant {mob}` | `skygrid-boss` | `#D13AA6` | `silence` / `amethyst` |

Each seeded outfit has a full leather armor set. Skeletons, strays, and bogged use bows; wither skeletons use stone swords; piglins use golden swords; piglin brutes use golden axes. Zombies, husks, and drowned use stone swords in the wild/general/cave/skyblock/oneblock/skygrid profiles and iron swords in the end/nether/acid/chunkblock profiles. Equipment is applied only to supported humanoids; Endermen, spiders, shulkers, and optional animals receive the regional name without an outfit. A region may therefore have an outfit ready even when its starting mob list has no humanoid. Armor and weapons affect normal combat, so test their balance together with the variant's health and damage multipliers.

Regional name and outfit settings are `worlds.<key>.appearance.infected-name`, `boss-name`, `infected-outfit`, and `boss-outfit`; `boss-glow` and `boss-glow-color` control the independent outline described above. Empty outfit values preserve vanilla equipment. Names are plain text, at most 128 characters, and support only `{mob}` and `{world}` placeholders. The world key is logical, such as `wild`; `{world}` uses the configured region display label.

Profiles live under `encounters.outfits.<id>` with at most 32 profiles. Their `equipment` section accepts `head`, `chest`, `legs`, `feet`, `main-hand`, and `off-hand`. Each configured slot has a `material` and optional `color`, `trim-pattern`, `trim-material`, and `unbreaking`. Per-mob overrides use `mobs.<ENTITY_TYPE>.<slot>` inside that same profile. For example, this changes the seeded Wilderness profile's helmet and zombie weapon:

```yaml
encounters:
  outfits:
    wild-boss:
      equipment:
        head:
          material: LEATHER_HELMET
          color: '#326B2A'
          trim-pattern: sentry
          trim-material: emerald
      mobs:
        ZOMBIE:
          main-hand:
            material: IRON_SWORD
```

Merge this example into the existing configuration. Missing shipped default leaves are restored during configuration migration, so deleting a seeded slot does not reliably disable it. Set an entire region outfit to `''` to retain vanilla equipment. To clear one seeded armor slot, explicitly set `material: AIR`, `color: ''`, `trim-pattern: ''`, and `trim-material: ''`, plus `unbreaking: 0`. When changing leather to another armor material, set `color: ''`; keep a valid trim pair or clear both trim fields. Omitted slots in a custom profile preserve the mob's existing equipment, while an explicit `AIR` slot removes it.

Armor materials must match their slot; supported armor tiers and turtle helmets are accepted. Hand slots accept swords, axes, spears, bows, crossbows, tridents, maces, and shields. Dye accepts quoted `#RRGGBB` for leather armor only, or `''` to disable it. Trims require both a valid pattern and material from the server registry, and apply only to armor.

**Random choices and enchanted armor:** `material`, `color`, `trim-pattern`, and `trim-material` also accept a YAML list of 1–32 distinct valid choices. Each choice has equal probability. Alternatively, use `random` alone for `color` (any RGB color), `trim-pattern` (any loaded registry pattern), or `trim-material` (any loaded registry material). Weapons must use an explicit material list so staff control their combat strength. Choices are rolled independently per configured slot when a new infected mob is equipped; existing mobs keep their equipment. Random does not guarantee a different result on successive spawns. All choices are validated before activation, including alternatives that would not have been selected on a particular spawn.

Set `unbreaking: 1` for actual Unbreaking I and its normal enchantment shimmer. Values 0–3 are accepted, with 0 meaning no enchantment. This is the item shimmer, not a glowing entity outline or a light source. Gear already remains unbreakable for the encounter, so this option primarily provides the desired appearance. No other enchantment or arbitrary item metadata is accepted. The upgrade adds `unbreaking: 0` to missing seeded armor settings, preserving existing colors, trims, weapons and custom values.

For example, merge these leaves into `encounters.outfits.wild-boss` to randomize the helmet and zombie weapon:

```yaml
equipment:
  head:
    material: LEATHER_HELMET
    color: random
    trim-pattern: random
    trim-material: random
    unbreaking: 1
mobs:
  ZOMBIE:
    main-hand:
      material: [STONE_SWORD, IRON_SWORD, IRON_AXE]
```

For a complete matching-tier leather set, repeat the color, trim and Unbreaking settings under `chest`, `legs`, and `feet`, keeping their existing leather materials. Colors and trims still roll independently for each piece. To keep a regional color theme, use a palette such as `color: ['#326B2A', '#618B32', '#254822']` instead of any RGB color. Trim pools work the same way, for example `trim-pattern: [sentry, wild, ward]` and `trim-material: [emerald, copper]`. Mixing AIR or non-leather materials into a dyed armor pool is rejected; clear incompatible metadata when changing materials.

Keep dye hex values quoted in YAML. Configure while dormant, then reload and validate. `/hv admin set` can edit registered default leaf paths, including choice lists; edit the configuration file to add a new profile or additional per-mob overrides. Commands work in console too; wait for each save confirmation before sending the next command. For the seeded Wilderness helmet and zombie weapon, no server restart or rebuild is needed:

```text
/hv admin stop
/hv admin set encounters.outfits.wild-boss.equipment.head.color random
/hv admin set encounters.outfits.wild-boss.equipment.head.trim-pattern random
/hv admin set encounters.outfits.wild-boss.equipment.head.trim-material random
/hv admin set encounters.outfits.wild-boss.equipment.head.unbreaking 1
/hv admin set encounters.outfits.wild-boss.mobs.ZOMBIE.main-hand.material [STONE_SWORD, IRON_SWORD, IRON_AXE]
/hv admin validate
/hv admin start
```

For other armor pieces, repeat the four `head` commands with `chest`, `legs`, and `feet`. `/hv admin stop` removes the current infected encounters; outfit edits require dormant mode because equipment can alter combat strength. The dedicated `glow` commands can change outlines live. Command changes save and apply automatically. After editing the file instead, run `/hv admin reload` while dormant, then validate and start. Use `/hv admin auto` instead of `start` when restoring the automatic seasonal schedule. `/hv admin appearance` reports whether each selected outfit contains random choices or Unbreaking, together with its boss outline setting.

```text
/hv admin appearance wild
/hv admin spawn ZOMBIE boss
```

The optional variant id selects a configured variant that permits the current world and mob. It does not bypass spawning pause, permissions, protections, caps, or eligibility checks. Without a variant id, the existing weighted selection applies. Name and outfit changes affect newly created encounters; live outline controls also update existing bosses.

Configured outfit gear is unbreakable for the encounter's lifetime, including helmets exposed to sunlight. It is not a second reward source: equipment drops, pickup, piglin bartering, equipment dispensing, and player interactions with owned infected are blocked. Combat deaths clear normal drops and experience before the usual sherd roll. Arrows and thrown tridents retain owned-projectile tracking and cannot be picked up; cleanup removes them without loot. Ordinary mobs keep their usual interactions. Review these protections with the actual client and mob types before launch.

### Protection readiness

Protection checks fail closed. WorldGuard 7 allows only locations without a named region, with `mob-spawning` and `mob-damage` permitted; virtual/error results deny. Without WorldGuard, a world requires the explicit reviewed-unprotected-world allowlist. Other installed unsupported claim providers still block encounters. Status output identifies these providers; do not disable a provider or remove its safety check to make testing pass.

PlotSquared is checked per world through its public 7.6 API. A world containing any PlotSquared plot area is excluded completely, including roads and unclaimed plots. If PlotSquared manages only `builders`, its installation does not block `wild`, `end`, `nether` or the other event worlds. Those worlds still undergo the normal WorldGuard or explicit unprotected-world checks and other encounter gates. No exception list or hard-coded world name is needed. Scope is queried afresh, so adding a plot area takes effect without an HV reload. A disabled, unavailable or failing PlotSquared API denies encounters until it can be checked; an unprotected-world entry does not override that failure or allow encounters in plot worlds.

`PROTECTION: Not checked` is the initial status, not an approval. `/hv admin validate` reports the most recent encounter-location result; it does not test every location in every world. After starting, an eligible `/hv admin spawn ZOMBIE boss` test in `wild` exercises the location checks and reports a specific refusal when blocked. A successful check with PlotSquared installed identifies the non-plot world before the normal protection result.

HV has no BentoBox dependency and makes no BentoBox API calls. BentoBox's presence does not blanket-block island worlds. Automatic infection considers new vanilla `NATURAL` spawns permitted by the installed plugins, then applies the configured HV chance and encounter gates. Cancelled spawn and combat-damage events remain cancelled. HV-initiated targeting also dispatches the standard cancellable target event before assigning a player; cancellation and final target changes are rechecked, and friendly packs keep their original player UUID. Dedicated BentoBox/island-policy integration is deferred optional work, not a launch prerequisite.

Test the actual island setup as part of gameplay acceptance: confirm permitted natural spawns can become infected, denied spawns are not converted, cancelled damage stays blocked, and the configured world pools make all 23 sherds obtainable. Plain matching-name test worlds do not establish those outcomes for the live plugin setup. This event-based behavior does not certify every BentoBox flag or addon policy through a dedicated API adapter. Explicit `/hv admin spawn` encounters use Bukkit's `CUSTOM` reason and remain subject to installed spawn-event rules.

## Unlockable journal and completion celebration

`/hv journal` and **Your Field Journal** (slot 39 in both collection and world menus) open a virtual Adventure book with a progress cover and seven chapters. The chapter thresholds are 0, 1, 5, 10, 15, 20 and 23 distinct recorded catalogue IDs. This uses `onembcmi.HalloweenVirus.use`; there is no staff unlock command. Help, tab completion and `/hv debug commands` list the route. Locked pages contain only an anonymous chapter number and the required count; their hidden titles and story text are not sent to the client. Opening the book rechecks access and reads a fresh snapshot. The book creates no inventory item and performs no ledger write.

Unlocks are derived from the current edition's durable collection, with no separate unlock flags or migration. Existing players receive the matching chapters immediately. Carried items and pending deposits do not count; traded, properly authenticated submitted items do. A reset relocks chapters according to the remaining collection. A new edition starts at the opening chapter. A reward claim does not relock chapters, and reading remains available while dormant to permitted players. The seven story texts and thresholds ship with the plugin rather than being editable settings.

After a normal deposit successfully finalizes, newly crossed thresholds produce one private chat notification. Crossing 23 recorded types also produces one optional private celebration on the main thread. Full uses 12 Happy Villager and 8 End Rod particles, plus one quiet experience-orb chime; reduced uses 3 Happy Villager particles and no sound; off emits neither. The existing `encounters.particles` and `encounters.sounds` switches apply independently to this celebration too. Client particle and sound settings still apply. The burst is sent only to the completing player. No entities, fireworks, item drops, potion effects, scheduled animations or retained player references are created.

The final successful deposit leaves the HV menu closed so the burst is visible; another plugin's menu is not closed. Partial deposits retain the usual refreshed collection menu. Failed/cancelled deposits, repeated submissions, menu reopening, reconnects, initial migration and staff reconciliation do not replay the celebration. A stale event generation or ineligible/disconnected player suppresses pending presentation without undoing durable progress. A cosmetic exception is logged without changing the deposit outcome. There is no delayed replay: after a crash or disconnect at the final boundary, chapters still unlock from the saved progress. After a deliberate collection reset, completing a fresh collection can celebrate again; spent issuance IDs remain spent. Completion never bypasses reward readiness or the claim window.

## Encounter notes and the optional Seal ending

`/hv notes` opens a virtual field-notes book. The first confirmed eligible combat in each of the ten canonical regions records its short observation. This includes dealing or receiving positive, uncancelled damage with any managed infected mob, not just a boss or killing blow. The existing Survival, permission, proximity, protection and event gates apply. Merely exploring a region, spectator/god-mode viewing, cancelled damage and trading do not discover a note. Observations are bounded, drained on the existing encounter pulse and saved off the server thread; repeated combat in a recorded region creates no new ledger entry.

Notes are optional and independent of collection chapters. A player can complete the collection through authentic trades without any notes. Locked pages do not reveal their hidden story text. Notes remain readable while dormant and persist across reconnects, restart and both collection reset modes. A new event edition starts fresh. The catalog ships with the plugin; it does not require an additional exploration system or configurable quest conditions.

`/hv seal` opens the three-symbol **Rebuild the Seal** puzzle. Clues are in the collection journal chapters at 5, 10 and 20 recorded types. Players must have all 23 types recorded to save the optional ending. They can retry incorrect sequences or clear their current choices freely. Solving consumes no items, grants no reward, changes no claim state and never becomes a claim requirement. A completed ending can be reread from the journal or Seal screen, including while dormant; it does not bypass the reward date window.

Both routes use `onembcmi.HalloweenVirus.use`. Their collection/world-menu entries use virtual icons and create no inventory book or reward. Each puzzle sequence belongs to its current server-owned menu session. Close, quit, world change, reset, reload, permission changes and stale pages invalidate actions; completion rechecks the current edition, saved collection and busy state before saving. The ledger also checks the 23-type requirement and makes repeated solves idempotent. A player must wait for a pending claim or collection submission before solving.

The schema-1 ledger adds `players.<edition>.<uuid>.field-notes` (bounded canonical region keys) and `seal-solved` (boolean). Missing fields mean no discoveries and an unsolved Seal; old ledgers need no eager rewrite. Both reset modes clear the solved flag and retain its previous value in the reset audit, while preserving regional notes, invitation choice and effects preferences. Spent item IDs and reward/reset rules remain unchanged.

## Per-world collection hints

`/hv worlds` shows each player's saved regional progress, missing `hv01`–`hv23` IDs, marked fragment titles, configured infected mob types, boss title, availability and exploration clues. Completed regions are green with a glint. The **Only Missing** filter excludes completed or empty pools; pagination and filter changes rebuild a fresh player snapshot. No displayed sherd is an issued collectible.

`/hv hints` gives up to 12 regional summary rows in chat and directs players to the GUI for the full list. `/hv hints wild` gives the selected logical region's details; tab completion lists configured keys. Both use `onembcmi.HalloweenVirus.use` and require an in-game player. There is no new permission or PlaceholderAPI value. Viewing hints never writes progress, checks or consumes inventory items, issues rewards, teleports players, or loads chunks.

All collection hints and the collection page's **Find in** labels use the actual `worlds.<key>.sherds` pools. Remapping or overlapping pools is reflected immediately after configuration reload. Friendly types are hidden unless enabled, and mob types without an eligible world/type variant are excluded. Disabled and unloaded worlds remain visible for planning and trading. Availability reports the hunt/spawning state; it does not certify that a particular location passes protection, distance, cooldown, or load checks. Installed plugins' ordinary spawn, target and damage cancellations still apply, including in island worlds.

Customize optional region clues in the HV configuration:

```yaml
worlds:
  wild:
    collection-hints:
      - 'Explore beyond spawn and protected builds.'
      - 'Check natural spawns while travelling at night.'
```

Each list accepts at most four nonempty plain-text lines of at most 100 characters. Formatting/control characters and non-text values are rejected. Use `[]` to hide custom clues while retaining generated progress, mob and boss information. Existing configurations gain default regional clues automatically; saved custom values are preserved. Edit while dormant, then reload and validate. Registered default paths also accept `/hv admin set worlds.wild.collection-hints ['Your clue here.']`; custom region paths can be edited in the file.

Progress is counted from recorded IDs, so unsubmitted inventory items do not count. Empty pools are not labelled complete. If configured pools omit a fragment, the collection page says it has no assigned world and `/hv admin validate` lists the missing pool mapping. Existing authentic issued fragments keep working. Hints do not change drop chance or balanced random selection.
