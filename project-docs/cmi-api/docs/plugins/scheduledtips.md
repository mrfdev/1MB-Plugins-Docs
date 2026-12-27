# ScheduledTips

## Features

- Select tips separately for each player on one shared timer, using world/environment restrictions, effective permissions and configurable experience weights.
- Skip tips that require dormant, disabled, missing, or inaccessible Feature Plugins, with automatic compatibility for existing Forage tips.
- Send clickable chat messages with subtle MiniMessage styling.
- Open personal preferences and the tip catalog through `/tips`, with a separate staff management page.
- Hide an individual configured tip after at least 12 actual chat deliveries; postpone it through the free shared guidance controls.
- Share one per-player hint frequency limit with other connected features, including AutoSell quest reminders.
- Optionally buy an allowance to skip eligible scheduled tips, with a confirmation screen, configurable count and price, and a persistent remaining count.
- Replace matching mcMMO, Jobs, `/points`, and DiscordChat tips with a live booster reminder when the matching `/rate` booster is active.
- Respect RecordingMode's shared temporary hint pause without overwriting saved visibility choices.
- Track overall deliveries, qualifying chat views, local dismissals and legacy visibility with asynchronous, atomic UUID storage. Failed preference saves pause delivery and retain the requested choice for retry.
- Let players view status, list tips, inspect seen counts, dismiss tips, and reset their own data.
- Let staff add, edit, preview, enable, disable and remove tips using serialized conditional atomic config saves. Staff lifecycle controls remain usable while the feature is dormant.
- Register command, permission, placeholder, and config metadata with `1MB-CMIAPI-LIB`.

## Player FAQ

### What is in the tips menu?

`/tips` and `/tips settings` open the home page. It explains tips, shows delivery and storage status, links to `/guidance` and `/next`, and shows the remaining purchased allowance. **All tips** opens the paginated catalog. The menus use a glass-pane border, your player head at the bottom left, page arrows, a back button, **Back to /menu**, and a barrier to close.

Each tip has a colored title, readable text and a yellow action line. Glint means you have allowed that individual tip; no glint means you have hidden it. A glowing tip may still be paused by staff, an unavailable activity, shared quiet preferences or a purchased allowance. Its lore explains that state and shows qualifying chat views. Restoring a hidden tip does not immediately send it.

### How do I stop seeing tips?

Open `/tips` to review the optional purchase: by default, **skip the next 250 eligible scheduled tips for $2,500**. The confirmation shows the current price, number of skips and remaining allowance. Nothing is charged merely by opening a menu. `/tips off` and `/tips suppress` open this menu; they no longer create a new permanent all-tips off preference.

`/guidance` still offers **Normal**, **Fewer**, **Off**, a temporary pause and chat/action-bar choices for free. `/next` remains a free activity hub. RecordingMode's temporary quiet control also remains free. These controls apply to connected optional hints, while the purchased allowance applies to ordinary ScheduledTips entries only.

An old saved `/tips off` choice stays in effect. The home page offers **Resume tips**, and `/tips on` resumes it explicitly. `/tips toggle` resumes an existing off choice or opens the suppression menu. Resuming still follows shared guidance choices.

### Can I hide one repeated tip instead of all tips?

Yes, after that tip has appeared in your normal chat at least **12 times**. The server may configure a higher threshold. The same rule applies in the tips menu, `/tips dismiss <tip-id>`, the chat **[Hide]** control and `/guidance` hide routes. Before that, the menu shows your progress and how many chat views remain.

Reading a menu or `/tips list`, previews, action-bar output, suppressed opportunities and live-booster replacements do not earn chat views for the original tip. **[Later]** remains available to postpone hints. Existing hidden choices remain hidden across the upgrade, even when historical records cannot prove 12 chat views.

### How do I bring dismissed tips back?

Use the tip catalog's restore action. Shared hidden/postponed hints can also be restored in `/guidance`. `/tips reset` resets ScheduledTips' own delivery counts, qualifying chat counts, local dismissals and legacy visibility. It preserves shared hidden hints, frequency and display choices, and does not erase purchased allowance or transaction receipts. Restore shared hidden hints through `/guidance` when needed.

### When does a purchased skip get used?

One skip is consumed when an ordinary tip has passed the shared delivery checks and is admitted as an eligible opportunity. Hidden or postponed topics, shared Off/pause, RecordingMode, repeat and frequency limits, unavailable features, missing permissions and stale content are checked before admission. An unused allowance survives logout and restart; it is a count, not a timed subscription. Other providers' hints and live-booster reminders do not consume it.

There is a small race after admission: a logout, permission change or other state change may occur while the durable allowance update is completing. That already-admitted opportunity still consumes one skip, even if the later state would prevent chat delivery. It is recorded once and never replayed or automatically refunded. A blocked or failed storage operation pauses delivery until recovery rather than sending through an uncertain allowance.

### What if saving or a purchase fails?

The menu shows that tips are paused and offers recovery. Use `/tips retry` to retry saving your latest preference changes and recover safe local allowance receipts. A failed save does not silently restore an older opt-in choice. If a payment outcome is uncertain, do not buy again to retry it: staff must inspect the transaction and verify the economy outcome. Recovery never automatically repeats a withdrawal.

### Why did a tip become a booster reminder?

When the matching booster is active, an ordinary tip can be replaced by a clickable `/rate` reminder so you can see the current bonus.

### Why did a tip disappear?

An activity may be paused or unavailable to you. Its tips are excluded from rotation and the eligible text listings until it is available again; the GUI can explain an unavailable catalog entry without promising delivery. Your hidden choices and view counts stay saved. Older entries in `/guidance` use an unavailable title and apply the current hide/restore rules. Restoring one does not enable the activity or immediately replay a tip. The scheduler keeps checking when all dependent tips are temporarily unavailable.

### Why do other players see different tips?

Tips are selected for each player using their current world, available permissions and recorded playtime. Newer players see introductory topics more often, while experienced players see them less often. These choices change the mix of topics; they do not increase the scheduled message frequency or override your quiet settings.

## Commands

```text
/tips
/tips gui
/tips status
/tips settings
/tips on
/tips off
/tips toggle
/tips suppress
/tips list [page]
/tips seen [page]
/tips dismiss <tip-id>
/tips reset
/tips retry
/tips admin
/tips admin list [page]
/tips admin status
/tips admin last
/tips admin next
/tips admin add <tip-id> <MiniMessage text>
/tips admin edit <tip-id> <MiniMessage text>
/tips admin remove <tip-id>
/tips admin enable-tip <tip-id>
/tips admin disable-tip <tip-id>
/tips admin enable
/tips admin disable
/tips admin preview <tip-id>
/tips admin broadcast [tip-id]
/tips admin reset <online-player> [all|tip-id]
/tips admin config [page]
/tips admin set <path> <value>
/tips admin reload
/tips admin purchases <uuid>
/tips admin recover <uuid> <transaction>
/tips admin resolve <transaction> <revision> charged|not-charged|refunded confirm
```

Global library examples:

```text
/1mblib debug plugin scheduledtips
/1mblib debug plugin scheduledtips all
/1mblib config scheduledtips
/1mblib config set scheduledtips schedule.interval-seconds 600
/tips admin add discord Join our <color:#bde0fe>Discord</color> with /discord.
/tips admin disable-tip profile
/1mblib config set global guidance.fewer-gap-seconds 600
/1mblib translations reload
```

## Permissions

```text
onembcmi.scheduledtips.use
onembcmi.scheduledtips.toggle
onembcmi.scheduledtips.dismiss
onembcmi.scheduledtips.admin
onembcmi.scheduledtips.admin.broadcast
onembcmi.scheduledtips.admin.reset
onembcmi.scheduledtips.admin.reload
onembcmi.scheduledtips.admin.reconcile
```

Staff management requires `onembcmi.scheduledtips.admin`. Receipt inspection and reconciliation additionally require `onembcmi.scheduledtips.admin.reconcile`, which defaults to operators. Purchase and preference controls do not grant staff access.

## Placeholders

```text
%onembcmi_scheduledtips.enabled%
%onembcmi_scheduledtips.tips.count%
%onembcmi_scheduledtips.opted_out%
%onembcmi_scheduledtips.seen.total%
%onembcmi_scheduledtips.dismissed.count%
%onembcmi_scheduledtips.last_tip%
%onembcmi_scheduledtips.runtime.sent%
%onembcmi_scheduledtips.runtime.dismissed%
%onembcmi_scheduledtips.runtime.booster_reminders%
%onembcmi_scheduledtips.cache.size%
```
