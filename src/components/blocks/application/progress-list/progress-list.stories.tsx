import { HugeiconsIcon } from '@hugeicons/react'
import { Loading03Icon, Tick02Icon } from '@hugeicons/core-free-icons'
import preview from '../../../../../.storybook/preview'
import { expect } from 'storybook/test'
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
} from '@/components/ui/empty'
import { ProgressList, type ProgressItem } from './progress-list'

const setupSteps: ProgressItem[] = [
  {
    label: 'Account Setup',
    description:
      'Create your profile and set up basic information to get started.',
  },
  {
    label: 'Verify Identity',
    description: 'Upload a valid ID and complete verification.',
  },
  {
    label: 'Choose Plan',
    description:
      'Select the subscription plan that best fits your needs and budget.',
  },
  {
    label: 'Start Using',
    description: 'Begin exploring features and customize your experience.',
  },
]

const completeIcon = <HugeiconsIcon icon={Tick02Icon} strokeWidth={2} />
const activeIcon = <HugeiconsIcon icon={Loading03Icon} strokeWidth={2} />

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

export const HorizontalSteps = meta.story({
  args: {
    layout: 'steps',
    orientation: 'horizontal',
    variant: 'plain',
    eyebrow: 'Onboarding',
    title: 'Workspace setup',
    description:
      'Follow the steps to activate your workspace and invite your team.',
    items: setupSteps,
    activeStep: 2,
    completeIcon,
    activeIcon,
  },
  play: async ({ canvas }) => {
    const current = canvas.getByText('Choose Plan').closest('li')
    const completed = canvas.getByText('Account Setup').closest('li')
    await expect(current).toHaveAttribute('aria-current', 'step')
    await expect(current).toHaveAttribute('data-status', 'current')
    await expect(completed).toHaveAttribute('data-status', 'complete')
  },
})

export const VerticalSteps = meta.story({
  args: {
    layout: 'steps',
    orientation: 'vertical',
    variant: 'plain',
    eyebrow: 'Onboarding',
    title: 'Workspace setup',
    description:
      'Follow the steps to activate your workspace and invite your team.',
    items: setupSteps,
    activeStep: 1,
    completeIcon,
    activeIcon,
  },
  play: async ({ canvas }) => {
    const current = canvas.getByText('Verify Identity').closest('li')
    const upcoming = canvas.getByText('Start Using').closest('li')
    await expect(current).toHaveAttribute('aria-current', 'step')
    await expect(upcoming).toHaveAttribute('data-status', 'upcoming')
  },
})

export const AllCompleteSteps = meta.story({
  args: {
    layout: 'steps',
    orientation: 'vertical',
    variant: 'plain',
    eyebrow: 'Onboarding',
    title: 'Workspace setup',
    description:
      'All onboarding steps are finished and the workspace is ready.',
    items: setupSteps.map((item) => ({ ...item, status: 'complete' })),
    completeIcon,
  },
  play: async ({ canvas }) => {
    const completed = canvas.getByText('Start Using').closest('li')
    await expect(completed).toHaveAttribute('data-status', 'complete')
    await expect(completed).not.toHaveAttribute('aria-current')
  },
})

export const LongContent = meta.story({
  args: {
    layout: 'steps',
    orientation: 'vertical',
    variant: 'plain',
    eyebrow: 'Onboarding',
    title:
      'Prepare your organization workspace before inviting external collaborators',
    description:
      'Complete each step in order so billing, security, and access controls are configured before the first team joins.',
    items: [
      {
        label:
          'Configure single sign-on and verify every company domain used by your organization',
        description:
          'Add domains for each region, publish the verification record, and confirm ownership before enforcing sign-in rules for members.',
      },
      {
        label:
          'Invite workspace administrators and assign role-specific approval permissions',
        description:
          'Choose who can manage billing, publish shared sections, and review access requests from external collaborators.',
      },
      {
        label:
          'Connect the billing account and select the annual enterprise plan for your team',
        description:
          'Review seat counts, payment terms, and invoicing contacts before confirming the subscription.',
      },
    ],
    activeStep: 1,
    completeIcon,
    activeIcon,
  },
})
