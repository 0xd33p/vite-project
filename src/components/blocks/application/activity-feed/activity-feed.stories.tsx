import { HugeiconsIcon } from '@hugeicons/react'
import {
  CheckmarkCircle02Icon,
  Comment01Icon,
  File01Icon,
  UserAdd01Icon,
} from '@hugeicons/core-free-icons'
import preview from '../../../../../.storybook/preview'
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
} from '@/components/ui/empty'
import { ActivityFeed, type ActivityItem } from './activity-feed'

const activityItems: ActivityItem[] = [
  {
    id: 'maya',
    actor: 'Maya Chen',
    action: 'updated the design tokens in',
    target: 'Core library',
    time: '12 minutes ago',
    dateTime: '2026-12-15T10:48:00Z',
  },
  {
    id: 'jonas',
    actor: 'Jonas Weber',
    action: 'commented on',
    target: 'Checkout flow review',
    time: '1 hour ago',
    dateTime: '2026-12-15T10:00:00Z',
  },
  {
    id: 'priya',
    actor: 'Priya Nair',
    action: 'published a new version of',
    target: 'Marketing blocks',
    time: '3 hours ago',
    dateTime: '2026-12-15T08:00:00Z',
  },
  {
    id: 'lucas',
    actor: 'Lucas Martin',
    action: 'invited two teammates to',
    target: 'Workspace',
    time: 'Yesterday',
    dateTime: '2026-12-14T17:00:00Z',
  },
]

const activityIcons = [
  CheckmarkCircle02Icon,
  Comment01Icon,
  File01Icon,
  UserAdd01Icon,
]

const meta = preview.meta({
  title: 'Blocks/Application/Activity/Activity Feed',
  component: ActivityFeed,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen' },
  args: {
    eyebrow: 'Activity',
    title: 'What happened recently',
    description:
      'A shared timeline of changes and conversations across the workspace.',
    items: activityItems,
    variant: 'card',
  },
})

export const Default = meta.story()

export const Plain = meta.story({
  args: {
    variant: 'plain',
  },
})

export const WithIcons = meta.story({
  args: {
    action: { label: 'View all activity', href: '#activity' },
  },
  render: (args) => (
    <ActivityFeed
      {...args}
      items={activityItems.map((item, index) => ({
        ...item,
        icon: (
          <HugeiconsIcon
            icon={activityIcons[index] ?? File01Icon}
            strokeWidth={2}
          />
        ),
      }))}
    />
  ),
})

export const WithAction = meta.story({
  args: {
    action: { label: 'View all activity', href: '#activity' },
    items: activityItems.slice(0, 2),
  },
})

export const EmptyState = meta.story({
  name: 'Empty',
  args: {
    items: [],
  },
  render: (args) => (
    <ActivityFeed
      {...args}
      emptyState={
        <Empty>
          <EmptyHeader>
            <EmptyTitle>No recent activity</EmptyTitle>
            <EmptyDescription>
              Activity from your workspace and integrations will appear here.
            </EmptyDescription>
          </EmptyHeader>
        </Empty>
      }
    />
  ),
})
