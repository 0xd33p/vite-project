import preview from '../../../../../.storybook/preview'
import { expect } from 'storybook/test'
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
} from '@/components/ui/empty'
import { ProgressList, type ProgressItem } from './progress-list'

const progressItems: ProgressItem[] = [
  {
    label: 'Design system audit',
    value: 84,
    description: 'Token coverage and component parity across styles.',
  },
  {
    label: 'Marketing blocks',
    value: 62,
    description: 'Hero, pricing, FAQ, footer, and newsletter sections.',
  },
  {
    label: 'Application blocks',
    value: 45,
    description: 'Headers, metrics, activity, and task sections.',
  },
  {
    label: 'Accessibility review',
    value: 28,
    description: 'Automated checks plus manual keyboard passes.',
  },
]

const meta = preview.meta({
  title: 'Blocks/Application/Progress/Progress List',
  component: ProgressList,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen' },
  args: {
    eyebrow: 'Progress',
    title: 'Quarterly roadmap status',
    description:
      'A quick view of how each workstream is tracking against its goals.',
    items: progressItems,
    variant: 'card',
  },
})

export const Default = meta.story({
  play: async ({ canvas }) => {
    const progress = canvas.getByRole('progressbar', {
      name: 'Design system audit',
    })
    await expect(progress).toHaveAttribute('aria-valuenow', '84')
    await expect(progress).toHaveAttribute('aria-valuemax', '100')
  },
})

export const Plain = meta.story({
  args: {
    variant: 'plain',
  },
})

export const WithCustomMeta = meta.story({
  args: {
    items: progressItems.map((item, index) => ({
      ...item,
      meta: `${item.value}% · ${['Week 6', 'Week 5', 'Week 4', 'Week 4'][index]}`,
    })),
  },
})

export const WithoutDescriptions = meta.story({
  args: {
    items: progressItems.map(({ label, value }) => ({ label, value })),
  },
})

export const ClampedValues = meta.story({
  args: {
    items: [
      { label: 'Below range', value: -20 },
      { label: 'In range', value: 55 },
      { label: 'Above range', value: 140 },
    ],
  },
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole('progressbar', { name: 'Below range' }),
    ).toHaveAttribute('aria-valuenow', '0')
    await expect(
      canvas.getByRole('progressbar', { name: 'In range' }),
    ).toHaveAttribute('aria-valuenow', '55')
    await expect(
      canvas.getByRole('progressbar', { name: 'Above range' }),
    ).toHaveAttribute('aria-valuenow', '100')
  },
})

export const EmptyState = meta.story({
  name: 'Empty',
  args: {
    items: [],
  },
  render: (args) => (
    <ProgressList
      {...args}
      emptyState={
        <Empty>
          <EmptyHeader>
            <EmptyTitle>No progress to show</EmptyTitle>
            <EmptyDescription>
              Progress items appear once workstreams are active.
            </EmptyDescription>
          </EmptyHeader>
        </Empty>
      }
    />
  ),
})
