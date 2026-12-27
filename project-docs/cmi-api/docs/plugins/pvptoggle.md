# PvPToggle

PvPToggle is the 1MB-CMIAPI replacement for the standalone `1MB-PvPToggle` plugin. It gives players a personal `/pvp` switch, stores state in shared `plugins/1MB-CMIAPI/CMIAPILIB/playerdata/<uuid>.yml`, and uses the same pastel MiniMessage output, help, debug, config, translation, and placeholder patterns as the rest of the 1MB-CMIAPI feature jars.

This plugin is intentionally built from scratch inside this repo. The first version preserves the useful behavior from the standalone plugin while making room for richer CMI combat integrations later.

The visible chat prefix is intentionally shortened to `PvP`, while the internal feature id and jar remain `pvptoggle` / `PvPToggle` for migration compatibility.

## Player FAQ

### How do I choose whether to fight other players?

Use `/pvp on`, `/pvp off`, or `/pvp status`. In normal worlds both players must have PvP enabled and be eligible before player damage is allowed.

Repeating `/pvp on` or `/pvp off` reports that the requested state is already set. If PvP is currently unavailable, `/pvp on` explains why instead. Staff commands targeting another player also distinguish an existing state from a new change.

### Why can I not turn PvP off right now?

Recent PvP combat can start a cooldown, and designated PvP worlds can force it on. Check the message and `/pvp status`; your personal toggle does not override those world rules.

### Why does my setting briefly say it is loading?

Your saved preference loads in the background when you join. Wait for it to finish before changing PvP. Personal PvP stays protected while loading; forced-PvP worlds and the server's eligibility rules still apply.

### Does PvP off protect me from every kind of damage?

No. It controls supported player-versus-player damage. Mobs, falls, lava, and other environmental dangers are separate.

### Why did my PvP setting turn off automatically?

The server can disable PvP when you become ineligible, for example by entering creative mode, enabling god mode or vanish, or moving to a world where PvP is disabled.

### Do I need to enable PvP again after dying?

No. Death and temporary protection preserve your chosen PvP setting. Fighting remains blocked while you are dead or temporarily ineligible. Once you respawn and are eligible again, PvP and its particles resume automatically if your setting is still on. The respawn world's rules still apply.

## Commands

```text
/pvp
/pvp help
/pvp info
/pvp status
/pvp toggle
/pvp on
/pvp off
/pvp <player>
/pvp status <player>
/pvp toggle <player>
/pvp on <player>
/pvp off <player>
/pvp reload
/pvp admin inspect <player>
/pvp admin reset <player>
/pvp admin reload
/pvp debug
/pvp debug status
/pvp debug commands [page]
/pvp debug permissions [page]
/pvp debug placeholders [page]
/pvp debug config [page]
/pvp debug set config <path> <value>
/pvp debug all
```

## Example Commands

```text
/pvp
/pvp info
/pvp help
/pvp status
/pvp toggle
/pvp on
/pvp off
/pvp Alex
/pvp status Alex
/pvp toggle Alex
/pvp admin inspect Alex
/pvp admin reset Alex
/pvp reload
/pvp debug status
/pvp debug set config particles.template-mode nearby
/pvp debug set config particles.nearby-distance 7.0
/pvp debug all
```

## Permissions

```text
onembcmi.pvptoggle.use
onembcmi.pvptoggle.others
onembcmi.pvptoggle.others.set
onembcmi.pvptoggle.bypass
onembcmi.pvptoggle.reload
onembcmi.pvptoggle.admin
```

Legacy compatibility permissions:

```text
pvptoggle.allow
pvptoggle.others
pvptoggle.others.set
pvptoggle.bypass
pvptoggle.reload
```

## Placeholders

Primary 1MB-CMIAPI placeholders:

```text
%onembcmi_pvptoggle.enabled%
%onembcmi_pvptoggle.pvp.enabled%
%onembcmi_pvptoggle.pvp.state%
%onembcmi_pvptoggle.pvp.state_text%
%onembcmi_pvptoggle.pvp.state_onoff%
%onembcmi_pvptoggle.pvp.state_color%
%onembcmi_pvptoggle.pvp.state_display%
%onembcmi_pvptoggle.cooldown.remaining%
%onembcmi_pvptoggle.runtime.enabled_count%
%onembcmi_pvptoggle.runtime.allowed%
%onembcmi_pvptoggle.runtime.blocked%
%onembcmi_pvptoggle.runtime.cmi_pvp_start%
%onembcmi_pvptoggle.runtime.cmi_pvp_end%
```

Legacy PlaceholderAPI compatibility placeholders:

```text
%PvPToggle_pvp_state%
%PvPToggle_pvp_symbol%
%PvPToggle_pvp_state_clean%
%PvPToggle_pvp_enabled%
%PvPToggle_pvp_state_text%
%PvPToggle_pvp_state_onoff%
%PvPToggle_pvp_state_color%
%PvPToggle_pvp_state_display%
```
