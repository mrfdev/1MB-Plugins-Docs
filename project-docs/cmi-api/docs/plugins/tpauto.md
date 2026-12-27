# TPAuto module for RecordingMode

TPAuto adds a per-player toggle for automatically accepting incoming CMI teleport requests. It is meant for trusted roles such as streamers, event hosts, staff, or build-team leads who receive many `/tpa` or `/tpahere` requests and do not want to type `/tpaccept` for every request.

TPAuto listens for CMI's `CMIPlayerTeleportRequestEvent` and checks the target player's saved toggle and permissions. After a short delay it verifies the same request is pending before running `cmi tpaccept {requester}` as the target player. CMI remains responsible for request storage, cooldowns, warmups, safety checks, and teleport delivery.

The module ships in [RecordingMode](recordingmode.md) and starts dormant on a fresh installation. While recording with TPA muted, automatic acceptance pauses and the saved TPAuto preference is retained.

## Player FAQ

### What does TPAuto accept?

When enabled and permitted, it automatically accepts supported incoming `/tpa` and `/tpahere` requests. It is not a friends-only allowlist, so only leave it on when you want incoming requests accepted.

### How do I switch it on or off?

Use `/recording tpauto on`, `/recording tpauto off`, and `/recording tpauto status`. The older `/tpauto` commands work too. Access is granted to selected roles; having ordinary teleport commands does not necessarily include TPAuto.

### Does it skip teleport delays or world restrictions?

No. It accepts the request through the normal teleport system. That system still controls warmups, cooldowns, safety checks, and whether the teleport can proceed.

## Commands

Each `/tpauto` action also works under `/recording tpauto`. The RecordingMode host switch is `/recording admin module tpauto [true|false]`.

```text
/tpauto
/tpauto on
/tpauto off
/tpauto toggle
/tpauto status
/tpauto reset
/tpauto info
/tpauto help
/tpauto admin inspect <player>
/tpauto admin set <player> <on|off>
/tpauto admin reset <player>
/tpauto admin reload
/tpauto debug status
/tpauto debug commands [page]
/tpauto debug permissions [page]
/tpauto debug placeholders [page]
/tpauto debug config [page]
/tpauto debug set config <path> <value>
/tpauto debug all
```

## Example Commands

```text
/tpauto on
/tpauto status
/tpauto off
/tpauto admin inspect Alex
/tpauto admin set Alex on
/tpauto debug set config accept.tpahere true
/tpauto debug set config accept.delay-ticks 2
/tpauto debug set config notifications.requester true
```

## Permissions

```text
onembcmi.tpauto.use
onembcmi.tpauto.status
onembcmi.tpauto.admin
onembcmi.tpauto.admin.inspect
onembcmi.tpauto.admin.set
onembcmi.tpauto.admin.reset
onembcmi.tpauto.admin.reload
```

`onembcmi.tpauto.use` is intentionally `default: false`, so you can roll it out to trusted ranks only. The status command accepts either `onembcmi.tpauto.use` or `onembcmi.tpauto.status`.

## Placeholders

```text
%onembcmi_tpauto.enabled%
%onembcmi_tpauto.active%
%onembcmi_tpauto.state%
%onembcmi_tpauto.cmi.accepting_tpa%
%onembcmi_tpauto.runtime.requests%
%onembcmi_tpauto.runtime.accepted%
%onembcmi_tpauto.runtime.skipped%
%onembcmi_tpauto.online.active.count%
%onembcmi_tpauto.last.requester%
%onembcmi_tpauto.last.target%
%onembcmi_tpauto.last.action%
%onembcmi_tpauto.last.result%
%onembcmi_tpauto.cache.size%
```

Example checks:

```text
papi parse Alex %onembcmi_tpauto.active%
papi parse Alex %onembcmi_tpauto.state%
papi parse Alex %onembcmi_tpauto.cmi.accepting_tpa%
```
