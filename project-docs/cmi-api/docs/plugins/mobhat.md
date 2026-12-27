# MobHat

MobHat lets players wear a small whitelisted mob as a temporary cosmetic. It does not replace CMI's normal `/hat` item feature. Instead, it owns `/mobhat` and can optionally bridge only the specific `/hat mob ...` pattern into MobHat.

That keeps CMI's `/hat` behavior intact while still allowing a friendly shortcut for players.

## Features

- Spawns a safe cosmetic copy of a whitelisted mob.
- Mounts the stable `head` cosmetic mob on the player with Paper/Bukkit passengers.
- Includes an experimental offset-position test bed for `back`, `shoulder-left`, and `shoulder-right`, disabled by default for the limited live test.
- Keeps the real targeted mob in place when using `/mobhat target`.
- Supports baby mobs for `Ageable` entities.
- Supports modern entity scale through the `SCALE` attribute where available.
- Uses a whitelist and optional per-mob permissions for gradual rollout.
- Supports world allow/block rules, blocked environments, and optional per-world permissions.
- Can require one empty inventory slot before equipping, so it stays safe beside CMI `/hat` item workflows.
- Removes cosmetic mob hats on quit, death, world change, dismount, disable, and stale/orphan cleanup.
- Cancels damage, targeting, interaction, taming, breeding, item pickup and drops for marked MobHat entities.
- Includes Halloween bat, red baby fox and black baby cat cosmetics in fresh-install defaults.
- Keeps CMI's normal `/hat` command untouched except for the optional `/hat mob` bridge.

## Player FAQ

### How do I wear or remove a mob hat?

Use `/mobhat list` to browse supported mobs, then `/mobhat mob <type>` or `/mobhat target` while looking at an allowed mob. `/mobhat remove` takes it off.

### What does a Halloween MobHat purchase unlock?

The Ghost Points shop offers one permanent choice of Bat, Fox or Cat for 24 points in the 2026 edition. After the purchase completes, select it with `/mobhat mob bat`, `/mobhat mob fox` or `/mobhat mob cat`. Removing the temporary hat does not remove your unlock. Only one of those three choices can be purchased this edition; normal world and server availability rules still apply. See [Ghost Hunt](ghosthunt.md#november-2026-ghost-point-shop) for the shop deadline and other offers.

### Does using a pet as a hat take the real pet?

No. The hat is a cosmetic copy. The targeted mob remains in the world unchanged.

### Why did my hat disappear?

Mob hats are temporary. Quitting, dying, changing worlds, dismounting, or the feature being disabled can remove them. You can apply another hat when eligible.

### Why can I not select a particular mob?

Only allowed mob types work, and some require extra access or an allowed world. The default safety settings also require an empty inventory slot. Check `/mobhat status` and the message shown.

## Commands

```text
/mobhat
/mobhat help
/mobhat info
/mobhat status
/mobhat list [page]
/mobhat preview <type>
/mobhat mob <type>
/mobhat target
/mobhat position
/mobhat position <head|back|shoulder-left|shoulder-right|reset>
/mobhat remove
/mobhat reload
/mobhat admin inspect <player>
/mobhat admin remove <player>
/mobhat admin reload
/mobhat debug
/mobhat debug status
/mobhat debug commands [page]
/mobhat debug permissions [page]
/mobhat debug placeholders [page]
/mobhat debug config [page]
/mobhat debug set config <path> <value>
/mobhat debug all
```

Optional bridge:

```text
/hat mob <type>
/hat mob
```

When `alias.hat-mob.no-type-uses-target` is true, `/hat mob` with no type behaves like `/mobhat target`.

## Example Commands

```text
/mobhat info
/mobhat help
/mobhat list
/mobhat mob rabbit
/mobhat mob armadillo
/mobhat mob frog
/mobhat mob turtle
/mobhat mob bat
/mobhat mob fox
/mobhat mob cat
/mobhat position
/mobhat position reset
/mobhat target
/mobhat remove
/hat mob rabbit
/hat mob
/mobhat debug config
/mobhat debug set config mobs.baby-mobs-only false
/mobhat preview frog
/mobhat preview turtle
/mobhat admin inspect Alex
/mobhat admin remove Alex
/mobhat reload
```

## Permissions

```text
onembcmi.mobhat.use
onembcmi.mobhat.preview
onembcmi.mobhat.wear
onembcmi.mobhat.target
onembcmi.mobhat.remove
onembcmi.mobhat.position
onembcmi.mobhat.position.experimental
onembcmi.mobhat.alias.hatmob
onembcmi.mobhat.mob.*
onembcmi.mobhat.mob.<entity_type>
onembcmi.mobhat.world.*
onembcmi.mobhat.world.<world>
onembcmi.mobhat.admin
```

Examples:

```text
onembcmi.mobhat.mob.rabbit
onembcmi.mobhat.mob.armadillo
onembcmi.mobhat.mob.frog
onembcmi.mobhat.mob.turtle
onembcmi.mobhat.mob.bat
onembcmi.mobhat.mob.fox
onembcmi.mobhat.mob.cat
```

For the first limited live test, grant only the exact mob nodes you want a tester to use:

```text
onembcmi.mobhat.mob.rabbit
onembcmi.mobhat.mob.armadillo
onembcmi.mobhat.mob.frog
onembcmi.mobhat.mob.turtle
```

`mobs.require-per-mob-permission` defaults to true, so players need `onembcmi.mobhat.wear` plus either the exact mob permission or `onembcmi.mobhat.mob.*` before they can wear a whitelisted mob. `onembcmi.mobhat.target`, `onembcmi.mobhat.remove`, `onembcmi.mobhat.position`, and `onembcmi.mobhat.alias.hatmob` also default to false for explicit live-test grants.

`onembcmi.mobhat.preview` defaults to false. Grant it only to staff or testers who should inspect MobHat safety, position, and scale details before public rollout.

## Placeholders

```text
%onembcmi_mobhat.enabled%
%onembcmi_mobhat.active%
%onembcmi_mobhat.active.type%
%onembcmi_mobhat.allowed.count%
%onembcmi_mobhat.runtime.active_count%
%onembcmi_mobhat.runtime.spawned%
%onembcmi_mobhat.runtime.removed%
%onembcmi_mobhat.runtime.alias_uses%
%onembcmi_mobhat.runtime.target_uses%
%onembcmi_mobhat.runtime.denied%
%onembcmi_mobhat.world.allowed%
%onembcmi_mobhat.position%
%onembcmi_mobhat.position.default%
%onembcmi_mobhat.position.preference%
%onembcmi_mobhat.position.testbed%
%onembcmi_mobhat.last.player%
%onembcmi_mobhat.last.type%
%onembcmi_mobhat.last.position%
```

Example checks:

```text
papi parse Alex %onembcmi_mobhat.active%
papi parse Alex %onembcmi_mobhat.active.type%
papi parse Alex %onembcmi_mobhat.runtime.spawned%
```

## How `/hat mob` Works

Paper/Bukkit commands own the first command word, so this plugin cannot register an alias literally named `/hat mob`. CMI owns `/hat`.

The recommended live setup is to keep MobHat's built-in bridge disabled and create a CMI CustomAlias that forwards `/hat mob ...` to `/mobhat mob ...`.

If `alias.hat-mob.enabled` is set to true, MobHat listens to `PlayerCommandPreprocessEvent` and only intercepts this exact shape:

```text
/hat mob [type]
```

Then it cancels that command and dispatches the safe MobHat command:

```text
/mobhat mob <type>
```

If no type is supplied and `alias.hat-mob.no-type-uses-target` is true, it dispatches:

```text
/mobhat target
```

Normal CMI `/hat` usage is left alone.
