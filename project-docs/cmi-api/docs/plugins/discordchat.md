# DiscordChat

## Player FAQ

### Can I check my points from Discord?

DiscordChat supports an optional Discord `/discordchat` command. Once staff enable it, use it in **#server-chat** for a reply visible only to you. It shows your linked Minecraft account, available points, XP toward your next point, current streak and next milestone, today's message XP and daily cap, earning guidance, in-game menu commands, and the [DiscordChat guide](https://docs.1moreblock.com/player-guides/plugins/discordchat/).

The reply tells you how much message XP remains today or says **Daily cap reached**, with the hours and minutes until the cap resets. Reset follows midnight in the server's configured calendar timezone, normally Europe/Amsterdam. Message XP is shared across qualifying Discord and in-game chat; separate bonus XP does not use this cap.

You can check your saved progress while logged out of Minecraft, provided the Minecraft server and its DiscordSRV bot are running. If you are not linked, start with `/discord link` **in Minecraft**. A linked account without saved activity receives getting-started help. A temporary lookup failure does not display a made-up balance.

The command only shows your own information. It cannot spend points, claim rewards or upgrade items. Checking it earns no XP or points and does not extend the recent-Discord chat window. It is limited to #server-chat, including when extra channels earn chat XP. Minecraft menu permissions and claim rules still apply when spending points in game.

This command is disabled by default and requires separate staff activation. Installing a newer JAR does not enable it. If it is unavailable in Discord, ask staff whether it has been enabled.

### What chat counts toward DiscordChat progress?

Link your Minecraft and Discord accounts using `/discord link`. Meaningful messages through the configured server-chat bridge can count in either direction. Unlinked accounts do not earn these rewards. Source rates and the recent-Discord activity requirement follow the server configuration.

Staff can also enable earning in selected Discord-only channels without forwarding their messages to Minecraft. Only `#server-chat` remains the two-way chat bridge.

### How can Discord activity affect in-game XP?

The Beta 2 example configuration keeps Discord-to-Minecraft message XP at 100%. With these settings, linked in-game chat earns 80% while a meaningful linked Discord message in `#server-chat` is less than six minutes old, and 0% after that window expires. Chat still goes through when it earns no XP. One qualifying Discord participant opens the window for everyone linked in game; in-game messages cannot extend it.

Staff can also configure different XP percentages for extra Discord-only channels. Their messages stay on Discord and do not open the in-game earning window. Quality checks and daily message caps remain shared across channels. These rates and the time window are configurable; `/discordchat status` and the optional Discord information command describe the active earning rules.

### Why did a message give no XP?

Quality checks exclude spam, repeated messages, bot commands, low-effort lines, and link-only posts. Daily caps also apply. `/discordchat status` shows your progress; adding useful context matters more than sending many messages. It also explains when in-game XP is waiting for recent Discord chat.

### How many points can I earn from chat each day?

The configured 1MB daily message cap is **130 XP**, equivalent to **5.2 points** at 25 XP per point. Complete points convert automatically and the remainder carries forward. Streak XP, conversation bonuses, first-Discord bonuses and milestone points have their own rules, so message XP is not your entire daily total. Switching channels does not give you another daily message cap. Staff can tune the cap and earning rates.

### Do I need a milestone before XP becomes points?

No. Complete XP units convert automatically into spendable points, with the remainder carried forward. The default is 25 XP per point. Streak milestone points are a separate bonus.

### Can I exchange AFKShrine Notes for DiscordChat points?

Yes. When available to you, `/afkshrine exchanges` offers **4 DiscordChat points for 8 physical AFKShrine Notes**. Review the trade and confirm it there. It uses authentic Note items, not your pending AFKShrine balance or ordinary paper. See the [AFKShrine Note exchange guide](https://docs.1moreblock.com/player-guides/plugins/afkshrine/#what-can-i-do-with-afkshrine-notes) for details.

### How does the one-day streak milestone work?

The default milestone list starts with **1 Day Streak**, before the seven-day milestone. With this milestone enabled, your first qualifying linked message completes it automatically and awards a one-time **25-point starter bonus** by default. You do not need to click or buy anything, and this bonus is separate from normal chat XP.

Existing players who have not completed day one earn it on their next qualifying message. Reloading the plugin, opening the menu, sending repeated or blocked chat, or restarting a streak does not award it again. Your completion and bonus remain in `/discordchat milestones` and `/discordchat history`. The next target skips milestones you have already completed, even after your streak resets.

The later milestones remain at **7, 30, 90, 100, 180, and 365 days**. Staff can configure the milestone list and starter bonus. Existing custom lists are preserved, so check `/discordchat milestones` for the milestones available on your server.

### Where can I see the leaderboards?

Open `/discordchat` and click **Top**. Choose **Points**, **Streak**, **Messages**, **Words**, or **Emotes** to see the top ten players. Points ranks current spendable balances; Streak ranks current activity streaks. Messages, Words, and Emotes use the same tracked totals as the existing chat command.

Use **Refresh** for updated results, **Back** to choose another leaderboard, or the **DiscordChat** compass to return to the main page. Browsing costs no points and can be done from any world or game mode with DiscordChat access. Empty rankings say **No rankings yet**.

`/discordchat top points` and the other metric commands remain available in chat. The menu uses the same ordering and player display names. The **Your Stats** head in the bottom-left corner uses your current Minecraft skin, just like the index and other subpages. Click it to show your DiscordChat status in chat.

### What is Community Pulse, and does it give rewards?

Community Pulse is an activity dashboard. Open `/discordchat pulse` to see the community's recorded activity. Clicking its cards or reaching a community message total does not award a kit, points, or a booster.

- **Today** and **Last 7 Days** show how many players have recorded activity, plus message, word, and emote totals.
- **7-Day Activity** lists the most active participants.
- **Current Boosts** shows DiscordChat XP multipliers already running through staff events or scheduled bonus periods. These increase future DiscordChat XP earnings; opening the screen does not activate them.

Your personal progress comes from qualifying linked chat, which earns XP and converts into spendable points at the configured rate (25 XP per point by default). Personal streak milestones award additional points automatically. To buy a kit, an unlock, or an available Jobs or mcMMO booster, spend points through `/discordchat rewards` and confirm the purchase. The Jobs and mcMMO rewards are separate from the DiscordChat XP boosts shown in Pulse.

### How do I spend points, and why might a reward be blocked?

Open `/discordchat rewards` and review the confirmation. Rewards can have point costs, one-time ownership, player or server-wide cooldowns, or an unavailable dependency. If a previous delivery needs review, give staff its reference.

### How do I preview or switch my chat prefix and suffix?

Use `/discordchat prefix` or `/discordchat suffix`, or choose **Chat Cosmetics** from `/discordchat`. Both commands open a menu with prefixes on the left and suffixes on the right. **Discord** appears only under prefixes, and **Chatty** only under suffixes. Hover over your head at the top centre to see your current prefix, Minecraft name and suffix together. Each choice also previews how it would look, including choices you have not unlocked.

Click an unlocked choice to select it; click the selected choice again to turn it off. **Prefix Off** and **Suffix Off** independently clear each side. A green dye means that side is already off. Its lore directs you to the unlocked name tags (prefixes) or signs (suffixes) below to turn one on; clicking the dye while already off repeats that guidance in chat. When a cosmetic is active, clicking its Off dye removes it. Clicking the selected name tag or sign also turns it off. Switching is free and does not spend points or grant permissions. Locked choices explain the matching reward. Hidden or disabled unlock rewards still provide these explanations without appearing in the shop or becoming purchasable. The **Unlock Rewards** button opens the reward list, where purchases still require their usual confirmation.

Existing direct commands such as `/discordchat prefix discord`, `/discordchat suffix chatty` and `/discordchat suffix off` still work, and now show the selection in the menu. Tab suggestions include only presets you can currently select in that position, plus `off`; the menu lists the other possibilities. Larger lists use **Previous Choices** and **More Choices**.

The preview shows DiscordChat cosmetics around your Minecraft username. Other chat plugins may apply additional ranks, nicknames or colours. Staff can edit preset `.text` values, optional `.name` values, and `gui.cosmetics.*` translations. Reload closes old cosmetic menus; reopen to see the new text. Existing unlock permissions and saved selections are preserved. Older configuration lists that include Discord under suffixes or Chatty under prefixes no longer show those duplicate choices.

### Why does my cosmetic appear in the preview but not in chat?

The preview and the server's chat formatting are separate. If your unlocked cosmetic is selected and appears in the preview but is missing from your chat messages, let staff know. You do not need to buy it again. Staff can check the [CMI cosmetic setup instructions](https://github.com/mrfdev/1MB-Plugins-Docs/blob/main/project-docs/cmi-api/docs/plugins/discordchat.md#showing-cosmetics-in-cmi-chat), including the chat format used by your group.

### Can I start a fishing or farming tournament with points?

Public Beta 2 includes two rewards in `/discordchat rewards`: **15m fishing tournament** for **150 points**, and **15m farming tournament** for **200 points**. Each starts a random tournament for everyone and has its own **one-hour server-wide cooldown**, matching the existing mcMMO and Jobs boosters. Review the purchase and confirm it to start the event.

Both tournaments last **15 minutes**. Fishing and farming keep their usual Pyro scoring and prizes. These rewards start an event; they do not give the buyer a kit or guarantee a prize. Staff can adjust the prices, cooldowns, and eligible tournament types.

Purchases pause while either tournament is running. Pyro automatic scheduling stays disabled on 1MB; events start through staff commands, CMI schedules, or a confirmed reward purchase. DiscordChat checks whether an event is running, but cannot predict future CMI schedule commands. An unavailable integration or unreadable tournament status also blocks the purchase. A blocked purchase spends no points. If a start cannot be verified after the command runs, staff review the saved transaction before another tournament purchase can proceed.

The menu shows whether each tournament reward is currently available. An unavailable card cannot be purchased.

### Can I request a day of extra Discord EXP?

Public Beta 2 includes **Discord EXP day request** for **75 points**. Confirming it sends mrfloris an in-game CMI mail asking for a day of extra **MEE6 chat EXP on Discord**. Staff activate the day manually; buying this reward sends the request and does not immediately enable a boost. It does not award DiscordChat points or Minecraft XP.

There is a **24-hour server-wide cooldown**, so one player requests the day for the community. The price and cooldown are configurable. A missing or full staff mailbox blocks the purchase without spending points. If delivery is uncertain, staff review the request before another can be bought. The menu shows the reward's current availability.

### What does the Welcome points bundle give me?

The Beta 2 bundle exchanges **300 DiscordChat points for 100 Welcome points**, once per player. Welcome points are the separate balance used in the `/points` shop. DiscordChat checks the balance increase before confirming the reward. If the points service is unavailable, the purchase is blocked. An uncertain payout needs staff review before another purchase; report it with the transaction ID rather than buying again.

### What does the money bundle give me?

The configured 1MB bundle exchanges **500 DiscordChat points for 50,000 in-game money**. Check `/bal` before and after purchasing to see the increase. It has a **six-hour personal cooldown**, so buying it does not block other players from buying their own. Review the current price and payout in the confirmation before spending points.

### Why does a reward say “Already unlocked”?

DiscordChat checks whether you already have all the permissions or group access offered by a one-time unlock, even if you received them before DiscordChat. If you do, the reward shows **Already unlocked** and cannot spend your points or start a cooldown.

For bundles with several unlocks, having only some of them does not block a purchase. For example, already having access to the MobHat menu does not prevent buying a new mob cosmetic. If your existing access expires or is removed, an unlock you have never claimed through DiscordChat can become available again. If your access cannot be checked, the purchase pauses without spending points.

### Where can I claim rewards or upgrade tools?

Reward purchases and tool upgrades require **Survival mode** in an allowed world. The configured worlds are **wild, general, end, nether, acid, cave, chunkblock, skyblock, oneblock, and skygrid**. Builders, spawn, legacy, and every unlisted world are blocked. Creative, Adventure, and Spectator cannot claim, including staff and OPs.

You can browse the menus from any world. The **Where to Claim** compass lists the allowed worlds. A blocked purchase or upgrade spends no points. Moving worlds or changing game mode after opening a confirmation does not bypass the checks. You can still cancel, retrieve your deposited tool, or receive a staff refund from elsewhere. Chat XP and streak points are unaffected by these claim rules.

If the menu says **Claims are paused: staff must check the allowed-world list**, staff need to configure that list and reload. This blocks claims everywhere, even if rewards and tools were previously enabled.

### What does “Coming soon” mean on a reward?

Staff can show selected disabled rewards as **Coming soon**. These are possible future rewards, with no promised release date. You can read their description, but clicking cannot open a purchase or spend points. Other disabled rewards can remain hidden. An enabled reward with an unavailable dependency still has its separate **Unavailable** message.

### Can staff adjust menu colours and long descriptions?

Long descriptions and help text wrap into shorter lines. Inventory titles default to dark teal. Staff can adjust the title colour, wrapping width and translated text, then reload and reopen the menus to check the result.

### How do reward cooldowns work?

The reward menu shows each reward's cooldown and how long you have left to wait. A personal cooldown applies to your next purchase of that same reward; other players and other rewards have their own timers. A server-wide cooldown blocks that reward for everyone until it expires. The timer starts after a successful purchase, and clicking a reward that is still on cooldown spends no points. The repeatable 1MB item and money bundles use **six-hour personal cooldowns**. The Jobs, mcMMO, fishing and farming rewards each have their own **one-hour server-wide cooldown**; the EXP-day mail request uses **24 hours server-wide**. Staff can change these values.

Fishing and farming also share an active-event check: either running tournament temporarily blocks both choices. This is intentional and separate from their individual cooldowns.

### Do tool upgrades ask me to confirm?

Yes. Choosing an eligible upgrade opens a confirmation before applying it. In `/discordchat tools`, place exactly one tool or weapon in the yellow slot below the chest, then choose an upgrade on the right. You see the proposed item, enchantment level, and point cost before pressing **Confirm Upgrade**. **Cancel Upgrade** or **Back** returns to the choices without spending points. Closing returns your original item; if your inventory is full, it stays stored for recovery. The yellow pane is only a guide and cannot be collected.

Only confirming can apply the upgrade or spend points. Changed items, prices, settings, permissions, or an insufficient current balance invalidate the review. Leaving an allowed world or leaving Survival also blocks confirmation. A configuration reload requires a fresh review.

Issued Halloween Virus keepsakes cannot receive these upgrades, even outside the event. The menu rejects them before spending points and returns the original item when closed. Ordinary kit supplies and items that only share their names or lore remain eligible.

If the item cannot receive the upgrade, the tool explains why and spends no points. An enchantment already at or above the offered level is kept: selecting Unbreaking IV for an Unbreaking V item will not lower it or charge you.

### How do I move an item into or out of the tool slot?

Pick up exactly one item with a normal inventory click, then click the yellow marker below the chest. To return the deposited item to your inventory, click it with an empty cursor. Wait for that move to finish before clicking again. Shift-click, dragging across the menu, number keys, offhand swaps and creative copying are blocked.

Closing the menu returns the deposited item, including an upgrade you confirmed. If your inventory is full, the item stays stored: make space and reopen `/discordchat tools` or rejoin. If you die with an item deposited, it remains stored for recovery after respawning. A cancelled kick leaves the menu alone. If recovery finds a matching item in your inventory or on your cursor, staff must review the safety record before another copy can be returned.

### Can I hide reminders or milestone announcements?

`/discordchat optout` toggles invite reminders. `/discordchat celebrations` separately controls public announcements of your own major milestones. Neither command is an account-unlink command.

### Can staff check DiscordChat from the console?

Staff can use `discordchat debug status` from console. It shows the build, active or dormant state, integrations, DiscordSRV hook, chat-tracking settings, and reward/tool switches. It works even when DiscordChat gameplay is disabled. The same command works in game with a leading `/` for authorized staff.

Staff can add a player name or UUID, for example `discordchat debug status Alex`, to inspect an existing profile. This does not create profiles or change progress. An unknown player produces a clear message. Players can continue using `/discordchat status` for their own progress.

## Commands

The table below lists Minecraft commands. The optional **Discord-side** `/discordchat` is a separate private information command, available only in #server-chat when enabled.

| Command | Explanation | Example |
| --- | --- | --- |
| `/discordchat` | Opens the DiscordChat overview GUI with points, streak, tracked words/emotes, reminders, rewards, and milestones. | `/discordchat` |
| `/discordchat status [player\|uuid]` | Shows your detailed linked state, points, EXP progress, streak, and chat totals. Looking up another player shows a limited public status; self/staff-only diagnostics stay hidden. | `/discordchat status Alex` |
| `/discordchat top [points\|streak\|messages\|words\|emotes]` | Shows the top 10 DiscordChat profiles for a public metric. Rows use the CMI display name when available, show the Minecraft name and UUID on hover, and open that player's public status when clicked. | `/discordchat top streak` |
| `/discordchat pulse` | Opens the community pulse GUI with today's activity, seven-day totals, and active XP boosts. Console receives the same data as chat output. | `/discordchat pulse` |
| `/discordchat rewards` | Opens the point trade GUI. | `/discordchat rewards` |
| `/discordchat tools` | Opens the point-funded item tools GUI for Unbreaking IV, Fortune IV, and Looting IV. | `/discordchat tools` |
| `/discordchat milestones` | Shows the configured streak milestones and your next target. | `/discordchat milestones` |
| `/discordchat history` | Opens the milestone history GUI with hit dates and bonus point details where available. | `/discordchat history` |
| `/discordchat link` | Explains `/discord` and `/discord link` so players can join and link DiscordSRV. | `/discordchat link` |
| `/discordchat optout` | Toggles friendly Discord invite reminders for that player. | `/discordchat optout` |
| `/discordchat celebrations` | Toggles whether your own major DiscordChat milestone broadcasts can be announced publicly. | `/discordchat celebrations` |
| `/discordchat prefix [preset\|off]` | Opens cosmetic choices and previews; an optional argument selects an unlocked prefix or turns it off. | `/discordchat prefix` |
| `/discordchat suffix [preset\|off]` | Opens cosmetic choices and previews; an optional argument selects an unlocked suffix or turns it off. | `/discordchat suffix` |
| `/discordchat admin check` | Runs the read-only reward readiness report for catalog ids, dependencies, CMI kits, command templates and roots, LuckPerms targets, costs, and unused definitions. | `/discordchat admin check` |
| `/discordchat admin inspect <player\|uuid>` | Staff view for another player's DiscordChat progress. | `/discordchat admin inspect Alex` |
| `/discordchat admin export <player\|uuid>` | Writes a Markdown staff report under `plugins/1MB-CMIAPI/DiscordChat/exports/`. | `/discordchat admin export Alex` |
| `/discordchat admin community [days]` | Writes a Markdown community activity report for the last N days. | `/discordchat admin community 30` |
| `/discordchat admin archive <days> preview` | Previews old daily rows that can be archived while lifetime totals remain intact. | `/discordchat admin archive 180 preview` |
| `/discordchat admin archive <days> confirm` | Removes old daily rows after writing an archive report. Lifetime totals, points, streaks, and milestones are preserved. | `/discordchat admin archive 180 confirm` |
| `/discordchat admin event status` | Shows the current DiscordChat XP event multiplier. | `/discordchat admin event status` |
| `/discordchat admin event start <duration> <multiplier> [reason]` | Starts a temporary DiscordChat XP multiplier that Boosters `/rate` can display while active. | `/discordchat admin event start 2h 2 community-night` |
| `/discordchat admin event stop` | Stops the temporary DiscordChat XP multiplier. | `/discordchat admin event stop` |
| `/discordchat admin award <player\|uuid> helpful [reason]` | Adds the configured staff-recognition XP/points for a standout helpful reply. | `/discordchat admin award Alex helpful answered redstone question` |
| `/discordchat admin award <player\|uuid> xp <amount> [reason]` | Adds audited XP, immediately converts complete point units, and reports the converted amount. The XP is clamped by `manual-awards.max-exp`. | `/discordchat admin award Alex xp 50 community help` |
| `/discordchat admin award <player\|uuid> points <amount> [reason]` | Adds audited spendable points, clamped by `manual-awards.max-points`. | `/discordchat admin award Alex points 25 event helper` |
| `/discordchat admin collectible [player] [amount]` | Creates stamped DiscordChat keepsake items for building the collectible reward kit. | `/discordchat admin collectible Alex 8` |
| `/discordchat admin reload` | Reloads configuration, translations, reward definitions, and live runtime state. | `/discordchat admin reload` |
| `/discordchat admin grantpoints <player\|uuid> <amount> [reason]` | Adds spendable points with audit logging. | `/discordchat admin grantpoints Alex 100 event-prize` |
| `/discordchat admin takepoints <player\|uuid> <amount> [reason]` | Removes spendable points with audit logging. | `/discordchat admin takepoints Alex 50 correction` |
| `/discordchat admin transaction status <player\|uuid> [transaction-id]` | Shows the active or most recent persisted reward transaction, command progress, attempts, retry safety, and failure reason. | `/discordchat admin transaction status Alex` |
| `/discordchat admin transaction retry <player\|uuid> [confirm]` | Retries the active failed transaction from its persisted command progress without charging again. Use `confirm` only when delivery progress is marked uncertain. For any remaining delivery, the recipient must be online, alive, in Survival, and in an allowed world, including forced retries. | `/discordchat admin transaction retry Alex` |
| `/discordchat admin transaction refund <player\|uuid> confirm` | Returns the reserved points and one-time eligibility for the active pending, delivered, or failed transaction. A second refund is refused. | `/discordchat admin transaction refund Alex confirm` |
| `/discordchat admin transaction acknowledge <player\|uuid> <transaction-id> confirm` | Records a staff-verified Pyro tournament start, delivered EXP-day request or Welcome points payout and finalizes its purchase without replaying the command. Check the exact transaction's delivery first. | `/discordchat admin transaction acknowledge Alex <transaction-id> confirm` |
| `/discordchat admin reset <player\|uuid> confirm` | Resets player progress, retaining any external-credit receipts that prevent duplicate payouts. | `/discordchat admin reset Alex confirm` |
| `/discordchat admin smoke` | Shows DiscordSRV hook state, target channel, linked account count, and tracking counters. | `/discordchat admin smoke` |
| `/discordchat reload` | Reloads config, milestone values, and reward definitions. | `/discordchat reload` |
| `/discordchat debug` | Shared debug page with runtime, build, Paper, Java, category, and docs metadata. | `/discordchat debug` |
| `/discordchat debug status [player\|uuid]` | Read-only staff overview while active or dormant; an optional target shows existing staff profile details. Console needs no leading slash. | `discordchat debug status Alex` |
| `/discordchat debug economy` | Estimates earning pace and reward cost bands from current config. | `/discordchat debug economy` |
| `/discordchat debug noxp [page]` | Shows staff totals for no-XP reasons so quality filters can be tuned. | `/discordchat debug noxp` |
| `/discordchat debug first` | Shows first Discord message state for day, week, month, and year. | `/discordchat debug first` |
| `/discordchat debug fireworks [player]` | Gives staff sample fireworks for creating the `discordchat_fireworks` kit. | `/discordchat debug fireworks Alex` |
| `/discordchat debug permissions` | Lists declared permission nodes. In game this is paginated; console output is not paginated. | `/discordchat debug permissions` |

## EXP, Points, And Milestones

Default behavior:

- Short normal message: `2` EXP.
- Emote-only message: `1` EXP.
- Messages with at least `5` words receive a `35%` long-message bonus.
- Messages with emotes, emoji, or stickers receive a `20%` emote bonus.
- Messages must pass quality checks before they can earn XP or increment streaks.
- Messages starting with configured bot prefixes such as `?`, exact low-effort lines such as `hi`, `hey`, `lol`, `k`, and `playerlist`, configured blocked fragments, repeated recent messages, link-only messages, and 85%+ caps-heavy shouting are tracked but receive no XP.
- Active conversationalists get a small extra bonus every configured number of meaningful messages, with a daily cap.
- A conversation-cluster bonus can add small party-style XP when several distinct linked players chat meaningfully in the public server-chat window.
- The first meaningful Discord-origin message of the day, week, month, and year can add small transparent bonus XP.
- The first meaningful Discord-origin message of the day, week, month, or year can also broadcast one friendly in-game celebration, if enabled.
- `/discordchat admin event start <duration> <multiplier> [reason]` multiplies message, conversation, streak, and first-Discord bonus XP while active. Boosters `/rate` only shows DiscordChat while this event is active.
- Configurable bonus windows can add recurring XP boosts, such as weekend chat boosts. They stack with the temporary event multiplier and only affect future earned XP.
- One message is capped at `8` EXP.
- Daily message EXP is capped at `60`.
- The first qualifying chat activity on a new Amsterdam calendar day increments the streak and adds `10` streak EXP.
- Milestones are `1`, `7`, `30`, `90`, `100`, `180`, and `365` days by default in Beta 2. All seven fit the first milestone row. Existing custom lists are preserved.
- Every XP award immediately converts complete units using floor conversion. At the default ratio, `24.9` EXP remains pending, `25` EXP becomes `1` point with `0` pending, and `62.7` EXP becomes `2` points with `12.7` pending.
- Day one gives a fixed one-time starter bonus of `25` points by default, independent of the player's balance. Each later milestone gives at least `25` points or `20%` of current points, whichever is higher. Milestone completion does not control ordinary XP conversion.
- Major milestones can broadcast a friendly in-game celebration. Players can use `/discordchat celebrations` to keep their own milestone announcements private.

The milestone display points to the first uncompleted configured target, retaining completed milestones after a streak reset:

```text
Streak: 0 days / 1
Streak: 1 day / 7
Streak: 6 days / 7
Streak: 8 days / 30
Streak: 83 days / 90
```

Offline Discord chat can still count as long as DiscordSRV can resolve the Discord user to a linked Minecraft UUID. That keeps the feature focused on Discord engagement while still requiring players to return in game to spend rewards. Saved progress is also available through the optional Discord information command when enabled. AFK state is not rewarded extra by default; if added later, it should be a small in-game presence bonus rather than an AFK bonus, so the system does not accidentally reward not playing.

Links and screenshots are handled conservatively: a link-only message earns no XP, but a link with useful context can pass the normal quality checks. Question marks and exclamation marks are not secret bonus triggers; the current model stays transparent and rewards the same quality rules everyone can understand.

With default values, a highly active linked player can earn roughly `70` to `81` EXP per day before weekly/monthly/yearly first-Discord bonuses and event multipliers. At `25` EXP per point, complete units convert immediately into about `2` to `3` points per active day, with the remainder carrying forward. Milestone bonus points are additional. That makes `100-180` point rewards cheap, `220-350` point rewards medium, and `500-650` point rewards expensive under default tuning.

## Default Rewards

The default reward set is configurable and intentionally server-owned. Selecting an enabled reward opens an owner-bound confirmation page showing its exact cost, repeatability, cooldown, current balance, and balance after purchase. Coming soon cards are informational only. Only the second purchase click can create a persisted reservation, so a rejected command does not silently consume points or one-time eligibility.

- Discord group: adds LuckPerms parent `1mb_discordchat` once for 250 points. The owner enabled and tested the live reward on 2026-09-09. Its live group grants the ProCosmetics Looking to Chat status, Parrot miniature, Wink emote, Speech Bubble banner, CMI personal time, and green/dark_green/dark_purple/dark_blue/aqua glow colours. These benefits are configured in LuckPerms; a fresh installation does not create these group permissions automatically.
- DiscordChat kit: runs `cmi kit discordchat_bundle {player} -s`.
- Particle bundle: grants the configured ProCosmetics particle permission.
- Prefix preset: unlocks `/discordchat prefix discord`.
- Suffix preset: unlocks `/discordchat suffix chatty`.
- Emote unlock: grants the configured EmoteMenu chatting emote permission.
- Player head bundle: runs `cmi kit discordchat_heads {player} -s`.
- Fireworks bundle: runs `cmi kit discordchat_fireworks {player} -s`.
- Welcome points bundle (Beta 2): spends 300 DiscordChat points once to receive 100 PyroWelcomesPro points for the `/points` shop. Delivery requires the exact points increase to be verified.
- 15m mcMMO booster: runs `rate start mcmmo 15m 4` for a server-wide 4x mcMMO booster. Its default cooldown is one hour, server-wide.
- 15m Jobs booster: runs `rate start jobs 15m 6` for a server-wide 6x Jobs booster. Its default cooldown is one hour, server-wide.
- 15m fishing tournament (Beta 2): starts a random PyroFishingPro tournament for 150 points, with a one-hour server-wide cooldown.
- 15m farming tournament (Beta 2): starts a random PyroFarming tournament for 200 points, with a separate one-hour server-wide cooldown.
- Discord EXP day request (Beta 2): mails mrfloris a request for a day of extra MEE6 chat EXP, for 75 points with a 24-hour server-wide cooldown. Staff activation is manual.
- Allay MobHat unlock: grants MobHat use/wear plus `onembcmi.mobhat.mob.allay`.
- JourneyMap bundle: runs `cmi kit discordchat_journeymap {player} -s`.
- Passport bundle: runs `cmi kit discordchat_passport {player} -s`.
- Garden head bundle: runs `cmi kit discordchat_heads_garden {player} -s`.
- Food head bundle: runs `cmi kit discordchat_heads_food {player} -s`.
- Design head bundle: runs `cmi kit discordchat_heads_design {player} -s`.
- DiscordChat collectible: runs `cmi kit discordchat_collectible {player} -s`.
- Money bundle: exchanges 500 DiscordChat points for 50,000 in-game money through the configured CMI money command.
- Vote tokens bundle: runs `cmi kit discordchat_votetokens {player} -s`.
- Milestone title permission: grants `onembcmi.discordchat.title`.
- Item tools: `/discordchat tools` lets players spend points on safe GUI upgrades for Unbreaking IV, Fortune IV, and Looting IV.

All commands run as console and support `{player}`, `%player%`, `{uuid}`, and `%uuid%`. Player names are sanitized before commands dispatch.

Reward redemption follows this transaction flow:

1. Bind each visible slot to the reward id rendered in that exact owner-bound menu session.
2. Open a second confirmation view only for an enabled reward. If the reward definition changes during a config reload, the old confirmation is rejected and the updated details must be reviewed again.
3. Render and validate every configured command before changing playerdata.
4. Recheck points, one-time ownership, active transactions, and player/global cooldown eligibility inside the synchronized reservation boundary.
5. Require every Bukkit command root to exist and every referenced `cmi kit <name>` kit to exist and be enabled.
6. Atomically create a `pending` transaction, reserve the point cost, and reserve one-time eligibility where applicable.
7. Recheck that the reward is enabled and listed, and that the recipient is online, alive, in Survival, and in an allowed world before each delivery command, including after the shared delivery guard. Dispatch each recorded command in order. After every accepted command, atomically persist the completed-command count.
8. Persist `delivered` only after every command is accepted, then persist `finalized` with the successful reward timestamp to close the reservation while retaining its history.
9. Persist a rejected or exceptional delivery as `failed`. The reservation remains held so staff can inspect the exact command progress and choose retry or refund. Failed and refunded delivery does not start a cooldown.
10. A staff retry returns the same record to `pending`, increments its attempt counter, resumes after the persisted command count, and never deducts the cost a second time. Welcome points credits with uncertain progress cannot be replayed, even with `confirm`; staff must verify delivery and acknowledge it, or verify non-delivery and refund.
11. A staff refund persists `refunded`, returns the original cost, and restores one-time eligibility exactly once.
12. On startup, fully recorded delivery is finalized automatically. Incomplete delivery becomes `failed`; uncertain retries require the explicit `confirm` argument. Legacy `rewards.pending` records from older builds are migrated and refunded using their previous behavior.

Every record keeps its resolved commands, original command templates, progress, attempts, timestamps, retry-safety flag, failure reason, and transition history. Terminal `finalized` and `refunded` records remain available for inspection; `rewards.transaction-history-limit` retains the newest records per player and never prunes an active transaction.

Eligibility is checked before the initial reservation and again after the shared manual-claim guard. A world/mode change between delivery commands pauses the transaction as `failed` at the recorded command count. Its existing reservation stays held for retry or refund; no cooldown starts. Console retries, including forced retries, must obey the recipient's current eligibility and leave an ineligible transaction unchanged. Once eligible, a retry resumes only the remaining commands without another charge. Fully recorded delivery can still finalize its accounting after a world/mode change or on restart, because that performs no new delivery. Refunds and returning an already-deposited tool remain available outside the claim rules.

Transaction events are also written to `logs/reward.log` with the transaction id, reward id, state, and relevant cost or command count. Arbitrary console-command effects cannot be reversed automatically after another plugin applies them. If command two fails after command one ran, staff can retry from command two or deliberately refund after reviewing the partial delivery. Keep multi-command rewards idempotent and validate them before enabling live spending.

The booster rewards depend on the 1MB Boosters feature plugin and its `/rate start` command. mcMMO and Jobs still need to be present and configured on the server for those boosts to do anything useful. These rewards are intentionally mid-tier because they benefit everyone online, not only the player who spends the DiscordChat points. Their one-hour `global` cooldown prevents a different player from immediately stacking the same server-wide reward and survives plugin/server restarts.

MobHat, JourneyMap, and PassportDiscovery rewards are dependency-aware. If the required feature plugin is missing or the configured MobHat mob is not enabled, the reward shows as unavailable and the server refuses the trade instead of spending points.

Item tools use an identity-bound escrow file while the GUI is open. Escrow replacements are flushed and atomically moved into place, and each payload must decode to exactly one item for the UUID in its filename. The item is returned on close, quit, an uncancelled kick, plugin disable, join, or when `/discordchat tools` opens again. Death retains the saved item instead of inserting it into an inventory whose drops may already have been collected. If a matching item is already present in storage, armor, offhand or cursor during restore, the plugin keeps the escrow file and asks for staff review instead of risking a duplicate. Invalid YAML, a mismatched UUID, a missing item, or an undecodable item is moved to `escrow/quarantine/` and reported instead of being treated as an empty record. If a returned item's escrow cannot be cleared, only the exact destination slot is rolled back to its previous contents; unrelated identical items are never removed. A changed destination fails closed for staff review. Full storage never uses armor/offhand slots or drops the tool. Returning a tool also leaves enough storage capacity for Paper to put away anything on the cursor when closing the view; otherwise the tool stays in escrow.

In the Beta 2 tool menu, a yellow pane marks empty input slot 20 beneath the instruction chest. The owner-bound holder keeps the deposited item separately from decoration and preview copies. Eligible upgrades open an in-place review with the exact original and proposed items, definition, cost, and configuration generation. Confirmation is consumed once and revalidated before the existing upgrade/point-persistence path runs. Cancel/back retain the deposited item; closing returns only that item, never a preview or marker. An unresolved recovery record blocks another deposit, and delayed join/startup recovery does not return an item still owned by an open tool session.

The DiscordChat GUIs use owner-bound session ids. Reward slots carry an immutable slot-to-id snapshot, and the confirmation holder carries the exact reward definition the player reviewed. Old menus, wrong-owner menus, stale/changed confirmations, top-inventory drags, shift-clicks, number-key swaps, offhand swaps, creative packets, and unsupported click actions are cancelled before any reward or tool logic runs. Ordinary left/right pickup, placement and cursor swaps in the player's own inventory are allowed only while the tools menu is open and no transfer is pending; another plugin's cancellation is preserved.

Tool-slot clicks are cancelled immediately and applied on the next server tick. A single pending transfer binds the original owner/session, inventory view, input, cursor, displayed slot, confirmation and configuration generation. All are revalidated, together with online/alive status and current deposit eligibility, before moving anything. Intervening cursor changes, reloads, close/quit, another view, or a repeated callback cannot transfer a different item. Clicks, drags and upgrade actions wait while the transfer is queued. Plugin disable returns the owned item and closes DiscordChat views before their marker and preview copies lose listener protection.

### Required Reward Kits

Create these CMI kits before enabling their matching rewards:

| Kit | Purpose |
| --- | --- |
| `discordchat_bundle` | Repeatable small DiscordChat cosmetic kit. |
| `discordchat_heads` | Decorative player-head bundle, such as garden, food, or design heads. |
| `discordchat_heads_garden` | Garden-themed decorative player heads. |
| `discordchat_heads_food` | Food-themed decorative player heads. |
| `discordchat_heads_design` | Design/building-themed decorative player heads. |
| `discordchat_fireworks` | Celebration/fireworks bundle. |
| `discordchat_votetokens` | Bundle containing all six vote tokens and all six extra vote tokens. |
| `discordchat_journeymap` | JourneyMap-themed reward bundle. |
| `discordchat_passport` | PassportDiscovery-themed reward bundle. |
| `discordchat_collectible` | DiscordChat-only keepsake item with no intended economy value. |

Use the `discordchat_<type>` prefix for any future reward kits so config and docs stay easy to scan.

`rewards.ids` is the authoritative catalog membership and GUI-order list. A reward definition under `rewards.definitions.<id>` is never loaded merely because it exists: its id must also appear in `rewards.ids`. Removing an id from the list removes that reward from the loaded catalog without deleting its definition. Missing, duplicate, unsafe, or noncanonical list entries are reported by `/discordchat admin check`; an enabled definition omitted from the list is reported as an unused warning.

Setup helpers:

```text
/discordchat debug fireworks [player]
/discordchat admin collectible [player] [amount]
```

`debug fireworks` creates six sample firework stacks that can be placed into the `discordchat_fireworks` kit. `admin collectible` creates stamped DiscordChat keepsakes with hidden plugin data so the collectible kit can use a consistent, non-economy item.

## Permissions

```text
onembcmi.discordchat.use
onembcmi.discordchat.rewards
onembcmi.discordchat.tools
onembcmi.discordchat.optout
onembcmi.discordchat.admin
onembcmi.discordchat.admin.check
onembcmi.discordchat.admin.inspect
onembcmi.discordchat.admin.export
onembcmi.discordchat.admin.archive
onembcmi.discordchat.admin.event
onembcmi.discordchat.admin.award
onembcmi.discordchat.admin.points
onembcmi.discordchat.admin.transactions
onembcmi.discordchat.admin.reset
onembcmi.discordchat.admin.reload
onembcmi.discordchat.admin.smoke
onembcmi.discordchat.admin.debug
onembcmi.discordchat.cosmetic.prefix.<preset>
onembcmi.discordchat.cosmetic.suffix.<preset>
```

`debug status` requires `onembcmi.discordchat.admin.debug`. Supplying a target additionally requires `onembcmi.discordchat.admin.inspect`, even for staff checking themselves. Both permissions are checked again before an asynchronous result is shown. Shared diagnostics such as `debug`, `debug health`, and `debug reload` retain the general admin permission. Target completion only suggests online players after both checks; saved offline names and UUIDs can be entered manually.

Default cosmetic unlock examples:

```text
onembcmi.discordchat.cosmetic.prefix.discord
onembcmi.discordchat.cosmetic.suffix.chatty
```

## Placeholders

```text
%onembcmi_discordchat.points%
%onembcmi_discordchat.pending_exp%
%onembcmi_discordchat.streak%
%onembcmi_discordchat.longest_streak%
%onembcmi_discordchat.next_milestone%
%onembcmi_discordchat.milestones_completed%
%onembcmi_discordchat.words%
%onembcmi_discordchat.emotes%
%onembcmi_discordchat.messages%
%onembcmi_discordchat.linked%
%onembcmi_discordchat.opted_out%
%onembcmi_discordchat.prefix%
%onembcmi_discordchat.suffix%
%onembcmi_discordchat.event_active%
%onembcmi_discordchat.event_multiplier%
%onembcmi_discordchat.event_timeleft%
```

Example checks:

```text
papi parse Alex %onembcmi_discordchat.points%
papi parse Alex %onembcmi_discordchat.streak%
papi parse Alex %onembcmi_discordchat.next_milestone%
```

The dot in `%onembcmi_discordchat.prefix%` and `%onembcmi_discordchat.suffix%` separates the feature from its placeholder path. Older documentation used an underscore there, which produced blank output in Public Beta 1. Current builds also support those sixteen older names as compatibility aliases; use the dot-separated examples above for new configuration.

## Showing cosmetics in CMI chat

Unlocking or selecting a cosmetic does not insert it into another plugin's chat format. In `plugins/CMI/Settings/Chat.yml`, add `%onembcmi_discordchat.prefix%` before the name and `%onembcmi_discordchat.suffix%` after it. Update `Chat.GeneralFormat` and every applicable `Chat.GroupFormat` entry: a player's group format overrides the general format. Preserve your existing rank, nameplate, nickname, hover and message settings.

This minimal example keeps the rank prefix, explicitly restores the name colour after the cosmetic, and resets the message colour:

```yaml
Chat:
  GeneralFormat: '{prefix}%onembcmi_discordchat.prefix%&f{displayName}%onembcmi_discordchat.suffix%&7: &r{message}'
  GroupFormat:
    '1': '{prefix}%onembcmi_discordchat.prefix%&f{displayName}%onembcmi_discordchat.suffix%&7: &r{message}'
```

Adapt the existing entries rather than replacing a server's whole format with this example. If a nameplate or display-name field already supplies these cosmetics, avoid inserting them twice. CMI's `{prefix}` and `{suffix}` refer to permission-plugin metadata; they are separate from the DiscordChat placeholders. See [CMI's placeholder reference](https://www.zrips.net/cmi/placeholders/).

The text comes from `cosmetics.prefix.discord.text` and `cosmetics.suffix.chatty.text` in DiscordChat's config. For example, `'&b🗨'` and `'&d💬'` place the chosen icons around the name. `/discordchat reload` loads changes to those preset texts; `/cmi reload` loads CMI format edits. These text-only changes need no replacement JAR or server restart.

Check with a player who owns the unlocks: select each cosmetic, then verify prefix only, suffix only, both, and both off in actual chat. An off selection deliberately produces empty output. Unlock permission is required to select a cosmetic. For a direct check, run `papi parse <online-player> %onembcmi_discordchat.prefix%` and its suffix equivalent from console. A GUI preview checks the cosmetic text, but the actual CMI chat line is the final display check. Check Java and Bedrock glyph appearance before enabling new cosmetic rewards for those clients.

Cosmetic reward grants must target the buyer's actual server UUID:

```text
lp user {uuid} permission set onembcmi.discordchat.cosmetic.prefix.discord true
lp user {uuid} permission set onembcmi.discordchat.cosmetic.suffix.chatty true
```

These are reward command templates, not commands to paste into LuckPerms with literal braces. DiscordChat substitutes the buyer's UUID. Existing Public Beta 1 configurations should use `{uuid}` explicitly; Beta 2 also normalizes legacy name-based LuckPerms recipient templates. Editing display text or CMI formats does not change any reward's enabled setting or grant an unlock.
