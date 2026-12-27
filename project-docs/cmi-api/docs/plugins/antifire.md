# AntiFire

## Commands

```text
/_antifire
/_antifire info
/_antifire help
/_antifire debug [overview|status|runtime|health|hooks|commands|permissions|placeholders|config|all]
/_antifire debug set config <path> <value>
/_antifire reload
/_antifire toggle <key> <value>
```

Examples:

```text
/_antifire info
/_antifire debug
/_antifire debug health
/_antifire debug placeholders
/_antifire debug set config allow-permanent-soul-fire true
/_antifire reload
/_antifire toggle allow-permanent-soul-fire true
/_antifire toggle prevent-fire-spread true
/_antifire toggle extinguish-delay-ticks 60
```

`/_antifire info` is public. Bare `/_antifire` shows the trusted help page to an authorized admin and otherwise shows the public information page. Console may use all management commands.

## Permissions

Primary nodes:

```text
onembcmi.antifire.use
onembcmi.antifire.admin
onembcmi.antifire.debug
onembcmi.antifire.reload
onembcmi.antifire.toggle
```

Legacy nodes:

```text
onembantifire.admin
onembantifire.debug
onembantifire.reload
onembantifire.toggle
```

`onembcmi.antifire.use` defaults to everyone. All management nodes default to false, so operators do not receive AntiFire administration automatically. Grant the admin node only to the owner and explicitly trusted staff through LuckPerms.

## Placeholders

```text
%onembcmi_antifire.enabled%
%onembcmi_antifire.protection.fire_spread%
%onembcmi_antifire.protection.block_burn%
%onembcmi_antifire.extinguish.enabled%
%onembcmi_antifire.permanent.soul_fire%
%onembcmi_antifire.runtime.tracked_fire%
%onembcmi_antifire.runtime.prevented_spread%
%onembcmi_antifire.runtime.prevented_burn%
%onembcmi_antifire.runtime.extinguished%
```

Examples:

```text
/papi parse me %onembcmi_antifire.enabled%
/papi parse me %onembcmi_antifire.runtime.tracked_fire%
/papi parse me %onembcmi_antifire.permanent.soul_fire%
```

## Protection Behavior

- Natural fire spread is cancelled when `prevent-fire-spread` is enabled.
- Block destruction from fire is cancelled when `prevent-block-burn` is enabled.
- Tracked player, lightning, lava, and other ignition sources are removed after the configured delay.
- Fire on netherrack remains permanent.
- Soul fire on soul sand or soul soil remains permanent only when `allow-permanent-soul-fire` is enabled.
- AntiFire does not currently prevent fire damage to players or mobs.
- Protection listeners use `EventPriority.HIGHEST`; MONITOR is reserved for read-only observation.
