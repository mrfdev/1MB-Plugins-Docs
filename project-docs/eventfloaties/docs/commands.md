# Summer Floaties Commands

## Player Commands

| Command | Description |
| --- | --- |
| `/floatie info` | Shows the plugin name, short introduction, useful starting commands, canonical docs URL, release/build, Java target/runtime, Paper target, and compiled API. |
| `/floatie help` | Shows in-game player help. Staff also see admin commands. |
| `/floatie` | Checks the floatie near the player and tries to auto-detect the matching blueprint. |
| `/floatie check [id]` | Checks a specific floatie id, or all floaties the player can check when no id is provided. |
| `/floatie progress` | Shows completion count plus locked, pending, dispatch-accepted, confirmed, and review-required reward states. |

`/floatie`, `/floatie check` and `/floatie progress` run in game. Scanning requires `eventfloaties.use` or `eventfloaties.admin`. Once you complete every registered floatie, running `/floatie` without an ID shows progress.

## Admin Commands

Requires `eventfloaties.admin`.

| Command | Description |
| --- | --- |
| `/floatie reload` | Pauses new reward work, drains already accepted claims/retries against the old generation, then validates and activates config plus blueprints together. Blueprint save/delete and new retries remain paused during activation. New definitions affect future operations only; edition, queue capacity, and finalized-record retention changes require restart. |
| `/floatie admin pos1` | Sets the first blueprint selection corner from the block the admin is looking at. |
| `/floatie admin pos2` | Sets the second blueprint selection corner. |
| `/floatie admin origin` | Sets the blueprint origin. For event floaties, use the inspection tile. |
| `/floatie admin save <id> [display name]` | Saves the selected non-ignored blocks, replacing an existing definition with the same ID. An edition with required IDs rejects any unlisted ID. |
| `/floatie admin list [page]` | Lists registered blueprints, six per page. |
| `/floatie admin give <player> <id> [amount]` | Gives a positive quantity of tokens (default one) to an exact online player. Unsafe inventory state or insufficient capacity leaves every slot untouched. |
| `/floatie admin progress <player>` | Shows current completions, missing floaties, durable delivery evidence, and any completions for old blueprints. Accepts the current online username or a name known to the ledger. |
| `/floatie admin debug [id]` | Scans nearby floaties without token, cooldown, world, claim, or reward restrictions. |
| `/floatie admin status` | Shows release/runtime metadata, readiness settings, reward component counts, ledger state/edition/schema, unresolved count, and expected kit names. |
| `/floatie admin reset <player> <id\|all>` | Deactivates progression while preserving Reward Entitlements and evidence. It releases active build-origin reuse protection; use only for deliberate setup cleanup. |
| `/floatie admin delete <id>` | Deletes a blueprint unless the active edition requires its ID. |

`/floatie reload` acknowledges acceptance before a deferred drain/activation has necessarily finished. `/floatie admin status` and `/floatie admin reward health` show the activation pause, and the console records the final deferred outcome. If activation fails, reward-bearing Floatie Completion checks remain paused until staff correct the problem and reload or restart.

Run `pos1`, `pos2`, `origin`, `save` and `debug` in game. The selection commands use the block you are looking at within 20 blocks, or the block at your feet when there is no target.

## Examples

Practice the save command on a disposable test copy. Saving an existing ID overwrites its definition.

```text
/floatie info
/floatie
/floatie check duck
/floatie progress

/floatie admin pos1
/floatie admin pos2
/floatie admin origin
/floatie admin save swan Swan
/floatie admin give mrfloris swan
/floatie admin progress mrfloris
/floatie admin debug swan
/floatie admin status
```
