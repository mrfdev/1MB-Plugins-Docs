---
title: "PlayerShopGUIPlus Staff Reference"
description: "Public-safe commands, permissions, configuration, integrations, and troubleshooting notes for PlayerShopGUIPlus."
editUrl: "https://github.com/mrfdev/1MB-Plugins-Docs/edit/main/catalog/other-server-features/player-shop-gui-plus/staff-guide.md"
---

**Build `070` is live on 1MoreBlock.** Floris confirmed the update from `1.43.0-052-j25-26.4.1` to `1.43.0-070-j25-26.4.1` on 1 January 2027. Use `/market debug status` to check the running version and server details. The plugin and data directory retain the name `PlayerShopGUIPlus`.

For player support, share the [player guide](/player-guides/other-server-features/player-shop-gui-plus/). In game, use `/market help staff` for the actions you can access.

| Staff task | Where to start |
| --- | --- |
| Investigate a payment, delivery or pickup | Ask for the reference from `/market my-holds` privately. [Check waiting and held actions](#seller-tools-and-staff-triage-in-059) before advising the player. |
| Trace a buy order | [Check funding, supply, pickup and refund](#buy-orders-and-escrow-in-063). Order pickups and listing returns are separate. |
| Explain a quote or fee | Check [price guidance](#prices-and-payments), [listing controls](#listing-controls) and [fee records](#listing-fees-and-refunds). |
| Check access | Compare [current commands](#current-commands) and [permissions](#permissions). |
| Review configuration | Use `/market admin validate` before [reload or restart](#reload-or-restart). See [hidden settings](#hidden-configuration-options) and [placeholders](#placeholders). |
| Plan maintenance | Review [installation and backups](#build-install-and-preserve-existing-listings) and [transaction recovery](#durable-transactions-and-autosell-build-036). |

## Release details

| Build 070 | Reviewed value |
| --- | --- |
| Release file | `1MB-PlayerShopGuiPlus-v1.43.0-070-j25-26.4.1.jar` |
| Release artifact SHA-256 | `048e967dcc3ab7753fa265863ddf7c8f3230311d4308e3e8499c86629b5a347c` |
| Build | Gradle 9.8.0, Java 25 bytecode, Paper API `26.4.1.build.91-beta` |
| Local test environment | Stock Paper 26.4.1 build 94, Oracle JDK 27 |

The checksum identifies the reviewed release file. Check the installed file separately when troubleshooting. The update preserves existing shop and item data. Keep the transaction and claim journals, buy order history and fee records with the database.

## Prices and payments

**Optional price references.** In `config.yml`, `priceReferences.cmiWorth` and `priceReferences.shopBuy` both default to `false`. Each accepts a boolean and can be enabled independently. Check `/market admin validate` before `/market admin reload`. Only plain items with positive whole-cent unit prices qualify.

| Reference | What to check |
| --- | --- |
| **CMI worth** | CMI 9.8.12.3, `cmi.command.worth` and the bound `VAULT:CMIEconomy` provider. The base sell value excludes player bonuses. |
| **Shop buy** | ShopGUIPlus 1.113.3 or 1.114.0, build 001 through 999 with the `-j25-26.4.1` suffix. Check `shopguiplus.shop` and the player’s shop and item access. Both plugins must use the same Vault service. Unit, pack and quantity prices must agree. |

**Shop buy** is a catalogue price. ShopGUIPlus can show it even when its own checkout is paused. Check purchase availability separately and leave its inventory checks enabled. After a provider upgrade, check the plugin version with `/market debug hooks` and compare a known listing in an isolated preview. The version check uses the plugin descriptor. Renaming a file has no effect.

The order estimate uses the average paid per matching item over the past 30 days in the current currency when the sample is complete. Without a reliable sample, the midpoint between CMI worth and Shop buy can guide a plain item if both are available and worth does not exceed buy. The market rounds once on the requested total. Otherwise the starting guide is one per item plus one per enchantment level per item. The player may bid outside the range. Only **Confirm fund** reserves the reviewed total.

**Checkout.** The first line of the purchase button’s tooltip shows the selected quantity and full amount. Keep `%quantity%` and `%currentprice%` in `SHOPITEM.BUY.QUOTE` or the built-in line is used. `MSG.BUY.BALANCELIMIT` explains a refusal before payment. The market checks the Vault provider’s declared precision and, for `CMIEconomy`, CMI’s default-group minimum and maximum. It checks each receipt against the amount and the account balance after the call. A contradictory result leaves a persistent review hold. Compare both accounts, the listing and the inventory. Never repeat or refund an uncertain payment automatically.

Use `/market debug health 3` for each journal’s current row and payload usage. Each allows 100,000 rows and 256 MiB of evidence. The transaction journal includes an 8 MiB reservation for each prepared or executing operation. A warning at 80% or a critical warning at 95% of either limit calls for a verified private backup and planned offline archiving. Preserve every unresolved receipt and all order revisions. Warnings can include projected usage before a request is admitted. Each journal suppresses repeats for 15 minutes unless severity increases.

<a id="commands-after-the-update"></a>

## Market tools and support

### Task help and Tab in 068

Use `/market help [topic]` or `/ah help [topic]`. The topic links on help and info use current grants. Players can see `buy`, `sell`, `requests`, `lists`, `history` and `returns`. The `staff` topic shows only granted admin and debug commands. Console can use staff help with the appropriate grants. No new permission is required.

- A seller with only `playershopguiplus.playershop.sell` gets selling guidance and personal holds. Collecting returned listings still requires `playershopguiplus.playershop`. Supplying an order requires both grants.
- `/market debug commands` includes order and list routes. Validation follows the reload grant, including legacy reload. Staff holds follow `playershopguiplus.admin.log`.
- If Tab offers nothing, check spelling, argument order and permissions. The plugin never completes order IDs, player names, confirmation tokens or prices. Enchantment suggestions use a fresh vanilla item and show compatible maximum levels. Players can type lower legal levels. Availability and balances are checked during the action.
- `lang.yml` gains ten descriptions under `GUIDE`. Existing custom messages and access defaults remain in place. The topic words are fixed command arguments.

### Returns

Build 056 introduced `/market unclaimed-items` and `/ah unclaimed-items`. Both require `playershopguiplus.playershop` and open only the caller’s returns. The command accepts no arguments. The link in a blocked-sale message opens the same screen. Collection still has its own confirmation or claim action.

### Buy orders and escrow in 063

Use `/market request` or `/ah request` with `playershopguiplus.playershop`. Supply also requires `playershopguiplus.playershop.sell`. Creative and spectator cannot transact. No new permission, configuration key or external pricing command is required.

| After `/market request` | Effect |
| --- | --- |
| `<material or held> [quantity] [total or auto] [enchantments]` | Private review, e.g. `diamond_sword 1 32.50 sharpness:5,mending:1`. Compatible enchantments only. Held selects the base material. |
| `browse [material or held] [page]`, `mine [page]`, `view <id>` | Open funded requests or personal pickups. Use the controls for the correct order ID. |
| `fill <id> [quantity]` | Another player can supply exact items for the displayed payout. |
| `claim <id> [quantity]` | Collect paid goods. Check free space and allow AutoSell to switch off. |
| `cancel <id>` | Return only the unpaid remainder. No delivered goods are forfeited. |

Reviews last one minute. Only a fresh confirmation can submit. Supply checks new items in the main inventory and hotbar against the exact template, including enchantments. Damage, names, prior anvil work and custom data can prevent a match. Buyers cannot fill their own orders. Funding withdraws the whole Vault bid. The limit is ten open or uncollected orders per buyer and 2,000 overall. Each request covers 1 to 5,000 items for up to 72 hours. The total must fit the configured market price limits, cover 0.01 per item and be at most 1,000,000,000.00. Provider precision also applies. No listing fee is deducted. Cumulative payouts round down to whole cents. The final fill receives the balance.

An expired order awaiting a refund cannot accept more items. Check the original Vault provider and balance limits. An unavailable service or verified refusal leaves escrow reserved for a later attempt. A held payment requires manual reconciliation. Use `/market admin holds`, match the transaction reference to the order ID and check the economy record and player inventories. Never manually repeat an uncertain payout or refund.

Preserve all `ORDER_` revisions in `one_mb_transactions`, including finalized history. A partial index supports revision lookups. The market restores escrow and unclaimed deliveries from finalized receipts. Paid deliveries remain available through `/market request mine` after cancellation or expiry. Ordinary sales history excludes these transfers. Never downgrade while liabilities, pickups or review holds remain.

### Seller tools and staff triage in 059

**Shop summary.** In `/market my-shop`, the book shows free slots, active listings, offers ending within 24 hours and returns. Left-click for seven days of gross sales by currency and up to five recent sales while the seller was offline. Right-click for returns. Each uncollected return occupies a listing slot.

**Lists and alerts.** Players can save a seller with the star in a shop, watch a material with `/market watch-list add held`, or plan a quantity with `/market shopping-list set stone 64`. Each private list holds 48 entries. Shopping targets range from 1 to 1,000,000 per material and never spend money. Alerts start off. Use `/market shop-alerts watches on` and `/market shop-alerts shops on` independently or `/market shop-alerts off` to mute both. Both sources share one online notice per 30 seconds.

**Personal references.** Ask the player to use `/market my-holds` and send the full **Copy** reference privately. They can see only their own actions. **Waiting** means an action is still in progress. For **Held**, ask them to stop attempts while staff investigate. A reconnect reminder points back to the same list. Players can use this command while the market is paused once shops are loaded.

**Find the right action.** All staff hold views require `playershopguiplus.admin.log`. Use `/market admin holds review` for unresolved cases or `/market admin holds waiting` for in-progress actions. Let waiting actions finish. The `claims` view covers single returns, bulk collections and order pickups. The `orders` view includes those pickups and all other order actions. Use `all` for both states. Each page shows up to five actions. Previous and Next keep the filter. A page may change between clicks.

**Check the evidence privately.** Use **Details** or enter the full transaction reference after `/market admin holds`. Order IDs and transaction references are different. The staff view shows the participants, state, note and audit link. It omits serialized order data. A reference alone grants no access. Match the timestamp, participant IDs and journal state on a stopped copy. For bulk collection, check the batch and saved inventory against the player file. For a purchase, check stock and the buyer inventory alongside both sides of the economy ledger. For an order fill, check the supplier payout, removed items, escrow change and outstanding pickups.

**Keep the hold in place.** The audit trail can help locate events. Missing events or a reference no longer listed cannot prove whether delivery succeeded. These commands cannot release a hold, retry a delivery, pay anyone or refund a charge. Never repeat an uncertain action.

**Returns.** Left-click collects. A seller with base access and the listing wizard enabled can right-click an expired stack for a new quote. The final confirmation replaces the original row under the owner lock. It can reuse that listing slot. Cancelled items cannot be relisted this way. Keep `%quantity%` and `%price%` in `SHOPITEM.SELL.RELIST.QUOTE`. The collection prompt uses `SHOPITEM.SELL.RELIST.HINT`.

**Records.** Preserve player data with the market files. The plugin saves favourites, watches, shopping targets and alert choices in `playershopguiplus:market_preferences`. Unknown formats block changes and alerts while preserving the original data. The statistics database now records an exact item fingerprint and whether the seller was offline for new completed sales. Older receipts can contribute to gross totals without appearing in exact price samples or offline details. Report gaps and separate currencies matter when interpreting a price.

**Preview limits.** `/market admin validate` checks saved configuration, messages, categories and menus without applying changes. Changes to database, economy, spawner provider, automatic refresh or logging require restart. Menu changes also wait for restart. Confirm actual providers, item previews and menu behaviour in a disposable test before staging.

<a id="listing-controls-in-candidate-070"></a>

### Listing controls

- `enableStartGui` and `playershopguiplus.playershop.sell` control **Sell held item**. The price-only command still lists the full main-hand stack immediately. The wizard never takes an item on **Next**, a preset click or a chat reply.
- Price entry accepts a positive decimal total of up to 32 characters with digits on both sides of any decimal point. Use a period, even when the display groups digits differently. Currency signs, exponents, unrepresentable values and prices outside configured bounds are rejected. Cancellation and invalid input return to review at the previous price. An expired prompt discards the draft after two minutes.
- Check quantity, total, listing fee and duration on the final button. Changes to the main hand, selected slot, sale permissions, limits, quoted fee or duration can prevent a listing. A refused sale with a review reference still needs reconciliation. Avoid repeating a command until the transaction state is clear.
- The active listing sort uses the original total and units. Right-click cycles through lowest unit price, highest unit price, earliest expiry and saved time. Left-click returns to the saved order or toggles and saves it when already sorting by time. Only newest or oldest is saved. Unclaimed items and Collect All keep the saved time order.
- **Find held material** searches by type. Keyword search holds the text only in the open result and its return route. **Refresh** repeats the query. Sorting and paging retain the reviewed keyword results until refresh.
- Existing `menu.yml` files receive missing buttons in memory. The added IDs are `sellHeld`, `tools`, `dashboard`, `favourite`, `history`, `held`, `preset1`, `preset16`, `preset32`, `presetFull` and `typePrice`. Review `%unitprice%` and `%action%` on active listing templates. Review the `SHOPITEM.SELL` language entries for the Next and List summaries, fee and duration. Keep all required tokens to retain custom text. Custom action titles stay visible with the quote at the top of the lore. No database conversion or new permission grant is required.

<a id="commands-in-build-007"></a>

<a id="commands-in-build-008"></a>

<a id="commands-in-build-009"></a>

<a id="commands-in-build-013"></a>

<a id="commands-in-build-014"></a>

<a id="commands-in-build-015"></a>

<a id="commands-in-build-016"></a>

<a id="commands-in-build-017"></a>

<span id="commands-in-build-018"></span>

<span id="commands-in-build-019"></span>

<span id="commands-in-build-020"></span>

<a id="commands-in-build-021"></a>

<a id="commands-in-build-022"></a>

<a id="commands-in-build-023"></a>

<a id="commands-in-build-024"></a>

<a id="commands-in-build-025"></a>

<a id="commands-in-build-026"></a>

<a id="commands-in-build-027"></a>

<a id="commands-in-build-028"></a>

<a id="commands-in-build-030"></a>

<a id="commands-in-build-031"></a>

<span id="commands-in-build-032"></span>

<span id="commands-in-build-033"></span>

<span id="commands-in-build-034"></span>


<a id="gui-chat-privacy-candidate-040"></a>

## GUI chat privacy, build 040

On 14 October 2026, Floris confirmed build 040 was installed live and fixed the reported issue. Previously, text entered through **Search & Browse → Search items**, including `cancel`, reached other players and Discord while search/cancellation still succeeded; shop-search cancellation was also reported. Floris confirmed direct material-command search stayed out of chat during the incident. `/ah search dirt` and other material-search commands remain available; they end a pending prompt and do not match custom item names.

The fix cancels active market prompt input before ordinary chat broadcasters, covering the legacy and modern Paper chat stages. Ordinary deferred chat keeps its later renderer handling. Search/rename rules, permissions, the cancellation word, timeout, queue limits and stored data remain unchanged; there is no CMI or Discord configuration change. The ordering defect was reproduced in an isolated event-dispatch regression; the exact live provider responsible remains unverified.

## Performance and lifecycle safeguards, build 037

Market chat prompts expire after two minutes. Pending chat rendering and rendered backlog each keep at most 100 messages per player; one drain processes up to 20 messages or two milliseconds per tick. Overflow gives a visible notice. Leaving the server releases the prompt, menu route and queued message references. These are fixed safeguards, with no new permissions or settings. `MSG.CHAT.BACKLOG` and `MSG.CHAT.TIMEOUT` in `lang.yml` customize the notices.

Storage opens on its SQL worker; commands wait for complete market readiness. Ordinary SQL work has 256 admission slots and transaction stages have a separate 64. Saturation rejects new work without running SQL on the server thread; transaction uncertainty retains the existing review hold. A clean stop drains accepted work before closing SQLite. Never use a forced stop to bypass a hold.

The optional `shops.log` writer runs in the background with a 1,024-record queue and reports overflow. It remains best-effort text, separate from durable transaction evidence. Local observed/Paper display-name caches are capped at 100,000 entries each; the local SQL name snapshot rejects more than 100,000 rows without changing those rows. Skin/head/provider cache limits and the local-only lookup policy remain in place. Clean disable releases session and presentation caches.

Category counts are computed from current listings for each render, avoiding stale stored counts. The maintainer profiled a private copied 1MB market and tested saturation, disconnect/disable and restart boundaries. This does not certify live TPS, a long-running heap, or every optional provider. Startup YAML I/O and trusted third-party callback costs remain areas for further profiling. Keep profiles and heap dumps private; they can contain player data. Windows Paper testing is out of scope; Linux runtime testing awaits an actual deployment request.

## Durable transactions and AutoSell, build 036

Listing, relisting, purchase, cancellation, expiry, individual collection and buy order actions require an acknowledged SQLite intent before execution. The final state and receipt commit together. PREPARED requests interrupted before execution safely become FAILED; EXECUTING requests become REVIEW_REQUIRED. Actor and shop-owner holds are restored before trading opens. Confirmed immediate compensation is recorded as REFUNDED. No ambiguous payment or delivery is automatically replayed.

`/market admin status` and `/market debug health` show pending/review counts with their existing staff permissions. Preserve the transaction UUID shown in chat/logs. The maintainer's private read-only transaction report can inspect/export an exact ID from a consistent stopped backup. Pause the market, preserve market/economy/player data together, reconcile actual balances and inventory, then review the specific repair. Restart or downgrade must never be used to clear a hold. Older jars do not enforce the new journal.

The optional **1MB-CMIAPI-AutoSell** feature uses the public reward-delivery guard from **1MB-CMIAPI-Lib**, separate from CMI AutoSell. `/autosell` opens the Library menu. Buyers can use `/autosell toggle` to enable it again after checking their inventory.

Since build **042**, the market validates the purchase, prepares safe-off through the Library API, then waits for its acknowledged save before any payment. It sends one notice and leaves AutoSell off, even if a later purchase step fails. Opening menus and refused competing requests do not change preferences. No toggle command is dispatched. One pending transaction per buyer/shop and 32 globally remain. The extra safety wait has a 100-tick timeout, a five-second completion deadline and at most four readiness waits. Existing shop-wide reservations can briefly block another listing by the same seller. Repeated requests are refused before shop scans, item copies or provider work.

The guard rechecks after events and payment callbacks. A manual re-enable stops the purchase; confirmed payments are reversed and uncertain compensation stays held. A save failure, timeout, changed session or unavailable provider refuses the purchase, and late callbacks cannot revive it. AutoSell may already be off after a failed save or timeout; check the setting before enabling it manually. This protects the purchase handoff, not items after a deliberate later re-enable.

Install matching Core and AutoSell binaries with the asynchronous `readiness` contract and their CMI/CMILib requirements. The build 070 local checks on Paper 26.4.1 build 94 used matching Core and AutoSell **1.0.6-987** with CMI 9.8.12.3 and CMILib 1.6.1.6. Purchase and buy order pickup can both switch AutoSell off. A disabled or incompatible guard blocks delivery with staff guidance. Servers without AutoSell use the ordinary delivery flow.

Keep `tax.refund.purchase`, `tax.refund.cancelled` and `tax.refund.expired` **false**. Any true flag rejects startup/reload because the legacy item format does not persist a paid-fee entitlement. Nonrefundable fees and confirmed immediate compensation remain supported; the old tax-refund permission does not override this restriction.

The additive `one_mb_transactions` table preserves original shop/player schemas and item format. Each journal has bounded retained payloads and admission; safely returned Collect all snapshots are compacted. Preserve evidence before deliberate offline archival; unresolved receipts must not be deleted. The private technical reference describes exact limits and read-only reporting commands.

SQLite, the economy provider and Minecraft player files have no shared atomic commit. A finalized market receipt does not prove the other two flushed to disk. A machine crash after finalization can still need coordinated reconciliation. Checks with a local CMI provider cover selected account limits. Other providers, delayed persistence and machine-level crash recovery require separate verification.

New MiniMessage keys are `MSG.TRANSACTION.UNAVAILABLE`, `BUSY`, `CHANGED`, `REVIEW` (with `%id%`), plus `MSG.BUY.AUTOSELL.ACTIVE`, `UNAVAILABLE` and, from build 042, `DISABLED`. Missing defaults are added without replacing custom language text. Build 041 also migrates the exact stock `MSG.BUY.AUTOSELL.ACTIVE` warning to name `/autosell toggle`. Customized warnings are preserved.

<span id="commands-in-build-035"></span>

<a id="commands-in-build-036"></a>

<a id="commands-in-build-037"></a>

## Current commands

`/market` is the main command; `/ah` is its native alias, using the same handler, arguments, and permissions. Root aliases `/playershop`, `/pshop`, `/playershops`, and `/pshops` are no longer registered. Existing CMI/server aliases are separate configuration and can still override native commands.

| Command | Permission | Behavior |
| --- | --- | --- |
| `/market info` | None | Introduction, next action, help, and clickable player-guide link. |
| `/market help [topic]` | None | [Task help](#task-help-and-tab-in-068) shows permitted commands and editable suggestions. |
| `/market` | `playershopguiplus.playershop` | Open the marketplace. |
| `/market search <material or keyword>` | `playershopguiplus.playershop` | Exact vanilla item ID, otherwise substring keyword. Tab uses API materials only; in-game and active market required. |
| `/market request` | `playershopguiplus.playershop` | [Request items, browse orders and collect deliveries](#buy-orders-and-escrow-in-063). Supplying also requires `playershopguiplus.playershop.sell`. |
| `/market shop-tools` | `playershopguiplus.playershop` | Open links to requests, sales, lists, returns, alerts and holds. |
| `/market my-shop [sales]` | `playershopguiplus.playershop` | Check listings and capacity or open the seven-day sales report. |
| `/market favourite-shops [page]` | `playershopguiplus.playershop` | Revisit or remove a saved shop. |
| `/market watch-list [page]` | `playershopguiplus.playershop` | Use `add` or `remove` followed by a material or `held`. |
| `/market shopping-list [page]` | `playershopguiplus.playershop` | Use `set` or `add` with a material and quantity. Use `remove` with the material alone. |
| `/market shop-alerts` | `playershopguiplus.playershop` | Manage online alerts for watched materials and saved shops. |
| `/market price-history [held or material] [period]` | `playershopguiplus.playershop` | Use `24h`, `7d` or `30d`. Defaults to the held variant and 30 days. A material selects its plain variant. The checkout clock uses 30 days. |
| `/market unclaimed-items` | `playershopguiplus.playershop` | Open returns. Relisting expired items also requires sell access and the listing wizard. |
| `/market my-holds [page]` | `playershopguiplus.playershop` or `playershopguiplus.playershop.sell` | View waiting and held actions on your account and copy references. |
| `/market recent [sales\|purchases] [page]` | `playershopguiplus.recent` | Your sales/purchases by server UUID; five entries per section/page, including empty roles. |
| `/market admin holds [filter] [page]` or `/market admin holds <UUID>` | `playershopguiplus.admin.log` | [Inspect active holds](#seller-tools-and-staff-triage-in-059) and check evidence. |
| `/market admin validate` | `playershopguiplus.admin.reload` or `playershopguiplus.playershop.reload` | Preview saved configuration problems and reload or restart scope without applying changes. |
| `/market admin log [filter] [page]` | `playershopguiplus.admin.log` | Structured activity stages, with `transaction <uuid> [page]` detail. [Audit guide](#transaction-audit-032). |
| `/market admin recent [page]` | `playershopguiplus.admin.recent` | Whole-market completed sales, with buyers, sellers and paid totals. |
| `/market sell <price>` | `playershopguiplus.playershop.sell` | Immediately list the exact main-hand stack for this total price. |
| `/market sell` | `playershopguiplus.playershop.sell` | Open the selling wizard when enabled; otherwise show usage. |
| `/market sell <quantity> <price>` | `playershopguiplus.playershop.sell` | Offer an explicit quantity from the main hand, using the configured direct/wizard behavior. |
| `/market <name>` | `playershopguiplus.playershop.player` | Open a locally known player's shop. Use the real username, retaining any Bedrock prefix. |
| `/market admin stats [topic] [period] [page]` | `playershopguiplus.admin.stats` | Current counts/prices, sellers and recorded sales; see [statistics](#market-statistics-010). |
| `/market admin status` | `playershopguiplus.admin.status` | Show runtime mode, saved preference, readiness, build, storage/economy type and listing counts. |
| `/market admin reload` | `playershopguiplus.admin.reload` or `playershopguiplus.playershop.reload` | Reload supported settings, language, categories and sounds. |
| `/market admin disable` | `playershopguiplus.admin.disable` | Pause market access and trading, persisting through restarts. |
| `/market admin enable` | `playershopguiplus.admin.enable` | Save enabled mode and resume when shops/economy are ready. |
| `/market debug status [page]` | `playershopguiplus.debug.status` | Mode, saved preference, runtime versions, loaded counts and scheduled tasks. |
| `/market debug health [page]` | `playershopguiplus.debug.health` | Read-only readiness, database connection and transaction-review checks. |
| `/market debug hooks [page]` | `playershopguiplus.debug.hooks` | Selected providers/listeners plus installed optional plugin versions. |
| `/market debug commands [page]` | `playershopguiplus.debug.commands` | Native command registration, syntax, permissions and routing limits. |
| `/market debug permissions [page]` | `playershopguiplus.debug.permissions` | Declared nodes, configured limit tiers and your effective grants. |
| `/market debug placeholders [page]` | `playershopguiplus.debug.placeholders` | Plugin-local formatting tokens and their supported contexts. |
| `/market debug [help]` | Any debug topic grant | List permitted topics. |
| `/market admin [help]` | Any admin action permission | List only permitted staff actions. |
| `/market reload` or `/market r` | Either reload node above | Compatibility routes to admin reload. |

Examples: `/ah info`, `/ah help`, `/ah sell 500`, `/market sell 16 800`, `/market Steve`, `/market admin status`, `/ah admin disable`, `/ah admin enable`. `start` and `s` alias `sell`; `r` aliases `reload`. Root, admin and debug tab completion filter suggestions by permission.

Help/info are read-only and available to players and console, including before shop/player loading completes or in restricted worlds/game modes. They are case-insensitive; extra arguments show usage. Player help filters gameplay rows by the exact existing permissions; console help shows public guidance, permitted admin actions and an in-game reminder. Command rows suggest text in chat instead of executing sales or reloads. The header opens info and the docs link opens the player guide.

Sell/start/s, admin actions and reload/r are case-insensitive. Admin actions and reload/r work from console or for permitted staff before gameplay gates, including while dormant. Extra arguments show usage. Trading, menus and player lookup require an active market, an in-game player, loaded shop/player data, and an allowed world/game mode unless bypassed. Reserved command names keep their existing command routes. Other single arguments may open a locally known player’s shop; unknown or unsafe matches receive the guidance described below.

Use menus to buy or cancel a listing or claim a return. Buy order cancellation and pickup use the separate `/market request` controls. There are no top-level `buy`, `cancel`, `cancelothers`, `claim` or `player` subcommands. `/market search <material or keyword>` opens material-filtered results; the GUI chat prompt also supports custom item names. `/market recent [sales|purchases] [page]` and its `/ah` alias are the same personal read-only chat command; see [recent sales](#recent-sales-012).

### Consistent menu layout (035)

All 19 menu definitions use a light blue glass-pane outer border, with no filler in the interior. Item names and tooltip lore remain non-italic; styling changes affect presentation copies, never stored or delivered player items. A fixed footer keeps the same action in the same column, rendering controls only when that menu and current page support them:

| Bottom-row column, zero-based | Control |
| --- | --- |
| 0 | Your market, the viewing player's read-only head |
| 1 | Previous page |
| 2 | Refresh |
| 3 | Change item order |
| 4 | Edit name in your shop, Favourite in another shop or Price history at checkout |
| 5 | Shop summary in your shop or Collect all in Unclaimed items |
| 6 | Next page |
| 7 | Back, using an arrow; absent on the main menu |
| 8 | Close, using a barrier |

The standard list menus use six rows and 28 interior content slots. Entries continue on later pages instead of being hidden behind border or footer controls. Custom interior controls can reduce available content space; navigation uses the effective content slots. Category icons are checked and conflicting or out-of-bounds positions are relocated into free content slots, with further entries paginated.

At startup, layout normalization runs in memory and preserves saved `menu.yml` and `categories.yml`. The border colour, footer positions and navigation materials are enforced. Valid, non-conflicting interior control positions, labels, lore and action values are retained; controls on an edge, outside the inventory or colliding with another control are moved to a free interior slot. A small menu can grow within three to six rows to fit its controls. An impossible layout fails with a configuration error instead of silently hiding controls. Review customized layouts after upgrading, then restart normally after any saved menu edits; `/market admin reload` still does not read `menu.yml`.

Each menu's `buttons.playerDetails.enabled` defaults to `true`; an explicit `false` hides that menu's personal head. This applies under `menu.<section>` and the corresponding `notifications.<section>`. Its position is always the bottom-left footer slot, regardless of a saved `slot` value. Every head uses the viewing player's actual server UUID and the existing local skin cache. Other menus show built-in local details only: custom player-detail templates and optional PlaceholderAPI expansion remain limited to the main-menu head.

Generic Back and Close never confirm a purchase, cancel a listing or collect an item. Confirmation and notification screens use their existing return route when going back. Back from the price wizard returns to quantity while preserving its current setup; leaving the wizard clears that unfinished setup. Existing explicit transaction buttons, ownership checks, permissions, cooldowns and session validation remain in force. No new command, permission, dependency, item format or database migration is introduced.

For deployment, preserve the previous jar and saved configuration and perform a clean stop/start. The saved YAML remains usable for a cosmetic rollback. Preserve current market, economy and player data when rolling back a layout. Human-client appearance and real-provider acceptance remain separate from isolated Paper tests. Build 035 introduced this layout.

### Search & Browse menus in build 028

The main menu offers **Browse all items**, **Search & Browse** (spyglass), **Your shop**, **Lists and alerts** and **Unclaimed items**. **Sell held item** appears for sellers when the wizard is enabled. The three-row submenu offers **Search items**, **Search player shops**, **Find held material**, **Browse player shops** (green copper chest) and **Browse categories**. All five search and browse options use `playershopguiplus.playershop`.

Back retains the route and page through shop/category lists, individual shops/categories, search results and buy/cancel confirmations. Refresh and sorting retain that route. Chat item search still accepts custom names; cancelling the prompt returns to the submenu. Material command search remains available through `/market search` and `/ah search`, using only vanilla material suggestions. Closed inventories are not reused: returning creates a fresh checked GUI session. Existing cooldown, movement, permission and stale-session protections apply.

Configuration is in `menu.yml`: `menu.main.buttons.browse` is the spyglass; `menu.searchBrowse` defines the five choices (`searchItems`, `searchShops`, `held`, `shops`, `categories`) and `back`/`close`. Build 035 enforces the light blue perimeter and common footer in memory for these and all other menus, including saved configurations. Earlier build 029 required setting `fill.item.material` to `LIGHT_BLUE_STAINED_GLASS_PANE` in those two saved sections. Back up custom files before editing and restart cleanly. The default main layout uses five rows with `items`, `browse`, `sellHeld`, `own`, `tools` and `unclaimed` at zero-based slots 11, 15, 22, 29, 31 and 33. Close is at 44. The submenu uses slots 10, 12, 13, 14 and 16, with Back at 25 and Close at 26. `%number%` in its shops button counts shops with active listings; its categories button counts categories. Labels on list-page back buttons are rendered as **Back** to avoid an incorrect old “main menu” label.

For a saved menu without `menu.main.buttons.browse`, startup supplies the new main layout in memory, preserving the configured item definitions on the three surviving actions. It also supplies a missing `menu.searchBrowse` section. This does not write or erase the saved YAML. Review custom layouts before deployment. To save the new layout explicitly, back up `menu.yml`, merge the packaged `menu.main` and `menu.searchBrowse` sections while retaining intended customizations, and restart cleanly. `/market admin reload` does not reload `menu.yml`.

For a visual rollback, preserve current market, economy and player data. Never downgrade with outstanding order liabilities, pickups or transaction holds.

### GUI safety in build 017

Menus bind once to an exact player/data/view/request/world/market session. Admission and next-tick execution recheck that session and permissions. Fixed 200ms monotonic click/open cooldowns survive menu changes during a login; only one action/open can be pending. Extra inputs are silent. Open admission happens before scanning/rendering, and cancelled/replaced opens cannot activate. Rendering and player/inventory operations now run on the server thread. Database/name-cache I/O retains its existing background workers.

Ordinary left/right clicks operate buttons. `clickActions` still maps listing gestures, restricted to left/right/shift-left/shift-right/middle; other configured types cannot bypass the allowlist. Creative events never activate buttons. Click/drag handlers cancel movement throughout top and bottom inventories, including events already cancelled elsewhere; a previously cancelled click never triggers an action. Inventory move/pickup, player drop and offhand events are protected too. Close/open replacement, quit/kick/reconnect, death, world/game-mode change, reload, dormancy and shutdown invalidate sessions. Auto-refresh skips pending actions. Old close events cannot clear a newer menu.

Purchase confirmation rejects a changed item/quantity/price. Cancellation rechecks listing membership, expiry, owner and staff permission. Claims require an authoritative expired/cancelled item owned by the player and use actual component stack limits. Unexpected leftovers restore the inventory and retain the listing. Build 036 makes uncertain partial-delivery holds durable across restart for reconciliation. Wizard confirmation now uses the guarded command-sale path and exact original hand slot/stack, including confirmed fee compensation. Build 036 rejects any enabled deferred-refund flag at startup/reload.

The original 017 hardening added no settings, permissions, placeholders, dependencies or schema/item migration. Build 036 adds its separate journal and optional guard as described above. Build 028 implements the main Search & Browse cleanup; build 035 applies the common visual layout to every menu. Reconcile uncertain outcomes before retry. Build 036 persists review holds across restarts; economy, player files and SQLite still have no shared atomic commit. The private `docs/GUI-HARDENING.md` and 017 change record document test scope and remaining two-client/provider/crash checks. Use the isolated `buy-smoke.py --case gui` suite after building the probes; never install probe jars on gameplay servers.

### Unknown-command guidance (034)

An unknown root command gives a short no-match message and a clickable `/market help` suggestion. If there is a close match among the sender’s accessible commands, it also suggests that fixed command. Matching allows a single edit or adjacent-letter transposition; it does not guess from player-controlled item names. The suggested text omits the original arguments and uses a chat suggestion, never automatic dispatch. `/ah` runs the same guidance as `/market`.

A single full player name still uses `playershopguiplus.playershop.player` and the normal trading/menu gates. A safe exact local match wins before typo guidance, ignoring case and retaining Java/Bedrock punctuation such as dot and underscore. Partial names and wildcard matching are not accepted, ambiguous records fail closed, and no online identity lookup is performed. Extra unknown arguments are rejected instead of opening the shop for the first word and ignoring the rest.

Unknown admin actions and debug topics point to the corresponding help and may suggest a permitted nearby action/topic. Suggestions and scoped help respect existing permissions. Known commands still give their normal permission-denied or usage response; this feature introduces no new command, permission, dependency, configuration switch or data migration.

Guidance that does not need player lookup is also available from console and before gameplay gates. A plausible full username supplied by a player with lookup permission still requires an active market, loaded data and an allowed world/game mode. One local shop lookup may be pending per loaded player; further attempts get a busy response. Results are discarded when the relevant command, menu, login session, world, game mode, permissions or market generation changes while the lookup runs. Storage work runs asynchronously.

Startup adds `MSG.COMMAND.UNKNOWN`, `MSG.COMMAND.OR.SHOP.UNKNOWN`, `MSG.SHOP.LOOKUP.BUSY` and `MSG.SHOP.LOOKUP.FAILED` to `lang.yml` when missing, preserving customized values. Failed or ambiguous local verification gives a retry/staff-help response and does not open a guessed shop.

Examples: `/market hepl` can suggest `/market help`; `/ah admin sttaus` can suggest `/market admin status` to staff who may view status; `/market debug heath` can suggest `/market debug health` to staff with that topic grant. A locally known player named `hepl` still opens through the player lookup route.

### Help and info text

The `GUIDE` section in `lang.yml` contains `INTRO`, `HELP`, `INFO`, `BROWSE`, `SELL`, `WIZARD`, `QUANTITY`, `PLAYER`, `RELOAD`, `ALIAS`, and `CONSOLE`. Build 007 also adds `GUIDE.ADMIN.STATUS`, `GUIDE.ADMIN.ENABLE`, `GUIDE.ADMIN.DISABLE`, `MSG.MARKET.PAUSED` and the `MSG.ADMIN.*` operation messages. Build 008 adds `GUIDE.DEBUG` and `MSG.DEBUG.CHECKING`; diagnostic row content is fixed English; build 009 makes its layout and pagination MiniMessage templates. Missing defaults are added during startup without replacing customized values. For example, merge this key into the existing section:

```yaml
GUIDE:
  INTRO: "Buy from other players or offer your own items for sale on 1MoreBlock.com."
```

The palette, header/field layout, command suggestions, and docs URL are defined by the plugin. The style follows the 1MB feature plugins using Paper Adventure directly; 1MB Library is not a runtime dependency. Keep the docs link at the published player-guide route, `/player-guides/other-server-features/player-shop-gui-plus/`.

### Selling behavior

`/market sell 500` and `/ah sell 500` list the entire current main-hand stack for **$500 total**, immediately. Matching items in other slots and the offhand are not included. This form bypasses the wizard while retaining permissions, item restrictions, quantity/price bounds, listing capacity, and fees.

| Configuration | `sell <price>` | `sell` without values | `sell <quantity> <price>` |
| --- | --- | --- | --- |
| `enableStartGui: true`, `enableSmartStartGui: true` | Direct whole-stack listing | Wizard | Direct listing |
| `enableStartGui: true`, `enableSmartStartGui: false` | Direct whole-stack listing | Wizard | Wizard |
| `enableStartGui: false` | Direct whole-stack listing | Usage, no listing | Direct listing |

A single number means price regardless of `commandSell.requireQuantity` or `commandSell.requirePrice`. `defaultSettings` may initialize the wizard; omitted values no longer silently list an item at a default price. The explicit form `/market sell 16 800` means 16 items for 800 total.

Enter positive finite decimal prices such as `12.50`, without currency symbols, grouping separators, or abbreviated suffixes. Invalid prices, extra arguments, and invalid quantities are rejected. A whole stack outside configured bounds is rejected rather than reduced. Menu/display formatting does not change command input syntax.

### Older live build 001

The older native root is `/playershop`, with `/pshop`, `/playershops`, and `/pshops` as aliases. Its commands are `/playershop`, `/playershop sell [quantity] [price]`, `/playershop <name>`, and `/playershop reload`, with the same permission nodes shown above. All are player-only. It has no native help/info or `/market`/`/ah` registration.

Its sell syntax is quantity-first. With smart selling GUI enabled, omitted arguments open the GUI; with the GUI disabled, the `commandSell.requireQuantity`, `commandSell.requirePrice`, and `defaultSettings` settings determine omitted arguments. A live CMI `/ah sell <price>` shortcut can supply the quantity itself and therefore behave differently from the native command. Do not carry that quantity-inserting alias over to native `/ah` without reviewing it.

## Permissions

| Permission | Purpose |
| --- | --- |
| `playershopguiplus.playershop` | Browse, use private lists and reports, request items, collect deliveries and returns, and view personal holds. Inherits recent history. Default op. |
| `playershopguiplus.recent` | View only your own sales/purchases including counterparties; default op, inherited by market access and wildcard. Explicit denial wins. |
| `playershopguiplus.playershop.sell` | Create listings and view personal holds. Supplying orders and relisting expired offers also require base market access. |
| `playershopguiplus.playershop.player` | Opens another player's shop by name. |
| `playershopguiplus.playershop.reload` | Legacy grant for admin validation and reload, including `reload` and `r`. |
| `playershopguiplus.debug` | Grants all six read-only diagnostic topics; default op. |
| `playershopguiplus.debug.status` | Mode, saved preference, runtime versions, loaded counts and scheduled tasks. Default op. |
| `playershopguiplus.debug.health` | Read-only readiness, database connection and transaction-review checks. Default op. |
| `playershopguiplus.debug.hooks` | Selected providers/listeners plus installed optional plugin versions. Default op. |
| `playershopguiplus.debug.commands` | Native command registration, syntax, permissions and routing limits. Default op. |
| `playershopguiplus.debug.permissions` | Declared nodes, configured limit tiers and your effective grants. Default op. |
| `playershopguiplus.debug.placeholders` | Plugin-local formatting tokens and their supported contexts. Default op. |
| `playershopguiplus.admin` | Grants all seven admin permission nodes, covering nine actions. Default op. |
| `playershopguiplus.admin.log` | Read transaction audit records and inspect holds. Default op, included in the admin umbrella. |
| `playershopguiplus.admin.stats` | Read paginated current-market and seller/sales statistics; default op. |
| `playershopguiplus.admin.recent` | View all market sales; default op, included in the admin umbrella. |
| `playershopguiplus.admin.status` | Read status; default op. |
| `playershopguiplus.admin.reload` | Validate saved configuration and reload supported settings. Default op. |
| `playershopguiplus.admin.disable` | Persistently pause the market; default op. |
| `playershopguiplus.admin.enable` | Persistently enable the market; default op. |
| `playershopguiplus.bypassgamemode` | Bypasses configured game-mode restrictions. |
| `playershopguiplus.bypassworld` | Bypasses configured world restrictions. |
| `playershopguiplus.editshopname` | Enables the GUI shop-name editing flow. |
| `playershopguiplus.cancelothers` | Enables the configured GUI action to cancel another player's listing. |
| `playershopguiplus.tax.exempt` | Exempts the player from listing tax and associated refund eligibility. |
| `playershopguiplus.tax.refund` | Legacy node. Deferred refunds remain disabled, including for listings with verified fees. |
| `playershopguiplus.limit.<name>` | Selects the retained-listing limit from `limits`, including active, cancelled, and expired entries. |
| `playershopguiplus.unclaimedlimit.<name>` | Selects a cancelled/expired-item limit from `unclaimedLimits`. |
| `playershopguiplus.*` | Grants recent history, the admin and debug umbrellas plus the descriptor's inherited reload, sell, player-shop browsing, bypass, edit-name, cancel-others, and tax-exemption children. |

There are no separate buying, claiming, search or ordinary self-cancellation permission nodes. Direct material search checks the base `playershopguiplus.playershop` grant. Help and info are public.

The wildcard's declared children do not include main-menu access, refund permission, or dynamic limits. Grant required nodes explicitly. Configured limit tiers are sorted by numeric value descending, and the first granted tier wins; the `default` value is the fallback. Limits count listing entries, not individual items within a stack. Restrict bypass and cancellation permissions to the intended staff roles.

The bundled tiers are `limits.default: 10`, `limits.donator: 50`, `unclaimedLimits.default: 20`, and `unclaimedLimits.donator: 40`. Their concrete nodes are `playershopguiplus.limit.default`, `playershopguiplus.limit.donator`, `playershopguiplus.unclaimedlimit.default`, and `playershopguiplus.unclaimedlimit.donator`. Keep the `default` entries when customizing tiers.

The base-menu node, recent node, eight admin nodes (umbrella plus seven child nodes) and seven debug nodes explicitly default to operators. Debug and admin are separate umbrellas; explicit child denials are respected. Debug grants do not add trading or administration access. Inherited nodes retain their previous unspecified defaults. Configure grants deliberately and check effective permissions with the installed permission manager. A normal player who should browse and sell needs the base menu node and sell node; player-name lookup is a separate grant. Do not grant the staff wildcard as a substitute. For a LuckPerms user-specific change, use the player's verified server UUID, including Bedrock identities; group grants target the intended group ID.

## Collect all unclaimed items (030)

The **Collect all** hopper collects the viewing player's cancelled/expired listings across every page, using their chosen ordering. It collects whole listings, skips those that do not fit, respects custom stack limits and leaves armor/offhand untouched. Item metadata and container contents remain intact. The existing `playershopguiplus.playershop` permission applies; no command or permission is added.

`menu.unclaimed.buttons.collectAll` uses a HOPPER with non-italic pastel name/lore. From build 035 it occupies bottom-row column 5, zero-based slot 50 in the standard six-row menu. A saved menu without this section receives the button in memory; existing saved slot values are normalized to the common footer without rewriting YAML. Restart after changing menu.yml. `MSG.CLAIM.ALL.*` language keys support MiniMessage; the DONE message exposes `%quantity%`, `%listings%` and `%remaining%`.

030 adds `one_mb_claim_batches` inside the existing `database.db`. Original shop/player rows and item encoding remain compatible. The new table retains full selected item payloads, a transaction UUID and before/after inventory evidence. SQL/encoding run on the database worker; inventory mutation runs on the main thread. The owner's changes are locked during collection, and queued shop saves use snapshots. Repeated/stale GUI clicks cannot replay a reserved batch.

A SQLite transaction removes selected listings into RESERVED escrow before delivery. After revalidation, a durable DELIVERING marker precedes the inventory update; FINALIZED acknowledges completion. Changed inventory/session, quit, revoked access, reload or dormancy before delivery return items atomically as RETURNED. Startup safely returns RESERVED records. It never replays DELIVERING records: ambiguous items remain held for reconciliation, with a logged batch/owner UUID and a count in `/market debug health`. Reload does not clear these guards. Failed journal recovery leaves the market unavailable.

SQLite and Minecraft inventory are separate persistence systems. A crash after FINALIZED but before player data saves may require recovery from the retained receipt. This is not a claim of crash-atomic delivery or certification of other plugins' inventory behavior. Build 036 adds a separate durable journal for individual claims and financial transactions. Both journal types still have the cross-store persistence limits described above.

For recovery, pause the market and preserve consistent market, economy, player-data, jar and log evidence. Use the private repository's read-only `scripts/claim-audit.py <database-backup>` to list unresolved batches, or add `--batch <uuid> --export <new-private-json>` for full evidence. Compare original/expected inventory, current player data and subsequent activity. Do not reset a batch to RESERVED or replay it without establishing the delivered quantity. Resolve a verified completed delivery as FINALIZED, or atomically return only verified undelivered items and record RETURNED through a reviewed repair. There is no automatic staff replay button. Restart after repair and verify totals before reopening.

Keep receipts and exports private and include the whole database in backups. Build 036 compacts safely RETURNED bulk-claim payloads; empty no-effect FAILED and RETURNED receipts older than seven days may be pruned during admission. Successful and unresolved evidence remains retained. Journal payload/admission budgets do not authorize deleting unresolved holds. Before downgrading to 029 or earlier, resolve all pending escrow or restore a coordinated rollback pair while accounting for later gameplay; older jars ignore this journal. Never roll back only shop data while leaving newer player inventories in place.

macOS Paper tests cover capacity, whole-listing skips, repeat/stale clicks, changed sessions/permissions/inventory, SQL failures, exact custom/container items, and forced JVM crashes before and during delivery. Player/inventory boundaries are synthetic; human-client and actual-provider acceptance remain separate. These test records do not establish a new deployment.

## Unclaimed-items tooltip (026)

The main-menu ender chest explains that unlisted items from cancelled or expired listings are ready to collect. Its count remains the viewer's cancelled/expired listing entries, not the sum of stack quantities. Players open it and select entries to return items to their inventory. This wording does not change retention, limits, permissions or item storage. Build 030 separately adds the Collect all hopper described above. Menu text remains non-italic.

For an existing installation, back up `plugins/PlayerShopGUIPlus/menu.yml` and change only `menu.main.buttons.unclaimed.item.lore` to:

```yaml
- "&7Unlisted items from cancelled"
- "&7or expired listings."
- ""
- "&7Ready to collect: &f%number%"
- "&7Open, then select items to"
- "&7return to your inventory."
```

Keep the existing button name, icon, slot and other menu settings. A jar upgrade preserves saved menus; apply this change deliberately and restart cleanly, since `/market admin reload` does not read `menu.yml`. The local test menu has this wording. Restore the previous lore and restart to undo the cosmetic change.

## Category refresh (025)

There are 15 categories. Existing category IDs 1–13 and their labels remain. Build 035 retains valid content slots and repairs conflicting or out-of-bounds icon positions in memory. ID 14, **Storage & Containers**, uses a waxed oxidized copper chest at zero-based slot 24 (the old gap); ID 15, **Collectibles**, uses a decorated pot at slot 31. Storage includes all coloured bundles and shulker boxes, normal/copper chests, barrels, shelves and bookshelves. Collectibles includes discs/fragments, pottery, armour trims, banner patterns, decorative heads, horns and selected rare finds. Chest boats/minecarts stay in Transportation; netherite upgrade templates stay in Materials. Enchanted books stay in Miscellaneous; a separate book category is deferred.

The bundled defaults retained from 052 explicitly list 1,673 of the 1,685 item materials on Paper 26.4.1. The 28 additions cover building blocks, decoration, combat, a spawn egg and a music disc. Other remains a catch-all for unmatched items, including 12 deliberately unlisted operator/technical materials. New Paper materials require another review. They are not assigned automatically. Broad categories match the underlying material, so renamed/custom items usually follow their vanilla material. Exact custom matching rules can still send a variant to Other. The inherited explicit APPLE metadata rule is retained.

The category-entry option `matchMaterialOnly: true` groups all variants of that material, ignoring the comparison flags for that entry only. Its default is false, retaining existing matching semantics. The refreshed player-head, potion, spawner and goat-horn entries enable it so textured heads, actual potion variants and configured spawners appear. A goat-horn entry still needs valid `musicInstrument` metadata when loaded, such as `minecraft:ponder_goat_horn`. Do not enable material-only matching for a category intended to distinguish specific provider items or metadata. Purchase comparison, item contents, ownership and payment validation are unchanged; no remote profile lookup is added.

A jar upgrade preserves existing `categories.yml`. Back it up and merge the packaged categories deliberately, retaining custom entries, provider IDs, comparisons, labels and slots. Do not delete the file or replace unrelated menu/configuration files to get new defaults. Adopt this option only with 025 or newer. Install the jar with a clean restart; later category-only edits can use `/market admin reload`, then reopen the menu. The 1MB test clone has the reviewed refreshed lists. On 7 October 2026, the reviewed saved category file was also installed on live build 037, backed up and reloaded successfully. Roll back the jar and its previous category file together; no market database migration is needed. New views filter existing listings without rewriting them.

## Local shop-owner skin cache (024)

Shop heads remember locally observed skin textures across restarts. A complete connected-player profile refreshes its UUID's cached skin. When a shop head has no saved texture, the market can reuse a valid entry from CMI's already-loaded UUID skin map. A player who has never supplied a local skin can still appear as a generic head; the cache gradually fills as players return. Reopen a menu after learning a skin. Cached skins can remain old until a newer complete player profile is observed.

Build 038 observes the viewing player’s already-present profile before rendering and selects viewer buttons by UUID. It passed isolated UUID/URL/model assertions, but Floris’s live Java-client check still showed generic first-menu heads. Those tests did not establish the full visible recovery.

Since build 039 the market preserves the observed texture property’s literal value and signature in the existing 500-entry head cache. Vanilla Minecraft 26.3 includes that property and UUID in its skin-cache key. Rebuilding it from only the URL/model creates a different cache entry even for the same skin. Unchanged properties reuse the template. Changed properties replace it. The persisted UUID/name/URL/model/time records and CMI fallback remain unchanged, with no raw profile or signature written to disk. No new fetch, setting or schema migration is added.

Packet checks on Paper 26.4.1 validate the profile sent to the client. A graphical client is still needed for first-menu visual acceptance. Earlier tests of vanilla client classes covered 14 cache-key and nine rendering-cache cases. The client’s SkinManager lookup cache expired entries after 15 seconds without access. Even with the original properties, asynchronous lookups can still show a temporary default. Missing local textures continue using the existing generic fallback.

```yaml
playerSkins:
  cmiCache: true
```

This defaults to `true`, including when absent. Set it to `false` and use `/market admin reload` to stop new CMI imports; already saved skins remain usable. Ordinary local profile observations continue. This setting is separate from `playerNames.cmiFallback`. CMI and CMILib remain optional for these presentation features; no extra API jar, command, permission or placeholder is required.

The bridge reads only `getSkinManager().skinCacheByUUID.get(uuid)` after CMI is ready. It validates the entry UUID, any payload `profileId`, bounded texture data, Minecraft texture URL and skin model. It does not resolve identities from the skin's name, use CMI's broader `getSkin(...)` helper, read CMI files, or request an online profile. Missing/rejected entries have a five-minute cooldown with up to 4,096 remembered misses. Observed skins take precedence. CMI's own cache maintenance and normal client texture downloads remain independent.

The private `plugins/PlayerShopGUIPlus/player-skins.db` stores up to 10,000 UUID/name/URL/model/time records. It is a separate cosmetic SQLite cache, not market item or economy storage. Native head templates remain capped at 500; returned items are clones. Disk work stays on a dedicated background worker with a 512-write bound; startup publishes at most 100 records or two milliseconds per tick. Paper head construction and CMI map access stay on the server thread. No remote skin queue or bulk lookup is used.

`/market debug hooks [page]` reports skin load state, counts, persistence, CMI reuse and the disabled remote-lookup policy, without player records. Corrupt/unavailable/unsupported caches and failed writes retain the file, log a warning and leave in-memory rendering available. Repair the underlying problem while stopped and restart; newly learned skins may not persist after a warning or a crash before commit. Include the cache and any SQLite sidecars in stopped-server plugin backups. Build 023 ignores the added cache, so a cosmetic jar rollback can keep current market data; never restore old trades just to roll back heads.

Isolated Paper 26.4.1 checks exercise the loaded maps in CMI 9.8.12.3 and CMILib 1.6.1.6 with synthetic profiles. They cover malformed or conflicting entries, disabled reuse, missing-entry cooldowns and restart with CMI removed. Separate tests cover observed skin changes, clone isolation, persistence and a corrupt cache. Connected-client visual acceptance remains open.

## Browse-shops copper chest (023)

The **Browse shops** button uses `WAXED_OXIDIZED_COPPER_CHEST`, the green copper chest, while keeping its label, lore, slot and action. Existing menu files are preserved: back up `plugins/PlayerShopGUIPlus/menu.yml`, set `menu.searchBrowse.buttons.shops.item.material` to `WAXED_OXIDIZED_COPPER_CHEST` (the pre-028 path was `menu.main.buttons.shops.item.material`), then restart the server cleanly. New installations receive the packaged default. Restore the previous material and restart to undo it. There is no market-data migration.

Correction to earlier menu-update guidance: `/market admin reload` applies supported config/language/category changes but does not load `menu.yml`. Both the arrow and copper-chest changes require a clean restart when editing an existing menu.

## Back-navigation arrows (022)

Build 022 defaults all nine back-navigation buttons to `ARROW`, keeping their labels, positions and destinations. **Return to main menu**, **Return to shops** and **Return to categories** use the same navigation symbol. The earlier proposed nether-star back icon is superseded. Build 035 completes the shared border, player-head, Back and Close layout across all menus.

Build 035 normalizes Back to an arrow in the common footer, without rewriting `plugins/PlayerShopGUIPlus/menu.yml`. The upgrade to 022 required setting `menu.<section>.buttons.back.item.material` to `ARROW` for `shops`, `items`, `categories`, `own`, `shop`, `category`, `searchShops`, `searchItems` and `unclaimed`. Keep backups of intended custom text and settings. Restart cleanly after menu edits; `/market admin reload` does not read `menu.yml`. No market/player-data migration is needed.

## Item ordering and player preferences (021)

Item listing menus default to newest first. The top-left listing is the one with the latest creation timestamp; different expiry durations and no-expiry listings cannot change that meaning. Left-click **Change Item Order** to switch between oldest and newest while sorting by time. Right-click on active listings to cycle through unit price ascending, unit price descending, earliest expiry and saved time order. Left-clicking a temporary sort returns to the saved order. Unclaimed items and Collect all use the saved time preference. This does not change the shop-list ordering or what `/ah` opens.

Paper stores the choice in the player's persistent data under `playershopguiplus:item_order_oldest_first`: byte `1` means oldest first, `0` newest first. Missing, wrong-type or other values default to newest. A valid click records either explicit choice; merely opening a menu does not write a default. Paper saves it through its normal player-data lifecycle, retaining it across reconnects and clean restarts. This is per authoritative player UUID and works independently of names and Java/Bedrock prefixes. It is not an immediate forced disk flush or a guarantee against losing the latest unsaved choice after a crash.

Back up/copy Paper's player data when moving the server. Copying only the market plugin folder does not carry these preferences. Check the primary world's player storage layout on the server being backed up. No market database, saved item, ownership, quantity, price or economy migration occurs. Changing the time order updates only its namespaced preference key and preserves foreign player PDC and item metadata. No new permission, config or language key is added. Older jars ignore the preference. Returning to 021 can restore it from retained player data.

## Direct material search (020)

`/market search <material or keyword>` and `/ah search` use the existing base market permission. No new permission node is needed. `/ah search blue` matches `blue` anywhere in canonical vanilla item IDs; `/ah search blue_wool` matches exactly that material. Full IDs take precedence over keyword matching, so `stone` does not include cobblestone or redstone. `minecraft:` is optional and input is case-insensitive. Spaces are not accepted; use underscores and Tab.

Suggestions come only from the running Paper API's non-legacy, non-air `minecraft` item materials, never listing names, lore, usernames or shop names. They are sorted and capped at 100; narrow the keyword for more specific choices. Completion returns an empty list for invalid/unauthorized input instead of falling back to player-name suggestions. Execution accepts one 1–64 character keyword of letters, digits or underscores, plus optional `minecraft:`. Other namespaces, tags/markup, separators, extra arguments and oversized values are rejected. These inputs are not evaluated as SQL, regex, placeholders or commands.

Valid material searches with no active listings open an empty refreshable menu; unknown keywords show guidance. Paging, sorting and refresh retain the material set and query current `IN_PROGRESS` listings. Normal expiry processing and action-time transaction checks still govern availability. The existing GUI chat search remains unchanged and can find `magic box` on a renamed stick; a stick does not become blue wool by changing its display name.

Command execution uses the existing active/loaded/world/game-mode checks. Menu admission and its 200ms cooldown run before listing scans, and publication repeats permission, connection and session checks. Accepted material search ends an existing market chat prompt and flushes queued chat once; rejected input leaves it alone. `search` is now reserved as a command root argument, so use GUI shop search for a player named `search`. Existing confirmation Back navigation is unchanged.

New language keys: `GUIDE.SEARCH`, `MSG.MATERIALSEARCH.UNKNOWN`, `MSG.MATERIALSEARCH.EMPTY`. They support the existing MiniMessage styling and add no replacement tokens. Existing custom language/menu files are retained. Help and paginated debug command/permission references include the new behavior. No storage, item payload, economy, dependency or permission migration. Reverting to 019 removes the direct command but retains GUI chat search and current data; use a clean jar swap with consistent current market/economy/inventory state.

## Non-italic menu tooltips (019)

All market GUI item titles and lore explicitly disable italics, including inherited client defaults and explicit italic segments in menu previews. This covers configured buttons, player/provider item names and lore, listing pages, and buy/cancel/sell confirmations after quantity or price updates. Colours, bold text and other metadata remain. No configuration rewrite or permission change is required. Italic codes in GUI text cannot override this presentation rule. Chat keeps its existing MiniMessage handling.

The renderer changes detached menu copies only: stored, held, purchased and reclaimed player items retain their complete original metadata, including intentional formatting from another plugin. Newly created internal spawner labels also use non-italic text. Existing spawners are not rewritten. Build 019 changes no market or history schema. Rolling back to 018 restores its tooltip formatting; keep current databases and inventories together rather than restoring only an older market database. Real-client visual acceptance remains separate from the automated Paper component/event checks.

## MiniMessage and pastel chat (009)

`lang.yml` supports MiniMessage for in-game messages, help/info, staff administration and diagnostics. Chat uses Paper's native Adventure components, preserving RGB colours, gradients, decorations, configured hover text and click actions. No extra plugin or bundled Adventure library is required. Native `/market` and `/ah` have identical styling and behavior.

### Palette

These names match the colours used by `1MB-Library`'s shared `MessageStyle`:

| Tag | Hex | Purpose |
| --- | --- | --- |
| `<body>` | `#e8d8a8` | Warm cream body text |
| `<muted>` | `#7d8790` | Quiet punctuation and separators |
| `<label>` | `#e3c7ff` | Lilac labels and market name |
| `<title>` | `#ffc8dd` | Soft pink headings |
| `<accent>` | `#bde0fe` | Pastel-blue commands and links |
| `<success>` | `#caffbf` | Soft green confirmation |
| `<warning>` | `#ffb454` | Amber warning emphasis |
| `<error>` | `#ff9e9e` | Soft red error emphasis |

Tags can close normally, for example `<accent>text</accent>`. Standard MiniMessage tags also work: `<#cba6f7>`, `<bold>`, `<italic>`, `<gradient:#ffc8dd:#bde0fe>`, `<newline>`, `<hover:show_text:'...'>` and `<click:open_url:'https://...'>`. The palette aliases are formatting tags, not new player-data placeholders or PlaceholderAPI expansions.

### Configuration examples

Merge these keys into the existing sections of `plugins/PlayerShopGUIPlus/lang.yml`; do not create duplicate YAML sections:

```yaml
PREFIX: '<muted>[<label>Market</label>]</muted> <body>'

GUIDE:
  INTRO: '<body>Buy from other players and offer your own items on <accent>1MoreBlock.com</accent>.'

MSG:
  NOACCESS: '<error>You do not have access to this command.</error>'
  ADMIN:
    ENABLED: '<success>Market enabled.</success> <body>Players can trade again when the market is ready.'
  PLAYERSHOP:
    SELL:
      CREATED: '<success>Listed</success> <accent>%quantity% x %item%</accent> <body>for <accent>%price%</accent> total.'

STYLE:
  HEADER: '<muted>[<label>Market</label>]</muted> <title>%title%</title>'
  DETAIL: '  <label>%label%:</label> <body>%value%</body>'
  COMMAND: '<accent>%command%</accent>'
  BULLET: '<muted>-</muted> %value%'
  PAGE: '<body>Page %page%/%pages%</body>'
  PREVIOUS: '<accent>  [Previous]</accent>'
  NEXT: '<accent>  [Next]</accent>'
```

Apply edits with `/market admin reload` (or `/ah admin reload`). The existing reload permission and failure behavior apply. It briefly closes market sessions and preserves the saved enabled/dormant preference. Commands, permissions and the server's existing trading checks are unchanged. The language defaults are saved at startup; reload prepares missing/default values in memory using the existing administration workflow.

`STYLE.HEADER`, `DETAIL`, `COMMAND` and `BULLET` style help/info/admin/debug layouts. The last three keys style diagnostic page numbers and navigation labels. Built-in command, docs, hover and Previous/Next actions remain attached. Diagnostic row labels/content remain fixed English; their surrounding layout is configurable. `GUIDE.*`, `MSG.*`, `TAX.*` and chat fallbacks from `NOTIFICATION.*` accept MiniMessage.

### Placeholders and safe data

Existing `%quantity%`, `%item%`, `%price%`, `%owner%` and other documented tokens retain their existing contexts. Layout tokens are `%title%` in HEADER, `%label%` and `%value%` in DETAIL, `%command%` in COMMAND, `%value%` in BULLET and `%page%`/`%pages%` in PAGE. No token is automatically valid in every message.

Runtime values become self-contained Adventure components while the trusted template is parsed. A player's item/shop name containing `<red>` or a click tag displays that text literally; it cannot introduce formatting, new click actions or a second round of placeholder expansion. Legacy section colours already present in item/currency presentation are preserved without parsing MiniMessage in those values. Gradients in the trusted template can include inserted values.

Tokens are expanded in the message body, not inside MiniMessage tag arguments such as URL, command or hover arguments. Keep those arguments static. For example, `%player%` inside `<click:run_command:'/something %player%'>` remains literal; this feature is not a configurable command dispatcher. Static hover text can use nested MiniMessage. Use MiniMessage syntax inside tag arguments rather than legacy section codes.

Ordinary player chat and chat deferred during a market search retain their existing handling. They are never passed through this MiniMessage renderer. Menu/item configuration outside `lang.yml` keeps its existing legacy formatter; this is not a migration of custom item data or `menu.yml`. Language text used by the legacy GUI title/lore APIs receives legacy RGB strings; click/hover interactions have no effect there.

### Existing configuration and fallback

Customized language values are retained, including `&a`, `§a`, bare `#RRGGBB`, `&#RRGGBB`, `§#RRGGBB` and repeated `&x`/`§x` RGB forms. Legacy colour codes reset legacy decorations; `&r` resets to the chat's default style. Legacy codes can be mixed with MiniMessage in normal template text. Existing `\n` and MiniMessage `<newline>` both create line breaks. Escape a literal MiniMessage tag with a backslash, such as `\<red>`.

Only exact matches for stock defaults are modernized automatically: the vendor prefix becomes the 1MB Market prefix, stock grey/white text uses `<body>`, stock green/red text uses `<success>`/`<error>`, and stock bold uses `<bold>`. Text and placeholder meanings stay the same. Missing STYLE keys are added. A custom prefix is not overwritten; use the example above to opt into the full 1MB appearance. Backups retain the previous language file for rollback to a pre-MiniMessage jar.

MiniMessage's lenient parser leaves invalid/unknown tags as text. If parsing raises a runtime exception, the renderer sends a literal component fallback with safe substitutions so a cosmetic error does not abort a transaction or recovery response. Static template caching is bounded to 512 entries; messages containing runtime values are not cached.

See the official [MiniMessage format](https://docs.papermc.io/adventure/minimessage/format/). The pinned Paper 26.4.1 API supplies Adventure 5.2.0. No additional MiniMessage plugin or 1MB-library dependency is required.

## Placeholders

These are plugin-local message and menu replacements, not PlaceholderAPI expansion identifiers. This source registers no PlaceholderAPI expansion. Tokens are case-sensitive and work only in the relevant formatting context. Build 033 optionally consumes selected external tokens only in the [player-details head](#player-details-and-placeholderapi-033); installing PlaceholderAPI alone does not enable expansion. Other templates retain their local scopes.

| Context | Supported tokens |
| --- | --- |
| Shop-card lore | `%id%`, `%name%`, `%owner%`, `%items%` (active listing count) |
| Category-card lore | `%name%`, `%items%` |
| Listing text, sale log, and expiry notification | `%owner%`, `%start%`, `%end%`, `%quantity%`, `%item%`, `%price%`, `%duration%`, `%timeleft%`, `%taxamount%` |
| Active listing lore | `%unitprice%` (price per item) and `%action%` (click hint) |
| Buying item lore | `%currentprice%` (price of the selected purchase quantity) |
| `SHOPITEM.BUY.QUOTE` | `%quantity%` and `%currentprice%` |
| `SHOPITEM.SELL.QUOTE` and `SHOPITEM.SELL.RELIST.QUOTE` | `%quantity%` and `%price%` |
| `SHOPITEM.SELL.NEXT`, `SHOPITEM.SELL.FEE`, `SHOPITEM.SELL.DURATION` | `%quantity%`, `%fee%` and `%duration%`, respectively |
| Main-menu buttons | `%number%` (the corresponding shop, active listing, category, own active listing, or unclaimed count) |
| Item-order button | `%order%` (localized sort order) |
| Bought transaction log | `%buyer%`, `%owner%`, `%quantity%`, `%item%`, `%price%` |
| Cancelled transaction log | `%player%` (acting player), `%owner%`, `%quantity%`, `%item%`, `%price%` |
| New shop name | `%player%` |
| Selling preview | `%quantity%`, `%price%` |
| Buy/cancel menu title | `%name%` (item name) |
| Shop/category menu title | `%name%` (shop/category name) |
| Individual language messages | `%usage%`, `%gamemode%`, `%world%`, `%limit%`, `%setting%`, `%value%`, `%amount%`, `%tax%`, `%cancel%`, `%name%`, `%player%`, plus item, quantity, owner, and price where that message supplies them |

`%price%` is the current listing total; `%currentprice%` is the selected purchase quantity's cost. Use the latter for the buy menu's selected-price display. `%taxamount%` is not a durable fee receipt; use the economy records for reconciliation.

Keep substitutions within the supplied message's context when editing `lang.yml`. For example, `%cancel%` belongs to chat-input prompts; `%buyer%` belongs to the bought log format. The inherited `log.messageFormats.expired` setting is not emitted by the current expiry method.

The inherited `TIME.LESSTHAN` message contains `%time%`, but no active renderer uses that message or replaces its token. It is not a supported general placeholder. Shop/category lore tokens likewise do not automatically work in item display names or arbitrary titles.

## Requirements and integrations

| Requirement | Operational meaning |
| --- | --- |
| Paper 26.4.1 | Minimum and tested target for 070. Check every later Paper build before deployment. |
| Java 25 | Compile toolchain and target bytecode. The maintained local Paper test server runs Java 27. |
| Vault | Required server plugin, including when another economy type is configured. |
| Economy service | `economy.type: VAULT` requires a registered Vault economy provider. Purchases, funded orders and nonzero listing fees require confirmed transaction support from the Vault adapter. |
| Vault permission service | Existing registration is retained; deferred tax-refund queries/payments are disabled. |

For CMI economy, install a compatible CMI and CMILib pair and Vault's CMI edition. Set `Economy.Enabled: true` in `plugins/CMI/config.yml` because fresh CMI configs disable economy. Restart cleanly with `economy.type: VAULT` in the market config. Check `/market debug hooks` for `CMIEconomy` as the bound current service and `/market admin status` for market readiness. [CMI first-run guide](https://www.zrips.net/cmi/first-run/) [CMI Vault setup](https://www.zrips.net/cmi/)

The market can optionally reuse local CMI names and skins, resolve allowlisted PlaceholderAPI text, and guard purchases and buy order pickups through 1MB-Library Core and AutoSell. Keep ShopGUIPlus `/buy` separate from player-market trading. Gson and NBT-API ship inside the maintained jar.

| Optional integration | Purpose and limits |
| --- | --- |
| GemsEconomy (`GEMS_ECONOMY`), Gringotts (`GRINGOTTS`), PlayerPoints (`PLAYER_POINTS`), TokenEnchant (`TOKEN_ENCHANT`) | Retained alternate economies. Purchases, funded orders and nonzero listing fees are unavailable through these adapters. |
| CMI and ShopGUIPlus | Optional [price references](#prices-and-payments) for plain items. Both default to off. |
| DeluxeChat | Market chat-input hooks. |
| LangUtils | Item-name localization. |
| CrackShot, Oraxen, CustomItems, Brewery, Slimefun | Optional item providers. |
| ExecutableItems with SCore | Item provider enabled when both plugins are present. |
| Registered spawner providers | External spawner handling; selection is documented under hidden options. |

Install each provider's own required dependencies and verify its exact version with representative items. A retained hook is not a compatibility guarantee. `EXP` appears in an inherited configuration comment but has no implemented economy provider; do not select it. `CUSTOM` requires an externally registered implementation and is not a bundled economy.

## Configuration and routine operations

In `plugins/PlayerShopGUIPlus/config.yml`, `gui.auto-wrap-tooltips` defaults to `false` for authored lines. Set it to `true` to enable Minecraft wrapping, run `/market admin reload`, and reopen the menu.

| File or setting | Purpose |
| --- | --- |
| `plugins/PlayerShopGUIPlus/config.yml` | Economy, storage, restrictions, limits, fees/refunds, expiry, click actions, logging, and formatting. |
| `plugins/PlayerShopGUIPlus/menu.yml` | Menu rows, slots, titles, buttons, and lore. |
| `plugins/PlayerShopGUIPlus/categories.yml` | Item categories and category buttons. |
| `plugins/PlayerShopGUIPlus/lang.yml` | Messages, chat prompts, number labels, and help/info text. Missing language defaults are generated on load. |
| `plugins/PlayerShopGUIPlus/database.db` | Existing authoritative SQLite data. Build 015 requires `database.type: sqlite`; MySQL is removed. |
| `plugins/PlayerShopGUIPlus/shops.log` | Optional text transaction log, enabled through `log.toFile`. Keep logs private. |

Bundled defaults are examples from the source, not a statement of the live configuration: SQLite storage, Vault economy, no listing fee (`tax.tax: false`), three-day expiry (`shopItemDuration: 4320` minutes), 10 retained and 20 unclaimed entries for the default tier, and automatic menu refresh disabled. Adventure, creative, and spectator modes are blocked by default; `disableInWorlds` starts empty. Preserve established server settings when upgrading.

Review `minSettings`/`maxSettings` bounds, `limits`/`unclaimedLimits`, `bannedItems`, `disableInWorlds`, `disableInGamemodes`, and `shopItemDuration` before opening the market. Retained-listing capacity includes active, cancelled, and expired entries. One entry may contain a full stack.

Default `clickActions` are left-click to buy, right-click to cancel your own listing, and shift-right or middle-click to cancel another listing with permission. Publish player controls that match the configured menus. All menus use the common light blue border and fixed footer described above, with no interior filler.

### Listing fees and refunds

`tax.tax` enables a listing fee; `tax.taxAmount` is the fraction of the total listing price, so `0.2` means 20%. All three deferred-refund flags, `tax.refund.purchase`, `tax.refund.cancelled` and `tax.refund.expired`, must be **false**. Build 036 and newer reject startup/reload if any is true, even when tax is disabled or the fee is zero. The legacy `tax.refundAmount` setting and refund permission cannot re-enable refunds.

Since build 065, the market records the original fee once for each confirmed listing or relist. A partial sale keeps that record with the remainder. Older listings have unknown payment history, even if a display shows zero. No record grants a deferred refund. Immediate compensation for a failed trade remains separate.

Keep `one_mb_listing_fees` and its location index with the full `database.db`, including transaction notes and claim batches. If the market reports mismatched fee evidence, stop trading and preserve the complete database, provider history and player files for review. Avoid changing a receipt, retrying a held payment or switching to an older writer.

Treat any message requesting payment or delivery review as an operational stop for that trade. Ask a maintainer to reconcile the economy, item, and listing records privately before any retry, compensation, or restart. A restart is not a recovery procedure, and a success receipt alone does not certify every provider limit or crash scenario.

### Reload or restart?

`/market admin reload` (also `/market reload` or `/market r`) closes market sessions, pauses new activity, reads supported configuration/language/category files in the background and applies them on the server thread. It preserves the enabled/disabled preference. Invalid YAML or application errors leave trading paused; correct the cause and explicitly enable it. A successful reload does not clear an earlier error pause.

It does **not** rebuild `menu.yml`, reconnect storage, reinitialize providers, or reschedule startup tasks. Changed database, economy, logger, spawner and refresh-task settings are rejected because they require a clean restart. Console and permitted staff can reload while dormant. This is not a full validator for every historical setting.

Use a clean stop/start for jar replacements, menu layout changes, database/economy/provider changes, spawner selection, and lifecycle settings. Reopen menus after text/format updates. Do not use a server-wide reload or hot-loader as an installation or migration procedure.

## Optional CMI name cache (013)

When a GUI seller or recent-sale participant has no session, Paper-cache or plugin-table name, the market can check CMI’s already-loaded local record for that exact UUID. It retains the real username and Bedrock prefix, rejecting fake accounts, mismatched UUIDs, malformed names and names CMI marks as duplicates. Current-session names take priority. This is display-only: ownership and Vault payments still use the original server UUID. Staff statistics retain their separate plugin-table name snapshot.

Merge this optional setting into `plugins/PlayerShopGUIPlus/config.yml`:

```yaml
playerNames:
  cmiFallback: true
```

The default is `true`, including when absent from an older config. New lookups need CMI fully loaded with its required CMILib. The 26 November check used CMI 9.8.12.0 and CMILib 1.6.1.4. Economy continues through Vault. Set `false` and run `/market admin reload` to disable the CMI lookup and its saved fallback names. Session, Paper cache and plugin-table names still work. Reopen menus after changes. `%owner%` and recent-sale participant labels use the shared resolver.

The bridge reads the loaded UUID map and calls `getName(false)`, never CMI’s broader player lookup, its database or an online identity service. It does not fetch skins. Menus read memory only; CMI checks run on the server thread in batches of at most 20 UUIDs every 10 ticks, with a 2 ms budget. The queue holds 1,024 UUIDs. Misses become eligible again after five minutes when viewed; saved names become eligible for rechecking after 24 hours when requested. Startup queues unresolved shop owners up to that bound, then later menu/history views gradually fill remaining gaps. A first view may still show a UUID; reopen it after resolution. Unknown identities remain UUIDs.

The separate `plugins/PlayerShopGUIPlus/player-names.db` file keeps verified UUID/name/source/time records across restarts, up to 100,000 rows, separately from the SQLite shop store. All cache I/O is asynchronous, with a bounded write queue and a three-second SQLite busy timeout. Loaded rows reject malformed/noncanonical UUIDs, invalid names, unknown sources and invalid/future verification times. Previously learned names remain usable without CMI. Explicitly rejected refreshed CMI records remove their saved fallback. Names observed on join take precedence over late cached/CMI data.

Check `/market debug hooks` for readiness and cache health. An unreadable/corrupt/unsupported cache logs a warning and preserves its file; current in-memory resolution continues but new names may not survive restart. Correct the cause while stopped and restart to restore persistence. A crash before a queued cache write commits can lose that display update. Keep the cache private and back it up with the plugin data. Rollback to 012 ignores it; retain current trades and data rather than restoring an older market database for this cosmetic change.

<a id="paper-263-maintenance-014"></a>

## Paper 26.4.1 maintenance

Paper 26.4.1 is the minimum for build 070. Build 014 removed the older Minecraft adapters, Maven modules and version-specific default resources. The current market compiles to Java 25 bytecode. Local checks run on Oracle JDK 27 with stock Paper 26.4.1 build 94. Verify later Paper releases separately.

Build 065 added a separate listing fee index to SQLite. The serialized shop items, ownership UUIDs, quantities, prices and listing states retain their existing formats. Keep existing plugin data and configuration. Default templates now have plain `config.yml`, `menu.yml` and `categories.yml` paths inside the jar; existing server files are preserved. For the current command and configuration details, see [commands](#current-commands), [permissions](#permissions) and [placeholders](#placeholders). GUI titles, item names/lore and chat prompts use current Paper/Adventure APIs. Menu decoration preserves existing item components and foreign PDC. Already-cancelled chat is ignored; chat deferred during a market prompt retains per-viewer formatting and returns when input finishes. No remote player/profile lookup is introduced.

Supported configuration forms remain available:

- Use modern materials such as `RED_WOOL` and `ZOMBIE_SPAWN_EGG`; old numeric material variants and `monsterEggMob` are removed. `damage` now means damage on an item that supports durability. Simple material strings can use `minecraft:diamond_sword:37` where that format is accepted.
- Enchantments accept existing aliases such as `DAMAGE_ALL:5` and namespaced forms such as `minecraft:sharpness:5`. Banner patterns and horn instruments use registry names such as `minecraft:cross` and `minecraft:sing_goat_horn`. Existing sound names such as `ENTITY_EXPERIENCE_ORB_PICKUP` remain valid alongside `minecraft:entity.experience_orb.pickup`.
- `potion.type` accepts modern types, including `minecraft:long_swiftness`. Existing `SPEED`, `JUMP`, `INSTANT_HEAL` and `INSTANT_DAMAGE` aliases remain readable. `potion.extended: true` selects a long variant; `potion.level: 2` selects a strong variant. Choose an explicit variant or these flags, not both. Conflicting or impossible variants are rejected. Potion colour remains supported.
- `model: 123` sets the custom-model float value; other component lists are preserved. `skin` texture properties and locally cached `skullOwner` names remain supported. Missing local textures do not initiate a profile lookup. Existing typed `nbt` configuration still supports nested custom data; it is not silently replaced by PDC.

New built-in spawners have a `playershopguiplus:spawner_type` PDC marker and retain the previous `ShopGui/EntityId` tag. Old tagged spawners remain readable without being rewritten. Invalid/conflicting identity data fails closed; placement respects cancellation and build permission. External spawner plugins retain their own item formats. The marker identifies the format; it is not an anti-forgery signature.

The plugin no longer directly reflects into Authlib/CraftBukkit or selects an NMS implementation. The bundled NBT library still uses internals for configured custom-data interoperability and old spawner tags, and needs verification on future Paper versions. Optional public-plugin API checks and JDBC driver initialization remain. Build 015 removes the MySQL backend and confirmed-unused ItemsAdder/MMOItems/TownyChat hooks. Other optional integrations remain pending their own usage and compatibility reviews.

Gradle is the only maintained build, and runtime Java deprecation/removal warnings now fail compilation. Old source and rollback artifacts are retained privately. Before replacing a live jar, follow the backup/test/restart procedure below and check existing listing/unclaimed counts and representative metadata. A rollback must retain trades made since the backup. These changes do not complete the wider GUI security, performance or durable transaction-recovery work.

<a id="storage-and-dependency-cleanup-015"></a>

## Storage and dependency cleanup (027)

1MB's owner confirmed that the server does not use MySQL, uses CMI chat, and does not use ItemsAdder, MMOItems or TownyChat. On 1 October 2026, the owner requested removal of the market's HeadDatabase integration; this does not uninstall the separate HeadDatabase plugin from the server. The copied market configuration selects SQLite. Verify the actual live selector again before deployment; this record is not a new live-server inspection.

Build 015 removes the MySQL backend and the ItemsAdder/MMOItems/TownyChat adapters, listeners and compile stubs. It retains Vault/CMI payments, local CMI name resolution, the existing external registration/spawner APIs, and the other optional integrations listed above pending individual review. No command, permission, placeholder, price or ownership change is introduced. Serialized third-party items are not deleted or converted; the removed providers' custom creation/comparison hooks are no longer available.

**Storage preflight:** set and retain `database.type: sqlite` (case insensitive). Missing/unknown/MySQL values stop startup before the market database is opened; there is no empty SQLite fallback. Reload rejects unsupported selectors and preserves the running configuration. Keep `database.db`, existing `database.tableNames.players`/`shops`, statistics, local names, market state and configuration. Defaults remain `players` and `shops`. Old `database.mySQL*` keys in an existing SQLite configuration are ignored and can be removed manually; the plugin does not rewrite files to delete them. No schema migration is needed for the existing SQLite store. Do not turn a MySQL installation into SQLite just by changing this value: it needs a separately reviewed consistent export, ID/UUID/item preservation, count/state checks, copied-server tests and rollback plan.

**HeadDatabase removed (027):** the market no longer detects, calls or waits for HeadDatabase. Its soft dependency, API 1.3.2, readiness polling/listeners, custom catalogue-ID creation/comparison and synthetic provider probe are removed. It no longer appears in the market's hook diagnostics. The earlier requirement to test the real HeadDatabase binary before market staging is superseded.

Before upgrading, check `headDatabase:` item selectors in `config.yml` bans, `categories.yml` items/icons and `menu.yml` buttons/fillers/notifications. These now reject startup or reload with the exact unsupported configuration path, even when a fallback `material` is supplied. Startup refuses before opening the market stores. Admin reload retains the previous running configuration and pauses trading; correct the file, reload, then explicitly enable. Removed `itemsAdder` and `mmoItems` definitions follow the same policy. Existing saved menu files are preserved and require a clean restart after edits.

Replace wanted configuration heads deliberately with native `material: PLAYER_HEAD` and the existing base64 `skin` option, retaining the intended texture and matching restrictions. Do not broaden a specific head ban into a generic head ban or discard it blindly. Already-stored listings are native Paper items and need no conversion: their texture, name, lore, foreign PDC/components, quantity, owner and price remain. Special matching by a HeadDatabase catalogue ID is gone; normal texture/owner and configured metadata comparisons apply. The local clone has no obsolete selectors, so it needs no saved-config edit.

Player-head icons, persisted local skins and CMI's loaded UUID skin-cache reuse work independently and remain supported. No new remote lookup is introduced. Never install test probes on gameplay or live servers.

For rollback, follow the [coordinated backup and recovery procedure](#upgrade-an-existing-market). A previous jar may read the listing fields but cannot maintain newer order and fee records.

## Hidden configuration options

This self-contained reference covers the PlayerShopGUIPlus-specific options and the shared number-format options from brc's hidden-options documentation, checked against our maintained fork on 28 September 2026. The upstream links below are attribution; you do not need the brc website to configure these settings.

### Configuration keys and defaults

`capitalizeItemNames`, `cancelWord`, and `spawnerProvider` are optional keys absent from the bundled default configuration. The shared `numberFormat` section is already present in our bundled configuration, but is included here in full. Add or update these keys at the **top level** of `plugins/PlayerShopGUIPlus/config.yml`; keep the nesting under `numberFormat` shown below. Merge into existing sections instead of adding duplicate keys. These are this fork's defaults when values are absent, not a copy of a live server configuration:

```yaml
capitalizeItemNames: true
cancelWord: "cancel"
spawnerProvider: ""

numberFormat:
  decimalSeparator: "."
  groupingSeparator: ","
  minimumIntegerDigits: 1
  maximumIntegerDigits: 32
  minimumFractionDigits: 0
  maximumFractionDigits: 8
  hideFraction: true
  shortScale:
    enableShortScaleNumbering: false
    shortScaleLimit: 1000000
    shortHandDecimalLimit: 2
    shortHandNumberLimit: 32
```

Our defaults differ from the upstream general-page example in three places: `minimumFractionDigits` is `0`, `shortScaleLimit` is `1000000`, and `shortHandDecimalLimit` is `2`. The upstream example uses `1`, `1000`, and `6`, respectively. Existing server values continue to take precedence.

### Item names, chat cancellation, and spawners

| Key | Type and default | Behavior |
| --- | --- | --- |
| `capitalizeItemNames` | Boolean, `true` | Capitalizes the first letter of words in generated item names, including names returned by the configured language provider. Existing custom item display names are returned unchanged. With `false`, material names remain in their generated lowercase form, and localized names retain the provider's casing. This changes displayed text, not the stored item's name or metadata. |
| `cancelWord` | String, `"cancel"` | The word players type in chat to abandon a shop search, item search, shop-name edit or private price entry. Cancelling price entry keeps the previous price for review. Matching ignores case. Enter the word without a slash. The core chat listener and the DeluxeChat hooks use this value. |
| `spawnerProvider` | String, `""` (empty) | Selects a registered external spawner provider by its registration name, ignoring case, **only when more than one provider is registered**. Use a name from the startup log, not an assumed plugin filename. One registered provider is selected automatically, regardless of this setting; no registered providers use built-in support. With multiple providers, an empty or unrecognized value leaves built-in support active and logs the available names. This setting does not install or register a provider. |

For example, `capitalizeItemNames: false` changes a generated `Diamond Sword` label to `diamond sword` without renaming a custom item. To use `stop` for chat cancellation, set `cancelWord: "stop"`. Keep `%cancel%` in the relevant `lang.yml` input prompts so the instructions match the configured word; update any prompts that hardcode the old word.

### Number and currency display

All paths below start under `numberFormat` in `config.yml`. These settings control displayed numbers and currency; they do not alter the transaction price, currency prefix/suffix, or command input syntax. Price arguments still use a decimal point, without thousands separators or abbreviated suffixes.

| Key under `numberFormat` | Type and default | Behavior |
| --- | --- | --- |
| `decimalSeparator` | String, `"."` | Fraction marker in full and short prices. |
| `groupingSeparator` | String, `","` | Group marker. Use two different single characters. Digits, control characters and the colour markers `&`, `§` and `#` are rejected. |
| `minimumIntegerDigits` | Integer, `1` | Minimum whole digits. |
| `maximumIntegerDigits` | Integer, `32` | Upper bound on padding. Full prices retain all leading digits. |
| `minimumFractionDigits` | Integer, `0` | Minimum decimal places. |
| `maximumFractionDigits` | Integer, `8` | Decimal places in ordinary summaries. The full charge remains visible. |
| `hideFraction` | Boolean, `true` | Suppresses fractional padding on whole amounts, including zero. |
| `shortScale.enableShortScaleNumbering` | Boolean, `false` | Adds an approximate hint to the full amount. |
| `shortScale.shortScaleLimit` | Integer, `1000000` | Minimum abbreviation threshold, never below 1,000. |
| `shortScale.shortHandDecimalLimit` | Integer, `2` | Decimal places in abbreviated hints. |
| `shortScale.shortHandNumberLimit` | Integer, `32` | Use ordinary formatting if the abbreviated value exceeds this width. |

Since 054 the plugin validates these settings on startup and reload. Use whole-digit limits from 1 to 309 and fractional limits from 0 to 340. The whole-digit minimum can also be zero. Keep minimums at or below maximums. With short scale enabled, a full amount can appear as `$1,000,000 (≈ 1 Million)`. Rounding and abbreviation affect the hint only.

On builds through 052, choose `hideFraction: false` when grouping with a period. Otherwise `1234` can display as `1`. From 054 onward it displays as `1.234` with fractional padding hidden. Formatting does not change the stored price.

### Short-scale labels in `lang.yml`

The abbreviated suffixes are separate language settings in `plugins/PlayerShopGUIPlus/lang.yml`. Merge this subtree into its existing `MSG` section, without replacing other messages or adding a second `MSG` key. The quoted leading spaces separate the number from the word:

```yaml
MSG:
  NUMBERFORMAT:
    SHORTSCALE:
      THOUSAND: " Thousand"
      MILLION: " Million"
      BILLION: " Billion"
      TRILLION: " Trillion"
      QUADRILLION: " Quadrillion"
      QUINTILLION: " Quintillion"
      SEXTILLION: " Sextillion"
      SEPTILLION: " Septillion"
      OCTILLION: " Octillion"
      NONILLION: " Nonillion"
      DECILLION: " Decillion"
```

These labels cover successive powers of 1000, from one thousand (10³) through one decillion (10³³). For a compact display, `THOUSAND: "k"` and `MILLION: "M"` produce suffixes without a space. A threshold of `1000000` still keeps values below one million in ordinary formatting even when a `THOUSAND` label is configured.

### Applying changes

A full, clean server restart reliably applies all settings above. The in-game reload command (`/market admin reload`, historically `/playershop reload` in build 001) refreshes item-name capitalization, the cancellation word, number-format settings, and language labels for subsequent formatting and input. Reopen existing menus to see refreshed text. External spawner selection happens during startup and requires a restart. The 007 reload cancels outstanding market prompts. Players should reopen the relevant menu afterward.

## Persistent maintenance mode (007)

Use `/market admin status` before changing mode. `/market admin disable` stops new market access, trading, cancellations, claims and automatic expiry processing, then saves the dormant state. Open market sessions close; queued input and stale menus are rejected. A transaction already executing completes its normal checks and delivery. Disabling does not undo completed trades or erase listings/unclaimed items.

The plugin remains loaded, with staff commands and data available. `/market admin enable` requires ready shop data and economy support, then saves enabled mode before allowing trading. World/gamemode bypass does not bypass dormancy. `/market info` and `/market help` remain public while paused.

The preference is stored in `plugins/PlayerShopGUIPlus/market-state.yml` as `enabled: true` or `enabled: false`. Include it in private backups. Existing installations without this file start enabled. Confirmed disable stays dormant through a clean server restart until staff explicitly enable it. Wait for the saved-state confirmation before restarting; a busy response means another operation is still running.

State-file or configuration failures leave trading paused. Check status and the server log, correct the problem and repeat the intended action. A failed state write leaves the previous saved restart preference unchanged; do not assume an unsuccessful disable will survive restart. Malformed saved state starts paused. Do not delete the file to bypass recovery.

Expiry deadlines are unchanged. While dormant no automatic expiry processing runs. When the market is enabled, overdue listings move to Unclaimed through the normal heartbeat; players can claim them after reopening. This feature adds no sales history and does not change the shop schema or item format.

Older jars, including 001 and 006, do not honor the dormant file. Stop the server and restore a reviewed jar/data pair for rollback; never rely on this preference to keep an older build paused. Build 036 separately makes review holds durable. Older jars do not enforce them: preserve coordinated market/economy/player data and involve a maintainer before downgrading unresolved trades.

## Staff diagnostics and pagination (008)

Use `/market debug` to list topics you can access. Every topic accepts an optional positive page number, starting at 1, and displays at most six entries. Click Previous/Next or type `/market debug permissions 2`. Type `/market debug hooks` followed by a space and Tab to see all available pages, including the final page. The count depends on installed providers. Invalid/out-of-range pages show guidance. `/ah debug health` and `/market debug health` run the same handler. Console can use every topic with its permission, including while the market is dormant or shop/player data is loading.

Grant `playershopguiplus.debug` for all topics, or an individual `playershopguiplus.debug.<topic>` node from the table. These seven nodes default to op. Explicit child denials remain effective. A delayed health response rechecks the sender's permission and connection. Permission output concerns only the sender running the command; it does not inspect another player's grants or change permissions.

Examples:

```text
/market debug status
/ah debug health
/market debug hooks 2
/market debug commands 3
/ah debug permissions 2
/market debug placeholders 3
```

`status` shows mode, saved preference, plugin/server/Java versions, loaded shop/listing counts and scheduler state. `health` reports readiness, selected economy receipt support, item readiness, durable pending/review counts and separately labelled current-process payment details. The existing storage worker runs `SELECT 1` on its open connection. Since 054, the plugin also reads one aggregate per journal for the configured shops table and shows the results on page 3. Results are cached for five seconds and simultaneous requests share one probe. A four-second response deadline includes queue time; a busy or stalled query returns a warning. A timed-out pending probe is not duplicated, and a queued probe skips SQL if it has already timed out. Driver query timeout is requested at three seconds; the response deadline does not forcibly stop a driver. No reconnect, repair, schema scan, economy payment or recovery operation runs.

`hooks` shows the selected economy adapter and its bound economy and permission services. The `1MB library / economy` row describes the economy path. The optional Core and AutoSell entries list installed versions. The purchase guard checks readiness at valid purchase confirmation. Local name/skin and PlaceholderAPI rows show their configuration, readiness and cache counts. `commands` checks native Bukkit registration for `/market`, `/ah` and their namespaced forms. Check external CMI aliases or chat interceptors separately.

`permissions` includes declared nodes, current configured limit tiers and effective grants for the sender. It explains missing descriptor coverage and inherited wildcard limits. `placeholders` lists plugin-local formatting tokens and contexts, including the STYLE layout tokens added in 009; there is no exported PlaceholderAPI expansion. Build 033 adds six local player-details tokens and optional allowlisted external text only in the main-menu head.

Diagnostics do not print player records, UUID lists, balances, item payloads, full configuration, credentials, SQL exception text or private file paths. They never clear review guards or enable the market. A successful database ping and ready providers do not establish safe financial transactions, healthy database contents or compatibility with all optional providers. Follow the normal recovery process for warnings; record the relevant topic/page when asking a maintainer for help.

## Build, install, and preserve existing listings

### Compile the maintained build

Use the authorized private source checkout and the intended release. Source and jars remain private. The Gradle 9.8.0 wrapper dynamically resolves and validates installed Oracle JDK 25 for Gradle/compilation and Oracle JDK 27 for tests. On macOS it uses `/usr/libexec/java_home -F -v 25` and `-v 27`; ambient `JAVA_HOME` does not select the build. Install Python 3.11+ for tooling checks. Dependency versions are locked, and dependency jars/POM/module metadata plus the wrapper distribution use SHA-256 verification. The wrapper launcher checksum is checked before execution. On macOS:

```sh
python3 scripts/check-tooling.py
./gradlew --no-daemon --dependency-verification strict --warning-mode fail clean build smokeJars resolveAllDependencies
python3 scripts/check-tooling.py --artifact
```

For explicit installed selections, use `ONE_MB_BUILD_JAVA_HOME` (Oracle 25) and `ONE_MB_TEST_JAVA_HOME` (Oracle 27). Both are required on systems without macOS discovery. Automatic JDK downloads and fallback vendors are disabled. The installable result is `build/libs/1MB-PlayerShopGuiPlus-v<version>.jar`. The reviewed 070 release file is `1MB-PlayerShopGuiPlus-v1.43.0-070-j25-26.4.1.jar`. Every new plugin compilation consumes its own build number. Use the maintainer's recorded checksum to verify the supplied artifact. Test probes, compile stubs, old NMS handlers, and source archives are not server plugins to install.

For portable harness checks, run `python3 -m unittest discover -s scripts/tests -v`. After a successful strict build, `python3 scripts/test-dependency-guards.py` proves that tampered checksums, missing locks and incompatible upgrades fail, using offline disposable copies. Linux/macOS/Windows CI runs these tooling/build checks without private player data. Real Paper regression tests still require local Java 27, a prepared matching Paper bootstrap/cache, an already accepted EULA and approved provider jars; real-server coverage is currently macOS only. Tests select free loopback ports and unique directories, default to packaged configuration, accept explicit Java/server/config/provider/probe/output paths, reject stale results and stop timed-out test processes. They never use a gameplay server as their output directory. The three codec/sell/buy probes remain separate from the runtime jar. The obsolete HeadDatabase probe/task and `hdb-*` scenarios were removed in 027; `removed-headdatabase` verifies rejected legacy configuration without a provider jar.

Maintainers must follow the private repository's `docs/DEVELOPMENT-TOOLING.md` before changing Gradle or dependencies. Investigate checksum mismatches against the publisher and the reviewed artifacts before updating verification metadata. Wrapper and distribution checksums came from official Gradle metadata. The compile API remains pinned to `26.4.1.build.91-beta`.

### Fresh installation

1. Install the reviewed Paper/Java combination, Vault, and the selected economy service. Add only the optional integrations actually needed.
2. Place one maintained PlayerShopGUIPlus jar in `plugins/` and start once to generate the `PlayerShopGUIPlus` data folder and configuration files.
3. Stop normally, configure economy, restrictions, limits, fees, permissions, categories, and menus, then restart.
4. Confirm the economy service and complete market loading before testing with normal player permissions.

### Upgrade an existing market

1. Verify the intended artifact and release behavior on a fresh test copy, including existing listings and unclaimed items.
2. Stop the target server normally. Back up the installed jar together with the complete `plugins/PlayerShopGUIPlus` directory, configured database, Paper player data (including inventories, sort preferences, saved lists and alerts), and the related economy state using the site's established backup procedure.
3. Replace the old jar with exactly one maintained jar. Preserve the `PlayerShopGUIPlus` folder, backend, table names, owner identities, configuration, and permission grants. Do not delete the database to make an empty market start.
4. When upgrading from 001, update scripts/menu links using former roots to `/market` or `/ah`. Review CMI and server command overrides and retire the quantity-inserting `/ah` shortcut when native `/ah` takes over. Verify both roots with real player permissions.
5. Start normally and check successful plugin enablement and complete market loading. Compare existing listings and unclaimed items with the pre-upgrade state before admitting trades.
6. Check selling, whole and partial purchases, relisting, cancellation, expiry, claims, permissions, fees, balances and item metadata on the test copy. Include order funding, partial supply, refunds and pickups, full inventories and a clean restart. Check that outstanding holds persist without replay.

The original shop/player schema and item field format remain compatible. Keep the full `database.db` including `one_mb_transactions`, `one_mb_claim_batches` and `one_mb_listing_fees`. Preserve all order revisions and fee associations. No conversion of existing listing payloads is required. Back up the added `market-state.yml` preference, separate `statistics.db` analytics file, `player-names.db` and `player-skins.db` caches with the rest of the plugin data. Build 015 supports SQLite only. Existing SQLite data needs no migration; a MySQL installation must retain its previous jar until a separate offline migration is designed and verified. Fully sold or claimed entries leave the shop store. Build 010 records new activity in a separate analytics file from its displayed start date; it cannot reconstruct earlier sales.

**Do not swap in an older jar over the current database.** Older writers cannot maintain the listing fee associations. Never downgrade with pending payments, holds, order liabilities, pickups or unreviewed claims. Preserve the current jar, market, provider and player data together. Reconcile intervening trades and verify a coordinated restore on a stopped private copy before any rollback.

## Troubleshooting

| Symptom | Check and next step |
| --- | --- |
| The market reports a maintenance pause | Check `/market admin status`. Correct any reported fault and use `/market admin enable` when ready. |
| `/market` is unknown | Verify the installed build and command registration. `001` uses `/playershop`; `012` includes the maintained roots introduced in 003. |
| `/ah` behaves differently from `/market` | Inspect CMI/server aliases and plugin command ownership. The native alias uses the same handler; an external override can intercept it. |
| Help/info works but the menu does not | Check the base-menu permission, loaded shops/player data, and world/game-mode restrictions. Guidance is intentionally available before gameplay readiness. |
| No access or an unexpected listing limit | Inspect effective permission nodes and configured tier values. The wildcard does not explicitly include every node. Limits count retained entries, including unclaimed ones. |
| Shops are unavailable after startup | Investigate the recorded load error and configured storage/provider before changing data. Keep the database and saved items for diagnosis. |
| A seller is displayed as a UUID or `none` | Since `011`, names use local UUID records; a valid but unresolved seller displays their full UUID. `none` is reserved for a missing owner UUID, or older builds. Check the installed version and local record; never alter ownership to repair a label. See [seller names](#seller-names-011). |
| A listing cannot be bought from an old menu | Close and reopen the menu. It may have sold, expired, or changed. Check a reported payment failure privately before retrying. |
| An item is absent from active listings | Check cancelled/expired unclaimed entries and relevant transaction records before replacing anything. |
| A custom item looks wrong | Check provider startup and version compatibility, then compare representative metadata on a test copy. |
| Price text looks wrong | Review number formatting and the separator caveats in the hidden-options section. Enter command prices with a decimal point; display text is not a transaction receipt. |
| `/market recent` or `/ah recent` fails | Requires 012 and `playershopguiplus.recent` (inherited from base market access). Check external aliases, page syntax and storage errors. A storage error is not an empty history. Since 018, this is personal; staff use `/market admin recent` with its separate grant. |
| A player cannot find an order pickup | Ask them to open `/market request mine` for orders. `/market unclaimed-items` is for cancelled or expired listings. Check free space and any AutoSell warning. |
| A player cannot supply an order | Check both base and sell access, ownership, expiry and the requested item. Only exact, eligible items from the main inventory and hotbar count. |
| A charge, delivery or refund needs review | Stop attempts and ask the player to copy the reference from `/market my-holds` privately. Use `/market admin holds <UUID>` and [check the evidence](#seller-tools-and-staff-triage-in-059) with a maintainer. |

Keep raw logs, databases, player records, credentials, and incident recovery instructions out of public reports. Staff should follow the private recovery record for actual reconciliation. Do not use a display name alone as proof of an account's identity.

## Upstream references

The hidden-options section above is self-contained. Upstream pages provide attribution and vendor context, not a dependency for configuring this fork:

- [Player guide](/player-guides/other-server-features/player-shop-gui-plus/)
- [brc commands and permissions](https://docs.brcdev.net/#/playershopgui/commands-permissions)
- [brc PlayerShopGUIPlus hidden options](https://docs.brcdev.net/#/playershopgui/hidden-options)
- [brc general hidden options](https://docs.brcdev.net/#/hidden-options)
- [Original brc plugin](https://www.spigotmc.org/resources/playershopguiplus.37707/)


## Seller names (011)

The GUI resolves the existing owner UUID against real usernames observed during the current plugin session, then Paper's existing UUID cache, then PlayerShopGUIPlus's configured player table. Build 013 adds the [optional persistent CMI name fallback](#optional-cmi-name-cache-013) after those sources. A valid UUID with no usable local name displays the full UUID. An absent owner UUID retains the configured missing-seller text and is invalid for purchasing. Labels are presentation only; payments and ownership still use the original UUID.

Player names preserve case and Bedrock prefixes. Database UUID text must be canonical. Names accept letters, digits, underscores and periods, from 1 to 40 characters; malformed rows and conflicting names for one UUID are excluded. Case-only duplicates are accepted. Current connected names and exact Paper UUID records take precedence over older database records. No nickname matching, name-derived UUID or Mojang lookup is used. CMI's API/database is not required for this feature.

Names load on the database worker, and Paper's existing cache is copied in small main-thread batches before shops become available. Menu rendering reads memory only. A returning player's current real username updates the existing player row asynchronously, retaining the UUID and registration date; new players use the existing registration table. A delayed startup snapshot cannot overwrite a newer join. If the name table cannot be read, a warning is logged and Paper/session names or UUID labels remain available. If saving a renamed username fails, its current-session label remains available but may revert after restart. Manual edits to offline player rows need a clean restart to reload the GUI name snapshot; normal config reload does not reread this table.

Seller heads use UUID-keyed templates with complete, usable local textures. Build 024 persists those skins and optionally reuses CMI’s loaded UUID skin map; see [local skin caching](#local-shop-owner-skin-cache-024). Missing textures still produce a generic head, and chest placeholders work. Build 038 selects viewer-bound menu buttons by actual UUID. Configured name-based heads still use only the local cache and reject ambiguous matches. Displaying a name never triggers online profile completion.

There is no new command, permission, placeholder, plugin dependency, item-format change or shop-data migration. `%owner%` uses the resolved name or UUID. Back up the current jar and plugin/economy data before replacing the jar; verify representative offline, renamed and Bedrock sellers after restart. Rolling back to `010` restores its old name fallback but does not require restoring stale shop data. Preserve current trades and statistics. These focused checks do not complete the broader GUI/security or financial recovery work.

## Market statistics (010)

Updated through build 032.

Use `/market admin stats` for the current-market overview, or `/market admin stats help` for the report list. `/ah admin stats` is the same native command. These staff commands work from console and while the market is dormant. Permission: `playershopguiplus.admin.stats`, default op and included in `playershopguiplus.admin`. A stats-only grant does not grant trading, reload or enable/disable access; an explicit child denial is respected.

### Commands and examples

All topics accept an optional positive page number. Historical topics also accept `all`, `24h`, `7d` or `30d` before the page; omitting the period retains all recorded history. Periods are rolling windows ending at the snapshot timestamp, including both boundaries. Current listing/price/seller/material reports do not accept a period. Reports have six rows per page, with clickable Previous/Next links and the existing configurable MiniMessage STYLE layouts. Completion suggests topics and the first page without querying storage. Use the displayed navigation/range for further pages.

| Command | Meaning |
| --- | --- |
| `/market admin stats [overview] [page]` | Current listings, individual item units, distinct sellers/materials, total asking value, unclaimed entries, excluded entries, expiry within 24 hours and oldest listing. Omit `overview` only when also omitting the page. |
| `/market admin stats prices [page]` | Minimum/maximum, arithmetic mean and median **listing totals**; min/max unit price and quantity-weighted mean unit price. |
| `/market admin stats sellers [page]` | Sellers ranked by current eligible listing count, with their item quantities and total asking value. |
| `/market admin stats items [page]` | Materials ranked by individual item quantity, with listing count and asking value. Metadata variants share a material row. |
| `/market admin stats history [period] [page]` | Tracking start/coverage, new listings and purchases, sold units, gross revenue, mean and min/max purchase value. |
| `/market admin stats listings [period] [page]` | Sellers ranked by newly created listings within the selected period. |
| `/market admin stats sales [period] [page]` | Sellers ranked by completed purchase count within the selected period. |
| `/market admin stats revenue [period] [page]` | Sellers ranked by gross proceeds within the selected period. |
| `/market admin stats buyers [period] [page]` | Buyers ranked by completed purchase count, with quantities and gross spending. |
| `/market admin stats spending [period] [page]` | Buyers ranked by gross spending. |
| `/market admin stats tradeditems [period] [page]` | Materials ranked by sold units, with purchase count, gross value and actual unit min/max/weighted mean prices. |
| `/market admin stats activity [period] [page]` | Completed purchases, units and gross value per UTC calendar day, newest day first. |
| `/market admin stats help [page]` | Topic descriptions. |

Examples: `/ah admin stats`, `/market admin stats prices`, `/ah admin stats sellers 2`, `/market admin stats sales`, `/market admin stats revenue`, `/market admin stats history 2`. Try `/ah admin stats buyers 7d`, `/market admin stats spending 30d`, `/ah admin stats tradeditems 24h` and `/market admin stats activity 7d 2`. `sales 2` still means page two of all recorded seller sales. Console omits the leading slash. Invalid syntax/pages show usage or the available page range.

### Interpreting the figures

A listing containing 64 stone at 640 counts as **one listing**, **64 items**, a **listing price of 640**, and a **unit price of 10**. Weighted mean unit price is total asking value divided by total units. Median uses the middle listing price, averaging the middle two for an even number of listings. Amounts are displayed with two decimal places, using full numbers rather than abbreviated K/M suffixes. Asking prices across unrelated materials are a market summary, not a fair-value estimate.

Current reports capture loaded authoritative listing values. They exclude overdue entries when expiry is enabled, entries under purchase review/in flight, invalid prices/items, and ownership mismatches. Expired/cancelled entries are counted separately as unclaimed entries. An unloaded market is labelled unavailable, not empty. Dormancy is stated explicitly; otherwise eligible saved listings remain visible in the report. Prices are `n/a` when there are no eligible listings.

Each successful partial purchase counts as one purchase and its actual purchased quantity/value; a later purchase of the remainder is another purchase. Failed, cancelled, compensated and uncertain purchases do not count as successful sales. An uncertain purchase requiring staff review or a known save-submission failure marks coverage incomplete rather than adding a sales total. Gross revenue is the observed seller payment, **before listing fees**, and is not profit. New-listing counts do not subtract later cancellations/expiry. Existing listings are included in current reports but are not invented as new events.

Historical figures are grouped by the selected economy type and provider name. Events for other providers/currencies are excluded, with their count shown in `history`; there is no currency conversion. Renaming a provider creates a separate group. Changing the meaning of a currency while retaining its provider identity cannot be detected automatically. Review that history with a maintainer rather than combining incomparable values.

Buyers and sellers remain keyed by their stored server UUID. Presentation names come only from this plugin's local player table, cached for up to 60 seconds; a missing, invalid or conflicting name displays the UUID. Bedrock prefixes remain intact. Names are literal components and cannot inject MiniMessage or click actions. No Mojang lookup, UUID generation, permission edit or balance query is performed.

### Storage, performance and coverage

`plugins/PlayerShopGUIPlus/statistics.db` is a separate local SQLite analytics file. Build 015 removed MySQL support; marketplace storage is SQLite-only. Paper already supplies its driver; no extra plugin or dependency is required. Existing `database.db` shop tables, item serialization, ownership and financial state transitions are unchanged. This is a single-server statistics store; multiple servers are not aggregated.

The file stores compact event IDs, kind, UUIDs, timestamp, material, quantity, amount and provider identity, plus per-seller aggregates. Build 012 adds optional bounded plain-text item names in `stats_sale_details` and the `stats_events_recent` index, retaining the v1 event layout. Names commit with the event/aggregate and duplicate IDs do not replace them. Build 032 adds [structured audit stages](#transaction-audit-032) in `stats_audit` and its coverage start in `stats_audit_meta`, plus an event-time index. Since 059, the statistics store also records item fingerprints and offline seller status for new completed sales. It stores no item payloads or credentials. Events and aggregates commit in one SQLite transaction, and duplicate event IDs do not increment totals twice. Decimal arithmetic avoids accumulating binary rounding error in aggregate totals. These are analytics records, not a payment ledger or crash-recovery mechanism for trading.

All statistics I/O, sorting and aggregation use a dedicated worker. Historical windows stream the existing events with exact decimal arithmetic, at most 500,000 events or 2.5 seconds of aggregation per read, plus a three-second SQL timeout. If a range exceeds the bound or a read fails, history is labelled unavailable with shorter-window guidance; it is never silently truncated. Current listing snapshots remain available when history storage fails. Read/scan failures do not disable the recorder. Daily totals include only the selected part of a day, and materials combine all metadata variants, so their prices are observed trades, not item valuations or worth suggestions. Only primitive listing snapshots are captured on the server thread; replies return to that thread and recheck permissions/connection. Reports share a five-second cache and a pending computation. Requests have a four-second reply deadline, one pending reply per player, and a global reply bound. Recording is queued with a 1,024-operation bound. A saturated/failed writer logs the problem and reports unavailable/incomplete history; it never reverses or interrupts trading. Correct the cause and cleanly restart to reopen the writer.

Tracking begins with this file's creation date. The old shop store removes sold entries, and optional customizable text logs cannot establish reliable UUID-based history, so earlier sales are **not imported or reported as zero lifetime sales**. No automatic pruning/reset is performed; include this growing file in backup and storage monitoring. Build 018 exposes the newest 100 recorded sales/purchases per requester UUID through [personal history](#recent-history-018), including older 010/011 events. Staff use `/market admin recent` for the latest 100 whole-market sales. The seller/buyer indexes added in 018 preserve the original v1 event columns. Build 032 adds time windows, buyer/spending/material rankings and daily activity using existing `stats_events`; no backfill or reconstruction is required. Retention/export remain future work.

Clean shutdown queues a final flush and closes the worker without blocking the server thread. An unclean prior shutdown or detected recording error marks historical coverage incomplete, retaining that warning across restart. A crash/forced process exit may lose queued events, and cross-system payment/inventory/database atomicity is not claimed. Do not use these operational totals as financial reconciliation evidence.

### Upgrade and rollback

Back up the jar and complete plugin/economy data while stopped, including `statistics.db`, `market-state.yml` and `lang.yml`. Start the current release normally; current listings appear immediately, and history begins recording new activity. Reload does not reset history. There is no stats-delete/reset command.

Builds before 010 ignore `statistics.db`; builds 010/011 keep reading and writing the original event and totals tables while ignoring later additive details, audit tables and indexes. Preserve it during rollback, but record any interval spent on an older jar because that interval cannot be counted; the file cannot detect trades made by a build that does not record statistics. Returning to the current build keeps existing totals; custom names for sales recorded by 010/011 are unavailable and use material fallback. Do not restore stale shop/economy data just to restore analytics. Builds before 009 also require reviewing/restoring the prior language file because they do not support MiniMessage.

Build 032 keeps personal history personal and adds the separate staff [transaction log](#transaction-audit-032).


Builds 012–017 expose whole-market history through the player recent permission; deny that node to ordinary players before such a rollback if personal-only visibility must be preserved.

<a id="recent-sales-012"></a>

## Recent history (018)

`/market` and `/ah` are the same command. Personal history always uses the requesting player's actual server UUID, including for operators and staff. It never accepts another player's name or UUID.

| Command | Result |
| --- | --- |
| `/ah recent` | Your recent sales and purchases in separate sections, with an explicit empty message for either role. |
| `/ah recent sales [page]` | Items you listed that other players bought. |
| `/ah recent purchases [page]` | Items you bought from other players. |
| `/ah recent [page]` | Compatibility shorthand: that page of both personal sections. A shorter section says there are no more entries instead of showing an invalid page. |
| `/ah admin recent [page]` | Staff-only completed sales across the whole market. |

Each section shows five entries per page, newest first. Personal history retains a display window of **100 sales and 100 purchases per UUID**, selected in SQL before the limit; unrelated market activity cannot push your records out of that window. Staff history shows the latest 100 sales across the market. Previous/Next links retain the sales, purchases or admin scope. Times are UTC. New activity can take five seconds to appear and can shift page boundaries when the snapshot refreshes.

For example, a player who has only bought items sees no recorded sales and their own purchase list. A player with no recorded transactions sees two empty sections. Empty means no matching **recorded** activity, not proof of no lifetime trading.

Each entry shows the item, quantity actually purchased, **total paid for that quantity**, buyer and seller. A partial purchase is a separate entry from a later purchase of the remaining stack. New sales retain a plain-text custom name (or item-name component), capped at 80 code points, beside the material name. Older events use the material name. Formatting, clicks, lore, enchantments, container contents, PDC and full item payloads are not stored in this presentation history. Viewing history never restores, buys or claims an item.

Buyer and seller identities remain their stored server UUIDs. Names use the same trusted local resolver as seller labels: current-session usernames, existing Paper UUID cache, then validated plugin player records, followed in build `013` by the optional saved/CMI local-name fallback. Missing names are filled in small batches; reopen the view after resolution. Bedrock prefixes are retained; unknown names show the full UUID. Hovering a name shows the UUID. Names can change as local records are refreshed; they are not a claim about the username at the time of sale. No external identity lookup is performed.

### Access and visibility

The permission is **`playershopguiplus.recent`**, default op. Build 012 declares the existing base node `playershopguiplus.playershop` with its prior effective op default and makes recent a child, so existing explicit market grants inherit history. `playershopguiplus.*` also includes recent. An explicit recent denial overrides the parent. A recent-only grant does not grant market trading, selling or administration.

Build 018 changes the existing recent permission to **personal history only**. Each participant can see the counterparties and paid totals for their own transactions. A separate **`playershopguiplus.admin.recent`** node, default op and inherited from `playershopguiplus.admin`/`playershopguiplus.*`, allows whole-market history. A personal/base-market grant never adds staff history; explicit denials apply independently. Console must use `market admin recent [page]`; personal requests explain that route without querying storage. Even staff's `/market recent` stays personal. As a read-only command, recent works while the market is dormant or restricted by world/game mode. Denying recent hides it from help/completion and prevents storage access. This reserves `recent` as a command word, so `/market recent` no longer looks for a player with that name.

### Coverage and storage

Sales tracking began in build 010 with `plugins/PlayerShopGUIPlus/statistics.db`. Existing 010/011 events appear immediately; **sales before tracking cannot be reconstructed** from the shop store, which removes fully sold offers. Failed, cancelled, compensated and uncertain transactions are not recorded as successful sales. A known recording gap or unclean shutdown produces an incomplete-history warning. This optional analytics store is not an atomic financial ledger; queued events can be lost in a crash.

All recorded currencies/providers appear. Current-provider amounts use the configured currency prefix/suffix and full decimal amounts, without K/M abbreviations. Other provider amounts retain an explicit provider/currency label; no conversion is attempted. Changing a currency's meaning while retaining the same provider identity cannot be detected automatically.

Build 012 added `stats_sale_details(id, item_name)` and an index on `stats_events(kind, at DESC, id DESC)`. Build 018 adds `stats_events_seller_recent(kind, seller, at DESC, id DESC)` and `stats_events_buyer_recent(kind, buyer, at DESC, id DESC)` as indexes on the same events table. Startup creates missing indexes on the statistics worker; existing rows are retained. The original nine-column events table, totals, tracking start, and `user_version=1` remain unchanged. A new event, aggregate, optional item name and, from 032, its audit outcome commit together; a duplicate transaction ID changes none of them. No marketplace table or item-format migration occurs. No automatic deletion, reset or pruning occurs: the latest-100 limit is a **display window**, not a retention policy. Back up and monitor the growing analytics file.

Reads run on the existing statistics worker with bound UUID parameters, an indexed `LIMIT 100` for each role and immutable results. A personal request reads both roles in one queued operation. The five-second personal cache holds at most 128 UUIDs, shares pending work only for the same UUID, and expires completed entries before admitting more; a full cache fails explicitly. Staff history has a separate shared cache. Snapshot provenance is checked before rendering. The existing 1,024-operation worker bound still applies. Personal and staff commands together allow one pending reply per player UUID (128 globally), a four-second reply timeout, and reject invalid or excessive page numbers before querying. Completion never queries storage. Replies return to the main server thread and recheck permission and the original player's connection. A timeout does not cancel the underlying shared read; quit, permission loss and shutdown discard stale results. Storage failure is reported as unavailable, never as an empty history.

### Language and placeholders

Existing MiniMessage support and 1MB palette apply. Merge keys into existing YAML sections, then `/market admin reload`; missing keys receive defaults. Exact stock pre-018 help/loading/error/page text adopts the new wording at startup; customized values remain unchanged and should be reviewed for outdated whole-market wording. All dynamic values are literal components, so player/item text cannot supply markup or click actions.

| Language key | Tokens / meaning |
| --- | --- |
| `GUIDE.RECENT`, `GUIDE.ADMIN.RECENT` | Personal and staff help descriptions; no tokens |
| `MSG.RECENT.CHECKING`, `PENDING`, `FAILED` | Loading, duplicate request and unavailable messages; no tokens |
| `MSG.RECENT.PAGE` | `%pages%`: valid page maximum; `%command%`: canonical command for the selected view |
| `MSG.RECENT.CONSOLE` | Explains personal in-game use and the staff console route; no tokens |
| `RECENT.SCOPE`, `RECENT.PERSONALSCOPE` | `%limit%`: 100; `%since%`: tracking start in UTC |
| `RECENT.GAPS`, `EMPTY` | Incomplete coverage and empty staff history; no tokens |
| `RECENT.SALESTITLE`, `PURCHASESTITLE` | Personal section labels; no tokens |
| `RECENT.EMPTYSALES`, `EMPTYPURCHASES` | Empty personal roles; no tokens |
| `RECENT.END` | `%command%`: suggestion to reopen that shorter section from page one |
| `RECENT.SALE`, `RECENT.PURCHASE` | `%quantity%`: purchased units; `%item%`: name/material; `%price%`: actual total paid |
| `RECENT.PARTIES` | `%seller%`, `%buyer%`: locally resolved names/UUIDs; `%time%`: sale time in UTC |
| `STYLE.PAGE`, `PREVIOUS`, `NEXT` | Shared pagination; `%page%` and `%pages%` in `PAGE` |

```yaml
RECENT:
  SALE: '<muted>-</muted> <accent>%quantity% x %item%</accent> <body>sold for</body> <success>%price%</success>'
  PURCHASE: '<muted>-</muted> <accent>%quantity% x %item%</accent> <body>bought for</body> <success>%price%</success>'
  PARTIES: '  <label>Seller:</label> <body>%seller%</body> <label>Buyer:</label> <body>%buyer%</body> <muted>%time%</muted>'
```

These are plugin-local tokens, not PlaceholderAPI placeholders. The fixed personal/staff headings use `STYLE.HEADER`; section titles have the keys above.

## Own-listing warning controls (031)

With GUI notifications enabled, clicking Buy on your own listing shows the existing barrier explanation with green **OK** at slot 39, an empty slot at 40, and orange **Cancel listing** at 41. OK keeps the offer active; its lore explains returning to listings. Cancel explains later collection through Unclaimed items. Both use non-italic tooltips, and navigation preserves the originating list/page/filter. Build 035 also adds the common border, personal head, Back and Close to notifications; their explicit response buttons stay separate from navigation.

The new `menu.yml` section is `notifications.ownListing`, with `rows` and `buttons.message`, `buttons.confirm`, `buttons.cancel`. Button item/slot definitions and lore are configurable. Existing own-item language keys provide the title/barrier text and `NOTIFICATION.CONFIRM` supplies OK. Missing sections use bundled defaults in memory without overwriting saved YAML. To customize, copy the bundled section and cleanly restart. With GUI notifications disabled, the existing chat warning remains.

Cancellation checks the authoritative listing and owner UUID, state/expiry, transaction locks, current market mode, permissions and menu session at action time. Repeated/stale actions cannot cancel again. It moves the selected listing into Unclaimed items without inventory delivery, so full inventories are safe. No new permission, schema, provider or item format is introduced. The shortcut uses the durable cancellation path in 036 and newer. Deferred-refund flags must remain false. Market completion is acknowledged before success, but this is not a shared atomic commit with economy and player files. Human-client acceptance is separate from the isolated synthetic-player Paper tests.


## Transaction audit (032)

Staff can inspect market activity through `/market admin log`. `/ah admin log` is the same native command. This records listing creation, accepted purchase attempts and their observed outcomes, cancellation, expiry and claims in the existing private `statistics.db`. It complements personal `/market recent` and whole-market `/market admin recent`.

Permission: **`playershopguiplus.admin.log`**, default op and included in `playershopguiplus.admin`. It works from console and while dormant. Granting only this node does not grant trading, statistics, reload or enable/disable access. Explicit child denials win over an umbrella grant.

### Commands

| Example | Result |
| --- | --- |
| `/ah admin log` | Latest 100 audit records, newest first, four records per page. |
| `/market admin log sales 2` | Page two of observed completed purchases. |
| `/market admin log listings` | Newly created listings. |
| `/market admin log cancelled` | Cancelled listings, including owner and cancelling actor. |
| `/market admin log expired` | Expired listings waiting in Unclaimed items. |
| `/market admin log claims` | Single-item claims and collect-all stages. |
| `/market admin log failed` | Declined withdrawals and confirmed purchase compensation. |
| `/market admin log review` | Unknown purchase/claim outcomes requiring investigation. |
| `/market admin log transaction <uuid> [page]` | Recorded stages of one exact transaction or collect-all batch. Click the short ID on a record to run this. Hover shows the full command/UUID. |
| `/market admin log help` | Syntax, filters and interpretation. |

Use `all` to specify a page without a filter, for example `/ah admin log all 3`. Pages are positive integers up to 25; the displayed range may be smaller. Previous/Next links retain the filter or transaction UUID. Filtering happens before the 100-record limit, so unrelated activity cannot hide the latest matching results. Tab completion offers fixed filters and page 1; it never reads item names, player records or transaction IDs.

### What the stages mean

| Stage | Meaning |
| --- | --- |
| `LISTED` | Listing and terminal market receipt committed; analytics recording follows. Value is the asking total. |
| `PURCHASE_STARTED` | Final preflight passed and a withdrawal will be attempted. This is not payment or delivery proof. |
| `SOLD` | Payment responses and inventory delivery confirmed, with the terminal market receipt committed before analytics recording. Value is the actual purchase total, including a partial purchase's actual quantity. |
| `PURCHASE_FAILED` | Withdrawal declined; this path did not deliver items. |
| `PURCHASE_REFUNDED` | Failed purchase compensated with a confirmed buyer refund and seller-credit reversal where applicable. Excluded from completed-sale statistics. |
| `PURCHASE_REVIEW` | Payment, delivery, save submission or compensation has an unknown/unresolved outcome. Read the detail and server log; do not replay it. |
| `CANCELLED` / `EXPIRED` | Listing moved to Unclaimed items; this records its asking value, not proof of a tax refund. |
| `CLAIMED` | Single-item delivery verified and terminal market receipt committed before analytics recording. No money movement is implied. |
| `CLAIM_REVIEW` | Single-claim delivery or save outcome is uncertain. |
| `BATCH_STARTED` | Collect all requested; its UUID matches the durable claim journal. It is not proof of reservation or delivery. |
| `BATCH_CLAIMED` | Inventory delivery verified and claim journal finalized. |
| `BATCH_RETURNED` | Delivery was not attempted; reserved items returned to Unclaimed items. |
| `BATCH_REVIEW` | Unknown collect-all outcome; inspect the durable journal before recovery. |

Purchase stages share a transaction UUID. Collect-all stages use `one_mb_claim_batches.id`; the batch shows total quantity and listing count rather than every item payload. Since 036, listing creation, cancellation, expiry and single claims use their durable transaction UUID for audit correlation. Older 032–035 events retain their original observational IDs. Owner UUID, material and original listing timestamp provide context, not a guaranteed unique permanent listing identifier. Names use trusted local records and optional existing CMI records; UUIDs remain authoritative and visible on hover. No online identity lookup runs.

Insufficient funds, full inventories, invalid quantities, denied permissions and cancelled preflight events are rejected before `PURCHASE_STARTED` and are not logged as new attempts. This avoids a stream of redundant records from rejected clicks. Listing-fee failure paths, optional tax refunds, inventory snapshots and full item components are not new audit coverage. The [existing financial limitations](#storage-performance-and-coverage) and [claim recovery rules](#collect-all-unclaimed-items-030) still apply.

### Existing logs and data

The inherited `log.toConsole` and `log.toFile` options remain. Their customizable successful listing/purchase/cancellation messages use names/text and, for file output, append to `shops.log`. They are useful supporting context but lack the structured UUID/stage history needed by the new command. Build 032 does not add another duplicate text log or alter those legacy settings.

The new additive `stats_audit` table stores transaction UUID, stage, UTC timestamp, owner/buyer/actor UUIDs, vanilla material, quantity, decimal value/provider where applicable, listing timestamp, remaining quantity, bounded plain item name and outcome detail. Names/details are limited to 80 Unicode code points, with hidden/control characters removed. Rendering treats values as literal components, never MiniMessage commands. No credentials, full item payloads or player inventories are stored here. `stats_audit_meta` records when this installation started audit coverage.

`(transaction_id, phase)` is unique. A repeated recorded stage does not replace or duplicate the original. A completed sale/new-listing event, seller aggregate, optional sale name and audit outcome commit together in one SQLite transaction. An audit write failure rolls back that analytics transaction and marks a recording gap; it cannot reverse or block the already completed gameplay action. Standalone stages use the same bounded asynchronous worker as existing statistics. The original statistics v1 tables and market database/item formats stay intact.

Audit history starts with 032. Earlier recorded sales remain available in recent/statistics, but no old attempts, cancellations, expiry or claims are invented. No automatic deletion, retention cutoff, reset, export or recovery command is added. Back up and monitor the growing `statistics.db`. Latest-100 is a display/query limit, not deletion of older records.

### Limits and recovery

This is an **observational audit**, not a durable financial recovery ledger. Writes are queued off the server thread; a crash, saturated queue or disk error may lose records. `SOLD` includes confirmed provider responses and observed delivery, not an atomic commit across Vault, Minecraft player data and marketplace storage. A `STARTED` record without a later outcome may represent interruption or missing audit data; it never authorizes a refund or retry. Build 036 correlates these observations with the same UUID in its separate durable transaction journal. That journal controls admission and persistent holds; analytics does not. Investigate both balances, inventories, listings and durable evidence before repair or retry. The durable [collect-all journal](#collect-all-unclaimed-items-030) remains the authority for batch recovery.

Reads have a three-second SQL timeout and commands a four-second reply deadline. A five-second cache shares pending reads, with at most 128 cached filter/transaction queries and bounded pending replies. Replies return to the main thread and recheck the sender's permission and connection. Logging uses the existing 1,024-operation queue and fault reporting; a failed writer needs its cause corrected and a clean restart. Read failures do not poison the recorder.

Use a stopped, coordinated jar/market/economy/player-data backup for deployment. Older jars ignore the additive audit tables; keep the file on downgrade and record the audit coverage gap for time spent on an older jar. Never restore stale market/economy data just to restore analytics. The [order, claim and fee rollback precautions](#upgrade-an-existing-market) still apply.


## Player details and PlaceholderAPI (033)

Build 033 introduced the pastel, non-italic **Your market** head on the main menu. Build 035 adds the same built-in personal summary at the bottom-left of every market menu, unless disabled for that menu. Hover to see your name, active listings, entries ready to collect, occupied listing slots and your permission-based limits. It is a read-only information item; clicking it does not run a command or move anything. Your shop and Unclaimed items keep their existing buttons. Personal history remains `/market recent` (or `/ah recent`).

Counts are **listing entries**, not individual stack quantities. The general listing limit counts all retained entries, including cancelled and expired listings. The unclaimed limit blocks new listings when reached; it does not delete overflow or older items. Collecting unlisted items frees their slots. These details describe capacity, not a guarantee that a new listing will pass the other selling checks.

The viewer's actual server UUID selects their listings, cached skin and external placeholder context, including Floodgate/Bedrock players. The existing local player/CMI skin cache supplies complete textures; a missing skin remains a plain head. The market observes the connected viewer’s existing local profile before rendering and preserves the complete texture property and signature in memory. Java-client visual acceptance remains pending. Rendering does not wait for database work, query balances or request a remote identity; observed skins retain the existing background persistence path. No new commands, permissions, exported placeholders or storage migration are introduced. Each menu retains its existing access checks; the informational head grants no additional access.

## Menu configuration

`menu.yml`, `menu.main.buttons.playerDetails`:

```yaml
playerDetails:
  enabled: true
  slot: 36
  item:
    material: PLAYER_HEAD
    quantity: 1
    name: "<accent><bold>Your market"
    lore:
      - "<label>%player%"
      - "<body>Active listings: <accent>%active%"
      - "<body>Ready to collect: <accent>%unclaimed%"
      - "<body>Listing slots used: <accent>%used% / %limit%"
      - "<muted>Includes cancelled and expired listings."
      - "<body>Unclaimed listing limit: <accent>%unclaimedlimit%"
      - "<muted>Your history: /market recent"
```

Slots are zero-based; 36 is bottom-left in the default five-row main menu. From build 035 the effective slot is fixed to bottom-left for the normalized menu size, and the icon material is normalized to `PLAYER_HEAD`; conflicting controls are relocated rather than hiding the head. The saved `slot` and item definitions are not rewritten. Missing sections use built-in defaults. Set `buttons.playerDetails.enabled: false` in a particular menu to hide its head deliberately. Only the main menu uses the custom name/lore template shown above; other menus show built-in local details.

This title and lore accept MiniMessage, the existing 1MB palette and legacy colours. Italics are forcibly removed. Templates are bounded to 512 codepoints each and the first 16 lore lines. Menu file changes require a normal restart, as with other menu layouts; `/market admin reload` does not reload `menu.yml`.

| Local token | Value in this head only |
| --- | --- |
| `%player%` | Viewing player's current real name |
| `%active%` | Their active listing entries |
| `%unclaimed%` | Their cancelled and expired entries |
| `%used%` | All their retained listing entries |
| `%limit%` | Effective general listing limit from existing permission tiers |
| `%unclaimedlimit%` | Effective unclaimed limit from existing permission tiers |

Local counts and limits are refreshed each time the menu is rendered. They work with no PlaceholderAPI installation or expansion.

## Optional PlaceholderAPI consumption

Optional PlaceholderAPI consumption remains restricted to **the main-menu player-details head's visible title and lore**, including in build 035. The heads on other menus use built-in local details only. No other menu, listing name/lore, chat message, inventory title, command, price, identity decision or permission template receives general PlaceholderAPI expansion. This plugin does not register a PlaceholderAPI expansion or export `%market_*%` tokens.

The optional dependency is PlaceholderAPI; build 033 compiles against its official **2.12.3** API and tests that version. It is compile-only and is not bundled. A matching installed expansion/provider is also required for each selected token. Neither the plugin nor the test deployment downloads or installs expansions.

In `config.yml`:

```yaml
playerDetails:
  placeholderAPI:
    enabled: false
    allowed: []
    fallback: "Unavailable"
```

To opt in, choose reviewed fast, local/cached placeholders, set `enabled: true`, and list each exact token in `allowed`. Then put the same token in the main-menu head's name or lore. Apply the `config.yml` settings with `/market admin reload`; restart after editing `menu.yml`.

For example, with the PlaceholderAPI **Player expansion** already installed, allow `['%player_name%']` and add a lore line `<body>Player: <accent>%player_name%`. This illustrates external substitution; the built-in `%player%` is sufficient for names. Other providers, including CMI, require their own installed expansion and individually verified token. Their arbitrary tokens are not certified by testing the generic bridge.

Only full tokens matching `%[a-z0-9]+_[A-Za-z0-9_]{1,100}%` are eligible. At most 16 unique valid entries are accepted in configured order; relational `%rel_*%`, bracketed/nested arguments and malformed entries are excluded. Tokens not in the allowlist are never sent to PlaceholderAPI. Missing, disabled, unresolved, blank or failing values use the configured fallback. Unsupported token syntax stays literal. Fallback text is also bounded and literal.

Each unique eligible token is resolved once per viewing UUID and cached for **five seconds**, with at most **256 viewers** retained in memory. Reopening does not extend the expiry. A configuration reload clears the cache; provider disable or replacement invalidates it before reuse. There is no persistent external-value cache or periodic polling. Built-in details remain current independently of the external cache.

Results are inserted once as plain Adventure components. Returned MiniMessage, URLs, command tags and nested placeholders remain literal text. Legacy colours and control characters are removed; each result is capped at 128 codepoints. Staff control colour in the trusted template, and even explicit italics there are removed from the tooltip. Tokens inside MiniMessage click/hover arguments are not evaluated.

Expansion callbacks run on the server thread because arbitrary expansions may access Bukkit state. **Choose only trusted expansions that use already loaded data.** This bridge cannot make a third-party blocking/network lookup safe or preempt its first call. If callbacks throw or the callback batch exceeds 25ms, external resolution pauses for 60 seconds, logs a bounded warning and uses fallbacks. No returned value is used for money movement, ownership or access checks.

`/market debug hooks` reports the configured allowlist count, activation/pause state and cache size without printing player values. `/market debug placeholders` documents the six local head tokens and limited external scope.

The local build 070 provider checks included PlaceholderAPI 2.12.4-DEV-270 on macOS with Paper 26.4.1 and Java 27. Test individual expansions separately. Graphical first-menu head rendering still requires client verification.

## Reference Links

- [Player guide](/player-guides/other-server-features/player-shop-gui-plus/)
- [Curated source notes](https://github.com/mrfdev/1MB-Plugins-Docs/tree/main/catalog/other-server-features/player-shop-gui-plus/)
- [Official plugin documentation](https://docs.brcdev.net/#/playershopgui/commands-permissions)
