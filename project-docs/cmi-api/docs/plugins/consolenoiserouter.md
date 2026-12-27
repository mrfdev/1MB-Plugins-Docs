# ConsoleNoiseRouter

## Purpose

ConsoleNoiseRouter is a server-management plugin that listens to CMI console message events and classifies them into useful categories: ignored noise, warnings, errors, alerts, and unknown messages.

The goal is to make CMI-related console output easier to review without mutating gameplay state.

## Commands

```text
/consolenoise
/consolenoise status
/consolenoise patterns
/consolenoise recent [level|all] [page]
/consolenoise stats [level|all]
/consolenoise inspect <sequence>
/consolenoise find <text> [page]
/consolenoise test <message>
/consolenoise clear [level|all]
/consolenoise dump [level|all]
/consolenoise reload
```

Useful examples:

```text
/consolenoise patterns
/consolenoise test CMI warning deprecated placeholder key=abc123
/consolenoise recent warn
/consolenoise recent all 2
/consolenoise stats warn
/consolenoise inspect 1
/consolenoise find deprecated
/consolenoise dump error
```

Global library examples:

```text
/1mblib debug plugin consolenoiserouter
/1mblib debug clean cache plugin consolenoiserouter
/1mblib config consolenoiserouter
/1mblib config set consolenoiserouter recent.max 250
/1mblib translations reload
```

## Permissions

```text
onembcmi.consolenoiserouter.use
onembcmi.consolenoiserouter.view
onembcmi.consolenoiserouter.dump
onembcmi.consolenoiserouter.admin
onembcmi.consolenoiserouter.admin.reload
```

## Placeholders

```text
%onembcmi_consolenoiserouter.enabled%
%onembcmi_consolenoiserouter.last_level%
%onembcmi_consolenoiserouter.last_rule%
%onembcmi_consolenoiserouter.last_message%
%onembcmi_consolenoiserouter.last_test%
%onembcmi_consolenoiserouter.last_cmi_time%
%onembcmi_consolenoiserouter.recent.count%
%onembcmi_consolenoiserouter.total.count%
%onembcmi_consolenoiserouter.recent.error.count%
%onembcmi_consolenoiserouter.recent.warn.count%
%onembcmi_consolenoiserouter.count.error%
%onembcmi_consolenoiserouter.count.warn%
%onembcmi_consolenoiserouter.count.debug%
%onembcmi_consolenoiserouter.count.ignored%
%onembcmi_consolenoiserouter.count.info%
%onembcmi_consolenoiserouter.cache.size%
```
