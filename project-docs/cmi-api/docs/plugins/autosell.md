# AutoSell

AutoSell adds an opt-in `/autosell` inventory cleanup feature for players. It reads CMI `Worth.yml` values, sells only selected pure vanilla items from normal inventory storage slots, and pays through the CMI-backed Vault economy provider.

The feature is intentionally conservative. It is off by default for every player, never scans the hotbar, offhand, armor, or open containers, and refuses custom items with names, lore, enchantments, PDC, custom model data, damage, storage contents, or other meaningful custom metadata.

## Player Flow

Players open:

```text
/autosell
```

The GUI uses the shared hardened GUI service with safe holders, cancelled clicks and drags, duplicate click protection, delayed close handling, and the global light-blue filler material. The main page includes:

- a global on/off toggle
- category toggles for CMI worth items, with a hopper cycling through all/off/on categories and all off/on items across categories
- per-category material pages where players can toggle individual items, with a glint on enabled item icons, a top-row bulk control that turns every available item in that category on or off, and an adjacent view control for showing all, only off, or only on items
- value filters and notification settings
- an inventory-full trigger for players who only want AutoSell to run when storage slots are nearly full
- optional world toggles
- a preview button that explains what would sell right now
- a recent-results button for batched sale history
- a quests button with claimable rewards, daily, weekly, monthly, and all-quest pages
- a milestones button with action cards, separate Details and Claim reward controls, and Claim Ready Milestones
- a stats button for personal category/material totals, ranks, and server share
- a Main Menu button beside the close button when `/menu` is installed and enabled
- a concise player-head summary of selling status and today's cap usage; click it for full statistics and selling status in chat

AutoSell only runs after a short delayed batch, usually after a pickup or chunk move. The final sale runs on the main thread, snapshots exact stacks, rechecks that the inventory still matches, removes the items, pays the player, and refunds removed stacks if the economy payment fails.

The Categories page opens in **All Categories**. Its hopper cycles **All Categories → Off Categories → On Categories → All Off Items → All On Items → All Categories**; right-click cycles backwards. Changing views only filters the list and starts at page one. Every view supports 28 entries per page, previous/next arrows and a visible page count, with an empty-state message when nothing matches. The global item lists are alphabetical: an item is **on** when both its category and individual switch are on, and **off** when either is off. Staff-blocked items are excluded. These are saved selection states; item safety checks, value filters, worlds, caps and other selling requirements still apply. Click a global item to open its category controls on the page containing that item. The Back button restores the original browser view and page, clamping the page if edits shrink the list. Opening Categories afresh restores All Categories.

The bulk category-item control changes only the current category's non-blacklisted CMI worth items. Its lore reports the category state and a separate `Items toggled: on`, `off`, or `mixed` state. The control deliberately replaces the individual choices inside that category so `all off` really means all available items are off. The adjacent item-view button cycles forward or backward between all available items, off items, and on items while preserving that view across page navigation and individual toggles. Staff-blocked items remain absent from every player item view, other categories keep their existing choices, and players can immediately turn a small number of individual items back on or off after using the bulk action. Enabled individual item choices glint using a hidden dummy enchant on the cancelled GUI display icon; disabled entries remain plain, while the hover lore continues to show the exact item and category states. Turning the category itself off or on from the Categories page does not erase its individual item choices.

Each category's hover text shows `Auto sells: 1 item` (or the appropriate plural count) alongside its total worth items. This counts individually enabled item types, excluding staff-blocked items. The count stays visible when the category is off, with `Paused while this category is off.` beneath it when any items are selected. Turning the category back on restores those saved choices; value filters and other sale requirements still apply.

[AutoSell categories](autosell-categories.md) group items by purpose. Mining covers raw resources and their basic forms. Blocks covers finished construction and utility items such as chests and doors. Look for Copper Golem Statues in Fancy.

Existing `categories.overrides` entries still take precedence. Individual item switches and recorded sales remain intact; future sales use the assigned category's toggle, quest matching, and category boosts. The policy includes the exact approved and deferred lists for future reviews.

When chat notifications are selected, the batched sale message is hoverable and clickable. Hover shows the batch total, trigger, top sold materials, daily cap progress, broker status, milestone progress, quest progress, sell-chain status, streak status, and any active AutoSell boost. Click opens `/autosell recent` for the detailed sale history. Actionbar, title, and bossbar notification modes remain visual-only because Minecraft clients do not support hover/click actions there.

## Player FAQ

Quest and milestone cards share **State → Remaining → Benefit → Next**. Longer goals, schedules, and reward explanations live in Details. See [Action cards and tooltips](../action-cards.md) for the controls, state meanings, and optional extra reward descriptions.

### Why did selling stop before the daily cap was exactly full?

AutoSell sells as many whole items as fit in the remaining allowance, including part of a stack. It can stop just below the cap when the allowance cannot cover even one selected item, or falls below the minimum sale value. The message shows today's earnings, the cap and the remaining allowance, with the reset at midnight in `Europe/Amsterdam`. Unrelated items you deliberately switched off do not take priority over this cap explanation. The near-full inventory setting controls when AutoSell checks; it does not bypass the daily cap.

Use `/autosell preview` to check your current inventory. For a delayed ticket, staff can run `/autosell admin inspect <player>` to see the latest recorded cap-blocked automatic attempt: its absolute date/time, earnings, cap, remaining allowance, minimum sale, trigger mode, batch value and skipped-stack reasons. One snapshot is retained per player under `profiles.<uuid>.last-cap-block` in AutoSell's `data.yml`, survives daily resets and restarts, and is replaced when the day or recorded details change. Identical attempts retain the first timestamp. Preview does not create a history entry. Records begin with this update; earlier failures cannot be reconstructed from this snapshot.

### Can I hide automatic pause reminders?

AutoSell shows each automatic pause reason once between successful sales, so repeated pickups while standing still do not repeat the same movement warning after every chat cooldown. Changing countdown text or briefly opening a menu does not repeat a warning already shown. The suite's shared notification cooldown still applies.

Click **Hide until I relog**, or run `/autosell reminders hide`, to hide automatic movement, cooldown, world, game-mode and daily-cap reminders for this login. AutoSell keeps running with the same selling rules and item choices. The confirmation includes **Show reminders**; `/autosell reminders show` also restores reminders and lets each reason be shown again. `/autosell status` shows whether these reminders are hidden. Logging out and back in restores them; world changes, successful sales and an AutoSell configuration reload preserve your session choice. Manual Status and Preview replies, payment failures and staff-review messages remain visible.

### How do I collect a ready milestone?

Open `/autosell milestones`, select a **Ready to claim** card, then use **Claim reward** in its details. **Claim Ready Milestones** remains an explicit bulk action on the board. You can also run `/autosell milestones claim all`, or claim one with `/autosell milestones claim market_sweep`. You do not need another sale. Milestones can also be awarded automatically after a successful sale.

### How do I collect quest rewards?

Open `/autosell quests gui`, choose **Claim Rewards**, select a ready card, then use **Claim reward** in its details. Use `/autosell quests claim all` to collect all available quest rewards when Claim All is enabled. Milestone and quest claims have separate menus and commands.

### Do I need to earn the Market Sweep amount again?

No. Market Sweep remembers your best single AutoSell batch. Once that batch meets the goal, the milestone remains eligible until claimed. Market Regular uses lifetime AutoSell earnings instead. A claimed milestone pays only once.

### Why did my reward leave AutoSell switched on?

Money, XP, broker points, and percentage bonuses do not add items to your inventory. AutoSell's own rewards made only of those payouts, or supported messages and effects, can be collected while AutoSell stays on. The standard Market Regular and Market Sweep rewards do not give inventory items.

### Will Claim All switch AutoSell off before giving items?

For both `/autosell milestones claim all` and `/autosell quests claim all`, a reward that may give items asks you to turn AutoSell off first. Click **Review AutoSell**, turn selling off in the menu, then run the same claim command again. That blocked reward stays unclaimed, and rewards already collected will not be paid twice. Claim All processes individual rewards; some may already have succeeded before an item reward asks you to switch AutoSell off.

### Why did AutoSell switch itself off for an automatic reward?

An automatically delivered item reward pauses AutoSell first so new reward items are not immediately sold. Commands whose item-delivery behavior is unknown receive the same protection. Collect or store the reward items, then use `/autosell toggle` to turn selling back on. Manual item claims ask you to switch it off yourself instead.

### Does the daily bonus stack with yesterday's bonus?

No. Bonuses earned during the same server day add together up to the configured cap, but the daily bonus resets when the date changes at midnight Netherlands time (`Europe/Amsterdam`). It is not a rolling 24-hour bonus. A daily bonus from a weekly quest or a one-time milestone still lasts only for that day. Your money and unspent broker points remain, and a claimed milestone stays claimed.

### Do ready or pending rewards stop me from selling?

Unclaimed ready quests and milestones do not block normal AutoSell activity. `/autosell status` shows reward counts and the relevant menus. **Staff review needed** means a sale or reward could not be safely completed; open its details and share the reference with staff. More selling or repeating the goal will not resolve that state.

### I received a staff-review message. What should I tell staff?

Click **Put reference in chat** to prepare `AutoSell reference: <UUID>` in your chat input. It stays unsent. Use Ctrl+A, then Ctrl+C (Mac: Cmd+A, then Cmd+C), to copy it for staff, and include your player name when asking for help. The hover explains copying and retains the safe support report: your player name, the held sale/reward, its explanation, the complete reference, and the staff lookup command. The chat draft contains only the short reference text. Nothing is sent or retried automatically.

Use `/autosell review` to reopen your unfinished request, or `/autosell review <reference>` to check the current status of a specific request belonging to your account. **View request** does the same thing; its hover contains the UUID and the complete command to type if clicking is unavailable. The main, quest, and milestone menus also show **Staff Help Needed** while a request is held; clicking it closes the menu and displays the request details and reference controls in chat. Some parts of a reward may already have arrived; staff will check what remains. You do not need to repeat the goal or keep clicking Claim. If no reference could be created because payment records are unavailable, give staff your player name and ask them to check `/autosell debug transactions`.

Bulk reward results keep every completed external reward reference, including when a later claim stops or needs staff review. **Put references in chat** prepares up to five full UUIDs at a time; numbered extra groups retain the rest. Keep every group when asking staff about a batch. The draft stays within the client's chat length limit, and reward names or descriptions are never inserted into it.

`/autosell recent` retains the latest completed external reward reference in each reward summary for later support requests.

### Can I reduce quest reminders?

Open `/guidance`, or choose **Helpful hints** in AutoSell's Filters menu. Choose Normal, Fewer, or Off, switch to the action bar, or hide/postpone an individual reminder. AutoSell rechecks outstanding manual quest rewards every minute and offers at most one combined topic, normally no more than once every two hours. The shared budget also includes ScheduledTips. A reminder's **Review rewards** button opens `/autosell quests gui`; it never claims automatically. Claimed, expired, disabled, or staff-review states are rechecked before display. AutoSell's own Quiet notification mode and `quests.rewards.notify-ready` are still respected. Sale results, necessary recovery messages, and reward outcomes retain their existing behavior. See [Player guidance](../player-guidance.md).

## Commands

| Command | Who | What it does |
| --- | --- | --- |
| `/autosell` | player | Opens the AutoSell GUI. Console prints status. |
| `/autosell info` | anyone | Shows a player-friendly intro and public docs link. |
| `/autosell help` | anyone | Shows commands available to the sender. |
| `/autosell status` | player/console | Shows player status or console plugin status. |
| `/autosell reminders <hide\|show>` | player | Hides automatic pause reminders until relog, or shows them again. Selling and manual replies are unchanged. |
| `/autosell stats` | player/console | Shows player top categories/materials, rank, server share, or the console economy report. |
| `/autosell preview` | player | Shows what would sell from the player's normal inventory right now. |
| `/autosell recent` | player | Shows recent batched sale results. |
| `/autosell review [reference]` | player | Shows only your own request's current status, explanation, and compact controls to view or prepare an unsent reference draft for staff. The safe support report remains in hover. Does not claim, retry, or change anything. |
| `/autosell quests` | player | Shows active daily, weekly, and monthly AutoSell quest progress in chat. |
| `/autosell quests gui` | player | Opens the AutoSell quest hub with claimable rewards and period pages. |
| `/autosell quests claim [all\|id]` | player | Claims ready AutoSell quest rewards; item rewards ask players to turn AutoSell off first. |
| `/autosell milestones` | player | Opens milestone action cards with Details, explicit reward claims, and next steps. |
| `/autosell milestones claim [all\|id]` | player | Claims ready one-time milestones without another sale; item rewards require AutoSell off; no target opens the menu. |
| `/autosell caps` | player | Opens weekly and lifetime daily cap unlocks purchased with broker points. |
| `/autosell toggle` | player | Turns AutoSell on or off for the player. |
| `/autosell presets` | player | Opens free starter selections and two permanent personal preset slots. |
| `/autosell onlysell <material>` | player | Turns AutoSell on, enables the chosen item and its category, and turns every other item and category off. |
| `/autosell trigger <always\|full>` | player | Chooses whether AutoSell runs normally after pickup/break batches or only when inventory storage slots are nearly full. |
| `/autosell categories` | player | Opens All Categories, with a paginated hopper filter for all/off/on categories and all off/on items. |
| `/autosell items <category>` | player | Opens per-material toggles for one category. |
| `/autosell filters` | player | Opens filter and notification settings. |
| `/autosell worlds` | player | Opens optional world toggles. |
| `/autosell category <id> on\|off` | player | Toggles one category from chat. |
| `/autosell item <material> on\|off` | player | Toggles one material from chat. |
| `/autosell debug item` | staff/player with debug | Explains why the held item is or is not eligible. |
| `/autosell admin reload` | admin/console | Saves player progress, then reloads config and CMI Worth.yml cache; pending transactions must settle first. |
| `/autosell admin check` | admin/console | Prints colored readiness checks for economy, worth, worlds, caps, and hardening. |
| `/autosell admin warnings` | admin/console | Shows recent suspicious sale warnings. |
| `/autosell admin warnings blacklist <number>` | admin/console | Adds the material from a numbered material warning to the hard blacklist. |
| `/autosell admin report` | admin/console | Prints a compact economy report with top earners, categories, materials, cap usage, and export hint. |
| `/autosell admin export` | admin/console | Writes a Discord-friendly Markdown report. |
| `/autosell admin heatmap [page]` | admin/console | Shows chunk revenue hotspots from verified AutoSell batches. |
| `/autosell admin heatmap export [-players]` | admin/console | Writes a Markdown chunk revenue heatmap; `-players` adds tracked last-known player names. |
| `/autosell admin tuning start` | admin/console | Starts passive observation for broker/cap/worth review. |
| `/autosell admin tuning status` | admin/console | Shows the current passive observation sample. |
| `/autosell admin tuning report` | admin/console | Shows suggestions based on observed sales, caps, warnings, materials, and chunks. |
| `/autosell admin tuning stop` | admin/console | Stops passive observation while keeping the collected report. |
| `/autosell admin tuning reset confirm` | admin/console | Clears passive observation data. |
| `/autosell admin tuning export` | admin/console | Writes a Markdown passive tuning report. |
| `/autosell admin boost status` | admin/console | Shows the active AutoSell happy-hour boost, if any. |
| `/autosell admin boost list` | admin/console | Lists configured Happy Hour boost presets. |
| `/autosell admin boost schedule` | admin/console | Shows disabled-by-default scheduled Happy Hour entries. |
| `/autosell admin boost start preset <id>` | admin/console | Starts a configured Happy Hour preset that appears in `/rate`. |
| `/autosell admin boost start <all\|category> <time> <multiplier>` | admin/console | Starts a manual temporary AutoSell boost that appears in `/rate`. |
| `/autosell admin boost stop` | admin/console | Stops the active AutoSell boost. |
| `/autosell admin blacklist list` | admin/console | Lists hard-blocked materials. |
| `/autosell admin blacklist add <material>` | admin/console | Adds a material to the hard blacklist. |
| `/autosell admin blacklist remove <material>` | admin/console | Removes a material from the hard blacklist. |
| `/autosell admin category move <material> <category>` | admin/console | Moves a material into another AutoSell category. |
| `/autosell admin inspect <player>` | admin/console | Shows one player's AutoSell profile, cap state and latest saved cap-blocked attempt. |
| `/autosell admin stats <player>` | admin/console | Alias for player profile totals. |

### Selection presets

The **Presets** button on the AutoSell index, or `/autosell presets`, opens five free starter presets:

- **Going fishing:** raw and cooked fish.
- **Going mining:** common stone, ores, raw metals, and minerals.
- **Going shovelling:** dirt, sand, gravel, clay, snow, and similar digging drops.
- **Going harvesting:** common crops, seeds, berries, mushrooms, and other harvests.
- **Going woodcutting:** logs, leaves, saplings, and common tree drops.

Click a preset to preview its items, with 28 items per page, then choose **Apply preset** and confirm. Applying replaces every category and item switch; items outside the selection are off, including materials added to Worth later. The global AutoSell switch, value filters, trigger mode, world choices, caps, and item safety checks stay as configured. Only priced, non-blacklisted materials are offered. Starter presets use each item's current staff-configured category.

Players can unlock **Personal preset 1** for **5 Broker Points**, then **Personal preset 2** for **15 more Broker Points**. These are permanent account unlocks. Saving and loading are free. Broker Points already come from AutoSell progress, quests, and milestones, making them a suitable currency for this convenience upgrade.

Configure category and item switches normally, open an unlocked slot, and choose **Save current selection**. Confirmation is required before saving or replacing a saved selection. Personal presets preserve category switches separately from item switches: an ON item inside an OFF category remains selected but paused when loaded. Preview lore identifies those paused items. Presets contain selections only, not inventory items or prices.

Staff can change `presets.personal.slot-1-cost-points` and `presets.personal.slot-2-cost-points`, then run `/autosell admin reload`. Costs are at least 1 point and slot 2 always costs more than slot 1. Existing unlocks remain owned. A purchase rechecks the displayed price, current points, permissions, and prior ownership before spending. The UUID-owned slot receipt and point debit are committed together in the same atomic player-data snapshot, off the server thread; a failed uncommitted purchase returns the points. Preset changes wait for persistence, and configuration reload waits until pending changes have completed.

`/autosell onlysell cobblestone` replaces your selling selection and enables AutoSell. After saving, it confirms:

```text
Turned on AutoSell
Turned off: everything, EXCEPT cobblestone
Now autoselling: Cobblestone.
```

Use a vanilla material name such as `cobblestone` or `oak_log`; tab completion lists priced, permitted choices. Unknown, unpriced, staff-blocked, or unsafe items leave preferences unchanged. The selection survives restarts and keeps newly priced materials off. Existing `/autosell item`, category controls, and the item menu's bulk controls can adjust it afterward; enabling a different category also requires enabling the desired items within it. Running `onlysell` again replaces the selection. `/autosell toggle` pauses or resumes the saved selection.

The shortcut keeps value filters, trigger mode, worlds, caps, and item safety rules. It starts selling on normal AutoSell triggers, rather than selling inventory immediately. Both the existing use and toggle permissions are required. Saving runs in the background and pauses queued sales until complete; success messages appear only after persistence succeeds.

Direct console is treated as trusted for AutoSell status, debug, report, reload, and admin maintenance commands. Commands that need a player inventory or GUI still require an in-game player.

Examples:

```text
/autosell
/autosell toggle
/autosell onlysell cobblestone
/autosell stats
/autosell preview
/autosell quests
/autosell quests gui
/autosell quests claim
/autosell quests claim all
/autosell milestones claim market_sweep
/autosell milestones claim all
/autosell caps
/autosell trigger full
/autosell trigger always
/autosell items mining
/autosell category mining on
/autosell category fancy off
/autosell item cobblestone on
/autosell item diamond_block off
/autosell debug item
/autosell admin check
/autosell admin warnings
/autosell admin warnings blacklist 1
/autosell admin report
/autosell admin heatmap
/autosell admin heatmap export
/autosell admin tuning start
/autosell admin tuning report
/autosell admin tuning export
/autosell admin boost status
/autosell admin boost list
/autosell admin boost schedule
/autosell admin boost start preset royal_blacksmith
/autosell admin boost start mining 20m 1.25
/autosell admin boost stop
/autosell admin blacklist add diamond_block
/autosell admin category move raw_iron mining
/autosell admin inspect Alex
/autosell admin export
```

## Permissions

Player permissions default to true where useful:

```text
onembcmi.autosell.use
onembcmi.autosell.toggle
onembcmi.autosell.preview
```

AutoSell requires both `onembcmi.autosell.use` and `onembcmi.autosell.toggle` for background selling. These permissions are checked when a sale is scheduled and immediately before the verified inventory mutation. If either permission is removed, an enabled profile is turned off and saved; restoring the permission does not silently resume selling, so the player must opt in again. A pending delayed batch also exits when the player switches AutoSell off before it runs.

Admin permissions default to false:

```text
onembcmi.autosell.admin
onembcmi.autosell.reload
onembcmi.autosell.debug
onembcmi.autosell.warnings
onembcmi.autosell.export
```

Cap permissions default to false and should be assigned through LuckPerms groups:

```text
onembcmi.autosell.cap.20000
onembcmi.autosell.cap.100000
onembcmi.autosell.cap.250000
onembcmi.autosell.cap.500000
onembcmi.autosell.cap.unlimited
```
