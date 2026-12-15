# Presets

- This folder is Storybook-only preview infrastructure. App code and real stories must import components from `src/components/ui/`, never from `src/presets/styles/`.
- `preset-preview.tsx` renders one shared layout with the component set matching the toolbar `Style` global (`maia`, `nova`, `vega`, `lyra`, `mira`, `luma`, `sera`, `rhea`).
- `styles/maia/` re-exports the project components from `src/components/ui/`. `styles/<style>/` for every other style holds generated mirrors of shadcn registry items from `https://ui.shadcn.com/r/styles/base-<style>/<component>.json` for `alert`, `badge`, `button`, `card`, `checkbox`, `input`, `label`, `slider`, `switch`, and `tabs`.
- Generated mirrors use the project icon setup: replace shadcn's `IconPlaceholder` with `HugeiconsIcon` from `@hugeicons/react` and icon data from `@hugeicons/core-free-icons` (for example `Tick02Icon` in `checkbox.tsx`), and replace `cn-font-heading` with the project utility `font-heading`.
- Keep generated mirrors free of comments and Prettier-formatted. When replacing or regenerating a style, keep its `index.ts` exports identical to `styles/maia/index.ts` so `style-ui.ts` and `preset-preview.tsx` stay type-safe.
- To add another style, add its folder with the same exports, extend `stylePresets` in `.storybook/style-preset-context.ts`, add the toolbar item in `.storybook/preview.tsx`, and add the style to the maps in `preset-preview.tsx`.
- Token presets and dark mode are separate Storybook globals (`Preset` and `Theme`) and apply through CSS variables and the `dark` class; the `Style` global selects `styleUi[stylePreset]` in `.storybook/preview.tsx`, which drives `BlockUiContext` for `Hero`, `FeatureGrid`, `Cta`, and the component set `PresetPreview` renders.
- `style-ui.ts` maps every style to the shared `StyleUi` shape defined by `src/components/block-ui-context.ts`; every `styles/<style>/index.ts` must export the same components plus `buttonVariants`.
- `PresetPreview` is a story-only showcase; keep its `play` interaction ending in the default visible state so opening the story shows the initial layout.
