# 1MB EventFloaties

## Player Instructions

Use these instructions in the floatie box book, quest text, or `/floatie help` style event notes. Keep the inspection tile wording visible; it is the part that makes player checks predictable.

Short version:

```text
1. Earn a Summer Floatie Token from the event.
2. The token tells you which floatie to build.
3. Build that floatie exactly at your base or island.
4. Include the inspection tile marker from the guide.
5. Stand on the inspection tile and run /floatie.
6. After the unlock message, open /kits to collect your reward.
7. Complete all eight to unlock the final kit.
```

Suggested book text:

```text
You earned a Summer Floatie Token!

This token tells you which floatie to build. Build it exactly at your base or island before the summer event ends.

Every floatie has an inspection tile marker. It is part of the build. Place it where the guide shows it, stand on it, and run /floatie.

If the summer spirit says your build is not done yet, keep adjusting it and try again later. If auto-detect picks the wrong floatie, run /floatie check <id>.

At 100%, wait for the unlock message. Open /kits in your preferred world and collect your reward. Finish all eight for the final kit.

Your token is not consumed. Keep it safe.
```

The longer page-by-page book template lives in [`docs/floatie-book-text.md`](docs/floatie-book-text.md). Use that file as the source for the actual floatie box books so event instructions stay consistent.

Inspection tile defaults:

- `LIGHT_BLUE_STAINED_GLASS` means a water floatie. The tile needs nearby water.
- `CUT_SANDSTONE` means a beach floatie. The tile needs nearby sand.

Players should build their own copy. A floatie that was already claimed by another player at the same inspection tile cannot be claimed again.

## Player Commands

- `/floatie info` - show plugin info, useful starting commands, release/build metadata, Java/Paper targets, and docs link.
- `/floatie` - check the floatie near you.
- `/floatie check [id]` - check a specific floatie, or all floaties you have tokens for.
- `/floatie progress` - show how many floaties you have completed.
- `/floatie help` - show command help.

`/floatie <id>` is intentionally not supported. Use `/floatie` for auto-detect and `/floatie check <id>` only as the manual backup.

If a player has already completed every registered floatie, `/floatie` skips scanning and behaves like `/floatie progress`.

Examples:

```text
/floatie info
/floatie
/floatie check duck
/floatie progress
```

## PlaceholderAPI

If PlaceholderAPI is installed, this plugin registers placeholders under `summerfloaties`. Replace `summer_floaties` in existing display templates with `summerfloaties`. PlaceholderAPI uses the first underscore to separate the expansion name from its parameter.

- `%summerfloaties_completed%`
- `%summerfloaties_total%`
- `%summerfloaties_remaining%`
- `%summerfloaties_percent%`
- `%summerfloaties_completed_<id>%`
- `%summerfloaties_has_token_<id>%`

Examples:

```text
%summerfloaties_completed%
%summerfloaties_completed_swan%
%summerfloaties_has_token_duck%
```

`has_token_<id>` only works for online players because the token is checked in the live inventory.

## Cooldowns

Normal player checks use two cooldowns:

- Global cooldown: 15 seconds.
- Per-player cooldown: 60 seconds.

Both are configurable in `config.yml`.

The global cooldown message can make the event feel shared: someone else is checking a floatie and the summer spirit needs a moment. The per-player cooldown message tells that player the summer spirit is swimming through `/summer` and will be back soon.

Admin/debug checks bypass cooldowns.
