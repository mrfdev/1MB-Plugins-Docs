# Installation

## Requirements

- Java 25-compatible bytecode; the current automated server tests use installed Oracle JDK 27
- Paper 26.4.1 build 91 BETA with an additional runtime check on build 90 BETA

Optional integrations:

- mcMMO `2.3.003` for native power level reads and level conversion
- PlaceholderAPI `2.12.4-DEV-270` (compile API `2.12.3`) for placeholders
- CMI `9.8.12.3` with CMILib `1.6.1.6` for vanish/god player-state checks
- 1MB Library Core `1.0.5-918` (`1MB-CMIAPI-Lib`) for shared feature registration and player-state reads
- LuckPerms `5.5.98` or another permission plugin for skill unlock permissions
- The additional local test matrix uses LuckPerms `5.5.103`, plus matching Library Core and AutoSell. More has no direct economy dependency.

## Install

1. Obtain separate deployment and restart approval. Recheck the running Paper revision and actual plugin set. Distinguish upstream `mcMMO` from this optional add-on. Check for an existing More JAR, a queued update or retained data before treating this as a first install.
2. Verify the SHA-256 against the release record. With the server stopped, back up plugins, configuration, worlds and player databases together. Preserve any previous More JAR outside the active plugin directories.
3. Place only the verified More release in `plugins/`. Leave mcMMO, Library and integration JARs in place. Never install the probe, synthetic data, harness or fixture properties.
4. Start with normal authentication and exploit protections. Wait for the `Enabled with ... configured skill(s)` line. Check logs, `/mcmmore info`, `/mcmmore debug status` and `/mcmmore debug health` for the expected version, integrations, active tasks, storage and holds.
5. Check permissions, stats, placeholders and a normal survival action. Existing permissions are retained. For new grants, use the intended group or exact server UUID. Review any existing `tracking.allow-god-mode: true` explicitly. Keep conversion disabled until the ledger, native backups and gameplay economics are approved.

### First XP check

1. Run `/mcmmore validate`, then `/mcmmore debug health`. Check the sampler,
   autosave, profile locks and the integrations you installed.
2. Exploration and Aquatics are enabled by default. Both need a rank grant.
   If the default group should earn both skills, the LuckPerms console commands are

   ```text
   lp group default permission set onembmcmmore.skills.exploration true
   lp group default permission set onembmcmmore.skills.aquatics true
   ```

3. Use a regular Survival player. Run `/mcmmore why Steve exploration`,
   replacing Steve with the exact username. Keep a leading Bedrock dot.
4. Ask the player to check `/mcmmore stats`, walk a short route and check
   again. Watch with `/mcmmore debug watch Steve exploration` to verify XP
   or see why a sample was blocked. A missing grant leaves stats visible.

## Update

For 1.0.3, check custom skill names and run `/mcmmore validate` after
startup. The skill ID `all` is reserved for resets. Update staff shortcuts
that used a missing scope for full resets. All resets now start with a
[preview](commands.md#resetting-progress).

Follow the same approval, backup and startup checks above. Preserve the existing
More data directory. Compare every managed YAML file with its backup after the
first start. Missing defaults and comments are added while explicit settings
are retained. Check totals, spent balances and history before opening access.

Update mcMMO separately. mcMMO manages its player data, and More grants native levels through the mcMMO API when conversion is enabled.
