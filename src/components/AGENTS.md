# Components

## Layers

Components are organized bottom-up, following component-driven development:

- `ui/`: shadcn/Base UI primitives added through the shadcn CLI (`Button`, `Card`, `Badge`, `Separator`, ...). They own appearance, variants, and accessibility states.
- `layout/`: structural wrappers only (`Container`, `Section`). They own width, horizontal padding, and vertical rhythm, never content or copy.
- `blocks/`: full-width page sections grouped by domain: `blocks/marketing/<block>/`, `blocks/application/<block>/`, and `blocks/ecommerce/<block>/`. Content blocks render their own `Section` and `Container`; page chrome such as `TopNavigation` and `Footer` renders `Container` without a `Section`.
- `*.stories.tsx`: co-located next to every component and block inside the block folder. Shared block prop types live in `blocks/types.ts`; block-specific types are exported from the block file.
- `blocks/<domain>/<block>/`: every block gets its own folder with `<block>.tsx` and `<block>.stories.tsx`. Add more files only when the block owns multiple responsibilities or exceeds roughly 250 lines, splitting by responsibility (for example `hero-content.tsx`, `hero-media.tsx`).

## Dependency direction

- `ui/` imports only external packages, `cn`, and local UI files. It never imports `layout/` or `blocks/`.
- `layout/` imports only external packages and `cn`. It never imports `ui/` or `blocks/`.
- `blocks/` reads its UI primitives (`Accordion`, `Badge`, `Button`, `Card`, `Input`, `Switch`, `Tabs`, `buttonVariants`, ...) through `BlockUiContext` from `src/components/block-ui-context.ts`, whose default is the Maia set from `@/components/ui/*`. It never imports `@/components/ui/*` directly. It also imports `@/components/layout/*`, `../../types`, and external packages. It never imports app hooks, stores, or API clients. Storybook overrides `BlockUiContext` with the selected `Style` preset; app code uses the default.
- Keep every file one module with one reason to change. Split past roughly 250 lines or when a file takes on a second responsibility. Folders carry the structure; do not add suffix buckets such as `utils/` or `helpers/`.

## Naming

- Use kebab-case for files, PascalCase for components and exported types, and one primary component per file.
- Name blocks after their purpose, not their position: `hero`, `feature-grid`, `cta`, `pricing`, `testimonials`; never `section-1` or `home-2`.
- Keep one reusable component per block type. Do not create numbered copies (`Hero1`, `Hero2`); visual differences use `cva` variants and union props, content differences use typed data props or slots, and showcase examples are stories of the same component.
- Split a new block component only when the DOM structure, semantics, or data/behavior contract differs materially, or when variant props become unrelated switches. Share subcomponents instead of duplicating markup.
- Subcomponents use the parent prefix (`CardHeader`, `EmptyHeader`) and stay in the parent file unless they become reusable.
- Describe visual variants with `cva` and a union prop (`align`, `variant`, `columns`, `layout`, `spacing`, `size`). A single binary modifier that only swaps one utility (for example `variant === 'muted' && 'bg-muted/40'`) may use `cn` directly; promote it to `cva` once several classes change together.

## Block API

- Blocks are presentational. They receive content and actions through props, render synchronously, and do not fetch data, read global state, call APIs, or import app hooks. Pages or app code own data loading and integration.
- Content is explicit and typed. Copy is never hardcoded inside a block; callers pass labels, titles, and descriptions.
- Use slots (`React.ReactNode`) for caller-owned content such as `media`, `icon`, `emptyState`, and `children` instead of adding many boolean switches.
- Actions use the shared `BlockAction` shape: `{ label, href, onClick? }`. Render navigation actions as `<a>` elements styled with `buttonVariants(...)` from `BlockUiContext` so they remain real links and follow the active style preset; use `Button` from `BlockUiContext` for button behavior. Labels that are part of a block's own UI (quantity controls, totals, status text) are required props, not hardcoded strings.
- Spread native element props and accept `className`: `Omit<React.ComponentProps<'section'>, 'title'>` when a prop name overrides a native attribute; omit `children` when the block controls its own children.
- Set `data-slot` on the root and on internal testable parts (`hero`, `hero-media`, `feature-grid`, `cta`, `pricing-card`, `cart-quantity`, ...), plus `data-variant` / `data-align` / `data-layout` when useful for styling and tests.
- Use semantic elements and heading levels: `Hero` owns the page `h1`; other blocks use `h2`; interactive controls come from `BlockUiContext` and keep visible labels or `aria-label`. Navigation landmarks use `<nav aria-label="...">`; breadcrumbs use `<nav aria-label="Breadcrumb">` with `<ol>`.
- Use `cn` (`import { cn } from 'cn'`) to merge classes. Prefer matching variant prefixes when overriding base classes: `data-horizontal:w-auto`, `data-vertical:self-center`. Avoid `!important` unless a variant conflict cannot be solved another way.
- Style only with Tailwind v4 semantic tokens from `src/index.css` (`bg-muted`, `text-muted-foreground`, `bg-card`, `ring-foreground/10`, ...). Do not add raw hex colors or arbitrary colors; keep light and dark themes working through tokens.
- Reuse existing primitives through `BlockUiContext` instead of rebuilding them. The context covers Avatar, Breadcrumb, Progress, Accordion, Alert, Badge, Button, Card, Checkbox, Input, Label, Slider, Switch, and Tabs. Check the component stories or `npx storybook tools docs list` and `npx storybook tools docs show --id <id>` before adding a new piece.
- Icons use Hugeicons: `HugeiconsIcon` from `@hugeicons/react` with icon data from `@hugeicons/core-free-icons`. Pass icons into blocks through slots so the block does not pick content icons.
- Write no comments in source. Rename, extract, or restructure until the code explains itself.

## Storybook

- Use CSF Factories: block stories import `preview` from `../../../../../.storybook/preview`, then `preview.meta({ component, tags: ['autodocs'], ... })` and `meta.story(...)`. Do not import `Meta` or `StoryObj`.
- Block stories set `title` explicitly to build the Storybook catalog matching their folder: `Blocks/<Domain>/<Category>/<Block Name>` (for example `Blocks/Marketing/Pricing/Pricing`, `Blocks/Application/Headers/Page Header`, `Blocks/E-Commerce/Product List/Product Grid`). Components outside `blocks/` keep deriving their title from the file path.
- Blocks use `parameters: { layout: 'fullscreen' }`; centered primitives use `parameters: { layout: 'centered' }`.
- Keep story names semantic (`Centered`, `WithBillingToggle`, `EmptyState` with `name: 'Empty'`) rather than numbered. A block has one story file with several stories covering variants and states.
- Give every component and block stories for its reachable states, variants, and edge cases: default, alternatives (`align`, `variant`, `columns`), missing optional content (`WithoutActions`, `WithoutMedia`), empty state (`EmptyState` with `name: 'Empty'`), and long or repeated content where layout may break.
- Use realistic copy and props in stories. Keep fixtures local to the story file or a colocated fixture; never import app data.
- Interactive stories include a `play` function. Query `canvas` directly by role or label, use `userEvent.click(element)` with no options, assert visible results, and pass callbacks with `fn()` from `storybook/test`; assert with `toHaveBeenCalledOnce()` after `mockClear()`.
- A story never calls a real service and never fakes one with a module mock or replaced `fetch`.
- After a layout fix, add an assertion in `play` that fails on the reported defect (for example bounds containment or alignment within 1px).
- Storybook toolbar switches `Theme` (Light/Dark through `@storybook/addon-themes`, toggling the `dark` class on `html`), `Preset` (token preset overrides in `.storybook/themes/presets.css` applied through `data-theme-preset` on `html`), and `Style` (selects the real shadcn component set for `BlockUiContext` and the `Preset preview` story, so every block under `src/components/blocks/` and the preview switch style). `Neutral` is the project default from `src/index.css`; preview style mirrors never replace `src/components/ui/` components or other ui stories.
- To add a shadcn token preset, generate its CSS variables from shadcn/create or `shadcn apply <preset> --only theme`, add `html[data-theme-preset='<name>']` and `html[data-theme-preset='<name>'].dark` blocks to `.storybook/themes/presets.css`, and add an item to `globalTypes.themePreset.toolbar.items` in `.storybook/preview.tsx`. The switcher changes token CSS only; full style presets that rewrite component spacing, fonts, or icons require applying the preset to the project or a separate Storybook build.

## Verification

- Run checks after component changes:
  ```sh
  bun run format
  bun run format:check
  bunx tsc -b
  bun run lint
  bun run build
  bun run build-storybook
  npx storybook tools test run
  ```
- Stop the Storybook dev server before the full `npx storybook tools test run`; a running server can leave an `addon-vitest` child process and cause browser-context failures. Restart Storybook afterward.
- Verify visible UI changes with screenshots at phone width (`390`) and desktop width (`1440`) against a running page or Storybook, then kill any headless Chrome processes spawned by Playwright.
- Accessibility checks run through `@storybook/addon-a11y`. Fix violations caused by your change; existing non-failing warnings such as color contrast belong to the theme and require asking before changing visual design.
- Never bypass git hooks with `--no-verify` or `LEFTHOOK=0`; fix the reported Prettier or commitlint error instead.

Use the `/ui-review` skill to see changed components in Storybook after UI changes.
