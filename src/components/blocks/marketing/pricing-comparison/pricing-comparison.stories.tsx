import { HugeiconsIcon } from '@hugeicons/react'
import {
  Briefcase01Icon,
  CloudIcon,
  CodeIcon,
  FlashIcon,
  Shield01Icon,
  UserIcon,
} from '@hugeicons/core-free-icons'
import preview from '../../../../../.storybook/preview'
import { expect, fn } from 'storybook/test'
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
} from '@/components/ui/empty'
import {
  PricingComparison,
  type PricingComparisonPlan,
  type PricingComparisonRow,
} from './pricing-comparison'

const planActionClick = fn()

const plans: PricingComparisonPlan[] = [
  {
    name: 'Basic Package',
    description: 'Everything you need to get started with Acme AI.',
    price: '$10',
    period: '/month',
    action: { label: 'Get started', href: '#basic' },
  },
  {
    name: 'Plus Package',
    description: 'Advanced tools and insights for growing teams.',
    price: '$20',
    period: '/month',
    badge: 'Most popular',
    featured: true,
    action: { label: 'Get started', href: '#plus' },
  },
  {
    name: 'Premium Package',
    description: 'Unlimited collaboration and premium support.',
    price: '$40',
    period: '/month',
    action: { label: 'Get started', href: '#premium' },
  },
]

const rows: PricingComparisonRow[] = [
  {
    label: 'AI access',
    icon: <HugeiconsIcon icon={FlashIcon} strokeWidth={2} />,
    values: ['1 user', 'Up to 5 users', 'All team members'],
  },
  {
    label: 'Team workspaces',
    icon: <HugeiconsIcon icon={UserIcon} strokeWidth={2} />,
    values: ['Not included', 'Included', 'Included'],
  },
  {
    label: 'Cloud storage',
    icon: <HugeiconsIcon icon={CloudIcon} strokeWidth={2} />,
    values: ['5 GB', '100 GB', 'Unlimited'],
  },
  {
    label: 'Custom integrations',
    icon: <HugeiconsIcon icon={CodeIcon} strokeWidth={2} />,
    values: ['Basic', 'Advanced', 'Premium'],
  },
  {
    label: 'Security controls',
    icon: <HugeiconsIcon icon={Shield01Icon} strokeWidth={2} />,
    values: ['Standard', 'Custom roles', 'Audit logs and SSO'],
  },
  {
    label: 'Support',
    icon: <HugeiconsIcon icon={Briefcase01Icon} strokeWidth={2} />,
    values: ['Email support', 'Chat support', '24/7 priority support'],
  },
]

const meta = preview.meta({
  title: 'Blocks/Marketing/Pricing/Pricing Comparison',
  component: PricingComparison,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen' },
  args: {
    eyebrow: 'Pricing',
    title: 'Simple pricing, smarter work',
    description:
      'Acme Inc. has a plan designed to help you move faster at every stage.',
    featureColumnLabel: 'Features',
    plans,
    rows,
  },
})

export const Default = meta.story({
  render: (args) => (
    <PricingComparison
      {...args}
      plans={args.plans.map((plan, index) =>
        index === 1
          ? {
              ...plan,
              action: {
                ...plan.action,
                onClick: (event) => {
                  event.preventDefault()
                  planActionClick(event)
                },
              },
            }
          : plan,
      )}
    />
  ),
  play: async ({ canvas, userEvent }) => {
    const links = canvas.getAllByRole('link', { name: 'Get started' })
    const featured = canvas.getByRole('columnheader', {
      name: /plus package/i,
    })
    planActionClick.mockClear()
    await expect(links[1]).toHaveAttribute('href', '#plus')
    await expect(featured).toBeVisible()
    await userEvent.click(links[1]!)
    await expect(planActionClick).toHaveBeenCalledOnce()
  },
})

export const TwoPlans = meta.story({
  args: {
    plans: plans.slice(0, 2),
    rows: rows.map((row) => ({
      ...row,
      values: row.values.slice(0, 2),
    })),
  },
})

export const WithoutDescriptions = meta.story({
  args: {
    plans: plans.map((plan) => ({ ...plan, description: undefined })),
  },
})

export const LongContent = meta.story({
  args: {
    title:
      'Compare plans for teams rolling out shared workspaces across multiple regions',
    rows: rows.map((row, index) =>
      index === 0
        ? {
            ...row,
            label:
              'AI access with shared usage limits and organization-wide governance',
          }
        : row,
    ),
  },
})

export const EmptyState = meta.story({
  name: 'Empty',
  args: {
    plans: [],
    rows: [],
  },
  render: (args) => (
    <PricingComparison
      {...args}
      emptyState={
        <Empty>
          <EmptyHeader>
            <EmptyTitle>No plans to compare</EmptyTitle>
            <EmptyDescription>
              Add plans and feature rows to populate the comparison table.
            </EmptyDescription>
          </EmptyHeader>
        </Empty>
      }
    />
  ),
})
