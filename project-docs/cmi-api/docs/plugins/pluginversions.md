# PluginVersions

PluginVersions ships inside ServerCheck. It inventories loaded plugins, reports declared dependencies, and checks the Java, Paper, and plugin version baseline. It also keeps the inventory database, curated URLs, Markdown and Discord exports, and `%pluginversions_*%` PlaceholderAPI expansion from the standalone feature. [ServerCheck](servercheck.md)

Use it when staff need a quick loaded-plugin version list, a searchable plugin inventory, a declared dependency report before considering plugin removal, a tested Java/Paper/dependency version gate, or a support/export snapshot after Paper, CMI, CMILib, or feature-jar updates.

## Commands

```text
/servercheck versions
/servercheck versions info
/servercheck versions help [page|topic]
/servercheck versions list [page]
/servercheck versions depend <plugin> [page]
/servercheck versions gate [page]
/servercheck versions reload
/servercheck versions debug [page|topic]
/servercheck versions debug commands [page]
/servercheck versions debug permissions [page]
/servercheck versions debug placeholders [page]
/servercheck versions debug config [page]
/servercheck versions debug gate [page]
/servercheck versions debug url add <plugin> <url>
/servercheck versions debug url add <plugin> <type> <url>
/servercheck versions debug url del <plugin> [type] <url>
/servercheck versions debug url list <plugin>
/servercheck versions debug url audit [page]
/servercheck versions config [page]
/servercheck versions set <path> <value>
/servercheck versions export [markdown|discord]
```

Help topics:

`/servercheck versions help commands` lists only commands allowed by the sender's permissions, with descriptions and no inline permission nodes. `/servercheck versions help permissions` directs authorized staff to `/servercheck versions debug permissions` for permission details.

```text
/servercheck versions help overview
/servercheck versions help commands
/servercheck versions help permissions
/servercheck versions help placeholders
/servercheck versions help config
/servercheck versions help gate
/servercheck versions help set
```

Debug topics:

```text
/servercheck versions debug status
/servercheck versions debug plugin
/servercheck versions debug server
/servercheck versions debug plugins
/servercheck versions debug gate
/servercheck versions debug commands
/servercheck versions debug permissions
/servercheck versions debug placeholders
/servercheck versions debug config
/servercheck versions debug set
/servercheck versions debug url
/servercheck versions debug all
```

## Example Commands

```text
/servercheck versions info
/servercheck versions list
/servercheck versions list 2
/servercheck versions depend CMILib
/servercheck versions depend Vault
/servercheck versions depend ProtocolLib
/servercheck versions depend ViaVersion
/servercheck versions depend CMILib 2
/servercheck versions gate
/servercheck versions debug status
/servercheck versions debug gate
/servercheck versions debug url audit
/servercheck versions debug url add LuckPerms source https://github.com/LuckPerms/LuckPerms
/servercheck versions debug url list LuckPerms
/servercheck versions export markdown
/servercheck versions export discord
/servercheck versions config
/servercheck versions set database.update-on-list false
```

## Permissions

These preserve the standalone permission nodes so LuckPerms migration is simple:

```text
pluginversions.*
pluginversions.help
pluginversions.list
pluginversions.depend
pluginversions.gate
pluginversions.reload
pluginversions.debug
pluginversions.config
pluginversions.set
pluginversions.export
pluginversions.url.*
pluginversions.url.list
pluginversions.url.add
pluginversions.url.del
```

`pluginversions.help` defaults to everyone. All other nodes default to op.

`pluginversions.depend` controls dependency reports and their plugin-name and page completion. It is included in `pluginversions.*`. Use `/servercheck versions depend <plugin> [page]` directly.

## Placeholders

Primary 1MB-CMIAPI placeholders:

```text
%onembcmi_pluginversions.enabled%
%onembcmi_pluginversions.total%
%onembcmi_pluginversions.enabled.count%
%onembcmi_pluginversions.disabled.count%
%onembcmi_pluginversions.database.tracked%
%onembcmi_pluginversions.database.file%
%onembcmi_pluginversions.exports.directory%
%onembcmi_pluginversions.gate.status%
%onembcmi_pluginversions.gate.issues.count%
%onembcmi_pluginversions.gate.warnings.count%
%onembcmi_pluginversions.placeholderapi.registered%
```

Legacy PlaceholderAPI compatibility placeholders:

```text
%pluginversions_total%
%pluginversions_plugin_count%
%pluginversions_enabled%
%pluginversions_enabled_count%
%pluginversions_disabled%
%pluginversions_disabled_count%
%pluginversions_database_tracked%
%pluginversions_tracked%
%pluginversions_gate_status%
%pluginversions_gate_issues_count%
%pluginversions_gate_warnings_count%
%pluginversions_version_<plugin>%
%pluginversions_url_<plugin>_<type>%
```

Examples:

```text
/papi parse me %pluginversions_total%
/papi parse me %pluginversions_version_CMI%
/papi parse me %pluginversions_gate_status%
/papi parse me %pluginversions_url_LuckPerms_source%
/papi parse me %onembcmi_pluginversions.database.tracked%
```
