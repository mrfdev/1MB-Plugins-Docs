---
title: "1MB Shop command reference"
description: "Public-safe 1mb shop command reference for 1MB Shop."
---

Paper registers one root command, `/buy`, with no configured aliases. Help and tab completion are filtered by the sender's permissions.

## Players

| Command | Permission | Purpose |
| --- | --- | --- |
| `/buy` | `shopguiplus.shop` | Open the configured landing shop. |
| `/buy info` | `shopguiplus.info` | Show shop information and the player-guide link. |
| `/buy help [page]` | `shopguiplus.help` | Show accessible commands. |
| `/buy search [query] [page]` | `shopguiplus.search` | Search accessible purchasable listings. |
| `/buy favorite [open\|status\|set [shop] [page]\|clear]` | `shopguiplus.favorite` | Save or open one accessible shop page. |
| `/buy recent` | `shopguiplus.stats` | Show up to eight newest retained successful purchases. |
| `/buy rebuy` | `shopguiplus.rebuy` | Open the latest retained purchase's current listing without buying. |
| `/buy sale` | `shopguiplus.shop` | Show the announced discount and time remaining. |
| `/buy worth [material] [page]` | `shopguiplus.worth` | List accessible locations and effective buy prices. |
| `/buy stats [today\|7d\|30d\|90d\|all]` | `shopguiplus.stats` | View personal retained purchase statistics. |
| `/buy <shop> [page]` | `shopguiplus.shop` plus shop/item access | Open an accessible shop page. |

Bare `/buy search` searches the vanilla material held in your main hand. An empty hand shows the query syntax. `/buy favorite open` and `set` also require `shopguiplus.shop`. Favorites and rebuy recheck current access before opening a shop page.

## Staff status and diagnostics

| Command | Permission | Purpose |
| --- | --- | --- |
| `/buy version` | `shopguiplus.status` | Show version and runtime targets. |
| `/buy status` | `shopguiplus.status` | Show catalogue, journal and recovery, economy, and integration status. |
| `/buy admin [section] [page]` | `shopguiplus.admin` | Open staff reference sections. |
| `/buy debug [section] [page]` | `shopguiplus.debug` | Show read-only support diagnostics. |
| `/buy debug illegal [filter] [page]` | `shopguiplus.debug.illegal` | Run the survival/Worth catalogue audit. |
| `/buy admin whyprice [material] [online-player]` | `shopguiplus.admin.worth` | Explain current Worth/listing/modifier/sale math and copy a short player answer. |
| `/buy reload` | `shopguiplus.reload` | Invalidate managed sessions and reload configuration/catalogue. |
| `/buy check` | `shopguiplus.check` | Show the held item's material and damage. |
| `/buy <player> [shop] [page]` | `shopguiplus.others` | Open the landing page or requested shop for an online player. |

## Caps, listing limits, and statistics

| Command family | Permissions | Purpose |
| --- | --- | --- |
| `/buy admin cap [status\|set\|enable\|disable\|reload\|reset]` | `shopguiplus.admin.cap.view`, `.edit`, `.reset` | Inspect or hot-edit the daily cap policy; reset requires separate authority. |
| `/buy admin itemlimits audit [gaps\|candidates\|configured\|all] [page]` | `shopguiplus.admin.itemlimits.view` | Review candidate listings and configured policies. |
| `/buy admin itemlimits status <online-player> <shop> <item>` | `shopguiplus.admin.itemlimits.view` | Inspect one player's usage for a listing. |
| `/buy admin itemlimits reset <online-player> <shop> <item> <daily\|all>` | `shopguiplus.admin.itemlimits.reset` | Reset daily or all listing usage after active-purchase/recovery checks. |
| `/buy admin stats [status\|global\|player\|export\|set\|enable\|disable\|reload\|purge]` | `shopguiplus.admin.stats.view`, `.edit`, `.export` | Inspect retained statistics; changes and exports require separate permissions. |

## Sales and price tools

| Command | Permission | Purpose |
| --- | --- | --- |
| `/buy admin rate [status]` | `shopguiplus.admin.rate.view` | Show active sale, expiry, policy, and service health. |
| `/buy admin rate <duration> <discount-percent>` | `shopguiplus.admin.rate.edit` | Start a persisted sale, for example `15m 25` for 25% off for 15 minutes. |
| `/buy admin rate stop\|reload` | `shopguiplus.admin.rate.edit` | Stop the sale or reload policy/state. |
| `/buy admin worthdrift [drift\|above\|below\|missing\|all] [page]` | `shopguiplus.admin.worth` | Compare configured listing prices with exact CMI Worth values. |
| `/buy admin worthhelper <material> [page]` | `shopguiplus.admin.worth` | Show source locations and read-only helper totals. |
| `/buy admin price preview <material> <multiplier>` | `shopguiplus.admin.price.view` | Prepare a validated, operator-owned plan without changing YAML. |
| `/buy admin price plan <plan-id> [page]` | `shopguiplus.admin.price.view` | Review a plan owned by the sender within ten minutes of creation. |
| `/buy admin price history [page]` | `shopguiplus.admin.price.view` | Inspect completed apply/rollback audit records. |
| `/buy admin price apply <plan-id>` | `shopguiplus.admin.price.apply` | Revalidate and apply one plan with backup, audit, and controlled reload. |
| `/buy admin price rollback <change-id>` | `shopguiplus.admin.price.rollback` | Restore a verified backup only while the changed files still match. |

Base `shopguiplus.admin` grants read-only staff views, including price previews. It does not grant edit, reset, export, apply, rollback, recovery-resolution, or bypass permissions. Use the [staff guide](/staff-reference/custom-server-plugins/1mb-shopgui-plus/) before changing policy or prices.

## Reference Links

- [Staff overview](/staff-reference/custom-server-plugins/1mb-shopgui-plus/)
- [Player guide](/player-guides/custom-server-plugins/1mb-shopgui-plus/)
