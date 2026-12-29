# Troubleshooting

## DiscordSRV Warns About Simple Class Names

Use fully qualified event class names.

```text
com.gmail.nossr50.events.experience.McMMOPlayerLevelUpEvent
org.bukkit.event.player.PlayerCommandPreprocessEvent
```

Avoid old simple names such as `PlayerCommandPreprocessEvent`.

## The Alert Does Not Fire

Check the event, value and destination.

- The final total was a positive multiple of 25. One level-up from 24 to 26 can skip 25.
- mcMMO is installed and firing level-up events.
- `/papi parse me %mcmmo_power_level%` returns a positive whole number for the player.
- Both rules use the intended DiscordSRV channel mapping.
- `/discord reload` completed without errors.

## The Full Profile Is Missing

The short card at 25, 50 and 75 is intentional. Check a multiple of 100 for all three groups. A gold title appears only at a multiple of 1,000.

If the card says “Skill summary unavailable,” test the [skill placeholders](placeholders.md) with `/papi parse me %mcmmo_level_mining%` and substitute each other key in turn. A single unresolved value suppresses the rankings to avoid showing an incorrect top three. Zero is a valid skill level.

## Two Cards Appear at the Same Milestone

Search the destination config for `McMMOPlayerLevelUpEvent`. Keep the two marked milestone rules together and check for a leftover copy of the old rule. The standard condition must exclude multiples of 1,000. Run the validator against the local copies to check overlap. Independent level-up events can report the same total.

## Emotes Show As Raw Text

Discord custom emotes must exist on the Discord server. If an emote such as `:mcmmospears:` is missing, Discord will show the raw text.

## Webhook Avatar Is Missing

Check that this avatar URL is reachable.

```text
https://omgboards.com/media/1MB-mcMMO-logo.png
```

If the URL returns an error or redirects unexpectedly, Discord may omit the avatar.

## SpEL Errors When The Event Fires

SpEL expressions are evaluated when DiscordSRV processes the alert. A file can pass YAML validation but still fail later if an expression references a missing class, missing plugin, bad placeholder, or invalid method.

The local validator exercises the expressions with simulated player values. A successful check still requires a server test for real plugin registration and Discord delivery.

Use map syntax to access a plugin in DiscordSRV SpEL.

```text
#plugins['PluginName']
```
