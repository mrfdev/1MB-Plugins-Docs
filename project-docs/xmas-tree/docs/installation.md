# XMas Tree Installation and Building

## Target Environment

| Requirement | Value |
| --- | --- |
| Server | Paper 26.4.1 |
| Paper release | Build 91, `BETA` channel. Also test build 90 |
| Verified server runtime | Latest installed Oracle JDK 27; live-server installation is unchanged |
| Build and compiler JDK | Installed Oracle JDK 25 |
| Automated test JDK | Installed Oracle JDK 27, including isolated Paper smoke tests |
| Gradle | Installed 9.8.0 or newer |
| Build target | Java 25 bytecode |
| Compile API | `io.papermc.paper:paper-api:26.4.1.build.91-beta` |
| Plugin API version | `26.4.1` |
| Optional dependency | PlaceholderAPI `2.12.4-DEV-270` |
| AutoSell integration | Optional 1MB Library Core and AutoSell; paired builds 916 and 918 are the compatibility fixtures |

## Install

Only stage a release after the operator has approved that specific deployment. Keep the release, rollback copy and data private. Use a maintenance window and a stopped server.

1. Restrict joins, finish or reconcile open rewards and queued actions, then perform a clean stop. Keep the previous JAR and its SHA-256 outside all plugin discovery directories.
2. Take a consistent snapshot of `plugins/X-Mas/`, worlds, player inventories, Multiverse inventory data and any affected economy, kit or permission records. Retain external transaction receipts. Verify that the copy can be restored.
3. Check `shasum -a 256 -c 1MB-XMas-2026-v2.2.1-077-j25-26.4.1.jar.sha256` from the local release directory. Stage just `1MB-XMas-2026-v2.2.1-077-j25-26.4.1.jar`. Remove older copies from plugin discovery and update directories. Keep the installed configuration, translations, trees and progress. Never stage the test probe or copied fixtures.
4. Verify the Paper build, paired Core and AutoSell versions, configured event end and time zone, dormant settings, reward providers and reconciliation plan. Retain the existing public event state during upgrades. Missing dormant settings default to enabled.
5. On the authorized start, confirm the console reports the correct Paper build and X-Mas version, one enabled plugin and the expected integrations. Check `/xmastree info`, `/xmastree smoke`, `/xmastree data validate` and `/xmastree debug diagnostics`. Compare counts and sample sites against the snapshot, check for pending actions and verify a clean restart before reopening.
