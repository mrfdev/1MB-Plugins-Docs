# 1MB-AntiXRay Installation

## Requirements

- Paper server `26.3`, pinned build `175`, channel `STABLE`
- Compile target: Paper API `26.3.build.175-stable`
- Declared plugin metadata: `api-version: 26.3`
- Installed Oracle JDK `25` for Gradle and compilation; installed Oracle JDK `27` for automated tests and the maintained test server
- Plugin and test sources compile with `--release 25`; the bytecode target remains Java `25`
- CoreProtect already installed and loaded
- Supported CoreProtect API range in code: `7` through `13`

## Fresh Install

1. Start with a Paper `26.3` server running Java `27`.
2. Install a compatible CoreProtect jar into `plugins/`.
3. Place the latest `1MB-AntiXRay-v2.0.11-0xx-j25-26.3.jar` into `plugins/`.
4. Start the server.
5. Confirm the plugin enabled successfully.
6. Run `/xlu info`, `/xlu help`, and `/xlu debug health` as a readiness check.

The plugin data folder is:

```text
plugins/1MB-AntiXRay/
```

## Updating

1. Stop the server cleanly.
2. Replace the old top-level `1MB-AntiXRay` jar with the new jar.
3. Keep the existing `plugins/1MB-AntiXRay/` data folder unless you intentionally want to reset config, reports, audit logs, or cached baselines.
4. Start the server again.
5. Run `/xlu info` and `/xlu debug health` to confirm the expected build is active.

## Files Created by the Plugin

- `plugins/1MB-AntiXRay/config.yml`
- `plugins/1MB-AntiXRay/admin-actions.log`
- `plugins/1MB-AntiXRay/reports/`
- `plugins/1MB-AntiXRay/baseline.yml` after a baseline rebuild
- `plugins/1MB-AntiXRay/observed-baseline.yml` after observed collection is enabled and an eligible lookup is accepted

Keep `baseline.yml` and `observed-baseline.yml` as separate files. The first is a manually rebuilt aggregate from the CoreProtect SQLite database; the second is a bounded collection of staff-selected lookup summaries with per-observation identity-scheme metadata and a catalog of exact versioned metric descriptors. This separation is intentional and gives the future combined CoreProtect add-on an unambiguous migration source.

## Compatibility Notes

- This plugin is a CoreProtect add-on and does not replace CoreProtect.
- The codebase compiles against Paper API `26.3.build.175-stable`.
- The declared plugin metadata API version is `26.3`.
- The plugin checks CoreProtect API compatibility at enable time and disables itself if CoreProtect is missing or exposes an unsupported API version.
- CoreProtect `25.0` exposes API `13`; current Paper 26.3 runtime verification uses SQLite. The earlier Paper 26.2 RC1 verification covered both SQLite and DuckDB.
- The manually rebuilt Server Baseline requires CoreProtect's SQLite `database.db`; DuckDB Server Baseline rebuilding is not supported. See the compatibility verification.
