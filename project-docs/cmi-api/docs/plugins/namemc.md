# NameMC

NameMC is the 1MB-CMIAPI migration of the standalone `NameMCVoteLink` / `1MB-NameMC` plugin. It keeps the public `/namemc` command and the `%onembnamemc_*%` PlaceholderAPI expansion, but now uses the shared 1MB-CMIAPI feature registry, commented config writer, MiniMessage style, debug metadata, and central data folders.

Disable the old standalone `1MB-NameMC` jar before testing this feature jar. Both plugins use `/namemc` and the `onembnamemc` PlaceholderAPI identifier.

## Purpose

Players can run `/namemc` to open the configured NameMC server page, click the heart, then return and run `/namemc verify`. The plugin checks NameMC's public API asynchronously, stores the player's latest like state, and runs one-time reward commands when the player is newly verified.

The default reward flow grants `onembnamemc.verified` through LuckPerms, broadcasts through CMI, plays a CMI sound, gives the CMI kit `namemc`, and sends a CMI private message.

## Player FAQ

### How do I claim the NameMC reward?

Open `/namemc`, follow the configured server-page link, and click the heart on NameMC. Then run `/namemc verify` in game. Eligible verified players receive the configured one-time reward.

### Why has my like not been verified yet?

The check depends on NameMC’s response and a server-wide verification cooldown. Follow the chat message, wait if asked, and try `/namemc verify` later. `/namemc status` shows your stored status.

### Can I unlike and like again for another reward?

No. The reward is recorded as a one-time claim. Verifying an already rewarded account does not pay it again.

## Commands

```text
/namemc
/namemc info
/namemc help
/namemc status
/namemc verify
/namemc reload
/namemc debug
/namemc debug status
/namemc debug config [page]
/namemc debug set <key> <value>
/namemc debug set config <key> <value>
/namemc debug verify [player]
/namemc debug verify <player> -force
/namemc debug player <player>
/namemc debug reward <player>
/namemc debug reward <player> -confirm
/namemc debug commands [page]
/namemc debug permissions [page]
/namemc debug placeholders [page]
/namemc debug all
```

Examples:

```text
/namemc
/namemc verify
/namemc status
/namemc debug
/namemc debug config
/namemc debug set api.global-cooldown-seconds 30
/namemc debug verify Alex
/namemc debug verify Alex -force
/namemc debug reward Alex
/namemc debug reward Alex -confirm
/namemc debug placeholders 2
```

## Permissions

Modern 1MB-CMIAPI permissions:

```text
onembcmi.namemc.use
onembcmi.namemc.verify
onembcmi.namemc.status
onembcmi.namemc.admin
onembcmi.namemc.reload
onembcmi.namemc.reward
onembcmi.namemc.livecheck
```

Legacy standalone permissions are still honored:

```text
onembnamemc.use
onembnamemc.verify
onembnamemc.admin
onembnamemc.verified
```

`onembnamemc.verified` remains the default reward marker so existing LuckPerms data and CMI kit checks continue to make sense.

## Placeholders

Shared 1MB-CMIAPI placeholders:

```text
%onembcmi_namemc.enabled%
%onembcmi_namemc.server%
%onembcmi_namemc.vote_url%
%onembcmi_namemc.verify_url%
%onembcmi_namemc.liked%
%onembcmi_namemc.reward_claimed%
%onembcmi_namemc.verified%
%onembcmi_namemc.total_players%
%onembcmi_namemc.total_liked%
%onembcmi_namemc.total_rewarded%
%onembcmi_namemc.total_pending_rewards%
%onembcmi_namemc.last_rewarded_player%
%onembcmi_namemc.last_rewarded_at%
```

Legacy `%onembnamemc_*%` placeholders:

```text
%onembnamemc_server%
%onembnamemc_vote_url%
%onembnamemc_likes_url%
%onembnamemc_verify_url%
%onembnamemc_liked%
%onembnamemc_liked_raw%
%onembnamemc_liked_since%
%onembnamemc_last_checked%
%onembnamemc_reward_claimed%
%onembnamemc_reward_claimed_raw%
%onembnamemc_reward_claimed_at%
%onembnamemc_verified%
%onembnamemc_verified_raw%
%onembnamemc_version%
%onembnamemc_build%
%onembnamemc_cooldown_seconds%
%onembnamemc_total_players%
%onembnamemc_total_liked%
%onembnamemc_total_rewarded%
%onembnamemc_total_pending_rewards%
%onembnamemc_last_rewarded_player%
%onembnamemc_last_rewarded_at%
```

Example checks:

```text
papi parse Alex %onembnamemc_verified%
papi parse Alex %onembnamemc_reward_claimed_at%
papi parse Alex %onembcmi_namemc.total_rewarded%
```
