import {
  Analytics01Icon,
  CloudIcon,
  FlashIcon,
  Rocket01Icon,
} from '@hugeicons/core-free-icons'
import type { MetricItem } from './metric-grid'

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

const footerMetrics: MetricItem[] = [
  {
    label: 'Total revenue',
    value: '$1,250.00',
    change: '+12.5%',
    trend: 'up',
    description: 'This month',
    trendLabel: 'from last month',
  },
  {
    label: 'Total orders',
    value: '850',
    change: '-3.5%',
    trend: 'down',
    description: 'Last 30 days',
    trendLabel: 'vs previous period',
  },
  {
    label: 'Conversion rate',
    value: '2.5%',
    change: '0%',
    trend: 'neutral',
    description: 'Last 30 days',
    trendLabel: 'vs previous period',
  },
  {
    label: 'Average order value',
    value: '$84.20',
    change: '+4.8%',
    trend: 'up',
    description: 'Last 30 days',
    trendLabel: 'vs previous period',
  },
]

const headlineMetrics: MetricItem[] = [
  {
    label: 'Total revenue',
    value: '$1,250.00',
    change: '+12.5%',
    trend: 'up',
    headline: 'Trending up this month',
    description: 'Visitors for the last 6 months',
  },
  {
    label: 'Total orders',
    value: '850',
    change: '-3.5%',
    trend: 'down',
    headline: 'Down this period',
    description: 'Orders for the last 30 days',
  },
  {
    label: 'Conversion rate',
    value: '2.5%',
    change: '0%',
    trend: 'neutral',
    headline: 'Holding steady',
    description: 'Sessions for the last 30 days',
  },
  {
    label: 'Active workspaces',
    value: '1,284',
    change: '+8.2%',
    trend: 'up',
    headline: 'Growing steadily',
    description: 'Workspaces active in the last 30 days',
  },
]

export { footerMetrics, headlineMetrics, icons, metrics }
