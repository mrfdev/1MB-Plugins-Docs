# VoteTokens

VoteTokens provides a secure GUI for repeatable vote-token trades with tier/layer progression, vote-reward item tools, and non-tool purchases paid with extra vote tokens. It is intended to replace the old CMI ctext `/vote tokens` page with a real menu while leaving VotingPlugin's `/vote` command untouched.

The plugin command is `/votetokens`. If the live server should keep the player habit of `/vote tokens`, remove the old CMI ctext alias and make that CMI alias run `/votetokens`; do not try to register `/vote` from this plugin because VotingPlugin owns that root command.

## Player Flow

- `/votetokens` opens the `Tokens Trade Index` GUI.
- The top book closes the VoteTokens GUI and runs `/vote`, so VotingPlugin can show its normal voting flow.
- The bottom-left player head opens a compact progression preview: your current layer, next payoff and one later goal. **View remaining trades** shows unfinished entries; **All stages** retains the full, paginated progress tree.
- The progress tree uses dye colors: green complete, orange in progress, yellow unlocked, red locked, and gray disabled.
- The book next to the player head sends the vote-item information link: `https://omgboards.com/vote`.
- The tools button opens a single-input tools page for upgrading eligible vote reward items and repairing their vanilla enchant lore.
- The separate `Other Upgrades` button opens extra-token purchases that do not modify a vote reward item. By default, its Jobs option grants the next unmet stage, `jobs.max.6` and then `jobs.max.12`; an existing effective Jobs limit skips any stage already satisfied.
- Every VoteTokens page uses the standard footer contract described below.
- Tier/layer pages preview configured rewards even when locked.
- Locked trades explain what is missing; unlocked trades open a confirmation page.
- Confirmation rechecks permission, exact token count, unlocked layer, configured reward, and one empty inventory slot after the tokens are removed.

Progress is completion-based, not one-time reward based. A player may trade the same unlocked item again later, but the first successful trade is what marks that item complete for unlocking the next layer.

### GUI Footer

Every VoteTokens inventory is a 54-slot menu. Its right-side footer follows the same navigation contract as the other 1MB Library Feature Plugins:

| Slot | Control | Behavior |
| --- | --- | --- |
| `48` | Previous Page Arrow | Opens the previous page when one exists. |
| `49` | Page indicator | Shows the current page and keeps pagination centered. |
| `50` | Next Page Arrow | Opens the next page when one exists. |
| `51` | Context control | Shows `Other Upgrades` on the index when available; nested pages use an Arrow to return to their VoteTokens parent or index. |
| `52` | `Back to /menu` Nether Star | Uses the shared glowing menu button. It closes VoteTokens and dispatches `/menu` when `1MB-CMIAPI-Menu` is enabled. If that feature is unavailable, VoteTokens remains open and reports the problem. |
| `53` | `Close` Barrier | Always closes the inventory. It never performs Back navigation. |

The preview uses actual enabled tiers, layers, distinct completed entries and configured reward names. Empty or unfinished layers explain that they cannot be finished yet; disabled future layers never promise that more purchases will open them. Opening a preview cannot spend tokens, complete trades, or grant rewards. Saved progress reads for the new preview run off the server thread. Closed, replaced, reloaded and inaccessible views cannot reopen from an old load. See [Progression previews](../progression-previews.md).

## Tier Rules

Default reward tree:

- Tier 1 has layer 1.
- Tier 2 has layers 1 and 2.
- Tier 3 has layers 1, 2, and 3, but defaults to disabled as work in progress.
- Tier 3 can be opened gradually: enable `tiers.3.enabled`, keep `tiers.3.layers.1.enabled` true, enable only the specific ready items, and leave layer 2/layer 3 disabled until their rewards exist.
- Every enabled layer has six items, one for each default token type.
- Tier 1 layer 1 is always unlocked.
- Completing every enabled item in a layer unlocks the next enabled layer in that tier.
- Completing every enabled layer in a tier unlocks the next enabled tier.
- Progress totals count only enabled tiers and enabled layers; disabled work-in-progress layers are visible as disabled entries but do not inflate completed layer totals.
- When enabled content is complete, the compact path preserves the completed stage and marks a disabled future layer unavailable. Legacy aggregate placeholders and the full-tree summary retain their established frontier wording.

The tree is stored in `plugins/1MB-CMIAPI/VoteTokens/rewards.yml`, so future tiers or extra layers can be added without code changes.

## Player FAQ

### How do I unlock the next layer or tier?

Complete every enabled reward item in your current layer. Complete all enabled layers in a tier to unlock the next enabled tier. `/votetokens progress` gives a short chat preview. `/votetokens path` opens the visual path with **View remaining trades**, **Preview next rewards**, and **All stages**. `/votetokens path chat` is the chat alternative.

### Can I buy an unlocked reward more than once?

Yes. These trades are repeatable. The first successful purchase marks that entry complete for progression; later purchases still cost tokens and give another reward without adding unlock progress. Reward tooltips and confirmation pages explain which kind of purchase you are reviewing.

### Why is a trade blocked even though I have tokens?

Check the required token type and amount, layer access, enabled state, and inventory space. Rewards require room after the cost is removed. If AutoSell protection asks you to switch it off, do that before confirming again.

### What are extra tokens used for?

Use `/votetokens tools` for eligible vote-item improvements and `/votetokens upgrades` for separate purchases such as Jobs slots. The preview shows the exact cost and current requirements.

### Why is my vote item rejected by the tools page?

Tools need an eligible, certified vote reward item. A matching name or appearance is not enough. If an older legitimate reward is not recognized, ask staff to inspect it.

## Commands

```text
/votetokens
/votetokens tools
/votetokens upgrades
/votetokens progress [player]
/votetokens path [chat]
/votetokens tier <tier> [layer]
/votetokens admin inspect <player|uuid>
/votetokens admin grant <player|uuid> <tier> <layer> <item> [count] [note]
/votetokens admin revoke <player|uuid> <tier> <layer> <item> [note]
/votetokens admin setcount <player|uuid> <tier> <layer> <item> <count> [note]
/votetokens admin import oldvotes [preview|apply] [file]
/votetokens admin inspectheld
/votetokens admin create <tier> <layer> <item> <name> [unbreakable|breakable] [enable|draft] [type <token>]
/votetokens admin capture token <id>
/votetokens admin capture extra-token <id>
/votetokens admin capture reward <tier> <layer> <item>
/votetokens admin stamp reward <tier> <layer> <item> [confirm]
/votetokens admin certify [player|uuid] [tier] [layer] [item] [confirm]
/votetokens admin response [player]
/votetokens admin reload
/votetokens debug capture token <id>
/votetokens debug capture extra-token <id>
/votetokens debug create <tier> <layer> <item> <name> [unbreakable|breakable] [enable|draft]
/votetokens debug stamp reward <tier> <layer> <item> [confirm]
/votetokens debug certify [player|uuid] [tier] [layer] [item] [confirm]
/votetokens debug set token-<id>
/votetokens debug set extra-token-<id>
/votetokens debug all
/votetokens debug transactions [page]
/votetokens debug transaction <uuid>
```

VoteTokens registers no command aliases; `/votetokens` is the only direct plugin command.

Player-facing VoteTokens chat responses use the shared feature-prefix system with visible prefix name `Vote`, so normal success/error lines render as the Vote feature instead of the generic `1MB Library` library prefix. The symbol comes from `plugins/1MB-CMIAPI/CMIAPILIB/config.yml` under `locale.prefix-unicodes.votetokens`.

## Other Upgrades Page

`Other Upgrades` is a separate index button and can also be opened with `/votetokens upgrades`. It has no mutable item slot and never treats a player unlock as a tool transformation.

With the default configuration, the Jobs upgrade is sequential:

1. A player below the first stage can spend one configured extra-token cost to receive `jobs.max.6`.
2. Once the 6-job stage is owned, the same player can spend the cost again to receive `jobs.max.12`.
3. At 12 jobs or an unlimited Jobs maximum, the option is complete and cannot be purchased again.

VoteTokens checks both Jobs' effective maximum and its own completed-purchase entitlement. An existing effective 6-job limit therefore qualifies for the 12-job stage. The local entitlement prevents a previously paid stage from being charged again if an external permission later drifts; a completed final entitlement whose Jobs permission is missing is shown as needing staff review.

After a verified purchase, the highest completed stage is stored in the player's VoteTokens data file. With the defaults this is `upgrades.jobs-max: 6` or `upgrades.jobs-max: 12`; configured replacement targets are stored the same way. The configured stages must be positive and strictly increasing, and the final stage cannot exceed 1,000; an invalid configuration makes the Jobs entry unavailable without consuming tokens.

Each confirmation rechecks Jobs, LuckPerms, the current stage, every enabled captured extra-token definition, and the exact inventory cost. The grant is UUID-targeted through LuckPerms, and VoteTokens then forces a fresh Jobs maximum calculation instead of treating command acceptance as proof. The lower `jobs.max.6` node may remain after `jobs.max.12` is granted because Jobs uses the highest matching maximum.

The cost inventory and target permission are stored in the shared durable transaction journal before tokens are removed. VoteTokens gives LuckPerms a short bounded window to update, then verifies Jobs. A delivered transaction interrupted by a disconnect or restart resumes verification when the player joins. A delivery, verification, progress-save, or cleanup failure leaves an unresolved transaction and payload for `/votetokens debug transactions`; it does not charge a second time or claim success.

## Tools Page

The tools page is opened from the index GUI. Players place one eligible vote reward item in the left input slot, then choose an upgrade on the right.

Tools:

- Enchant Upgrades opens a second tools view with Mending I, Unbreaking X, Efficiency VI, Protection VI, and Sharpness VI. Each enchant is applied through the CMILib item API with a Bukkit fallback, then verified on the GUI input item before extra tokens are consumed. Unbreaking X is step 1 of the Unbreakable path. Once the real enchant reaches level 10, its button becomes an unavailable gray `Already Unbreaking X` item and the main Tools page unlocks Make Unbreakable. When the input item's real Unbreakable flag is already true, the Unbreaking X button instead explains that the enchant would provide no durability benefit. Protection VI normally remains armor-only, with one narrow exception: a certified VoteTokens Elytra that already has Protection V can advance to Protection VI. The upgrade rewrites the matching custom `Protection V` lore line to `Protection VI` while preserving its style.
- Sync Enchant Lore is a free repair action that reads the item's real Bukkit/Paper enchant levels and corrects existing lore lines that exactly name those vanilla `minecraft:` enchants. It adds a missing level to a line such as `Mending`, corrects stale levels such as `Unbreaking III` when the real enchant is Unbreaking IV, preserves the line's visible style, and does not change the real enchantments. Unknown or custom lore such as `Sage II`, `Banana 5`, or other plugin augments is left unchanged. The action does not insert missing lore lines or remove lore for absent enchants.
- Netherite Upgrade converts only configured VoteTokens reward trade ids to their approved netherite material. It preserves the title, lore, enchants, persistent data from VoteTokens and other plugins, soulbind data, and other item metadata. The converted item is re-certified and its exact VoteTokens reward identity is verified before the upgrade is accepted, so later tools and Sync Enchant Lore continue to recognize it.
- Shield Presets opens a dedicated tools view with nine built-in banner designs. The third row uses rare-pattern combinations intended to be difficult or expensive to reproduce in normal survival play. A preset only applies to a certified VoteTokens reward shield, preserves the shield's name/lore/markers, hides the raw banner-pattern tooltip, adds a `Forged design` lore line, and consumes the normal extra-token tools cost.
- Make Unbreakable is step 2 and requires the item's real Unbreaking enchant to be level 10 or higher. Below level 10, its GUI button becomes an unavailable gray `Requires Unbreaking X` item and stale/direct attempts are rejected before token-cost checks. Once eligible, it uses CMILib's item API directly on the GUI input item and writes the visible `Forged to Unbreakable` lore line.
- Make Unbreakable also rejects items that do not use durability and items whose real Unbreakable flag is already true before any extra vote tokens are checked or consumed. Existing items upgraded directly under the earlier rule remain Unbreakable; no retroactive cost or downgrade is applied.
- Add Soulbind writes the ItemSoulBind owner tag directly as `itemsoulbind:soulbinduuid` with the player's UUID string; no ItemSoulBind command is dispatched. Issued Halloween Virus items are refused before tokens are spent, even if they also carry VoteTokens reward identity. Existing bindings are preserved.
- The Tool Cost chest uses colored lore for each extra token type and can be clicked to open a read-only preview of the captured extra vote tokens. If an item is already in the tools input slot, the plugin returns it to the player before opening that preview.

## Enabled Vote Item Upgrade Matrix

This matrix was verified against the 19 enabled captured rewards and the same eligibility rules used by the tools GUI. `After Unbreaking X` means Make Unbreakable is locked until the real enchant reaches level 10; reaching Unbreaking X and then applying Unbreakable are two separately paid actions. `Unavailable: already Unbreakable` means neither durability tool can be selected for that reward. Only the additional upgrades shown in the last column are supported for that reward.

Every equipment reward below already has Mending I or Mending II, so none of the current rewards need the Mending I tool. Sync Enchant Lore is a free maintenance action for the 16 enchanted equipment rewards. It updates matching vanilla-enchant lore only and leaves custom augment lore unchanged.

### Tier 1, Layer 1

| Reward | Base item | Unbreaking X | Make Unbreakable | Soulbind | Additional paid upgrades |
| --- | --- | --- | --- | --- | --- |
| `t1_l1_i1` Hero Diamond Elytra | Elytra | Available, from V | After Unbreaking X | Available | Protection V -> VI |
| `t1_l1_i2` Hero Emerald Sword | Diamond sword | Available, from V | After Unbreaking X | Available | Sharpness V -> VI; Netherite sword |
| `t1_l1_i3` Hero Iron Pickaxe | Iron pickaxe | Available, from V | After Unbreaking X | Available | Efficiency V -> VI; Netherite pickaxe |
| `t1_l1_i4` Hero Gold Bow | Bow | Available, from V | After Unbreaking X | Available | None |
| `t1_l1_i5` Hero Quartz Chestplate | Chainmail chestplate | Available, from V | After Unbreaking X | Available | Protection V -> VI; Netherite chestplate |
| `t1_l1_i6` Hero Netherite Leggings | Netherite leggings | Available, from V | After Unbreaking X | Available | Protection VI |

### Tier 2, Layer 1

| Reward | Base item | Unbreaking X | Make Unbreakable | Soulbind | Additional paid upgrades |
| --- | --- | --- | --- | --- | --- |
| `t2_l1_i1` Elite Diamond Resources | Light blue shulker box | No durability | No durability benefit | Available | None |
| `t2_l1_i2` Elite Emerald Axe | Golden axe | Unavailable: already Unbreakable | Already Unbreakable | Available | Sharpness VI; Netherite axe |
| `t2_l1_i3` Elite Iron Shovel | Iron shovel | Unavailable: already Unbreakable | Already Unbreakable | Available | Netherite shovel; Efficiency VI already included |
| `t2_l1_i4` Elite Gold Rod | Fishing rod | Available, from V | After Unbreaking X | Available | None |
| `t2_l1_i5` Elite Quartz Boots | Chainmail boots | Available, from V | After Unbreaking X | Available | Protection VI; Netherite boots |
| `t2_l1_i6` Elite Netherite Exp | Dragon breath | Blocked | Blocked | Blocked | No VoteTokens tools |

### Tier 2, Layer 2

| Reward | Base item | Unbreaking X | Make Unbreakable | Soulbind | Additional paid upgrades |
| --- | --- | --- | --- | --- | --- |
| `t2_l2_i1` Elite Conduit Box | Light blue shulker box | No durability | No durability benefit | Available | None |
| `t2_l2_i2` Elite Emerald Spear | Trident | Available, from V | After Unbreaking X | Available | None |
| `t2_l2_i3` Elite Iron Pickaxe | Diamond pickaxe | Unavailable: already Unbreakable | Already Unbreakable | Available | Efficiency V -> VI; Netherite pickaxe |
| `t2_l2_i4` Elite Gold Shears | Shears | Available, from V | After Unbreaking X | Available | Efficiency VI |
| `t2_l2_i5` Elite Quartz Helmet | Turtle helmet | Available, from V | After Unbreaking X | Available | Protection IV -> VI |
| `t2_l2_i6` Elite Netherite Hoe | Netherite hoe | Available, from V | After Unbreaking X | Available | Efficiency VI already included |

### Tier 3, Layer 1

| Reward | Base item | Unbreaking X | Make Unbreakable | Soulbind | Additional paid upgrades |
| --- | --- | --- | --- | --- | --- |
| `t3_l1_i1` Ancient Diamond Shield | Shield | Available, from IV | After Unbreaking X | Available | Nine shield presets |

The enabled shield presets are Cerulean Crest, Vote Star, Emerald Grove, Nether Sigil, Ocean Tide, Royal Bloom, Dragon Relic, Trial Gale, and Ancient Omen. The other Tier 3 reward slots are disabled and are intentionally absent from this matrix.

Unbreaking X and Make Unbreakable form a required two-step path for breakable equipment below level 10. Unbreaking X slows durability loss but the item can still break; after that paid upgrade, Make Unbreakable becomes available and stops normal durability loss. With the default configuration, each step costs 64 of each of the six captured extra-token types, so completing both steps costs 128 of each type. Once an item's real Unbreakable flag is true, both actions are disabled before token-cost checks.

Some reward materials are intentionally blocked from the tools GUI even when they are valid VoteTokens rewards. The default block list includes `DRAGON_BREATH`, because the Dragon Breath EXP reward is not equipment and must not become unbreakable, soulbound, enchanted, shield-designed, or netherite-upgraded.

The enchant menu intentionally does not offer Fortune or Looting upgrades. The configured vote rewards already exceed vanilla levels for those enchants, and pushing them higher is not a safe economy default.

Eligibility is intentionally strict. Hidden VoteTokens reward markers are trusted first. Exact captured reward items are accepted. If `tools.allow-relaxed-vote-item-match` is true, the plugin can also recognize upgraded or enchanted legacy vote rewards when the display name and at least one captured lore line still match a captured reward item. This is meant to handle normal use such as adding enchants or upgrading diamond gear to netherite without accepting arbitrary renamed items.

Legacy items without the hidden marker can be auto-certified only when all of these are true:

- the relaxed identity check matches a captured reward item
- the player's VoteTokens progress says they received that exact reward at least once
- `tools.auto-certify-legacy-rewards` is true

Auto-certification writes the hidden marker, logs to `logs/legacy-certifications.log`, and then continues the selected tool upgrade. If the item cannot be recognized safely, the GUI tells the player to open a support ticket on `/discord`.

Staff can review old/customized items manually:

```text
/votetokens admin inspectheld
/votetokens admin certify
/votetokens admin certify Alex
/votetokens admin certify Alex 2 1 3
```

`inspectheld` explains whether the held item is a normal vote token, an extra token, a hidden-marker reward, an exact captured reward, or a relaxed legacy reward match. `certify` with no player checks the staff member's own held item and auto-detects the captured reward. `certify <player>` checks that online player's held item and auto-detects the captured reward, so staff do not have to remember the tier/layer/item order. The explicit tier/layer/item form remains available for reviewed support tickets. Without `confirm`, certification requires both player-history support and a captured reward match. `confirm` is reserved for reviewed support-ticket cases and is logged.

The tools cost is paid with the captured `extra-tokens` definitions in `tokens.yml`, not the normal tier trade tokens. With the default settings, all six extra token types must be captured and the player must have 64 of each in their inventory for each paid action. Sync Enchant Lore is a maintenance action and does not consume extra vote tokens. Prerequisite failures and redundant Unbreakable or Unbreaking X attempts are rejected before the player's token inventory is checked.

While a player has a reward item in the tools input slot, VoteTokens writes a durable safety copy to `plugins/1MB-CMIAPI/VoteTokens/escrow/<uuid>.yml`. Each update is serialized and validated first, flushed to a uniquely named temporary file, and atomically replaces the primary record only after the write succeeds. A failed update therefore leaves the previous safety record readable. Existing escrow files from older VoteTokens builds use the same envelope and load without migration.

The record is updated after successful tool changes and cleared only after the item is safely returned to the player's inventory. If clearing fails after an inventory return, VoteTokens immediately removes the returned item again; if that rollback also fails, it writes a severe log and audit entry identifying a possible duplicate for staff review. If the server restarts or the player disconnects while the item is in the GUI, the plugin tries to return it on join or when the player opens the tools menu. A full inventory or matching item leaves the primary escrow record untouched.

Malformed YAML, a mismatched UUID, a missing item, or item data that Paper cannot decode is never treated as an empty escrow. VoteTokens moves the unreadable file to `plugins/1MB-CMIAPI/VoteTokens/escrow/quarantine/<uuid>-<timestamp>.yml`, logs and audits the exact path and reason, and blocks that recovery attempt without deleting the evidence. Quarantined records require staff inspection.

Default netherite upgrade allow-list:

| Reward id | Reward slot | Current material | Converts to |
| --- | --- | --- | --- |
| `t1_l1_i2` | Tier 1, Layer 1, Item 2 / emerald slot | `DIAMOND_SWORD` | `NETHERITE_SWORD` |
| `t1_l1_i3` | Tier 1, Layer 1, Item 3 / iron slot | `IRON_PICKAXE` | `NETHERITE_PICKAXE` |
| `t1_l1_i5` | Tier 1, Layer 1, Item 5 / quartz slot | `CHAINMAIL_CHESTPLATE` | `NETHERITE_CHESTPLATE` |
| `t2_l1_i2` | Tier 2, Layer 1, Item 2 / emerald slot | `GOLDEN_AXE` | `NETHERITE_AXE` |
| `t2_l1_i3` | Tier 2, Layer 1, Item 3 / iron slot | `IRON_SHOVEL` | `NETHERITE_SHOVEL` |
| `t2_l1_i5` | Tier 2, Layer 1, Item 5 / quartz slot | `CHAINMAIL_BOOTS` | `NETHERITE_BOOTS` |
| `t2_l2_i3` | Tier 2, Layer 2, Item 3 / iron slot | `DIAMOND_PICKAXE` | `NETHERITE_PICKAXE` |

Future tools TODO, not implemented yet:

- Review whether the certified VoteTokens `TURTLE_HELMET` reward should gain a netherite conversion. It remains unchanged for now because converting it would replace the turtle-shell material and its special behavior.

```yml
tools:
  netherite-upgrades:
    enabled: true
    entries:
      t1_l1_i2:
        from: DIAMOND_SWORD
        to: NETHERITE_SWORD
      t1_l1_i3:
        from: IRON_PICKAXE
        to: NETHERITE_PICKAXE
      t1_l1_i5:
        from: CHAINMAIL_CHESTPLATE
        to: NETHERITE_CHESTPLATE
      t2_l1_i2:
        from: GOLDEN_AXE
        to: NETHERITE_AXE
      t2_l1_i3:
        from: IRON_SHOVEL
        to: NETHERITE_SHOVEL
      t2_l1_i5:
        from: CHAINMAIL_BOOTS
        to: NETHERITE_BOOTS
      t2_l2_i3:
        from: DIAMOND_PICKAXE
        to: NETHERITE_PICKAXE
```

## Permissions

```text
onembcmi.votetokens.use
onembcmi.votetokens.trade
onembcmi.votetokens.progress
onembcmi.votetokens.tools
onembcmi.votetokens.admin
onembcmi.votetokens.admin.reload
onembcmi.votetokens.admin.inspect
onembcmi.votetokens.admin.migrate
onembcmi.votetokens.admin.import
onembcmi.votetokens.admin.create
onembcmi.votetokens.admin.capture
onembcmi.votetokens.admin.certify
onembcmi.votetokens.admin.response
```

Players get `use`, `trade`, `progress`, and `tools` by default. The Other Upgrades purchase flow uses the existing `trade` permission. Staff tools are op-only by default and should be assigned to designated admins through the permission plugin.

## Placeholders

```text
%onembcmi_votetokens.current_tier%
%onembcmi_votetokens.current_layer%
%onembcmi_votetokens.completed_items%
%onembcmi_votetokens.total_items%
%onembcmi_votetokens.completed_layers%
%onembcmi_votetokens.total_layers%
%onembcmi_votetokens.progress_percent%
%onembcmi_votetokens.next_unlock%
%onembcmi_votetokens.tokens_required%
%onembcmi_votetokens.token.diamond.count%
%onembcmi_votetokens.extra_token.lapis.count%
```

Token count placeholders return empty for offline players because inventory contents are only available while the player is online.

## Fair Alternatives For Players Who Cannot Vote

These are policy ideas, not automatic enforcement:

1. Let voters sell duplicate vote rewards in player shops.
2. Add occasional event rewards that grant one specific vote token type.
3. Add a slow weekly staff-run token exchange for players with regional voting blocks.
4. Let players trade large amounts of common event currency for one vote token.
5. Add community milestone giveaways when the server reaches a public vote goal.
6. Let players earn non-repeatable catch-up credits through staff-approved support tickets.
7. Add rare crate rewards that give a random vote token, not direct tier completion.
8. Add seasonal quests that grant a capped number of vote tokens.
9. Let players trade duplicate vote rewards back into tokens at a loss.
10. Allow trusted market stalls so collectors can buy rewards from voters.
11. Give one starter token set to brand-new players during a server anniversary.
12. Add Discord/community contests that reward token bundles.
13. Let players exchange old retired vote collectibles for matching migration progress after review.
14. Use server-wide raffle entries where vote tokens are one possible prize among many.
15. Keep direct staff grants limited to reviewed history so the GUI economy remains predictable.
