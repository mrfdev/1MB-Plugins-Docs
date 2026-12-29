---
title: "1MB Shop technical overview"
description: "Public-safe 1mb shop technical overview for 1MB Shop."
---

1MB Shop is 1MoreBlock's maintained, buy-only server shop. It targets modern Paper servers, exposes one `/buy` command, reads the server's approved vanilla shop catalogue, and leaves selling to CMI.

This public document describes installation and operation without publishing private builds, live configuration, player data, logs, credentials, or internal development records.

## Supported platform

- Java 25 bytecode and compiler toolchain; local automated tests run on Oracle JDK 27.
- Paper 26.4.1 build 91 BETA, compile API `26.4.1.build.91-beta`. Build 90 is the runtime comparison. Earlier releases and previews are unsupported.
- Vault-compatible economy, with CMI providing the server economy in the 1MoreBlock deployment.
- PlaceholderAPI is optional and is never bundled.
- 1MB-Library AutoSell is optional. When installed, its public reward-safety API
  must confirm that selling is off and no sale or safe-off save is pending.
- MiniMessage and Adventure are supplied by Paper.

The plugin is intentionally Paper-only. It does not include FoliaLib, NMS, an update checker, bStats, or NBT-API.

AutoSell is checked before purchase admission, after the pre-transaction event,
before withdrawal, and immediately before item delivery. The check is repeated
after asynchronous journal barriers. Turning AutoSell on during a purchase
aborts it before charging, or triggers the existing checked refund if money
was already withdrawn. An installed but disabled or incompatible AutoSell
plugin blocks purchases until its safety check is restored. No profile files
or placeholders are read and the shop does not dispatch toggle commands.

Shop controls accept left and right clicks. Item listings also support explicitly
configured shift-buys. The short permission cache is limited to button visibility.
Shop, item, purchase-action and applicable bypass permissions are rechecked
before charging and delivering. A viewer with no local skin texture gets a
plain balance head. On disable the plugin closes views owned by its own
inventory holders. Existing configuration and player data remain in place.

## Product scope

- `/buy` is the only declared root command and has no configured aliases.
- Players can buy approved plain vanilla survival items.
- The plugin does not buy items back from players.
- Custom-model, renamed, enchanted, stateful, or otherwise policy-breaking listings are rejected by the catalogue audit.
- Component- and PDC-aware checks protect transaction and inventory behavior.
- Daily purchase caps and local purchase statistics can be configured independently.

## Presentation

`config.yml` and `lang.yml` independently support `LEGACY` or `MINIMESSAGE` text. Operator-authored templates may use formatting, while player, runtime, and PlaceholderAPI values are inserted as literal data so they cannot inject click or hover actions.

The first-party PlaceholderAPI expansion uses the identifier `onembshopgui`. Other installed PlaceholderAPI expansions, including CMI placeholders such as `%cmi_user_world%`, can be used in supported presentation fields.

## Reference Links

- [Staff overview](/staff-reference/custom-server-plugins/1mb-shopgui-plus/)
- [Player guide](/player-guides/custom-server-plugins/1mb-shopgui-plus/)
