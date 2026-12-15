import * as React from 'react'
import { BlockUiContext } from '@/components/block-ui-context'
import type { TestimonialItem } from './testimonials-types'
import { TestimonialQuoteMark, TestimonialRating } from './testimonials-parts'

function CarouselTestimonials({
  items,
  mediaStyle,
  quoteIcon,
  closingQuoteIcon,
  previousIcon,
  nextIcon,
  previousLabel,
  nextLabel,
}: {
  items: TestimonialItem[]
  mediaStyle: 'stacked' | 'peek'
  quoteIcon?: React.ReactNode
  closingQuoteIcon?: React.ReactNode
  previousIcon?: React.ReactNode
  nextIcon?: React.ReactNode
  previousLabel: string
  nextLabel: string
}) {
  const { Button } = React.useContext(BlockUiContext)
  const [activeIndex, setActiveIndex] = React.useState(0)
  const activeItem = items[activeIndex] ?? items[0]
  const nextItem =
    items.length > 1 ? items[(activeIndex + 1) % items.length] : undefined

  if (!activeItem) {
    return null
  }

  const goPrevious = () =>
    setActiveIndex((index) => (index - 1 + items.length) % items.length)
  const goNext = () => setActiveIndex((index) => (index + 1) % items.length)

  return (
    <div
      data-slot="testimonial-carousel"
      data-media-style={mediaStyle}
      className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16"
    >
      <div className="flex flex-col gap-6">
        <figure
          data-slot="testimonial-carousel-quote"
          className="flex flex-col gap-4"
        >
          <TestimonialQuoteMark icon={quoteIcon} position="open" />
          <blockquote className="font-heading text-2xl leading-snug font-medium tracking-tight text-balance sm:text-3xl">
            {activeItem.quote}
          </blockquote>
          <TestimonialQuoteMark icon={closingQuoteIcon} position="close" />
        </figure>
        <div
          data-slot="testimonial-carousel-controls"
          className="flex items-center gap-2"
        >
          <Button
            type="button"
            variant="outline"
            size="icon-sm"
            className="rounded-full"
            aria-label={previousLabel}
            onClick={goPrevious}
          >
            {previousIcon}
          </Button>
          <Button
            type="button"
            variant="outline"
            size="icon-sm"
            className="rounded-full"
            aria-label={nextLabel}
            onClick={goNext}
          >
            {nextIcon}
          </Button>
        </div>
      </div>

      {mediaStyle === 'stacked' ? (
        <div
          data-slot="testimonial-media"
          className="relative mx-auto w-full max-w-md pr-4"
        >
          <div
            aria-hidden="true"
            className="absolute inset-y-8 right-0 left-10 rotate-2 rounded-2xl bg-muted ring-1 ring-foreground/10"
          />
          <div
            aria-hidden="true"
            className="absolute inset-y-4 right-1 left-5 rotate-1 rounded-2xl bg-secondary ring-1 ring-foreground/10"
          />
          <figure className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-muted ring-1 ring-foreground/20">
            <div className="absolute inset-0 [&_img]:size-full [&_img]:object-cover [&>*]:size-full">
              {activeItem.media}
            </div>
            <figcaption className="absolute inset-x-4 bottom-4 rounded-xl bg-background/95 p-4 text-foreground ring-1 ring-foreground/10">
              <span className="text-sm font-medium">
                {activeItem.name}
                {activeItem.role ? `, ${activeItem.role}` : ''}
              </span>
              {activeItem.company ? (
                <span className="block text-xs text-muted-foreground">
                  {activeItem.company}
                </span>
              ) : null}
              <TestimonialRating
                rating={activeItem.rating}
                className="mt-2 text-foreground"
              />
            </figcaption>
          </figure>
        </div>
      ) : (
        <div
          data-slot="testimonial-media"
          className="flex items-end gap-3 overflow-hidden"
        >
          <figure className="relative aspect-[4/5] w-[84%] shrink-0 overflow-hidden rounded-2xl bg-muted ring-1 ring-foreground/20">
            <div className="absolute inset-0 [&_img]:size-full [&_img]:object-cover [&>*]:size-full">
              {activeItem.media}
            </div>
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-foreground/90 via-foreground/20 to-transparent"
            />
            <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5 text-background">
              <div className="flex min-w-0 flex-col gap-0.5">
                <span className="text-sm font-medium">
                  {activeItem.name}
                  {activeItem.role ? `, ${activeItem.role}` : ''}
                </span>
                {activeItem.date ? (
                  <span className="text-xs text-background/80">
                    {activeItem.date}
                  </span>
                ) : null}
              </div>
              <TestimonialRating
                rating={activeItem.rating}
                className="pb-0.5 text-background"
              />
            </figcaption>
          </figure>
          {nextItem ? (
            <div
              aria-hidden="true"
              data-slot="testimonial-carousel-peek"
              className="relative aspect-[4/5] w-[26%] shrink-0 overflow-hidden rounded-2xl bg-muted ring-1 ring-foreground/20 [&_img]:size-full [&_img]:object-cover [&>*]:size-full"
            >
              {nextItem.media}
            </div>
          ) : null}
        </div>
      )}
    </div>
  )
}

export { CarouselTestimonials }
