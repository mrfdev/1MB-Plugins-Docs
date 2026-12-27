---
title: "Global Chest Finder Guide"
description: "Search your own privately locked containers where Chest Finder is enabled."
---

Chest Finder is optional. These commands apply only where the feature is enabled and you have access.

Find an item in your own privately locked storage without opening every chest. The private report gives the amount, storage type, existing container name when available, world, coordinates and last check time. Each page totals only the verified matches on that page.

## How Players Use It

- Use Bolt as usual to lock ordinary containers privately. Existing locks are discovered automatically while you are online in the same approved world. You do not need to touch the containers again.
- Open `/chestfinder` for quick searches or type `/chestfinder search diamond`. Leave your cursor empty and close other inventories first.
- Read the exact material count separately from similar materials and custom names. A diamond sword can appear as a similar match for diamond.
- Use the arrows to check another page. Each page covers up to five matching containers in coordinate order. An arrow on an empty partial page lets you keep checking. Close the report to finish. Run the search again if storage changes.

## Commands

| Command | What it does | Example |
| --- | --- | --- |
| `/chestfinder` | Open the personal search menu. | `/chestfinder` |
| `/chestfinder search <query>` | Find a material, ID or part of a custom name. | `/chestfinder search minecraft:diamond` |
| `/chestfinder info` | Learn which storage qualifies. | `/chestfinder info` |
| `/chestfinder help` | Show available commands. | `/chestfinder help` |

## Examples

```text
/chestfinder search diamond
/chestfinder search iron_ingot
/chestfinder search lucky pick
```

## Player FAQ

**What does loaded mean?** The server must already have the container's chunk in memory. Both halves of a double chest must be loaded. Finder never loads chunks. Return to the area normally and give discovery time to check it.

**Why is a chest missing?** Only ordinary chests, double chests, barrels and placed shulker boxes of all colors qualify by default. Shops, hoppers, shared access without ownership, blocked or special storage and unverified locations are excluded. Items inside portable storage are never searched.

**Does an empty page mean I have none?** No. It means this part of your verified, loaded storage had no matches. Changes can take time to reach the index. The displayed time is the last check, and a hopper may have moved items since then.

**How do I include more storage?** Use Bolt's normal private lock workflow, including `/cpersist`, `/lock`, touching the containers and `/cpersist` again where supported. Finder has no lock controls. The report never moves items or teleports you.
