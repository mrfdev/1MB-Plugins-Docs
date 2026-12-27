# StartupDoctor

StartupDoctor ships inside ServerCheck. Use `/servercheck doctor` for its commands. [ServerCheck](servercheck.md)

## Purpose

StartupDoctor captures startup and runtime diagnostics for the 1MB Library stack. Its reports show versions, hooks, feature JARs, storage, and Paper settings that staff can refer to when investigating a problem.

StartupDoctor is read-only except for writing local report dumps to cache. It does not change CMI, CMILib, Paper, playerdata, permissions, economy, or feature plugin state.

## Features

- Capture a startup report shortly after the plugin stack finishes enabling.
- Run on-demand diagnostics from command output.
- Show a compact summary for support triage.
- Show Paper, Java, CMI, CMILib, PlaceholderAPI, LuckPerms, and Vault state.
- Verify CMI-API classes are visible to the feature jar.
- List registered 1MB Library features, categories, versions, and enabled state.
- List feature dependencies, optional hooks, shared data folders, cache folders, cache sizes, and expected jar names.
- Run a read-only folder doctor for missing feature folders, orphaned 1MB cache/data folders, stale or large caches, older active project jars, disabled project jars, and sensitive-looking file names. Loaded artifact filenames, independently owned AntiFire paths, and active compatibility-module data folders are recognized as owned even when their display names differ from their JAR names.
- Show suggested manual fixes for folder findings without deleting, moving, or editing files.
- Scan active `paper-global.yml`, `paper-world-defaults.yml`, and relevant explicit settings in loaded worlds' `paper-world.yml` files.
- Classify Paper settings as `PASS`, `NOTE`, `WARN`, or `FAIL`, with a separate overall `safe`, `review`, or `unsafe` result.
- Keep YAML reads and Paper safety report exports off the main server thread.
- Detect explicit exploit opt-ins, disabled identity or NBT protections, oversized-component sanitizer exclusions, duplicate UUID policy, overstacked loot handling, hopper event compatibility, and renewable-loot economy risks.
- Paginate current warnings for easier console and in-game review.
- Warn when optional hooks are required by config but missing.
- Write the latest diagnostics report or folder-doctor report to the StartupDoctor cache folder for support/debug use.
- Register command, permission, placeholder, and config metadata with `1MB-CMIAPI-LIB`.

## Commands

```text
/servercheck doctor status
/servercheck doctor help
/servercheck doctor info
/servercheck doctor summary
/servercheck doctor report
/servercheck doctor warnings [page]
/servercheck doctor hooks
/servercheck doctor features
/servercheck doctor storage
/servercheck doctor paper [page]
/servercheck doctor paper refresh
/servercheck doctor paper export
/servercheck doctor folders [page]
/servercheck doctor folders export
/servercheck doctor dump
/servercheck doctor reload
```

The compatible `/startupdoctor` and `/sdoctor` roots accept the same subcommands. Use the module's debug routes to inspect or edit its own settings.

```text
/servercheck debug doctor all
/servercheck doctor debug config
/servercheck doctor debug set config checks.require-placeholderapi true
```

## Permissions

```text
onembcmi.startupdoctor.use
onembcmi.startupdoctor.report
onembcmi.startupdoctor.dump
onembcmi.startupdoctor.admin
onembcmi.startupdoctor.admin.reload
```

Status, report views, exports, dumps, and reload require `onembcmi.startupdoctor.use`. Report views also require `onembcmi.startupdoctor.report`, exports and dumps require `onembcmi.startupdoctor.dump`, and reload requires `onembcmi.startupdoctor.admin.reload`. Debug routes require `onembcmi.startupdoctor.admin`.

## Placeholders

```text
%onembcmi_startupdoctor.enabled%
%onembcmi_startupdoctor.last.result%
%onembcmi_startupdoctor.last.reason%
%onembcmi_startupdoctor.warnings.count%
%onembcmi_startupdoctor.features.count%
%onembcmi_startupdoctor.cmi.version%
%onembcmi_startupdoctor.cmilib.version%
%onembcmi_startupdoctor.java.version%
%onembcmi_startupdoctor.paper.version%
%onembcmi_startupdoctor.paper.safety.result%
%onembcmi_startupdoctor.paper.safety.findings.count%
%onembcmi_startupdoctor.paper.safety.failures.count%
%onembcmi_startupdoctor.paper.safety.warnings.count%
%onembcmi_startupdoctor.paper.safety.notes.count%
%onembcmi_startupdoctor.paper.safety.passes.count%
%onembcmi_startupdoctor.cmiapi.usable%
%onembcmi_startupdoctor.cmilib.usable%
%onembcmi_startupdoctor.placeholderapi.loaded%
%onembcmi_startupdoctor.luckperms.loaded%
%onembcmi_startupdoctor.vault.loaded%
%onembcmi_startupdoctor.cache.size%
```
