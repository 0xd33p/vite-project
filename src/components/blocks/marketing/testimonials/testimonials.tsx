import * as React from 'react'
import { cn } from 'cn'
import { BlockUiContext } from '@/components/block-ui-context'
import { Container } from '@/components/layout/container'
import { Section } from '@/components/layout/section'
import type {
  TestimonialItem,
  TestimonialsLayout,
  TestimonialsProps,
} from './testimonials-types'
import {
  CenteredQuoteTestimonial,
  QuoteTestimonial,
  SpotlightTestimonial,
} from './testimonials-quotes'
import { PanelTestimonial, SplitTestimonial } from './testimonials-splits'
import { CarouselTestimonials } from './testimonials-carousel'
import {
  CollectionCards,
  ShowcaseCards,
  ShowcaseHeader,
} from './testimonials-showcase'
import { TestimonialGrid } from './testimonials-grid'
import { testimonialGridVariants } from './testimonials-variants'

const quoteLayouts: TestimonialsLayout[] = [
  'quote',
  'centered',
  'split',
  'panel',
  'carousel',
]

function Testimonials({
  className,
  eyebrow,
  title,
  description,
  meta,
  brand,
  items,
  columns,
  layout = 'cards',
  mediaStyle = 'stacked',
  align = 'left',
  quoteIcon,
  closingQuoteIcon,
  previousIcon,
  nextIcon,
  actionIcon,
  previousLabel,
  nextLabel,
  emptyState,
  ...props
}: TestimonialsProps) {
  const { Badge } = React.useContext(BlockUiContext)
  const firstItem = items[0]
  const showcase = layout === 'showcase'
  const centeredHeader =
    align === 'center' || layout === 'centered' || layout === 'spotlight'
  const hasStandardHeader =
    !showcase && Boolean(eyebrow || title || description)

  const header = hasStandardHeader ? (
    <div
      data-slot="testimonial-header"
      className={cn(
        'flex max-w-2xl flex-col gap-3',
        centeredHeader && 'mx-auto items-center text-center',
      )}
    >
      {eyebrow ? <Badge variant="secondary">{eyebrow}</Badge> : null}
      {title ? (
        <h2 className="font-heading text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
          {title}
        </h2>
      ) : null}
      {description ? (
        <p className="text-muted-foreground sm:text-lg">{description}</p>
      ) : null}
    </div>
  ) : null

  const renderQuoteLayout = (item: TestimonialItem) => {
    if (layout === 'quote') {
      return (
        <QuoteTestimonial
          item={item}
          quoteIcon={quoteIcon}
          closingQuoteIcon={closingQuoteIcon}
        />
      )
    }
    if (layout === 'centered') {
      return <CenteredQuoteTestimonial item={item} quoteIcon={quoteIcon} />
    }
    if (layout === 'split') {
      return (
        <SplitTestimonial
          item={item}
          quoteIcon={quoteIcon}
          closingQuoteIcon={closingQuoteIcon}
        />
      )
    }
    if (layout === 'panel') {
      return (
        <PanelTestimonial
          item={item}
          quoteIcon={quoteIcon}
          closingQuoteIcon={closingQuoteIcon}
        />
      )
    }
    return null
  }

  const body =
    items.length === 0 ? (
      emptyState
    ) : quoteLayouts.includes(layout) && firstItem ? (
      layout === 'carousel' ? (
        <CarouselTestimonials
          items={items}
          mediaStyle={mediaStyle}
          quoteIcon={quoteIcon}
          closingQuoteIcon={closingQuoteIcon}
          previousIcon={previousIcon}
          nextIcon={nextIcon}
          previousLabel={previousLabel}
          nextLabel={nextLabel}
        />
      ) : (
        renderQuoteLayout(firstItem)
      )
    ) : layout === 'showcase' ? (
      <ShowcaseCards items={items} align={align} />
    ) : layout === 'collection' ? (
      <CollectionCards items={items} actionIcon={actionIcon} />
    ) : layout === 'spotlight' && firstItem ? (
      <SpotlightTestimonial item={firstItem} />
    ) : layout === 'cards' ||
      layout === 'grid' ||
      layout === 'featured' ||
      layout === 'media' ? (
      <TestimonialGrid
        layout={layout}
        items={items}
        columns={columns}
        quoteIcon={quoteIcon}
        closingQuoteIcon={closingQuoteIcon}
      />
    ) : (
      emptyState
    )

  return (
    <Section
      data-slot="testimonials"
      data-layout={layout}
      data-align={align}
      data-media-style={layout === 'carousel' ? mediaStyle : undefined}
      className={className}
      {...props}
    >
      <Container>
        <div className="flex flex-col gap-10 md:gap-12">
          {showcase ? (
            <ShowcaseHeader
              eyebrow={eyebrow}
              title={title}
              description={description}
              meta={meta}
              brand={brand}
              align={align}
            />
          ) : (
            header
          )}
          {body}
        </div>
      </Container>
    </Section>
  )
}

export { Testimonials, testimonialGridVariants }
export type { TestimonialGridLayout } from './testimonials-grid'
export type {
  TestimonialItem,
  TestimonialsLayout,
  TestimonialsProps,
} from './testimonials-types'
