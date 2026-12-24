This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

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
graphify explain "src/app/(studio)/page.tsx"
```

Agents should query the graph before broad source exploration. The complete
reference is in [GRAPHIFY_AGENT_SETUP.md](./GRAPHIFY_AGENT_SETUP.md).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
