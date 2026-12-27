# PlayerTodo

PlayerTodo gives each player a small personal `/todo` list. It is meant for simple reminders like building tasks, shopping notes, repayment reminders, or "try this new block" ideas without abusing CMI `/mail` as a notebook.

The feature stores data in the shared 1MB-CMIAPI playerdata folder under the `todo` section of each UUID file. Running `/todo` with no arguments lists open entries with the newest entry first.

## Purpose

Players can add quick notes while playing:

```text
/todo build a house
/todo use new blocks
/todo pay Bob 45k
```

They can then list, search, complete, reopen, and remove entries. Completed entries can be cleared separately, while lifetime completion count remains for milestones.

## Player FAQ

### How do I add and finish a task?

Use `/todo <text>` to add a reminder. `/todo` lists open entries; use the displayed ID with `/todo done <id>` when you finish it.

### Can I undo a completed task?

Yes. `/todo list completed` shows completed entries, and `/todo undo <id>` reopens one. Completing a task and deleting it are different actions.

### Why has a task disappeared from my list?

The default list shows open tasks only. Check `/todo list all` or `/todo search <keyword>`. `/todo clear completed` removes completed entries while keeping your lifetime completion count.

### Can another player see my notes?

Your list belongs to you. You can explicitly send an entry with `/todo share <player> <id>`. Authorized staff also have inspection tools, so avoid storing sensitive information in notes.

## Commands

```text
/todo
/todo <text>
/todo add <text>
/todo list [open|all|completed] [page] [asc|desc]
/todo page <page> [asc|desc]
/todo view <id>
/todo edit <id> <new text>
/todo done <id>
/todo complete <id>
/todo undo <id>
/todo reopen <id>
/todo remove <id> [confirm]
/todo delete <id> [confirm]
/todo clear completed
/todo search <keyword> [page]
/todo share <player> <id>
/todo status
/todo info
/todo help
/todo admin inspect <player> [page]
/todo admin purge <player> confirm
/todo admin reset <player>
/todo admin reload
/todo reload
/todo debug
/todo debug status
/todo debug commands [page]
/todo debug permissions [page]
/todo debug placeholders [page]
/todo debug config [page]
/todo debug set config <path> <value>
/todo debug all
```

`/todo help` is intentionally player-friendly and does not print permission nodes inline. Staff can use `/todo debug permissions` and `/todo debug commands` for the permission-oriented support view.

## Example Commands

```text
/todo build a starter house near /warp town
/todo add test copper blocks in the roof
/todo list
/todo list 5
/todo list all 2
/todo list 2 asc
/todo list oldest
/todo list open 2 desc
/todo view 4
/todo edit 4 test copper blocks in the greenhouse roof
/todo search copper
/todo done 4
/todo undo 4
/todo remove 4
/todo remove 4 confirm
/todo clear completed
/todo share Alex 4
/todo status
/todo debug config
/todo debug set config limits.max-open-items 15
/todo debug set config cooldown.seconds 4
/todo admin inspect Alex
/todo admin purge badactor confirm
```

## Permissions

```text
onembcmi.todo.use
onembcmi.todo.add
onembcmi.todo.edit
onembcmi.todo.list
onembcmi.todo.complete
onembcmi.todo.remove
onembcmi.todo.clear
onembcmi.todo.search
onembcmi.todo.share
onembcmi.todo.cooldown.bypass
onembcmi.todo.limit.50
onembcmi.todo.limit.250
onembcmi.todo.admin
onembcmi.todo.admin.inspect
onembcmi.todo.admin.purge
onembcmi.todo.admin.reset
onembcmi.todo.admin.reload
```

`onembcmi.todo.admin` gates shared debug output and the generic admin usage page. The narrower admin nodes gate inspect, purge, reset, and reload, so a moderator can be granted review access without receiving the broad debug permission.

Open-entry limit overrides are config-driven. The default config includes:

```text
onembcmi.todo.limit.50
onembcmi.todo.limit.250
```

Grant one of those permissions through LuckPerms, or add more `permission=amount` entries to `limits.permission-overrides`.

## Placeholders

```text
%onembcmi_todo.enabled%
%onembcmi_todo.open%
%onembcmi_todo.completed%
%onembcmi_todo.total%
%onembcmi_todo.limit%
%onembcmi_todo.remaining%
%onembcmi_todo.cooldown_seconds%
%onembcmi_todo.lifetime_completed%
%onembcmi_todo.latest%
%onembcmi_todo.latest_completed%
%onembcmi_todo.last.player%
%onembcmi_todo.last.action%
%onembcmi_todo.last.text%
%onembcmi_todo.runtime.added%
%onembcmi_todo.runtime.completed%
%onembcmi_todo.runtime.removed%
%onembcmi_todo.cache.size%
```

Example checks:

```text
papi parse Alex %onembcmi_todo.open%
papi parse Alex %onembcmi_todo.remaining%
papi parse Alex %onembcmi_todo.latest%
papi parse Alex %onembcmi_todo.lifetime_completed%
```
