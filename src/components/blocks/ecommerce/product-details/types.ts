import type * as React from 'react'
import type { BlockAction } from '../../types'

type ProductSwatchTone = 'background' | 'foreground' | 'primary' | 'secondary'

type ProductOptionValue = {
  label: string
  selected?: boolean
  tone?: ProductSwatchTone
}

type ProductOption = {
  label: string
  display?: 'pills' | 'swatches'
  values: ProductOptionValue[]
}

type ProductQuantity = {
  value: number
  minimum?: number
  decreaseLabel: string
  increaseLabel: string
  onChange: (quantity: number) => void
}

type ProductSection = {
  id: string
  title: string
  content: React.ReactNode
}

type ProductQuestion = {
  id: string
  question: string
  answer: React.ReactNode
}

type ProductQuestions = {
  title: string
  items: ProductQuestion[]
}

type ProductImage = {
  alt: string
  content: React.ReactNode
}

type ProductGalleryNavigation = {
  previousLabel: string
  nextLabel: string
  onPrevious?: () => void
  onNext?: () => void
  disablePrevious?: boolean
  disableNext?: boolean
}

type ProductBreadcrumb = {
  label: string
  href?: string
}

type ProductDetailsLayout = 'split' | 'overview' | 'triptych'

type ProductDetailsContentProps = {
  eyebrow?: string
  title: string
  description?: React.ReactNode
  price: string
  compareAtPrice?: string
  badge?: string
  rating?: React.ReactNode
  features?: string[]
  featureIcon?: React.ReactNode
  images?: ProductImage[]
  breadcrumbs?: ProductBreadcrumb[]
  options?: ProductOption[]
  onOptionSelect?: (optionLabel: string, valueLabel: string) => void
  quantity?: ProductQuantity
  sections?: ProductSection[]
  galleryNavigation?: ProductGalleryNavigation
  thumbnailPosition?: 'below' | 'side'
  questions?: ProductQuestions
  layout?: ProductDetailsLayout
  primaryAction: BlockAction
  secondaryAction?: BlockAction
  notice?: React.ReactNode
}

type ProductDetailsProps = Omit<
  React.ComponentProps<'section'>,
  'title' | 'children'
> &
  ProductDetailsContentProps

export type {
  ProductBreadcrumb,
  ProductDetailsContentProps,
  ProductDetailsLayout,
  ProductDetailsProps,
  ProductGalleryNavigation,
  ProductImage,
  ProductOption,
  ProductOptionValue,
  ProductQuestion,
  ProductQuestions,
  ProductQuantity,
  ProductSection,
  ProductSwatchTone,
}
