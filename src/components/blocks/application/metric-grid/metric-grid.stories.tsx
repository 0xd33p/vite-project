import { HugeiconsIcon } from '@hugeicons/react'
import { Analytics01Icon } from '@hugeicons/core-free-icons'
import preview from '../../../../../.storybook/preview'
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
} from '@/components/ui/empty'
import { MetricGrid } from './metric-grid'
import {
  footerMetrics,
  headlineMetrics,
  icons,
  metrics,
} from './metric-grid.fixtures'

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

export const FooterTrend = meta.story({
  args: {
    variant: 'footer',
    columns: 'four',
    items: footerMetrics,
  },
  render: (args) => (
    <MetricGrid
      {...args}
      items={footerMetrics.map((metric, index) => ({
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

export const Headline = meta.story({
  args: {
    variant: 'headline',
    columns: 'four',
    items: headlineMetrics,
  },
})

export const LongContent = meta.story({
  args: {
    variant: 'footer',
    columns: 'three',
    eyebrow: 'Quarterly overview',
    title:
      'Revenue and retention metrics across every regional workspace and billing plan',
    description:
      'Figures include annual contracts, expansion revenue, and credits issued during the current quarter.',
    items: [
      {
        label:
          'Net monthly recurring revenue from annual contracts and expansion plans',
        value: '$1,248,250.00',
        change: '+112.5%',
        trend: 'up',
        description: 'Compared with the same period last year',
        trendLabel:
          'including annual prepayments and multi-year enterprise agreements',
      },
      {
        label:
          'Average active workspaces with at least one approved integration connected',
        value: '1,284,902',
        change: '+18.2%',
        trend: 'up',
        description: 'Workspaces with activity in the last 30 days',
        trendLabel: 'excluding trial accounts and internal test workspaces',
      },
      {
        label: 'Customer churn rate across self-serve and enterprise plans',
        value: '2.4%',
        change: '-0.6%',
        trend: 'down',
        description: 'Lower is better for this period',
        trendLabel: 'measured across all billing cohorts',
      },
    ],
  },
})
