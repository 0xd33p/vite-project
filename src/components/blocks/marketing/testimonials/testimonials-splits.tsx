import * as React from 'react'
import { cn } from 'cn'
import { BlockUiContext } from '@/components/block-ui-context'
import type { TestimonialItem } from './testimonials-types'
import {
  TestimonialIdentity,
  TestimonialQuoteMark,
  TestimonialRating,
} from './testimonials-parts'

function SplitTestimonial({
  item,
  quoteIcon,
  closingQuoteIcon,
}: {
  item: TestimonialItem
  quoteIcon?: React.ReactNode
  closingQuoteIcon?: React.ReactNode
}) {
  return (
    <div
      data-slot="testimonial-split"
      className={cn(
        'grid items-center gap-8 lg:gap-16',
        item.media && 'lg:grid-cols-2',
      )}
    >
      <figure className="flex flex-col gap-4">
        <TestimonialQuoteMark icon={quoteIcon} position="open" />
        <blockquote className="font-heading text-2xl leading-snug font-medium tracking-tight text-balance sm:text-3xl">
          {item.quote}
        </blockquote>
        <TestimonialQuoteMark icon={closingQuoteIcon} position="close" />
      </figure>
      {item.media ? (
        <figure
          data-slot="testimonial-media"
          className="relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden rounded-2xl bg-muted ring-1 ring-foreground/10"
        >
          <div className="absolute inset-0 [&_img]:size-full [&_img]:object-cover [&>*]:size-full">
            {item.media}
          </div>
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-foreground/90 via-foreground/30 to-transparent"
          />
          <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5 text-background">
            <div className="flex min-w-0 flex-col gap-0.5">
              <span className="text-sm font-medium">
                {item.name}
                {item.role ? `, ${item.role}` : ''}
              </span>
              {item.company ? (
                <span className="text-xs text-background/80">
                  {item.company}
                </span>
              ) : null}
            </div>
            <TestimonialRating
              rating={item.rating}
              className="pb-0.5 text-background"
            />
          </figcaption>
        </figure>
      ) : null}
    </div>
  )
}

function PanelTestimonial({
  item,
  quoteIcon,
  closingQuoteIcon,
}: {
  item: TestimonialItem
  quoteIcon?: React.ReactNode
  closingQuoteIcon?: React.ReactNode
}) {
  const { Card } = React.useContext(BlockUiContext)

  return (
    <Card
      data-slot="testimonial-panel"
      className={cn('grid gap-0 p-0 py-0', item.media && 'md:grid-cols-2')}
    >
      <figure className="flex flex-col justify-center gap-4 bg-muted/40 p-8 sm:p-10 lg:p-12">
        <TestimonialQuoteMark icon={quoteIcon} position="open" />
        <blockquote className="font-heading text-2xl leading-snug font-medium tracking-tight text-balance sm:text-3xl">
          {item.quote}
        </blockquote>
        <TestimonialQuoteMark
          icon={closingQuoteIcon}
          position="close"
          className="self-end"
        />
        <figcaption>
          <TestimonialIdentity item={item} showDate />
        </figcaption>
        <TestimonialRating rating={item.rating} />
      </figure>
      {item.media ? (
        <div
          data-slot="testimonial-media"
          className="relative min-h-80 overflow-hidden bg-muted [&_img]:size-full [&_img]:object-cover [&>*]:size-full"
        >
          {item.media}
        </div>
      ) : null}
    </Card>
  )
}

export { PanelTestimonial, SplitTestimonial }
