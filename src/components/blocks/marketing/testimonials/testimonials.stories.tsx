import type { MouseEvent } from 'react'
import preview from '../../../../../.storybook/preview'
import { expect, fn } from 'storybook/test'
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
} from '@/components/ui/empty'
import { Testimonials, type TestimonialItem } from './testimonials'
import {
  actionIcon,
  brand,
  cardItems,
  closingQuoteIcon,
  collectionItems,
  gridItems,
  longTestimonials,
  nextIcon,
  portraitItems,
  previousIcon,
  primaryQuote,
  quoteIcon,
  quoteItem,
  showcaseItems,
} from './testimonials.fixtures'
import {
  carouselQuoteText,
  expectCardsGrid,
  expectCarouselStructure,
  expectCenteredQuote,
  expectCollectionCards,
  expectMutedGrid,
  expectNoOverflow,
  expectPanelSplit,
  expectQuoteLayout,
  expectShowcaseCards,
  expectShowcaseHeader,
  expectSplitQuote,
} from './testimonials-play'

const collectionActionClick = fn()

const headerless = {
  eyebrow: undefined,
  title: undefined,
  description: undefined,
  meta: undefined,
  brand: undefined,
}

const stackedItems = portraitItems.map((item) => ({
  ...item,
  rating: undefined,
}))

function withCollectionAction(items: TestimonialItem[]) {
  return items.map((item, index) =>
    index === 0 && item.action
      ? {
          ...item,
          action: {
            ...item.action,
            onClick: (event: MouseEvent<HTMLAnchorElement>) => {
              event.preventDefault()
              collectionActionClick(event)
            },
          },
        }
      : item,
  )
}

const meta = preview.meta({
  title: 'Blocks/Marketing/Testimonials/Testimonials',
  component: Testimonials,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen' },
  args: {
    eyebrow: 'Testimonials',
    title: 'What Our Customers Say',
    description:
      "Don't just take our word for it. See what teams are saying about Acme Inc.",
    items: cardItems,
    layout: 'cards',
    columns: 'three',
    align: 'center',
    mediaStyle: 'stacked',
    quoteIcon,
    closingQuoteIcon,
    previousIcon,
    nextIcon,
    actionIcon,
    previousLabel: 'Previous testimonial',
    nextLabel: 'Next testimonial',
  },
})

export const Default = meta.story({
  play: async ({ canvasElement }) => {
    expectCardsGrid(canvasElement)
  },
})

export const Quote = meta.story({
  args: {
    ...headerless,
    layout: 'quote',
    items: [quoteItem],
  },
  play: async ({ canvasElement }) => {
    expectQuoteLayout(canvasElement)
  },
})

export const CenteredQuote = meta.story({
  name: 'Centered Quote',
  args: {
    ...headerless,
    layout: 'centered',
    items: [quoteItem],
  },
  play: async ({ canvasElement }) => {
    expectCenteredQuote(canvasElement)
  },
})

export const SplitQuote = meta.story({
  name: 'Split Quote',
  args: {
    ...headerless,
    layout: 'split',
    items: [portraitItems[0]!],
  },
  play: async ({ canvasElement }) => {
    expectSplitQuote(canvasElement)
  },
})

export const PanelSplit = meta.story({
  name: 'Panel Split',
  args: {
    ...headerless,
    layout: 'panel',
    items: [portraitItems[2]!],
  },
  play: async ({ canvasElement }) => {
    expectPanelSplit(canvasElement)
  },
})

export const StackedCarousel = meta.story({
  name: 'Stacked Carousel',
  args: {
    ...headerless,
    layout: 'carousel',
    mediaStyle: 'stacked',
    items: stackedItems,
  },
  play: async ({ canvas, canvasElement, userEvent }) => {
    const carousel = expectCarouselStructure(canvasElement, 'stacked')
    const initial = carouselQuoteText(carousel)
    expect(initial).toBe(primaryQuote)
    await userEvent.click(
      canvas.getByRole('button', { name: 'Next testimonial' }),
    )
    expect(carouselQuoteText(carousel)).not.toBe(initial)
    await userEvent.click(
      canvas.getByRole('button', { name: 'Previous testimonial' }),
    )
    expect(carouselQuoteText(carousel)).toBe(initial)
  },
})

export const PeekCarousel = meta.story({
  name: 'Peek Carousel',
  args: {
    ...headerless,
    layout: 'carousel',
    mediaStyle: 'peek',
    items: portraitItems,
  },
  play: async ({ canvas, canvasElement, userEvent }) => {
    const carousel = expectCarouselStructure(canvasElement, 'peek')
    const initial = carouselQuoteText(carousel)
    await userEvent.click(
      canvas.getByRole('button', { name: 'Next testimonial' }),
    )
    expect(carouselQuoteText(carousel)).not.toBe(initial)
    expect(
      carousel.querySelector('[data-slot="testimonial-carousel-peek"]'),
    ).not.toBeNull()
  },
})

export const CenteredShowcase = meta.story({
  name: 'Centered Showcase',
  args: {
    ...headerless,
    layout: 'showcase',
    align: 'center',
    brand,
    title: 'Loved by talented teams',
    description:
      '"Our team at Logoipsum has seen a huge boost in productivity since adopting Acme Inc."',
    meta: 'Logoipsum, June, 2025',
    items: showcaseItems,
  },
  play: async ({ canvasElement }) => {
    expectShowcaseHeader(canvasElement, 'center')
    expectShowcaseCards(canvasElement, 'last')
  },
})

export const SplitShowcase = meta.story({
  name: 'Split Showcase',
  args: {
    ...headerless,
    layout: 'showcase',
    align: 'left',
    eyebrow: 'Loved by talented teams...',
    brand,
    title:
      'Our team at Logoipsum has seen a huge boost in productivity since adopting Acme Inc. Designers, developers, and PMs are all working more seamlessly together.',
    meta: 'June, 2025',
    items: showcaseItems,
  },
  play: async ({ canvasElement }) => {
    expectShowcaseHeader(canvasElement, 'left')
    expectShowcaseCards(canvasElement, 'first')
  },
})

export const PortraitCollection = meta.story({
  name: 'Portrait Collection',
  args: {
    ...headerless,
    layout: 'collection',
    align: 'left',
    title: 'Loved by talented teams',
    items: withCollectionAction(collectionItems),
  },
  play: async ({ canvas, canvasElement, userEvent }) => {
    const first = canvas.getByRole('link', {
      name: 'Explore Company Creators',
    })
    await expect(first).toHaveAttribute('href', '#company-creators')
    expect(first.querySelector('svg')).not.toBeNull()
    collectionActionClick.mockClear()
    await userEvent.click(first)
    await expect(collectionActionClick).toHaveBeenCalledOnce()
    expectCollectionCards(canvasElement)
  },
})

export const MutedGrid = meta.story({
  name: 'Muted Grid',
  args: {
    ...headerless,
    layout: 'grid',
    align: 'left',
    title: 'Loved by talented teams',
    items: gridItems,
  },
  play: async ({ canvasElement }) => {
    expectMutedGrid(canvasElement)
  },
})

export const Featured = meta.story({
  args: {
    layout: 'featured',
    items: cardItems.slice(0, 4),
  },
})

export const TwoColumns = meta.story({
  name: 'Two Columns',
  args: {
    columns: 'two',
    items: cardItems.slice(0, 2),
  },
})

export const Spotlight = meta.story({
  args: {
    ...headerless,
    layout: 'spotlight',
    items: [quoteItem],
  },
})

export const Media = meta.story({
  args: {
    layout: 'media',
    items: portraitItems,
  },
})

export const EmptyState = meta.story({
  name: 'Empty',
  args: {
    items: [],
  },
  render: (args) => (
    <Testimonials
      {...args}
      emptyState={
        <Empty>
          <EmptyHeader>
            <EmptyTitle>No testimonials yet</EmptyTitle>
            <EmptyDescription>
              Add customer quotes to populate this section.
            </EmptyDescription>
          </EmptyHeader>
        </Empty>
      }
    />
  ),
  play: async ({ canvas, canvasElement }) => {
    await expect(canvas.getByText('No testimonials yet')).toBeVisible()
    expect(
      canvasElement.querySelectorAll('[data-slot="testimonial-card"]'),
    ).toHaveLength(0)
  },
})

export const LongContent = meta.story({
  args: {
    title:
      'What product teams say after moving their landing pages to shared blocks',
    items: longTestimonials,
  },
  play: async ({ canvasElement }) => {
    expectNoOverflow(canvasElement)
  },
})
