# Summer Floaties Permissions

Permissions are declared in `plugin.yml`.

| Permission | Default | Description |
| --- | --- | --- |
| `eventfloaties.use` | `true` | Allows players to scan with `/floatie` and `/floatie check`. |
| `eventfloaties.admin` | `op` | Allows scanning and quiet setup tests, blueprint management, token grants, reload, debug, progress lookup, reset and readiness status. |
| `eventfloaties.recovery` | `op` | Independently grants access to reward health, unresolved operations, inspection, retry, confirmation and finalization. |
| `eventfloaties.bypass-token` | `op` | Allows checking floaties without owning the matching token. |

## Notes

- Regular participants need only `eventfloaties.use`. It defaults to `true`, so no explicit LuckPerms grant is required unless the live permission setup overrides plugin defaults.
- To grant access explicitly in LuckPerms, run `lp group default permission set eventfloaties.use true`.
- Do not grant `eventfloaties.admin`, `eventfloaties.recovery`, or `eventfloaties.bypass-token` to participants.
- `eventfloaties.recovery` can display stored console requests and authorize duplicate-risk replay. Grant it only to trusted operators.
- Give participants normal access to CMI’s `/kits`. Completion unlocks the specific `cmi.kit.<kit>` through LuckPerms. Keep unearned kits and wildcard permissions inaccessible.
- Admins bypass their token requirements and cooldown checks. Normal scans by staff still follow the configured world lists.
- Admin debug checks can run outside the allowed worlds and in disabled worlds.
- Normal players only see approximate progress. Admins see the first missing/wrong spots hint when a build is incomplete.
