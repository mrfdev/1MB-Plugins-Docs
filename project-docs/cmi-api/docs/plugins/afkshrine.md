# AFKShrine

## Purpose

AFKShrine is a player-fun plugin that turns CMI AFK state into a small visible experience. When a player becomes AFK, the plugin can show a subtle shrine effect around them with soft dust particles, optional sparkles, a private boss bar, and optional text that explains they are away.

The goal is cosmetic and social, with controlled progression through manually confirmed rewards, captured-item exchanges, and shrine equipment upgrades.

The reward side is intentionally claim/trade based. AFK sessions can create pending AFKShrine tokens, milestones, quest completions, and leaderboard progress, but the plugin does not automatically pay kits, money, or commands just because someone went AFK. Players must return and use `/afkshrine claim` or `/afkshrine trade`. Bed sleeping can also create a tiny AFKShrine-adjacent pending-token reward, but it uses a separate low-cap path with a same-area cooldown and does not run normal AFK milestone rewards.

## Player-Facing Feature Guide

These are the AFKShrine features players should be able to learn about from the public docs:

- AFK shrine visuals: when CMI marks a player as AFK, AFKShrine can show a subtle personal shrine with soft particles, optional sparkles, and a private bossbar. Dust and sparkles are suppressed while the player is in spectator mode or CMI vanish (including `/hide`), and resume once both are off. This also applies to previews and visibility changes during an existing AFK session.
- AFK postcards: returning shows a compact two-line private summary with the place, away time, tokens earned, and a useful claim total or no-token hint. Click **Details** to open the latest postcard in a menu, with place, scene, damage, reward reasons, progress and navigation. **Claim** appears when pending tokens are available and the player has claim permission.
- Dynamic bossbar progress: while the player is AFK, the bossbar can rotate through session duration, minimum-session progress, estimated session cap, pending tokens, daily cap, streak, seasonal quest progress, and community milestone progress.
- Tokens, claim, and rewards: qualifying AFK sessions create pending AFKShrine tokens. Players use `/afkshrine claim` to move pending tokens into their spendable balance, then `/afkshrine rewards` and `/afkshrine trade` to review individual rewards or claim one affordable copy of every eligible reward at once.
- Milestones and quests: players can discover time, biome, safety, risk, adventure, weather, seasonal, dimension, collection, and streak goals through `/afkshrine milestones`, `/afkshrine quests`, `/afkshrine album`, and `/afkshrine resets`.
- Presets and personalization: players can list and choose unlocked particle presets with `/afkshrine presets` and `/afkshrine preset`, including a true multi-color Rainbow dust ring, with hover details explaining each preset without exposing permission nodes.
- Bed rest: sleeping in a bed can optionally count as a tiny AFKShrine-adjacent activity with low pending-token rewards and same-area cooldown protection.
- Community milestones: server-wide claimed-token totals can unlock temporary celebration windows or visual shrine themes when configured.
- Tool upgrades: `/afkshrine upgrades` or `/afkshrine tools` opens sequential spear and shield upgrades paid with physical AFKShrine Tokens. Select your authentic shrine item in your inventory, inspect its preview, and confirm the next upgrade.
- Other upgrades and trades: `/afkshrine exchanges` or `/afkshrine notes` exchanges eight physical AFKShrine Notes for either four DiscordChat points or one physical AFKShrine Token. These currencies are separate from pending and claimed AFKShrine points.
- Lore books: `/afkshrine books` independently exposes lore-book exchanges through `onembcmi.afkshrine.books`. Native upgrades, Note exchanges, lore books, and older configured tool actions have separate access controls.
- AFKShrine GUI: `/afkshrine gui` and `/afkshrine menu` open a player hub for stats, claiming, rewards, tools, milestones, albums, presets, leaderboards, bed rest, and help.

## Player FAQ

### How can I see my pending tokens after reconnecting?

Try `/afkshrine next` or open **Ready rewards** in `/next`. After your saved progress loads, the card shows the unclaimed total and the earliest expiry in the server's configured time zone. Expiry can also be paused. Use **Review balance** to open `/afkshrine balance`. Only `/afkshrine claim` or the normal claim control moves pending tokens to your trade balance.

If a card has changed, refresh it. Pending saves, recovery, missing access or a blocked item reward can delay a ready card. If the balance cannot be verified, ask staff to check your saved points. An incomplete expiry record hides the suggestion and leaves the saved balance untouched.

To hide animated shrine particles for yourself and stop your shrine bar rotating, enable **Reduced motion** in `/menu settings`.

### How do I collect what I earned while AFK?

Return from AFK and use `/afkshrine claim` to move pending tokens into your spendable balance. Then browse `/afkshrine rewards` and use `/afkshrine trade` to spend them. Going AFK does not automatically deliver reward kits.

AFK and bed-rest sessions save their earned progress in the background. A short saving interval can delay the return summary and temporarily pause that player's claims or trades. Disconnecting or beginning another session does not cancel an earlier completion. If saving or an optional session hook needs recovery, the original completion remains recorded; staff should inspect `/afkshrine debug transactions` before retrying or acknowledging delivery. An accepted command alone is not proof that its configured effect happened.

Unclaimed points expire after **six calendar months**. `/afkshrine claim` protects the remaining points by moving them into the claimed balance, which does not expire. `/afkshrine balance` and the claim button show the next expiry date. New earnings have their own deadlines and never renew older points.

When points expire, the player receives a private message such as: “100 of your oldest unclaimed AFKShrine points expired. Unclaimed points expire after six months. Use /afkshrine claim regularly to keep your points. Remaining pending: 30.” The command in this message is clickable. Offline players receive the message when they return; notification is recorded after the expiry has been saved.

Older points without a recorded earning date have a one-time grace period. Claim them as soon as possible.

### Why did my AFK session earn no tokens?

Sessions must meet the configured minimum time, world rules, cooldowns, and daily cap. Hover **Details** for the reason, or open `/afkshrine postcard` to read the full visit; repeatedly toggling AFK does not bypass these limits.

### Can I earn a milestone again?

It depends on that milestone. Some are one-time; others have daily, weekly, monthly, or limited repeat windows. `/afkshrine resets` shows what is ready, used, complete, or inactive.

### What does Trade All do?

`/afkshrine trade all` attempts one affordable copy of each eligible reward. It uses your claimed token balance, so claim pending tokens first and review the reward costs before trading.

### What can I do with AFKShrine Notes?

Open `/afkshrine exchanges` to exchange **8 physical AFKShrine Notes** for either **4 DiscordChat points** or **1 physical AFKShrine Token**. Choose the output, review the trade and confirm it. These trades use authentic Note items, not your pending AFKShrine balance or ordinary paper. Available options depend on your permissions and the required integrations.

### What should I do if a reward is blocked?

Follow the message for missing tokens, access, inventory space, or AutoSell protection. If it reports an unfinished delivery needing recovery, give staff the message and reference so they can check it.

## Commands

| Command | What it does |
| --- | --- |
| `/afkshrine next` | Shows unclaimed tokens and their earliest expiry, with a link to review your balance. |

```text
/afkshrine
/afkshrine toggle
/afkshrine status
/afkshrine stats [personal|server]
/afkshrine stats 1
/afkshrine stats 2
/afkshrine balance
/afkshrine claim
/afkshrine rewards [page]
/afkshrine trade
/afkshrine trade <reward> [confirm]
/afkshrine trade all
/afkshrine gui
/afkshrine menu
/afkshrine postcard
/afkshrine upgrades
/afkshrine tools
/afkshrine exchanges
/afkshrine notes
/afkshrine tools list
/afkshrine tools claim <action> [confirm]
/afkshrine books
/afkshrine books list
/afkshrine books claim <action> [confirm]
/afkshrine milestones [all|time|biomes|safety|risk|quests|weather|seasonal|dimensions|collections|streaks|claim-streak] [page]
/afkshrine quests
/afkshrine resets [category|daily|weekly|monthly|ready|used|complete|inactive] [page]
/afkshrine album [all|time|biomes|safety|risk|events|quests|weather|seasonal|streaks|collections] [page]
/afkshrine community
/afkshrine top [daily|weekly|monthly|lifetime]
/afkshrine styles
/afkshrine style [style]
/afkshrine presets
/afkshrine preset [preset]
/afkshrine preview [style] [seconds]
/afkshrine preview stop
/afkshrine debug grant <player> <claimed-points|token-items> <amount>
/afkshrine admin
/afkshrine admin check
/afkshrine admin report
/afkshrine admin journal [latest|YYYY-MM] [markdown|discord]
/afkshrine admin capture <item>
/afkshrine admin suspicious [page]
/afkshrine admin audit <player>
/afkshrine admin recent [sessions|sleep|trades|tools] [page]
/afkshrine admin inspect <player>
/afkshrine admin list [active|preview|disabled|all] [page]
/afkshrine admin stop <player>
/afkshrine admin dump
/afkshrine admin reload
```

The `[AFKShrine]` chat prefix is clickable and runs `/afkshrine menu`. The AFK-enter sentence and return explanations use the shared muted straw (`#E8D8A8`) body colour. Compact return postcards use two lines: the first welcomes the player back from the biome and gives their away time; the second shows earned tokens and the total ready to claim, or a short reason or hint when no tokens were earned. For example:

```text
[AFKShrine] Welcome back from the Beach! You were away for 7s.
  No tokens this time. Stay at least 5m to earn them. [Details]
```

A rewarded visit uses a second line such as `You earned 1 token. 4 ready to claim. [Details] [Claim]`. Earned and pending numbers are mint; the surrounding prose is straw and links stay blue. Hover **Details** for the full reason and any no-token tip. Clicking it runs `/afkshrine postcard` and opens a menu with wrapped straw-coloured descriptions, so reading the postcard does not add chat rows. The menu is never opened automatically.

`/afkshrine postcard` and **Latest AFK Postcard** in the main menu show the most recent return from the current login. A later return replaces it; disconnects, plugin reloads and server restarts clear it. The postcard labels historical pending totals and cap room as **on return**. Its claim button reads the current pending balance and uses the existing claim permission and settlement checks. Stats, albums and rewards remain available through menu navigation. `postcards.compact: false` restores full postcards in chat, with their explanations also in straw.

Normal claim and bed-rest messages retain mint numeric highlights. Only the short claim action is underlined and clickable; clicking runs `/afkshrine claim`.

While a player is actively AFK, the bossbar can rotate through progress views instead of showing one static title. The default dynamic cycle refreshes each player's bossbar snapshot every 30 seconds and changes view every 120 seconds. Supported views are session duration, minimum-session eligibility, estimated session cap progress, pending tokens, daily cap usage, streak progress, active seasonal quest progress, and community milestone or celebration progress. Preview bossbars stay static so staff can quickly inspect particle styles without mixing in live progress text.

`/afkshrine gui` and `/afkshrine menu` open the player-facing AFKShrine hub. It uses the shared 1MB light-blue frame style, a player head in the bottom-left stats slot, pagination in the middle of the bottom row, a `Back to /menu` button beside the close button, and a barrier close button in the bottom-right. The index places **AFKShrine Tool Upgrades** and **Other Upgrades & Trades** beside each other, with lore-book exchanges as a separate entry. Other pages cover player stats, claiming pending tokens, reward trades, milestone/album progress, streaks, seasonal quests, community milestones, presets with GUI preview cooldown, leaderboards, bed rest info, and chat command help. Each feature checks its own permission. GUI lore uses the same soft pastel tooltip style as other 1MB menus, with readable `key: value` lines and highlighted click actions. Administrative captured-template inspection remains staff-only; players can inspect previews of their own selected equipment and its upgrade result.

Each AFKShrine GUI page is bound to the opening player's UUID, a random session nonce, and the exact server-side inventory instance. Only registered plain left-click actions are accepted. Actions execute on the next server tick and revalidate the current session and permission before navigation, claiming, previews, or chat transitions. Stale pages and delayed callbacks are rejected, and sessions are cleared on close, quit, kick, world change, reload, and plugin shutdown.

`/afkshrine rewards [page]` shows a player-first trade overview. At the top it separates `Claimed tokens available to trade with` from `Pending tokens earned` and shows the player's reward-trade cooldown, then each configured reward is marked `AVAILABLE`, `COOLDOWN`, `NEED <amount>`, `CLAIMED`, `BLOCKED` when saved trade data needs staff review, `DISABLED`, or `PREVIEW` from console. Each entry shows cost, one-time or repeatable claim type, already-claimed state when relevant, configured command count, missing tokens or cooldown time, and a safe clickable `/afkshrine trade <reward>` preview command when the player can afford it and is ready to trade.

`/afkshrine stats` is player-first. For players it opens personal page 1, showing `Pending tokens earned`, `Claimed tokens available to trade with`, lifetime tokens, current/last AFK session, daily cap left, streaks, milestones, quests, preset, and rested state. `/afkshrine stats personal` and `/afkshrine stats 1` show the same personal page. `/afkshrine stats server`, `/afkshrine stats global`, and `/afkshrine stats 2` show page 2 with server-wide runtime counters such as AFK enters/leaves/kicks, total observed AFK time, server pending/claimed/traded token totals, quest totals, and cache size. Console defaults to the server page.

Bed rest rewards are passive. When `sleep.enabled` is true, a player who stays in bed for at least `sleep.min-session-seconds` can earn the tiny `sleep.points-per-session` pending-token reward, capped by `sleep.max-points-per-day` and the normal AFKShrine daily cap. The default is intentionally low: 1 pending token per qualifying bed rest, at most 2 per day. Reusing the same coarse bed area before `sleep.same-zone-cooldown-minutes` expires is recorded but does not award tokens. If CMI marks the player AFK while they are sleeping, AFKShrine skips the normal full AFK reward path so bed rest cannot double-dip into regular AFK milestones.

`/afkshrine trade` without a reward id opens the same rewards overview so players can pick from valid rewards instead of guessing ids. `/afkshrine trade <reward>` is a read-only preview unless `confirm` is provided. The preview explains whether the reward has configured commands, whether it is a one-time trade already claimed, whether the player is missing claimed tokens, how many pending tokens are waiting to be claimed, whether the player-wide trade cooldown is active, and what command to run to complete the trade. When the trade is ready, the visible confirm command is clickable in chat and still remains typeable as a normal command. `/afkshrine trade <reward> confirm` is the only step that spends claimed tokens and dispatches the configured reward commands.

Every rewards GUI page has an anvil in slot 51 named `Claim All Eligible Rewards`. Its lore shows the exact number of selected rewards and `Spend: X of your Y claimed token(s)`. The selection is global across all reward pages. It excludes commandless rewards and one-time rewards already claimed, includes at most one copy of each repeatable reward, and sorts by cost then reward id before using a rolling balance. This means the cheapest eligible rewards are selected first until no later reward fits; the button never drains a repeatable reward over and over.

Clicking the anvil only opens a chat preview. A ready preview creates a two-minute, single-use confirmation command bound to the exact starting balance, cooldown timestamp, selected ids, display names, costs, one-time flags, and prepared delivery commands. A second preview replaces the first confirmation. A balance, claim-state, cooldown, hook, or reward-config change makes an old confirmation fail without spending and produces a fresh preview. The generated code is also scoped to that player, so another player cannot reuse it.

`/afkshrine trade all` reaches the same preview from chat. A confirmed batch is one manual reward claim, one player-wide cooldown event, and one durable transaction. AFKShrine saves an exact recovery payload before mutation, then saves the aggregate charge, the one-time claim markers, and the last-trade timestamp once before dispatching any command. The recovery payload preserves the before/after balances and timestamps, prior and newly added one-time markers, ordered reward costs, exact prepared commands, and per-reward command boundaries. It prepares each selected reward's normal commands and trade hooks in selection order, fails closed above 64 total commands, above 1,000 characters in any command, or when a command contains control characters, and writes one forced, structurally complete trade audit row per delivered reward with a shared batch transaction id. Incomplete trailing audit fragments are quarantined before reconciliation and are excluded from journal totals. A staff command retry can safely resume even if a crash happened before the first delivery command, but only while the exact payload and committed profile still match. Manual delivered acknowledgement runs the same authoritative profile preflight and idempotent audit reconciliation before clearing that payload. The configured reward id `all` is reserved for this command and is rejected by readiness validation.

`rewards.trade-cooldown-minutes` defaults to `5`. The cooldown is shared across every reward id for that player, uses real elapsed time, and survives reloads and restarts through the existing saved last-trade timestamp. It begins only after the claimed-token charge and any one-time marker are successfully persisted, immediately before command delivery. The confirmation path recalculates the remaining time, so an old preview cannot bypass it. Set the value to `0` to disable the gate. AFKShrine claim, tool, and lore-book exchanges are not affected.

`/afkshrine admin capture token` stores the exact item in the staff member's main hand as `token` in `plugins/1MB-CMIAPI/AFKShrine/tools.yml`. Capture IDs include `token`, `note`, `spear`, and `shield`. Existing live captures remain usable; capture again only when a required template is missing or staff deliberately changes the issued item. Template stack amounts are normalized, so staff does not need a particular stack size when capturing.

`/afkshrine tools` without arguments opens the native equipment upgrades, as does `/afkshrine upgrades`. The older `tools list` and `tools claim <action> [confirm]` commands continue to serve configured action rows. `/afkshrine books` opens lore-book exchanges, with corresponding `list` and `claim <action> [confirm]` routes. Those configured actions retain their chat preview and clickable confirmation. The native equipment and Note menus use their own preview and confirmation controls. Permission and authoritative inventory state are checked again before payment.

`/afkshrine quests` includes completed seasonal quest counts and currently active seasonal sets. `/afkshrine album` is the richer collection view: it shows configured and saved-history milestone entries as `done` or `open`, with counts such as `1/1 once`, `0/1 weekly (3 total)`, `3/10 weekly (14 total)`, or `12 total, unlimited`. Category filters are `time`, `biomes`, `safety`, `risk`, `events`, `quests`, `seasonal`, and `streaks`. `/afkshrine community` shows the server-wide claimed-point total, completed community milestones, the next threshold, and the active temporary celebration if one is running.

`/afkshrine admin suspicious [page]` is passive and console-safe. It scans bounded saved no-repeat zone history and lists players with zones above the configured soft limit, sorted by high severity, repeat count, and points. It does not punish players, change points, or use same-IP checks.

Global library examples:

```text
/1mblib debug plugin afkshrine
/1mblib config afkshrine
/1mblib config set afkshrine messages.enter.enabled false
/1mblib translations reload
```

## Permissions

```text
onembcmi.afkshrine.use
onembcmi.afkshrine.claim
onembcmi.afkshrine.rewards
onembcmi.afkshrine.trade
onembcmi.afkshrine.upgrades
onembcmi.afkshrine.exchanges
onembcmi.afkshrine.tools
onembcmi.afkshrine.books
onembcmi.afkshrine.top
onembcmi.afkshrine.style
onembcmi.afkshrine.style.mint
onembcmi.afkshrine.style.twilight
onembcmi.afkshrine.style.ember
onembcmi.afkshrine.style.aurora
onembcmi.afkshrine.style.ocean
onembcmi.afkshrine.style.amethyst
onembcmi.afkshrine.style.blossom
onembcmi.afkshrine.style.frost
onembcmi.afkshrine.style.honey
onembcmi.afkshrine.style.void
onembcmi.afkshrine.style.prism
onembcmi.afkshrine.style.meadow
onembcmi.afkshrine.style.sunrise
onembcmi.afkshrine.style.coral
onembcmi.afkshrine.style.lagoon
onembcmi.afkshrine.style.lavender
onembcmi.afkshrine.style.copper
onembcmi.afkshrine.style.emerald
onembcmi.afkshrine.style.sapphire
onembcmi.afkshrine.style.pearl
onembcmi.afkshrine.style.dusk
onembcmi.afkshrine.style.lantern
onembcmi.afkshrine.style.cherry
onembcmi.afkshrine.style.storm
onembcmi.afkshrine.style.echo
onembcmi.afkshrine.style.rainbow
onembcmi.afkshrine.style.*
onembcmi.afkshrine.preview
onembcmi.afkshrine.admin
onembcmi.afkshrine.admin.debug
onembcmi.afkshrine.admin.check
onembcmi.afkshrine.admin.report
onembcmi.afkshrine.admin.journal
onembcmi.afkshrine.admin.capture
onembcmi.afkshrine.admin.suspicious
onembcmi.afkshrine.admin.audit
onembcmi.afkshrine.admin.recent
onembcmi.afkshrine.admin.inspect
onembcmi.afkshrine.admin.list
onembcmi.afkshrine.admin.stop
onembcmi.afkshrine.admin.dump
onembcmi.afkshrine.admin.reload
```

`onembcmi.afkshrine.preview` defaults to false. Players without it do not see preview in help, first-level tab completion, preview argument tab completion, or `/afkshrine presets` preview links.

`onembcmi.afkshrine.upgrades` and `onembcmi.afkshrine.exchanges` default to true and independently grant the native equipment and Note menus. They also require the base `onembcmi.afkshrine.use` permission and the corresponding `upgrades.enabled` or `exchanges.enabled` setting, both defaulting to true. Denying the older `onembcmi.afkshrine.tools` node does not deny either new menu. To keep either native feature private, explicitly deny its own node or disable its own setting. Lore-book access continues to use `onembcmi.afkshrine.books`.

Only the default preset is open without an extra style permission. Non-default preset nodes such as `onembcmi.afkshrine.style.mint`, `onembcmi.afkshrine.style.aurora`, `onembcmi.afkshrine.style.prism`, `onembcmi.afkshrine.style.sunrise`, and `onembcmi.afkshrine.style.storm` default to false, so staff can use them as rank, milestone, seasonal, or manual unlocks. Grant `onembcmi.afkshrine.style.*` only when a player or group should access every configured preset.

## Placeholders

```text
%onembcmi_afkshrine.enabled%
%onembcmi_afkshrine.style%
%onembcmi_afkshrine.style.name%
%onembcmi_afkshrine.styles.count%
%onembcmi_afkshrine.opted_in%
%onembcmi_afkshrine.points.balance%
%onembcmi_afkshrine.points.pending%
%onembcmi_afkshrine.points.lifetime%
%onembcmi_afkshrine.streak.current%
%onembcmi_afkshrine.streak.best%
%onembcmi_afkshrine.milestones.count%
%onembcmi_afkshrine.quests.count%
%onembcmi_afkshrine.biomes.count%
%onembcmi_afkshrine.events.count%
%onembcmi_afkshrine.progress.awards.count%
%onembcmi_afkshrine.rested.active%
%onembcmi_afkshrine.rested.seconds_left%
%onembcmi_afkshrine.rested.total_granted%
%onembcmi_afkshrine.sleep.active%
%onembcmi_afkshrine.sleep.last.seconds%
%onembcmi_afkshrine.sleep.last.points%
%onembcmi_afkshrine.sleep.last.reason%
%onembcmi_afkshrine.sleep.daily_left%
%onembcmi_afkshrine.sleep.total_sessions%
%onembcmi_afkshrine.sleep.total_seconds%
%onembcmi_afkshrine.repeat_zones.count%
%onembcmi_afkshrine.last.repeat_zone.count%
%onembcmi_afkshrine.last.danger.multiplier_percent%
%onembcmi_afkshrine.last.danger.candidate_points%
%onembcmi_afkshrine.last.danger.applied_points%
%onembcmi_afkshrine.seasonal.active.count%
%onembcmi_afkshrine.community.claimed_total%
%onembcmi_afkshrine.community.completed.count%
%onembcmi_afkshrine.community.celebration.active%
%onembcmi_afkshrine.community.celebration.id%
%onembcmi_afkshrine.community.celebration.seconds_left%
%onembcmi_afkshrine.last.session.seconds%
%onembcmi_afkshrine.last.session.points%
%onembcmi_afkshrine.is_afk%
%onembcmi_afkshrine.afk_seconds%
%onembcmi_afkshrine.active.count%
%onembcmi_afkshrine.preview.count%
%onembcmi_afkshrine.disabled.count%
%onembcmi_afkshrine.runtime.enters%
%onembcmi_afkshrine.runtime.leaves%
%onembcmi_afkshrine.runtime.kicks%
%onembcmi_afkshrine.runtime.afk_seconds_total%
%onembcmi_afkshrine.runtime.pending_points%
%onembcmi_afkshrine.runtime.claimed_points%
%onembcmi_afkshrine.runtime.traded_points%
%onembcmi_afkshrine.runtime.quest_completions%
%onembcmi_afkshrine.runtime.seasonal_quest_completions%
%onembcmi_afkshrine.runtime.community_milestones%
%onembcmi_afkshrine.runtime.rested_bonuses%
%onembcmi_afkshrine.runtime.repeat_zone_warnings%
%onembcmi_afkshrine.runtime.repeat_zone_hard_warnings%
%onembcmi_afkshrine.runtime.danger_bonus_candidates%
%onembcmi_afkshrine.runtime.danger_bonus_applied%
%onembcmi_afkshrine.runtime.tool_actions%
%onembcmi_afkshrine.runtime.sleep_sessions%
%onembcmi_afkshrine.runtime.sleep_seconds%
%onembcmi_afkshrine.runtime.sleep_points%
%onembcmi_afkshrine.tools.captured_items%
%onembcmi_afkshrine.tools.actions%
%onembcmi_afkshrine.tools.enabled_actions%
%onembcmi_afkshrine.cache.size%
```
