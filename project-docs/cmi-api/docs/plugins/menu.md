# Menu

Menu adds a configurable `/menu` GUI for player discovery. It is meant to be the main in-game starting point for worlds, warps, homes, economy commands, progression features, and server information.

The default layout uses a light-blue glass border, a bottom-right barrier close button, a bottom-left player head with live stats, a book-and-quill server info button, and a compass smart-home button. Feature buttons are auto-spaced in a staggered 4/3/4/3 layout and paginate when there are more buttons than fit on one page. Arrow buttons change pages when another page is available.

## Player FAQ

### How do I find a button quickly?

Try `/menu search worlds` or `/menu search game types`. Search matches all the words, in any order, against the button name, id and displayed command when enabled. Use up to 64 characters. Select a result to open it. **Back to server menu** returns to the page you were browsing if it still exists.

### How do I save a favourite without a right-click?

Choose the star **My menu**, then **Edit favourites**, or type `/menu favourite`. Left-click a button in the editor to add or remove it. Select **Favourites** to use the saved buttons. In normal menus you can also right-click an entry to toggle its star. This never runs the button's command.

Save up to 42 favourites with `/menu favourite <id>`. Use tab completion for ids. Both `favorite` and `favorites` work too. A saved button disappears when it becomes unavailable and returns with your access. To remove every favourite, including hidden ones, type `/menu favourites clear` and review the confirmation command.

### Can I switch off history?

Yes. Open `/menu settings` and turn off **Remember recent choices**. This clears your list and stops new entries. To clear it once, use `/menu recent clear`. The list contains up to 14 different buttons, most recent first. It records a navigation choice, never proof that a purchase or reward completed.

### Where do I start if I do not know the commands?

Run `/menu`. Hover a button to see what it does and the direct command, then left-click to open the feature. Use the page arrows for more buttons.

### Why is a feature missing from my menu?

Buttons depend on the server configuration, installed and enabled features, and your access. If an activity closes, your permissions change or staff reload Menu while you are browsing, reopen `/menu` to see your current choices. Your progress stays with each activity.

### Where does the home compass take me?

By default it tries your home named `home`, then `bed`, then opens `/homes`. The server can customize this order.

## Commands

| Command | What it does | Example |
| --- | --- | --- |
| `/menu search <words>` | Finds buttons you can use by name, id or visible command. | `/menu search worlds` |
| `/menu favourite [id]` | Opens the editor or adds or removes a button by id. | `/menu favourite worlds` |
| `/menu favourites [clear [confirm]]` | Opens your saved buttons or asks you to confirm clearing them. | `/menu favourites` |
| `/menu recent [clear]` | Shows recent choices or clears the list. | `/menu recent` |
| `/menu settings` | Opens your personal display and history controls. | `/menu settings` |

```text
/menu
/menu <page>
/menu open <player> [page]
/menu status
/menu info
/menu help
/menu reload
/menu debug
/menu debug status
/menu debug health
/menu debug hooks
/menu debug commands [page]
/menu debug permissions [page]
/menu debug placeholders [page]
/menu debug config [page]
/menu debug set config <path> <value>
/menu debug all
```

## Example Commands

```text
/menu
/menu 2
/menu search game types
/menu favourite worlds
/menu favourites
/menu recent
/menu settings
/menu open Alex
/menu open Alex 2
/menu status
/menu info
/menu debug config
/menu debug set config gui.title 1MB Menu
/menu debug set config buttons.market.enabled false
```

## Player Flow

Players run `/menu` to open the first page. Left-click a button to use it. By default the description includes its direct command and the controls for opening and saving it. The **My menu** star uses a free slot, usually beside Close. If a custom layout fills every slot, use `/menu settings` instead.

| Personal setting | Effect |
| --- | --- |
| Simple menu | Hides the decorative border and extra hints on activity buttons. The configured slots, descriptions and page order stay in place. |
| Reduced motion | Hides AFKShrine particles for you and keeps your shrine bar static. It leaves other players' effects alone. |
| Compact feedback | Shortens favourite confirmations and optional explanations in `/next` chat. Required actions, warnings and recovery messages remain visible. |
| Remember recent choices | Keeps your most recent button ids across logins. Enabled initially. |

If personal settings are unavailable, ordinary buttons and search still work. Wait for login to finish, then try `/guidance retry` or reconnect. If the problem persists, ask staff to check your saved settings.

The default button list includes

```text
/next
/worlds
/gametype
/cmi warp
/homes
/kits
/mcmmo menu
/jobs
/trade
/votetokens
/birthday
/discordchat
/emotes
/nick
/spawners
/forage
/afkshrine gui
/warp shops
/buy
/sell
/autosell
/market
/points (runs /welcomes shop by default)
/fish menu
/farm menu
/mine menu
/chunks
/appreciate
/kitstreak guide
/journeymap path
/collect
```

The **Chunks** spyglass opens the [view-distance menu](chunks.md). With the default order and all default buttons visible, it appears on page 2 (`/menu 2`). It uses automatic placement, so a customized order, layout, or hidden buttons can move it to another page. Players need `onembcmi.chunks.use` in addition to access to `/menu`. Chunks changes server-sent view distance only; it does not change simulation distance.

The default order continues with [Appreciation](appreciation.md), [Kit Streaks](kitstreaks.md), [Your Journey](journeymap.md), and [Collect](collect.md). Appreciation opens its player index, Kit Streaks opens the streak guide, Your Journey opens the JourneyMap path, and Collect opens its event menu. All 31 default buttons fill three pages with the stock 14-button layout when every button is visible. Hidden buttons and custom settings can change the page count and placement. Each destination has a nether-star return button beside its close button; the default return is `/menu`.

The stock `/spawners` and `/votetokens` buttons and their matching namespaced commands require an active feature and current use permission. Custom commands for these two ids can still lead to another shop. Spawners appends to older configurations when both `buttons.spawners.enabled` and `buttons.spawners.auto-append-to-order` are true. VoteTokens appears only when included in `buttons.order`.

Menu checks the Shared Library’s current feature state for these twelve destinations on every open and page change.

| Destinations | Button ids |
| --- | --- |
| Birthday Lanterns, DiscordChat, Emotes, Nick | `birthdaylanterns`, `discordchat`, `emotemenu`, `nick` |
| Forage, AutoSell, AFKShrine, Chunks | `forage`, `autosell`, `afkshrine`, `chunks` |
| Appreciation, Kit Streaks, Your Journey, Collect | `appreciation`, `kitstreaks`, `journeymap`, `collect` |

A destination must be installed, active, valid and accessible to the player. Menu checks the destination’s use permission and any additional `buttons.<id>.permission`. When a feature is missing, dormant or invalid, its button stays hidden. Menu never activates a destination and does not read other features’ YAML files while browsing. Apply edits through the destination’s normal reload procedure, then reopen Menu.

Missing defaults are added when Menu loads. If one of these ids is absent from an older `buttons.order`, the enabled button is appended to the effective order when `buttons.<id>.auto-append-to-order` is true (default). Existing explicit positions, commands and other settings are preserved. Set `buttons.<id>.enabled: false` to hide the button, or remove it from the order and set `buttons.<id>.auto-append-to-order: false` to prevent automatic inclusion. `next` uses `buttons.next.auto-add-to-order` and comes first when automatically added. Reload Menu after editing its settings.

The compass button tries `/home home`, then `/home bed`, and finally `/homes`. The preferred home names and fallback command are configurable.

The book-and-quill button defaults to a console command:

```text
cmi ctext menu {player}
```

This lets the server use an existing CMI ctext page as the long-form menu guide.

The player-head stats button defaults to the player command:

```text
/account
```

Console and trusted admin command sources can open the menu for an online player:

```text
menu open <player> [page]
```

The target player still needs `onembcmi.menu.use`. This is meant for safe back buttons in other GUIs. For example, a console-run GUI button can dispatch `menu open [playerName] 1` to return the player to the main menu without requiring `/menu` to be executable by console directly.

## Permissions

```text
onembcmi.menu.use
onembcmi.menu.status
onembcmi.menu.admin
onembcmi.menu.admin.open
onembcmi.menu.admin.reload
onembcmi.menu.admin.debug
```

Use `/menu debug permissions` for the live permission list from the jar.

## Placeholders

```text
%onembcmi_menu.enabled%
%onembcmi_menu.buttons.count%
%onembcmi_menu.pages%
%onembcmi_menu.opens%
%onembcmi_menu.actions%
%onembcmi_menu.blocked%
%onembcmi_menu.last.player%
%onembcmi_menu.last.action%
%onembcmi_menu.last.command%
%onembcmi_menu.cache.size%
```

On the server thread, `buttons.count` and `pages` follow the current layout, including player access when an online player is supplied. Asynchronous placeholder requests use the enabled layout from the last Menu configuration load because feature and permission checks require the server thread. `pages` is the highest occupied page number. Both values are zero for an empty layout.
