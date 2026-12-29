# Installation and Updates

## Requirements

- Paper 26.4.1 build 91 from the `BETA` channel. Build 90 is the compatibility target.
- Java 25 or newer; the local test runtime remains Java 27. Compile with
  the dynamically discovered installed Oracle JDK 25 and Java 25 bytecode.
- The candidate `1MB-LootChest-v2.5.9.4-237-CMI-j25-26.4.1.jar`.
- Optional CMI and CMILib when holograms are required. See the
  [tested version pairs](integrations.md#cmi-and-cmilib).
- Optional `1MB-CMIAPI-AutoSell`; collection protection was verified with
  `1MB-Lib-Core` and `1MB-Lib-AutoSell` `1.0.4-916` or `1.0.5-918`.

DecentHolograms is not a supported backend for this build.
Lootbox continues without holograms when CMI or CMILib is absent.

## Fresh Installation

1. Stop Paper cleanly.
2. Place the Lootbox jar in the top-level `plugins/` directory.
3. Confirm there is only one LootChest/Lootbox jar there.
4. Install and start compatible CMI and CMILib builds when holograms are required.
5. Start Paper and wait for `LootChest ... Plugin loaded`.
6. Run `/lc info`, `/lc help`, and `/lc list`.
7. Create a disposable test Lootbox and verify open, empty, break, respawn,
   particle, and hologram behavior before using production data.

## Updating

Only an explicitly authorized operator should perform a deployment. Automatic
verification alone does not grant release or live approval.

1. Recheck the running build, integrations, plugin identity, checksum and logs.
   Hold the maintenance lock, prevent new activity and stop Paper cleanly.
2. Make a recoverable, consistent backup of the current JAR, complete
   `plugins/LootChest/`, worlds, player files, and affected integration data.
   Record the checksums, active and deferred counts and recent transactions.
3. Verify the tested SHA-256 against the release record.
   Move the previous JAR outside the plugin scan path and place the exact
   candidate in `plugins/`. Keep one copy. Keep the existing data directory.
   Leave the Paper version and integration set unchanged for this plugin update.
4. Start normally. Verify actual Paper/API version, `/lc info`, activation
   counts, `/lc audit`, the known seasonal worlds, holograms, AutoSell state
   and representative inventory behavior. Avoid a global respawn or repeated
   grant during verification. Release the lock only after acceptance.
5. On a mismatch, failed activation, missing metadata, new duplication or loss,
   keep access closed and stop. Archive the failed state separately. Restore
   the previous verified JAR and its matching data snapshot together, including
   coordinated world/player state if required. Reconcile activity after the
   snapshot before reopening. Never replay a grant automatically. Repeat the
   identity, audit and data checks before releasing the lock.

The latest gameplay-approved source is build 230, commit `3dc612feb28e`, preserved
on `master` and by `1mb-lootchest-v2.5.9.3-build230-approved`. Its exact JAR and
checksum are in the approval record.
Build 235 was the observed deployment. The 26.4.1 candidate awaits gameplay approval. Keep the approved
build-230 JAR separate from the later toolchain verification JAR that reused
build 230; their source commits and checksums differ. The prior approved
Paper 26.2 build 225 is also retained for rollback with its matching server/data
backup.

When AutoSell is installed, players must turn it off before opening, breaking,
receiving or picking up Lootbox rewards. A pending transaction or off-setting
save also delays collection. New messages are added to `lang.yml` while existing
translations are preserved. See [AutoSell troubleshooting](troubleshooting.md#autosell-blocks-loot-collection).

Saved particle names are validated against the running Paper API. Unmapped or typed
particles use `Particles.fallback_particle` and produce a concise warning.
