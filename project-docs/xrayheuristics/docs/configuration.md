# Configuration

Main runtime file: `plugins/1MB-XRayHeuristics/config.yml`

The active heuristic logic reads its live settings from `config.yml`. The plugin also generates `locale.yml`, `weights.yml`, and either `data.json` or MySQL records depending on the storage mode.

## Reload Behavior

- Manual `config.yml` edits require `/xrayer reload` or a full restart unless noted otherwise.
- `/xrayer debug set <key> <value>` saves and reloads only the supported live-edit keys.
- Storage backend changes require a full restart.

## Tools and GUI Keys

| Key | Default | Reload | Notes |
| --- | --- | --- | --- |
| `AddRandomDummyXrayerIfNoXrayerCommandParameters` | `false` | reload or `debug set` | Lets `/xrayer xrayer` create a dummy entry for testing. |
| `UseHeadsInGUI` | `false` | reload or `debug set` | Uses player heads in the vault GUI. Existing viewers may need to reopen the GUI after changing it. |

## Generated Companion Files

| File | Role | Current source behavior |
| --- | --- | --- |
| `locale.yml` | Generated message and GUI text values | Reloaded by `/xrayer reload`. |
| `weights.yml` | Generated per-world weight-card data | Generated and reloaded, but the main runtime suspicion logic reads live weights from `config.yml`. |
| `data.json` | Default JSON persistence file | Used only when `StorageType` is `JSON`. |
