# UpdateSmoke

UpdateSmoke ships inside ServerCheck. Use `/servercheck smoke` for its commands. [ServerCheck](servercheck.md)

## Purpose

UpdateSmoke is a post-update smoke tester for the CMI and 1MB Library stack. It is meant to be run after updating Paper, CMI, CMILib, PlaceholderAPI, or any 1MB feature jar.

Its checklist covers the configured Paper and Java combinations, dependency versions and hooks, feature and command registration, placeholder parsing, and selected CMI and CMILib API calls. An explicit run can also exercise configured read-only command paths.

## Commands

```text
/servercheck smoke
/servercheck smoke help
/servercheck smoke info
/servercheck smoke status
/servercheck smoke run [page]
/servercheck smoke checks [page]
/servercheck smoke report [page]
/servercheck smoke reload
```

The compatible `/updatesmoke` and `/usmoke` roots accept the same subcommands. For example, `/usmoke status` shows the same result as `/servercheck smoke status`.

```text
/servercheck smoke run
/servercheck smoke checks 2
/servercheck smoke report
/servercheck smoke report 3
/servercheck debug smoke all
```

## Permissions

```text
onembcmi.updatesmoke.use
onembcmi.updatesmoke.run
onembcmi.updatesmoke.report
onembcmi.updatesmoke.admin
onembcmi.updatesmoke.admin.reload
```

Status, runs, reports, and reload require `onembcmi.updatesmoke.use`. A run also requires `onembcmi.updatesmoke.run`, viewing and exporting reports require `onembcmi.updatesmoke.report`, and reload requires `onembcmi.updatesmoke.admin.reload`. Debug routes require `onembcmi.updatesmoke.admin`.

## Placeholders

```text
%onembcmi_updatesmoke.enabled%
%onembcmi_updatesmoke.last.result%
%onembcmi_updatesmoke.last.reason%
%onembcmi_updatesmoke.last.checks%
%onembcmi_updatesmoke.last.passed%
%onembcmi_updatesmoke.last.warnings%
%onembcmi_updatesmoke.last.failures%
%onembcmi_updatesmoke.commands.ok%
%onembcmi_updatesmoke.commands.total%
%onembcmi_updatesmoke.command_smoke.ok%
%onembcmi_updatesmoke.command_smoke.total%
%onembcmi_updatesmoke.placeholders.ok%
%onembcmi_updatesmoke.placeholders.total%
%onembcmi_updatesmoke.features.count%
%onembcmi_updatesmoke.cache.size%
```
