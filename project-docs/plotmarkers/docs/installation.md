# Installation

## Requirements

- The maintained target is Paper 26.4.1 build 91 BETA. The compatibility target
  is build 90 BETA. Both use the same standalone PlotMarkers JAR.
- Use installed Oracle JDK 27 for the maintained server tests. The plugin
  targets Java 25 bytecode and compiles against
  `io.papermc.paper:paper-api:26.4.1.build.91-beta`.
- Use BlueMap 5.31, PlotSquared 7.6.1 Premium with the reviewed PR4993 patch,
  and EngineHub WorldEdit 7.4.7 snapshot 7756 on #90 or 7762 on #91.
  The compile APIs are BlueMap 2.8.4, PlotSquared Core 7.6.1 and WorldEdit Core 7.4.6.
  Keep the approved provider combination for new terrain. Stock PlotSquared
  and FAWE were outside this release's matrix.
- Multiverse-Core 5.9.0 is optional. The plot world must be loaded.
  Keep any bundled PlotMarkers module in another plugin disabled.

## Deployment target

Deployment and live server operations require separate explicit authorization.
Review the release record
for exact checksums and test limitations. This is a plugin-only update.
Do not upgrade Paper, replace providers, regenerate terrain or reimport existing
worlds as part of this procedure.

1. Recheck the running Paper build, dependencies, installed PlotMarkers filename,
   SHA-256, current marker counts and any existing warnings. Compare the candidate
   with the recorded SHA-256 using `shasum -a 256`. Stop if the stack has drifted.
2. In an approved maintenance window, stop Paper cleanly and wait for world saves.
   Save the original JAR outside every plugin loading directory along with the
   complete `plugins/PlotMarkers/` folder, BlueMap config and assets, PlotSquared
   storage, world configuration and a consistent server backup. Keep them private.
3. Put only the verified shaded JAR in `plugins/`. Preserve data folders, custom
   icons, permissions and providers. Check for duplicate or queued JARs.
4. Start normally. Check that PlotMarkers enables once, then run
   `/plotmarkers version`, `/plotmarkers status` and `/plotmarkers debug`.
   Confirm the actual runtime build and the compiled #91 API separately.
5. Check the log for both marker totals. Compare the Plots and Shapes layers,
   owners, dates, merged outlines and custom icon anchors on BlueMap with the
   baseline. Do not treat successful startup alone as acceptance.
