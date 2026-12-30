---
title: "Marketplace Snapshot Export"
description: "Public-safe marketplace snapshot export for ShopChest."
---

ShopChest can produce a reviewable website snapshot of the player marketplace:

```text
/shops admin export marketplace
```

The command requires `shopchest.admin.export`. It inspects the current public
catalogue without force-loading chunks, writes both JSON and CSV under
`plugins/ShopChest/exports/marketplace/`, and reports the resulting files to the sender.
Generating an export never publishes it. Staff must review the files and copy
the approved snapshot into the documentation source before deploying the
website.

If a profile changes during capture, ShopChest cancels the export. Wait
for the catalogue refresh and repeat the command. Confirm the new capture
time on both files before reviewing them. Check for later moderation
changes before publication.

## What the Snapshot Means

The website shows the offers found at capture time. Keep the date, time
zone and stock warning visible. A read-only capture shows `UNCHECKED`
for every listing because it does not inspect shop inventories. That label
says nothing about whether the item has sold out.

Players should use `/shops search <item>` in game for a fresher stock check.
The website search may match an owner name, storefront name, canonical material,
or item name from the captured file.

Only eligible, normal shops that sell items to customers in the configured
marketplace world and WorldGuard region are exported. Admin shops, shops that
only buy items from customers, suspended storefronts, malformed records, and
locations outside `/warp shops` are excluded. `GLOBAL` discovery mode does not
broaden the public website export.

Staff can leave `enable-worldguard-integration: false`. WorldGuard itself
must be running. ShopChest reads the configured region at capture time,
even with shop protection disabled. A missing world or region keeps both
previous files intact. Check the capture timestamp before reviewing them.
A verified region can still have no eligible offers. ShopChest checks
candidate locations again after the last batch. If a location no longer
belongs to that region, or the check runs past its time budget, both prior
files stay in place. Retry when the region is stable and the server is quiet.

The export records whether each listing was `IN_STOCK`, `OUT_OF_STOCK`, or
`UNCHECKED` at capture time. An unloaded chunk is `UNCHECKED`; the export does
not load it just to obtain a more favorable answer.

## Public Data Boundary

The optional `variantSummary` uses up to three vanilla enchantment or effect
labels with numeric levels and potion durations, plus an overflow count.
It never reads lore, PDC, nested items or a custom potion name. Validate both
files together with the site importer before reviewing a replacement.

The JSON and CSV contain only the website allowlist:

- captured time, display timezone, ShopChest source version, banner, and
  marketplace label;
- aggregate candidate, published, availability, unavailable, and invalid-row
  counts;
- owner name, optional storefront name, and optional player-written directions;
- canonical material, visible item name, and an optional variant summary;
- configured bundle amount, customer price, and calculated unit price;
- availability at capture and a public location label.

Owner UUIDs, shop IDs, database row numbers, exact coordinates, inventory
contents, balances, token data, moderation state, and private database fields
are not exported. The JSON encoder escapes text for safe embedding, and the CSV
neutralizes spreadsheet formula prefixes.

The artifact schema is currently version `2`, recorded as `schemaVersion` in
JSON and `schema_version` in CSV. The CSV repeats the same aggregate counts on
each listing row; an empty export contains one metadata-only row so
its capture details and zero-listing outcome are still reviewable.

## Reference Links

- [Staff overview](/staff-reference/custom-server-plugins/shopchest/)
- [Player guide](/player-guides/custom-server-plugins/shopchest/)
