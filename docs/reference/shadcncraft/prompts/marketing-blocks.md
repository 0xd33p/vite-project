# Subagent prompt: Marketing block variants

You are implementing marketing blocks in `/home/deep/Projects/vite-project` for a Vite + React 19 + TypeScript + Tailwind v4 + shadcn/Base UI Storybook.

## Read first

1. `/home/deep/Projects/vite-project/AGENTS.md`
2. `/home/deep/Projects/vite-project/src/components/AGENTS.md`
3. `/home/deep/Projects/vite-project/src/presets/AGENTS.md`
4. Existing blocks under `/home/deep/Projects/vite-project/src/components/blocks/marketing/`
5. Reference manifest: `/home/deep/Projects/vite-project/docs/reference/shadcncraft/manifest.json`

## Layout-only scope

- The reference screenshots are structural guides only. Do not treat them as a style target.
- Keep all project defaults: Maia component style, Figtree font, Hugeicons icon library, semantic tokens, existing typography scale, spacing scale, and radii.
- Do not adjust font sizes, weights, line heights, colors, radii, shadows, icon library, or section padding to match the reference.
- Focus on DOM structure and arrangement: icon on the left and text on the right, split columns, media above/below the copy, grid counts, action placement, and responsive stacking.
- Use existing component defaults. Add wrappers only when the structural arrangement requires them.

## Visual references

Read every image in these folders before writing code. They are screenshots, not source code.

- `/home/deep/Projects/vite-project/docs/reference/shadcncraft/blocks/pro-marketing/banners/`
- `/home/deep/Projects/vite-project/docs/reference/shadcncraft/blocks/pro-marketing/blog-listings/`
- `/home/deep/Projects/vite-project/docs/reference/shadcncraft/blocks/pro-marketing/careers/`
- `/home/deep/Projects/vite-project/docs/reference/shadcncraft/blocks/pro-marketing/contact/`
- `/home/deep/Projects/vite-project/docs/reference/shadcncraft/blocks/pro-marketing/team/`
- `/home/deep/Projects/vite-project/docs/reference/shadcncraft/blocks/pro-marketing/404/`
- Supporting variants: `/home/deep/Projects/vite-project/docs/reference/shadcncraft/blocks/pro-marketing/social-proof/`, `/home/deep/Projects/vite-project/docs/reference/shadcncraft/blocks/pro-marketing/metrics/`, `/home/deep/Projects/vite-project/docs/reference/shadcncraft/blocks/pro-marketing/footers/`, `/home/deep/Projects/vite-project/docs/reference/shadcncraft/blocks/pro-marketing/top-navigation/`

## Scope

Implement reusable typed marketing blocks for the missing categories, using the reference images as structural guides only:

- Announcement banner / promo banner
- Blog listing and featured blog listing
- Careers listing / open roles
- Contact section / contact form
- Team grid
- Not found / 404 page section
- Marketing metric strip or metric cards if it is distinct from the existing application `MetricGrid`
- Additional variants for existing `LogoCloud`, `Footer`, `TopNavigation`, `Testimonials`, `Pricing`, `Faq`, `Hero`, `FeatureGrid`, `Cta` where a reference is materially different from an existing story

Do not create numbered duplicate components. One reusable component per block type, several stories for the reference variants.

## Architecture requirements

- Place files at `src/components/blocks/marketing/<block>/<block>.tsx` and `<block>.stories.tsx`.
- Use `Container` and `Section`; blocks render their own section/container.
- Read all UI primitives from `BlockUiContext` (`Badge`, `Card*`, `Button`, `buttonVariants`, `Input`, `Label`, `Checkbox`, `Avatar*`, `Accordion*`, etc.). Never import from `@/components/ui/*` inside block source.
- Use shared `BlockAction` from `src/components/blocks/types.ts` for actions. Navigation actions stay real `<a>` elements with `buttonVariants`; button behavior uses `Button`.
- Props are presentational and typed. No fetching, no app state, no API import, no `useEffect`/`useLayoutEffect`. Caller owns state.
- Use slots (`React.ReactNode`) for media, icons, empty states, and caller content. Do not hardcode copy; pass labels/titles/descriptions through props.
- Use semantic tokens only (`bg-muted`, `text-muted-foreground`, `border-border`, etc.). No raw colors, no dark overrides, no `!important`.
- Set `data-slot` on the root and testable parts, plus `data-variant`/`data-align`/`data-layout` as useful.
- No comments in source. Keep files under roughly 250 lines; split into a subfolder by responsibility if needed.

## Storybook requirements

- One story file per block, CSF Factories: `import preview from '../../../../../.storybook/preview'`, `preview.meta({ ... })`, `meta.story(...)`.
- Set `title: 'Blocks/Marketing/<Category>/<Block Name>'` matching the folder and the reference category.
- `parameters: { layout: 'fullscreen' }`, `tags: ['autodocs']`.
- Semantic story names (`Default`, `Split`, `WithImages`, `EmptyState` with `name: 'Empty'`), not numbered.
- Use realistic copy and local fixtures. No real service calls.
- Include a long/repeated-content story where the layout could break.
- Interactive stories need `play` with role/label queries, `userEvent`, `fn()` callbacks, and assertions that can fail.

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

Do not bypass git hooks. Do not run full Storybook browser tests while the dev server on port 6006 is running; stop it first if needed, then restart it. Report changed files, story IDs, and verification output. Do not modify application, e-commerce, preset mirror, or unrelated shared files.
