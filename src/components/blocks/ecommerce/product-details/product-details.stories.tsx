import { HugeiconsIcon } from '@hugeicons/react'
import { Tick02Icon } from '@hugeicons/core-free-icons'
import preview from '../../../../../.storybook/preview'
import { expect, fn } from 'storybook/test'
import { ProductDetails, type ProductImage } from './product-details'

const addToCart = fn()

function GalleryArt({ label }: { label: string }) {
  return (
    <div className="flex size-full items-center justify-center bg-gradient-to-br from-muted to-secondary">
      <span className="font-heading text-4xl font-semibold text-muted-foreground/60">
        {label}
      </span>
    </div>
  )
}

const images: ProductImage[] = [
  {
    alt: 'Studio Headphones front view',
    content: <GalleryArt label="Front" />,
  },
  { alt: 'Studio Headphones side view', content: <GalleryArt label="Side" /> },
  { alt: 'Studio Headphones folded', content: <GalleryArt label="Folded" /> },
]

const meta = preview.meta({
  title: 'Blocks/E-Commerce/Product Details/Product Details',
  component: ProductDetails,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen' },
  args: {
    eyebrow: 'Audio',
    title: 'Studio Headphones',
    description:
      'Closed-back headphones tuned for long editing sessions, with replaceable ear cushions and a detachable cable.',
    price: '$129',
    features: [
      '40mm drivers with balanced response',
      'Replaceable memory foam ear cushions',
      'Detachable braided cable',
      'Two-year limited warranty',
    ],
    featureIcon: (
      <HugeiconsIcon icon={Tick02Icon} strokeWidth={2} className="size-4" />
    ),
    images,
    primaryAction: { label: 'Add to cart', href: '#cart' },
    secondaryAction: { label: 'View specifications', href: '#specs' },
  },
})

export const Default = meta.story({
  render: (args) => (
    <ProductDetails
      {...args}
      primaryAction={{
        ...args.primaryAction,
        onClick: (event) => {
          event.preventDefault()
          addToCart(event)
        },
      }}
    />
  ),
  play: async ({ canvas, userEvent }) => {
    addToCart.mockClear()
    const second = canvas.getByRole('button', {
      name: /show image 2: studio headphones side view/i,
    })
    const main = canvas.getByRole('img', {
      name: /studio headphones front view/i,
    })
    await expect(second).toHaveAttribute('aria-pressed', 'false')
    await userEvent.click(second)
    await expect(second).toHaveAttribute('aria-pressed', 'true')
    await expect(main).toHaveAttribute('data-index', '1')
    await expect(main).toHaveAccessibleName('Studio Headphones side view')
    await userEvent.click(canvas.getByRole('link', { name: 'Add to cart' }))
    await expect(addToCart).toHaveBeenCalledOnce()
  },
})

export const OnSale = meta.story({
  args: {
    badge: 'Save 20%',
    price: '$103',
    compareAtPrice: '$129',
    notice:
      'Free shipping on orders over $75. Returns accepted within 30 days.',
  },
})

export const WithoutImages = meta.story({
  args: {
    images: undefined,
  },
})

export const WithoutSecondaryAction = meta.story({
  args: {
    secondaryAction: undefined,
  },
})
