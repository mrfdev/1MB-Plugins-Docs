# Blocker recovery messages

## Player examples

| Situation | Recovery |
| --- | --- |
| Incomplete Forage Camp | “Your Forage camp is not ready. Campfire nearby is missing. Next: finish this requirement at your camp anchor. [Camp guide] /forage guide” |
| Forage family allowance exhausted | Explain the exhausted allowance and the midnight reset. Suggest another carried tool only if its family has allowance, the tool is usable, and the current world, protected-area and local exhaustion checks permit that route. |
| Total Forage allowance exhausted | Explain that switching tools cannot restore the total allowance. Suggest storing finds or working on the camp until midnight in Europe/Amsterdam. |
| Local Forage exhaustion | Show remaining seconds and explain that another allowed 16 by 16 block area may be used; daily allowances still apply. |
| Protected or worn Forage tool | Explain why the normal repair/enchant route cannot work and point to Repair & Merge or Tool Upgrades at a complete camp. |
| Changed ingredients or full inventory | Ask the player to review their actual inventory and current costs, make room where necessary, and deliberately confirm again. |
| AutoSell waiting | Preview explains the first current blocker: access, saved request, payment service, off state, world/mode/menu, movement, cooldown, daily allowance, near-full mode, filters, or minimum batch value. |
| AutoSell excluded items | Readable reasons such as “Special items kept safe” replace internal maps. Advice preserves special items; it never asks players to strip names, lore or metadata. |
| Passport collection paused | Explain the allowed game modes or which control needs disabling. Flight guidance explains that landing can leave flight enabled. Existing stamps are kept. |
| Passport credits missing | Show exactly how many more credits the box needs and explain that a whole completed category contributes spendable credits. |
| Uncertain reward or payment | Explain that some steps may already have happened. Provide the player's saved reference and ask them to share it with staff before retrying or repeating a goal. |

The examples describe the pattern; actual names, quantities, limits and conditions come from the running feature. A recovery button opens a view. It does not execute a purchase, claim, toggle, staff command, or recovery retry.

## Request status

Forage and Passport use the shared, read-only commands:

- `/forage review` and `/passport review`: the player's waiting requests, three per page.
- `/forage review page <number>` and `/passport review page <number>`: further pages.
- `/forage review <reference>` and `/passport review <reference>`: an owned saved request, including closed requests.

AutoSell retains `/autosell review [reference]` with compact **View request** and **Put reference in chat** controls. The first hover contains the complete UUID and typed review command; the second explains copying and retains the safe support report. Its unsent draft contains only `AutoSell reference: <UUID>`. Bulk reward results preserve every completed external reference in groups of up to five full UUIDs, including when a later claim stops or needs review. Forage also provides **Put reference in chat**, retaining its original reference text. For both features, click to prepare the draft, then use Ctrl+A and Ctrl+C (Mac: Cmd+A and Cmd+C) to copy it for staff. Passport retains **Copy reference**, which copies directly to the clipboard and keeps its UUID visible in the message. Nothing is sent to staff automatically, and no reference control retries a payout.

These views do not expose another player's records, raw stored commands, internal errors or transaction history. They remain available while a loaded feature's gameplay is dormant and do not require its gameplay permission, so losing access does not prevent a player from checking their own prior request. Staff inspection and reconciliation remain behind the existing admin permissions.

Messages distinguish requests waiting for staff from records marked complete, refunded or rolled back. An unavailable journal overrides any cached success status. A command accepted by its provider is not treated as proof that a reward reached the player. Reading a reference never changes its state, spends credits, grants rewards or retries commands.

## Quiet behavior

Explicit command replies, GUI failures and uncertain reward outcomes bypass optional `/guidance` preferences. They remain visible with hints Off or RecordingMode quiet settings. Repeated gameplay blockers in these integrations share a separate budget of **one notice per player per 30 seconds across the suite**. They are not queued, so walking away does not produce delayed warnings. No new login summary is introduced.

AutoSell additionally remembers each automatic pause reason between successful sales. It records a reason only after the shared budget permits delivery, and keys by reason rather than changing countdown text. Its **Hide until I relog** control (`/autosell reminders hide`) changes only that player's session reminder preference; **Show reminders** (`/autosell reminders show`) restores delivery and clears remembered reasons. The plain Adventure control is appended to automatic gate/cap notices without making a read-only `RecoveryMessage.Action` mutate state. Quit/join and plugin disable clear session state; world changes and configuration reloads do not. Manual replies, failed sales and payment/staff-review problems bypass this preference.

Forage leaves recovery chat visible after blocked camp operations instead of immediately reopening a failing purchase page. Workstation event feedback only sends chat; it does not close an inventory inside an inventory click event. Existing shared GUI callbacks retain their deferred execution and action-time checks.
