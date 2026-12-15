import * as React from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { Tick02Icon } from '@hugeicons/core-free-icons'
import preview from '../../../../../.storybook/preview'
import { expect, fn } from 'storybook/test'
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
} from '@/components/ui/empty'
import { Pricing, type PricingPlan } from './pricing'

const planActionClick = fn()

const plans: PricingPlan[] = [
  {
    name: 'Starter',
    description: 'For individuals exploring the workflow.',
    price: '$0',
    period: '/month',
    features: ['One workspace', 'Three projects', 'Community support'],
    action: { label: 'Start for free', href: '#starter' },
  },
  {
    name: 'Team',
    description: 'For product teams shipping together.',
    price: '$29',
    period: '/month',
    badge: 'Popular',
    featured: true,
    features: [
      'Unlimited projects',
      'Shared component library',
      'Usage analytics',
      'Priority support',
    ],
    action: { label: 'Start free trial', href: '#team' },
  },
  {
    name: 'Business',
    description: 'For organizations with advanced needs.',
    price: '$99',
    period: '/month',
    features: ['Everything in Team', 'SSO and audit logs', 'Custom contracts'],
    action: { label: 'Contact sales', href: '#business' },
  },
]

const meta = preview.meta({
  title: 'Blocks/Marketing/Pricing/Pricing',
  component: Pricing,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen' },
  args: {
    eyebrow: 'Pricing',
    title: 'Simple plans that scale with your team',
    description:
      'Start free, upgrade when you need more seats and advanced controls.',
    plans,
    featureIcon: (
      <HugeiconsIcon icon={Tick02Icon} strokeWidth={2} className="size-4" />
    ),
    columns: 'three',
    align: 'left',
  },
})

export const Default = meta.story({
  render: (args) => (
    <Pricing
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
    const action = canvas.getByRole('link', { name: 'Start free trial' })
    planActionClick.mockClear()
    await expect(action).toHaveAttribute('href', '#team')
    await userEvent.click(action)
    await expect(planActionClick).toHaveBeenCalledOnce()
  },
})

export const Centered = meta.story({
  args: {
    align: 'center',
  },
})

export const TwoPlans = meta.story({
  args: {
    columns: 'two',
    plans: plans.slice(0, 2),
  },
})

export const SinglePlan = meta.story({
  args: {
    columns: 'one',
    align: 'center',
    plans: plans.slice(0, 1),
  },
})

function BillingPricing() {
  const [annual, setAnnual] = React.useState(false)
  const billingPlans = plans.map((plan, index) =>
    index === 0
      ? plan
      : {
          ...plan,
          price: annual ? (index === 1 ? '$290' : '$990') : plan.price,
          period: annual ? '/year' : plan.period,
        },
  )

  return (
    <Pricing
      eyebrow="Pricing"
      title="Switch between monthly and annual billing"
      description="Annual billing saves two months on every paid plan."
      align="center"
      plans={billingPlans}
      billingToggle={{
        label: 'Annual billing',
        checked: annual,
        onCheckedChange: setAnnual,
      }}
    />
  )
}

export const WithBillingToggle = meta.story({
  render: () => <BillingPricing />,
  play: async ({ canvas, userEvent }) => {
    const toggle = canvas.getByRole('switch', { name: 'Annual billing' })
    await expect(toggle).toHaveAttribute('aria-checked', 'false')
    await expect(canvas.getByText('$29')).toBeVisible()
    await userEvent.click(toggle)
    await expect(toggle).toHaveAttribute('aria-checked', 'true')
    await expect(canvas.getByText('$290')).toBeVisible()
  },
})

export const EmptyState = meta.story({
  name: 'Empty',
  args: {
    plans: [],
  },
  render: (args) => (
    <Pricing
      {...args}
      emptyState={
        <Empty>
          <EmptyHeader>
            <EmptyTitle>No plans configured</EmptyTitle>
            <EmptyDescription>
              Add pricing plans to populate this section.
            </EmptyDescription>
          </EmptyHeader>
        </Empty>
      }
    />
  ),
})
