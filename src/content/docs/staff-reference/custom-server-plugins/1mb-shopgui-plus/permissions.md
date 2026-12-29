---
title: "1MB Shop permissions"
description: "Public-safe 1mb shop permissions for 1MB Shop."
---

| Permission | Intended scope | Purpose |
| --- | --- | --- |
| `shopguiplus.shop` | players | Open the shop and accessible pages. |
| `shopguiplus.info` | players | View `/buy info`. |
| `shopguiplus.help` | players | View permission-filtered help. |
| `shopguiplus.search` | players | Search accessible listings. |
| `shopguiplus.favorite` | players | Save and open one accessible shop page. |
| `shopguiplus.rebuy` | players | Reopen the latest retained purchase's listing without buying. |
| `shopguiplus.worth` | players | Inspect accessible buy prices. |
| `shopguiplus.stats` | players | View personal retained statistics. |
| `shopguiplus.buymore` | players | Open the Buy More bulk-purchase menu where enabled. |
| `shopguiplus.status` | staff | View version and status. |
| `shopguiplus.admin` | staff | View staff reference pages. |
| `shopguiplus.admin.worth` | staff | Run read-only Worth drift, helper, and price-explanation reports. |
| `shopguiplus.admin.cap.view` | staff | View cap policy and usage. |
| `shopguiplus.admin.cap.edit` | trusted staff | Hot-edit cap policy. |
| `shopguiplus.admin.cap.reset` | trusted staff | Reset one online player's window. |
| `shopguiplus.admin.itemlimits.view` | staff | Audit listing policies and inspect player usage. |
| `shopguiplus.admin.itemlimits.reset` | trusted staff | Reset daily or complete listing usage. |
| `shopguiplus.admin.rate.view` | staff | View sale policy, health, discount, and expiry. |
| `shopguiplus.admin.rate.edit` | trusted staff | Start, stop, and reload persisted sales. |
| `shopguiplus.admin.price.view` | staff | Preview price plans and inspect audit history. |
| `shopguiplus.admin.price.apply` | trusted staff | Apply one unexpired, revalidated price plan. |
| `shopguiplus.admin.price.rollback` | trusted staff | Restore one verified unchanged price backup. |
| `shopguiplus.admin.stats.view` | staff | View retained aggregates. |
| `shopguiplus.admin.stats.edit` | trusted staff | Change statistics policy and retention. |
| `shopguiplus.admin.stats.export` | trusted staff | Create aggregate-only CSV exports. |
| `shopguiplus.admin.recovery.view` | staff | View purchase-journal health, terms, and transition evidence. |
| `shopguiplus.admin.recovery.resolve` | trusted staff | Attest recovery facts and run phase-checked refund/accounting continuation. |
| `shopguiplus.debug` | staff | View read-only diagnostics. |
| `shopguiplus.debug.illegal` | staff | Run the catalogue-policy audit. |
| `shopguiplus.reload` | trusted staff | Reload configuration and shop data. |
| `shopguiplus.check` | staff | Inspect the held material and damage. |
| `shopguiplus.others` | trusted staff | Open a shop for another online player. |
| `shopguiplus.bypassgamemode` | trusted staff | Bypass disabled-gamemode access. |
| `shopguiplus.bypassworld` | trusted staff | Bypass world restrictions. |
| `shopguiplus.bypasspurchasecaps` | trusted staff | Bypass daily money/item caps. |
| `shopguiplus.bypasslistinglimits` | trusted staff | Bypass per-listing daily, lifetime, and one-time limits. |
| `shopguiplus.buyfullinventory` | trusted staff | Start a purchase directly from the Buy Maximum Affordable amount control. |
| `shopguiplus.shop.addmodifier` | trusted staff | Add player buy-price modifiers. |
| `shopguiplus.shop.checkmodifiers` | staff | View player modifiers. |
| `shopguiplus.shop.resetmodifier` | trusted staff | Reset player modifiers. |
| `shopguiplus.shops.*` | configurable | Access every configured shop. |
| `shopguiplus.shops.<shop>` | configurable | Access one shop ID. |
| `shopguiplus.item.<shop>.*` | configurable | Access permission-gated items in one shop. |
| `shopguiplus.item.<shop>.<item>` | configurable | Access one permission-gated item. |
| `shopguiplus.pricemodifiers.<id>` | configurable | Apply one permission price modifier. |

`shopguiplus.*` is the operator wildcard. Prefer narrowly assigned permissions for normal staff roles.

`/buy recent` uses `shopguiplus.stats`; `/buy sale` uses `shopguiplus.shop`. Neither introduces a separate permission. Base `shopguiplus.admin` grants read-only references and views, not mutation, export, recovery resolution, or bypass authority. No permission bypasses an open recovery case or the AutoSell safety check.

Console access diagnostics print LuckPerms user commands with the player's authoritative server UUID. Names, including Bedrock prefixes, remain in the explanation. Diagnostics do not look up identities online or grant permissions automatically.

## Reference Links

- [Staff overview](/staff-reference/custom-server-plugins/1mb-shopgui-plus/)
- [Player guide](/player-guides/custom-server-plugins/1mb-shopgui-plus/)
