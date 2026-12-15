import preview from '../../../../../.storybook/preview'
import { expect, fn } from 'storybook/test'
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
} from '@/components/ui/empty'
import { Metrics } from './metrics'
import {
  actionIcon,
  longMetrics,
  mapMetrics,
  metrics,
  portraitMedia,
} from './metrics.fixtures'
import { worldMap } from '../world-map.fixtures'

const metricActionClick = fn()

const meta = preview.meta({
  title: 'Blocks/Marketing/Metrics/Metrics',
  component: Metrics,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen' },
  args: {
    title: 'Trusted by Teams Everywhere',
    description:
      'Acme Inc. is helping thousands of creators and companies move faster, work smarter, and deliver with confidence.',
    items: metrics,
    actionIcon,
    layout: 'stacked',
    align: 'center',
    itemAlign: 'left',
    size: 'default',
    surface: 'plain',
  },
})

export const Default = meta.story({
  render: (args) => (
    <Metrics
      {...args}
      items={args.items.map((item, index) =>
        index === 0 && item.action
          ? {
              ...item,
              action: {
                ...item.action,
                onClick: (event) => {
                  event.preventDefault()
                  metricActionClick(event)
                },
              },
            }
          : item,
      )}
    />
  ),
  play: async ({ canvas, canvasElement, userEvent }) => {
    metricActionClick.mockClear()
    const links = canvas.getAllByRole('link')
    expect(links).toHaveLength(4)
    const firstLink = canvas.getByRole('link', { name: 'Our clients' })
    await expect(firstLink).toHaveAttribute('href', '#clients')
    await userEvent.click(firstLink)
    await expect(metricActionClick).toHaveBeenCalledOnce()
    expect(canvas.getAllByRole('listitem')).toHaveLength(4)
    expect(
      canvasElement.querySelector('[data-slot="metrics-grid"]'),
    ).toHaveAttribute('data-columns', 'four')
    const firstItem = canvasElement.querySelector(
      '[data-slot="metric-item"] > div',
    )
    expect(getComputedStyle(firstItem!).borderLeftWidth).toBe('1px')
  },
})

export const Map = meta.story({
  args: {
    title: undefined,
    description: undefined,
    layout: 'map',
    align: 'left',
    itemAlign: 'left',
    items: mapMetrics,
    media: worldMap,
  },
  play: async ({ canvas, canvasElement }) => {
    await expect(canvas.getByRole('img', { name: 'World map' })).toBeVisible()
    expect(canvas.queryByRole('heading')).not.toBeInTheDocument()
    expect(canvas.getAllByRole('listitem')).toHaveLength(4)
    expect(
      canvasElement.querySelector('[data-slot="metrics-media"]'),
    ).toBeVisible()
  },
})

export const SplitWithMedia = meta.story({
  args: {
    layout: 'split',
    align: 'left',
    itemAlign: 'left',
    description:
      'Acme Inc. is helping thousands of creators and companies move faster, work smarter, and deliver with confidence.',
    media: portraitMedia,
  },
  play: async ({ canvas, canvasElement }) => {
    await expect(
      canvas.getByRole('img', { name: 'Customer portrait' }),
    ).toBeVisible()
    expect(
      canvasElement.querySelector('[data-slot="metrics-grid"]'),
    ).toHaveAttribute('data-columns', 'two')
    const media = canvasElement.querySelector('[data-slot="metrics-media"]')
    const bounds = media!.getBoundingClientRect()
    expect(bounds.height).toBeGreaterThan(bounds.width * 0.8)
  },
})

export const CenteredItems = meta.story({
  args: {
    description:
      'Acme Inc. is helping thousands of creators and companies move faster.',
    itemAlign: 'center',
  },
})

export const Cards = meta.story({
  args: {
    description:
      'Acme Inc. is helping thousands of creators and companies move faster.',
    itemAlign: 'center',
    surface: 'cards',
  },
})

export const LargeDivided = meta.story({
  args: {
    itemAlign: 'left',
    size: 'large',
  },
})

export const LargeCentered = meta.story({
  args: {
    itemAlign: 'center',
    size: 'large',
  },
})

export const WithoutActions = meta.story({
  args: {
    items: mapMetrics,
  },
})

export const EmptyState = meta.story({
  name: 'Empty',
  args: {
    items: [],
  },
  render: (args) => (
    <Metrics
      {...args}
      emptyState={
        <Empty>
          <EmptyHeader>
            <EmptyTitle>No metrics available</EmptyTitle>
            <EmptyDescription>
              Add outcomes to show measurable proof in this section.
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
      'Trusted by distributed product teams building shared experiences in every region',
    description:
      'Acme Inc. is helping thousands of creators and companies move faster, work smarter, and deliver with confidence across every product surface.',
    items: longMetrics,
  },
})
