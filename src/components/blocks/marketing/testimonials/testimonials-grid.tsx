import * as React from 'react'
import { cn } from 'cn'
import { BlockUiContext } from '@/components/block-ui-context'
import type { TestimonialItem } from './testimonials-types'
import {
  TestimonialAvatar,
  TestimonialIdentity,
  TestimonialQuoteMark,
  TestimonialRating,
} from './testimonials-parts'
import { testimonialGridVariants } from './testimonials-variants'

type TestimonialGridLayout = 'cards' | 'grid' | 'featured' | 'media'

function GridCard({
  item,
  quoteIcon,
  closingQuoteIcon,
}: {
  item: TestimonialItem
  quoteIcon?: React.ReactNode
  closingQuoteIcon?: React.ReactNode
}) {
  const { Card, CardContent } = React.useContext(BlockUiContext)

  return (
    <Card data-slot="testimonial-card" className="h-full">
      <CardContent className="flex h-full flex-col gap-5">
        <TestimonialQuoteMark icon={quoteIcon} position="open" />
        <blockquote className="flex-1 text-pretty text-sm leading-relaxed text-foreground">
          {item.quote}
        </blockquote>
        <TestimonialQuoteMark
          icon={closingQuoteIcon}
          position="close"
          className="self-end"
        />
        <TestimonialIdentity item={item} />
      </CardContent>
    </Card>
  )
}

function MutedGridCard({ item }: { item: TestimonialItem }) {
  const { Card, CardContent } = React.useContext(BlockUiContext)
  const meta = [item.role, item.company].filter(Boolean).join(', ')

  return (
    <Card
      data-slot="testimonial-card"
      className="h-full gap-0 bg-muted/40 p-0 ring-0"
    >
      <CardContent className="flex h-full flex-col gap-5 p-5 sm:p-6">
        <blockquote className="flex-1 text-pretty text-sm leading-relaxed text-foreground">
          {item.quote}
        </blockquote>
        <div
          data-slot="testimonial-footer"
          className="flex items-center justify-between gap-3"
        >
          <div className="flex min-w-0 flex-col">
            <span className="text-sm font-medium">{item.name}</span>
            {meta ? (
              <span className="text-xs text-muted-foreground">{meta}</span>
            ) : null}
          </div>
          <TestimonialAvatar item={item} size="sm" />
        </div>
      </CardContent>
    </Card>
  )
}

function CollectionCard({
  item,
  media,
  featured,
}: {
  item: TestimonialItem
  media: boolean
  featured: boolean
}) {
  const { Card, CardContent, CardDescription } =
    React.useContext(BlockUiContext)
  const meta = [item.role, item.company].filter(Boolean).join(', ')

  return (
    <Card
      data-slot="testimonial-card"
      className={cn(
        'h-full',
        media && 'gap-0 overflow-hidden p-0',
        featured && 'md:col-span-2 lg:col-span-2',
      )}
    >
      {media && item.media ? (
        <div
          data-slot="testimonial-media"
          className="aspect-[4/3] w-full overflow-hidden bg-muted [&_img]:size-full [&_img]:object-cover"
        >
          {item.media}
        </div>
      ) : null}
      <CardContent
        className={cn(
          'flex h-full flex-col gap-5',
          media && 'p-(--card-spacing)',
        )}
      >
        <TestimonialRating rating={item.rating} />
        <blockquote
          className={cn(
            'flex-1 text-pretty',
            featured
              ? 'font-heading text-xl leading-snug font-medium text-foreground sm:text-2xl'
              : 'text-sm leading-relaxed text-muted-foreground',
          )}
        >
          {item.quote}
        </blockquote>
        <div className="flex items-center gap-3">
          <TestimonialAvatar item={item} size="lg" />
          <div className="flex flex-col">
            <span className="text-sm font-medium">{item.name}</span>
            {meta ? <CardDescription>{meta}</CardDescription> : null}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

function TestimonialGrid({
  layout,
  items,
  columns,
  quoteIcon,
  closingQuoteIcon,
}: {
  layout: TestimonialGridLayout
  items: TestimonialItem[]
  columns?: 'two' | 'three'
  quoteIcon?: React.ReactNode
  closingQuoteIcon?: React.ReactNode
}) {
  return (
    <div
      data-slot="testimonial-grid"
      className={cn(testimonialGridVariants({ columns }))}
    >
      {items.map((item, index) => {
        if (layout === 'cards') {
          return (
            <GridCard
              key={`${item.name}-${index}`}
              item={item}
              quoteIcon={quoteIcon}
              closingQuoteIcon={closingQuoteIcon}
            />
          )
        }
        if (layout === 'grid') {
          return <MutedGridCard key={`${item.name}-${index}`} item={item} />
        }
        return (
          <CollectionCard
            key={`${item.name}-${index}`}
            item={item}
            media={layout === 'media'}
            featured={layout === 'featured' && index === 0}
          />
        )
      })}
    </div>
  )
}

export { TestimonialGrid }
export type { TestimonialGridLayout }
