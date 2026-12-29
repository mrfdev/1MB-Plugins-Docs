# Installation And Building

## Requirements

- Paper server with BlueMap installed.
- Installed Oracle JDK 25 for Gradle and compilation, targeting Java 25 bytecode.
- Installed Oracle JDK 27 for all automated Java tests and Paper runtime verification.
- Installed Gradle 9.8.0+ and Python 3.11+ on PATH for build and fixture verification.
- Paper 26.3 build 263 stable is the maintained compile and release-test target.
- The exact compile coordinate is `io.papermc.paper:paper-api:26.3.build.263-stable`.
- BlueMapAPI `de.bluecolored:bluemap-api:2.8.2` and PlaceholderAPI `me.clip:placeholderapi:2.12.3` are resolved from their official Maven repositories.
- PlaceholderAPI is optional.

This release declares `api-version: 26.3` and is not intended for older Paper versions.

## Runtime Dependencies

Required:

- BlueMap 5.29 Paper JAR for this verification target.

Optional:

- PlaceholderAPI 2.12.3, for `%maphide_*%` placeholders.
- A permissions plugin such as LuckPerms, for rank-specific access and forced visibility nodes.

## Install

1. Stop the server.
2. Put the built MapHide jar in `plugins/`.
3. Make sure BlueMap is also in `plugins/`.
4. Remove or disable old `BlueMapPlayerControl-*.jar`, `1MB-MapHide-*.jar`, or duplicate `1MB-BlueMap-MapHide-*.jar` files.
5. Start the server.
6. Review `plugins/1MB-MapHide/config.yml`.
7. Run `/bmpc info` and `/bmpc help`.
8. Test `/map hide` as a player.

## Update

1. Stop the server.
2. Disable or remove the old MapHide jar.
3. Install the new jar.
4. Start the server.
5. Run `/bmpc status`.
6. Review the startup log for MapHide, BlueMap, PlaceholderAPI, and command errors.

Existing `config.yml` values are preserved. Missing defaults and managed comments are added during reload/startup.

## Readiness Check

Use:

```text
/bmpc status
/bmpc debug status
/bmpc debug commands
/bmpc debug permissions
/bmpc debug placeholders
```

The status output should show the MapHide version/build, exact compiled Paper API, BlueMap version, server version, Java runtime, and target build.
