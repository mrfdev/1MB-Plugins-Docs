# Commands

## Author and Public Commands

| Command | Context | Permission | Description |
| --- | --- | --- | --- |
| `/bookexport` | Player | `bookexport.export` | Process the held signed book using its signed title. It stages in staged mode and publishes directly in direct mode. |
| `/bookexport export [title]` | Player | `bookexport.export`; a supplied title also needs `bookexport.export.custom-title` | Explicitly follow the configured workflow. A book and quill requires a supplied title. |
| `/bookexport preview [title]` | Player | `bookexport.stage` or `bookexport.export` | Preview staging without writing. Shows a filename candidate, pages, UTF-8 bytes and possible markup warnings. |
| `/bookexport stage [title]` | Player | `bookexport.stage` or `bookexport.export` | Always stage a new draft for review. The receipt offers Copy filename, My drafts and Details. |
| `/bookexport mine [page]` | Player | `bookexport.stage` or `bookexport.export` | List your own managed staged books by server UUID, including superseded copies. |
| `/bookexport revise <staged-file>` | Player | `bookexport.stage` or `bookexport.export` | Stage the held book as a new version of your verified draft. Reuse its original filename base and preserve the previous review. |
| `/bookexport <title>` | Player | `bookexport.export` and `bookexport.export.custom-title` | Legacy shorthand following the configured workflow. Disabled by `strict-commands: true`. |
| `/bookexport info` | Console/player | `bookexport.info` | Show the player-facing introduction, installed version/build, compatibility, current workflow, useful starting commands, and canonical docs link. |
| `/bookexport version` | Console/player | `bookexport.info` | Exact alias for `/bookexport info`. It is reserved and never falls through to the legacy custom-title route. |
| `/bookexport help [command]` | Console/player | `bookexport.help` | Show permitted commands or help for a topic such as `stage`. |
| `/bookexport ? [command]` | Console/player | `bookexport.help` | Alias for `/bookexport help`. |

A custom title on `preview`, `stage` or `export` also requires
`bookexport.export.custom-title`. Supply one for a book and quill. A signed
book can use its existing title. `revise` takes the old filename only, even
when the updated book is unsigned. The revision starts unreviewed and the old
draft becomes superseded. Only the new draft remains eligible for publication.

Use the explicit route when a title is also a reserved subcommand. For example,
`/bookexport stage info` stages a book with the requested title `info`, while
`/bookexport info` and `/bookexport version` open plugin information.

## File Lists

| Command | Context | Permission | Description |
| --- | --- | --- | --- |
| `/bookexport list [page]` | Console/player | `bookexport.admin.list` | List published text filenames. A bare positive number selects a published-list page. |
| `/bookexport list published [page]` | Console/player | `bookexport.admin.list` | List published filenames. |
| `/bookexport list staged [page]` | Console/player | `bookexport.admin.list.staged` | List staged drafts and their review state. |
| `/bookexport admin inbox [filter] [page]` | Console/player | `bookexport.admin.list.staged` | Filter staged drafts before pagination. For example, `/bexport admin inbox changes 2` opens page two of drafts returned for changes. |
| `/bookexport list archive [page]` | Console/player | `bookexport.admin.list.archive` | List archived published-draft copies. |
| `/bookexport list backups [page]` | Console/player | `bookexport.admin.list.backups` | List backups created before replacements. |
| `/bookexport admin list [published\|staged\|archive\|backups] [page]` | Console/player | Permission matching the selected scope | Administrative form of the same scoped list command. With no scope, it lists published files. |

Pages must be positive integers. A page number above the available range shows
the last page. Player list output has clickable navigation and copyable filenames.
Inbox filters are `all` (default), `unreviewed`, `changes` (staff requested
changes), `approved`, `changed` (file content changed), `legacy`, `blocked` and
`superseded`. The blocked filter reflects draft state and approval policy.
Use publication preview to check collisions and recovery restrictions.
For help on that command, use `/bexport help admin preview`. The shorter
`/bexport help preview` covers the author's held-book preview.

Review opens read-only details. Approve, Changes, Publish and Revise suggest a
command for deliberate submission. Keep the generated `--at` value intact. It
binds the action to the draft version shown. If the file or decision changes,
open the latest review or personal list. A normal staged row suggests `fail`.
An approved restore suggests `replace` only to an authorized publisher.

## Status, Reload, and Diagnostics

| Command | Context | Permission | Description |
| --- | --- | --- | --- |
| `/bookexport admin` | Console/player | `bookexport.admin.status` | Show BookExport version/build, validated workflow, directory health, manifest health, aggregate recovery-journal health, output settings, and the last recorded failure. |
| `/bookexport status` | Console/player | `bookexport.admin.status` | Exact shortcut for `/bookexport admin status`. |
| `/bookexport admin status` | Console/player | `bookexport.admin.status` | Explicit form of `/bookexport admin`. |
| `/bookexport admin validate` | Console/player | `bookexport.admin.reload` | Check the candidate configuration and paths without writing or applying changes. Reload runs final write probes. |
| `/bookexport reload` | Console/player | `bookexport.admin.reload` | Reload and validate `config.yml`. |
| `/bookexport admin reload` | Console/player | `bookexport.admin.reload` | Administrative form of the same safe reload. |
| `/bookexport debug` or `/bookexport debug runtime` | Console/player | `bookexport.admin.debug` | Show version/build, Java, Paper, artifact, workflow, destination health, and the last failure. |
| `/bookexport debug book` | Player | `bookexport.admin.debug` | Inspect main-hand material, signed state, title/author presence, pages, and UTF-16 units without showing book content. |
| `/bookexport debug cmi` | Console/player | `bookexport.admin.debug` | Show detected CMI, CMILib, and PlaceholderAPI versions plus the selected CMI output settings. |
| `/bookexport debug workflow` | Console/player | `bookexport.admin.debug` | Show workflow mode, collision default, scope health/counts, manifest health, and the last failure. |
| `/bookexport debug preview [title]` | Player | `bookexport.admin.debug`; a supplied title also needs `bookexport.export.custom-title` | Preview destination scope, proposed filename, page count, UTF-16 units, and UTF-8 bytes without writing a file. |
| `/bookexport admin debug [runtime\|book\|cmi\|workflow\|preview [title]]` | Same as selected diagnostic | `bookexport.admin.debug`; preview title rule still applies | Administrative form of the debug family. Omitting a detail selects `runtime`. |

A rejected configuration reload leaves the previously validated runtime settings
active. Installing or updating the plugin JAR still requires a clean server
restart; Bukkit `/reload` and hot-reload plugin managers are unsupported.

## Console and Completion Notes

- Author preview, export, stage, revise and held-book diagnostics require a player's
  main-hand item. Personal drafts also require a player.
- Console can use all admin routes except held-book diagnostics and debug preview.
  Use the full UUID printed in console history and recovery lists for `show`.
  In chat, click the shortened ID to copy the full value.
- Dynamic completions use an in-memory snapshot refreshed in the background. After an external edit, allow a few seconds and request completion again. Commands always resolve current files and checksums.
- Staged-filename completion requires both the action permission and
  `bookexport.admin.list.staged`, preventing an action-only sender from enumerating
  private draft names.
- Replacement completion appears only with `bookexport.admin.replace`.
- History detail completion exposes complete record IDs only to senders with
  `bookexport.admin.history`.
- Recovery detail completion exposes complete transaction IDs only to senders with
  `bookexport.admin.recovery`. Ordinary status and workflow diagnostics expose only
  aggregate recovery health, not IDs, actors, filenames, or checksums.
