# Appreciation

Appreciation lets players send a limited, reviewed thank-you to another online player. A note may be free or include vanilla experience, money, or one exact offhand stack, and the recipient claims it later from a durable inbox.

Player-facing chat uses the shared `[☻ Appreciation]` prefix. Its symbol is configured centrally through `locale.prefix-unicodes.appreciation` in `plugins/1MB-CMIAPI/CMIAPILIB/config.yml`.

Recipients control which new gifts and notifications they accept, while already-funded gifts remain claimable regardless of later preference or staff changes.

The optional `/thanks` command opens the same feature. It is registered through Paper's lifecycle command API and can be disabled in `config.yml` if another plugin needs that command; changing alias ownership requires a clean server restart.

The feature installs dormant with `enabled: false`. Paper keeps the plugin loaded and green in `/plugins`, while gameplay listeners, menus, notifications, placeholders, and storage work remain inactive until staff run `/appreciate debug enable true` or enable it in configuration.

## How Players Use It

Available features include:

### Player Experience

- a hardened light-blue Player Appreciation GUI listing eligible online players
- seven free reasons, including Birthday Appreciation, each with a small randomized wording variation
- optional free, vanilla experience, money, or exact offhand-item gifts that cannot cross game-world groups
- a limit of 3 appreciations per day and 9 per week, with the same player limited to once per day
- an explicit confirmation page showing the recipient, reason, gift, fee, and remaining allowance
- a paid anonymous option that shows the sender as Anonymous to the recipient
- a durable received inbox with individual claims, Claim All, and safe returns after 60 unclaimed days
- one free visual-and-sound thank-you reaction after a completed or expired appreciation; it creates no new appreciation or item and uses no money, gifts, points, or sending quota
- server-side GUI action rate limits and a one-second refresh throttle that survive page reconstruction
- recent sent and received notes, plus recipient-controlled notable favorites
- personal statistics and public selected-badge review through `/appreciate stats [player]`
- an earned and purchased badge collection with one selected public badge
- Appreciation-only titles shown inside this feature
- selectable particle-and-sound celebration styles
- accessibility preferences for chat, toast, mail, join reminders, sounds, particles, and nearby shared celebrations
- a point shop for permanent reason pairs, styles, titles, and badges
- one Appreciation point for every qualifying seven-day sending streak block
- clickable CMI messages, a gentle CMI toast, and CMI mail that identifies the public sender plus receipt reference, with join reminders for waiting claims
- PlaceholderAPI values for inbox, quota, streak, points, selections, and statistics

Start with:

```text
/appreciate
```

The index shows only online recipients who currently have `onembcmi.appreciation.use` (or the Appreciation admin parent). It does not permit self-appreciation. Recipient access is checked again on every page and immediately before escrow funding, so removing the permission during an open GUI safely cancels the new send before anything is taken. Click a player, choose a reason, choose a gift, decide whether the note is named or anonymous, review the final summary, and confirm.

`onembcmi.appreciation.use` defaults false. This makes a live beta opt-in: grant it only to the staff, tester, or patron groups participating in the rollout. The claim permission remains independent so an already-funded gift is not trapped if either participant later leaves the beta group.

`/thanks` is a configurable short alias for the same menu.

You can also choose **Appreciation** in [the main menu](menu.md) while this feature is active and you have access. Its nether star beside the close button returns to `/menu` by default; staff can customize `gui.menu-command`.

## Player FAQ

### How do I thank someone, and must I include a gift?

Open `/appreciate`, choose an eligible online player and reason, then review and confirm. A free note is available; money, XP, items, and anonymous sending are optional and can have costs.

### Why can I not send another appreciation?

Sending has daily and weekly limits, a minimum interval, and limits for the same recipient. The recipient can also restrict new gifts. Read the menu’s remaining allowance and the reason shown.

### Where do I collect received gifts?

Open `/appreciate received` and claim an entry or use Claim All. Item gifts need their original world group, inventory space, and AutoSell off. A blocked item stays waiting.

### Do unclaimed gifts expire?

Yes, after 60 days by default. The optional gift is then returned to the sender when the return checks pass. The note stays in recent history; the anonymous-service fee is not returned.

### Are shop unlocks permanent, and do thank-you reactions cost points?

Purchased reasons, styles, titles, and badges are permanent unlocks within Appreciation. Each eligible received note can have one free thank-you reaction; that reaction spends no gift, money, point, or sending allowance.

## Sending Limits

The production defaults use the `Europe/Amsterdam` timezone:

- no more than 3 funded appreciations per day
- no more than 9 funded appreciations per Monday-through-Sunday week
- the same recipient no more than once per day
- the same recipient no more than twice per week
- at least 2 hours between funded sends

Only successfully funded appreciations consume these limits. A cancelled, rejected, unfunded, or fully refunded transaction does not consume a slot. Debug quota bypass is available only while `debug.enabled` and `debug.bypass-quotas` are both true; it never bypasses identity, storage, payment, item, world-scope, inventory, AutoSell, or transaction checks.

## Reasons And Gifts

The free base reasons are:

- Thanks for Helping
- Great Teamwork
- Amazing Build
- Thanks for Being Kind
- You Made Me Laugh
- Welcome to the Community
- Birthday Appreciation

Each reason is separate from the gift. Players can therefore send the same kind of compliment as a free note, with XP, with money, or with an item. Birthday Appreciation is a normal base reason, not a date-rotation promotion, so staff can leave it available throughout the year or disable it through configuration.

Default selectable gifts are:

| Gift | Defaults | Safety behavior |
| --- | --- | --- |
| Free | No cost | Sends the note without an economic gift. |
| Vanilla XP | 25, 100, or 250 XP | Uses raw vanilla experience points, not levels. The sender must have the exact amount at confirmation. |
| Vault money | $1,000, $5,000, or $10,000 | Requires a working Vault economy provider and sufficient combined funds. |
| Offhand item | The exact complete offhand stack | Preserves names, lore, enchantments, PDC, data components, container contents, and third-party metadata. |

Staff can add or remove XP and money presets in-game within configured maximums. Item gifts deliberately use the complete offhand stack so the sender sees exactly what will leave their inventory.

Anonymous sending is optional and costs an additional `$5,000` by default. If a money gift is also selected, the sender must afford the money gift and anonymous fee together. The recipient sees `Anonymous`; staff inspection retains the real sender UUID and name.

## Preferences And Gift Availability

```text
/appreciate settings
```

Each player can accept or decline new XP, money, item, and anonymous appreciations. A one-click Notes Only option declines all three economic gift types while keeping kind words available. Players can also independently control normal chat notices, CMI toasts, CMI mail, join reminders, particles, sounds, and nearby shared celebrations.

These choices affect new sends only. Staff have matching switches for pausing new XP, money, item, or anonymous sends server-wide. Neither type of switch invalidates an existing receipt: anything already funded remains visible and claimable under its original rules.

## Item World Safety

Item gifts cannot be used as a shortcut between separate game modes. Both players must be online, in Survival mode, and in the same configured inventory scope when the sender confirms. The recipient can claim the item only from that original scope.

Default scopes are:

| Scope | Worlds |
| --- | --- |
| Survival | `general`, `wild`, `nether`, `end`, `world`, `world_nether`, `world_the_end` |
| OneBlock | `oneblock` |
| SkyBlock | `skyblock` |
| Acid | `acid` |
| Cave | `cave` |
| SkyGrid | `skygrid` |
| ChunkBlock | `chunkblock` |

Unknown, lobby, temporary, event, Creative, and Spectator contexts fail closed for item gifts until staff deliberately map them. Unsafe technical materials such as command blocks, barriers, bedrock, structure blocks, and debug sticks are blocked by default.

## Receiving And Claiming

```text
/appreciate received
```

The received page shows claimable notes, their gift type, expiration time, and the exact world group required for an item claim. A recipient may claim one entry or use Claim All; Claim All still validates and finalizes each receipt independently.

Claims recheck the recipient, permission, durable state, exact item hash, original world scope, game mode, inventory capacity, economy hook, and AutoSell state at action time. If AutoSell is active for an item gift, the claim remains waiting and tells the player to turn AutoSell off first. A full inventory also leaves the item safely pending instead of dropping it or treating it as delivered.

Received notes may be marked notable from the recent page. Notable status is recipient-controlled and appears in `/appreciate favorites`.

After a claim, the recipient may send one free Warm Heart, Happy Sparkle, Kind Chime, or Tiny Firework reaction. The reaction adds no gift, fee, point, or quota use and can only be recorded once for that receipt. It remains available from the recent page if the player chooses Not Now.

If the sender and recipient are online, in the same world, nearby, and both allow shared celebrations, the selected effect is shown to both players. Either player can disable particles, sounds, or nearby effects without disabling Appreciation itself.

Unclaimed gifts expire after 60 days by default. The written appreciation remains in recent history and can still receive its one thank-you reaction, while the optional XP, money, or exact item is returned through a guarded transaction. Money can return while the sender is offline; XP waits for the sender to be online; exact items additionally wait for the original world scope, inventory room, intact escrow data, and AutoSell safety. The paid anonymous-service fee is not part of the optional gift and is not returned. Any uncertain external refund stops in an inspectable state for staff instead of retrying blindly.

## Statistics, Badges, And Points

```text
/appreciate stats
/appreciate stats <player>
/appreciate badges
/appreciate shop
```

The player's own head on the main GUI shows their private overview. Other players can see totals and only the selected public badge through the online-player tooltip and `/appreciate stats <player>`.

Milestone badges are earned from sending, receiving, and streak activity. Point badges are permanent shop unlocks. The badge page shows earned, purchased, locked, and selected entries, and lets the player choose the one public badge shown by Appreciation.

A qualifying streak consists of seven consecutive calendar days with a funded appreciation and at least three unique recipients across that block. Each non-overlapping qualifying seven-day block awards one Appreciation point exactly once. Points can currently buy:

- Creative, Adventure, and Community reason pairs, each adding two permanent reasons
- Summer Bloom, Golden Note, and Level Spark particle-and-sound styles
- Warm Welcome, Kind Neighbor, and Community Friend Appreciation-only titles
- Summer Spark, Golden Heart, and Quiet Hero selectable badges

The free Gentle Sparkle celebration remains available without a purchase. Titles do not grant global chat or LuckPerms titles; they are intentionally contained within Appreciation.

When [Hide and Sheep](hideandsheep.md) is available, its reward shop also offers **1 Appreciation Point for 200 sheep points** by default. Staff can change or disable that exchange. It adds spendable points through Appreciation's durable native receipt service without sending a note, completing a streak, changing activity statistics, or granting extra sending allowances. Appreciation must be active and its point provider ready. An exchange retains the original recipient and transaction identity; uncertain results require receipt review rather than a duplicate credit.

## Commands

```text
/appreciate
/thanks
/appreciate received [page]
/appreciate recent [page]
/appreciate favorites [page]
/appreciate stats [player]
/appreciate badges
/appreciate shop
/appreciate settings
/appreciate help
/appreciate info
```

## Permissions

The opt-in entry permission defaults false:

```text
onembcmi.appreciation.use
```

Supporting player permissions default true. They do not make someone appear in the recipient list or permit a new send without the entry permission:

```text
onembcmi.appreciation.gift.xp
onembcmi.appreciation.gift.money
onembcmi.appreciation.gift.item
onembcmi.appreciation.anonymous
onembcmi.appreciation.claim
onembcmi.appreciation.stats
```

Staff permissions default false:

```text
onembcmi.appreciation.admin
onembcmi.appreciation.admin.menu
onembcmi.appreciation.admin.inspect
onembcmi.appreciation.admin.recovery
onembcmi.appreciation.admin.quota
onembcmi.appreciation.admin.points
onembcmi.appreciation.admin.gifts
onembcmi.appreciation.admin.audit
onembcmi.appreciation.admin.reload
onembcmi.appreciation.admin.debug
```

The admin parent includes every child. Operator status alone does not grant Appreciation administration.

## Placeholders

```text
%onembcmi_appreciation_unclaimed%
%onembcmi_appreciation_received_total%
%onembcmi_appreciation_sent_total%
%onembcmi_appreciation_unique_senders%
%onembcmi_appreciation_unique_recipients%
%onembcmi_appreciation_daily_remaining%
%onembcmi_appreciation_weekly_remaining%
%onembcmi_appreciation_cooldown%
%onembcmi_appreciation_last_sender%
%onembcmi_appreciation_top_reason%
%onembcmi_appreciation_badge%
%onembcmi_appreciation_title%
%onembcmi_appreciation_style%
%onembcmi_appreciation_points%
%onembcmi_appreciation_points_lifetime%
%onembcmi_appreciation_streak%
```

These placeholders return `loading` while the durable repository is not ready. They never expose the real sender of an anonymous appreciation.
