import * as React from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { StarIcon, Tick02Icon } from '@hugeicons/core-free-icons'
import { ProductDetails } from './product-details'
import type {
  ProductBreadcrumb,
  ProductDetailsProps,
  ProductImage,
  ProductOption,
  ProductQuestions,
  ProductSection,
} from './product-details'

function GalleryArt({ label }: { label: string }) {
  return (
    <div className="flex size-full items-center justify-center bg-gradient-to-br from-muted to-secondary">
      <span className="font-heading text-4xl font-semibold text-muted-foreground/60">
        {label}
      </span>
    </div>
  )
}

const featureIcon = (
  <HugeiconsIcon icon={Tick02Icon} strokeWidth={2} className="size-4" />
)

const images: ProductImage[] = [
  {
    alt: 'Studio Headphones front view',
    content: <GalleryArt label="Front" />,
  },
  { alt: 'Studio Headphones side view', content: <GalleryArt label="Side" /> },
  {
    alt: 'Studio Headphones folded',
    content: <GalleryArt label="Folded" />,
  },
  {
    alt: 'Studio Headphones detail',
    content: <GalleryArt label="Detail" />,
  },
]

const rating = (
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
    <span>1.2k+ reviews</span>
  </>
)

const options: ProductOption[] = [
  {
    label: 'Size',
    values: [
      { label: 'XXS' },
      { label: 'XS' },
      { label: 'S' },
      { label: 'M' },
      { label: 'L', selected: true },
      { label: 'XL' },
    ],
  },
  {
    label: 'Color',
    display: 'swatches',
    values: [
      { label: 'White', tone: 'background', selected: true },
      { label: 'Black', tone: 'foreground' },
      { label: 'Blue', tone: 'primary' },
      { label: 'Cream', tone: 'secondary' },
    ],
  },
]

const breadcrumbs: ProductBreadcrumb[] = [
  { label: 'New Arrivals', href: '#new-arrivals' },
  { label: 'Summer', href: '#summer' },
  { label: 'Short Sleeves' },
]

const sections: ProductSection[] = [
  {
    id: 'composition',
    title: 'Composition & care',
    content:
      'Made from 100% organic cotton. Machine wash cold and dry flat to keep its shape.',
  },
  {
    id: 'shipping',
    title: 'Shipping',
    content:
      'Free standard shipping on orders over $75. Express delivery arrives in two business days.',
  },
  {
    id: 'returns',
    title: 'Returns',
    content:
      'Returns are accepted within 30 days in original condition with the order confirmation.',
  },
]

const questions: ProductQuestions = {
  title: 'FAQs',
  items: [
    {
      id: 'composition',
      question: 'Composition & care',
      answer: 'Made from 100% organic cotton. Machine wash cold and dry flat.',
    },
    {
      id: 'size',
      question: 'What is my size',
      answer:
        'This style fits true to size with a relaxed shoulder. Size down for a closer fit.',
    },
    {
      id: 'shipping',
      question: 'Shipping',
      answer: 'Orders ship within one business day from our local warehouse.',
    },
    {
      id: 'replacement',
      question: 'Crash replacement',
      answer:
        'Contact support with your order number and we will arrange a replacement.',
    },
    {
      id: 'returns',
      question: 'Returns',
      answer: 'Returns are free within 30 days of delivery.',
    },
    {
      id: 'terms',
      question: 'Terms & conditions',
      answer: 'Full terms are available at checkout before placing your order.',
    },
  ],
}

function InteractiveDetails(args: ProductDetailsProps) {
  const [quantity, setQuantity] = React.useState(1)
  const [selectedOptions, setSelectedOptions] = React.useState<
    Record<string, string>
  >({})

  const nextOptions = args.options?.map((option) => ({
    ...option,
    values: option.values.map((value) => ({
      ...value,
      selected: selectedOptions[option.label]
        ? selectedOptions[option.label] === value.label
        : value.selected,
    })),
  }))

  return (
    <ProductDetails
      {...args}
      options={nextOptions}
      quantity={{
        value: quantity,
        decreaseLabel: 'Decrease quantity',
        increaseLabel: 'Increase quantity',
        onChange: setQuantity,
      }}
      onOptionSelect={(optionLabel, valueLabel) =>
        setSelectedOptions((current) => ({
          ...current,
          [optionLabel]: valueLabel,
        }))
      }
    />
  )
}

const longContent: Partial<ProductDetailsProps> = {
  title:
    'Studio Monitoring Headphones with Replaceable Ear Cushions and Detachable Cable',
  description:
    'Closed-back headphones tuned for long editing sessions, with replaceable memory foam ear cushions, a detachable braided cable, and a hard travel case. Designed to stay comfortable through extended listening and detailed enough for mixing work.',
  notice:
    'Free shipping on orders over $75. Returns accepted within 30 days in original condition with the order confirmation.',
  rating,
  breadcrumbs,
  options,
  sections,
  images: images.slice(0, 4),
  features: [
    '40mm drivers with balanced response across the full frequency range',
    'Replaceable memory foam ear cushions with breathable fabric covers',
    'Detachable braided cable with locking connectors and inline controls',
    'Two-year limited warranty covering drivers, hinges, and cable connections',
  ],
}

export {
  breadcrumbs,
  featureIcon,
  images,
  InteractiveDetails,
  longContent,
  options,
  questions,
  rating,
  sections,
}
