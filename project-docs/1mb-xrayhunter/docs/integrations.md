# 1MB-XRayHunter Integrations

## Server Platform

- Required platform family: Paper
- Server/API target: Paper `26.3`
- Compile version: Paper API `26.3.build.175-stable`
- Release channel: `STABLE`
- Declared plugin API version: `26.3`
- Java target: `25`
- Gradle and compiler JDK: installed Oracle `25`, compiling all sources with `--release 25`
- Automated tests, forked test JVMs and maintained development server: installed Oracle `27`

The launchers resolve installed homes dynamically with `/usr/libexec/java_home -F -v 25` and `-v 27`, then validate the actual major versions and Oracle vendor. See the build workflow for installed-home overrides and the current verification record for the exact installations tested. Earlier patch versions in dated reports remain historical evidence.

## World And Archive Scope

The plugin can query:

- loaded Bukkit worlds
- CoreProtect database-only worlds that are not currently loaded
- explicit all-world archive scopes

Large archive behavior:

- uses batched aggregate queries for wide lookups
- reuses a temporary in-memory summary cache for repeated archive queries
- loads player detail data lazily instead of keeping every event from the first pass

## Other Integrations

### PlaceholderAPI

Not currently supported. The plugin does not register placeholders.

### Economy, Chat, GUI, And Reward Plugins

Not used directly by this project in the current codebase.
