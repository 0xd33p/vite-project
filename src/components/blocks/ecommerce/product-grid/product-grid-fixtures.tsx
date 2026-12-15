import { HugeiconsIcon } from '@hugeicons/react'
import { StarIcon } from '@hugeicons/core-free-icons'
import type { ProductItem } from './product-grid'

function ProductArt({ label }: { label: string }) {
  return (
    <div className="flex size-full items-center justify-center bg-gradient-to-br from-muted to-secondary">
      <span className="font-heading text-2xl font-semibold text-muted-foreground/60">
        {label}
      </span>
    </div>
  )
}

function Rating({ value }: { value: string }) {
  return (
    <>
      <span className="flex items-center gap-0.5" aria-hidden="true">
        {Array.from({ length: 5 }, (_, index) => (
          <HugeiconsIcon
            key={index}
            icon={StarIcon}
            strokeWidth={2}
            className="size-3.5 fill-current"
          />
        ))}
      </span>
      <span>{value}</span>
    </>
  )
}

const swatches = [
  { label: 'White', tone: 'background' as const },
  { label: 'Black', tone: 'foreground' as const },
  { label: 'Blue', tone: 'primary' as const },
  { label: 'Cream', tone: 'secondary' as const },
]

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

const richProducts: ProductItem[] = [
  {
    ...products[0]!,
    badge: 'Sale',
    rating: <Rating value="5.0" />,
    description: 'Minimalist white T-shirt short sleeves.',
    swatches,
  },
  {
    ...products[1]!,
    badge: 'Sale',
    rating: <Rating value="5.0" />,
    description: 'Knitted socks with ribbed cuffs.',
    swatches,
  },
  {
    ...products[2]!,
    badge: 'Sale',
    rating: <Rating value="4.2" />,
    description: 'T-shirt with a round neckline.',
    swatches,
  },
  {
    ...products[3]!,
    badge: 'Sale',
    rating: <Rating value="4.3" />,
    description: 'Sneaker with textured pattern.',
    swatches,
  },
]

const longProducts: ProductItem[] = [
  {
    ...richProducts[0]!,
    name: 'Studio Monitoring Headphones with Replaceable Ear Cushions',
    description:
      'Closed-back headphones with balanced drivers, detachable braided cable, and a hard travel case for long editing sessions.',
    price: '$1,429',
    compareAtPrice: '$1,699',
  },
  {
    ...richProducts[1]!,
    name: 'Mechanical Keyboard with Hot-Swappable Tactile Switches',
    description:
      'Compact aluminum keyboard with programmable layers, PBT keycaps, and adjustable feet for all-day typing comfort.',
    price: '$289',
  },
  {
    ...richProducts[2]!,
    name: 'Adjustable Desk Lamp with Warm and Cool Light Modes',
    description:
      'Dimmable LED desk lamp with a weighted base, touch controls, and a wide articulated arm for large work surfaces.',
    price: '$164',
  },
]

export { longProducts, ProductArt, products, Rating, richProducts, swatches }
