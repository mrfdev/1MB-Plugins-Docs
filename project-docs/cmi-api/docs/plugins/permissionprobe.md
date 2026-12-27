# PermissionProbe

## Purpose

PermissionProbe is an owner-only read-only diagnosis tool for checking why a player does or does not have a permission. It is meant for live testing and staff troubleshooting without changing LuckPerms, Bukkit permissions, CMI, or player data.

The main command is `/_permissions`. The command is locked behind `onembcmi.permissionprobe.use`, so only trusted admins who have that node should be able to see or run any probe output.

PermissionProbe replaces the deprecated Library `permissions` analyzer. Both `/1mblib permissions ...` and the `/1mbcmi` compatibility alias now only point admins to `/_permissions`.

## Commands

```text
/_permissions status
/_permissions denials [page]
/_permissions report [all|player <player>|feature <feature>|node <permission>|command <command>] [page]
/_permissions export <report|denials|feature|trace|player|compare|comparegroups|context|watch|wildcards|orphans|expected> ... [-github|-discord] [-limit <n|all>]
/_permissions watch <all|player <player>|feature <feature>> [minutes]
/_permissions watch list
/_permissions watch stop <id|all>
/_permissions trace <player> <permission>
/_permissions feature <feature> <player> [page]
/_permissions player <player> [page]
/_permissions compare <playerA> <playerB> [feature] [page]
/_permissions comparegroups <groupA> <groupB> [feature] [page]
/_permissions context <player> <permission> [world:<world>] [server:<server>] [context:<key=value>] [page]
/_permissions expected <profile> <player|group:<group>> [feature] [page]
/_permissions scan wildcards <player> [page]
/_permissions scan orphans [page]
/_permissions <player> [page]
/_permissions all <player> [page]
/_permissions check <player> <permission>
/_permissions plugin <plugin|feature> <player> [page]
/_permissions command <player> <command...>
/_permissions groups <player>
/_permissions reload
/_permissions debug [overview|health|hooks|commands|permissions|placeholders|config|all] [page]
```

Useful examples:

```text
/_permissions Alex
/_permissions denials
/_permissions report
/_permissions report feature autosell
/_permissions export report feature autosell -discord -limit 25
/_permissions export denials -github -limit all
/_permissions trace Alex onembcmi.autosell.use
/_permissions export trace Alex onembcmi.autosell.use -discord
/_permissions feature autosell Alex
/_permissions export feature autosell Alex -github
/_permissions player Alex
/_permissions export player Alex -discord
/_permissions compare Alex helperName autosell
/_permissions export compare Alex helperName -github -limit all
/_permissions comparegroups helper trusted autosell
/_permissions export comparegroups helper trusted -discord
/_permissions context Alex onembcmi.autosell.use world:world
/_permissions export context Alex onembcmi.autosell.use world:world -github
/_permissions expected helper group:helper autosell
/_permissions export expected helper group:helper -discord -limit all
/_permissions watch feature autosell 15
/_permissions watch list
/_permissions export watch 1 -discord
/_permissions scan wildcards Alex
/_permissions export wildcards Alex -discord
/_permissions scan orphans
/_permissions export orphans -github -limit all
/_permissions check Alex onembcmi.autosell.use
/_permissions plugin autosell Alex
/_permissions plugin 1MB-CMIAPI-AutoSell Alex
/_permissions command Alex autosell gui
/_permissions command Alex shopguiplus:shopgui
/_permissions groups Alex
/_permissions debug all
```

## Permissions

```text
onembcmi.permissionprobe.use
onembcmi.permissionprobe.admin
onembcmi.permissionprobe.admin.reload
```

Production note: these nodes default to `false` in `plugin.yml`. Grant `onembcmi.permissionprobe.use` only to the owner/admins who should be able to inspect other players' permission state.

## Placeholders

```text
%onembcmi_permissionprobe.enabled%
%onembcmi_permissionprobe.last.player%
%onembcmi_permissionprobe.last.subject%
%onembcmi_permissionprobe.last.result%
%onembcmi_permissionprobe.permissions.count%
%onembcmi_permissionprobe.denials.distinct%
%onembcmi_permissionprobe.denials.total%
%onembcmi_permissionprobe.denials.last.sender%
%onembcmi_permissionprobe.denials.last.feature%
%onembcmi_permissionprobe.denials.last.permission%
%onembcmi_permissionprobe.denials.last.command%
%onembcmi_permissionprobe.cache.size%
```
