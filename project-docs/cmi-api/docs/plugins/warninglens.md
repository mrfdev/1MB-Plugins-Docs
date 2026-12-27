# WarningLens

WarningLens is the read-only moderation review module in [StaffCenter](staffcenter.md). It reports CMI warnings, punishment state, and events observed during the current server session.

## Features

- Inspect a CMI player's warning count and warning points.
- Split inspection into summary, punishment, warning, or full views.
- Show current CMI ban, jail, mute, shadow mute, cuff, and alert state.
- List the player's CMI warnings with category, points, actor, time, and reason when permitted.
- Observe recent CMI warn, jail, ban, kick, and unban events during this server runtime.
- Filter recent moderation events by type.
- Show total and recent moderation event counts by type.
- Search recent events with strict input and reason-aware privacy rules.
- Dump recent events to the WarningLens cache folder for support review.
- Hide reasons unless the sender has `onembcmi.warninglens.view.reasons`.
- Register command, permission, placeholder, and config metadata with `1MB-CMIAPI-LIB`.

## Commands

```text
/staffcenter warnings status
/staffcenter warnings hooks
/staffcenter warnings inspect <player> [summary|punishments|warnings|all]
/staffcenter warnings <player>
/staffcenter warnings recent [type|all] [page]
/staffcenter warnings stats [type|all]
/staffcenter warnings find <text> [page]
/staffcenter warnings dump [type|all]
/staffcenter warnings reload
```

The compatible `/warninglens` and `/wlens` roots accept the same arguments and permission checks.

Use the module's diagnostics to inspect or edit its own settings.

```text
/staffcenter warnings debug all
/staffcenter warnings debug config
/staffcenter warnings debug set config inspect.warning-limit 15
```

## Permissions

```text
onembcmi.warninglens.use
onembcmi.warninglens.inspect
onembcmi.warninglens.recent
onembcmi.warninglens.view.reasons
onembcmi.warninglens.admin
onembcmi.warninglens.admin.reload
```

## Placeholders

```text
%onembcmi_warninglens.enabled%
%onembcmi_warninglens.recent.count%
%onembcmi_warninglens.total.count%
%onembcmi_warninglens.last.type%
%onembcmi_warninglens.last.player%
%onembcmi_warninglens.last.actor%
%onembcmi_warninglens.last.detail%
%onembcmi_warninglens.warning_count%
%onembcmi_warninglens.warning_points%
%onembcmi_warninglens.recent.warn.count%
%onembcmi_warninglens.total.warn.count%
%onembcmi_warninglens.cache.size%
```
