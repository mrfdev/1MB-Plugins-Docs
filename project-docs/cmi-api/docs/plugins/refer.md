# Refer

Refer adds a two-step player referral flow:

1. The referring player runs `/refer <onlinePlayer>`.
2. The referred player confirms with `/refer verify`.
3. If both players pass the playtime and duplicate-claim checks, reward marker permissions are granted by configurable console commands.

The default reward marker permissions are:

```text
cmi.kit.refer
cmi.kit.referred
```

The intended CMI setup is that `cmi.kit.refer` unlocks the referrer's reward kit, while `cmi.kit.referred` unlocks or marks the referred player's separate reward. A referred player can still refer someone else later; receiving `cmi.kit.referred` does not block them from earning `cmi.kit.refer`.

## Player FAQ

### Who starts a referral, and who confirms it?

The player who invited their friend runs `/refer <friend>` while the friend is online. The friend then runs `/refer verify` before the request expires.

### Why can we not finish the referral yet?

Both players must meet the configured playtime and eligibility checks. Use `/refer status` and read the message for the unmet requirement. Rewards are limited; starting more requests does not bypass a previous claim.

### How do I reject or cancel a referral?

Use `/refer deny` to reject a request sent to you. Use `/refer cancel` to cancel one you started.

### Can I refer someone after being referred myself?

Yes. Being the referred player and being the referrer are separate roles. You can later invite someone else, subject to the playtime checks and reward limits.

## Commands

```text
/refer
/refer <player>
/refer verify
/refer accept
/refer confirm
/refer deny
/refer reject
/refer cancel
/refer status
/refer info
/refer help
/refer admin inspect <player>
/refer admin pending [page]
/refer admin reset <player>
/refer admin reload
/refer reload
/refer debug
/refer debug status
/refer debug commands [page]
/refer debug permissions [page]
/refer debug placeholders [page]
/refer debug config [page]
/refer debug set config <path> <value>
/refer debug all
```

## Example Flow

```text
/refer Bob
```

Bob sees a message telling him that the referrer says they referred him.

```text
/refer verify
```

If both players meet the configured requirements, the plugin runs the configured reward commands and writes both players' referral state into shared playerdata.

## Permissions

```text
onembcmi.refer.use
onembcmi.refer.start
onembcmi.refer.verify
onembcmi.refer.status
onembcmi.refer.cancel
onembcmi.refer.deny
onembcmi.refer.admin
onembcmi.refer.admin.inspect
onembcmi.refer.admin.reset
onembcmi.refer.admin.reload
```

`onembcmi.refer.admin` gates the shared debug command. The narrower admin nodes gate inspect, pending-list, reset, and reload behavior.

## Placeholders

```text
%onembcmi_refer.enabled%
%onembcmi_refer.claimed_referrer%
%onembcmi_refer.claimed_referred%
%onembcmi_refer.playtime.seconds%
%onembcmi_refer.eligible.referrer%
%onembcmi_refer.eligible.referred%
%onembcmi_refer.referrals.completed%
%onembcmi_refer.pending.count%
%onembcmi_refer.last.referrer%
%onembcmi_refer.last.referred%
%onembcmi_refer.last.result%
%onembcmi_refer.runtime.requests%
%onembcmi_refer.runtime.verified%
%onembcmi_refer.runtime.denied%
%onembcmi_refer.runtime.expired%
%onembcmi_refer.cache.size%
```

Example checks:

```text
papi parse Alex %onembcmi_refer.claimed_referrer%
papi parse Alex %onembcmi_refer.claimed_referred%
papi parse Alex %onembcmi_refer.pending.count%
```
