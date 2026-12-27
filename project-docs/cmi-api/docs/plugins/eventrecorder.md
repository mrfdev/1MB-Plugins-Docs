# EventRecorder

## Purpose

EventRecorder is a generic developer/testing plugin for learning CMI runtime behavior. It records selected CMI events with readable fields so future feature plugins can be designed from observed behavior instead of guesses.

This plugin is intended for test servers, not normal production gameplay.

The main harness command is `/cmirecorder`. The older `/cmievents` command remains as a compatibility alias.

## Commands

```text
/cmirecorder
/cmirecorder status
/cmirecorder events [page]
/cmirecorder on <event>
/cmirecorder on all
/cmirecorder off <event>
/cmirecorder off all
/cmirecorder recent [event|all] [page]
/cmirecorder stats [event|all]
/cmirecorder inspect <sequence>
/cmirecorder find <text> [page]
/cmirecorder clear [event|all]
/cmirecorder dump [event|all]
/cmirecorder reload

# Compatibility alias:
/cmievents
/cmievents status
/cmievents events [page]
/cmievents on <event>
/cmievents on all
/cmievents off <event>
/cmievents off all
/cmievents recent [event|all] [page]
/cmievents stats [event|all]
/cmievents inspect <sequence>
/cmievents find <text> [page]
/cmievents clear [event|all]
/cmievents dump [event|all]
/cmievents reload
```

Useful examples:

```text
/cmirecorder events
/cmirecorder recent all 2
/cmirecorder recent afk
/cmirecorder stats warp
/cmirecorder inspect 1
/cmirecorder find warp
/cmirecorder on teleport
/cmirecorder on all-cmi
/cmirecorder on cmilib-log
/cmirecorder on paper-log
/cmirecorder off console
/cmirecorder dump all
```

Global library examples:

```text
/1mblib debug plugin eventrecorder
/1mblib debug plugin eventrecorder all
/1mblib debug clean cache plugin eventrecorder
/1mblib config eventrecorder
/1mblib config set eventrecorder recent.max 500
/1mblib translations reload
```

## Permissions

```text
onembcmi.eventrecorder.use
onembcmi.eventrecorder.view
onembcmi.eventrecorder.record
onembcmi.eventrecorder.dump
onembcmi.eventrecorder.admin
onembcmi.eventrecorder.admin.reload
```

## Placeholders

```text
%onembcmi_eventrecorder.enabled%
%onembcmi_eventrecorder.recording%
%onembcmi_eventrecorder.recent.count%
%onembcmi_eventrecorder.total.count%
%onembcmi_eventrecorder.active.count%
%onembcmi_eventrecorder.last.event%
%onembcmi_eventrecorder.last.sequence%
%onembcmi_eventrecorder.last.class%
%onembcmi_eventrecorder.last.cancelled%
%onembcmi_eventrecorder.last.async%
%onembcmi_eventrecorder.last.detail%
%onembcmi_eventrecorder.recent.warp.count%
%onembcmi_eventrecorder.total.warp.count%
%onembcmi_eventrecorder.cache.size%
```
