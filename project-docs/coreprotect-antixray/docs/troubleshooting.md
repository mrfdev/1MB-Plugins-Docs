# 1MB-AntiXRay Troubleshooting

## The Plugin Disables Itself on Startup

Check these first:

- CoreProtect is installed in `plugins/`
- CoreProtect enabled successfully before `1MB-AntiXRay`
- CoreProtect exposes a supported API version (`7` through `13`)
- The server is running a supported Java runtime (`25` target, newer compatible runtimes may still work depending on server policy)

If CoreProtect is missing or unsupported, the plugin logs an error and disables itself intentionally.

CoreProtect `25.0-rc1` reports API `13`. Builds that only accept APIs through `12` disable themselves with this release; install the updated plugin build.

## CoreProtect 25 Lookups Work but the Server Baseline Cannot Rebuild

CoreProtect 25 defaults new installations to DuckDB. The manually rebuilt Server Baseline reads SQLite `database.db` and cannot rebuild from a DuckDB database. Normal lookups and comparisons use the CoreProtect API and work with both tested backends. See the compatibility verification.

## `/xlu` Says You Do Not Have Permission

Check that the sender has the right permission:

- `cpantixray.use` for normal lookups, compares, UUID lookups, and `/xlu last`
- `cpantixray.admin` for reload, debug pages, baseline management, clean actions, and config writes

Start with `/xlu info` and `/xlu help` to confirm the command is present and to review the available subcommands.

## A Lookup Shows `Tracked breaks: 0`

That usually means one of these:

- the player did not break any tracked materials in the selected window
- the selected world filter removed all matching rows
- CoreProtect has no matching history for the requested player/window/material set

Try a longer time window or remove the world filter.

## `Server Baseline` Does Not Appear

Check these conditions:

- `baseline.enabled: true`
- `baseline.include-in-reports: true`
- `plugins/1MB-AntiXRay/baseline.yml` exists
- a baseline was rebuilt successfully with `/xlu debug baseline rebuild`

Use `/xlu debug baseline` to confirm whether a cached baseline is loaded.

## `Observed Lookup Baseline` Does Not Appear

This source is deliberately conservative. Check `/xlu debug baseline observed` and confirm:

- collection was enabled long enough to retain eligible observations; it may be disabled now without hiding retained references
- `baseline.observed-lookups.include-in-reports: true`
- a configured capture-period cohort is ready; the report chooses the smallest ready period at least as long as its window, or the largest ready fallback
- each retained observation meets `minimum-tracked-breaks-per-observation`
- after excluding the player being reviewed (or both compare players), the cohort still meets both the observation-count and pooled-break minimums
- the matching world cohort, or a clearly labelled all-world fallback, has not expired

Opening cached pages, changing sort order, or using `/xlu last` does not create observations because those actions do not perform fresh CoreProtect lookups.

## Observed Baseline Load or Save Warning

`/xlu debug health` and `/xlu debug baseline observed` show the load state and last persistence error. Transient save failures retain dirty in-memory state and retry with bounded backoff. An invalid or unsupported `observed-baseline.yml` is preserved and collection pauses rather than overwriting it. Make a recoverable copy for inspection, then use `/xlu debug baseline observed clear` only if intentionally discarding that observed data is acceptable. This command never deletes the manually rebuilt `baseline.yml`.

## Baseline Rebuild Takes Time

This is normal on large CoreProtect databases. Baseline rebuilds are separate admin tasks and are not part of normal lookups. Use `/xlu debug baseline` before and after rebuilding to confirm the cached file state.

## `/xlu last` or Page Numbers Stop Working

Cached in-game pages expire after a limited time. If a cached page is gone, rerun the lookup or compare command that created it.

## Config Changes Do Not Seem to Apply

Use one of these:

- `/xlu reload`
- `/xlu debug set <key> <value>`
- server restart

Remember that `startup.self-check-enabled` only affects future plugin enables, not the already-finished current startup.

## Exported Reports Are Missing

Check:

- `reports.auto-export`
- that the plugin can write to `plugins/1MB-AntiXRay/reports/`
- whether someone cleaned reports with `/xlu debug clean reports` or `/xlu debug clean all`
