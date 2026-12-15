import * as React from 'react'
import { cn } from 'cn'
import { BlockUiContext } from '@/components/block-ui-context'
import type { TestimonialItem } from './testimonials-types'
import { TestimonialRating } from './testimonials-parts'

function ShowcaseHeader({
  eyebrow,
  title,
  description,
  meta,
  brand,
  align,
}: {
  eyebrow?: string
  title?: string
  description?: string
  meta?: string
  brand?: React.ReactNode
  align: 'left' | 'center'
}) {
  const { Badge } = React.useContext(BlockUiContext)

  if (align === 'center') {
    return (
      <div
        data-slot="testimonial-showcase-header"
        className="flex flex-col items-center gap-4 text-center"
      >
        {brand ? (
          <div
            data-slot="testimonial-brand"
            className="flex items-center gap-2 [&_svg:not([class*='size-'])]:size-5"
          >
            {brand}
          </div>
        ) : null}
        {title ? (
          <h2 className="max-w-2xl font-heading text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
            {title}
          </h2>
        ) : null}
        {description ? (
          <p className="max-w-xl text-muted-foreground">{description}</p>
        ) : null}
        {meta ? <p className="text-xs text-muted-foreground">{meta}</p> : null}
      </div>
    )
  }

  return (
    <div
      data-slot="testimonial-showcase-header"
      className="grid gap-6 md:grid-cols-[minmax(0,1fr)_auto] md:items-start"
    >
      <div className="flex max-w-2xl flex-col gap-3">
        {eyebrow ? (
          <Badge variant="secondary" className="w-fit">
            {eyebrow}
          </Badge>
        ) : null}
        {title ? (
          <h2 className="font-heading text-2xl leading-snug font-semibold tracking-tight text-balance sm:text-3xl">
            {title}
          </h2>
        ) : null}
        {meta ? <p className="text-xs text-muted-foreground">{meta}</p> : null}
      </div>
      {brand ? (
        <div
          data-slot="testimonial-brand"
          className="flex items-center gap-2 md:justify-self-end [&_svg:not([class*='size-'])]:size-5"
        >
          {brand}
        </div>
      ) : null}
    </div>
  )
}

function ShowcaseCards({
  items,
  align,
}: {
  items: TestimonialItem[]
  align: 'left' | 'center'
}) {
  const centered = align === 'center'

  return (
    <div
      data-slot="testimonial-showcase-cards"
      className="grid grid-cols-2 gap-4 lg:grid-cols-4"
    >
      {items.map((item, index) => (
        <figure
          key={`${item.name}-${index}`}
          data-slot="testimonial-showcase-card"
          className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-muted ring-1 ring-foreground/10"
        >
          <div className="absolute inset-0 [&_img]:size-full [&_img]:object-cover [&>*]:size-full">
            {item.media}
          </div>
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-foreground/95 via-foreground/35 to-transparent"
          />
          <figcaption className="absolute inset-x-0 bottom-0 flex flex-col gap-2 p-4 text-background">
            {centered ? (
              <>
                <span className="text-sm leading-snug font-medium">
                  {item.name}
                  {item.role ? `, ${item.role}` : ''}
                </span>
                <TestimonialRating
                  rating={item.rating}
                  className="text-background"
                />
              </>
            ) : (
              <>
                <TestimonialRating
                  rating={item.rating}
                  className="text-background"
                />
                <div className="flex flex-col gap-0.5">
                  <span className="text-sm font-medium">{item.name}</span>
                  {item.role ? (
                    <span className="text-xs text-background/80">
                      {item.role}
                    </span>
                  ) : null}
                </div>
              </>
            )}
          </figcaption>
        </figure>
      ))}
    </div>
  )
}

function CollectionCards({
  items,
  actionIcon,
}: {
  items: TestimonialItem[]
  actionIcon?: React.ReactNode
}) {
  const { buttonVariants } = React.useContext(BlockUiContext)

  return (
    <div
      data-slot="testimonial-collection"
      className="grid gap-5 md:grid-cols-3"
    >
      {items.map((item, index) => (
        <article
          key={`${item.name}-${index}`}
          data-slot="testimonial-collection-card"
          className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-muted ring-1 ring-foreground/10"
        >
          <div className="absolute inset-0 [&_img]:size-full [&_img]:object-cover [&>*]:size-full">
            {item.media}
          </div>
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-foreground/85 via-foreground/40 to-foreground/90"
          />
          <div className="relative flex h-full flex-col justify-between p-5 text-background">
            <h3 className="font-heading text-xl font-medium tracking-tight">
              {item.title ?? item.name}
            </h3>
            <div className="flex items-end justify-between gap-4">
              <blockquote className="max-w-[80%] text-sm leading-relaxed text-background/90">
                {item.quote}
              </blockquote>
              {item.action ? (
                <a
                  href={item.action.href}
                  onClick={item.action.onClick}
                  aria-label={item.action.label}
                  className={buttonVariants({
                    size: 'icon',
                    variant: 'outline',
                    className: cn(
                      'shrink-0 rounded-full border-background/50 bg-background/10 text-background hover:bg-background/20',
                    ),
                  })}
                >
                  {actionIcon}
                </a>
              ) : null}
            </div>
          </div>
        </article>
      ))}
    </div>
  )
}

export { CollectionCards, ShowcaseCards, ShowcaseHeader }
