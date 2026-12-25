# BARMAGNA website

The official website of BARMAGNA, built with Next.js, React, TypeScript and Tailwind CSS.

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

Work happens on `development` and is merged into `main` once it is approved.

## Folders

| Folder                    | What it holds                                                                |
| ------------------------- | ---------------------------------------------------------------------------- |
| `src/app`                 | One folder per page. The folder name is the address, so `team` is `/team`    |
| `src/components/layouts`  | What every page shares: navigation, footer, back to top, page frame          |
| `src/components/ui`       | Pieces used by more than one page: button, fitted titles, portrait           |
| `src/components/home`     | Sections and effects of the home page                                        |
| `src/components/about`    | Sections and effects of Who we are                                           |
| `src/components/projects` | Pieces of the project pages                                                  |
| `src/components/team`     | Pieces of the member pages                                                   |
| `src/components/contact`  | The contact form                                                             |
| `src/constants`           | All the content. Members, projects and services are JSON files               |
| `src/styles`              | One stylesheet per page, and `scroll-motion.css` for movement tied to scroll |
| `src/hooks`               | Shared React hooks                                                           |
| `src/lib`                 | Code without a view: the planet, button liquid, title widths                 |
| `public`                  | Files served as they are: intro films, technology icons, maps, portraits     |
| `scripts`                 | `build-globe-dots.mjs`, which made the planet's dots. The site never runs it |
| `docs`                    | Project brief, data fields, redesign history and Graphify setup              |

A new piece starts in the folder of its page. It moves to `ui` when a second page needs it.

These are made by tools and are not edited by hand: `.next` (the build), `node_modules` (packages) and `graphify-out` (the code map for AI agents). `.claude` and `.codex` hold agent settings, and `.husky` the checks before a commit.

## Common edits

- A member's data: `src/constants/members.json`
- A project: `src/constants/projects.json`
- A service: `src/constants/services.json`
- Navigation and footer text: `src/constants/layout-data.ts`

The fields are described in [docs/PROJECT-DATA.md](./docs/PROJECT-DATA.md).

## Development checks and Git hooks

Run `npm install` after cloning. The `prepare` script installs Husky automatically.
Before each commit, Husky runs staged-file ESLint fixes and Prettier formatting,
then checks formatting and ESLint across the repository.

```bash
npm run format
npm run check-format
npm run check-lint
npm run typecheck
npm run build
```

Commit messages must use `<type>: <lower-case subject>`, with a maximum header
length of 72 characters and no trailing period. Allowed types are `init`, `feat`,
`fix`, `refactor`, `docs`, `style`, `test`, `chore`, `prettier`, and `lint`.
For example: `chore: configure repository tooling`.

Generated files, Graphify's installed skill files, and the shared reference
documents `AGENTS.md` and `GRAPHIFY_AGENT_SETUP.md` are excluded from formatting.

## Local Graphify knowledge graph

Graphify uses local code extraction with no model provider or API key. After
installing the CLI once with `uv tool install graphifyy`, run this from the
website repository root, after `npm install`:

```bash
npm run graphify:setup
graphify hook status
```

This installs the project Codex skill, builds `graphify-out/graph.json`, and adds
Graphify's post-commit and post-checkout hooks to Husky's `.husky/` directory.
Run `graphify hook install` again after moving the checkout or reinstalling the
Graphify CLI to refresh its local interpreter path. The generated graph and
caches are ignored by Git, ESLint, and Prettier.

```bash
npm run graphify:update
npm run graphify:rebuild
graphify query "Where is the home page defined?"
graphify explain "src/app/page.tsx"
```

Agents should query the graph before broad source exploration. The complete
reference is in [docs/GRAPHIFY_AGENT_SETUP.md](./docs/GRAPHIFY_AGENT_SETUP.md).
