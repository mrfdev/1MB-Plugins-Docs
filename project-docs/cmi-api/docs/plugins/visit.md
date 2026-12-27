# Visit

## Purpose

Visit adds player-owned visit locations using hidden CMI warps. It behaves like a lightweight player-warp feature without exposing the generated warps in normal `/warps` lists.

When a player runs `/visit set`, the plugin creates or updates a hidden CMI warp in the configured `visits` group. Other players can then use `/visit <player>` to teleport there through CMI's teleport handler.

## Features

- Create one hidden CMI-backed visit warp per player.
- Store visit records in the Visit feature folder and keep CMI warp names stable.
- Put visit warps in a configurable CMI warp group, default `visits`.
- Keep visit warps hidden by default so they do not clutter normal warp lists.
- Allow an optional welcome message of up to 128 characters by default.
- Let visit owners update just the visit message with `/visit set msg <short message>`.
- Show a readable `/visit set status` list for Visit message, arrival, money, offline, cooldown, and perk state, with hover command hints and quick toggles that refresh the status view after changes.
- Let perked visit owners set arrival titles, subtitles, particle presets, and sound presets.
- Include 9 default particle presets and 9 default sound presets, all configurable in `config.yml`.
- Let visit owners turn their arrival feedback on/off with `/visit set effects`.
- Unlock arrival perks permanently when a visit reaches `/visit top`, when enabled by config.
- Use strict player-name validation for `/visit <player>` lookups.
- Use strict safe-text cleanup for player-written visit messages, titles, and subtitles.
- Let players update their visit location with `/visit set`; bare `/visit` shows their Visit status by default.
- Let players opt their visit into a configured whole-number money charge with `/visit set money`.
- Show a short payment line when a charged visit succeeds, with hover details for total cost, owner share, and server share.
- Let players choose a visit cooldown profile with `/visit cooldown short|normal|long|off`.
- Enforce a global visitor cooldown so one player cannot rapidly cycle through many visit targets.
- Show a paginated `/visit top` leaderboard for the most visited player places, capped by config.
- Notify the visit owner when another player successfully visits them, with a clickable message to run `/visit <owner>` and meet them there.
- Hide generated `visit_` CMI warp names from `/warp` and `/warps` tab completions.
- Let staff list, inspect, delete, reload, and resync visit records.
- Register command, permission, placeholder, and config metadata with `1MB-CMIAPI-LIB`.

## Player FAQ

### How do I let other players visit my build?

Stand at the arrival point and run `/visit set`. Players can then use `/visit <your-name>`. You have one Visit location; running `/visit set` again updates it.

### Why is my Visit missing from the normal warp list?

Visit locations are hidden from the normal warp list by design. Use `/visit <player>` or `/visit list` instead.

### Can visiting someone cost money?

Yes, if the server enables paid visits and the owner opts in. `/visit set status` shows your own settings. Charged visits report the payment after a successful visit.

### How do I change the welcome text or remove my Visit?

Use `/visit set msg <message>` to change the welcome text without moving the location. `/visit unset` removes your Visit. Extra arrival effects may require an unlocked perk.

## Commands

```text
/visit
/visit set [welcome message]
/visit set status
/visit set msg <short message>
/visit set title <very short title>
/visit set subtitle <short subtitle>
/visit set particles <preset|off|status>
/visit set sound <preset|off|status>
/visit set effects [on|off|status]
/visit set money [on|off|status]
/visit cooldown [short|normal|long|off|status]
/visit <player>
/visit info [player]
/visit unset
/visit list [page]
/visit top [page]
/visit admin list [page]
/visit admin warps [page]
/visit admin inspect <player>
/visit admin delete <player>
/visit admin sync
/visit admin reload
```

Alias:

```text
/pvisit
```

Global library examples:

```text
/1mblib debug plugin visit
/1mblib debug plugin visit all
/1mblib config visit
/1mblib config set visit cmi.warp-group visits
/1mblib translations reload
```

## Permissions

```text
onembcmi.visit.use
onembcmi.visit.set
onembcmi.visit.list
onembcmi.visit.arrival
onembcmi.visit.arrival.title
onembcmi.visit.arrival.particles
onembcmi.visit.arrival.sound
onembcmi.visit.admin
onembcmi.visit.admin.inspect
onembcmi.visit.admin.delete
onembcmi.visit.admin.sync
onembcmi.visit.admin.reload
```

## Placeholders

```text
%onembcmi_visit.enabled%
%onembcmi_visit.total%
%onembcmi_visit.has_visit%
%onembcmi_visit.warp%
%onembcmi_visit.welcome%
%onembcmi_visit.title%
%onembcmi_visit.subtitle%
%onembcmi_visit.particle_preset%
%onembcmi_visit.sound_preset%
%onembcmi_visit.arrival_enabled%
%onembcmi_visit.arrival_unlocked%
%onembcmi_visit.offline_allowed%
%onembcmi_visit.money_charging%
%onembcmi_visit.visits%
%onembcmi_visit.last_visited_by%
%onembcmi_visit.runtime.teleports%
%onembcmi_visit.cache.size%
```
