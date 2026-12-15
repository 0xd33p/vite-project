import { HugeiconsIcon } from '@hugeicons/react'
import { File01Icon } from '@hugeicons/core-free-icons'
import preview from '../../../../../.storybook/preview'
import { expect, fn } from 'storybook/test'
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
} from '@/components/ui/empty'
import { ActivityFeed } from './activity-feed'
import {
  activityIcons,
  activityItems,
  streamItems,
} from './activity-feed.fixtures'

const searchChange = fn()
const filterChange = fn()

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

export const Stream = meta.story({
  args: {
    variant: 'stream',
    eyebrow: undefined,
    title: 'Activity',
    description: undefined,
    items: streamItems,
    search: {
      label: 'Search activity',
      placeholder: 'Search...',
    },
    filters: [
      { label: 'All activities', value: 'all' },
      { label: 'Tasks', value: 'tasks' },
      { label: 'Meetings', value: 'meetings' },
    ],
    defaultFilter: 'all',
  },
  render: (args) => (
    <ActivityFeed
      {...args}
      search={
        args.search
          ? { ...args.search, onValueChange: searchChange }
          : undefined
      }
      onFilterChange={filterChange}
    />
  ),
  play: async ({ canvas, userEvent }) => {
    searchChange.mockClear()
    filterChange.mockClear()
    const tasks = canvas.getByRole('tab', { name: 'Tasks' })
    await expect(tasks).toHaveAttribute('aria-selected', 'false')
    await userEvent.click(tasks)
    await expect(tasks).toHaveAttribute('aria-selected', 'true')
    await expect(filterChange).toHaveBeenCalledOnce()
    await expect(filterChange).toHaveBeenCalledWith('tasks')
    const search = canvas.getByRole('searchbox', { name: 'Search activity' })
    await userEvent.type(search, 'sprint')
    await expect(search).toHaveValue('sprint')
    await expect(searchChange).toHaveBeenLastCalledWith('sprint')
  },
})

export const StreamWithoutControls = meta.story({
  args: {
    variant: 'stream',
    eyebrow: undefined,
    title: 'Activity',
    description: undefined,
    items: streamItems,
    search: undefined,
    filters: undefined,
  },
})

export const LongContent = meta.story({
  args: {
    variant: 'stream',
    eyebrow: undefined,
    title: 'Activity',
    description: undefined,
    items: [
      {
        id: 'long-activity',
        actor: 'Alexandria Montgomery-Wellington',
        action:
          'uploaded a revised architecture decision record with annotated review comments to',
        target:
          'Northstar workspace migration planning and readiness folder for the fourth quarter',
        tag: {
          label:
            'Northstar-workspace-architecture-review-final-signed-version-2026.pdf',
          icon: <HugeiconsIcon icon={File01Icon} strokeWidth={2} />,
        },
        time: 'Yesterday at 4:48 PM',
        dateTime: '2026-12-14T16:48:00Z',
      },
      ...streamItems,
    ],
  },
})
