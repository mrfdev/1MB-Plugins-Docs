---
title: "PlayerShopGUIPlus Guide"
description: "Buy and sell items with other players, request supplies, compare prices and track favourite shops."
editUrl: "https://github.com/mrfdev/1MB-Plugins-Docs/edit/main/catalog/other-server-features/player-shop-gui-plus/player-guide.md"
---

**Live on 1MoreBlock · Build `070` · 1 January 2027**

`1.43.0-052-j25-26.4.1` → `1.43.0-070-j25-26.4.1`

Open `/market` or `/ah` to trade with other players. The server shop uses `/buy`.

## Market update in build 070

You can now request items, sell part of a stack and see exactly how much you’ll pay at checkout.

- **Need supplies?** [Post a buy order](#ask-other-players-for-items) and let other players fill it in batches, even while you’re offline.
- **Looking for a deal?** [Find the material in your hand](#find-items-and-shops), [sort by price or expiry](#compare-offers-and-buy) and [check what buyers actually paid](#check-price-history).
- **Selling part of a stack?** [Choose a quantity and review the total](#sell-a-stack-or-part-of-it). Check your fee and listing duration before you confirm.
- **Running a shop?** [See sales, free slots and expiring listings](#check-your-shop-and-relist-an-expired-offer) and relist expired items from your returns.
- **Planning a build?** [Save favourite shops, watch materials and set shopping targets](#save-shops-and-plan-a-build). Alerts are optional.
- **Need help?** [Find commands by task](#find-a-command) or [check a payment or pickup](#check-a-waiting-or-held-transaction).

## Getting started

1. Open `/ah` and choose **Browse all items** or **Search & Browse**.
2. To sell, hold a stack and choose **Sell held item** when available. **`/ah sell 500` immediately lists the entire stack for $500 total.**
3. For items you ordered, use `/ah request mine`. For expired or cancelled listings, use `/ah unclaimed-items`.
4. Try `/ah help` for clickable suggestions, or jump to the [command list](#commands).

## Ask other players for items

Need 5,000 stone bricks for a build? Try `/market request stone_bricks 5000 1250` to offer **$1,250 total**. The command opens a private review. Leave out the total to see a [suggested price](#check-price-history). Only **Confirm fund** reserves your money.

1. Choose **Request items** in `/market shop-tools` or run `/market request`. Pick 1 to 5,000 items. **Held material** uses the type only. Try `/market request diamond_chestplate` to choose enchantments.
2. **Set your total last.** Changing the quantity or enchantments recalculates the suggested bid. You can offer your own price with up to two decimal places and at least $0.01 per item. If you’re short, the panel shows how much you need.
3. Review the item, quantity and total within **60 seconds**. Confirm to reserve the full amount for up to **72 hours**. You can have up to ten open or uncollected orders.
4. Open `/market request mine` to collect deliveries or cancel the unfilled part. Collect smaller amounts if your inventory is full. Pickup may switch AutoSell off. You’ll get a reminder when you reconnect if you have items waiting.

Cancellation or expiry refunds the unfilled portion. Deliveries you’ve paid for stay available. For example, if players supply 3,000 of those bricks before you cancel, you keep the 3,000 bricks and get $500 back.

### Supply another player’s order

Open `/market request browse`. Filter with `/market request browse stone_bricks` or `/market request browse held`. Choose an order and review the quantity and payout. You can supply part of an order if you have selling access. You cannot supply your own order.

Keep new items with exactly the listed enchantments in your main inventory or hotbar. Damage, custom names, prior anvil work and extra item data can prevent a match.

## Find items and shops

Your search words and `cancel` stay private while a market prompt is active.

Open **Search & Browse** to find an offer or a shop. **Refresh** repeats your item or shop search to include new matches.

| Choice | Icon | What it does |
| --- | --- | --- |
| Search items | Paper | Type any keyword in chat, including custom names such as `magic box`. |
| Find held material | Spyglass | Find offers for the material in your hand. You keep the item. |
| Search player shops | Player head | Search a player or shop name in chat. |
| Browse player shops | Green copper chest | Browse player shops. |
| Browse categories | Chest | Browse categories, including **Storage & Containers** and **Collectibles**. |

Enchanted books remain in **Miscellaneous** for now. **Other** catches items that do not match a configured category.

For direct search, `/ah search blue` matches materials such as blue wool and blue stained glass. A complete name such as `/ah search blue_wool` selects exactly that material. Press **Tab** for vanilla material suggestions. Use underscores instead of spaces. Searches ignore capitalization and accept `minecraft:blue_wool`. Paging, sorting and refresh keep your search. A valid material with no offers opens an empty menu you can refresh later.

Material search ignores custom names. `/ah search stick` finds all sticks, including one named `magic box`. The GUI's private **Search items** prompt can match `box`. Player-created names never become command suggestions.

Type the displayed cancellation word, normally `cancel`, to leave a chat prompt. It has no slash and does not cancel a listing. An unanswered prompt closes after **two minutes** and normal chat resumes. The market buffers a limited amount of chat and reports if older messages were omitted. An accepted material-search command also ends a pending prompt.

## Compare offers and buy

- Right-click **Change Item Order** on active offers to cycle through cheapest per item, most expensive per item, expiring soon and your saved time order. Left-click to return to time order. Another left-click switches between newest and oldest first. Only the time preference is saved.
- Check the seller, quantity, unit price, total and time left. A figure marked `≈` is rounded. The **Buy** button shows your selected quantity and the full price. For example, 16 of 32 items listed for $80.50 cost **$40.25**.
- A payment can stop if either account would exceed its limits. Check the quantity and message. If you see a review reference, [contact staff before trying again](#check-a-waiting-or-held-transaction).

<a id="check-prices-and-get-help-with-a-hold"></a>

## Check price history

Click the **clock** at checkout to see the last 30 days of completed sales for that exact item. Checking the price leaves your purchase unconfirmed. For a custom item use `/market price-history held 7d`. For plain stone use `/market price-history stone 24h`. Choose `24h`, `7d` or `30d`. The default is 30 days. Each currency shows how many sales and items were counted, the average per item and the range. A warning means the available records are incomplete.

For plain items, you may also see two optional price references. **CMI worth** is the base sell value. **Shop buy** shows your catalogue price. You may still see it when the shop has paused purchases. Neither estimate guarantees a trade. Rank bonuses, limits or a later price change can affect what you receive or pay. For an enchanted or custom item, use its own completed sales.

For a buy order, the suggested total uses the average paid per matching item in the past 30 days. Without reliable sales, a pair of comparable server prices can supply a midpoint for plain items. Otherwise the starting guide is one per item plus one per enchantment level.

For example, with a sell value of 1.01 and shop price of 2.00, three stone have references of 3.03 and 6.00. Without reliable sales the suggested total is 4.52. You can offer 2.00 instead. **Review estimate** opens another preview. Only **Confirm fund** reserves your chosen total. A per-item figure marked `≈` is rounded.

## Sell a stack or part of it

1. Hold the stack, open `/ah` and choose **Sell held item**. This option appears when the wizard is enabled and you can sell.
2. Select **1**, **16**, **32** or **Full stack** when available. Use the smaller adjustments for other amounts. **Next** takes you to the price.
3. Choose **Type a total price in chat** and enter a number privately, such as `80.50`. Type the displayed cancellation word to keep the previous price. A prompt expires after two minutes. Wait for a new prompt before typing again.
4. Check the quantity, total, fee and duration. Only **List** submits the offer. Keep the same stack in your hand throughout.

The shortcut `/ah sell 80.50` still lists the **entire held stack immediately** for $80.50.

## Check your shop and relist an expired offer

Open `/market my-shop` and hover over the summary book. It shows open listings, free slots, listings ending in the next 24 hours and items to collect. A return still uses a slot. Left-click for seven days of gross sales by currency and up to five recent sales while you were offline. Times are in UTC. You can also use `/market my-shop sales`.

Right-click the summary book or use `/market unclaimed-items` to open returns. Opening the menu leaves every item in place. **Left-click** an item to collect it. **Right-click** an expired listing to review a new price for the whole stack if you can use the selling wizard. Check the fee and duration before you confirm. A cancelled listing can only be collected.

If you hit a listing limit, the message breaks down your used slots into active listings and returns awaiting collection. Collect returns to free slots.

## Save shops and plan a build

Choose **Lists and alerts** on the main menu or type `/market shop-tools`. Your shortcuts are private.

| To do this | Try this |
| --- | --- |
| Save a shop | Click the star in another seller's shop, then use `/market favourite-shops` to revisit it. |
| Watch a material | Hold it and use `/market watch-list add held`. Use `/market watch-list` to find offers. |
| Plan a building project | Use `/market shopping-list set oak_log 128`, then `/market shopping-list add oak_log 32` to bring the target to 160. Open `/market shopping-list` and click the material to browse offers. |
| Get alerts while online | Use `/market shop-alerts watches on` for watched materials or `/market shop-alerts shops on` for favourite shops. |
| Silence both | Use `/market shop-alerts off`. You keep your lists. |

Each list has room for 48 entries. Use **Remove** on an entry to take it off the list. Shopping targets stay until you change them. They never reserve stock or spend money. Alerts start off and are limited to one every 30 seconds across both lists. You may miss offers while the limit applies or you are offline.

<a id="buy-cancel-claim-and-search"></a>

## AutoSell, cancellations and returns

To buy, inspect the item's quantity, seller and price, select a quantity and confirm the displayed cost. A partial purchase costs the corresponding proportion of the listing total. Check custom names, enchantments, damage and container contents, and leave enough inventory space.

If **1MB-Library AutoSell** is on, confirming a valid purchase or picking up an order can switch it off. You will see a message if the market turns it off. Browsing the market leaves it alone. AutoSell stays off even if the purchase later fails. If the safety check fails, nothing is purchased. Contact staff if the problem persists.

Use `/autosell` to check your setting. When you are ready, `/autosell toggle` can turn AutoSell back on. Check your inventory first, since enabling it may sell eligible items.

<a id="clicked-your-own-listing"></a>

To cancel your own listing, right-click it by default and confirm. Clicking your own listing as if buying also offers green **OK** to keep it listed and return, or orange **Cancel listing** to remove the offer. Cancellation moves it into **Unclaimed items**. You can cancel even with a full inventory.

To collect returned listings, open **Unclaimed items** and choose one listing, or use the **Collect all** hopper across every page. Each listing returns in full or stays available. Smaller listings may fit after a larger one is skipped. Nothing is dropped on the ground. Make room and collect again.

Expired and cancelled listings have **no automatic deletion timer**. They stay available until collected, unless an interrupted transaction needs staff review. Reaching the unclaimed limit blocks new offers. Existing listings can still expire and move to returns.

Wait for the success message before treating a listing, purchase, cancellation or collection as complete. If a transaction needs staff review, [copy its reference](#check-a-waiting-or-held-transaction) and contact staff. Repeating clicks, reconnecting or restarting does not bypass a hold.

## Check a waiting or held transaction

If a payment or collection stops, use `/market my-holds` or `/ah my-holds`. You see up to five of your own actions per page. Choose **Next** or type `/market my-holds 2` for the next page. If the list changes and the page disappears, choose **First**.

- **Waiting** means the market is still working. Give it time to finish.
- **Held** means staff need to investigate. Choose **Copy** beside that action and share the reference privately with staff. If copying is unavailable, send the full reference shown in chat. Do not retry the action.

You can find the reference again after reconnecting. Opening a page or copying a reference leaves your items and balance alone.

## Find a command

Type `/market help` or `/ah info` and choose a topic. For example, `/ah help lists` shows how to track materials and mute alerts. You see the topics you can use. Clicking a topic opens help. Clicking a command puts it in chat so you can finish it before pressing Enter.

| Goal | Try |
| --- | --- |
| Find an offer or a player shop | `/market help buy` |
| List an item or check the selling syntax | `/market help sell` |
| Request supplies or find an open order | `/market help requests` |
| Save shops, track materials and manage alerts | `/market help lists` |
| Check prices and sales | `/market help history` |
| Find cancelled listings, pickups and held transactions | `/market help returns` |

Try typing `/ah request diamond_sword 1 auto sha` and press Tab. Choose `sharpness:5`, then add a comma and type `men` for a compatible second enchantment. Sending the draft opens a review. Only **Confirm fund** reserves money. For a building project, try `/market shopping-list set stone ` followed by Tab for quantity ideas. A list never buys anything.

<!-- Preserve previously published update links. -->
<a id="the-market-update-build-006"></a>
<a id="the-market-update-build-007"></a>
<a id="the-market-update-build-008"></a>
<a id="the-market-update-build-009"></a>
<a id="the-market-update-build-010"></a>
<a id="the-market-update-build-011"></a>
<a id="the-market-update-build-012"></a>
<a id="the-market-update-build-013"></a>
<a id="the-market-update-build-014"></a>
<a id="the-market-update-build-015"></a>
<a id="the-market-update-build-016"></a>
<a id="the-market-update-build-017"></a>
<a id="the-market-update-build-018"></a>
<a id="the-market-update-build-019"></a>
<a id="the-market-update-build-020"></a>
<a id="the-market-update-build-021"></a>
<a id="the-market-update-build-022"></a>
<a id="the-market-update-build-023"></a>
<a id="the-market-update-build-024"></a>
<a id="the-market-update-build-025"></a>
<a id="the-market-update-build-026"></a>
<a id="the-market-update-build-027"></a>
<a id="the-market-update-build-028"></a>
<a id="the-market-update-build-029"></a>
<a id="the-market-update-build-030"></a>
<a id="the-market-update-build-031"></a>
<a id="the-market-update-build-032"></a>
<a id="the-market-update-build-033"></a>
<a id="the-market-update-build-034"></a>
<a id="the-market-update-build-035"></a>
<a id="the-market-update-build-036"></a>

<a id="the-market-update-build-037"></a>

<a id="the-market-on-build-037"></a>

<a id="the-market-on-build-038"></a>

<a id="the-market-on-build-040"></a>
<a id="the-market-on-build-049"></a>
<a id="commands-after-the-update"></a>

## Commands

Use `/market` or `/ah` with the same arguments. If another shortcut intercepts `/ah`, use `/market` and tell staff.

| Command | What it does | Example |
| --- | --- | --- |
| `/market` | Open the player market. | `/ah` |
| `/market info` | Get an introduction and a link to this guide. | `/ah info` |
| `/market help [topic]` | Find commands you can use by task. | `/ah help requests` |
| `/market request` | Start a buy order and review the total. | `/ah request` |
| `/market request <material> [quantity] [total]` | Preview a bid for a specific item. | `/ah request stone_bricks 5000 1250` |
| `/market request browse [material]` | Find other players’ orders to supply. | `/ah request browse held` |
| `/market request mine` | Collect deliveries or cancel the unfilled part. | `/ah request mine` |
| `/market search <material or keyword>` | Search for materials by name. | `/ah search blue` |
| `/market <name>` | Open a shop using the player’s real username, including any Bedrock prefix. | `/ah Steve` |
| `/market price-history [material] [period]` | Check completed sales for a plain or held item. | `/ah price-history held 7d` |
| `/market sell` | Open the selling wizard when enabled. | `/ah sell` |
| `/market sell <price>` | Immediately list the whole held stack for this total. | `/ah sell 80.50` |
| `/market sell <quantity> <price>` | Sell a specific quantity. This can list immediately. | `/ah sell 16 800` |
| `/market my-shop` | Check active listings, free slots and returns. | `/ah my-shop` |
| `/market my-shop sales` | See seven days of gross sales and recent offline sales. | `/ah my-shop sales` |
| `/market unclaimed-items` | Collect returns or review an expired listing for relisting. | `/ah unclaimed-items` |
| `/market shop-tools` | Open your private lists, alerts and market shortcuts. | `/ah shop-tools` |
| `/market favourite-shops` | Revisit a shop you starred. | `/ah favourite-shops` |
| `/market watch-list` | Browse offers for watched materials. | `/ah watch-list` |
| `/market shopping-list` | Check your building targets and find offers. | `/ah shopping-list` |
| `/market shop-alerts` | Manage online alerts for materials and shops. | `/ah shop-alerts` |
| `/market recent [sales\|purchases] [page]` | See your own sales and purchases. | `/ah recent purchases 2` |
| `/market my-holds [page]` | Check waiting actions and copy private review references. | `/ah my-holds` |

`start` and `s` are shortcuts for `sell`. Use plain prices such as `12.50`, without currency signs, commas or suffixes. The market rejects invalid prices, empty hands and quantities outside its limits. Buying, cancelling a listing and collecting a return use menus.

## Your menu and recent history

Hover over **Your market**, bottom-left, for your active listings, returns and limits. It always describes you, even inside someone else's shop. **Close** is the barrier bottom-right, with **Back** immediately beside it. These buttons leave a trade unconfirmed. The main menu has no Back button.

Lists normally show up to **28 entries per page**. Use Previous and Next for the rest. **Change Item Order** starts with newest listings first and remembers your choice if you switch to oldest first, including across normal restarts. This applies to shops, categories, item search and unclaimed items. Returns only offer time sorting.

`/ah recent` shows separate **Recent sales** and **Recent purchases** sections for your own player identity. If you have only bought items, sales says none. Use `/ah recent sales`, `/ah recent purchases`, or a page number such as `/ah recent purchases 2`. Each section shows five entries per page from your latest 100, with item, quantity, total paid, buyer, seller and UTC time. Updates can take five seconds. Staff have a separate whole-market view. Ordinary `/ah recent` stays personal even for staff.

History begins when tracking was installed. The market flags known gaps in its records.

## Limits, fees, and display settings

Each stack you list takes **one listing slot**. Expired and cancelled entries occupy capacity until collected. Listing duration controls how long an item stays on sale.

When enabled, a listing fee is charged separately from the buyer's price. The market keeps the original fee on record through restarts and partial sales. Relisting confirms a new fee. Selling, cancelling or letting an offer expire does not refund its listing fee.

Staff configure limits, allowed items, worlds, game modes, the cancellation word and number display. Rounded or abbreviated prices do not change transaction amounts. See the [staff settings reference](/staff-reference/other-server-features/player-shop-gui-plus/#hidden-configuration-options) for defaults and examples.

## If something looks wrong

- **No access?** Use `/ah help` and ask staff to check your market/sell grants and world or game-mode restrictions. Help and info require no market access.
- **Listing disappeared?** Refresh the menu. Check your recent sales and Unclaimed items.
- **Unknown seller or generic head?** The market uses local names and skins. It can show a player ID when the name is unknown, or a default head while a skin loads. The displayed name and skin never determine who owns a listing or gets paid.
- **Market paused?** Staff have paused menus and trading. Offers and returns remain stored. Help, info and personal recent history still work. You can also check `/market my-holds` once the market data has loaded. Deadlines stay unchanged. Overdue offers move to Unclaimed after reopening.
- **Payment, delivery or refund needs review?** Contact staff privately with the time, item, quantity, price, message and reference ID. Do not try to bypass the hold or request duplicate replacements.

## More help

Use `/ah help`. The [staff reference](/staff-reference/other-server-features/player-shop-gui-plus/) covers permissions, setup, configuration, placeholders and operations.

1MoreBlock maintains this custom version of [brc's PlayerShopGUIPlus](https://www.spigotmc.org/resources/playershopguiplus.37707/) for Paper 26.4.1. The vendor's [command reference](https://docs.brcdev.net/#/playershopgui/commands-permissions) describes its own version. Use this guide for the commands on 1MB.

<a id="current-live-commands-build-001"></a>

<a id="historical-commands-build-001"></a>

**Returning from an older version?** The old `/playershop`, `/pshop`, `/playershops` and `/pshops` commands have retired. Start with `/market help`. Remember that a single number after `/ah sell` is the total price for your entire held stack.

## Reference Links

- [Staff and technical reference](/staff-reference/other-server-features/player-shop-gui-plus/)
- [1MoreBlock feature notes](https://github.com/mrfdev/1MB-Plugins-Docs/tree/main/catalog/other-server-features/player-shop-gui-plus/)
- [Official plugin documentation](https://docs.brcdev.net/#/playershopgui/commands-permissions)
