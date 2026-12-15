import preview from '../../../../../.storybook/preview'
import { expect, fn } from 'storybook/test'
import { SectionFooter } from './section-footer'

const tabChange = fn()
const primaryClick = fn()
const secondaryClick = fn()
const nextClick = fn()
const searchChange = fn()

const actions = [
  { label: 'Ghost action', href: '#ghost', variant: 'ghost' as const },
  { label: 'Outline action', href: '#outline', variant: 'outline' as const },
  { label: 'Default action', href: '#default', variant: 'default' as const },
]

const meta = preview.meta({
  title: 'Blocks/Application/Section Footers/Section Footer',
  component: SectionFooter,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen' },
  args: {
    navigation: {
      items: [
        { label: 'Notifications', value: 'notifications' },
        { label: 'Projects', value: 'projects' },
        { label: 'Billing', value: 'billing' },
        { label: 'Profile', value: 'profile' },
      ],
      defaultValue: 'notifications',
    },
    actions,
    actionsPlacement: 'end',
  },
})

export const Default = meta.story({
  render: (args) => (
    <SectionFooter
      {...args}
      navigation={
        args.navigation
          ? { ...args.navigation, onValueChange: tabChange }
          : undefined
      }
      actions={actions.map((action, index) => ({
        ...action,
        onClick: (event: React.MouseEvent<HTMLAnchorElement>) => {
          event.preventDefault()
          if (index === 2) {
            primaryClick(event)
          } else {
            secondaryClick(event)
          }
        },
      }))}
    />
  ),
  play: async ({ canvas, userEvent }) => {
    tabChange.mockClear()
    primaryClick.mockClear()
    const billing = canvas.getByRole('tab', { name: 'Billing' })
    await expect(billing).toHaveAttribute('aria-selected', 'false')
    await userEvent.click(billing)
    await expect(billing).toHaveAttribute('aria-selected', 'true')
    await expect(tabChange).toHaveBeenCalledOnce()
    await expect(tabChange).toHaveBeenCalledWith('billing')
    await userEvent.click(canvas.getByRole('link', { name: 'Default action' }))
    await expect(primaryClick).toHaveBeenCalledOnce()
  },
})

export const WithLink = meta.story({
  args: {
    navigation: undefined,
    link: { label: 'See more', href: '#more' },
  },
})

export const WithSearch = meta.story({
  args: {
    navigation: undefined,
    actionsPlacement: 'start',
    search: {
      label: 'Search workspace sections',
      placeholder: 'Search...',
    },
  },
  render: (args) => (
    <SectionFooter
      {...args}
      search={
        args.search
          ? { ...args.search, onValueChange: searchChange }
          : undefined
      }
    />
  ),
  play: async ({ canvas, userEvent }) => {
    searchChange.mockClear()
    const input = canvas.getByRole('searchbox', {
      name: 'Search workspace sections',
    })
    await userEvent.type(input, 'billing')
    await expect(input).toHaveValue('billing')
    await expect(searchChange).toHaveBeenLastCalledWith('billing')
  },
})

export const WithPagination = meta.story({
  args: {
    navigation: undefined,
    actions: undefined,
    pagination: {
      label: 'Activity pagination',
      previous: {
        label: 'Previous',
        href: '#previous',
        variant: 'ghost',
        disabled: true,
      },
      next: {
        label: 'Next',
        href: '#next',
        variant: 'ghost',
      },
      items: [
        { label: '1', href: '#page-1', current: true },
        { label: '2', href: '#page-2' },
        { label: '3', href: '#page-3' },
        { label: '…' },
      ],
      summary: 'Page 1 of 7',
    },
  },
  render: (args) => (
    <SectionFooter
      {...args}
      pagination={
        args.pagination
          ? {
              ...args.pagination,
              next: {
                ...args.pagination.next,
                onClick: (event) => {
                  event.preventDefault()
                  nextClick(event)
                },
              },
              items: args.pagination.items.map((item) =>
                item.label === '2'
                  ? {
                      ...item,
                      onClick: (event) => {
                        event.preventDefault()
                        nextClick(event)
                      },
                    }
                  : item,
              ),
            }
          : undefined
      }
    />
  ),
  play: async ({ canvas, userEvent }) => {
    nextClick.mockClear()
    const previous = canvas.getByText('Previous')
    await expect(previous).toHaveAttribute('aria-disabled', 'true')
    const page2 = canvas.getByRole('link', { name: '2' })
    await expect(page2).toHaveAttribute('href', '#page-2')
    await userEvent.click(page2)
    await expect(nextClick).toHaveBeenCalledOnce()
    await expect(canvas.getByText('Page 1 of 7')).toBeVisible()
  },
})

export const WithoutActions = meta.story({
  args: {
    link: { label: 'View changelog', href: '#changelog' },
    actions: undefined,
  },
})

export const LongContent = meta.story({
  args: {
    navigation: {
      items: [
        {
          label: 'Workspace activity and collaboration notifications',
          value: 'notifications',
        },
        {
          label: 'Projects and shared component libraries',
          value: 'projects',
        },
        {
          label: 'Billing, invoices, and subscription settings',
          value: 'billing',
        },
      ],
      defaultValue: 'notifications',
    },
    actions: [
      {
        label: 'Export all filtered workspace activity records',
        href: '#export',
        variant: 'outline',
      },
      {
        label: 'Configure workspace retention policy',
        href: '#retention',
        variant: 'default',
      },
    ],
  },
})
