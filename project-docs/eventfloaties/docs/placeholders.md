# Summer Floaties Placeholders

Summer Floaties registers its expansion at startup when PlaceholderAPI is enabled.

Identifier:

```text
summerfloaties
```

## Placeholders

| Placeholder | Meaning |
| --- | --- |
| `%summerfloaties_completed%` | Number of currently registered floaties the player has completed. |
| `%summerfloaties_total%` | Number of registered floatie blueprints. |
| `%summerfloaties_remaining%` | Number of registered floaties the player has yet to complete. |
| `%summerfloaties_percent%` | Completion percentage across all registered floaties, rounded down. Returns `0` when no blueprints are registered. |
| `%summerfloaties_completed_<id>%` | `1` if the player has an active completion for that floatie ID in the current event edition, otherwise `0`. This can include an old blueprint ID. |
| `%summerfloaties_has_token_<id>%` | `1` if the online player has the matching secure token for a registered blueprint in their inventory, otherwise `0`. |

Token checks read online inventories on the primary thread. An offline or asynchronous inventory request returns `0`. Progress comes from the immutable storage snapshot.

## Examples

```text
%summerfloaties_completed%
%summerfloaties_total%
%summerfloaties_remaining%
%summerfloaties_percent%
%summerfloaties_completed_swan%
%summerfloaties_has_token_duck%
```

Update any scoreboard, menu or display configured with the previously documented `%summer_floaties_…%` spelling. PlaceholderAPI treats the first underscore as the end of the expansion identifier and leaves that spelling unresolved.

## Online Inventory Limitation

`has_token_<id>` checks the live inventory and only works for online players. It returns `0` for offline players.
