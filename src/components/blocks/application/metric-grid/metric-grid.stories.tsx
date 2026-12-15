import { HugeiconsIcon } from '@hugeicons/react'
import {
  Analytics01Icon,
  CloudIcon,
  FlashIcon,
  Rocket01Icon,
} from '@hugeicons/core-free-icons'
import preview from '../../../../../.storybook/preview'
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
} from '@/components/ui/empty'
import { MetricGrid, type MetricItem } from './metric-grid'

const metrics: MetricItem[] = [
  {
    label: 'Monthly recurring revenue',
    value: '$48,200',
    change: '+12.5%',
    trend: 'up',
    description: 'Compared with the previous month',
  },
  {
    label: 'Active workspaces',
    value: '1,284',
    change: '+8.2%',
    trend: 'up',
    description: 'Workspaces with activity in the last 30 days',
  },
  {
    label: 'Churn rate',
    value: '2.4%',
    change: '-0.6%',
    trend: 'down',
    description: 'Lower is better for this period',
  },
  {
    label: 'Open tickets',
    value: '37',
    change: 'No change',
    trend: 'neutral',
    description: 'Support requests awaiting a response',
  },
]

const icons = [Analytics01Icon, Rocket01Icon, FlashIcon, CloudIcon]

const meta = preview.meta({
  title: 'Blocks/Application/Metrics/Metric Grid',
  component: MetricGrid,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen' },
  args: {
    eyebrow: 'Overview',
    title: 'Workspace performance',
    description:
      'Key metrics for the current billing period, updated every hour.',
    items: metrics.slice(0, 3),
    columns: 'three',
    align: 'left',
  },
})

export const Default = meta.story()

export const FourColumns = meta.story({
  args: {
    columns: 'four',
    items: metrics,
  },
})

export const TwoColumns = meta.story({
  args: {
    columns: 'two',
    items: metrics.slice(0, 2),
  },
})

export const WithIcons = meta.story({
  render: (args) => (
    <MetricGrid
      {...args}
      columns="four"
      items={metrics.map((metric, index) => ({
        ...metric,
        icon: (
          <HugeiconsIcon
            icon={icons[index] ?? Analytics01Icon}
            strokeWidth={2}
          />
        ),
      }))}
    />
  ),
})

export const EmptyState = meta.story({
  name: 'Empty',
  args: {
    items: [],
  },
  render: (args) => (
    <MetricGrid
      {...args}
      emptyState={
        <Empty>
          <EmptyHeader>
            <EmptyTitle>No metrics available</EmptyTitle>
            <EmptyDescription>
              Connect a data source or add metric items to populate this
              section.
            </EmptyDescription>
          </EmptyHeader>
        </Empty>
      }
    />
  ),
})
