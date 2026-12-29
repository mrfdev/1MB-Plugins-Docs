# Adding Documentation Sources

`1MB-Plugins-Docs` assembles several independently maintained documentation sources into one site. It is the sole Starlight builder and GitHub Pages publisher.

## Ownership Model

Each source project owns exactly one ID and one imported directory:

```text
project-docs/<project-id>/
```

Generated player pages use the matching ID:

```text
src/content/docs/player-guides/custom-server-plugins/<project-id>/
```

No project may write to the complete `project-docs/` or `src/content/docs/` trees. Pull the latest public `main` before importing and review the resulting namespace-scoped diff before committing.

## Standalone Custom Projects

A source project must contain:

```text
README.md
docs/
  plugin-docs.yml
  player-guide.md
```

It may also provide commands, permissions, placeholders, configuration, installation, integrations, and troubleshooting pages.

An imported project may opt into three public-safe extensions without changing any existing source:

- `public_readme` selects a reviewed file under `docs/` to mirror as the namespace `README.md` instead of exposing the source repository's root README.
- `staff_guide` renders a first-class page under `/staff-reference/custom-server-plugins/<id>/`.
- `staff_documents` is an optional slug-to-file map that renders public-safe child pages below that staff route. Slugs and files stay inside the project's imported namespace.
- `catalogue_json` and `catalogue_csv` publish an isolated searchable price-catalogue page plus namespaced static assets. Both catalogue paths are required together and must stay under `docs/`.

Minimum manifest:

```yaml
id: lootbox
name: Lootboxes
category: custom-server-plugin
summary: Collect and open server lootboxes containing configured rewards.
main_command: /lootbox
docs_url: https://docs.1moreblock.com/custom-server-plugins/lootbox/
player_guide: player-guide.md
technical_readme: ../README.md
java_target: "25"
paper_target: "26.2"
official_project: true
repository: mrfdev/1MB-Lootbox
```

Example public-safe staff/catalogue additions:

```yaml
staff_guide: staff-guide.md
staff_documents:
  commands: commands.md
  permissions: permissions.md
public_readme: technical-overview.md
technical_readme: technical-overview.md
catalogue_json: catalogue/price-catalogue.json
catalogue_csv: catalogue/price-catalogue.csv
```

The catalogue UI inserts imported strings with DOM `textContent`, never as HTML. Source projects remain responsible for publishing only sanitized catalogue fields; the site validator verifies paths and generated ownership, not whether private source data was safe to export.

IDs use lowercase letters, numbers, and single hyphens. The canonical URL must exactly match the category and ID. Build numbers never belong in documentation URLs.

For example, PlotMarkers declares `https://docs.1moreblock.com/custom-server-plugins/plotmarkers/`. The site redirects that short URL to the generated page under `/player-guides/`. Keep the short URL in the manifest even when a plugin links directly to the generated page.

Import or refresh the source:

```bash
npm run docs:import -- --source ../1MB-Lootbox
npm run docs:generate
npm run docs:validate
npm run build
```

After the first import, `docs-sources.json` records the project. Refresh it with:

```bash
node scripts/sync-docs.mjs --project lootbox
npm run docs:generate
```

## Standalone guide selection

Every current standalone entry in `docs-sources.json` has a `publicFiles` map. Paths start at the source project root. For a project with an internal README and mixed installation notes, a selection could look like this.

```json
{
  "publicFiles": {
    "docs/public-readme.md": "full",
    "docs/player-guide.md": "full",
    "docs/installation.md": ["Requirements", "Server Install"]
  }
}
```

In this example, the source manifest sets `public_readme: public-readme.md`. The selected overview is also copied to the public namespace's `README.md`. Otherwise select `README.md` itself. For a new registration, preview first and review the complete source. Without a selection the importer copies the README and every file in `docs/` outside the source exclusions. Add the selection before importing a project that contains private material.

- Use `"full"` for a reviewed file. Include both files of a catalogue or marketplace export.
- For mixed Markdown, list exact level-two headings. The title stays. Add the exact `"# Title"` for the introduction. Subsections follow their parent, so review their contents as well. A missing or duplicated heading stops the sync.
- The importer publishes the supported fields of `docs/plugin-docs.yml` automatically. Include the player guide, any staff overview and each approved staff document in the selection. Unselected staff documents stay out of both the mirror and site navigation.
- Source exclusions still take priority. For XRayHunter, for example, `agents` in the source's `.public-docs-excludes` protects `docs/agents/`. The matching `requiredPrivateDocs` entry makes the sync fail if that protection disappears.
- Review the preview for broken references and accidental disclosures. Links to private source files become plain text. Links to reviewed GitHub source documents point to their public copies. Run `npm run docs:status` after syncing to confirm that the selected content matches.

## Other Server Features

Third-party features are curated directly in this repository rather than copied from vendor wikis:

```text
catalog/other-server-features/<feature-id>/
  plugin-docs.yml
  player-guide.md
  staff-guide.md
```

Use `category: other-server-feature`, the canonical `/other-server-features/<id>/` URL, and an `official_wiki` link. Explain the feature as configured on 1MoreBlock, including enabled commands, restrictions, ranks, worlds, and server-specific differences. Set `staff_guide: staff-guide.md` when a rendered public-safe technical reference is available. Do not reproduce copyrighted wiki pages.

### BentoBox Command Conventions

1MoreBlock runs several BentoBox game modes together, so player documentation must use the configured full root for the relevant mode:

| Game mode | Player root | Staff administration root |
| --- | --- | --- |
| OneBlock | `/oneblock` | `/adminoneblock` |
| ChunkBlock | `/chunkblock` | `/adminchunkblock` |
| SkyBlock | `/skyblock` | `/adminskyblock` |
| AcidIsland | `/acid` | `/adminacid` |
| CaveBlock | `/cave` | `/admincave` |
| SkyGrid | `/skygrid` | `/adminskygrid` |

Do not publish the upstream generic island or shortened OneBlock aliases as 1MoreBlock commands. For add-ons, prefix the subcommand with every enabled mode's full root, such as `/skyblock greenhouse` or `/oneblock greenhouse`. Staff game-mode administration puts `admin` before the mode name; it is not appended to the player command. BentoBox platform commands such as `/bentobox version` remain unchanged.

`npm run docs:validate` checks curated BentoBox manifests and guides for deprecated player roots and postfix admin forms.

## Library guide selection

The `cmi-api` importer requires a selection file in the Library checkout, `public-docs/library.json`. It maps published paths to one of three choices.

- `"public"` reads a dedicated version from the same path under `public-docs/`. This is required for the project README.
- `"full"` imports an entire reviewed guide from `docs/`.
- An array lists exact level-two headings. The title stays in the output. Select its exact `"# Title"` to include the introduction as well. Each selected section includes all its subsections.

Approve changes to selected text and links at the source. New files and unselected sections stay out. A missing selection file, a missing or repeated selected heading, or a private path stops the import. Automated checks flag some sensitive values. Always review examples, screenshots, links and the complete diff before publishing.

Start with a clean checkout of the latest public branch. Compare its Library guides with the incoming selection and keep newer public corrections in the source before regenerating. Verify the source revision, clean status and exclusion count in the Library sync marker.

## Preview and refresh

Run `npm run docs:status` before updating. An export can change without a new Git commit. The comparison uses the reviewed document contents and ignores a revision-only change to `SYNCED_FROM.md`. A missing source is skipped by `docs:sync:changed` and required by `docs:sync:all`. Either bulk operation stops before replacement if a present source fails preflight. Status exits nonzero for invalid sources.

```bash
npm run docs:preview -- --project shopchest
node scripts/sync-docs.mjs --project shopchest --generate
npm run docs:doctor
npm run build
npm run test:browser
```

Use `npm run docs:preview` to preview all changed projects, or `npm run docs:preview -- --all` for every registered source. The import and sync commands also accept `--preview` or `--dry-run` after the npm argument separator. Preview uses the normal import, generator and validator in a temporary copy, then reports added, changed and removed files and commands. Review changes before applying them. A sync updates local mirrors and generation can still fail afterwards. Resolve errors and review the diff before publishing.

Re-importing a registered source preserves its repository-owned `requiredPrivateDocs`. A public README must pass the same exclusion policy, and standalone exports reject symbolic links. Fix an invalid source at its origin, then preview again.

## Player command catalogue

`npm run docs:generate` publishes [commands.json](https://docs.1moreblock.com/commands.json) together with the static command directory. The JSON object contains `schemaVersion` (currently `1`) and a `commands` array. Use the pair of `guide` and `command` as the key. Several guides can describe the same syntax.

| Field | Meaning |
| --- | --- |
| `command` | Documented syntax with argument markers preserved |
| `example` | Concrete example or `null` when no reviewed value is available |
| `description`, `feature`, `category` | Plain-text purpose, display name and documentation family |
| `aliases` | Alternative command roots, if known |
| `audience` | Always `player` in this public feed. Server permissions and context still apply. |
| `guide`, `relatedGuides` | Root-relative guide path and a list of related paths |

A future in-game reader can load this file as reference data. It should check the schema version, link to the guide and treat examples as text. The website does not issue in-game commands.

Write a Markdown table under **Commands** with headings **Command**, **What it does** and **Example**. The importer also understands **Who** and **Audience** columns. Keep examples concrete and document permission limits. Keep descriptions for syntax-only commands, reviewed examples and standalone audience restrictions in `scripts/player-commands.mjs`. For mixed-audience Library guides, review the selection in `scripts/generate-site-content.mjs` and add a regression case in `tests/command-catalogue.test.mjs`. Update `src/lib/guide-topics.mjs` when adding a command-bearing guide. The same groups power related guide links and the JSON export.

The command directory supports `q`, `feature`, `size` and `page` query parameters. For example, [AutoSell preview](https://docs.1moreblock.com/player-guides/commands/?q=preview&feature=AutoSell) opens a filtered list. Catalogue links also preserve listing filters or shop owner and availability. The entire command table remains readable without JavaScript.

## Reviews and diagnostics

Use `npm run docs:freshness` for the full report. An explicit `last_reviewed` date takes priority. For a source without one, the report uses the last Git commit of the mirrored player guide or Library collection and labels that date separately. Price and marketplace exports use their own timestamps. Review warnings are advisory. Set the age threshold with `-- --days 90`. Only advance review dates after checking the relevant guide.

The homepage derives recent changes from committed player guide text. History is optional in local archives. Both workflows fetch full history. The build rechecks generated pages and public assets, verifies guide targets and command examples, then checks rendered internal links, section IDs and manifest redirects. Run `npm run docs:links` to repeat the HTML checks on an existing build.

## Public-Safety Rules

- Verify commands, permissions, placeholders, versions, and behavior from the source project.
- Publish player guidance and public-safe staff administration details only.
- Never publish credentials, private endpoints, paid files, databases, exploit-sensitive values, source code, or internal incident procedures.
- Use portable placeholders or repository-relative paths in public examples. Validation rejects macOS, Linux, and Windows user-profile paths from every registered project namespace.
- Keep internal plans, ADRs, agent instructions, task/review records, live operational baselines, and similar engineering material in the private source. Declare every private path in the source repository's `.public-docs-excludes`, relative to `docs/`.
- For high-risk sources, mirror the mandatory exclusions in `docs-sources.json` as `requiredPrivateDocs`. Synchronization must fail if the source removes or narrows a required exclusion, and validation must fail if a guarded path appears in `project-docs/`.
- Treat `.gitignore` as defense in depth only. It cannot prevent a sync script or site generator from reading a file that exists in the working tree.
- Keep source documentation in its source project; do not hand-edit its mirrored copy.
- Prefer `public_readme` when a source root README contains private development, release, or operational evidence.
- Do not hand-edit generated Starlight pages. Change the source guide and regenerate.
- Never force-push the public documentation repository as part of an individual project sync.

## Publishing Checklist

1. Classify every new or changed source document as public-safe or private before synchronization.
2. Update `.public-docs-excludes` and any matching `requiredPrivateDocs` policy before syncing.
3. Commit and push the source project's code and documentation.
4. Pull the latest `1MB-Plugins-Docs/main`.
5. Import only the changed project namespace.
6. Confirm `SYNCED_FROM.md` identifies the expected source and the required exclusions were checked.
7. Run `npm test`.
8. Run `npm run docs:generate`, `npm run docs:check`, and `npm run docs:validate`.
9. Run `npm run build` and `npm run test:browser`, then review the complete diff, including removed and newly added files.
10. Confirm no guarded internal path exists under `project-docs/` or generated site output.
11. Commit and push the public repository separately.
12. Confirm the GitHub Pages workflow and live canonical page.
