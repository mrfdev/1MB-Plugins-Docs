# 1MB Library Core

## Player guidance

Use `/menu settings` to choose a simpler menu, hide shrine animations, shorten optional feedback or control recent choices. The [player guide](../player-navigation.md) also explains how to search, save favourites and review ready rewards.

The Shared Library owns `/guidance`, a player menu for optional-hint frequency, chat/action-bar delivery, pauses, recent hints, and persistent hide/restore controls. ScheduledTips and AutoSell quest reminders share its per-player delivery budget, and RecordingMode supplies a temporary quiet preference. See [Player guidance](../player-guidance.md) for commands, defaults, data migration, and the provider contract.

## Commands

```text
/next [other|chat|rewards|focus|guide|welcome|help]
/next rewards [chat] [page]
/1mblib info
/1mblib help
/1mblib version
/1mblib status
/1mblib dashboard [text] [section] [filter] [page]
/1mblib explain <feature> <online-player>
/1mblib doctor [full]
/1mblib config diff <id> [page]
/1mblib config preview <id> <path> <value>
/1mblib features [category]
/1mblib storage
/1mblib colors
/1mblib debug plugins [category]
/1mblib debug cmi
/1mblib debug plugin <id>
/1mblib debug plugin <id> health
/1mblib debug plugin <id> commands [page]
/1mblib debug plugin <id> permissions
/1mblib debug plugin <id> placeholders
/1mblib debug plugin <id> config
/1mblib debug plugin <id> all
/1mblib debug bundle
/1mblib debug clean cache [global|all|plugin <id>] [--dry-run]
/1mblib debug clean playerdata plugin <id> [--dry-run|--confirm]
/1mblib docs commands [all|id] [discord|github]
/1mblib docs permissions [all|id] [discord|github]
/1mblib docs all [all|id] [discord|github]
/1mblib config <id>
/1mblib config set <id> <path> <value>
/1mblib gui test
/1mblib gui examples
/1mblib rules [page]
/1mblib rules validate
/1mblib rules test <rule>
/1mblib player resolve <name|uuid>
/1mblib player cached <name|uuid>
/1mblib validate <material|world|duration|uuid|money|id|page|feature> <value>
/1mblib translations reload
/1mblib translations status
/1mblib translations missing [id|all]
```

Useful examples:

```text
/1mblib status
/1mblib info
/1mblib version
/1mblib doctor
/1mblib features player-fun
/1mblib storage
/1mblib debug plugins staff
/1mblib debug cmi
/1mblib debug plugin socialgatherings all
/1mblib debug plugin filterguard commands
/1mblib debug clean cache plugin socialgatherings --dry-run
/1mblib debug clean playerdata plugin afkshrine --dry-run
/1mblib debug bundle
/1mblib docs all all github
/1mblib docs commands autosell discord
/1mblib docs permissions permissionprobe github
/1mblib config socialgatherings
/1mblib config set socialgatherings feedback.default-cooldown-seconds 30
/1mblib gui test
/1mblib gui examples
/1mblib rules
/1mblib rules validate
/1mblib rules test welcome-test
/1mblib player resolve Alex
/1mblib player cached <player-uuid>
/1mblib validate material minecraft:oak_log
/1mblib validate duration 1h30m
/1mblib validate money 10000.50
/1mblib validate feature autosell
/1mblib translations status
/1mblib translations missing all
/1mblib translations reload
```

## Permissions

```text
onembcmi.global.use
onembcmi.global.status
onembcmi.global.dashboard
onembcmi.global.explain
onembcmi.global.transactions
onembcmi.global.doctor
onembcmi.global.features
onembcmi.global.storage
onembcmi.global.debug
onembcmi.global.debug.bundle
onembcmi.global.clean.cache
onembcmi.global.clean.playerdata
onembcmi.global.config
onembcmi.global.config.set
onembcmi.global.docs
onembcmi.global.gui
onembcmi.global.rules
onembcmi.global.player
onembcmi.global.validate
onembcmi.global.translations
```

## Placeholders

```text
%onembcmi_global.status.loaded%
%onembcmi_global.plugins.count%
%onembcmi_global.runtime.count%
%onembcmi_global.features.enabled.count%
%onembcmi_global.features.lib.count%
%onembcmi_global.features.player-fun.count%
%onembcmi_global.features.staff.count%
%onembcmi_global.features.server-management.count%
%onembcmi_global.features.generic.count%
%onembcmi_global.cmi.version%
%onembcmi_global.cmilib.version%
%onembcmi_global.hooks.cmi.loaded%
%onembcmi_global.hooks.cmilib.loaded%
%onembcmi_global.hooks.luckperms.loaded%
%onembcmi_global.hooks.vault.loaded%
%onembcmi_global.placeholderapi.loaded%
%onembcmi_global.placeholderapi.registered%
%onembcmi_global.cache.size%
%onembcmi_global.cache.global.size%
%onembcmi_global.cache.plugins.size%
%onembcmi_global.playerdata.size%
```
