# CmdCostDashboard

## Purpose

CmdCostDashboard is a read-only server-management plugin for reviewing CMI command costs, observed command usage, and money removed by command fees. It helps staff spot commands that may be too cheap, too expensive, or confusing players because configured costs do not appear to line up with observed fee events.

Version 1 does not edit CMI command costs, execute player commands, change balances, or bypass confirmations. It observes player command preprocess events, correlates nearby negative CMI balance changes, reads CMI command cost settings, and writes support reports to cache.

## Features

- Read CMI command cost manager availability and configured cost count.
- Read configured CMI command cost entries from the runtime manager for dashboard display.
- Observe player command usage through Paper command preprocess events.
- Correlate negative `CMIUserBalanceChangeEvent` deltas near recent player commands.
- Track observed uses, correlated fee count, and money removed by command.
- Flag low-cost/high-use commands as potentially too cheap.
- Flag high configured costs as potentially too expensive.
- Flag configured-cost commands with repeated uses but no correlated fees as possible confusion or bypass cases.
- Simulate CMI command cost usability for an online player without executing the command.
- Write timestamped support reports to the shared cache folder.
- Register command, permission, placeholder, and config metadata with `1MB-CMIAPI-LIB`.

## Commands

```text
/cmdcosts
/cmdcosts status
/cmdcosts top [page]
/cmdcosts inspect <command>
/cmdcosts simulate <player> <command>
/cmdcosts report
/cmdcosts reload
```

Aliases:

```text
/commandcosts
/ccosts
```

Useful examples:

```text
/cmdcosts status
/cmdcosts top
/cmdcosts inspect home
/cmdcosts inspect cmi home
/cmdcosts simulate Steve cmi home
/cmdcosts report
```

Global library examples:

```text
/1mblib debug plugin cmdcostdashboard
/1mblib debug plugin cmdcostdashboard all
/1mblib debug clean cache plugin cmdcostdashboard --dry-run
/1mblib config cmdcostdashboard
/1mblib config set cmdcostdashboard analysis.too-cheap-threshold 2
/1mblib config set cmdcostdashboard analysis.too-expensive-threshold 5000
/1mblib translations reload
```

## Permissions

```text
onembcmi.cmdcostdashboard.use
onembcmi.cmdcostdashboard.view
onembcmi.cmdcostdashboard.simulate
onembcmi.cmdcostdashboard.report
onembcmi.cmdcostdashboard.admin
onembcmi.cmdcostdashboard.admin.reload
```

## Placeholders

```text
%onembcmi_cmdcostdashboard.enabled%
%onembcmi_cmdcostdashboard.configured.count%
%onembcmi_cmdcostdashboard.observed.count%
%onembcmi_cmdcostdashboard.commands.count%
%onembcmi_cmdcostdashboard.fees.count%
%onembcmi_cmdcostdashboard.fees.total%
%onembcmi_cmdcostdashboard.last.result%
%onembcmi_cmdcostdashboard.last.issues.count%
%onembcmi_cmdcostdashboard.last.too_cheap.count%
%onembcmi_cmdcostdashboard.last.too_expensive.count%
%onembcmi_cmdcostdashboard.last.confusion.count%
%onembcmi_cmdcostdashboard.cache.size%
```
