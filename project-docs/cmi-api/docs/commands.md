# Commands

This page documents the global command shape. Individual plugins have their own command pages under [plugins](plugins/README.md).

`/1mblib` is canonical. `/1mbcmi` remains a compatibility alias with the same subcommand behavior.

## Feature command directory

Use the [player command index](https://docs.1moreblock.com/player-guides/commands/) for examples of commands you can try in game. For module-specific commands, open the relevant [plugin guide](plugins/README.md).

| Activity | Where to look |
| --- | --- |
| Island menus and trading | [BentoBox](plugins/bentobox-player-guide.md) |
| Camp tools, gathering and quests | [Forage](plugins/forage-camps.md#commands) |
| Chat and teleport requests | [RecordingMode](plugins/recordingmode.md#optional-tpauto-module) |
| Player lookups and client compatibility | [StaffCenter](plugins/staffcenter.md#commands) and [Profile](plugins/profile.md) |
| Server health, hoppers and world summaries | [ServerCheck](plugins/servercheck.md#how-staff-use-it) |

## Player guidance controls

`/guidance` opens shared optional-hint settings, also reachable through `/tips settings` and AutoSell's Filters menu. See [Player guidance](player-guidance.md) for the choices and connected features.

```text
/guidance [settings|status]
/guidance normal|fewer|off
/guidance chat|actionbar
/guidance pause|resume
/guidance welcomes [on|off]
/guidance recent [page]
/guidance hidden [page]
/guidance hide|later|restore <hint-key>
/guidance restore all
/guidance preview|help|info|retry
```

## Hide and Sheep

`/sheep` opens Woolbur's event menu. `/hideandsheep` is an alias. The feature installs dormant; enabling and starting are separate actions. See the [staff reference](plugins/hideandsheep.md) and [player guide](plugins/hideandsheep-player-guide.md).

```text
/sheep
/sheep help
/sheep info
/sheep join
/sheep leave
/sheep stats
/sheep rewards
/sheep book
/sheep admin
/sheep admin enable|disable
/sheep admin setspawn
/sheep admin radius|duration|gathering|points|decoys <number>
/sheep admin preset <id>
/sheep admin custom <scale> <upside-down> <rainbow> <color>
/sheep admin setup
/sheep admin setup list
/sheep admin setup preset <normal_regular|speedrun|difficulty_high>
/sheep admin setup save|load|replace|delete <name...>
/sheep admin reset
/sheep admin world <role> <actual-world,...>
/sheep admin start|stop|status|history
/sheep admin reload
/sheep admin claims [player-uuid]
/sheep admin receipt <claim-uuid>
/sheep admin retry <claim-uuid>
/sheep admin resolve <claim-uuid> delivered|refund <evidence note...>
/sheep debug
/sheep debug enable true|false
/sheep debug cleanup <uuid|player>
```

Players must join each round through the menu or `/sheep join` before Woolbur or decoy touches can score. Joining applies the temporary `hideandsheep_playing` fair-play subgroup through LuckPerms. `/sheep leave` releases it and prevents same-round re-entry while preserving points. Staff can force cleanup with `/sheep debug cleanup <uuid|player>`, even while dormant or when no active record remains. Names resolve only from trusted local real-name records; UUIDs must be actual server UUIDs.

`duration` is search time in seconds. `gathering` defaults to 120 seconds before searching; use 0 to skip it or choose up to 600. Players can teleport while gathering, but sheep and scoring begin afterward. `decoys` accepts 1–16; the starting count fixes the per-decoy points for that round. Costume `preset` offers eight designs, while `setup preset` applies a full round's rules.

Set the arrival point in game, then choose `setup preset normal_regular`, `speedrun`, or `difficulty_high` in the Saved setups menu or by command. These preserve the current arrival point, enablement, rewards and saved setups. `/sheep admin reset` restores only the normal-regular rules: radius 128, twelve decoys, 360 search seconds, 120 gathering seconds, 100 first-place points, and scale 0.75. Existing configured preparation stays unchanged on upgrade until staff deliberately select a preset or reset. Start separately from the GUI, command, or direct console.

`/sheep admin setup save Spawn Meadow` remembers the full preparation; `setup load Spawn Meadow` restores it without starting. Names accept spaces without quotes. Browse saved setups through `/sheep admin`; replacing and deleting are explicit actions. Player reward claims use separately mapped worlds.

## Current Global Library Commands

Feature commands remain separate from these library controls. For the fall event, `/hv` opens Halloween Virus, and `/hunt hv` routes to the same module. See the [player commands](plugins/halloweenvirus.md#commands) and [full staff command reference](plugins/halloweenvirus-administration.md#staff-commands), including live spawning controls, regional outbreaks, particle/glow tuning, player resets, balance reports and reward-kit keepsake templates. `/hv debug commands`, `/hv debug permissions` and `/hv debug placeholders` show the running module's catalogs to authorized staff.

```text
/1mblib info
/1mblib status
/1mblib version
/1mblib dashboard [text] [section] [filter] [page]
/1mblib explain <feature> <online-player>
/1mblib doctor [full]
/1mblib config diff <id> [page]
/1mblib config preview <id> <path> <value>
/1mblib features
/1mblib storage
/1mblib colors
/1mblib help
/1mblib debug plugins
/1mblib debug plugins <category>
/1mblib debug cmi
/1mblib debug plugin <plugin>
/1mblib debug plugin <plugin> health
/1mblib debug plugin <plugin> commands [page]
/1mblib debug plugin <plugin> permissions
/1mblib debug plugin <plugin> placeholders
/1mblib debug plugin <plugin> config
/1mblib debug plugin <plugin> all
/1mblib debug bundle
/1mblib debug clean cache [global|all|plugin <plugin>] [--dry-run]
/1mblib debug clean playerdata plugin <plugin> [--dry-run|--confirm]
/1mblib docs commands [all|plugin] [discord|github]
/1mblib docs permissions [all|plugin] [discord|github]
/1mblib docs all [all|plugin] [discord|github]
/1mblib config <plugin>
/1mblib config set <plugin> <path> <value>
/1mblib gui test
/1mblib gui examples
/1mblib rules [page]
/1mblib rules validate
/1mblib rules test <rule>
/1mblib player resolve <name|uuid>
/1mblib player cached <name|uuid>
/1mblib validate <material|world|duration|uuid|money|id|page|feature> <value>
/1mblib translations status
/1mblib translations missing [plugin|all]
/1mblib translations reload
```

## Current Global Command Reference

| Command | Purpose |
| --- | --- |
| `/1mblib info` | Introduces the shared library and links to the detailed GitHub documentation. |
| `/1mblib help` | Shows the shared command reference. |
| `/1mblib version` | Shows concise version, build, Java, Paper, and repository metadata. |
| `/1mblib status` | Shows build, Java/Paper target, hook status, CMI status, and data root. |
| `/1mblib dashboard [text] [section] [filter] [page]` | Browse permitted tools in game or console. Sections include features, config, doctor, pending, performance, integrations, docs and changes. |
| `/1mblib explain <feature> <online-player>` | Check shared access using a visible online account name or server UUID. |
| `/1mblib doctor [full]` | Show findings and recovery guidance first. Add full for all successful checks. |
| `/1mblib config diff <id> [page]` | Compare loaded settings and declared defaults without changing them. |
| `/1mblib config preview <id> <path> <value>` | Validate a proposed scalar without writing the file. |
| `/1mblib features [category]` | Lists registered 1MB Library features with active/config/dependency/validation health, optionally filtered by category. |
| `/1mblib storage` | Shows the latest background storage totals and sample age. A stale result keeps the last successful measurement. |
| `/1mblib colors` | Privately previews muted straw text with current accents and bold, coloured status labels. Requires `onembcmi.global.debug`; sample text only, with no settings or balance changes. |
| `/1mblib debug plugins [category]` | Lists registered features and health states in a compact debug-friendly view. |
| `/1mblib debug cmi` | Prints CMI, CMILib, CMI-API, server, and plugin metadata for support. |
| `/1mblib debug plugin <plugin>` | Shows a summary for one registered feature. |
| `/1mblib debug plugin <plugin> health` | Shows config default repair status, missing keys, validation issues, and metadata counts for a feature. |
| `/1mblib debug plugin <plugin> commands [page]` | Lists command usage, short purpose notes, and permission hints for a feature. |
| `/1mblib debug plugin <plugin> permissions` | Lists permissions declared by a feature plugin. |
| `/1mblib debug plugin <plugin> placeholders` | Lists declared placeholders for a feature plugin. |
| `/1mblib debug plugin <plugin> config` | Lists flattened config paths, values, types, and whether they are settable. |
| `/1mblib debug plugin <plugin> all` | Prints summary, commands, permissions, placeholders, and config for a feature. |
| `/1mblib debug bundle` | Writes a sanitized support bundle folder with environment, feature, config, translation, and recent cache-log summaries. |
| `/1mblib debug clean cache [global|all|plugin <plugin>] [--dry-run]` | Clears selected cache data without touching playerdata. |
| `/1mblib debug clean playerdata plugin <plugin> [--dry-run\|--confirm]` | Removes only that plugin's section from shared playerdata files. |
| `/1mblib docs commands [all|plugin] [discord|github]` | Writes generated command Markdown from runtime command help and plugin.yml command roots. |
| `/1mblib docs permissions [all|plugin] [discord|github]` | Writes generated permission Markdown from plugin.yml metadata and command-help references. |
| `/1mblib docs all [all|plugin] [discord|github]` | Writes one generated command and permission Markdown snapshot for admin review. |
| `/1mblib config <plugin>` | Shows the config file and top-level config keys for a feature. |
| `/1mblib config set <plugin> <path> <value>` | Saves a supported setting and applies the change. Wait for confirmation. If the file changed, review and reload it before retrying. |
| `/1mblib gui test` | Opens a shared GUI framework smoke-test page. |
| `/1mblib gui examples` | Opens shared GUI framework examples with pagination and confirmation demos. |
| `/1mblib rules [page]` | Lists configured safe shared action rules. |
| `/1mblib rules validate` | Validates shared action rule ids, triggers, conditions, and action safety. |
| `/1mblib rules test <rule>` | Previews a shared action rule without dispatching unsafe command actions. |
| `/1mblib player resolve <name|uuid>` | Resolves an exact real name, known UUID, or unique CMI nickname from local online/cache data. |
| `/1mblib player cached <name|uuid>` | Resolves an exact real name or known UUID while intentionally ignoring nicknames. |
| `/1mblib validate <material\|world\|duration\|uuid\|money\|id\|page\|feature> <value>` | Validates and canonicalizes one common command argument without changing server state. |
| `/1mblib translations status` | Shows missing and extra translation key counts for each registered feature. |
| `/1mblib translations missing [plugin\|all]` | Lists missing and extra translation keys for one feature or all features. |
| `/1mblib translations reload` | Reloads shared and feature translation files. |

## Player next steps

`/next [other|chat|rewards|focus|guide|welcome|help]` opens a focused global hub. Use `/next rewards [chat] [page]` to review ready suggestions. Try `/afkshrine next` for pending tokens, or `/autosell next`, `/passport next`, `/journeymap next` and `/forage next` for other activities. See [Dynamic next steps](next-steps.md).

### One pinned focus goal

`/next focus` opens the shared focus controls. Add `choose`, `chat`, `hide`, `show`, `clear` or `help`. An optional feature and page follow `choose` or `chat`. Integrated feature next commands also accept `focus` to open their chooser. See [One pinned focus goal](focus-goals.md) for examples and coverage.

### First-success checklists

`/next guide` opens the shared first-step activity list. Use `autosell`, `passport`, `forage`, `journeymap`, or `todo`, followed optionally by `chat`, `later`, `dismiss`, or `resume`. The four feature-specific next commands also accept `next guide`. See [First-success checklists](first-success-checklists.md).

### Progression previews

`/votetokens path [chat]` (use + progress access), `/journeymap path [chat]` (use access). Both support the visual path and chat fallback; browsing never claims rewards. VoteTokens also joins `/next` and `/votetokens next` with an on-demand reward-path suggestion. See [Progression previews](progression-previews.md).

### Streak guidance

`/kitstreak guide [track|kit:<kit>] [chat]` opens the streak window and milestone guide. `/kitstreak status [target]` uses the short chat view. `/kitstreak next` and `/next` offer one relevant streak path. Optional due reminders use `/guidance`, including Later, Hide and Off. See [Streak guidance](streak-guidance.md).

### Focused welcome

`/next welcome` shows one current return summary in chat, even with optional hints Off. `/guidance welcomes on|off` changes only automatic return welcomes; `/guidance welcomes` opens the settings menu. A requested summary cancels any automatic welcome still waiting for this login. See [Focused welcome](focused-welcome.md).

### Community contribution

`/collect community [chat|retry]` shows personal and shared saved score, the configured payoff, and a safe way to help. `retry` reloads a failed background score index. `/collect next`, `/next`, and `/next focus choose collect` connect the active goal to shared guidance. See [Community contribution](community-contribution.md).

## Fireworks

`/_fireworks` is staff-only, including info/help/tab suggestions. It supports `gui`, `create`, `edit <id>`, `list [page]`, `give <player> <id> <amount> [receipt-uuid]`, `inspect [player]`, `enable|disable|retire <id>`, `preview <id>`, `stop|resume`, `reload`, `info|help|admin|status`, and `debug`. Console supports non-GUI operations. No player-facing command or use permission. See [Fireworks](plugins/fireworks.md).

## Advent

`/advent` opens the Christmas index. `claim`, `tree`, `elf`, `stories`, `stats` and `help` provide player views. `/advent admin` opens staff preparation; see [the complete command list](plugins/advent.md). Regular commands never unlock a present.
