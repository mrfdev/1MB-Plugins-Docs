# Summer Floaties Installation

## Requirements

- Installed Oracle JDK 25 for Gradle and Java 25 bytecode compilation
- Installed Oracle JDK 27 for unit, integration, Java self-tests and local Paper smoke tests
- Java 25 or newer to run Paper 26.4.1. The compatibility checks use Oracle JDK 27.
- Paper runtime target 26.4.1
- Gradle 9.8.0 or newer to build from source
- Optional: PlaceholderAPI for placeholders
- LuckPerms, CMI and CMILib for the default permission and `/kits` workflow. The plugin also starts standalone.

Release metadata is centralized in `gradle.properties`. This release builds against `io.papermc.paper:paper-api:26.4.1.build.91-beta`, targets Java 25 bytecode, and pins `Paper 26.4.1 build 91 (BETA)` for runtime checks. See the [integration matrix](integrations.md) before selecting reward or placeholder providers.

## Install

1. Obtain deployment approval separately. Verify the tested JAR against its SHA-256, then stop the intended server in an authorized window and back up the full installation.
2. Keep only the reviewed plugin JAR at the top level of `plugins/`. Exclude the smoke probe, fixtures and all test data.
3. Before startup, prepare `plugins/EventFloaties/config.yml` from the existing settings or a fresh copy of the bundled template. Set `event.live: false`. The shipped template is live by default.
4. Verify the immutable edition and copy all eight matching files to `plugins/EventFloaties/blueprints/`. Keep the originals and all player data. A failed initial load needs a restart after repair.
5. Check the [provider prerequisites](integrations.md), including CMI's nine one-use kits and player access to `/kits`.
6. Start with rewards closed. Verify `/floatie info`, `/floatie admin status`, `/floatie admin reward health` and `/floatie admin reward unresolved`. Require READY, schema 2, the expected edition, eight blueprints and reconciled import counts.
7. Follow the checklist. Enable only after separate authorization. Restart for edition, queue or retention changes. Use `/floatie reload` for ordinary edits and wait for activation.

## Update

Upgrading an existing `0.1.x` installation requires configuration and data migration. Follow the 0.2.x ledger migration guide before replacing the JAR.

1. Use the tested local artifact with its checksum and obtain separate deployment approval.
2. Set `event.live: false` on the old version and stop the server.
3. Back up the entire `plugins/EventFloaties/` folder and the old jar outside the server directory.
4. Merge the required schema-2 sections, six status messages and eight-blueprint list while the server is stopped. A missing status message can leave the player seeing only the prefix.
5. Replace the old EventFloaties jar in `plugins/`.
6. Start the server and review the console for EventFloaties load and migration messages.
7. Run `/floatie admin status`.
8. Run `/floatie admin reward health` and require `READY` at schema `2`.
9. Review migration counts and every entry from `/floatie admin reward unresolved`.
10. Keep `event.live: false` until the staff-only checks are complete.

## Data Files

Runtime files:

```text
plugins/EventFloaties/config.yml
plugins/EventFloaties/blueprints/<id>.yml
plugins/EventFloaties/reward-storage/reward-ledger.sqlite
plugins/EventFloaties/reward-storage/backups/reward-ledger.sqlite.bak
plugins/EventFloaties/reward-storage/legacy-backups/
plugins/EventFloaties/reward-storage/quarantine/
plugins/EventFloaties/reward-storage/reward-storage.lock
plugins/EventFloaties/reward-storage/recovery-required.txt (only when operator recovery is required)
plugins/EventFloaties/reward-storage-established.txt (permanent loss-prevention sentinel)
```

Blueprint files are intentionally one file per floatie so staff can copy known-good blueprints between test and live servers.

The SQLite ledger atomically owns completion, permanent entitlement, operation, component, evidence, and recovery audit state. The lock permits only one plugin process to own the ledger, and the permanent sentinel prevents loss of the whole storage directory from looking like a first install. Never copy or delete only part of `reward-storage/`. For a deliberate server migration, stop both servers and transfer the whole EventFloaties data folder with a verified backup.

For a clean test-to-live transfer, copy only:

```text
plugins/EventFloaties/config.yml
plugins/EventFloaties/blueprints/<final-id>.yml
```

Do not copy:

```text
plugins/EventFloaties/playerdata/
plugins/EventFloaties/claims.yml
plugins/EventFloaties/reward-storage/
plugins/EventFloaties/reward-storage-established.txt
plugins/EventFloaties/blueprints/test*.yml
.DS_Store
server logs, worlds, or temporary Paper test-server files
```

The deployment artifact is the verified JAR alone. EventFloaties is standalone. The summer reward workflow requires LuckPerms, CMI and CMILib, including the plural `/kits` alias. Preserve the existing CMI kit usage and LuckPerms data. The optional 1MB Library bridge guards direct inventory changes.

On every durable-ledger startup, existing `playerdata/*.yml` and `claims.yml` are checked off-thread. Source files remain untouched and new sources receive validated byte-for-byte backups before import. A legacy `rewarded-at` marker becomes permanent historical dispatch evidence; completion without that evidence becomes `REVIEW_REQUIRED` and is never automatically paid. Unchanged imports are skipped, while a changed imported source fails closed.

Existing `config.yml` files need an explicit `event.edition-id`, `event.required-blueprints`, `reward-storage`, allowlist and either structured bundles or versioned legacy lists for this summer migration. Fix configuration errors before relying on admin debug. Restart after a failed storage startup.
