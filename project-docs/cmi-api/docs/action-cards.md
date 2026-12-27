# Action cards and tooltips

Action cards answer four questions in the same order: **Where am I? What remains? What do I gain? What should I do next?** AutoSell and PassportDiscovery are the first connected features. They retain their own names, icons, commands, and rewards.

## AutoSell: choose a goal, then review its details

Open **`/autosell quests gui`** or **`/autosell milestones`**. Hover a goal to see **State**, **Remaining**, **Benefit**, and **Next**. A ready reward says **Ready to claim** and glints. **Reward collected**, **Staff help needed**, **Refunded**, and **Paused** are separate states.

For example, a mining quest might show:

```text
State: In progress
Remaining: Sell 20 more eligible items.
Benefit: 2 broker points; up to +0.5% daily bonus
Next: AutoSell eligible items in this daily period.

Click for details and actions.
```

Clicking a goal opens its details. **Goal and rules** explains what qualifies, **Your reward** explains the payoff, and **Progress and schedule** shows the full counts and quest reset rules. Milestones have a **Your progress** item instead of a quest schedule. **Back** returns to the board page you came from.

Use the separate **Claim reward** button when ready. A claim rechecks the current goal, quest period, access, and reward status. If the goal changed while you were reading, the menu refreshes for review. If a claim needs your attention, the menu closes so you can read its existing explanation and action buttons in chat. Confirmed claims show **Reward collected**. The board's explicit bulk-claim buttons remain available.

AutoSell being off pauses guidance for unfinished selling goals while earned rewards remain visible. **Open AutoSell** leads to your selling, category, and filter settings. **View request status** opens the appropriate reward reference or current blocking request. Selecting the player head shows full statistics in chat; its tooltip now gives a short selling summary.

Single-batch and chain goals describe the whole attempt required. A best batch of 80 items toward a 100-item target reads **“One batch of 100 items (best: 80)”**. Selling 20 items in a separate batch would not finish that goal. Streak goals similarly name the required streak length. Daily bonuses remain subject to the existing shared cap and reset each server day, even when earned from a weekly quest or a one-time milestone.

## Passport: make the next discovery clear

Use **`/passport status`** to choose a category, or **`/passport status biome`** to open its card directly. The card shows remaining stamps and a useful next step, with **Missing stamps**, **Collected stamps**, and **Statistics** buttons. An empty category is **Unavailable**, rather than incorrectly celebrated as complete.

Both collected and missing stamp lists have hover cards and visible **Details** buttons. **`/passport info <type> <entry>`** shows the same guidance plus the existing full entry details. A missing biome tells you to walk into that biome; a missing armor stamp tells you to equip that armor. Full entry IDs and historical timestamps stay in the requested detail view.

Existing partial stamps use their saved progress goal. An unstarted stamp in complex mode explains that the first action reveals its goal and shows the configured range; viewing the card does not assign a random goal. Sustained exploration activities do not expose an invented countdown. Disabled categories, removed warps, and collection paused by gameplay settings show their current limitation. Collected stamps remain acknowledged while collection is paused.

When stamp trades are enabled, the category card explains the credits contributed by completing the whole eligible category. Those credits are subject to the existing wallet and spending rules. Individual stamp cards describe collection progress without promising a separate item reward.
