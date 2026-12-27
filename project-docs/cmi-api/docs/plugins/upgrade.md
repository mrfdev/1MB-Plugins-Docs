# Upgrade

Upgrade is an admin-only helper for reviewing, simulating, and applying configured LuckPerms group upgrades. It watches player joins, checks the player's current managed group, first-join age, and playtime, then sends permitted admins a clickable suggestion when the player appears ready for the next configured group.

The first enabled default transition is `default` (New) to `1mb_player` (Player). Later ladder steps are included in `groups.yml` but disabled until the owner decides the rules are ready.

## Commands

```text
/_upgrade status
/_upgrade gui
/_upgrade inspect <player>
/_upgrade simulate <player>
/_upgrade path <player>
/_upgrade explain <player> [transition]
/_upgrade <player>
/_upgrade apply <player> [transition]
/_upgrade notify <player>
/_upgrade reload
/_upgrade info
/_upgrade help
/_upgrade debug permissions
/_upgrade debug config
/_upgrade debug all
/_upgrade debug set config <path> <value>
```

There are no command aliases. Normal players should not receive any Upgrade permission, and tab suggestions are hidden from senders without an Upgrade permission. Direct console can run the non-GUI commands.

Examples:

```text
/_upgrade status
/_upgrade gui
/_upgrade inspect Alex
/_upgrade simulate Alex
/_upgrade path Alex
/_upgrade explain Alex new_to_player
/_upgrade Alex
/_upgrade apply Alex new_to_player
/_upgrade notify Alex
/_upgrade reload
/_upgrade debug set config debug.enabled true
/_upgrade debug set config debug.notify-all-joins true
/_upgrade debug set config debug.notify-all-joins false
```

`/_upgrade <player>` applies the first currently eligible transition. `/_upgrade apply <player> <transition>` applies the named transition only after a fresh safety check, so a join-time "New to Player" suggestion cannot accidentally become "Player to Member" after another admin clicks first.

`/_upgrade simulate <player>`, `/_upgrade path <player>`, and `/_upgrade explain <player> [transition]` are read-only. They reuse the same online player snapshot and transition evaluation as apply, but never dispatch LuckPerms, mail, reward, sound, particle, or Discord commands.

`/_upgrade notify <player>` sends the command sender a preview of the join-time clickable suggestion. It is meant for beta testing the chat output and hover data.

`/_upgrade gui` opens the review queue GUI for admins with `onembcmi.upgrade.gui`. It lists online players who currently match an enabled transition. The GUI refreshes current LuckPerms/playtime data when it opens, uses the shared hardened GUI holder/click/drag/debounce handling, and requires `onembcmi.upgrade.apply` before an admin can confirm an upgrade from the menu.

## Join Suggestions

When an online player joins, Upgrade waits `join-check.delay-ticks`, gathers a fresh snapshot, and evaluates the configured transitions in order. If the player matches a transition, admins with `onembcmi.upgrade.notify` receive a message with:

- a clickable `[Upgrade]` button that runs `/_upgrade apply <player> <transition>`
- the real account name from Paper, not a nickname
- the target group display name
- a clickable `[inspect]` button
- hover details with UUID, join date, playtime, primary group, direct parent groups, current managed group, and the matched rule

The console can also receive join suggestions when `join-check.notify-console` is true.

## Default Ladder

Managed groups are configured in `groups.yml`:

```text
default -> 1mb_player -> 1mb_member -> 1mb_boosted -> 1mb_builder -> 1mb_rogue
```

Default display names:

```text
default = New
1mb_player = Player
1mb_member = Member
1mb_boosted = Boosted Member
1mb_builder = Builder
1mb_rogue = Rogue
```

The default enabled New to Player rule is:

```text
joined within 24 hours: 6+ hours playtime
joined within 168 hours: 12+ hours playtime
any join age: 24+ hours playtime
```

The later Player to Member, Member to Boosted Member, Boosted Member to Builder, and Builder to Rogue transitions are present but disabled by default.

## Permissions

```text
onembcmi.upgrade.admin
onembcmi.upgrade.notify
onembcmi.upgrade.gui
onembcmi.upgrade.inspect
onembcmi.upgrade.simulate
onembcmi.upgrade.apply
onembcmi.upgrade.reload
onembcmi.upgrade.debug
onembcmi.upgrade.test
```

All permissions default to `false` in `plugin.yml`, including for operators. Grant them explicitly through LuckPerms.

Suggested grants:

- `onembcmi.upgrade.notify` for admins who should see join-time suggestions.
- `onembcmi.upgrade.gui` for admins who should use the review queue GUI.
- `onembcmi.upgrade.inspect` for admins who may review eligibility.
- `onembcmi.upgrade.simulate` for admins who may use read-only group path and rankup simulation tools.
- `onembcmi.upgrade.apply` only for admins trusted to change LuckPerms parents.
- `onembcmi.upgrade.test` for beta testers who should preview join messages.
- `onembcmi.upgrade.admin` for owner-level staff; it includes all Upgrade permissions.

## Placeholders

```text
%onembcmi_upgrade.enabled%
%onembcmi_upgrade.groups.count%
%onembcmi_upgrade.transitions.count%
%onembcmi_upgrade.runtime.suggestions%
%onembcmi_upgrade.runtime.applied%
%onembcmi_upgrade.last.suggestion%
%onembcmi_upgrade.last.applied%
%onembcmi_upgrade.cache.size%
```
