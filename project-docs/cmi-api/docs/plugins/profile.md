# Profile

Profile is part of [StaffCenter](staffcenter.md). Authorized staff can use it to help a player troubleshoot client compatibility. Use the player's actual server name, including a Bedrock prefix when applicable.

## Online client diagnostics

| Command | What it shows |
| --- | --- |
| `/profile client <player>` | An online player's edition, brand, protocol and connection summary when available |
| `/profile client <player> channels [page]` | Channels advertised by the client |
| `/profile client <player> mods [page]` | Mod identifiers and versions the client reports when supported |
| `/profile client <player> warnings [page]` | Matching compatibility advice |

Channels are communication names. One mod may register several, and others may register none. The list can change after login. An empty or unsupported report leaves the installed mods unknown. A channel or mod name alone cannot establish that someone used a particular feature.

Keep individual results private. Share only the detail needed to resolve a problem and explain what information is collected and why.

## Join history

When enabled, Profile can record a separate entry for each successful join. This can include the player's name and server UUID, join time, edition, protocol, brand, locale, view distance, ping, channels and self-reported mod information. Session tracking can also record later channel changes. A player can therefore have several different reports.

Authorized staff can check the current settings with `/profile client status`. Restrict access to reports, tell players what is collected and keep records only as long as needed.

## Permissions

The Profile module has separate permissions for basic access (`onembcmi.profile.use`), player lookup (`onembcmi.profile.lookup`) and client diagnostics (`onembcmi.profile.client`). Access to details, editing and exports is restricted separately.
