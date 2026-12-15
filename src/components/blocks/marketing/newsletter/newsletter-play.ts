import { expect } from 'storybook/test'

function getSlot(canvasElement: HTMLElement, name: string) {
  return canvasElement.querySelector<HTMLElement>(`[data-slot="${name}"]`)
}

function expectStackedLayout(canvasElement: HTMLElement) {
  const header = getSlot(canvasElement, 'newsletter-header')
  const form = getSlot(canvasElement, 'newsletter-form')
  expect(header).toBeTruthy()
  expect(form).toBeTruthy()
  expect(form!.getBoundingClientRect().top).toBeGreaterThanOrEqual(
    header!.getBoundingClientRect().bottom - 1,
  )
  expect(getSlot(canvasElement, 'newsletter-card')).toBeNull()
}

function expectCenteredLayout(
  canvasElement: HTMLElement,
  surface: 'plain' | 'card',
) {
  const header = getSlot(canvasElement, 'newsletter-header')
  const form = getSlot(canvasElement, 'newsletter-form')
  const container = getSlot(canvasElement, 'container')
  const note = getSlot(canvasElement, 'newsletter-note')
  expect(header).toBeTruthy()
  expect(form).toBeTruthy()
  expect(container).toBeTruthy()
  expect(getComputedStyle(header!).textAlign).toBe('center')
  const formRect = form!.getBoundingClientRect()
  const containerRect = container!.getBoundingClientRect()
  const formCenter = formRect.left + formRect.width / 2
  const containerCenter = containerRect.left + containerRect.width / 2
  expect(Math.abs(formCenter - containerCenter)).toBeLessThanOrEqual(2)
  if (note) {
    expect(getComputedStyle(note).textAlign).toBe('center')
  }
  const card = getSlot(canvasElement, 'newsletter-card')
  if (surface === 'card') {
    expect(card).toBeTruthy()
    expect(getComputedStyle(card!).boxShadow).not.toBe('none')
  } else {
    expect(card).toBeNull()
  }
}

function expectInlineLayout(canvasElement: HTMLElement, cardSurface: boolean) {
  const header = getSlot(canvasElement, 'newsletter-header')
  const form = getSlot(canvasElement, 'newsletter-form')
  const note = getSlot(canvasElement, 'newsletter-note')
  expect(header).toBeTruthy()
  expect(form).toBeTruthy()
  const card = getSlot(canvasElement, 'newsletter-card')
  if (cardSurface) {
    expect(card).toBeTruthy()
    expect(getComputedStyle(card!).boxShadow).not.toBe('none')
  } else {
    expect(card).toBeNull()
  }
  if (note) {
    if (cardSurface) {
      expect(getComputedStyle(note).textAlign).toBe('right')
    } else {
      expect(getComputedStyle(note).textAlign).not.toBe('right')
    }
  }
  if (window.innerWidth < 1024) {
    return
  }
  const headerRect = header!.getBoundingClientRect()
  const formRect = form!.getBoundingClientRect()
  expect(formRect.left).toBeGreaterThan(headerRect.right)
  expect(formRect.width).toBeLessThanOrEqual(385)
}

function expectSplitContent(canvasElement: HTMLElement) {
  const content = getSlot(canvasElement, 'newsletter-content')
  const media = getSlot(canvasElement, 'newsletter-media')
  expect(content).toBeTruthy()
  expect(media).toBeTruthy()
  const contentRect = content!.getBoundingClientRect()
  const mediaRect = media!.getBoundingClientRect()
  expect(mediaRect.height).toBeGreaterThan(0)
  if (window.innerWidth < 1024) {
    expect(mediaRect.top).toBeGreaterThanOrEqual(contentRect.bottom - 1)
    return mediaRect
  }
  expect(mediaRect.left).toBeGreaterThanOrEqual(contentRect.right)
  return mediaRect
}

function expectContainedMedia(canvasElement: HTMLElement) {
  const mediaRect = expectSplitContent(canvasElement)
  expect(mediaRect.width).toBeLessThanOrEqual(449)
}

function expectBleedMedia(canvasElement: HTMLElement) {
  const mediaRect = expectSplitContent(canvasElement)
  if (window.innerWidth >= 1280) {
    expect(mediaRect.right).toBeGreaterThanOrEqual(window.innerWidth - 2)
  }
}

function expectPoints(canvasElement: HTMLElement, count: number) {
  const list = getSlot(canvasElement, 'newsletter-points')
  expect(list).toBeTruthy()
  const items = list!.querySelectorAll('li')
  expect(items).toHaveLength(count)
  for (const item of Array.from(items)) {
    expect(item.querySelector('svg')).toBeTruthy()
  }
}

export {
  expectBleedMedia,
  expectCenteredLayout,
  expectContainedMedia,
  expectInlineLayout,
  expectPoints,
  expectSplitContent,
  expectStackedLayout,
}
