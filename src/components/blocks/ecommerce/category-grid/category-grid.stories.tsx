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
    name: 'Audio',
    description: 'Headphones, speakers, and desk microphones.',
    count: '12 items',
    href: '#audio',
    icon: <HugeiconsIcon icon={Analytics01Icon} strokeWidth={2} />,
  },
  {
    name: 'Accessories',
    description: 'Keyboards, mice, and everyday desk tools.',
    count: '24 items',
    href: '#accessories',
    icon: <HugeiconsIcon icon={Rocket01Icon} strokeWidth={2} />,
  },
  {
    name: 'Office',
    description: 'Lamps, stands, and workspace organization.',
    count: '18 items',
    href: '#office',
    icon: <HugeiconsIcon icon={FlashIcon} strokeWidth={2} />,
  },
]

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
    const link = canvas.getByRole('link', { name: /audio/i })
    await expect(link).toHaveAttribute('href', '#audio')
    await userEvent.click(link)
    await expect(categoryClick).toHaveBeenCalledOnce()
  },
})

export const WithImages = meta.story({
  render: (args) => (
    <CategoryGrid
      {...args}
      categories={categories.map((category) => ({
        ...category,
        icon: undefined,
        image: <CategoryArt label={category.name.slice(0, 2)} />,
      }))}
    />
  ),
})

export const FourColumns = meta.story({
  render: (args) => (
    <CategoryGrid
      {...args}
      columns="four"
      categories={[
        ...categories,
        {
          name: 'Storage',
          description: 'Drive docks and cable organizers.',
          count: '9 items',
          href: '#storage',
          icon: <HugeiconsIcon icon={CloudIcon} strokeWidth={2} />,
        },
      ]}
    />
  ),
})

export const Centered = meta.story({
  args: {
    align: 'center',
    columns: 'two',
    categories: categories.slice(0, 2),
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
