# BARMAGNA website

Same rules and tools as Codex, set up for Claude.

## Read before working

- `docs/PROJECT.md`: scope, content, and section order.
- `DESIGN.md`: visual direction, motion, and accessibility.
- `docs/PROJECT-DATA.md`: shape of the data in `src/constants`.
- `AGENTS.md`: engineering rules. It is about 380 KB, so never load it whole. Always read section 0, then find the section you need with `grep -n "^## " AGENTS.md`. Usual ones: 15 components, 17 React, 18 Next.js, 23 performance, 24 accessibility.

## Skills

- Superpowers: use the matching skill first, such as systematic-debugging for a bug or brainstorming for a new feature.
- Graphify: rules below.
- Caveman: installed for the user, not in this repository.

## Checks

`npm run typecheck`, `npm run lint`, `npm run check-format`, `npm run build`.

## graphify

This project has a knowledge graph at graphify-out/ with god nodes, community structure, and cross-file relationships.

Rules:

- For codebase questions, first run `graphify query "<question>"` when graphify-out/graph.json exists. Use `graphify path "<A>" "<B>"` for relationships and `graphify explain "<concept>"` for focused concepts. These return a scoped subgraph, usually much smaller than GRAPH_REPORT.md or raw grep output.
- If graphify-out/wiki/index.md exists, use it for broad navigation instead of raw source browsing.
- Read graphify-out/GRAPH_REPORT.md only for broad architecture review or when query/path/explain do not surface enough context.
- After modifying code, run `graphify update .` to keep the graph current (AST-only, no API cost).
