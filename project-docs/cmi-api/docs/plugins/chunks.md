# Chunks

## Purpose

Chunks changes the **server-side chunk data sent to your client** around your player. Your Minecraft video settings still control the render distance your client requests and displays. Selecting more chunks here does not raise a lower client render-distance setting. View distance is measured outward from the player in chunks; it is a radius, not a total number of chunks. See [Paper's view-distance reference](https://docs.papermc.io/paper/reference/server-properties/#view-distance).

**Client-cached scenery can remain visible after you lower `/chunks`.** [Bobby](https://github.com/Johni0702/bobby) keeps previously received chunks on your computer; [Distant Horizons](https://modrinth.com/mod/distanthorizons) can retain distant terrain as lower-detail scenery. Changing the server's view distance does not erase those caches. Cached scenery can be old and does not keep distant entities, farms, or redstone active.

Start with **4 or 6** on Bedrock devices, older Java computers, or a limited connection. Builders with a capable computer and a fast, stable connection can try **16** for wide screenshots, with client render distance set high enough. Results depend on the client, world, and connection; a higher number is not always smoother.

For Java players who want a longer view while keeping a low server-side distance, we recommend [Fabric Loader](https://fabricmc.net/use/installer/) with a compatible [Bobby release](https://modrinth.com/mod/bobby). Try a client render distance of **32 chunks**, or a lower value that your computer handles comfortably. Bobby displays terrain the server has already sent as you explore; it does not make `/chunks` request 32 live chunks. Match the loader, mod, and required dependencies to your Minecraft client version.

The feature supplies a small `/chunks` GUI and keeps the familiar `/chunks less`, `/chunks more`, and `/chunks reset` commands. Every change uses CMI's explicit `view` mode. **It never changes simulation distance.** The intended server simulation distance remains 4; that is managed by the server's own configuration.

Player guide: [Chunks on docs.1moreblock.com](https://docs.1moreblock.com/player-guides/plugins/chunks/).

## How Players Use It

Open `/chunks`, choose one of the displayed distances, and wait for the change to finish. The default choices are Less **4**, Less **6**, **Reset**, More **12**, and More **16**. Reset removes your personal preference and follows the current world's server default, which may differ between worlds.

You can also select the **Chunks** spyglass in [the main menu](menu.md), on `/menu 2` with the default layout and all buttons visible. Custom layouts or hidden buttons can change its page, and the shortcut appears only while Chunks is available to you. The glowing nether star in Chunks returns to `/menu`.

Available features include:

- A compact menu with the shared light blue glass border, your player head at the bottom left, a help book at the bottom center, and a glowing **Back to /menu** nether star immediately left of the close barrier at the bottom right.
- Two lower-distance choices, a reset button, and two higher-distance choices by default.
- Book hover text explaining whether to reset, decrease, or increase the server-sent distance.
- A **Help me choose** book opening three short explanations, plus practical guidance on each preset's hover text.
- Legacy text shortcuts for players who prefer commands.
- A personal preference remembered across reconnects, with optional session choices that leave it unchanged.
- **Preference options** for **Always**, **This session**, **Save this choice**, and **Use my saved preference**, with explicit current-choice and after-relog labels.
- **Temporary screenshot mode** for five minutes at the highest enabled wider preset (12–16), followed by a return to your previous choice.
- A short change cooldown and a busy state while the previous change is being confirmed.
- A live selected-preset glow and label, plus a status item below the choices. The status item and player-head hover text refresh in place with saving, confirmation, and cooldown progress.
- Client-limit advice on preset hover text and live status, with a fuller explanation in `/chunks status`. It uses the reported request and leaves every offered choice available.
- Status, help, and an information page explaining client settings and cached chunks.
- A support reference on failed changes that staff can use to find the exact incident, including after a restart while that history is retained.

Only the choices currently enabled by staff can be selected. The plugin rejects an unlisted number, a number outside **4–16**, and a bare command such as `/chunks 32`. The words `less` and `more` name the preset groups; repeatedly using `/chunks more` does not keep increasing the distance.

The selected preset glows only after the preference and runtime change have been confirmed. **Saving...** and **Confirming...** describe unfinished work; neither means the new setting is active and verified. After success, **Confirmed** and **Currently selected** identify the choice, while **Next change in: 3s**, then 2s and 1s, count down the configured cooldown. Once ready, the choices offer their normal click action again. Reset has its own selected state even when the current world's default equals a numbered preset.

The menu updates its existing inventory instead of reopening it. The status item is in slot 31; the head, help book, return star, and close barrier retain their usual positions. Navigation and Close continue working during a save or countdown, and completion never reopens a menu you closed. An unreadable preference is shown as unavailable. A failed attempt is not highlighted as successful; if recovery confirms the previous choice, that choice can glow while the status explains that the attempted change failed. The display confirms server state, not that terrain has finished rendering on the client.

Reset also requires the current world's default to be within 4–16. If a world is configured outside that range, staff must resolve that configuration before this feature can reset a player there.

## Player Commands

| Command | Behavior with the default configuration |
| --- | --- |
| `/chunks options` | Open preference/session controls and see what happens after relogging. |
| `/chunks mode always` | Save future preset choices across reconnects (the default mode). Changing mode alone changes no distance. |
| `/chunks mode session` | Make future preset choices temporary. Requires an available saved preset or Reset first. |
| `/chunks save` | Save your confirmed current choice for future logins, after the normal cooldown. |
| `/chunks restore` | End a temporary choice and apply your saved preference, after the normal cooldown. |
| `/chunks screenshot` | Temporarily use the highest enabled wider preset, then return to the previous choice. Default: five minutes. |
| `/chunks screenshot stop` | End screenshot mode early and return to the previous choice, after confirmation and cooldown. |
| `/chunks` | Open the menu. |
| `/chunks choose` | Open Help me choose. Read the cards and return to the preset buttons; browsing saves nothing. |
| `/chunks less` | Select 4. |
| `/chunks less 4` | Select the enabled Less 4 preset. |
| `/chunks less 6` | Select the enabled Less 6 preset. |
| `/chunks more` | Select 12. |
| `/chunks more 12` | Select the enabled More 12 preset. |
| `/chunks more 16` | Select the enabled More 16 preset. |
| `/chunks reset` | Follow the current world's server default. |
| `/chunks status [page]` | Inspect your preference, client-limit advice, current state, and last retained support reference. |
| `/chunks explain` | Open the optional distance illustration if staff has enabled the trial. Browsing changes no preference. |
| `/chunks advice [page]` | Read optional connection guidance when staff enables it. Your choice stays yours. |
| `/chunks info [page]` | Read the feature introduction and player guide link. |
| `/chunks help [page]` | Show available commands with pagination. |

Examples:

```text
/chunks
/chunks choose
/chunks less
/chunks less 6
/chunks more 16
/chunks status
/chunks reset
/chunks help 2
```

The configured preset list is authoritative. Staff may remove an option when it causes problems or add another approved value within 4–16. A value in range is still rejected if it is not an enabled preset in the requested group.

## Player FAQ

### How do I start, and which option should I choose?

Run `/chunks`. Try **4** or **6** for Bedrock devices, slower computers, or a limited connection. Try **12** or **16** for a wider view on a capable computer and connection. Use **Reset** whenever you want the server's normal choice for your current world.

For help, click **Help me choose** (the writable book above the bottom information book), or run `/chunks choose`. Hover over **Lower distances**, **Server defaults**, or **Wider views and screenshots**. The cards list only currently enabled values. Clicking a card returns to the normal preset menu with a short reminder; it does **not** save a preference. Click the actual preset button there and wait for confirmation. You can also keep using `/chunks less`, `/chunks more`, and `/chunks reset` directly.

Lower values send less terrain data and may ease loading on Bedrock or slower clients. Higher values can be useful for building and screenshots when your client and connection can handle more. Neither is a promise of smoother play, higher FPS, or lower ping. Your client render setting and cached scenery still matter. Saved choices keep their normal relog behavior, and simulation distance is unchanged.

### Why is a Help me choose card unavailable?

Staff controls the offered presets. If no enabled numbers fit a card, it is grey and cannot be selected. Reset is also grey if this world's default falls outside the allowed 4–16 range; ask staff to check that world. The guide never adds a missing preset or substitutes a different default. Use **Back to /chunks** to see all available choices. `/chunks info [page]` gives text guidance using the current preset list if you prefer commands.

### Why can I still see far away after choosing fewer chunks?

Bobby can show chunks saved on your computer, and Distant Horizons can show saved distant terrain. `/chunks` changes new chunk data sent by the server; it does not clear those client caches. Lower your client render distance or the mod's own distance setting as well if you want less scenery rendered.

### Why did choosing 16 not make me see farther?

Check **Video Settings > Render Distance** in your Minecraft client. For example, a confirmed server choice of **16** with a reported client request of **6** now shows **Client request is below your 16-chunk choice** in the status item and your player-head hover text. The preset itself also notes the mismatch before you select it. Use `/chunks status [page]` for the explanation in chat.

This is advice, not an error or a reason to block the preset. Keep a lower client setting if it suits your device; raising it is optional. Changing `/chunks` cannot raise your client setting for you, and matching numbers does not prove that terrain has arrived or rendered.

### Why does the reported client distance differ from my slider?

Bedrock bridges, proxies and mods may report a different request than the setting you see. The plugin reads what Paper reports; it does not inspect your screen or detect your device. Paper can also return **2** before receiving the client setting. Chunks marks that value as a possible initial default and asks you to check your settings instead of asserting a mismatch. Unavailable values are labelled unavailable.

Your **saved server preference**, **reported client request**, and **cached scenery** are separate. Bobby and Distant Horizons can display previously saved scenery beyond the live distance. Chunks cannot measure or clear those caches.

### Does this change simulation distance or keep distant farms running?

No. This menu changes view distance only. Simulation distance is controlled separately by the server, and cached terrain does not keep distant gameplay active.

### Will my choice survive leaving the server?

In **Always** mode, a successfully saved preference is remembered across reconnects. This is the default, including after every login. **This session** lets you try another offered value while keeping your saved preference for your next login. A temporary choice also ends on restart, Chunks reload, preset update, or feature disable. Changing worlds keeps it for the same session; a temporary Reset follows that world's default.

### How do I try another distance without losing my usual preference?

Open **Preference options** (the repeater in `/chunks`), or run `/chunks options`. First save a preset or Reset in **Always** mode if you have never used Chunks. Then select **This session**, return to `/chunks`, pick an offered preset and wait for confirmation. The regular `less`, `more`, and `reset` commands also follow the mode you selected. The mode button glows; the status and options page show the session choice and what applies after relogging.

For example, save your usual **6**, select **This session**, then choose **16** for screenshots if staff offers it. Your next login returns to **6**. Use **Use my saved preference** or `/chunks restore` to return sooner. To keep **16** for future logins, wait for confirmation and cooldown, then use **Save this choice** or `/chunks save`. This explicitly replaces the saved **6**. It does not change the mode for subsequent choices.

Changing **Always / This session** only controls the next choices. It does not save or restore the current choice by itself. The saved-preference shortcut returns to your saved baseline, not an unlimited history of previous clicks. Staff can retire a preset; a retired value is never offered or restored. Choose an available preset or Reset if the saved one is no longer offered.

All these controls use the existing `onembcmi.chunks.use` permission on Java and Bedrock. No extra permission is needed. Closing the menu leaves an accepted choice in progress and does not end session mode.

### Can I briefly use more chunks for a screenshot?

Yes. Open `/chunks options` and click **Temporary screenshot mode**, or run `/chunks screenshot`. It uses the highest currently enabled preset between **12 and 16** that is higher than your confirmed current distance. First choose a normal preset or Reset and wait for confirmation and cooldown. If you already use 16, or staff offers no higher screenshot preset, there is nothing to increase and the button is unavailable.

The five-minute countdown starts **after the wider view is confirmed**. You can close the menu and take screenshots normally. The option changes only the server's view distance; it does not take or save an image for you. Keep your client Render Distance high enough for the wider live view. Bedrock/proxy reports, your device and connection, and Bobby/Distant Horizons caches still affect what you see; this mode cannot promise that all terrain has arrived or rendered.

The menu and `/chunks status [page]` show the countdown and return choice. Click **End screenshot mode** or use `/chunks screenshot stop` to return early. Your saved preference is unchanged. For example, saved 6 → screenshot 16 → return 6. If you were temporarily using 4 with saved 6, the timer returns to that temporary 4 during the same login; relogging still uses saved 6. **Always / This session** continues to control your next ordinary preset choice and is not changed by screenshot mode.

Repeated starts do not extend the timer. Choosing another valid preset, **Save this choice**, or **Use my saved preference** ends it. Save explicitly makes the confirmed screenshot choice your saved preference; Restore goes directly to your saved baseline. Invalid input and cooldown rejections do not cancel the timer. Manual stopping respects cooldown; automatic expiry does not wait for it.

Logout, restart, Chunks reload, preset updates, feature disable, or disabling screenshot mode ends temporary choices and returns to the saved preference. A normal world change keeps the countdown; a previous Reset returns to the default of the world you are now in. If permissions changed, a return value was retired, or that world's default is unsafe, Chunks removes its temporary override, attempts a safe recovery, and gives you a support reference if it cannot confirm the return. It never restores an unlisted or out-of-range value. Staff can disable the option or change its duration. The existing `onembcmi.chunks.use` permission is sufficient on Java and Bedrock.

### Why does the menu ask me to wait before changing again?

The server must save and confirm one preference before accepting the next. Wait for that operation and its short cooldown, then choose another option. Repeated clicks do not make the change faster. If it remains unavailable, give staff the message shown and use `/chunks status`.

The live status item and your player head show the current stage. A slow save keeps showing **Saving...** even if the usual cooldown duration has elapsed. The cooldown starts after the operation finishes; it never unlocks an unfinished save. Closing the menu does not cancel an accepted preference change.

### What should I give staff when a change fails?

Share the **Support reference** printed with the failure message, along with what you tried. The reference identifies that exact attempt; it is different from your player UUID. You can also find your last retained reference with `/chunks status [page]`. Plain text remains usable on Java and Bedrock without a clickable chat feature; copying the full reference or sharing a screenshot is enough.

Staff can look up the original failure even if your old preference was restored or a later choice worked. An old reference in Status is labelled as a previous failed attempt, so it does not mean your current setting is broken. Normal cooldowns, invalid preset input, and an unfinished slow save do not create a new failure reference.

### Can I use 7, 32, or another custom number?

Only the current menu choices are allowed. `/chunks 32` is not supported, and this feature never offers a value outside 4–16. Run `/chunks` to see the available choices.

### Can I keep `/chunks less` but see 32 chunks with Bobby?

On Java, yes: a compatible Fabric and Bobby setup can show previously visited chunks beyond the server's live view distance. Try a client setting of 32 if your computer can handle it, and lower it if performance suffers. You still need to explore to receive and cache terrain. This does not increase the server-side `/chunks` limit.

### What does the distance illustration do?

If staff has enabled the trial, click **Distance explained** (the spyglass beside the status item) in `/chunks`, or run `/chunks explain`. Your head sits at the centre of a small terrain sketch. Use the smaller/larger arrows to compare enabled presets, and the compass to illustrate **Reset** using this world's default. The arrows change only the picture. Return with **Back to /chunks** to actually choose and save a preference.

Grass represents the growing terrain area; grey tiles mark the rest of the sketch. This is a compressed illustration, **not a map, a count of loaded chunks, or an exact outline of what the server sends**. One tile is not one chunk, and nearby values can look the same. Your client settings and cached scenery still affect what you see. It makes no FPS, bandwidth, or rendering guarantees. A Reset default outside 4–16 is labelled unavailable and shows no terrain instead of pretending to apply a safe value. Simulation distance is unchanged.

### What is Connection advice, and should I follow it?

When staff enables it, `/chunks advice [page]` and the **Connection advice** item in `/chunks` explain recent server ping estimates. Allow about a minute after joining, changing worlds, or a reload before checking. If estimates stay elevated and chunk loading feels slow, it may suggest trying a lower **currently offered** preset, usually 6 or 4. You choose whether to run the displayed command or use a preset button. Opening advice never changes your preference.

Sending less terrain data may help chunk loading, but it does **not promise lower ping, higher FPS, or smoother play**. High ping can occur on a usable connection; a low or unavailable estimate does not rule out problems. The plugin cannot measure your available bandwidth, measure your FPS, or diagnose the cause of lag. Bedrock and proxy connections can make the server's estimate less representative. Keep your current choice if it works well for you. Simulation distance is unchanged.

There are no automatic advice messages in chat. If staff has disabled this optional feature, use `/chunks info` for general guidance. Players need only the existing `onembcmi.chunks.use` permission; there is no extra advice permission or client mod requirement.

## Permissions

| Permission | Default | Purpose |
| --- | --- | --- |
| `onembcmi.chunks.use` | false | Open the player menu and use the personal preference commands. |
| `onembcmi.chunks.admin` | op | Staff administration, read-only removal previews, incident/history inspection, and detailed debug pages. |
| `cmi.viewdistance.<number>` | Managed per player | CMI's persistent view preference; only approved choices are set by Chunks. |

Grant a player's feature access using the actual server UUID, including Floodgate identities:

```text
/lp user <server-uuid> permission set onembcmi.chunks.use true
```

An intended LuckPerms group may be granted `onembcmi.chunks.use` through its real group id instead. Do not substitute a display name, guessed Java UUID, or a name without its Bedrock prefix when resolving a player. The plugin obtains online UUIDs directly from Paper and uses UUID-targeted LuckPerms API operations.

The CMI nodes `cmi.command.viewdistance` and `cmi.command.viewdistance.others` belong to CMI and are not required for ordinary Chunks users. Review broad inherited permissions or wildcard grants separately if unrestricted CMI commands are already accessible.

## Placeholders

The Shared Library registers these with PlaceholderAPI when it is installed:

| Placeholder | Value |
| --- | --- |
| `%onembcmi_chunks.preference%` | Saved preference: a number, `default`, or `unmanaged`. |
| `%onembcmi_chunks.screenshot%` | Screenshot phase: `off`, `starting`, `active`, or `returning`. `active` means the countdown is running, not proof of client rendering. |
| `%onembcmi_chunks.screenshot_seconds%` | Remaining whole seconds, rounded up; `0` when off, starting or returning. |
| `%onembcmi_chunks.mode%` | Mode for the next preset choices: `always` or `session`; defaults to `always` after relog. |
| `%onembcmi_chunks.session_preference%` | Temporary choice: a number, `default`, or `none`. This does not assert runtime confirmation. |
| `%onembcmi_chunks.view_distance%` | Current server-side player view distance. |
| `%onembcmi_chunks.client_view_distance%` | Client-reported view distance. |
| `%onembcmi_chunks.world_default%` | Current world's default view distance. |
| `%onembcmi_chunks.pending%` | Whether a preference operation is pending. |
| `%onembcmi_chunks.enabled%` | Whether the feature is enabled and ready for changes. |
| `%onembcmi_chunks.choices.less%` | Current Less presets. |
| `%onembcmi_chunks.choices.more%` | Current More presets. |

These values describe the server's state, not proof that every terrain packet is already rendered on the client's screen. `client_view_distance` preserves Paper's raw reported number, including its initial fallback of `2`; player advice explains that ambiguity. It does not measure rendered chunks, Bobby's cache or Distant Horizons' separate distance setting, and Bedrock/proxies/mods can affect what is reported. Distance fields return `offline` without an online player; unavailable preset lists return `unavailable`. A preference that cannot be read from the loaded LuckPerms user is shown as `unmanaged`; use staff health diagnostics when that result is unexpected.

## Preference and Session Controls

The default **Always** contract remains unchanged. Session mode requires a valid saved baseline and uses LuckPerms' [transient node map](https://javadoc.io/static/net.luckperms/api/5.5/net/luckperms/api/model/PermissionHolder.html#transientData()). Temporary nodes are not written to storage. Chunks temporarily denies its own saved numeric grant when needed and grants the chosen enabled numeric value; temporary Reset adds no numeric grant. The saved metadata and normal permission nodes remain untouched. No new data file, config switch, permission, external identity lookup, or timer is introduced.

The overlay belongs to the actual server UUID and is tagged with a unique in-memory owner token. Cleanup removes only matching owned nodes; it does not remove a replacement installed by another plugin or staff. Chunks rejects conflicting baseline data, foreign transient collisions, explicit user denials, and separate grants that would otherwise be hidden by masking the saved value. Staff wildcards retain the existing numeric-map behavior. Active permission evaluation must agree with both LuckPerms and installed CMI before view-only application, followed by Paper view/simulation confirmation. Temporary failures clear the overlay and attempt to confirm the allowed saved runtime state, keeping the support reference.

Temporary choices survive world changes within the login session. Logout, restart, Chunks reload, preset edits, or feature disable ends them and returns the mode to Always. On disable Chunks removes its transient nodes and attempts to apply the valid saved choice; it logs a restoration problem without claiming delayed confirmation. Reload/preset updates run the ordinary reconciliation after loading. If a saved preset is retired, normal retirement handling uses Reset only when the current world's default is within 4–16. A blocked world or conflicting permissions require staff attention. A removal preview includes temporary choices that will return to an otherwise unaffected saved preference because any preset update ends sessions; preview itself remains read-only.

**Save this choice** promotes only a confirmed, allowed current choice through the existing asynchronous durable save, rollback and UUID gate. **Use my saved preference** ends the temporary layer and confirms the saved choice without rewriting the durable nodes. Both enforce access, current player identity, allowlist, busy state and cooldown. Changing mode is blocked during an unfinished operation and does not apply a distance. Queued preset clicks retain their original expected mode so a later mode change cannot silently turn a temporary click into a permanent save. Outstanding durable saves keep their UUID gate across reconnects; late temporary callbacks cannot reapply to a replacement player.

The six-row options menu uses a light-blue border, mode buttons at slots 20/24, status at 22, save/restore at 30/32, own head at 45, Back to `/chunks` at 46, info at 49, and the glowing `/menu` star at 52 immediately beside the close barrier at 53. Main-menu entry is slot 38. Existing five-tick item refresh updates the open main/options page without reopening it or replacing its actions. Saved, session and confirmed state are distinct; a pending durable candidate is not promised as the after-relog choice. `%onembcmi_chunks.preference%` keeps its existing saved-value meaning, while the two new placeholders expose mode and session intent separately.

## Temporary Screenshot Mode

Screenshot mode is enabled by default while Chunks is active. Staff with `onembcmi.chunks.admin` can change the global switch and duration through the existing configuration commands:

```text
/chunks debug set config screenshot-mode.enabled false
/chunks debug set config screenshot-mode.enabled true
/chunks debug set config screenshot-mode.duration-seconds 300
```

Duration accepts **30–1800 seconds**; default **300** is five minutes. Invalid duration settings disable screenshot starts alone and are explained by `/chunks admin health`; ordinary presets still work. The global off switch hides the two screenshot controls in `/chunks options` and blocks starts. Configuration changes use the existing reload path, ending all temporary choices and reconciling the saved baseline. There are no extra permissions, storage files, client hooks or dependencies.

The options page has a screenshot start/countdown item at slot **40** and a separate **End screenshot mode** control at **42**. These actions keep their meaning throughout in-place refresh. The main preset layout and standard footer remain unchanged. At start, Chunks requires the exact current player, use permission, a confirmed allowed choice, an allowed saved baseline, an idle operation, and an elapsed cooldown. It chooses only the highest enabled numeric value from 12–16 above the actual confirmed distance (Reset uses the current-world default). GUI starts also recheck their offered target and catalog/world guard. Players cannot submit their own distance or duration.

The existing UUID-owned LuckPerms transient layer applies the screenshot choice; normal nodes and saved metadata are unchanged. The operation retains the previous confirmed choice, whether it was a session choice, and the saved baseline. CMI still targets the exact online username in explicit `view` mode, and the shared permission/runtime checks verify the result without touching simulation distance. Only successful confirmation starts the timer. The two new placeholders, live status/head and options page distinguish starting, active and returning stages, the countdown, saved relog baseline and return target.

One bounded record per participating UUID tracks a [monotonic elapsed-time](https://docs.oracle.com/en/java/javase/25/docs/api/java.base/java/lang/System.html#nanoTime()) countdown. The existing synchronous online-player task checks expiry; no separate per-player delayed task or bulk queue is added. [Paper scheduling](https://docs.papermc.io/paper/dev/scheduler/) follows server ticks, so an expired timer is handled when the server thread can next run. GUI updates share the existing five-tick item refresh. Expiry is also checked before a world reconciliation can reapply a timed choice. Restoration bypasses user cooldown but retains allowlist, identity, permission-data, view confirmation and recovery checks. Lost player-use access triggers an early trusted return. A stalled return uses the existing bounded confirmation deadline and support-reference path rather than holding a timer indefinitely.

Expiry or manual stop restores the previous allowed numeric/Reset choice and its session-versus-saved ownership, without a durable save. A previous Reset uses the current world. Changed LP baselines or owned transient data fail closed; cleanup does not overwrite staff edits. Retired values and unsafe defaults are never restored. Recovery uses only an allowed effective permission and can leave the current runtime view unconfirmed when external state prevents a safe return; staff receive the normal logged diagnostic reference. Reload, preset edits, quit and disable discard the timer and use the session lifecycle's saved-baseline behavior. A new accepted normal choice, Save, or Restore cancels the timer before it could undo that newer action; failed replacement operations clear the screenshot layer and follow ordinary recovery. Changing only Always / This session keeps the timer and changes only future preset semantics.

## Client-Limit Advice

Always available with the existing `onembcmi.chunks.use` permission. No new command, permission, setting, dependency, or storage file is required. It operates independently of the optional connection advice and visual trial.

- Each offered preset compares its own target with the client request in its hover text. Reset uses the exact current-world default; unsafe defaults are not clamped into a valid comparison.
- The status item and own player head compare only a **confirmed** choice. Saving, confirming, recovery, unreadable preferences, and unconfirmed choices ask the player to confirm first. A confirmed restored choice is compared correctly, even during its cooldown.
- Client values below a target prompt the player to check **Video Settings > Render Distance**. Equal or higher values do not promise rendered terrain. Nonpositive values are unavailable; `2` remains ambiguous because it is also Paper's initial fallback. Client values are not clamped to the server's 4–16 preset range.
- Existing in-place menu refresh picks up reported client changes. It neither reopens inventories nor sends unsolicited chat. `/chunks status [page]` retains support references and adds the fuller client/Bedrock/mod/cache explanation; `/chunks info` points to it.

The implementation reads [`Player#getClientViewDistance()`](https://jd.papermc.io/paper/26.4.1/org/bukkit/entity/Player.html#getClientViewDistance()) through the existing main-thread snapshot. There are no new polling tasks, packet hooks, identity lookups, or preference writes. A client-controlled reported number is presentation input only: it cannot add a preset, bypass access/cooldown/confirmation, raise a server or client distance, or alter simulation distance. The unchanged `%onembcmi_chunks.client_view_distance%` placeholder remains a raw report for compatibility.
