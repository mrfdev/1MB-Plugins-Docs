# BookExport Troubleshooting

## Startup and installation

### Paper reports a newer Java class version

BookExport is compiled for Java 25. Check `java -version` for the exact process or
service that launches Paper, not only the shell used to administer the server. Run
Paper 26.4.1 with Java 25 or newer.

### BookExport does not load on an older server

The descriptor declares `api-version: 26.4.1`, and the code compiles against
`io.papermc.paper:paper-api:26.4.1.build.91-beta`. Older Paper, Minecraft, Spigot,
and Java releases are unsupported. Use the verified Paper 26.4.1 BETA build 91
or the tested compatibility build 90. Review and test newer builds before adoption.

### Commands say BookExport is starting, busy or reconfigured

Paper readiness can precede BookExport's enabled message. Wait for the plugin to
finish validating its directories. A busy response rejects the request before
execution. A configuration-change response means a queued request was discarded.
When a reply is missing after disconnect or shutdown, inspect the draft, publication
history and recovery records first. Repeating an already completed action can
create a second file. Tab suggestions can briefly lag external file edits.

### Paper discovers BookExport twice

Stop Paper and leave exactly one BookExport main JAR in `plugins/`. Do not install
the source or Javadoc JAR, and do not keep build 026 beside an older plugin JAR.
Restart cleanly; do not use `/reload` or a hot-reload plugin.

### BookExport disables itself because configuration is invalid

Read the first BookExport configuration error in the server log. Common causes are:

- invalid YAML;
- a negative or fractional limit, an unsupported language, an unknown message key
  or a non-boolean value for a strict policy;
- `config-version` below 1 or above 3;
- a version 3 `workflow-mode` other than `staged` or `direct`;
- `publish-collision-mode` other than `fail`, `unique`, `replace-with-backup`, or
  its accepted `replace` alias;
- a relative path escaping `plugins/BookExport/`;
- a server-root-relative path escaping the server root;
- a symbolic-link workflow root or relative path component;
- an unwritable or non-directory path; or
- workflow directories that are equal, nested, or otherwise overlapping.

Correct the file and start Paper again. BookExport fails startup rather than using
partially validated paths.

### A configuration reload is rejected

The previous validated runtime settings remain active. Read the server log and the
recorded last failure from `/bookexport debug runtime` or workflow diagnostics,
correct `config.yml`, and run `/bookexport admin validate`. This checks the
candidate without changing files or active settings. If it passes, run
`/bookexport admin reload` for the final write probes. Reload leaves existing
files and CMI unchanged.

### This upgraded installation still publishes directly

An existing positive configuration version below 3 intentionally enters direct
compatibility mode and is not rewritten. Follow the
[version 2 migration procedure](configuration.md#migrating-a-version-2-configuration)
to opt into staged-by-default exports.

Use `/bookexport stage` to submit a draft in either mode. To prevent a role
from writing directly, grant `bookexport.stage` and check for inherited
`bookexport.export` or legacy grants. Enable `strict-commands` to reject
unknown command words that might otherwise become export titles.

## Book and export problems

### BookExport says to hold a supported book

Put a written book or book and quill in the player's main hand. Books in the off
hand, another inventory slot, or another material are not read. The player-only
preview and book diagnostics also require that main-hand item.

### The held book has no pages

Add at least one page before exporting. BookExport rejects an empty page list
instead of creating a meaningless file.

### A book and quill will not export without a title

Try `/bexport preview My Guide` followed by `/bexport stage My Guide`.
You need `bookexport.stage` or `bookexport.export`, plus
`bookexport.export.custom-title`. Without custom-title access, hold a signed
book and use `/bexport stage`. A revision uses its existing draft name.

### A signed book exports with the wrong name

Check `filename-format`, `lowercase-filenames`, and the custom title supplied to the
command. Use `/bexport preview` to check staging. Staff can check the normal
export destination with `/bookexport debug preview [title]`. Filename
replacement is single-pass and then normalized for filesystem safety; unsafe
characters can be removed. If the template produces no safe characters, export is
rejected.

### The filename gained `_1` or a later suffix

A case-insensitive equivalent already exists. Draft and direct writes always choose
a unique name. Publication in `unique` mode does the same. Use the list and review
commands to identify the actual filename; do not assume case differences create
separate CMI names.

### A save is blocked by a cooldown or limit

Wait for the number of seconds shown before saving again. Preview is free.
For a size error, check the rendered UTF-8 bytes in preview. Headers, color
codes and page separators add bytes. For a shared limit, staff should inspect
all four text directories and [configured limits](configuration.md#cooldown-and-space-limits).
Publishing also needs room for an additional copy. Preserve backups, revision
links and audit records before any planned maintenance.

### Text formatting looks different from the book

Confirm `color-code-handling` with `/bookexport debug cmi` and review the selected
profile in [Configuration](configuration.md#color-and-page-output). BookExport
serializes visible text, colors, decorations, newlines, blank lines, Unicode, and
page order. A plain `.txt` file cannot preserve hover, click, insertion, selector,
or other interactive component behavior. The `mini` conversion is not a full
component-aware MiniMessage renderer.

BookExport does not reflow or truncate valid source pages. Minecraft's visible page
capacity depends on glyph widths, formatting, wrapping, and line breaks, so there is
no reliable fixed visible character count per page.

## Staging and review

### The command reports a staged file, but no CMI text appears

Staging does not change the published directory. List the draft, inspect its `.txt`
content outside the game, run `/bookexport admin review <file>`, approve the exact
bytes when appropriate, and publish with `/bookexport admin publish <file> fail`.
Then run `/cmi reload`.

### A draft is missing from My drafts

Use the account that staged the book. Ownership follows the server UUID,
including on Bedrock. A matching name or signed author field is insufficient.
Published drafts leave the list. Direct exports, adopted legacy files, staff
restores and ambiguous or broken associations are excluded. Give staff the
exact filename or the ID copied from **Details**. Check history and recovery
before resubmitting an apparently missing draft.

### The selected draft has changed

Open `/bexport mine` or `/bexport admin review <file>` again. A suggested action
can include `--at` and a version token. Keep the token intact. If the file,
manifest or decision changed, inspect the current draft and use a fresh action.
For a typed decision, BookExport can also check your last review of that filename.

### An unchanged unreviewed or legacy draft publishes without explicit approval

The default policy allows implicit publisher approval. The manifest records
the actor, timestamp, byte count and SHA-256. Set `strict-approval: true`,
validate and reload to require explicit approval for every staged publication.
If two people must participate, separate the approval and publication grants.
Direct exports bypass the staged workflow.

### Publication says the managed draft changed

The current bytes no longer match the checksum defining its review decision. The
draft is retained. Review the `.txt` again, run
`/bookexport admin review <file>`, and then approve the current bytes with
`/bookexport admin approve <file>` or restore the previously reviewed content.

### Publication says another BookExport writer is using the destination

Direct and reviewed publication use an immediate, non-blocking lock on
`.bookexport-publication.lock` in the published directory. Wait for the active
publication in the same installation to finish and retry once. If a second Paper
process or BookExport installation uses the destination, stop the duplicate cleanly
instead of retrying: sharing workflow roots is unsupported because each installation
has a separate recovery journal. A clean process exit releases the operating-system
lock; do not delete or replace the sentinel to bypass an active writer.

The protocol coordinates BookExport processes and external tools that deliberately
honor the sentinel. It cannot prevent an arbitrary editor from ignoring an advisory
lock, so keep non-cooperating writers out of the workflow directories during
publication.

### A staged row says changes requested

A reviewer used `/bookexport admin changes <file>`. Hold the updated book,
open `/bexport mine` and choose **Revise**. Send staff the new filename.
The prior review is retained, and the superseded draft cannot be published.
Staff can inspect links with `/bexport admin revisions <file>`. If the original
file was edited externally, staff must inspect and approve the current bytes
before it can be published.

### A revision was interrupted

Pause edits and preserve both staged files, their manifests, creation markers,
hidden `.bookexport-revision-<previous-draft-uuid>.link` files and the recovery
journal. Check which IDs, bytes and review records exist. A link can already
block the earlier draft while the successor is incomplete. Do not remove
that link to force publication. Resolve conflicting or missing data from a
trusted backup before revising or publishing again.

### The manifest is corrupt or associated with the wrong filename

BookExport fails closed and does not downgrade a managed draft to legacy/untracked
state. Restore the matching `.txt` and
`<draft>.txt.bookexport-manifest.properties` from a trusted backup, then review and
approve the exact current bytes. Do not delete the sidecar merely to bypass its
integrity state.

Manifest files are strict UTF-8 metadata with a 64 KiB maximum. Unknown, duplicate,
malformed, future-schema, and invalid typed fields are rejected. A manifest symbolic
link, mismatched staged filename, or multiple case-insensitive associations is also
rejected.

### A staged draft reports incomplete creation

`<draft>.txt.bookexport-creating` means an operation stopped after reserving a name
but before safely completing the native draft/manifest pair. Do not publish it or
delete only the marker as a bypass. Inspect the staged file and server log. If the
attempt is deliberately abandoned, remove both incomplete files under controlled
maintenance and export the original book again so its author, timestamp, page count,
and checksum provenance are recreated.

### History cannot find an older publication

`/bookexport admin history` is backed by pending sidecars in staging and finalized
sidecars beside archive files. Confirm the archive `.txt` and its matching manifest
sidecar were retained together. BookExport has no automatic retention, but manual or
external cleanup can remove audit history. Legacy direct exports have no synthesized
manifest history.

## CMI and placeholder output

### Preview or review warns about markup

Inspect the staged text outside Minecraft for unintended CMI directives,
interactive tags and placeholders. Counts are advisory. BookExport preserves
the text and does not execute or sanitize it. Review and publication preview
scan staged UTF-8 files up to 8 MiB. If the scan fails, check size and encoding
privately before deciding what to publish.

### The CMI text does not appear after publication

Confirm `/bookexport list published`, verify the configured published directory with
`/bookexport debug cmi`, and run `/cmi reload` before
`/cmi ctext <name> <player>`. BookExport deliberately does not reload CMI. CMI is an
optional file consumer and must be installed and configured separately.

### CMI shows an unexpected blank or extra page

Keep `pagination-on-first-page: false` with the default `<NextPage>` separator.
Inspect the original book for a literal line equal to `<NextPage>` or another CMI
directive; authored CMI markup is preserved. Confirm the first line and separator
with `/bookexport debug cmi` and inspect the published file before reloading CMI.

### Placeholder-looking text is unchanged in the file

Expected behavior: BookExport neither registers a PlaceholderAPI expansion nor
resolves CMI/PAPI tokens. It preserves tokens so CMI can resolve them for the
eventual viewer when the necessary expansion is installed. An unknown or missing
expansion can leave a token visible.

## Collecting safe diagnostics

When reporting a problem, collect:

- BookExport version/build from `/bookexport info`;
- live Java and Paper values from `/bookexport debug runtime`;
- configuration version, workflow, directory health, manifest counts, last failure,
  and aggregate recovery counts from status/workflow diagnostics;
- the complete transaction UUID, state, assessment, and artifact observations from
  `recovery show` when a publication is interrupted;
- detected CMI, CMILib, and PlaceholderAPI versions from `/bookexport debug cmi`;
- held material, signed state, page count, and UTF-16 unit count from
  `/bookexport debug book`; and
- the relevant BookExport log lines and stable manifest UUID.

Do not post the book body, published server text, full configuration, filesystem
paths, or manifest sidecars publicly. Manifests contain no pages, but can include
player names, UUIDs, author names, filenames, timestamps, and checksums. Transaction
journals are also content-free, but expose publisher identity, workflow filenames,
stable IDs, timestamps, and fingerprints; keep them private too.
