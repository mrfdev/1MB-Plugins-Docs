# Installation

## Requirements

- Paper `26.3` server, pinned to build `175` (`STABLE`)
- Installed Oracle JDK `25` for Gradle and compilation; installed Oracle JDK `27` for all automated tests and the maintained test server
- Installed Gradle `9.8.0` or newer for Java 27 toolchains (this Mac has `9.8.2`)
- CoreProtect installed before `1MB XRayHeuristics`
- A build of this plugin produced from the current Gradle setup

Verified build metadata from this repository:

- Current release: `2.0.5-033-j25-26.3`
- Semantic version: `2.0.5`
- Build number: `033`
- Gradle and compiler JDK: installed Oracle JDK `25`
- Automated test JDK: installed Oracle JDK `27`
- Java bytecode target: `25`
- Maintained server runtime: installed Oracle JDK `27`
- Paper compile target: `26.3.build.175-stable`
- Declared `plugin.yml` api-version floor: `26.3`
- CoreProtect compile target: `25.0` with API `13`
- Minimum runtime CoreProtect API accepted by code: `11`

Paper 26.3 requires Java 25 or newer. This project compiles all plugin, test and smoke-probe sources with Oracle JDK 25 and `--release 25`, while every automated test and maintained test server runs on Oracle JDK 27. The published compile dependency is `io.papermc.paper:paper-api:26.3.build.175-stable`; `plugin.yml` continues to declare the Minecraft version `26.3`.

## Install On A Server

1. Stop the server.
2. Make sure CoreProtect is already installed.
3. Place the newest `1MB-XRayHeuristics` jar in the server's `plugins/` folder.
4. Start the server.
5. Confirm the plugin creates `plugins/1MB-XRayHeuristics/`.

## First-Run Output And Files

The plugin creates or maintains:

- `plugins/1MB-XRayHeuristics/config.yml`
- `plugins/1MB-XRayHeuristics/locale.yml`
- `plugins/1MB-XRayHeuristics/weights.yml`
- `plugins/1MB-XRayHeuristics/data.json` when `StorageType: JSON`

## Recommended Readiness Checks

After startup, verify:

- `version xrayheuristics`
- `/xrayer info`
- `/xrayer help`
- `/xrayer debug`

`/xrayer debug` is the best built-in hook check because it reports:

- runtime Java version
- server version
- exact compiled Paper API and channel
- compiled Java bytecode target
- CoreProtect hook status
- CoreProtect version and API
- config, locale, and weights file paths
- current storage mode

## Updates

1. Stop the server.
2. Replace the old jar with the new jar.
3. Keep your existing `plugins/1MB-XRayHeuristics/` data directory.
4. Start the server.
5. Run `/xrayer info` and `/xrayer debug` again.

If you changed storage settings, restart fully instead of relying on `/xrayer reload`.
