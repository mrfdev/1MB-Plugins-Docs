# 1MB-AntiXRay Integrations

## Required Dependency

### CoreProtect

CoreProtect is required. The plugin reads CoreProtect lookup results and, when requested, rebuilds cached baseline data from CoreProtect's SQLite `database.db`.

Verified details from the source:

- `depend: [CoreProtect]` in `plugin.yml`
- Supported CoreProtect API versions in code: `7`, `8`, `9`, `10`, `11`, `12`, and `13`
- If CoreProtect is missing or exposes an unsupported API, the plugin logs an error and disables itself

CoreProtect `25.0-rc1` reports API `13`; its legacy `performLookup(...)`, `parseResult(...)`, `ParseResult.getType()`, and `ParseResult.worldName()` contracts remain compatible. Lookups and comparisons were verified against its SQLite and DuckDB backends on Paper `26.2` build `121` (historical verification).

New CoreProtect 25 installations default to DuckDB. The manually rebuilt Server Baseline continues to require the active SQLite `database.db`; it cannot rebuild from DuckDB, MySQL, or ClickHouse. Keep this distinction in mind when changing the CoreProtect storage backend. Full verification details are recorded separately.

The optional Observed Lookup Baseline does not run extra CoreProtect lookups and does not scan `database.db`. It receives an immutable summary only after a normal single or compare lookup has completed successfully. Its aggregation, identity canonicalization, and metric-fingerprint services have no Bukkit or CoreProtect dependency; the current plugin is a thin adapter. The YAML records explicit identity and metric algorithm versions, so the subsystem and its existing file can move under the planned combined CoreProtect add-on without reimplementing hidden hash rules.

Current Paper 26.3 STABLE verification uses CoreProtect `25.0`, API `13`, and SQLite. See the stable verification for executed checks and backend limits.

## Paper and Java Compatibility

- Compile target: Paper API `26.3.build.175-stable`
- Declared plugin metadata API version: `26.3`
- Java target: `25`
- Build JDK: installed Oracle `25` for Gradle and compilation
- Automated tests and maintained Paper 26.3 runtime: installed Oracle `27`; see JDK workflow verification

## Permissions Plugins

There is no dedicated hard dependency on a specific permissions plugin. Access checks use Bukkit/Paper permission checks such as `sender.hasPermission(...)`, so operators, console, or a permissions plugin such as LuckPerms can grant access.

## PlaceholderAPI

This plugin does **not** register its own PlaceholderAPI placeholders.

## CMI, Vault, and Other Server Plugins

The plugin has no dedicated runtime integration with CMI, Vault, PlaceholderAPI, or other optional server plugins. If those plugins are present on the server, they may still appear in the wider server environment, but `1MB-AntiXRay` only directly depends on CoreProtect.
