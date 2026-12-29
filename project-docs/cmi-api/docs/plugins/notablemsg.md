# NotableMsg

## Features

- `/n <message>` sends a private notable-channel message to online players with `onembcmiapi.notablemsg` and to console.
- `/n`, `/n toggle`, `/n on`, and `/n off` control notable chat for the sender. The selection lasts across messages and resets when the module stops. Check `/n status` after a restart.
- When notable chat is enabled, normal public chat from that player is cancelled and sent to notable chat.
- The default format uses the same `⚜` style marker as CMI staffmsg, adds a visible `[notable]` channel label, and uses a softer pastel green/cyan palette.
- The whole notable chat line has a hover tooltip showing `Command: /n`, sender name, world, and local server time.
- Clicking a notable chat line suggests `/n ` in the chat input for a quick reply.
- `/n help [page]` is paginated: notable-use commands appear first, and admin/debug commands appear on page 2 only when the viewer has the matching permissions.
- `/n recent [page]` shows recent notable messages from this runtime for quick staff follow-up. Each row is compact, shows oldest-to-newest within the page so the latest visible message lands at the bottom, and puts world, coordinates, time, and recipient details in the sender hover tooltip.
- The `/n recent` row order is configurable with `recent.order`; use `oldest-first` for newest at the bottom or `newest-first` for newest at the top.
- DiscordSRV support can mirror notable chat to a configured Discord channel with a safe console-side `discordsrv broadcast` command.
- DiscordSRV intake can listen to the configured Discord channel and show Discord replies in-game as notable chat, using the same `/n` recipient permission.
- If RecordingMode is installed, active recording players with `/recording set notablemsg off` are skipped as `/n` recipients.
- Message format, hover text, recent list size, DiscordSRV broadcast format, console logging format, max message length, and permission strings are configurable.
- Optional pass-through can forward selected `/n <subcommand>` entries to an existing command such as `/notable`.

## Commands

```text
/n <message>
/n
/n toggle
/n on
/n off
/n status
/n recent [page]
/n help [page]
/n info
/n reload
/n debug
/n debug commands [page]
/n debug permissions [page]
/n debug placeholders [page]
/n debug config [page]
/n debug set config <path> <value>
```

## Example Commands

```text
/n test
/n Could someone check the spawn queue?
/n on
/n off
/n status
/n recent
/n recent 2
/n help
/n help 2
```

## Permissions

```text
onembcmiapi.notablemsg
onembcmiapi.notablemsg.admin
onembcmi.notablemsg.admin
```

`onembcmiapi.notablemsg` is both the send and receive permission. This mirrors the simple CMI staffmsg style: if a player can use `/n`, they can also see the channel.

`onembcmiapi.notablemsg.admin` controls `/n reload`. The shared 1MB debug/config pages use `onembcmi.notablemsg.admin`.

## Placeholders

```text
%onembcmi_notablemsg.enabled%
%onembcmi_notablemsg.toggled%
%onembcmi_notablemsg.runtime.sent%
%onembcmi_notablemsg.runtime.discord_sent%
%onembcmi_notablemsg.last.sender%
%onembcmi_notablemsg.last.message%
%onembcmi_notablemsg.last.sent_at%
%onembcmi_notablemsg.discordsrv.enabled%
%onembcmi_notablemsg.discordsrv.command_available%
%onembcmi_notablemsg.discord_to_minecraft.enabled%
%onembcmi_notablemsg.discord_to_minecraft.available%
%onembcmi_notablemsg.cache.size%
```
