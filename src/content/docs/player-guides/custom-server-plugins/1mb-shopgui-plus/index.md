---
title: "1MB Shop Guide"
description: "Browse and buy approved vanilla survival items through the 1MoreBlock /buy menu."
---

Use `/buy` to browse and buy approved vanilla survival items on 1MoreBlock. The shop is buy-only: use the server's CMI selling features when you want to sell items back.

## Quick start

1. Run `/buy` to open the survival shop index.
2. Choose a category and browse its pages.
3. Click an item, choose an amount, and confirm the purchase.
4. Use the previous, next, and back controls to navigate.

On the amount screen, use a regular left or right click to confirm.
Shift-clicks cannot press that button. If a shop allows direct purchases,
selecting a listing can charge you immediately.

The head in the lower-left corner shows your balance and any enabled
personal shop summary. It shows your skin when its texture is already
available. Otherwise it appears as a plain head. Empty spaces inside
normal category pages are intentional. Light-blue panes form the border.

## Player commands

| Command | What it does | Example |
| --- | --- | --- |
| `/buy` | Opens the survival shop index. | `/buy` |
| `/buy info` | Explains the shop and links back to this guide. | `/buy info` |
| `/buy help [page]` | Lists the shop commands available to your permissions. | `/buy help 2` |
| `/buy search [query] [page]` | Searches accessible listings by material, name, or item ID. | `/buy search oak log` |
| `/buy favorite [open\|status\|set [shop] [page]\|clear]` | Saves or opens one accessible shop page. | `/buy favorite set` |
| `/buy recent` | Shows up to eight newest retained successful purchases. | `/buy recent` |
| `/buy rebuy` | Reopens your newest retained purchase's current listing without buying it. | `/buy rebuy` |
| `/buy sale` | Shows the current announced discount and time remaining. | `/buy sale` |
| `/buy worth [material] [page]` | Shows accessible buy listings for your held item or a named material. | `/buy worth diamond` |
| `/buy stats [today\|7d\|30d\|90d\|all]` | Shows your retained purchase summary when statistics are enabled. | `/buy stats 30d` |
| `/buy <shop> [page]` | Opens a known accessible shop and page directly. | `/buy survival_blocks 2` |

## Search and prices

`/buy search` shows the item, current price per item, shop, page, slot, and listing quantity. Hold an item and run `/buy search` without a query to find that vanilla material. Click a result's location to open its current accessible listing. `/buy worth` lists every accessible place where the exact item can be bought. Your current buy-price modifiers and any active sale are included.

The [searchable public price catalogue](./price-catalogue/) compares the static configured shop price with CMI Worth. Its snapshot dates from 11 August 2026 and does not include later catalogue additions. Use `/buy search` or `/buy worth` for current accessible listings and prices, including your modifiers and any active sale.

## Favorites and recent purchases

Visit a shop page, close the menu, and use `/buy favorite set` to save it. Use `/buy favorite` to return, `/buy favorite status` to view the bookmark, or `/buy favorite clear` to remove it. You can also save a specific page with `/buy favorite set <shop> [page]`. If the saved page is removed, direct opening is disabled, or you lose shop access, opening the favorite clears it and returns you to the normal shop. Temporary world or gamemode restrictions leave the favorite saved.

`/buy recent` shows delivered quantities and the totals you paid. `/buy rebuy` only opens the latest purchase's current listing so you can review today's price and confirm normally. Both need available retained purchase history. `/buy stats all` also means retained history, not necessarily your lifetime activity.

## Amounts, limits, and sales

Where available, the chest between Confirm and Cancel is **Buy Maximum Affordable**. Hover over it to review the estimated quantity and total before clicking. Clicking starts the purchase immediately. The shop recalculates the largest amount that fits your balance, inventory space, daily caps, and the listing's limits.

Some listings have daily, lifetime-item, or one-time purchase limits in addition to global daily caps. A rejected order is not partially filled. `/buy sale` shows an announced discount and its remaining time; the normal price returns when the sale ends. The shop rechecks the price when you buy.

## Purchase safeguards

A completed purchase should charge the displayed total once and deliver the complete amount once. If you lack money or inventory space, it should fail without partial delivery.

Turn AutoSell off before buying. If it is on, the shop blocks the purchase and
asks you to run `/autosell toggle`. Wait for AutoSell to confirm that it is off,
then buy again. AutoSell can sell eligible items already in your inventory,
including purchased items, if you turn it on again later.

If AutoSell changes while a purchase is processing, the shop cancels before delivery. If you were already charged, it attempts a checked refund. Only a refund confirmation means the shop verified that refund; an uncertain outcome requires staff review. If buying is blocked by an interrupted purchase, give staff the transaction ID shown instead of repeatedly retrying.

Generous daily limits can cap total effective money spent and total items delivered. A purchase that would exceed a limit is rejected completely. Failed, cancelled, unaffordable, or undeliverable purchases do not use allowance.

## Common messages

- **No permission:** the command, shop, or item is not available in your current context.
- **Shop not loaded:** the catalogue is still loading or failed to publish; try again later and tell staff if it persists.
- **No search result:** shorten the search or use the vanilla material name.
- **Not enough money/full inventory:** change the amount, make space, or add funds.
- **AutoSell is on:** run `/autosell toggle` to turn it off before buying.
- **AutoSell is finishing a request:** wait and retry; do not toggle it back on.
- **AutoSell changed:** the purchase was cancelled; check that AutoSell is off before retrying.
- **Purchase refunded:** the shop confirmed that the cancelled purchase's money was returned.
- **Daily limit:** use the remaining allowance shown or wait for its displayed reset time.
- **Listing limit:** this item reached its own daily, lifetime, or purchase-count allowance.
- **Purchase recovery required:** contact staff with the transaction ID; an earlier purchase needs review before buying can resume.
- **Statistics unavailable:** buying can still work while optional local statistics are loading or disabled.

Report a wrong price, duplicate charge, missing delivery, movable menu item, or other problem to staff with the shop, page, item, and approximate time.

## Reference Links

- [Staff and technical reference](/staff-reference/custom-server-plugins/1mb-shopgui-plus/)
- [Searchable price catalogue](./price-catalogue/)
- [Technical overview](/staff-reference/custom-server-plugins/1mb-shopgui-plus/technical-overview/)
- [Technical documentation folder](https://github.com/mrfdev/1MB-Plugins-Docs/tree/main/project-docs/1mb-shopgui-plus/docs/)
