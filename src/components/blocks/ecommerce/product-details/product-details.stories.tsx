import preview from '../../../../../.storybook/preview'
import { expect, fn } from 'storybook/test'
import { ProductDetails } from './product-details'
import {
  breadcrumbs,
  featureIcon,
  images,
  InteractiveDetails,
  longContent,
  options,
  questions,
  rating,
  sections,
} from './product-details-fixtures'

const addToCart = fn()
const galleryPrevious = fn()
const galleryNext = fn()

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
    featureIcon,
    images: images.slice(0, 3),
    layout: 'split',
    thumbnailPosition: 'below',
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

export const WithOptionsAndBreadcrumbs = meta.story({
  args: {
    breadcrumbs,
    rating,
    options,
    sections,
    images: images.slice(0, 4),
  },
  render: (args) => <InteractiveDetails {...args} />,
  play: async ({ canvas, userEvent }) => {
    const decrease = canvas.getByRole('button', {
      name: 'Decrease quantity',
    })
    await expect(decrease).toBeDisabled()
    await userEvent.click(
      canvas.getByRole('button', { name: 'Increase quantity' }),
    )
    await expect(canvas.getByText('2')).toBeVisible()
    await userEvent.click(
      canvas.getByRole('button', { name: 'Increase quantity' }),
    )
    await expect(canvas.getByText('3')).toBeVisible()
    const medium = canvas.getByRole('button', { name: 'M' })
    const large = canvas.getByRole('button', { name: 'L' })
    await userEvent.click(medium)
    await expect(medium).toHaveAttribute('aria-pressed', 'true')
    await expect(large).toHaveAttribute('aria-pressed', 'false')
    await userEvent.click(canvas.getByRole('button', { name: 'Black' }))
    await expect(canvas.getByRole('button', { name: 'Black' })).toHaveAttribute(
      'aria-pressed',
      'true',
    )
    await userEvent.click(
      canvas.getByRole('button', { name: 'Composition & care' }),
    )
    await expect(
      canvas.getByRole('button', { name: 'Composition & care' }),
    ).toHaveAttribute('aria-expanded', 'true')
  },
})

export const SideThumbnails = meta.story({
  args: {
    thumbnailPosition: 'side',
    rating,
    options,
    images: images.slice(0, 4),
  },
  play: async ({ canvas, userEvent }) => {
    const second = canvas.getByRole('button', {
      name: /show image 2: studio headphones side view/i,
    })
    await userEvent.click(second)
    await expect(
      canvas.getByRole('img', { name: 'Studio Headphones side view' }),
    ).toHaveAttribute('data-index', '1')
  },
})

export const OverviewLayout = meta.story({
  name: 'Overview',
  args: {
    layout: 'overview',
    rating,
    options,
    images: images.slice(0, 4),
  },
  render: (args) => <InteractiveDetails {...args} />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'M' }))
    await expect(canvas.getByRole('button', { name: 'M' })).toHaveAttribute(
      'aria-pressed',
      'true',
    )
    await expect(
      canvas.getByRole('img', { name: 'Studio Headphones detail' }),
    ).toBeVisible()
  },
})

export const ShowcaseWithQuestions = meta.story({
  args: {
    rating,
    images: images.slice(0, 4),
    questions,
    galleryNavigation: {
      previousLabel: 'Previous image',
      nextLabel: 'Next image',
      onPrevious: () => galleryPrevious(),
      onNext: () => galleryNext(),
    },
  },
  play: async ({ canvas, userEvent }) => {
    galleryPrevious.mockClear()
    galleryNext.mockClear()
    const main = canvas.getByRole('img', {
      name: 'Studio Headphones front view',
    })
    await userEvent.click(canvas.getByRole('button', { name: 'Next image' }))
    await expect(main).toHaveAttribute('data-index', '1')
    await expect(main).toHaveAccessibleName('Studio Headphones side view')
    await expect(galleryNext).toHaveBeenCalledOnce()
    await userEvent.click(
      canvas.getByRole('button', { name: 'Previous image' }),
    )
    await expect(main).toHaveAttribute('data-index', '0')
    await expect(galleryPrevious).toHaveBeenCalledOnce()
  },
})

export const TriptychLayout = meta.story({
  name: 'Triptych',
  args: {
    layout: 'triptych',
    rating,
    options,
    images: images.slice(0, 1),
    questions,
  },
  render: (args) => <InteractiveDetails {...args} />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'XL' }))
    await expect(canvas.getByRole('button', { name: 'XL' })).toHaveAttribute(
      'aria-pressed',
      'true',
    )
    await userEvent.click(
      canvas.getByRole('button', { name: 'Increase quantity' }),
    )
    await expect(canvas.getByText('2')).toBeVisible()
  },
})

export const LongContent = meta.story({
  args: longContent,
})
