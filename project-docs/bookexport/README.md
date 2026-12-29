# BookExport

## From book to publication

| Who | First step | Follow-up |
| --- | --- | --- |
| Author | Hold a signed book and run `/bexport preview` | `/bexport stage`, then `/bexport mine`. Give staff the copied filename. |
| Revising author | Hold the updated book and select Revise in `/bexport mine` | Confirm the suggested command and send staff the new filename. |
| Reviewer | `/bexport admin inbox unreviewed` | Read the file, check Review, then suggest Approve or Changes. |
| Publisher | `/bexport admin preview rules.txt fail` | Check the destination, submit Publish, then refresh CMI after success. |

For a book and quill, supply a title such as `/bexport preview Server Rules`. Use `/bexport help stage` for an example. The [command reference](docs/commands.md) lists all actions and the roadmap tracks follow-up work.

## Feature introduction

Use Minecraft's book editor as an in-game content authoring tool. Hold a finished book and run `/bookexport`. On a fresh installation, BookExport writes a staged draft for staff review instead of immediately changing a live CMI text. A publisher can inspect the draft outside Minecraft, verify its content-free manifest in-game, record an approval or changes request, and publish it with an explicit command.

With the default CMI profile, the result starts with `<AutoPage>` and places `<NextPage>` only between Minecraft pages, so CMI page 1 matches Minecraft page 1.

Typical uses include:

- Drafting and publishing CMI CustomText rules, guides, news, help, and event pages
- Reviewing player-authored server copy before it becomes live
- Archiving published revisions and backing up replaced texts
- Archiving written books as readable UTF-8 text
- Converting Minecraft colors into CMI, MiniMessage, ampersand, section-sign, or plain text

## Features

- Supports signed written books and unsigned book-and-quill items in the main hand.
- Uses the signed title automatically or an explicit custom title.
- Provides unambiguous `/bookexport export [title]` and `/bookexport stage [title]` routes for titles that match subcommands.
- Stages normal exports by default on config version 3; explicit `stage` always stages, even in direct mode.
- Creates an atomic `<draft>.bookexport-manifest.properties` sidecar for each managed staged draft.
- Claims a content-free `<draft>.bookexport-creating` marker before exposing a native staged `.txt`, so an interrupted pair creation fails closed instead of being mistaken for a legacy draft.
- Records stable manifest ID, origin, intended and actual filenames, creator/adopter and book-author metadata, UTC creation/adoption time, page/unit/byte counts, and SHA-256 without storing page content.
- Records exact review and publication states, actors, timestamps, checksums, collision mode, final filename, archive, backup, and outcome.
- Provides review, approval, changes-requested, and paginated history commands while keeping approval recommended and publication backward compatible.
- Publishes reviewed drafts with `fail`, `unique`, or backed-up `replace` collision behavior.
- Detects managed drafts changed after staging or approval and blocks unsafe publication until their manifest is reviewed and approved again.
- Attempts an atomic manifest checkpoint immediately after each committed live publication and before archival; a stored pending record blocks repeat publication, and an archival failure retains the draft.
- Plans exact live, archive, and optional backup filenames, then stores a durable content-free transaction before any backup or live mutation.
- Uses a non-blocking cooperative lock for direct and reviewed publication so another BookExport writer cannot mutate the same published destination concurrently.
- Reconciles interrupted transactions by checksum at startup and through read-only recovery list/show commands; it never automatically retries, rolls back, deletes, republishes, finalizes, cleans up, or reloads CMI.
- Preserves page order and page boundaries without reflowing or truncating valid book content.
- Produces correct CMI pagination: controlled `<AutoPage>` first line and `<NextPage>` only between pages.
- Preserves CMI and PlaceholderAPI-looking tokens for CMI to resolve for the eventual viewer.
- Converts validated Minecraft colors and decorations to `vanilla`, `legacy`, `strip`, `cmi`, or `mini` output.
- Uses normalized Unicode-aware filenames with configurable templates, lowercasing, length limits, and collision suffixes.
- Writes complete UTF-8 temporary files before collision-safe moves.
- Lists published, staged, archived, or backup files with chat-safe pagination and clickable controls for players.
- Shows staged review status and safe Review, Approve, Changes, and Publish suggestions without executing a mutating action immediately.
- Validates all workflow paths and configuration during startup and reload.
- Offers player-safe `info` and `help`, plus trusted `admin` and `debug` diagnostics.
- Retains the old `exportbook.*` permission nodes as compatibility aliases.
- Treats compiler warnings as errors and includes unit tests for high-risk conversion and storage logic.

## Requirements and optional integrations

Paper is the only production/plugin API dependency. JUnit and the Paper-aligned Adventure API are used only by the test suite and are not bundled. BookExport does not call the APIs of CMI, CMILib, PlaceholderAPI, Vault, or LuckPerms.

The verification stack uses these optional plugins.

| Plugin | Tested version | Relationship to BookExport |
| --- | --- | --- |
| CMI | 9.8.12.3 | Optional consumer of published CustomText files |
| CMILib | 1.6.1.6 | CMI's dependency, not BookExport's dependency |
| PlaceholderAPI | 2.12.4-DEV-270 | Optional; CMI can resolve preserved tokens at display time |
| LuckPerms | 5.5.98 and 5.5.103 | Optional Bukkit permission provider |
| Vault | 1.7.4 filename, 1.7.3-CMI embedded | Present for the CMI stack only |

Do not add these plugins to BookExport's Gradle dependencies unless BookExport later begins calling their APIs.

## Admin-player quick start

1. Give a trusted staff player the non-replacing master node using their verified server UUID. Use the connected player's actual UUID or a trusted local server record, including for Floodgate players. Stop if the identity is ambiguous.

   ```text
   /lp user <server-uuid> permission set bookexport.admin true
   ```

2. Put a written book or book and quill in the player's main hand.
3. Preview the rendered output without writing a file:

   ```text
   /bookexport preview Server Rules
   ```

4. Stage the book. With the packaged version 3 config, `/bookexport` and `/bookexport export` also stage:

   ```text
   /bookexport stage Server Rules
   ```

5. List the generated draft, then inspect its manifest and verify its current SHA-256:

   ```text
   /bookexport list staged
   /bookexport admin review server_rules.txt
   ```

6. After reviewing the `.txt` content, record approval of its current bytes:

   ```text
   /bookexport admin approve server_rules.txt
   ```

   With the default policy, approval is recommended for unchanged unreviewed or untracked drafts. Use `strict-approval: true` to require it. If a managed draft changes, is marked changes-requested, or has a corrupt manifest, BookExport blocks publication until it is reviewed and approved or repaired.

7. Run `/bookexport admin preview server_rules.txt fail` and check the proposed filename. Click the fresh Publish action. It fills in a command but does not run it. Review the command and press Enter, or type it directly:

   ```text
   /bookexport admin publish server_rules.txt fail
   ```

8. After successful publication, reload CMI and open the published text if CMI is enabled.

   ```text
   /cmi reload
   /cmi ctext server_rules <player>
   ```

BookExport never runs `/cmi reload` automatically.

With the default policy, an unchanged unreviewed or legacy draft remains publishable for compatibility. That publication records the publisher as the implicit approving actor, including the exact published SHA-256. Explicit approval is still the recommended staff workflow because it makes the review boundary and reviewed bytes visible before publication.

The `bookexport.admin` master node does **not** include `bookexport.admin.replace`. Grant the latter separately only to administrators who may replace a live text after BookExport creates a backup.

Only grant export and staging access to trusted authors. Book content is intentionally preserved, so CMI directives, interactive tags, and PlaceholderAPI tokens written into a book may become active when CMI displays the published file.
