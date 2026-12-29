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

## What the Snapshot Means

The website shows the offers found at capture time. Keep the date, time
zone and stock warning visible. The 29 December 2026 snapshot at 10:28 CET was exported
by build 857 from an isolated copy of the shop records. All 417 offers show
`UNCHECKED` because the export did not open live inventories. That label
says nothing about whether the item has sold out.

Players should use `/shops search <item>` in game for a fresher stock check.
The website search may match an owner name, storefront name, canonical material,
or item name from the captured file.

Only eligible, normal shops that sell items to customers in the configured
marketplace world and WorldGuard region are exported. Admin shops, shops that
only buy items from customers, suspended storefronts, malformed records, and
locations outside `/warp shops` are excluded. `GLOBAL` discovery mode does not
broaden the public website export.

From ShopChest build 857, staff can leave `enable-worldguard-integration: false`.
WorldGuard itself must be running. The command reads the configured region
(default `shops` in world `general`) at capture time without enabling shop
protection. If it cannot verify that boundary, it stops and keeps both
previous files. Check the capture timestamp before reviewing a pair.

The export records whether each listing was `IN_STOCK`, `OUT_OF_STOCK`, or
`UNCHECKED` at capture time. An unloaded chunk is `UNCHECKED`; the export does
not load it just to obtain a more favorable answer.

## Public Data Boundary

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
