# BedrockChatBridge

## Purpose

BedrockChatBridge is a temporary, fail-closed compatibility feature for servers using CMI Paper chat and Floodgate. It reroutes only chat from Floodgate player UUIDs after CMI has formatted it, then delivers the viewer-specific result as system chat. Java-player chat is left untouched. Remove the bridge once CMI provides the required Bedrock-compatible Paper chat behavior directly.

## Commands

```text
/bedrockchatbridge status
/bedrockchatbridge info
/bedrockchatbridge help
/bedrockchatbridge debug status
/bedrockchatbridge debug health
/bedrockchatbridge debug reload
/bedrockchatbridge debug hooks
/bedrockchatbridge debug config
/bedrockchatbridge debug set config <path> <value>
/bedrockchatbridge debug enable <true|false>
```

The command uses the shared feature gateway. Live enable schedules a late ordering check even when the one-time startup event has already passed. Cold startup still re-registers and validates at `ServerLoadEvent` so an earlier zero-delay task cannot become the final listener order.

## Permission

```text
onembcmi.bedrockchatbridge.admin
```

The permission defaults to `false` and controls diagnostics, configuration edits, and live lifecycle changes. Console and `onembcmi.global.config.set` retain the shared lifecycle control behavior.
