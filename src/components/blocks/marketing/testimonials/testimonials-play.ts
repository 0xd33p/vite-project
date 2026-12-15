import { expect } from 'storybook/test'

function expectCardsGrid(container: HTMLElement) {
  const cards = container.querySelectorAll('[data-slot="testimonial-card"]')
  expect(cards).toHaveLength(6)
  expect(
    container.querySelectorAll('[data-slot="testimonial-quote-mark"]'),
  ).toHaveLength(12)
  expect(
    container.querySelectorAll('[data-slot="testimonial-identity"]'),
  ).toHaveLength(6)
  const header = container.querySelector('[data-slot="testimonial-header"]')
  expect(getComputedStyle(header!).alignItems).toBe('center')
}

function expectQuoteLayout(container: HTMLElement) {
  expect(container.querySelectorAll('h2')).toHaveLength(0)
  expect(
    container.querySelector('[data-slot="testimonial-quote"]'),
  ).not.toBeNull()
  expect(
    container.querySelectorAll('[data-slot="testimonial-identity"]'),
  ).toHaveLength(1)
  expect(
    container.querySelectorAll('[data-slot="testimonial-quote-mark"]'),
  ).toHaveLength(2)
}

function expectCenteredQuote(container: HTMLElement) {
  expect(container.querySelectorAll('h2')).toHaveLength(0)
  const centered = container.querySelector('[data-slot="testimonial-centered"]')
  expect(getComputedStyle(centered!).alignItems).toBe('center')
  expect(
    centered!.querySelectorAll('[data-slot="testimonial-rating"]'),
  ).toHaveLength(1)
}

function expectSplitQuote(container: HTMLElement) {
  expect(container.querySelectorAll('h2')).toHaveLength(0)
  const split = container.querySelector('[data-slot="testimonial-split"]')!
  expect(split.querySelectorAll('figure')).toHaveLength(2)
  expect(split.querySelector('[data-slot="testimonial-media"]')).not.toBeNull()
  if (window.innerWidth >= 1024) {
    const quote = split.querySelector('figure')!
    const media = split.querySelector('[data-slot="testimonial-media"]')!
    expect(media.getBoundingClientRect().left).toBeGreaterThan(
      quote.getBoundingClientRect().right - 1,
    )
  }
}

function expectPanelSplit(container: HTMLElement) {
  const panel = container.querySelector('[data-slot="testimonial-panel"]')!
  expect(getComputedStyle(panel).display).toBe('grid')
  expect(panel.querySelectorAll('blockquote')).toHaveLength(1)
  expect(panel.querySelector('[data-slot="testimonial-media"]')).not.toBeNull()
  expect(
    panel.querySelectorAll('[data-slot="testimonial-rating"]'),
  ).toHaveLength(1)
}

function expectShowcaseCards(
  container: HTMLElement,
  ratingPosition: 'first' | 'last',
) {
  const cards = container.querySelectorAll(
    '[data-slot="testimonial-showcase-card"]',
  )
  expect(cards).toHaveLength(4)
  const caption = cards[0]!.querySelector('figcaption')!
  const child =
    ratingPosition === 'first'
      ? caption.firstElementChild
      : caption.lastElementChild
  expect(child).toHaveAttribute('data-slot', 'testimonial-rating')
}

function expectShowcaseHeader(
  container: HTMLElement,
  align: 'left' | 'center',
) {
  const header = container.querySelector(
    '[data-slot="testimonial-showcase-header"]',
  )!
  if (align === 'center') {
    expect(getComputedStyle(header).alignItems).toBe('center')
  } else {
    expect(getComputedStyle(header).display).toBe('grid')
  }
  expect(header.querySelector('[data-slot="testimonial-brand"]')).not.toBeNull()
}

function expectCollectionCards(container: HTMLElement) {
  const cards = container.querySelectorAll(
    '[data-slot="testimonial-collection-card"]',
  )
  expect(cards).toHaveLength(3)
  expect(
    container.querySelectorAll('[data-slot="testimonial-collection-card"] h3'),
  ).toHaveLength(3)
  expect(
    container.querySelectorAll('[data-slot="testimonial-collection-card"] a'),
  ).toHaveLength(3)
}

function expectMutedGrid(container: HTMLElement) {
  expect(
    container.querySelectorAll('[data-slot="testimonial-card"]'),
  ).toHaveLength(6)
  expect(
    container.querySelectorAll('[data-slot="testimonial-quote-mark"]'),
  ).toHaveLength(0)
  const footers = container.querySelectorAll('[data-slot="testimonial-footer"]')
  expect(footers).toHaveLength(6)
  expect(getComputedStyle(footers[0]!).justifyContent).toBe('space-between')
}

function expectCarouselStructure(
  container: HTMLElement,
  mediaStyle: 'stacked' | 'peek',
) {
  const carousel = container.querySelector<HTMLElement>(
    '[data-slot="testimonial-carousel"]',
  )!
  expect(carousel).toHaveAttribute('data-media-style', mediaStyle)
  if (mediaStyle === 'peek') {
    expect(
      carousel.querySelector('[data-slot="testimonial-carousel-peek"]'),
    ).not.toBeNull()
  }
  return carousel
}

function carouselQuoteText(carousel: HTMLElement) {
  return carousel.querySelector(
    '[data-slot="testimonial-carousel-quote"] blockquote',
  )!.textContent
}

function expectNoOverflow(container: HTMLElement) {
  for (const quote of Array.from(container.querySelectorAll('blockquote'))) {
    expect(quote.scrollWidth).toBeLessThanOrEqual(quote.clientWidth + 1)
  }
}

export {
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
}
