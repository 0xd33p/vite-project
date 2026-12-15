import * as React from 'react'
import type { TestimonialItem } from './testimonials-types'
import {
  TestimonialAvatar,
  TestimonialIdentity,
  TestimonialQuoteMark,
  TestimonialRating,
} from './testimonials-parts'

function QuoteTestimonial({
  item,
  quoteIcon,
  closingQuoteIcon,
}: {
  item: TestimonialItem
  quoteIcon?: React.ReactNode
  closingQuoteIcon?: React.ReactNode
}) {
  return (
    <figure
      data-slot="testimonial-quote"
      className="flex max-w-2xl flex-col gap-4"
    >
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
    </figure>
  )
}

function CenteredQuoteTestimonial({
  item,
  quoteIcon,
}: {
  item: TestimonialItem
  quoteIcon?: React.ReactNode
}) {
  const meta = [item.company, item.date].filter(Boolean).join(', ')

  return (
    <figure
      data-slot="testimonial-centered"
      className="mx-auto flex max-w-3xl flex-col items-center gap-5 text-center"
    >
      <TestimonialQuoteMark
        icon={quoteIcon}
        position="open"
        className="justify-center"
      />
      <blockquote className="font-heading text-2xl leading-snug font-medium tracking-tight text-balance sm:text-3xl">
        {item.quote}
      </blockquote>
      <figcaption className="flex flex-col items-center gap-2">
        <TestimonialAvatar item={item} size="sm" />
        <div className="flex flex-col gap-0.5">
          <span className="text-sm font-medium">
            {item.name}
            {item.role ? `, ${item.role}` : ''}
          </span>
          {meta ? (
            <span className="text-xs text-muted-foreground">{meta}</span>
          ) : null}
        </div>
        <TestimonialRating rating={item.rating} className="mt-1" />
      </figcaption>
    </figure>
  )
}

function SpotlightTestimonial({ item }: { item: TestimonialItem }) {
  return (
    <figure
      data-slot="testimonial-spotlight"
      className="mx-auto flex max-w-3xl flex-col items-center gap-6 text-center"
    >
      <TestimonialRating rating={item.rating} />
      <blockquote className="font-heading text-2xl leading-snug font-medium text-balance sm:text-3xl">
        {item.quote}
      </blockquote>
      <figcaption className="text-left">
        <TestimonialIdentity item={item} size="lg" />
      </figcaption>
    </figure>
  )
}

export { CenteredQuoteTestimonial, QuoteTestimonial, SpotlightTestimonial }
