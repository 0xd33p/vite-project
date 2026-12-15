import preview from '../../../../../.storybook/preview'
import { expect, fn } from 'storybook/test'
import { PageHeader } from './page-header'

const actionClick = fn()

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
