# Commands

This project uses existing mcMMO and DiscordSRV commands.

## Player-Facing Commands Mentioned By The Alert

Every milestone card includes the same progress hint, even when skill data is unavailable.

| Command | Purpose |
| --- | --- |
| `/mcstats` | Shows the player's mcMMO stats. |
| `/mcrank` | Shows the player's mcMMO ranking information. |
| `/mctop` | Shows top mcMMO players. |
| `/mcstats discord` | Shows Discord-oriented mcMMO progress output when available on the server. |

The server's mcMMO setup controls which commands are available.

## Maintainer Commands

Follow the [validator setup](installation.md#validate-changes-locally), then check the rules from the project root.

```sh
./scripts/validate.sh
```

In game, use [PlaceholderAPI's parse command](https://wiki.placeholderapi.com/users/commands/) to check your own power level and one skill on a test server.

```text
/papi parse me %mcmmo_power_level%
/papi parse me %mcmmo_level_mining%
```

After saving the [marked block](installation.md) on the test server, reload DiscordSRV.

```text
/discord reload
```

The server console can also run `discord reload`.

## Info Command Note

The docs list `/mcstats` as the main command for checking progress. The alert adds no `/mcstats info` command.
