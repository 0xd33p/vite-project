# Subagent prompt: Layout and page compositions

You are composing page layouts in `/home/deep/Projects/vite-project` from the existing block library, using the reference screenshots for section order and structural composition.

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

Read representative images in these folders before writing code. They are screenshots, not source code.

- Marketing page sections: `/home/deep/Projects/vite-project/docs/reference/shadcncraft/blocks/pro-marketing/heroes/`, `benefits/`, `cta/`, `pricing/`, `testimonials/`, `faqs/`, `footers/`, `top-navigation/`, `social-proof/`
- Application page sections: `/home/deep/Projects/vite-project/docs/reference/shadcncraft/blocks/pro-application/headers/`, `activity-feed/`, `progress/`, `section-footers/`, `multistep/`
- E-commerce page sections: `/home/deep/Projects/vite-project/docs/reference/shadcncraft/blocks/pro-e-commerce/product-list/`, `product-details/`, `product-category/`, `shopping-cart/`, `checkout/`

## Scope

Build page templates that assemble existing blocks into complete flows:

- Marketing landing page
- Pricing page
- Blog listing page
- Contact page
- Application workspace page
- E-commerce product listing page
- Product detail page
- Cart / checkout page

The page layer owns section order, page-level spacing, and realistic page data. Blocks stay presentational.

## Architecture requirements

- Place page templates under `src/pages/<page>/<page>.tsx` with a co-located `<page>.stories.tsx`.
- Import blocks from `src/components/blocks/` and layout primitives from `src/components/layout/`.
- Do not import `@/components/ui/*` in page code. Pass content and actions into blocks through props.
- Pages receive data through typed props when practical; keep fixtures in stories, not in page modules.
- Do not add new block internals or duplicate block markup. If a section is missing, report it instead of inlining a one-off layout.
- No comments, no `useEffect`/`useLayoutEffect`, no fetching, no API imports.
- Keep each file under roughly 250 lines; split long pages into page sections.

## Storybook requirements

- Page stories use CSF Factories and `title: 'Pages/<Page Name>'`, `parameters: { layout: 'fullscreen' }`, `tags: ['autodocs']`.
- Provide realistic full-page copy and data in the story file.
- Include a responsive note or play assertion for the page's primary action.
- Keep story names semantic: `Default`, `Empty`, `LongContent`.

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

Do not bypass git hooks. Do not run full Storybook browser tests while the dev server on port 6006 is running; stop it first if needed, then restart it. Report changed files and verification output. Do not modify block internals, preset mirrors, or unrelated shared files.
