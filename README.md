# 1MoreBlock Plugin Docs

Central public documentation aggregator and Starlight site for 1MoreBlock server features.

This repository is the only builder and GitHub Pages publisher for `https://docs.1moreblock.com`. Source projects own their documentation, while this repository imports each project into an isolated namespace, generates the combined player site, validates ownership, and deploys the complete result.

## Find a guide

The [player homepage](https://docs.1moreblock.com/) starts with Java and Bedrock setup, earning money, protecting a build, islands and item prices. The [command directory](https://docs.1moreblock.com/player-guides/commands/) searches commands, aliases, features and descriptions. Use **Copy** beside a concrete example and **Copy link** to share a filtered view. The [price catalogue](https://docs.1moreblock.com/player-guides/custom-server-plugins/1mb-shopgui-plus/price-catalogue/) and [player shop snapshot](https://docs.1moreblock.com/player-guides/custom-server-plugins/shopchest/marketplace-snapshot/) support the same link sharing.

Choose **Edit source guide** on curated pages or **Report a problem** to prepare a GitHub issue with the page URL. Changes to `src/content/docs/` will be replaced on generation.

## Local quick start

Use Node 24, matching Pages. A checkout of this repository contains everything needed to build the public site.

```bash
npm ci
npm run build
npm run preview
```

For editing, run `npm run dev`. Regenerate after changing sources or templates. To run the desktop and phone browser tests after a build, use `npm run test:browser` with Google Chrome installed. Alternatively install Playwright Chromium with `npx playwright install chromium` and use `PLAYWRIGHT_CHANNEL=chromium npm run test:browser`.

## Maintain the guides

| Command | What it does |
| --- | --- |
| `npm run docs:status` | Compare the exportable files of sibling checkouts with their mirrors, including uncommitted changes. |
| `npm run docs:preview` | Preview changed sources, generated pages, assets and command differences in a temporary copy. |
| `npm run docs:preview -- --project shopchest` | Preview one registered source, even if another source needs attention. |
| `npm run docs:preview -- --source ../1MB-Lootbox` | Preview importing a new or existing source. |
| `npm run docs:sync:changed` | Refresh changed namespaces and regenerate once. Missing sibling checkouts are skipped. Invalid exports stop bulk sync. |
| `npm run docs:doctor` | Run source, command and drift checks, inspect links in the last local build if present, and flag old documentation. |
| `npm run docs:freshness -- --days 60` | List review dates, fallback commit dates and snapshot ages. The default threshold is 90 days. |

See the [maintainer workflow](docs/adding-projects.md#preview-and-refresh) and the [command catalogue format](docs/adding-projects.md#player-command-catalogue).

## Documentation Families

- **1MoreBlock Features** are independently deployable Feature Plugins built around the shared 1MB Library. Their existing `/player-guides/plugins/<slug>/` URLs remain stable.
- **Custom Server Plugins** are standalone 1MoreBlock projects such as Lootbox, EventFloaties, or mcMMO-More.
- **Other Server Features** are curated guides for third-party plugins used on the server, with links to official documentation.

## Namespaced Sources

Imported projects never share a source directory:

```text
project-docs/
  cmi-api/
    README.md
    docs/
    SYNCED_FROM.md
  lootbox/
    README.md
    docs/
    SYNCED_FROM.md
```

The importer replaces only `project-docs/<project-id>/`. It never removes the complete `project-docs/` tree or another project's namespace.

Generated standalone pages are isolated too:

```text
src/content/docs/player-guides/custom-server-plugins/<project-id>/index.md
src/content/docs/player-guides/other-server-features/<feature-id>/index.md
src/content/docs/staff-reference/custom-server-plugins/<project-id>/index.md
public/catalogues/<project-id>/
```

Staff guides, child staff documents and searchable catalogue assets are opt-in. They use the same project ID and cannot replace another project's namespace. Each registered standalone project lists its reviewed files and Markdown sections in [docs-sources.json](docs-sources.json). Use [standalone guide selection](docs/adding-projects.md#standalone-guide-selection) to add a file, change a heading or select a public overview from a source with a private README.

## Existing 1MB Library Workflow

From this repository:

```bash
npm install
npm run docs:sync
npm run build
```

`npm run docs:sync` remains the compatibility-named workflow for the 1MB Library source. It imports the sibling `../1MB-Library` checkout into `project-docs/cmi-api/` and regenerates the complete site without changing other namespaces.

The Library importer reads the source project's `public-docs/library.json`. It exports reviewed files and named guide sections, including public versions of mixed documents. Unlisted files stay out of the mirror. See [how to review a Library import](docs/adding-projects.md#library-guide-selection).

When the private 1MB Library source lives elsewhere:

```bash
PRIVATE_DOCS_SOURCE=/path/to/1MB-Library npm run docs:sync
```

## Adding Projects

Standalone projects provide `README.md`, a `docs/` directory, and `docs/plugin-docs.yml`. Import one with:

```bash
npm run docs:import -- --source ../1MB-Lootbox
npm run docs:generate
npm run docs:validate
npm run build
```

The first command registers or refreshes only that project. Later updates can use:

```bash
node scripts/sync-docs.mjs --project lootbox
npm run docs:generate
```

To refresh every registered local source checkout:

```bash
npm run docs:sync:all
```

See [Adding Documentation Sources](docs/adding-projects.md) for the manifest contract, curated third-party workflow, validation rules, and publishing checklist.

## Safety and Validation

```bash
npm test
npm run docs:check
npm run docs:validate
npm run build
```

Validation rejects malformed manifests, unsafe IDs and paths, machine-local user-profile paths, duplicate IDs and canonical URLs, unregistered namespaces, stale generated pages, and generated directories without an owning manifest. The production build runs the tests and read-only generated-content drift check before Astro, so GitHub Pages cannot deploy from stale committed Starlight output.

This repository intentionally excludes plugin source code, built jars, private server folders, databases, paid plugin files, internal task logs, credentials, and exploit-sensitive operational notes.

High-risk sources use two matching controls: the private source declares `.public-docs-excludes`, and this public repository records mandatory `requiredPrivateDocs` entries in `docs-sources.json`. Synchronization refuses a weakened source policy, validation rejects guarded paths that appear in the public namespace, and `.gitignore` provides an additional staging safeguard. See [Adding Documentation Sources](docs/adding-projects.md#public-safety-rules).

## GitHub Pages

Pull requests run the complete build and Chrome tests with read-only repository access. Pushes to `main` build and deploy GitHub Pages. The production build checks internal links, section anchors and the short URLs declared by every manifest.

- Public URL: `https://docs.1moreblock.com/`
- GitHub Pages origin: `https://mrfdev.github.io/1MB-Plugins-Docs/`

The custom domain is configured through `public/CNAME` and `astro.config.mjs`.

## Sources

- [Starlight](https://starlight.astro.build/)
- [Astro GitHub Pages deployment](https://docs.astro.build/en/guides/deploy/github/)
