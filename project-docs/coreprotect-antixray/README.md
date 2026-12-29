# 1MB-AntiXRay

`1MB-AntiXRay` is a small CoreProtect add-on used by 1MoreBlock to review ore-breaking patterns and investigate suspicious mining activity.

Canonical player docs: <https://docs.1moreblock.com/custom-server-plugins/coreprotect-antixray/>

This branch is updated for:

- Paper `26.3`
- plugin.yml `api-version` `26.3`
- Java `25`
- CoreProtect on a modern Paper test server
- Build line `v2.0.11-0xx-j25-26.3`

## Commands

| Command | Description | Example |
| --- | --- | --- |
| `/xlu info` | Shows the player-facing introduction, useful starting commands, canonical docs URL, and installed version/build. | `/xlu info` |
| `/xlu <player-or-uuid> [days] [page]` | Runs a CoreProtect lookup for tracked block breaks. If `[days]` is omitted, the plugin uses `defaults.lookup-days`. When paginated in-game output is enabled, the optional page argument opens a cached page without re-running the lookup. Valid UUID input is auto-resolved through the server's known player cache first. | `/xlu mrfloris 30 2` |
| `/xlu compare <player1> <player2> [days] [page]` | Compares two players across the same lookup window. In compare mode, `percent` and `total` sorting prioritize the biggest differences between the two players. | `/xlu compare mrfloris yakirarage 30` |
| `/xlu uuid <player-uuid> [days] [page]` | Resolves a UUID to the server's known player name, then runs the same lookup flow. Useful when a player changed names. | `/xlu uuid <player-uuid> 30` |
| `/xlu last [page]` | Reopens the most recent cached lookup for that sender. In paginated in-game mode, an optional page opens a cached page directly. | `/xlu last 2` |
| `/xlu <player-or-uuid> [days] -sort <mode>` | Runs a lookup with a one-off sort override. Valid modes are `importance`, `percent`, `total`, and `name`. The same override also works with `/xlu compare` and `/xlu uuid`. | `/xlu mrfloris 30 -sort percent` |
| `/xlu <player-or-uuid> [days] -world <world>` | Limits a lookup to one loaded world. This same flag also works with `/xlu compare` and `/xlu uuid`. | `/xlu mrfloris 30 -world world_nether` |
| `/xlu <player-or-uuid> [days] -highvalue` | Forces the curated high-value ore view for a single lookup. The same override also works with `/xlu compare` and `/xlu uuid`. | `/xlu mrfloris -highvalue` |
| `/xlu <player-or-uuid> [days] -all` | Forces the full tracked-ore view for a single lookup. The same override also works with `/xlu compare` and `/xlu uuid`. | `/xlu mrfloris 30 -all` |
| `/xlu <player-or-uuid> [days] -zeros` | Includes zero-result rows for a single lookup. The same override also works with `/xlu compare` and `/xlu uuid`. | `/xlu mrfloris 30 -zeros` |
| `/xlu help` | Shows command help in chat or console. | `/xlu help` |
| `/xlu debug` | Shows plugin, Java, server, and CoreProtect diagnostic info. | `/xlu debug` |
| `/xlu debug help` | Lists the available debug subcommands. | `/xlu debug help` |
| `/xlu debug permissions` | Lists permission nodes, defaults, and what they do. | `/xlu debug permissions` |
| `/xlu debug commands` | Lists supported commands and usage notes. | `/xlu debug commands` |
| `/xlu debug config` | Shows the active logical config values. | `/xlu debug config` |
| `/xlu debug health` | Shows a shorter operational status view. | `/xlu debug health` |
| `/xlu debug baseline` | Shows both the manually rebuilt Server Baseline and the separate Observed Lookup Baseline status. | `/xlu debug baseline` |
| `/xlu debug baseline rebuild` | Rebuilds `plugins/1MB-AntiXRay/baseline.yml` from the CoreProtect SQLite database in the background. | `/xlu debug baseline rebuild` |
| `/xlu debug baseline clear` | Deletes `plugins/1MB-AntiXRay/baseline.yml` and clears the loaded baseline cache. | `/xlu debug baseline clear` |
| `/xlu debug baseline observed` | Shows observed collection, eligibility, freshness, identity, and persistence details. | `/xlu debug baseline observed` |
| `/xlu debug baseline observed clear` | Deletes only `plugins/1MB-AntiXRay/observed-baseline.yml` and clears retained observations. | `/xlu debug baseline observed clear` |
| `/xlu debug clean <cache|reports|baseline|observed|all>` | Cleans cached lookup data, exported reports, rebuilt baseline data, observed data, or all of them. | `/xlu debug clean reports` |
| `/xlu debug set <key> <value>` | Writes a supported config value and reloads `config.yml`. | `/xlu debug set console-report.sort-mode percent` |
| `/xlu reload` | Reloads `plugins/1MB-AntiXRay/config.yml` without restarting the server. | `/xlu reload` |

## Permissions

| Permission | Default | Description |
| --- | --- | --- |
| `cpantixray.use` | `op` | Allows the player or console sender to run lookups, compares, UUID lookups, and `/xlu last`. |
| `cpantixray.admin` | `op` | Allows `/xlu reload`, `/xlu debug`, `/xlu debug baseline`, `/xlu debug clean`, `/xlu debug set`, and all admin-only debug pages. Also includes `cpantixray.use`. |

## Reading The Output

Two summary lines often need a little interpretation:

```text
Staff Verdict: Unusual pattern (heuristic; high-value 8.12%)
Server Baseline: 365d all-world (diamond +0.44%, redstone +2.16%, emerald -0.63%, high-value -5.36%)
Observed Lookup Baseline: 30d all-world, 10 observations / 54,123 breaks, newest 2.0 d ago (diamond +0.31%, redstone -0.20%, emerald +0.04%, high-value +0.17%)
```

`Staff Verdict` is a heuristic quick-read. It uses the configured `staff-verdict.*` thresholds and does **not** mean the plugin has proven cheating.

- `high-value 8.12%` means `8.12%` of all tracked broken blocks in that lookup window were from the curated high-value material set.
- That high-value set is the combined ore side of the report, not base blocks like `stone`, `deepslate`, or `netherrack`.
- In the example above, that `8.12%` is the combined share of rows such as `diamond_ore`, `gold_ore`, `redstone_ore`, `lapis_ore`, and the rest of the tracked high-value list.

`Server Baseline` is different. It compares the current lookup against the smallest cached `baseline.yml` window at least as long as requested, or the largest cached fallback.

- A `+` value means the player's share for that ore is **above** the cached server baseline.
- A `-` value means the player's share for that ore is **below** the cached server baseline.
- Negative values are completely normal. They do **not** mean something is broken.
- These are best read as percentage-point differences, not as raw ore percentages.

Examples:

- `diamond +0.44%` means this lookup's diamond share is `0.44` percentage points higher than the cached baseline for that period/scope.
- `emerald -0.63%` means this lookup's emerald share is `0.63` percentage points lower than the cached baseline.
- `high-value -5.36%` means the player's combined high-value share is `5.36` percentage points lower than the cached high-value baseline, even if one or two individual ores are above baseline.

The baseline label also tells you which cached snapshot was used:

- `365d` means the lookup was compared against the `365`-day cached baseline period.
- `alltime` means the lookup was compared against the full cached CoreProtect history that was included in the most recent baseline rebuild.
- `all-world` means it used the all-world baseline rather than a world-specific one.

`Observed Lookup Baseline` is a second, optional source of context. It pools only eligible fresh lookups staff actually ran, so it is staff-selected and is **not** a server population estimate. It never replaces or blends into `Server Baseline`, and it never changes the `Staff Verdict`.

- Collection is disabled by default.
- Only exact configured capture periods and sufficiently large lookups are retained.
- A report uses the smallest eligible retained window at least as long as its requested window; if none is that long, it uses the largest eligible window. The selected window is always shown in the label.
- A repeated authoritative-identity/window/scope lookup replaces the prior observation; unresolved name-only identities remain separate.
- The player being reviewed is excluded before the sample and pooled-break minimums are checked. Compare reports exclude both compared players from both references.
- World and all-world observations remain separate; any all-world fallback is labelled `all-world`.
- A metric-schema fingerprint prevents observations created from different tracked-material mappings from being mixed.
- The identity and metric-fingerprint algorithms are versioned in the file so `observed-baseline.yml` can be migrated into the planned combined CoreProtect add-on without guessing these contracts.

## Credits

- Original authors: xilefkfelix and The456gamer
- Compatibility and Gradle/test-server improvements: [Greymagic27](https://github.com/Greymagic27)
- 1MoreBlock maintenance, packaging, testing, and repo stewardship: [mrfloris](https://github.com/mrfloris)
- Thanks as well to the contributors listed in this repository’s history and to OpenAI for development assistance
