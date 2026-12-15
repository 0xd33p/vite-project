import type * as React from 'react'
import type { BlockAction } from '../../types'

type TestimonialItem = {
  quote: string
  name: string
  role?: string
  company?: string
  date?: string
  title?: string
  avatar?: React.ReactNode
  media?: React.ReactNode
  rating?: React.ReactNode
  action?: BlockAction
}

type TestimonialsLayout =
  | 'quote'
  | 'centered'
  | 'split'
  | 'panel'
  | 'carousel'
  | 'showcase'
  | 'collection'
  | 'grid'
  | 'cards'
  | 'featured'
  | 'spotlight'
  | 'media'

type TestimonialsProps = Omit<
  React.ComponentProps<'section'>,
  'title' | 'children'
> & {
  eyebrow?: string
  title?: string
  description?: string
  meta?: string
  brand?: React.ReactNode
  items: TestimonialItem[]
  layout?: TestimonialsLayout
  mediaStyle?: 'stacked' | 'peek'
  columns?: 'two' | 'three'
  align?: 'left' | 'center'
  quoteIcon?: React.ReactNode
  closingQuoteIcon?: React.ReactNode
  previousIcon?: React.ReactNode
  nextIcon?: React.ReactNode
  actionIcon?: React.ReactNode
  previousLabel: string
  nextLabel: string
  emptyState?: React.ReactNode
}

export type { TestimonialItem, TestimonialsLayout, TestimonialsProps }
