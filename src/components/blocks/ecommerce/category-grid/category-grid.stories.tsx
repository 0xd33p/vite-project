import { HugeiconsIcon } from '@hugeicons/react'
import {
  Analytics01Icon,
  CloudIcon,
  FlashIcon,
  Rocket01Icon,
} from '@hugeicons/core-free-icons'
import preview from '../../../../../.storybook/preview'
import { expect, fn } from 'storybook/test'
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
} from '@/components/ui/empty'
import { CategoryGrid, type CategoryItem } from './category-grid'

const categoryClick = fn()
const browseClick = fn()

function CategoryArt({ label }: { label: string }) {
  return (
    <div className="flex size-full items-center justify-center bg-gradient-to-br from-muted to-secondary">
      <span className="font-heading text-xl font-semibold text-muted-foreground/60">
        {label}
      </span>
    </div>
  )
}

const categories: CategoryItem[] = [
  {
    name: 'Last Pieces',
    description: 'Shop now before it is too late.',
    count: '12 items',
    href: '#last-pieces',
    icon: <HugeiconsIcon icon={Analytics01Icon} strokeWidth={2} />,
  },
  {
    name: 'New Arrivals',
    description: 'Discover the latest arrivals.',
    count: '24 items',
    href: '#new-arrivals',
    icon: <HugeiconsIcon icon={Rocket01Icon} strokeWidth={2} />,
  },
  {
    name: 'Accessories',
    description: 'Hats, belts, stockings, and more.',
    count: '18 items',
    href: '#accessories',
    icon: <HugeiconsIcon icon={FlashIcon} strokeWidth={2} />,
  },
  {
    name: 'Jewelry',
    description: 'Simple pieces for everyday wear.',
    count: '9 items',
    href: '#jewelry',
    icon: <HugeiconsIcon icon={CloudIcon} strokeWidth={2} />,
  },
]

const imageCategories: CategoryItem[] = categories.map((category) => ({
  ...category,
  icon: undefined,
  image: <CategoryArt label={category.name.slice(0, 2)} />,
}))

const meta = preview.meta({
  title: 'Blocks/E-Commerce/Product Category/Category Grid',
  component: CategoryGrid,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen' },
  args: {
    eyebrow: 'Categories',
    title: 'Browse by category',
    description: 'Find the right tools for every part of your workspace.',
    categories,
    columns: 'three',
    variant: 'card',
    itemAlign: 'start',
    aspect: 'landscape',
    align: 'left',
  },
})

export const Default = meta.story({
  render: (args) => (
    <CategoryGrid
      {...args}
      categories={args.categories.map((category, index) =>
        index === 0
          ? {
              ...category,
              onClick: (event) => {
                event.preventDefault()
                categoryClick(event)
              },
            }
          : category,
      )}
    />
  ),
  play: async ({ canvas, userEvent }) => {
    categoryClick.mockClear()
    const link = canvas.getByRole('link', { name: /last pieces/i })
    await expect(link).toHaveAttribute('href', '#last-pieces')
    await userEvent.click(link)
    await expect(categoryClick).toHaveBeenCalledOnce()
  },
})

export const WithImages = meta.story({
  args: {
    categories: imageCategories.slice(0, 3),
  },
})

export const FourColumns = meta.story({
  args: {
    columns: 'four',
    categories,
  },
})

export const Centered = meta.story({
  args: {
    align: 'center',
    columns: 'two',
    categories: categories.slice(0, 2),
  },
})

export const Plain = meta.story({
  args: {
    variant: 'plain',
    categories: imageCategories.slice(0, 3),
  },
})

export const Overlay = meta.story({
  args: {
    eyebrow: undefined,
    variant: 'overlay',
    aspect: 'portrait',
    categories: imageCategories.slice(0, 3),
  },
})

export const TallTiles = meta.story({
  args: {
    title: 'Categories',
    eyebrow: undefined,
    variant: 'overlay',
    columns: 'four',
    itemAlign: 'center',
    aspect: 'portrait',
    categories: imageCategories.map((category) => ({
      ...category,
      description: undefined,
      count: undefined,
    })),
  },
})

export const Bento = meta.story({
  args: {
    title: 'Categories',
    eyebrow: undefined,
    variant: 'bento',
    categories: imageCategories.slice(0, 3),
  },
})

export const Feature = meta.story({
  args: {
    title: 'Categories',
    eyebrow: undefined,
    variant: 'feature',
    categories: imageCategories.slice(0, 3),
    action: { label: 'Browse categories', href: '#categories' },
  },
  render: (args) => (
    <CategoryGrid
      {...args}
      action={
        args.action
          ? {
              ...args.action,
              onClick: (event) => {
                event.preventDefault()
                browseClick(event)
              },
            }
          : undefined
      }
    />
  ),
  play: async ({ canvas, userEvent }) => {
    browseClick.mockClear()
    await userEvent.click(
      canvas.getByRole('link', { name: 'Browse categories' }),
    )
    await expect(browseClick).toHaveBeenCalledOnce()
  },
})

export const LongContent = meta.story({
  args: {
    title: 'Shop every collection for the season',
    description:
      'Browse long category names and descriptions to check that cards keep their spacing intact.',
    variant: 'plain',
    categories: imageCategories.slice(0, 3).map((category) => ({
      ...category,
      name: `${category.name} for the home studio and office`,
      description:
        'A longer description that wraps across several lines to show how the card behaves with realistic content.',
    })),
  },
})

export const EmptyState = meta.story({
  name: 'Empty',
  args: {
    categories: [],
  },
  render: (args) => (
    <CategoryGrid
      {...args}
      emptyState={
        <Empty>
          <EmptyHeader>
            <EmptyTitle>No categories yet</EmptyTitle>
            <EmptyDescription>
              Add product categories to populate this section.
            </EmptyDescription>
          </EmptyHeader>
        </Empty>
      }
    />
  ),
})
