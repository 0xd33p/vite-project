import preview from '../../../../../.storybook/preview'
import { expect, fn } from 'storybook/test'
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
} from '@/components/ui/empty'
import { ProductGrid, type ProductItem } from './product-grid'

const addToCart = fn()

function ProductArt({ label }: { label: string }) {
  return (
    <div className="flex size-full items-center justify-center bg-gradient-to-br from-muted to-secondary">
      <span className="font-heading text-2xl font-semibold text-muted-foreground/60">
        {label}
      </span>
    </div>
  )
}

const products: ProductItem[] = [
  {
    id: 'headphones',
    name: 'Studio Headphones',
    category: 'Audio',
    price: '$129',
    image: <ProductArt label="SH" />,
    href: '#studio-headphones',
    action: { label: 'Add to cart', href: '#cart' },
  },
  {
    id: 'keyboard',
    name: 'Mechanical Keyboard',
    category: 'Accessories',
    price: '$89',
    image: <ProductArt label="MK" />,
    href: '#mechanical-keyboard',
    action: { label: 'Add to cart', href: '#cart' },
  },
  {
    id: 'lamp',
    name: 'Desk Lamp',
    category: 'Office',
    price: '$64',
    image: <ProductArt label="DL" />,
    href: '#desk-lamp',
    action: { label: 'Add to cart', href: '#cart' },
  },
  {
    id: 'stand',
    name: 'Laptop Stand',
    category: 'Office',
    price: '$54',
    image: <ProductArt label="LS" />,
    href: '#laptop-stand',
    action: { label: 'Add to cart', href: '#cart' },
  },
]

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

export const Centered = meta.story({
  args: {
    align: 'center',
    columns: 'two',
    products: products.slice(0, 2),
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
