import preview from '../../../../../.storybook/preview'
import { expect, fn } from 'storybook/test'
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
} from '@/components/ui/empty'
import { FeatureGrid } from './feature-grid'
import {
  actionItems,
  aiHeader,
  alternatingItems,
  backgroundCopy,
  backgroundMedia,
  benefitItems,
  benefitsHeader,
  bentoItems,
  checkIcon,
  checklistItems,
  headerless,
  mediaSplitItems,
  mediaWideItems,
  panelItems,
  paragraphs,
  playIcon,
  textOnlyHeader,
  whyChooseHeader,
  wideMedia,
} from './benefits.fixtures'
import {
  featureItems,
  iconItems,
  longFeatureItems,
} from './feature-grid.fixtures'

const actionClick = fn()

function expectAlternatingRows(container: HTMLElement, count: number) {
  expect(container.querySelectorAll('[data-slot="feature-row"]')).toHaveLength(
    count,
  )
  const lists = container.querySelectorAll('[data-slot="feature-points"]')
  expect(lists).toHaveLength(count)
  for (const list of Array.from(lists)) {
    expect(list.querySelectorAll('li')).toHaveLength(3)
  }
  expect(
    container.querySelectorAll('[data-slot="feature-media"]'),
  ).toHaveLength(count)
}

const meta = preview.meta({
  title: 'Blocks/Marketing/Features/Feature Grid',
  component: FeatureGrid,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen' },
  args: {
    eyebrow: 'Platform',
    title: 'Everything you need to ship faster',
    description:
      'Shared building blocks keep every page consistent while leaving room for product-specific composition.',
    items: featureItems,
    columns: 'three',
    align: 'left',
    layout: 'cards',
    mediaStyle: 'plain',
    itemStyle: 'stacked',
  },
})

export const Default = meta.story()

export const Plain = meta.story({
  args: {
    layout: 'plain',
    align: 'center',
    items: iconItems,
  },
  play: async ({ canvasElement }) => {
    const item = canvasElement.querySelector('[data-slot="feature-item"]')
    expect(getComputedStyle(item!).alignItems).toBe('center')
    expect(
      canvasElement.querySelectorAll('[data-slot="feature-item"]'),
    ).toHaveLength(6)
  },
})

export const Split = meta.story({
  args: {
    layout: 'split',
    columns: 'two',
    items: iconItems.slice(0, 4),
  },
})

export const Alternating = meta.story({
  args: {
    layout: 'alternating',
    items: alternatingItems,
  },
})

export const AlternatingChecklist = meta.story({
  args: {
    ...benefitsHeader,
    layout: 'alternating',
    align: 'center',
    items: checklistItems,
    pointIcon: checkIcon,
  },
  play: async ({ canvasElement }) => {
    expectAlternatingRows(canvasElement, 3)
  },
})

export const AlternatingActions = meta.story({
  args: {
    ...benefitsHeader,
    layout: 'alternating',
    align: 'center',
    mediaStyle: 'inset',
    items: actionItems,
    secondaryActionIcon: playIcon,
  },
  render: (args) => (
    <FeatureGrid
      {...args}
      items={args.items.map((item, index) =>
        index === 0 && item.action
          ? {
              ...item,
              action: {
                ...item.action,
                onClick: (event) => {
                  event.preventDefault()
                  actionClick(event)
                },
              },
            }
          : item,
      )}
    />
  ),
  play: async ({ canvas, userEvent }) => {
    expect(canvas.getAllByRole('link')).toHaveLength(6)
    const learnMore = canvas.getAllByRole('link', { name: 'Learn more' })[0]!
    const viewDemo = canvas.getAllByRole('link', { name: 'View Demo' })[0]!
    await expect(learnMore).toHaveAttribute('href', '#learn-more')
    await expect(viewDemo).toHaveAttribute('href', '#demo')
    actionClick.mockClear()
    await userEvent.click(learnMore)
    await expect(actionClick).toHaveBeenCalledOnce()
  },
})

export const AlternatingPanels = meta.story({
  args: {
    ...benefitsHeader,
    layout: 'alternating',
    align: 'center',
    mediaStyle: 'panels',
    items: panelItems,
    pointIcon: checkIcon,
  },
  play: async ({ canvasElement }) => {
    expectAlternatingRows(canvasElement, 3)
    expect(
      canvasElement.querySelectorAll(
        '[data-slot="feature-row"][data-media-style="panels"]',
      ),
    ).toHaveLength(3)
  },
})

export const CenteredItems = meta.story({
  args: {
    ...headerless,
    layout: 'plain',
    align: 'center',
    items: iconItems.slice(0, 3),
  },
  play: async ({ canvas, canvasElement }) => {
    expect(canvas.queryByRole('heading', { level: 2 })).not.toBeInTheDocument()
    expect(canvas.getAllByRole('heading', { level: 3 })).toHaveLength(3)
    const item = canvasElement.querySelector('[data-slot="feature-item"]')
    expect(getComputedStyle(item!).alignItems).toBe('center')
  },
})

export const Bento = meta.story({
  args: {
    ...aiHeader,
    layout: 'bento',
    align: 'center',
    items: bentoItems,
  },
  play: async ({ canvas, canvasElement }) => {
    expect(canvas.getAllByRole('img')).toHaveLength(3)
    const items = canvasElement.querySelectorAll(
      '[data-slot="feature-bento-item"]',
    )
    expect(items).toHaveLength(3)
    const first = items[0]!
    const middle = items[1]!
    const firstMedia = first
      .querySelector('[data-slot="feature-media"]')!
      .getBoundingClientRect()
    const firstTitle = first.querySelector('h3')!.getBoundingClientRect()
    const middleMedia = middle
      .querySelector('[data-slot="feature-media"]')!
      .getBoundingClientRect()
    const middleTitle = middle.querySelector('h3')!.getBoundingClientRect()
    expect(firstMedia.top).toBeLessThan(firstTitle.top)
    expect(middleMedia.top).toBeGreaterThan(middleTitle.top)
  },
})

export const MediaSplit = meta.story({
  args: {
    ...aiHeader,
    layout: 'media',
    align: 'center',
    columns: 'four',
    items: mediaSplitItems,
  },
  play: async ({ canvasElement }) => {
    expect(
      canvasElement.querySelectorAll('[data-slot="feature-media-item"]'),
    ).toHaveLength(2)
    const compact = canvasElement.querySelector(
      '[data-slot="feature-items"][data-style="inline"]',
    )
    expect(
      compact?.querySelectorAll('[data-slot="feature-item"]'),
    ).toHaveLength(4)
    expect(getComputedStyle(compact!).borderTopWidth).toBe('1px')
  },
})

export const MediaWide = meta.story({
  args: {
    ...aiHeader,
    layout: 'media',
    align: 'center',
    columns: 'four',
    items: mediaWideItems,
    media: wideMedia,
  },
  play: async ({ canvas, canvasElement }) => {
    await expect(
      canvas.getByRole('img', { name: 'Workspace overview preview' }),
    ).toBeVisible()
    expect(
      canvasElement.querySelector(
        '[data-slot="feature-media-layout"] > [data-slot="feature-media"]',
      ),
    ).not.toBeNull()
    expect(
      canvasElement.querySelectorAll(
        '[data-slot="feature-items"] [data-slot="feature-item"]',
      ),
    ).toHaveLength(4)
  },
})

export const TextColumns = meta.story({
  args: {
    ...textOnlyHeader,
    layout: 'text',
    align: 'left',
    items: [],
    paragraphs,
  },
  play: async ({ canvas, canvasElement }) => {
    await expect(
      canvas.getByRole('heading', {
        level: 2,
        name: 'Your AI Edge in Every Project',
      }),
    ).toBeVisible()
    expect(
      canvasElement.querySelectorAll('[data-slot="feature-paragraphs"] p'),
    ).toHaveLength(2)
  },
})

export const Background = meta.story({
  args: {
    ...backgroundCopy,
    layout: 'background',
    align: 'left',
    items: [],
    media: backgroundMedia,
  },
  play: async ({ canvas }) => {
    const heading = canvas.getByRole('heading', { level: 2 })
    await expect(heading).toHaveTextContent(/Offer flexible payment options/)
    await expect(heading).toHaveTextContent(/Your clients pay faster/)
    await expect(
      canvas.getByRole('img', { name: 'Payment reminders preview' }),
    ).toBeVisible()
  },
})

export const SplitParagraphs = meta.story({
  args: {
    ...textOnlyHeader,
    layout: 'split',
    align: 'left',
    items: [],
    paragraphs,
  },
  play: async ({ canvas, canvasElement }) => {
    await expect(canvas.getByRole('heading', { level: 2 })).toBeVisible()
    const items = canvasElement.querySelectorAll(
      '[data-slot="feature-paragraphs"] p',
    )
    expect(items).toHaveLength(2)
    expect(getComputedStyle(items[0]!).color).not.toBe(
      getComputedStyle(items[1]!).color,
    )
  },
})

export const SplitInline = meta.story({
  args: {
    ...textOnlyHeader,
    layout: 'split',
    align: 'left',
    columns: 'two',
    itemStyle: 'inline',
    items: benefitItems,
  },
  play: async ({ canvasElement }) => {
    const items = canvasElement.querySelectorAll(
      '[data-slot="feature-item"][data-style="inline"]',
    )
    expect(items).toHaveLength(6)
    const first = items[0]!
    const icon = first
      .querySelector('[data-slot="feature-icon"]')!
      .getBoundingClientRect()
    const title = first.querySelector('h3')!.getBoundingClientRect()
    expect(icon.right).toBeLessThanOrEqual(title.left)
    expect(
      Math.abs(icon.top + icon.height / 2 - (title.top + title.height / 2)),
    ).toBeLessThan(4)
  },
})

export const CardsCentered = meta.story({
  args: {
    ...whyChooseHeader,
    layout: 'cards',
    align: 'center',
    items: benefitItems,
  },
  play: async ({ canvasElement }) => {
    const cards = canvasElement.querySelectorAll('[data-slot="feature-card"]')
    expect(cards).toHaveLength(6)
    expect(cards[0]!.querySelector('[data-slot="feature-icon"]')).not.toBeNull()
    const header = canvasElement.querySelector('[data-slot="feature-header"]')
    expect(getComputedStyle(header!).alignItems).toBe('center')
  },
})

export const EmptyState = meta.story({
  name: 'Empty',
  args: {
    items: [],
  },
  render: (args) => (
    <FeatureGrid
      {...args}
      emptyState={
        <Empty>
          <EmptyHeader>
            <EmptyTitle>No features yet</EmptyTitle>
            <EmptyDescription>
              Add feature items to populate this section.
            </EmptyDescription>
          </EmptyHeader>
        </Empty>
      }
    />
  ),
})

export const LongContent = meta.story({
  args: {
    title:
      'Everything your team needs to plan, build, review, and ship accessible product pages',
    items: longFeatureItems,
  },
})
