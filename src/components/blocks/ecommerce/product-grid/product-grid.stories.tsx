import preview from '../../../../../.storybook/preview'
import { expect, fn } from 'storybook/test'
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
} from '@/components/ui/empty'
import { ProductGrid } from './product-grid'
import { longProducts, products, richProducts } from './product-grid-fixtures'

const addToCart = fn()
const previousPage = fn()
const nextPage = fn()

const meta = preview.meta({
  title: 'Blocks/E-Commerce/Product List/Product Grid',
  component: ProductGrid,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen' },
  args: {
    eyebrow: 'Shop',
    title: 'Workspace essentials',
    description: 'Thoughtfully designed accessories for a focused desk setup.',
    products: products.slice(0, 3),
    columns: 'three',
    variant: 'default',
    align: 'left',
  },
})

export const Default = meta.story({
  render: (args) => (
    <ProductGrid
      {...args}
      products={args.products.map((product, index) =>
        index === 0 && product.action
          ? {
              ...product,
              action: {
                ...product.action,
                onClick: (event) => {
                  event.preventDefault()
                  addToCart(event)
                },
              },
            }
          : product,
      )}
    />
  ),
  play: async ({ canvas, userEvent }) => {
    addToCart.mockClear()
    const actions = canvas.getAllByRole('link', { name: 'Add to cart' })
    await expect(actions[0]).toHaveAttribute('href', '#cart')
    await userEvent.click(actions[0]!)
    await expect(addToCart).toHaveBeenCalledOnce()
  },
})

export const WithBadges = meta.story({
  args: {
    columns: 'four',
    products: products.map((product, index) => ({
      ...product,
      badge: ['New', 'Sale', 'Best seller', 'Limited'][index] ?? 'New',
      compareAtPrice: index === 1 ? '$109' : undefined,
    })),
  },
})

export const WithoutMedia = meta.story({
  args: {
    products: products.map((product) => ({
      id: product.id,
      name: product.name,
      category: product.category,
      price: product.price,
      compareAtPrice: product.compareAtPrice,
      badge: product.badge,
      href: product.href,
      action: product.action,
    })),
  },
})

export const Plain = meta.story({
  args: {
    title: 'Summer collection',
    eyebrow: undefined,
    description: undefined,
    columns: 'four',
    variant: 'plain',
    products: richProducts,
    controls: {
      previousLabel: 'Previous products',
      nextLabel: 'Next products',
      onPrevious: () => previousPage(),
      onNext: () => nextPage(),
      disablePrevious: true,
    },
  },
  play: async ({ canvas, userEvent }) => {
    previousPage.mockClear()
    nextPage.mockClear()
    const previous = canvas.getByRole('button', {
      name: 'Previous products',
    })
    await expect(previous).toBeDisabled()
    await userEvent.click(canvas.getByRole('button', { name: 'Next products' }))
    await expect(nextPage).toHaveBeenCalledOnce()
    await expect(previousPage).not.toHaveBeenCalled()
  },
})

export const Centered = meta.story({
  args: {
    align: 'center',
    variant: 'centered',
    columns: 'three',
    products: richProducts.slice(0, 3),
  },
})

export const Detailed = meta.story({
  args: {
    variant: 'detailed',
    columns: 'four',
    products: richProducts,
  },
})

export const LongContent = meta.story({
  args: {
    title: 'New arrivals for the long working week',
    description:
      'A complete collection of accessories tested across desks, studios, and home offices for every season.',
    variant: 'plain',
    columns: 'three',
    products: longProducts,
  },
})

export const EmptyState = meta.story({
  name: 'Empty',
  args: {
    products: [],
  },
  render: (args) => (
    <ProductGrid
      {...args}
      emptyState={
        <Empty>
          <EmptyHeader>
            <EmptyTitle>No products found</EmptyTitle>
            <EmptyDescription>
              Add products or adjust the active filters to populate this grid.
            </EmptyDescription>
          </EmptyHeader>
        </Empty>
      }
    />
  ),
})
