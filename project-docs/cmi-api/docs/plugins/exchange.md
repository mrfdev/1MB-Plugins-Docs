# Exchange

Exchange is the 1MB-CMIAPI migration of the standalone `1MBTrades` plugin. It keeps the menu-driven exchange idea, but the public command is now `/exchange` instead of `/_trade`, and runtime data lives under the shared 1MB-CMIAPI folder.

Disable or remove the old standalone `1MBTrades` jar before testing this feature jar. Both versions manage similar exchange files, PlaceholderAPI identifiers, and GUI flows, so only the new feature plugin should own this flow.

## Purpose

Exchange gives players a GUI where configured exchanges can trade required items, money, or EXP levels for command-based rewards. A trade can be a seasonal event exchange, a vote-token hand-in, a one-time kit unlock, or a repeatable resource turn-in.

Each trade is a separate YAML file, so staff can add, clone, disable, and test individual exchanges without rebuilding the jar. The plugin validates trade files on reload, tracks per-player usage, supports max-use limits, and can hide completed exchanges from normal players.

## Player FAQ

### How do I make an exchange?

Open `/exchange`, select a trade, and read its requirements and reward. Bring all required items, money, and EXP levels, then use the trade’s confirmation flow.

### Why are my items not accepted?

Trades check their configured item requirements. Special tokens may need the original item identity, so an ordinary or renamed lookalike does not qualify. Use the requirement preview to check what is missing.

### Can I repeat a trade?

It depends on the trade’s use limit. Some are repeatable and others are one-time. Completed trades can be hidden, and seasonal trades can close when their event window ends.

### What should I do if delivery needs staff attention?

Keep the failure message and trade name and contact staff. An unfinished delivery can block another attempt until they review it; opening the menu again does not resolve that delivery.

## Commands

```text
/exchange
/exchange info
/exchange help
/exchange admin
/exchange admin open [trade] [player]
/exchange admin reload
/exchange admin debug [status|commands|permissions|placeholders|config|all]
/exchange admin create <id>
/exchange admin clone <source> <newId>
/exchange admin delete <trade>
/exchange admin capture floatie-token|requirements|icon|reward <trade>
/exchange admin set <field> <trade> <value>
/exchange admin toggle <trade> <true|false>
/exchange admin command add|clear <trade> <open|info|success|fail> [command]
/exchange admin test <trade> [player]
/exchange open [trade] [player]
/exchange open category <category> [player]
/exchange reload
/exchange debug
/exchange debug status
/exchange debug commands [page]
/exchange debug permissions [page]
/exchange debug placeholders [page]
/exchange debug config [page]
/exchange debug set config <path> <value>
/exchange debug all
/exchange debug index
/exchange debug player <player>
/exchange debug <trade>
/exchange debug <trade> reset <player|all>
/exchange create <id>
/exchange clone <source> <newId>
/exchange delete <trade>
/exchange delete confirm <trade>
/exchange capture floatie-token <trade>
/exchange capture requirements <trade>
/exchange capture icon <trade>
/exchange capture reward <trade>
/exchange set display <trade> <value>
/exchange set description <trade> <value>
/exchange set permission <trade> <value>
/exchange set completion <trade> <value>
/exchange set max <trade> <value>
/exchange set ctext <trade> <value>
/exchange set sort <trade> <value>
/exchange set hide <trade> <true|false>
/exchange set worlds <trade> <global|world1,world2>
/exchange set money <trade> <amount>
/exchange set exp <trade> <levels>
/exchange set start <trade> <MM-DD-YYYY|none>
/exchange set end <trade> <MM-DD-YYYY|none>
/exchange set category <trade> <category>
/exchange toggle <trade> <true|false>
/exchange command add <trade> <open|info|success|fail> <command>
/exchange command clear <trade> <open|info|success|fail>
/exchange test <trade> [player]
```

## Example Commands

```text
/exchange
/exchange info
/exchange admin
/exchange admin create winter_event
/exchange open summer_event
/exchange open category vote
/exchange reload
/exchange debug all
/exchange debug config
/exchange debug set config settings.trade-click-cooldown-ms 1000
/exchange debug index
/exchange debug summer_event
/exchange debug player Alex
/exchange debug summer_event reset Alex
/exchange create winter_event
/exchange clone summer_event autumn_event
/exchange capture floatie-token summer_event
/exchange capture requirements summer_event
/exchange capture icon summer_event
/exchange capture reward summer_event
/exchange set display summer_event <#F6D365><bold>Summer Event Trade</bold></#F6D365>
/exchange set description summer_event Bring your event tokens here.
/exchange set permission summer_event onembcmi.exchange.summer_event
/exchange set completion summer_event onembcmi.exchange.completed.summer_event
/exchange set max summer_event 1
/exchange set worlds summer_event survival,oneblock
/exchange set money summer_event 2500
/exchange set exp summer_event 5
/exchange set start summer_event 06-01-2026
/exchange set end summer_event 08-31-2026
/exchange toggle summer_event false
/exchange command add summer_event success console:cmi kit summer %player%
/exchange command clear summer_event fail
/exchange test summer_event Alex
```

`/exchange admin` is the preferred administration namespace. All existing direct management forms, including `/exchange create`, `/exchange set`, and `/exchange reload`, remain supported for compatibility.

## Permissions

```text
onembcmi.exchange.admin
onembcmi.exchange.<tradeId>
onembcmi.exchange.completed.<tradeId>
```

`onembcmi.exchange.admin` allows all Exchange admin commands.

`onembcmi.exchange.<tradeId>` is the default per-trade access permission when a trade file does not define its own `permission`. The default prefix is configured at `settings.trade-permission-prefix`.

Trade files can also define:

```text
permission: "onembcmi.exchange.summer_event"
completion-permission: "onembcmi.exchange.completed.summer_event"
```

The completion permission is a marker used by placeholders, CMI kits, LuckPerms commands, or your own reward logic. The plugin does not automatically grant it unless you add a success command that does so.

## Placeholders

Shared 1MB-CMIAPI placeholders:

```text
%onembcmi_exchange.enabled%
%onembcmi_exchange.exchanges_loaded%
%onembcmi_exchange.enabled_exchanges%
%onembcmi_exchange.tracked_players%
%onembcmi_exchange.visible_exchanges%
%onembcmi_exchange.ready_exchanges%
%onembcmi_exchange.completed_exchanges%
```

Exchange-specific PlaceholderAPI placeholders:

```text
%onembexchange_version%
%onembexchange_build%
%onembexchange_exchanges_loaded%
%onembexchange_enabled_exchanges%
%onembexchange_tracked_players%
%onembexchange_visible_exchanges%
%onembexchange_ready_exchanges%
%onembexchange_completed_exchanges%
%onembexchange_exchange.<tradeId>%
%onembexchange_exchange.<tradeId>.status%
%onembexchange_exchange.<tradeId>.missing_summary%
%onembexchange_exchange.<tradeId>.can_exchange%
```

Common trade fields:

```text
%onembexchange_exchange.summer_event.display_name%
%onembexchange_exchange.summer_event.description%
%onembexchange_exchange.summer_event.category%
%onembexchange_exchange.summer_event.enabled%
%onembexchange_exchange.summer_event.permission%
%onembexchange_exchange.summer_event.completion_permission%
%onembexchange_exchange.summer_event.money_cost%
%onembexchange_exchange.summer_event.exp_cost%
%onembexchange_exchange.summer_event.required_items_summary%
%onembexchange_exchange.summer_event.status%
%onembexchange_exchange.summer_event.status_key%
%onembexchange_exchange.summer_event.can_exchange%
%onembexchange_exchange.summer_event.completed%
%onembexchange_exchange.summer_event.remaining_exchanges%
%onembexchange_exchange.summer_event.missing_summary%
```

Example checks:

```text
papi parse Alex %onembcmi_exchange.ready_exchanges%
papi parse Alex %onembexchange_exchange.summer_event.status%
papi parse Alex %onembexchange_exchange.summer_event.missing_summary%
```
