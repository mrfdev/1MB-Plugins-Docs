# 1MB-XRayHunter Configuration

## Reload Behavior

- Manual file edits take effect after `/xrayhunter reload` or the next server start.
- `/xrayhunter debug set ...` saves and reloads immediately.
- `/xrayhunter debug whitelist ...` saves and reloads immediately.
- Normal startup/reload config I/O is lightweight and happens during enable/reload work, not continuously during gameplay.

## Normalization Notes

- Deepslate ore variants are tracked separately in the lookup lists.
- Summary output merges deepslate ore variants back into their base ore rows.
- Base blocks such as `stone`, `deepslate`, and `netherrack` help produce ratio context in the tables.
