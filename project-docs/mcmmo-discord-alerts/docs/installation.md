# Installation

## Requirements

- Paper server with DiscordSRV installed.
- mcMMO installed and enabled.
- PlaceholderAPI installed and enabled.
- The mcMMO PlaceholderAPI expansion or built-in placeholders available for the `%mcmmo_*%` values used by the alert.
- The 19 custom 1MB skill emotes in the destination Discord server.
- A DiscordSRV channel mapping with webhook access for the intended destination.

The bundled local server uses Paper 26.1.2, DiscordSRV 1.30.5, mcMMO 2.2.049 and PlaceholderAPI 2.12.3-DEV-265. The Java validator runs separately on the maintainer's machine.

## Prepare the block

1. Back up the destination's `plugins/DiscordSRV/alerts.yml`.
2. Locate `# BEGIN mcMMO milestones` through `# END mcMMO milestones` in the reference `alerts.yml`. Copy both rules together. The gold rule uses the webhook and description defined by the first rule.
3. If upgrading, replace the previous mcMMO power-level rule or marked block. For a fresh install, insert the block under the existing `Alerts:` key, aligned with the other list items. Never append the new rules alongside the old rule. The older standalone example contains overlapping triggers.
4. Confirm both `Channel` values use the correct mapping. Check the [1MB emotes, title link and avatar](configuration.md). The reference uses `global`.

To print just the section for review, run this from the project root.

```sh
sed -n '/^  # BEGIN mcMMO milestones$/,/^  # END mcMMO milestones$/p' alerts.yml
```

## Validate changes locally

Update the marked section in the reference first, then in `servers/Server-Two-Paper-26.1.2/plugins/DiscordSRV/alerts.yml`. Preserve the other entries in each file.

```sh
./scripts/validate.sh
```

The [validator setup](../README.md#validation) requires installed Oracle JDKs 25 and 27 and the bundled DiscordSRV JAR. A successful run confirms that both 1MB blocks match and the sample events select the expected cards. Changes to unrelated alerts can differ between files.
