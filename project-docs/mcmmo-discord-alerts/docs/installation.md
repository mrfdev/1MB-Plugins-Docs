# Installation

## Requirements

- Paper server with DiscordSRV installed.
- mcMMO installed and enabled.
- PlaceholderAPI installed and enabled.
- The mcMMO PlaceholderAPI expansion or built-in placeholders available for the `%mcmmo_*%` values used by the alert.
- The 19 custom 1MB skill emotes in the destination Discord server.
- A DiscordSRV channel mapping with webhook access for the intended destination.

The local test environment uses Paper 26.1.2, DiscordSRV 1.30.5, mcMMO 2.2.049 and PlaceholderAPI 2.12.3-DEV-265. The Java validator runs separately on the maintainer's machine.

## Prepare the block

1. Back up the destination's `plugins/DiscordSRV/alerts.yml`.
2. In `examples/mcmmo-milestones.yml`, copy from `# BEGIN mcMMO milestones` through `# END mcMMO milestones`. Leave out the top-level `Alerts:` key. The gold rule uses the webhook and description defined by the first rule.
3. If upgrading, replace the previous mcMMO power-level rule or marked block. For a fresh install, insert the block under the existing `Alerts:` key, aligned with the other list items. Keeping the old rule alongside the new block can produce duplicate posts.
4. Confirm both `Channel` values use the correct mapping. Check the [1MB emotes, title link and avatar](configuration.md). The reference uses `global`.

To print just the section for review, run this from the project root.

```sh
sed -n '/^  # BEGIN mcMMO milestones$/,/^  # END mcMMO milestones$/p' examples/mcmmo-milestones.yml
```

## Validate changes locally

Use installed Oracle JDKs 25 and 27. Set `DISCORDSRV_JAR` to the path of a local DiscordSRV 1.30.5 JAR and run the check from the project root.

```sh
DISCORDSRV_JAR=/path/to/DiscordSRV-Build-1.30.5.jar ./scripts/validate.sh
```

The check evaluates the standalone rules with sample player data. It also compares the mcMMO block in any local reference and test-server copies. A fresh clone needs no server directory or private configuration. The check reports how many local copies it compared.
