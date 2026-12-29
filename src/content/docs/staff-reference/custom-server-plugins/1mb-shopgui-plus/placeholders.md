---
title: "1MB Shop placeholders"
description: "Public-safe 1mb shop placeholders for 1MB Shop."
---

Native `onembshopgui` placeholders work in supported shop presentation. With PlaceholderAPI installed and `placeholderApi.enabled: true`, ShopGUIPlus registers the `onembshopgui` expansion and resolves other installed expansions in supported templates, including CMI values such as `%cmi_user_world%`. If another plugin already owns `onembshopgui`, the shop logs the conflict and keeps native and external template resolution available.

## Global and player

| Placeholder | Value |
| --- | --- |
| `%onembshopgui_global.status.loaded%` | Whether the current catalogue is published. |
| `%onembshopgui_global.version%` | Plugin version. |
| `%onembshopgui_global.default_shop%` | Valid configured default shop ID. |
| `%onembshopgui_global.placeholderapi.registered%` | Whether the expansion is registered. |
| `%onembshopgui_player.name%` | Viewing player name. |
| `%onembshopgui_player.uuid%` | Viewing player UUID. |
| `%onembshopgui_player.world%` | Viewing player's world when online and resolved on the server thread. |
| `%onembshopgui_player.balance%` | Formatted current/default shop balance when online and resolved on the server thread. |
| `%onembshopgui_player.balance_raw%` | Unformatted finite balance under the same conditions. |

## Announced sale

| Placeholder | Value |
| --- | --- |
| `%onembshopgui_global.rate.active%` | Whether a sale is active. |
| `%onembshopgui_global.rate.id%` | Active sale ID, or empty. |
| `%onembshopgui_global.rate.discount_percent%` | Active discount percent, or `0`. |
| `%onembshopgui_global.rate.multiplier%` | Effective sale multiplier, or `1`. |
| `%onembshopgui_global.rate.remaining%` | Compact time remaining, or empty. |
| `%onembshopgui_global.rate.ends_at%` | ISO-8601 expiry timestamp, or empty. |

## Personal statistics

The following suffix groups are available when the local statistics service has data:

- `%onembshopgui_player.stats.today.purchases%`, `.items%`, `.spent%`, `.spent_raw%`, and `.failures%`.
- `%onembshopgui_player.stats.total.purchases%`, `.items%`, `.spent%`, `.spent_raw%`, and `.failures%`.
- `%onembshopgui_player.stats.last.material%`, `.amount%`, `.spent%`, and `.spent_raw%`.

## Current GUI context

| Placeholder | Value |
| --- | --- |
| `%onembshopgui_menu.type%` | Current menu type. |
| `%onembshopgui_shop.id%` | Current shop ID. |
| `%onembshopgui_shop.name%` | Current rendered shop name. |
| `%onembshopgui_page.current%` | Current page. |
| `%onembshopgui_page.total%` | Shop page count. |
| `%onembshopgui_item.id%` | Current item ID. |
| `%onembshopgui_item.name%` | Current item name. |
| `%onembshopgui_item.material%` | Current Bukkit material. |
| `%onembshopgui_item.amount%` | Displayed or selected amount. |
| `%onembshopgui_item.buy_price%` | Formatted effective price for the amount. |
| `%onembshopgui_item.buy_price_raw%` | Unformatted finite effective price. |

For PlaceholderAPI callers, GUI values require a matching open shop menu and a server-thread request. Missing context resolves to empty text. Placeholder results are inserted as literal presentation data.

## Reference Links

- [Staff overview](/staff-reference/custom-server-plugins/1mb-shopgui-plus/)
- [Player guide](/player-guides/custom-server-plugins/1mb-shopgui-plus/)
