# Integrations

## DiscordSRV

DiscordSRV provides the alerts system, webhook formatting, Discord channel routing, and SpEL expression evaluation.

The two rules share one description and webhook through YAML anchors. DiscordSRV 1.30.5 resolves the embed color separately for each rule. Keep both rules together during installation.

See the [DiscordSRV alerts guide](https://docs.discordsrv.com/alerts/) for event triggers and conditions.

## mcMMO

mcMMO provides the level-up event and the player skill data surfaced through PlaceholderAPI.

Both rules listen to the fully qualified event name.

```text
com.gmail.nossr50.events.experience.McMMOPlayerLevelUpEvent
```

## PlaceholderAPI

In the local test environment, mcMMO 2.2.049 registers its own expansion with PlaceholderAPI. The rules depend on `%mcmmo_power_level%` and the 19 [skill placeholders](placeholders.md). Check their values on the server before installing any extra expansion.

## Discord Custom Emotes

Both the top three and the full profile use 1MB skill emotes. Keep the emote names stable when replacing artwork, otherwise the alert may show raw text instead of icons.

## 1MoreBlock Website Assets

Both cards use the [1MB mcMMO avatar](https://omgboards.com/media/1MB-mcMMO-logo.png) and link to the [mcMMO help thread](https://omgboards.com/threads/260970/).
