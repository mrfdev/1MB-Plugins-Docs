# 1MB-AntiXRay Configuration

## Startup

| Setting | Default | Valid values | Reload behavior | What it controls |
| --- | --- | --- | --- | --- |
| `startup.self-check-enabled` | `true` | `true`, `false` | Applies on the next plugin enable/server startup. Reload only affects future startups. | Prints the startup self-check summary in console. |

## Queue

| Setting | Default | Valid values | Reload behavior | What it controls |
| --- | --- | --- | --- | --- |
| `queue.enabled` | `true` | `true`, `false` | Takes effect on `/xlu reload`, `/xlu debug set`, or server restart for new requests. | Queues new lookups instead of rejecting them while another lookup is running. |

## Reports and Display

| Setting | Default | Valid values | Reload behavior | What it controls |
| --- | --- | --- | --- | --- |
| `reports.auto-export` | `true` | `true`, `false` | Applies on reload or restart for future exports. | Automatically writes lookup and compare reports to `plugins/1MB-AntiXRay/reports/`. |
| `display.friendly-material-names` | `false` | `true`, `false` | Applies on reload or restart. | Uses friendly names such as `Diamond Ore` instead of `diamond_ore`. |
| `defaults.lookup-days` | `30` | whole numbers from `1` through `24855` | Applies on reload or restart. | Default lookup window for `/xlu <player-or-uuid>` when `[days]` is omitted. The maximum keeps conversion to CoreProtect's signed-int seconds parameter safe. |

## Console Report

| Setting | Default | Valid values | Reload behavior | What it controls |
| --- | --- | --- | --- | --- |
| `console-report.enabled` | `true` | `true`, `false` | Applies on reload or restart. | Enables the cleaner modern console report. |
| `console-report.sort-mode` | `importance` | `importance`, `percent`, `total`, `name` | Applies on reload or restart; can be overridden with `-sort`. | Default console ore-row sort mode. |
| `console-report.high-value-ores-only` | `false` | `true`, `false` | Applies on reload or restart; can be overridden with `-highvalue` or `-all`. | Limits console ore rows to the curated high-value list. |
| `console-report.include-ores` | `true` | `true`, `false` | Applies on reload or restart. | Shows ore and ore-like rows in console output. |
| `console-report.include-base-blocks` | `true` | `true`, `false` | Applies on reload or restart. | Shows base blocks such as stone, deepslate, and netherrack. |
| `console-report.include-zero-results` | `false` | `true`, `false` | Applies on reload or restart; can be overridden with `-zeros`. | Shows rows with a total count of `0`. |
| `console-report.include-summary` | `true` | `true`, `false` | Applies on reload or restart. | Shows summary lines such as tracked breaks and Staff Verdict. |
| `console-report.include-lookup-time` | `true` | `true`, `false` | Applies on reload or restart. | Shows the lookup completion timing line. |
| `console-report.include-hidden-row-count` | `true` | `true`, `false` | Applies on reload or restart. | Shows how many zero-result rows were hidden and which ones they were. |

## In-Game Report

| Setting | Default | Valid values | Reload behavior | What it controls |
| --- | --- | --- | --- | --- |
| `ingame-report.legacy-format` | `true` | `true`, `false` | Applies on reload or restart. | Uses the older legacy in-game output instead of paginated chat pages. |
| `ingame-report.detail-page-size` | `5` | whole numbers `>= 1` | Applies on reload or restart. | How many ore rows each paginated in-game detail page shows before it splits into more pages. |
| `ingame-report.include-summary` | `true` | `true`, `false` | Applies on reload or restart. | Shows summary lines such as tracked breaks and Staff Verdict in in-game output. |
| `ingame-report.include-lookup-time` | `true` | `true`, `false` | Applies on reload or restart. | Shows the lookup completion timing line in in-game output. |
| `ingame-report.include-hidden-row-count` | `true` | `true`, `false` | Applies on reload or restart. | Shows the hidden zero-row section in paginated in-game output. |

## Command-Driven Config Edits

Admin config updates can be applied with:

- `/xlu debug config`
- `/xlu debug set <key> <value>`
- `/xlu reload`

`/xlu debug set` reloads the plugin config after saving the new value. Successful admin-side config actions are appended to `plugins/1MB-AntiXRay/admin-actions.log`.
