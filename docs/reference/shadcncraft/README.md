# shadcncraft reference screenshots

Internal visual reference captured from <https://storybook.shadcncraft.com/> on 2026-12-15.

- Viewport: 1440 x 900, full-page screenshots, JPEG quality 82.
- Scope: every `Blocks/Pro *` and `Components/Pro *` story from the source Storybook.
- Count: 217 screenshots, 0 failures.
- Index: `manifest.json` records `id`, `title`, `name`, `path`, `width`, `height`, and `bytes` for every capture.
- Path shape: `<domain>/<group>/<category>/<variant>/<story>.jpg`, for example `blocks/pro-marketing/heroes/hero-1/hero-1.jpg` or `components/pro-application/metric-card/metric-card-1/trend-down.jpg`.

## Groups

| Group                        | Screenshots |
| ---------------------------- | ----------: |
| `blocks/pro-marketing`       |         121 |
| `blocks/pro-application`     |          27 |
| `blocks/pro-e-commerce`      |          23 |
| `components/pro-marketing`   |          12 |
| `components/pro-application` |          27 |
| `components/pro-e-commerce`  |           7 |

## Usage

These images are reference material for layout and variant work. Do not copy source code or markup from the source Storybook. Implement the same visual ideas with the project's own typed blocks, `Container`, `Section`, semantic tokens, `BlockUiContext`, and co-located stories.

Read the matching category folder before changing a block. For example:

- Marketing hero and banner variants: `blocks/pro-marketing/heroes/`, `blocks/pro-marketing/banners/`
- Pricing, testimonials, FAQ, footer, navigation: `blocks/pro-marketing/pricing/`, `blocks/pro-marketing/testimonials/`, `blocks/pro-marketing/faqs/`, `blocks/pro-marketing/footers/`, `blocks/pro-marketing/top-navigation/`
- Application headers, activity, uploads, progress, multistep: `blocks/pro-application/headers/`, `blocks/pro-application/activity-feed/`, `blocks/pro-application/file-uploads/`, `blocks/pro-application/progress/`, `blocks/pro-application/multistep/`
- E-commerce product and cart flows: `blocks/pro-e-commerce/product-list/`, `blocks/pro-e-commerce/product-details/`, `blocks/pro-e-commerce/product-category/`, `blocks/pro-e-commerce/shopping-cart/`, `blocks/pro-e-commerce/checkout/`

`manifest.json` is generated from the live Storybook index and is the source of truth for category names and story labels.
