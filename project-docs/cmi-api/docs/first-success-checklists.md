# First-success checklists

## For players

Open **`/next` → First steps**, or type **`/next guide`**. Choose an activity to see three steps, labelled **Done**, **Next**, and **After that**. The large button beneath them explains your next action and opens the feature's normal instructions or controls.

You do the activity to finish a step. Browsing a checklist does not sell items, buy tools, collect rewards, pin a goal, or mark a personal task complete. Earlier successes count, so experienced players can skip the introduction. Finished learning steps stay remembered when you leave camp, put a tool away, reconnect, or restart the server.

| Activity | Three steps | Open it |
| --- | --- | --- |
| AutoSell | Check what stays with you → Preview a sale → Make your first successful sale | `/next guide autosell` |
| Passport | Open your passport → Find a missing stamp → Collect your first stamp | `/next guide passport` |
| Forage | Register your Initial Camp → Get a Forage tool → Gather from a matching source | `/next guide forage` |
| JourneyMap | See your saved journey → Browse badges → Choose a badge to follow | `/next guide journeymap` |
| PlayerTodo | Write one small goal → Learn its controls → Finish your task | `/next guide todo` |

For example, Forage can show:

> **Done:** Register your Initial Camp\
> **Done:** Get your first Forage tool\
> **Next:** Gather from a matching source\
> Hold your Forage tool and gather one of its matching sources in an allowed, fresh area. `/forage next` shows what counts and explains any pause.

The camp and tool steps remain Done when you head out exploring. Gathering only completes after a qualifying Forage action. A successful purchase is recognized after delivery is confirmed; a pending payment record alone does not prove that you received a tool.

The camp step explains Dappled Forest in `/wild`, or the server's other configured Initial Camp worlds, followed by `/forage camp` for the workstation and block checklist. Registration is explicit and requires Survival mode. The tool step directs players to sneak-right-click their registered composter, then open Tool Shop; starter shopping remains available before Local Introduction is finished. Finishing these three learning steps does not finish a camp's Local Introduction: that separately needs 30 fresh local actions and an explicit eight-item delivery by default. Remembered learning does not authorize camp activities: current camp validity, workstation interaction, and each camp's Local Introduction still apply. `/forage next` explains missing registration, repair, and remaining local gathering or delivery. See the [Forage player guide](plugins/forage-camps.md) for the full sequence.

JourneyMap uses saved playtime rather than an invented live countdown. Its introductory goal is choosing a direction, so you do not have to wait hours to finish the guide. If you already have a focus you prefer to keep, you can leave this optional guide for later. An existing earned JourneyMap badge also counts as prior experience.

| Control | What it does |
| --- | --- |
| **Show me how** / the highlighted Next button | Opens the normal information or control screen for the next unfinished step. |
| **Review this step** | Lets you revisit an earlier or later step without changing its completion state. |
| **Later** | Pauses optional guide updates for an hour. |
| **I know this already** | Dismisses this guide indefinitely. It does not pretend you completed its activities. |
| **Resume guide** | Clears that guide's pause or dismissal, retaining finished steps. |
| **Check progress** | Rechecks actual feature progress and refreshes the checklist. |
| **All first-step guides** | Returns to the shared activity list. |

The same controls work in chat: `/next guide forage chat`, `/next guide forage later`, `/next guide forage dismiss`, and `/next guide forage resume`. `/next guide chat` lists available activities in chat. AutoSell, Passport, JourneyMap, and Forage also accept `/<plugin> next guide [chat|later|dismiss|resume]`. PlayerTodo uses the global guide route so its existing quick-add commands keep their meaning.

Opening a dismissed guide lets you revisit it; it stays dismissed until you explicitly choose Resume. Completing a guide offers one onward activity. It does not automatically enroll you in another introduction or replace your pinned focus.

## Quiet, contextual invitations

Players may receive a brief invitation after explicitly using a participating feature. There is no invitation from joining the server and no per-plugin welcome flood. Invitations are remembered after delivery, and already completed introductions do not invite players to repeat them.

Invitations and optional progress hints share the existing `/guidance` budget. **Off**, **Fewer**, pauses, hidden hints, and Recording quiet mode apply. The service rechecks a queued hint before delivery; dismissing a guide, finishing the introduction, losing access, or disabling a provider can cancel it. Hints expire instead of becoming a backlog. Normal guide commands remain usable with optional hints Off.

While a player is following a guide, the service checks only that selected guide for up to 30 minutes. A checklist that is still open refreshes when its state changes. Closing it never causes it to reopen automatically. Actual feature evidence is also recorded at supported actions; after the active window ends, opening the guide checks current progress again. Reconnecting preserves learning progress and preferences without automatically reopening or activating a guide.
