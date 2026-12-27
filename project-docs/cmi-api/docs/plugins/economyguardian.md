# EconomyGuardian

## Purpose

EconomyGuardian is a read-only server-management plugin that watches CMI economy balance changes and reports unusual money movement during the current runtime.

Version 1 does not change balances, cancel economy events, edit CMI config, or run commands. It keeps bounded in-memory records and exposes status, player summaries, anomaly lists, and PlaceholderAPI values for staff review.

## Features

- Listens to `CMIUserBalanceChangeEvent` at monitor priority.
- Tracks total observed positive and negative balance movement.
- Tracks per-player balance movement and anomaly counts.
- Looks up exact recorded Java or Bedrock names, including the Floodgate prefix, or the actual server UUID. Ambiguous names require a UUID.
- Flags large positive spikes, large negative movement, sharp percent changes, and repeated high-value action/source paths.
- Keeps bounded recent anomaly records.
- Shows Vault loaded state for support context.
- Registers command, permission, placeholder, and config metadata with `1MB-CMIAPI-LIB`.

## Commands

```text
/economyguardian
/economyguardian status
/economyguardian player <player|uuid>
/economyguardian anomalies [page]
/economyguardian reload
```

Aliases:

```text
/eg
/ecoguardian
```

Useful examples:

```text
/economyguardian
/economyguardian status
/economyguardian player Alex
/economyguardian player .BedrockPlayer
/economyguardian player <player-uuid>
/economyguardian anomalies
/economyguardian anomalies 2
/economyguardian reload
```

Global library examples:

```text
/1mblib debug plugin economyguardian
/1mblib debug plugin economyguardian all
/1mblib debug plugin economyguardian commands
/1mblib debug plugin economyguardian permissions
/1mblib debug plugin economyguardian placeholders
/1mblib config economyguardian
/1mblib config set economyguardian thresholds.spike-absolute 25000
/1mblib translations reload
```

## Permissions

```text
onembcmi.economyguardian.use
onembcmi.economyguardian.view
onembcmi.economyguardian.admin
onembcmi.economyguardian.admin.reload
```

## Placeholders

```text
%onembcmi_economyguardian.enabled%
%onembcmi_economyguardian.events.count%
%onembcmi_economyguardian.anomalies.count%
%onembcmi_economyguardian.players.count%
%onembcmi_economyguardian.positive.total%
%onembcmi_economyguardian.negative.total%
%onembcmi_economyguardian.last.player%
%onembcmi_economyguardian.last.delta%
%onembcmi_economyguardian.last.signal%
%onembcmi_economyguardian.cache.size%
```
