# 1MBStaffMsg

## Features

- Captures staff messages sent through `/s <message>`, `/staffmsg <message>`, and `/cmi staffmsg <message>`.
- Adds `/s recent [page]`, `/staffmsg recent [page]`, `/cmi staffmsg recent [page]`, and `/1mbstaffmsg recent [page]`.
- Adds `recent` as a tab suggestion for `/s`, `/staffmsg`, and `/cmi staffmsg` when the sender can use CMI staffmsg.
- Uses CMI's existing `cmi.command.staffmsg` permission by default, so the same staff members who can use staffmsg can view staffmsg recent history.
- Stores recent messages only in memory. Restarting or reloading clears the runtime list.
- Recent rows are compact. Hover over the sender for world, coordinates, time, source command, and online staff recipients.
- Clicking a recent sender suggests `/s ` for a quick staffmsg reply.
- Shift-clicking a recent sender inserts `/cmi tppos <x> <y> <z> <world>` for fast staff teleport follow-up.
- Alias-forwarded duplicates such as `/s <message>` becoming `/cmi staffmsg <message>` are collapsed within the configured duplicate window.
- The display order is configurable with `recent.order`.
- Optional console forwarding can turn console-side `s <message>` and `staffmsg <message>` into `cmi staffmsg <message>`.
- Optional chat shorthand lets staff type `# message` or `#message` in normal chat and send it to staffmsg instead of public chat.
- Optional persistent chat capture tracks `/s on`, `/staffmsg on`, and `/cmi staffmsg on`, then captures normal chat typed while persistent CMI staff chat is active so `/s recent` and Discord outbound can see those messages.
- Optional DiscordSRV intake can show messages from the configured Discord staffmsg channel in-game for staff.
- Optional DiscordSRV outbound fallback can mirror plugin-handled staffmsg messages such as chat shorthand to Discord when alerts.yml cannot see them.

## Commands

```text
/s recent [page]
/staffmsg recent [page]
/cmi staffmsg recent [page]
/1mbstaffmsg recent [page]
/1mbstaffmsg status
/1mbstaffmsg reload
/1mbstaffmsg info
/1mbstaffmsg help
/1mbstaffmsg debug
/1mbstaffmsg debug status
/1mbstaffmsg debug commands [page]
/1mbstaffmsg debug permissions [page]
/1mbstaffmsg debug placeholders [page]
/1mbstaffmsg debug config [page]
/1mbstaffmsg debug set config <path> <value>
# staff message
#staff message
```

## Example Commands

```text
/s this is a staff message through the existing CMI alias
/s recent
/s recent 2
/1mbstaffmsg status
/1mbstaffmsg debug config
/1mbstaffmsg debug set config recent.order oldest-first
/1mbstaffmsg debug set config chat-shorthand.enabled true
/1mbstaffmsg debug set config console-forward.enabled true
/1mbstaffmsg debug set config discord-to-minecraft.enabled true
/1mbstaffmsg reload
```

## Permissions

```text
cmi.command.staffmsg
onembcmi.staffmsg.admin
```

`cmi.command.staffmsg` is the default view/use permission because this plugin is intentionally extending the existing CMI staffmsg permission model.

`onembcmi.staffmsg.admin` gates reload, debug, and config inspection/set commands.

## Placeholders

```text
%onembcmi_staffmsg.enabled%
%onembcmi_staffmsg.recent.count%
%onembcmi_staffmsg.runtime.recorded%
%onembcmi_staffmsg.last.sender%
%onembcmi_staffmsg.last.message%
%onembcmi_staffmsg.last.sent_at%
%onembcmi_staffmsg.chat_shorthand.enabled%
%onembcmi_staffmsg.console_forward.enabled%
%onembcmi_staffmsg.discord_to_minecraft.enabled%
%onembcmi_staffmsg.discord_to_minecraft.available%
%onembcmi_staffmsg.discordsrv_outbound.enabled%
%onembcmi_staffmsg.cache.size%
```
