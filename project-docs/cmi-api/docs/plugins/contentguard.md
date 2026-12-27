# ContentGuard

ContentGuard combines FilterLab and FilterGuard into one staff-facing jar. FilterLab remains a read-only CMI ChatFilter simulation module; FilterGuard remains the enforcement module for signs, books, anvils, item names, entity name tags, and CMI nicknames.

## How Staff Use It

Available features include:

- safe `/filterlab` rule simulation, rule inspection, counters, and recent test results;
- `/filterguard` monitoring and configurable blocking for supported player-written text surfaces;
- the same FilterLab and FilterGuard commands, aliases, permissions, placeholders, translations, alerts, and config files used before consolidation;
- one ContentGuard lifecycle switch for making both modules active or dormant;
- independent Lab and Guard module switches, allowing simulation to remain available while enforcement is paused;
- a global debug logging switch and parent status page.

Detailed module references remain available in [FilterLab](filterlab.md) and [FilterGuard](filterguard.md).

## Commands

```text
/contentguard status
/contentguard module <lab|guard> <true|false>
/contentguard admin reload
/contentguard reload
/contentguard debug true
/contentguard debug false
/contentguard debug enable true
/contentguard debug enable false
```

`debug true|false` changes ContentGuard diagnostic logging. `debug enable true|false` changes the whole feature lifecycle. ContentGuard defaults to dormant on a fresh installation.

The original module commands and aliases are unchanged:

```text
/filterlab [status|test|rules|recent|reload]
/filterguard [status|test|recent|rules|reload]
```

## Permissions

```text
onembcmi.contentguard.admin
onembcmi.filterlab.use
onembcmi.filterlab.test
onembcmi.filterlab.rules
onembcmi.filterlab.admin
onembcmi.filterlab.admin.reload
onembcmi.filterguard.use
onembcmi.filterguard.test
onembcmi.filterguard.recent
onembcmi.filterguard.rules
onembcmi.filterguard.alert
onembcmi.filterguard.admin
onembcmi.filterguard.admin.reload
```

## Placeholders

```text
%onembcmi_contentguard.enabled%
%onembcmi_contentguard.debug%
%onembcmi_contentguard.modules.lab.enabled%
%onembcmi_contentguard.modules.guard.enabled%
```

All `%onembcmi_filterlab_*%` and `%onembcmi_filterguard_*%` placeholders remain registered as compatibility namespaces while their module is active.
