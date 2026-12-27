# CMIProbe

## Purpose

CMIProbe is a lightweight test-server probe for Paper templates. It checks whether CMI and CMILib are present, whether selected CMI managers are reachable, whether CMI custom event classes can be discovered, and whether expected commands are registered after a build.

This plugin is intended for centralized and local test templates. It should stay read-only: it does not fake-fire CMI events or execute arbitrary commands.

It also includes a temporary join-state watcher for debugging confusing player state issues such as "new players appear to have god mode", delayed CMI state changes, Bukkit invulnerability, no-damage ticks, high max health, or flight being restored by another plugin.

## Commands

```text
/cmiprobe
/cmiprobe status
/cmiprobe managers [page]
/cmiprobe firecheck [page]
/cmiprobe command <name>
/cmiprobe report
/cmiprobe player <player> [page]
/cmiprobe joinwatch status
/cmiprobe joinwatch on [player|all] [seconds]
/cmiprobe joinwatch off
/cmiprobe joinwatch clear
/cmiprobe reload
```

Useful examples:

```text
/cmiprobe managers
/cmiprobe firecheck
/cmiprobe command cmi
/cmiprobe command 1mbcmi
/cmiprobe command cmirecorder
/cmiprobe report
/cmiprobe player Alex
/cmiprobe joinwatch on all 180
/cmiprobe joinwatch on SomePlayer 300
/cmiprobe joinwatch status
/cmiprobe joinwatch off
```

Global library examples:

```text
/1mblib debug plugin cmiprobe
/1mblib debug plugin cmiprobe all
/1mblib debug clean cache plugin cmiprobe --dry-run
/1mblib config cmiprobe
/1mblib config set cmiprobe output.page-size 15
```

## Permissions

```text
onembcmi.cmiprobe.use
onembcmi.cmiprobe.managers
onembcmi.cmiprobe.firecheck
onembcmi.cmiprobe.command
onembcmi.cmiprobe.report
onembcmi.cmiprobe.player
onembcmi.cmiprobe.joinwatch
onembcmi.cmiprobe.admin
onembcmi.cmiprobe.admin.reload
```

## Placeholders

```text
%onembcmi_cmiprobe.enabled%
%onembcmi_cmiprobe.last.result%
%onembcmi_cmiprobe.managers.ok%
%onembcmi_cmiprobe.managers.total%
%onembcmi_cmiprobe.events.discovered%
%onembcmi_cmiprobe.events.with_listeners%
%onembcmi_cmiprobe.commands.ok%
%onembcmi_cmiprobe.commands.total%
%onembcmi_cmiprobe.last.command%
%onembcmi_cmiprobe.last.command.state%
%onembcmi_cmiprobe.scheduler.runs%
%onembcmi_cmiprobe.joinwatch.active%
%onembcmi_cmiprobe.joinwatch.target%
%onembcmi_cmiprobe.joinwatch.snapshots%
%onembcmi_cmiprobe.cache.size%
```
