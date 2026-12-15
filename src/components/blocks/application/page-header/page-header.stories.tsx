import preview from '../../../../../.storybook/preview'
import { expect, fn } from 'storybook/test'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { PageHeader } from './page-header'
import {
  CoverMedia,
  notificationTabs,
  workspaceBreadcrumbs,
} from './page-header.fixtures'

const actionClick = fn()
const tabChange = fn()
const searchChange = fn()

const meta = preview.meta({
  title: 'Blocks/Application/Headers/Page Header',
  component: PageHeader,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen' },
  args: {
    eyebrow: 'Workspace',
    title: 'Project overview',
    description:
      'Track progress, review recent activity, and keep the team aligned on upcoming milestones.',
    variant: 'default',
  },
})

export const Default = meta.story({
  args: {
    primaryAction: { label: 'Invite members', href: '#invite' },
    secondaryAction: { label: 'Share project', href: '#share' },
  },
  render: (args) => (
    <PageHeader
      {...args}
      primaryAction={
        args.primaryAction
          ? {
              ...args.primaryAction,
              onClick: (event) => {
                event.preventDefault()
                actionClick(event)
              },
            }
          : undefined
      }
    />
  ),
  play: async ({ canvas, userEvent }) => {
    const primary = canvas.getByRole('link', { name: 'Invite members' })
    actionClick.mockClear()
    await expect(primary).toHaveAttribute('href', '#invite')
    await userEvent.click(primary)
    await expect(actionClick).toHaveBeenCalledOnce()
  },
})

export const WithBreadcrumbs = meta.story({
  args: {
    variant: 'bordered',
    breadcrumbs: [
      { label: 'Workspace', href: '#workspace' },
      { label: 'Projects', href: '#projects' },
      { label: 'Project overview' },
    ],
    primaryAction: { label: 'New task', href: '#new-task' },
  },
})

export const WithMeta = meta.story({
  args: {
    breadcrumbs: [
      { label: 'Workspace', href: '#workspace' },
      { label: 'Projects' },
    ],
    meta: (
      <>
        <span>Updated 2 hours ago</span>
        <span aria-hidden="true">·</span>
        <span>8 collaborators</span>
        <span aria-hidden="true">·</span>
        <span>Public link enabled</span>
      </>
    ),
    primaryAction: { label: 'Open board', href: '#board' },
  },
})

export const WithoutActions = meta.story({
  args: {
    eyebrow: undefined,
    title: 'Activity settings',
    description: 'Choose which events appear in the workspace activity feed.',
  },
})

export const WithCover = meta.story({
  args: {
    variant: 'default',
    eyebrow: undefined,
    title: 'Notifications',
    breadcrumbs: workspaceBreadcrumbs,
    media: <CoverMedia />,
    mediaPosition: 'before-breadcrumbs',
    search: { label: 'Search notifications', placeholder: 'Search...' },
  },
})

export const WithTabs = meta.story({
  args: {
    variant: 'bordered',
    eyebrow: undefined,
    title: 'Notifications',
    breadcrumbs: workspaceBreadcrumbs,
    tabs: notificationTabs,
    defaultTab: 'notifications',
    search: { label: 'Search notifications', placeholder: 'Search...' },
  },
  render: (args) => (
    <PageHeader
      {...args}
      onTabChange={tabChange}
      search={
        args.search
          ? { ...args.search, onValueChange: searchChange }
          : undefined
      }
    />
  ),
  play: async ({ canvas, userEvent }) => {
    tabChange.mockClear()
    searchChange.mockClear()
    const billing = canvas.getByRole('tab', { name: 'Billing' })
    await expect(billing).toHaveAttribute('aria-selected', 'false')
    await userEvent.click(billing)
    await expect(billing).toHaveAttribute('aria-selected', 'true')
    await expect(tabChange).toHaveBeenCalledOnce()
    await expect(tabChange).toHaveBeenCalledWith('billing')
    const search = canvas.getByRole('searchbox', {
      name: 'Search notifications',
    })
    await userEvent.type(search, 'digest')
    await expect(search).toHaveValue('digest')
    await expect(searchChange).toHaveBeenLastCalledWith('digest')
  },
})

export const WithCoverAndTabs = meta.story({
  args: {
    variant: 'bordered',
    eyebrow: undefined,
    title: 'Notifications',
    breadcrumbs: workspaceBreadcrumbs,
    media: <CoverMedia />,
    mediaPosition: 'after-breadcrumbs',
    tabs: notificationTabs,
    defaultTab: 'notifications',
    secondaryAction: { label: 'Outline action', href: '#outline' },
    primaryAction: { label: 'Default action', href: '#default' },
  },
})

export const WithProfile = meta.story({
  args: {
    variant: 'bordered',
    eyebrow: undefined,
    breadcrumbs: [
      { label: 'Workspace', href: '#workspace' },
      { label: 'Profile' },
    ],
    avatar: (
      <Avatar size="lg">
        <AvatarFallback className="text-foreground">JD</AvatarFallback>
      </Avatar>
    ),
    title: 'John Doe',
    description: 'john.doe@example.com',
    tertiaryAction: { label: 'Ghost action', href: '#ghost' },
    secondaryAction: { label: 'Outline action', href: '#outline' },
    primaryAction: { label: 'Default action', href: '#default' },
    search: { label: 'Search notifications', placeholder: 'Search...' },
  },
})

export const WithActionsAndSearch = meta.story({
  args: {
    variant: 'bordered',
    eyebrow: undefined,
    title: 'Notifications',
    description: 'Update your notification preferences',
    tertiaryAction: { label: 'Ghost action', href: '#ghost' },
    secondaryAction: { label: 'Outline action', href: '#outline' },
    primaryAction: { label: 'Default action', href: '#default' },
    search: { label: 'Search notifications', placeholder: 'Search...' },
  },
})

export const LongContent = meta.story({
  args: {
    variant: 'bordered',
    title:
      'Review workspace notification delivery settings across every connected project and integration',
    description:
      'Choose which events are sent to email, Slack, and in-app inboxes for each team, and decide who can override delivery settings for individual projects.',
    meta: (
      <>
        <span>Updated 2 hours ago</span>
        <span aria-hidden="true">·</span>
        <span>8 collaborators</span>
      </>
    ),
    tertiaryAction: {
      label: 'Open notification log',
      href: '#log',
    },
    secondaryAction: {
      label: 'Configure delivery channels',
      href: '#channels',
    },
    primaryAction: {
      label: 'Save notification preferences',
      href: '#save',
    },
    search: {
      label: 'Search notifications',
      placeholder: 'Search notifications...',
    },
  },
})
