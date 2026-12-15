# Subagent prompt: Pro component variants

You are implementing reusable component-level variants in `/home/deep/Projects/vite-project` for a Vite + React 19 + TypeScript + Tailwind v4 + shadcn/Base UI Storybook.

## Read first

1. `/home/deep/Projects/vite-project/AGENTS.md`
2. `/home/deep/Projects/vite-project/src/components/AGENTS.md`
3. `/home/deep/Projects/vite-project/src/presets/AGENTS.md`
4. Existing blocks under `/home/deep/Projects/vite-project/src/components/blocks/`
5. Reference manifest: `/home/deep/Projects/vite-project/docs/reference/shadcncraft/manifest.json`

## Layout-only scope

- The reference screenshots are structural guides only. Do not treat them as a style target.
- Keep all project defaults: Maia component style, Figtree font, Hugeicons icon library, semantic tokens, existing typography scale, spacing scale, and radii.
- Do not adjust font sizes, weights, line heights, colors, radii, shadows, icon library, or section padding to match the reference.
- Focus on DOM structure and arrangement: icon on the left and text on the right, split columns, media above/below the copy, grid counts, action placement, and responsive stacking.
- Use existing component defaults. Add wrappers only when the structural arrangement requires them.

## Visual references

Read every image in these folders before writing code. They are screenshots, not source code.

- `/home/deep/Projects/vite-project/docs/reference/shadcncraft/components/pro-marketing/`
- `/home/deep/Projects/vite-project/docs/reference/shadcncraft/components/pro-application/`
- `/home/deep/Projects/vite-project/docs/reference/shadcncraft/components/pro-e-commerce/`

## Scope

Implement the component-level variants that the reference shows inside the existing block library. Prefer colocated subcomponents inside the owning block folder (`src/components/blocks/<domain>/<block>/<subcomponent>.tsx`) instead of a new top-level UI layer.

Cover these reference components when they materially improve an existing block:

- Marketing: blog listing card, featured blog listing card, pricing card, team card
- Application: activity feed item, avatar upload, balance, file upload area/card, message card, metric card, progress item, spending balance, stock market, transactions
- E-commerce: cart item, product card, product category card

Reuse the existing block props and extend them with typed item shapes or slots. Do not create numbered duplicate blocks or duplicate component sets. Do not add new primitives to the preset mirrors unless a required control is missing from `BlockUiContext` and the whole style-mirror set can be updated consistently.

## Architecture requirements

- Component source lives beside its owning block and is imported by that block.
- Blocks read UI primitives only from `BlockUiContext`; never import `@/components/ui/*` inside block or subcomponent source.
- Presentational and typed. No fetching, app state, API imports, `useEffect`, or `useLayoutEffect`. Caller owns state.
- Use `BlockAction` for action-shaped props. Real links stay `<a>` with `buttonVariants`; button behavior uses `Button`.
- Hardcoded copy is not allowed; pass labels, titles, descriptions, and action text through props.
- Use semantic tokens only. No raw colors, no dark overrides, no `!important`.
- No comments in source. Keep files under roughly 250 lines.

## Storybook requirements

- Keep the existing block story file and add stories for the new variants. Do not create a second title for the same block.
- Use CSF Factories, `parameters: { layout: 'fullscreen' }`, `tags: ['autodocs']`, full block section wrappers when needed.
- Story names stay semantic and describe the reference state (`WithBalance`, `TrendDown`, `WithProgressIcon`, etc.).
- Interactive states get `play` assertions with role/label queries and `fn()` callbacks.
- Include at least one story with repeated items or long labels for the affected block.

## Verification

Run and report:

```sh
cd /home/deep/Projects/vite-project
bun run format
bun run format:check
bunx tsc -b
bun run lint
bun run build
bun run build-storybook
```

Do not bypass git hooks. Do not run full Storybook browser tests while the dev server on port 6006 is running; stop it first if needed, then restart it. Report changed files and verification output. Do not modify preset mirrors or unrelated shared files.
