# Player guidance

Use **`/guidance`** to choose how helpful hints appear. You can also open it from the **`/tips`** preferences menu or **Helpful hints** in AutoSell's Filters menu. Guidance and `/next` remain free, including shared Off/pause and RecordingMode quiet controls; the separate optional [ScheduledTips allowance](plugins/scheduledtips.md#when-does-a-purchased-skip-get-used) does not charge for using them.

## Your choices

| Control | What it does |
| --- | --- |
| **Normal** | Occasional hints when a connected feature has something useful to offer. |
| **Fewer** | Longer gaps between optional hints across connected features. |
| **Off** | Hide optional hints. You can still use commands and menus. |
| **Chat / Action bar** | Chat includes clickable controls. The action bar shows a short hint and a command. |
| **Take a break** | Pause hints for one hour by default. **Resume hints** ends the pause. |
| **Recent hints** | Review hint topics you received. Left-click to hide an eligible topic; right-click to postpone it. ScheduledTips explains any remaining chat-view requirement. |
| **Hidden and postponed hints** | Restore one hint, or restore all while keeping your other choices. |
| **Preview a hint** | Try the selected display style, including while hints are off or paused. |
| **Focused welcome: On/Off** | Allow one useful return message across participating activities while keeping your pinned goal. |

Chat hints have **[Later] [Hide] [Settings]** controls where available. **Later** postpones that hint for one hour by default; **Hide** keeps an eligible topic hidden until you restore it. Configured ScheduledTips entries require at least 12 actual normal-tip chat deliveries before permanent hiding, including through these shared controls. The provider's reason explains a locked Hide action. A postponed hint can return only when the feature offers it again and the action is still useful. Restoring a hint allows it again; it does not immediately replay it.

Example: **“Your mining quest reward is ready. [Review rewards] [Later] [Hide] [Settings]”** The reward button opens the current AutoSell quest menu. Claiming still follows the normal reward checks.

Your frequency, display style, pause, hidden hints, and recent hint topics survive reconnects and server restarts. A temporary pause counts down while you are offline. Resuming does not change **Off**, RecordingMode, or a feature's own settings. If saving fails, hints stay paused and the menu offers **Try loading my settings again**.

## Commands and access

Players receive `onembcmi.global.guidance` by default. It permits changing only their own preferences and receiving optional hints. It grants no administrative access or additional access to feature actions. The destination feature checks its own permissions when a player follows a hint.

```text
/guidance
/guidance normal|fewer|off
/guidance chat|actionbar
/guidance pause|resume
/guidance welcomes on|off
/guidance recent [page]
/guidance hidden [page]
/guidance restore all
/guidance preview
/guidance help
/guidance retry
```

`settings` and `status` open the same menu; `info` shows help. Buttons use `/guidance hide|later|restore <hint-key>`. Players can use the menus without memorizing identifiers. Action-bar users can manage topics through **Recent hints**; a ScheduledTips entry still needs qualifying chat views before it can first be hidden.
