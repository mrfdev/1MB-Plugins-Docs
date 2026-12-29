# 1MB-XRayHunter Installation

## Requirements

- Paper server
- Java `25` or newer; automated tests and the maintained development launcher use installed Oracle JDK `27`
- CoreProtect installed and enabled

Server target:

- Paper `26.3` build `175`, STABLE channel

Compile target:

- Paper API `26.3.build.175-stable`

Declared plugin API version:

- `api-version: '26.3'`

CoreProtect target:

- CoreProtect `25.0`
- CoreProtect API `13`

Notes:

- The current maintained support target is CoreProtect API `13`.
- The runtime hook still accepts some older API numbers internally, but those older versions are not the documented target for this branch.

## Installing The Release Jar

1. Install CoreProtect and start the server once so its data folder is created.
2. Stop the server cleanly.
3. Copy the XRayHunter jar into the server `plugins/` folder.
4. Start the server.
5. Confirm the plugin enables and reports that CoreProtect hooked successfully.
6. Review `plugins/1MB-XRayHunter/config.yml`.
7. Run `/xrayhunter info` and `/xrayhunter help`.

## Updating An Existing Installation

1. Stop the server cleanly.
2. Replace the old XRayHunter jar in `plugins/`; do not leave both old and new jars installed.
3. Start the server again.
4. Review the startup self-check and `config.yml`.
5. Run `/xrayhunter debug` to confirm the build metadata and CoreProtect hook status.

The plugin keeps its own data folder as:

- `plugins/1MB-XRayHunter/`

The internal Java package refactor does not move or rename that folder and does not require a configuration migration. A future move into the unified CoreProtect add-on will require its own documented import or compatibility procedure; do not install standalone XRayHunter alongside a combined implementation that already includes it.

## First-Run Readiness Checks

After installation, verify:

- CoreProtect is enabled before XRayHunter
- `/xrayhunter info` works
- `/xrayhunter help` works
- `/xrayhunter debug` reports `CoreProtect hooked: true`
- `/xrayhunter lookup 2d` returns either results or a clear no-data message
