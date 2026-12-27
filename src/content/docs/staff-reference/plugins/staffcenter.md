---
title: "StaffCenter Administration"
description: "Staff guide to StaffCenter commands and permissions."
---

StaffCenter is the single `1MB-Lib-StaffCenter` JAR for the staff dashboard, WarningLens moderation review, and Profile identity review. It uses the `1MB-CMIAPI-StaffCenter` Paper identity and shares the CMI and CMILib integrations across the three tools.

| Tool | Start here | Scope |
| --- | --- | --- |
| StaffCenter | `/staffcenter inspect <player>` | CMI-backed dashboard with permission-gated moderation, balance, locations, and homes. |
| [WarningLens](https://github.com/mrfdev/1MB-Plugins-Docs/blob/main/project-docs/cmi-api/docs/plugins/warninglens.md) | `/staffcenter warnings inspect <player>` | Warning counts, punishment context, and recent observed moderation events. |
| [Profile](https://github.com/mrfdev/1MB-Plugins-Docs/blob/main/project-docs/cmi-api/docs/plugins/profile.md) | `/staffcenter profile <target>` | Java and Bedrock identity context, known names, staff notes, and Markdown reports. |

[Profile join history](https://github.com/mrfdev/1MB-Plugins-Docs/blob/main/project-docs/cmi-api/docs/plugins/profile.md#join-history) defaults to on when Profile is active. Use `/profile client status` to check it. [Online inspection](https://github.com/mrfdev/1MB-Plugins-Docs/blob/main/project-docs/cmi-api/docs/plugins/profile.md#online-client-diagnostics) starts dormant and has its own temporary switch, `/profile client enable`.

The dashboard and WarningLens inspect CMI state without issuing punishments. Authorized Profile users can record staff notes and other review context in shared playerdata.

## Dashboard Features

- Open a read-only staff dashboard for a player.
- Split output into summary, moderation, economy, locations, homes, or all sections.
- Support `/staffcenter <player>` as a quick summary shortcut.
- Show online/offline status, UUID, current name, and last known name data.
- Show CMI AFK state, vanish state, jail state, mute/shadow mute state, balance, warning count, playtime, and rank where available.
- Show last known location and death location if permission allows.
- Show a read-only mining summary from [1MB-CoreProtect](/player-guides/plugins/coreprotect/) when available.
- Show recent StaffCenter lookups during this server runtime.
- Filter recent lookup history by inspected section.
- Show total and recent lookup counts by section.
- Search recent lookup audit entries with strict input.
- Dump lookup audit records to the StaffCenter cache folder for support review.
- Show plugin hook status: CMI, CMILib, PlaceholderAPI, LuckPerms, Vault.
- Support a text output mode for console use.

## Commands

```text
/staffcenter <player>
/staffcenter <player> [summary|moderation|economy|locations|homes|all]
/staffcenter status
/staffcenter hooks
/staffcenter inspect <player> [summary|moderation|economy|locations|homes|all]
/staffcenter recent [section|all] [page]
/staffcenter stats [section|all]
/staffcenter find <text> [page]
/staffcenter dump [section|all]
/staffcenter reload
/staffcenter modules
/staffcenter info
/staffcenter help
/staffcenter dashboard <action>
/staffcenter warnings <action>
/staffcenter profile <action>
/staffcenter profile client status
/staffcenter admin module <dashboard|warnings|profile> <true|false>
/staffcenter admin reload [dashboard|warnings|profile]
```

The `<player>` shortcut prints the text dashboard. Use `/staffcenter inspect <player>` for a player whose name matches a subcommand. `/staffcenter reload` reloads the dashboard, and `/staffcenter admin reload` reloads the host and all modules. The compatible command roots `/warninglens`, `/wlens`, and `/profile` still work with their original module permissions.

Useful examples:

```text
/staffcenter Alex
/staffcenter inspect Alex all
/staffcenter inspect Alex moderation
/staffcenter inspect Alex locations
/staffcenter recent
/staffcenter stats
/staffcenter find Alex
/staffcenter dump all
/staffcenter modules
/staffcenter warnings recent warn
/staffcenter profile history Alex
```

Global library examples:

```text
/1mblib debug plugin staffcenter
/1mblib config staffcenter
/staffcenter dashboard debug config
/1mblib translations reload
```

## Permissions

```text
onembcmi.staffcenter.use
onembcmi.staffcenter.inspect
onembcmi.staffcenter.view.location
onembcmi.staffcenter.view.economy
onembcmi.staffcenter.view.moderation
onembcmi.staffcenter.view.homes
onembcmi.staffcenter.view.mining
onembcmi.staffcenter.admin
onembcmi.staffcenter.admin.reload
```

`onembcmi.staffcenter.use` grants access to `/staffcenter modules`. `onembcmi.staffcenter.admin` grants the host module switches and admin reload. Routed commands keep the permissions documented by [WarningLens](https://github.com/mrfdev/1MB-Plugins-Docs/blob/main/project-docs/cmi-api/docs/plugins/warninglens.md#permissions) and [Profile](https://github.com/mrfdev/1MB-Plugins-Docs/blob/main/project-docs/cmi-api/docs/plugins/profile.md#permissions), including separate grants for warning reasons, IP signals, public ban-list signals, and profile edits.

### Mining review

Use `/staffcenter inspect <player>` or the `all` section. Alongside the usual `use` and `inspect` permissions, the viewer needs `onembcmi.staffcenter.view.mining` (registered by 1MB-CoreProtect) and the corresponding investigation permissions. The add-on checks each grant before showing the latest alert, open case count or links to statistics, veins, live suspicion, markers, history and cases. Opening a link checks access again. A score calls for review and does not establish wrongdoing.

The dashboard uses the inspected CMI account's UUID and a cached summary. It never requests a history scan or adds case notes to lookup records, exports or placeholders. The dashboard continues to work without the add-on and omits unavailable tools. To hide mining for everyone, set `summary.show-mining` to `false` and run `/staffcenter reload`.

## Placeholders

```text
%onembcmi_staffcenter.enabled%
%onembcmi_staffcenter.last_lookup%
%onembcmi_staffcenter.last_lookup_online%
%onembcmi_staffcenter.last_lookup_section%
%onembcmi_staffcenter.last_lookup_by%
%onembcmi_staffcenter.recent.count%
%onembcmi_staffcenter.total.count%
%onembcmi_staffcenter.recent.summary.count%
%onembcmi_staffcenter.total.summary.count%
%onembcmi_staffcenter.cache.size%
```

WarningLens and Profile keep the `%onembcmi_warninglens.*%` and `%onembcmi_profile.*%` placeholder namespaces.
