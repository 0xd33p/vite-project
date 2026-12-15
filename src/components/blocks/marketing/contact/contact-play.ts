import { expect } from 'storybook/test'

function getChannelItems(canvasElement: HTMLElement) {
  return canvasElement.querySelectorAll<HTMLElement>(
    '[data-slot="contact-channel"]',
  )
}

function expectCenteredHeader(canvasElement: HTMLElement) {
  const header = canvasElement.querySelector<HTMLElement>(
    '[data-slot="contact-header"]',
  )
  expect(header).toBeTruthy()
  expect(getComputedStyle(header!).textAlign).toBe('center')
}

function expectCardForm(canvasElement: HTMLElement) {
  const panel = canvasElement.querySelector<HTMLElement>(
    '[data-slot="contact-form-panel"]',
  )
  expect(panel).toBeTruthy()
  expect(getComputedStyle(panel!).boxShadow).not.toBe('none')
  expect(panel!.querySelector('[data-slot="contact-form"]')).toBeTruthy()
}

function expectMediaAspect(canvasElement: HTMLElement, ratio: number) {
  const media = canvasElement.querySelector<HTMLElement>(
    '[data-slot="contact-media"]',
  )
  expect(media).toBeTruthy()
  expect(media).toHaveAttribute('data-surface', 'muted')
  const bounds = media!.getBoundingClientRect()
  expect(bounds.height).toBeGreaterThan(0)
  expect(bounds.width / bounds.height).toBeCloseTo(ratio, 1)
}

function expectPlainChannels(canvasElement: HTMLElement, count = 3) {
  const channels = getChannelItems(canvasElement)
  expect(channels).toHaveLength(count)
  const first = channels[0]!
  expect(first).toHaveAttribute('data-variant', 'plain')
  const content = first.firstElementChild as HTMLElement
  expect(getComputedStyle(content).alignItems).toBe('center')
  expect(getComputedStyle(content).textAlign).toBe('center')
}

function expectCardChannels(canvasElement: HTMLElement, count = 3) {
  const grid = canvasElement.querySelector<HTMLElement>(
    '[data-slot="contact-channels"]',
  )
  expect(grid).toHaveAttribute('data-variant', 'cards')
  const channels = getChannelItems(canvasElement)
  expect(channels).toHaveLength(count)
  for (const channel of channels) {
    expect(channel).toHaveAttribute('data-variant', 'cards')
    const card = channel.querySelector<HTMLElement>('[data-slot="card"]')
    expect(card).toBeTruthy()
    expect(getComputedStyle(card!).boxShadow).not.toBe('none')
  }
}

function expectSideBySide(canvasElement: HTMLElement) {
  if (window.innerWidth < 1024) {
    return
  }
  const header = canvasElement.querySelector<HTMLElement>(
    '[data-slot="contact-header"]',
  )!
  const media = canvasElement.querySelector<HTMLElement>(
    '[data-slot="contact-media"]',
  )!
  expect(media.getBoundingClientRect().left).toBeGreaterThan(
    header.getBoundingClientRect().right - 1,
  )
}

function expectSplitForm(canvasElement: HTMLElement) {
  expectMediaAspect(canvasElement, 0.8)
  expectSideBySide(canvasElement)
  expect(canvasElement.querySelector('[data-slot="contact-form"]')).toBeTruthy()
}

function expectBookingLayout(canvasElement: HTMLElement) {
  expectMediaAspect(canvasElement, 2)
  expectSideBySide(canvasElement)
  expect(canvasElement.querySelector('[data-slot="contact-form"]')).toBeNull()
}

export {
  expectBookingLayout,
  expectCardChannels,
  expectCardForm,
  expectCenteredHeader,
  expectMediaAspect,
  expectPlainChannels,
  expectSplitForm,
}
