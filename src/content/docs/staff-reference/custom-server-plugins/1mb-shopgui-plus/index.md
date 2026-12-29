---
title: "1MB Shop Staff Reference"
description: "Public-safe commands, permissions, configuration, integrations, and troubleshooting notes for 1MB Shop."
---

This is the public-safe staff reference for the maintained 1MoreBlock buy-only shop. It intentionally excludes live values, private builds, database contents, player records, credentials, and private incident records.

## First checks

| Command | Purpose |
| --- | --- |
| `/buy version` | Show plugin, Java, Paper target, and runtime metadata. |
| `/buy status` | Show catalogue generation/counts, default shop, database, economy, purchase journal and recovery, and PlaceholderAPI state. |
| `/buy admin` | Open permission-filtered staff reference pages. |
| `/buy debug health` | Review read-only service and hook health. |
| `/buy debug illegal` | Audit every listing against the plain-vanilla survival and CMI Worth policy. |
| `/buy admin whyprice [material] [online-player]` | Explain the current Worth, listing multiplier, optional player modifier, sale, and final price; click to copy a short player answer. |

After configuration or shop changes, use `/buy reload`, wait for the catalogue to finish loading, and rerun status plus the illegal-listing audit. A reload is not a substitute for stopped-state backup or purchase regression checks.

If a purchase says AutoSell is on, have the player run `/autosell toggle`
and confirm that selling is off. A wait-and-retry message means AutoSell is
still settling a request or cannot be checked; toggling again can turn it back
on. If the message persists, check that `1MB-CMIAPI-AutoSell` is enabled and
exposes the 1MB-Library reward-safety API. The shop logs unavailable API checks
with rate limiting. If AutoSell changes after charging, verify the refund or
follow the purchase recovery runbook if the outcome is uncertain.

The messages are configurable under `MSG.AUTOSELL.ENABLED`,
`MSG.AUTOSELL.UNAVAILABLE`, `MSG.AUTOSELL.CHANGED`, and `MSG.AUTOSELL.REFUNDED` in `lang.yml`.

## Catalogue policy

Real purchase listings must be obtainable vanilla survival items with an exact base entry in CMI `Worth.yml`. Do not list renamed, enchanted, custom-model, filled-container, spawner, potion, suspicious-state, or other custom/component-bearing variants.

`/buy debug illegal [blockers|policy|worth|safe|all] [page]` is read-only. Fix source YAML deliberately, back it up, reload, and rerun the audit. GUI-only controls such as player heads and navigation items are classified separately from purchasable listings.

## Daily caps

`/buy admin cap status [online-player]` shows policy and optional usage. Authorized staff can change the money limit, item limit, timezone, reset hour, enabled state, or reload `purchase-caps.yml` without restarting. Resetting a player's current window is a separate privileged action and is rejected while that player has an active reservation.

## Purchase statistics

`/buy admin stats status`, `global`, and `player` provide retained operational summaries. Authorized staff can change retention/timezone/top/failure settings, enable or disable recording, reload policy, purge expired rows, and request aggregate-only CSV exports.

Statistics are local operational records. Success notification, post-transaction events, and statistics happen after journal completion and may be absent after a crash, so they are never recovery proof. Do not publish player-level output or database files. Review even aggregate exports before sharing.

## Listing limits and sales

Use `/buy admin itemlimits audit` to inspect configured limits and candidates, then `/buy admin itemlimits status <online-player> <shop> <item>` for a player's usage. A separately authorized reset takes `<daily|all>` and is refused during active purchase/recovery work. Global-cap and listing-limit bypasses are separate and neither bypasses recovery or AutoSell checks.

`/buy admin rate status` shows the current sale. Authorized staff can start one with `/buy admin rate 15m 25`, stop it with `stop`, or reload `purchase-rates.yml` with `reload`. Expiry survives restarts. A sale applies once to effective prices without rewriting base shop prices. Players inspect it through `/buy sale`.

## Explaining a price

Use `/buy admin whyprice <material> [online-player]`, or hold the item and run `/buy admin whyprice`. In-game reports use your own modifiers unless you name another online player. Console reports use the listing and active sale when you omit the player. Treat the recipe section as an estimate based on current inputs. CMI Worth.yml stores the saved Worth value. Hover the final copy action to preview the answer, click to copy it, and read it before pasting into chat.

## Reference Links

- [Player guide](/player-guides/custom-server-plugins/1mb-shopgui-plus/)
- [Technical overview](/staff-reference/custom-server-plugins/1mb-shopgui-plus/technical-overview/)
- [Public source documentation](https://github.com/mrfdev/1MB-Plugins-Docs/tree/main/project-docs/1mb-shopgui-plus/docs/)
