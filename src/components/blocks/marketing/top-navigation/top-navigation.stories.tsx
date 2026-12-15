import preview from '../../../../../.storybook/preview'
import { expect, fn } from 'storybook/test'
import { TopNavigation } from './top-navigation'

const actionClick = fn()

const meta = preview.meta({
  title: 'Blocks/Marketing/Top Navigation/Top Navigation',
  component: TopNavigation,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen' },
  args: {
    brand: (
      <a href="#top" className="font-heading text-base font-semibold">
        Acme Inc.
      </a>
    ),
    items: [
      { label: 'Product', href: '#product', active: true },
      { label: 'Solutions', href: '#solutions' },
      { label: 'Pricing', href: '#pricing' },
      { label: 'Docs', href: '#docs' },
    ],
    variant: 'default',
  },
})

export const Default = meta.story()

export const WithActions = meta.story({
  args: {
    primaryAction: { label: 'Get started', href: '#signup' },
    secondaryAction: { label: 'Log in', href: '#login' },
  },
  render: (args) => (
    <TopNavigation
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
    const primary = canvas.getByRole('link', { name: 'Get started' })
    const nav = canvas.getByRole('navigation', { name: 'Primary' })
    actionClick.mockClear()
    await expect(canvas.getByRole('link', { name: 'Product' })).toHaveAttribute(
      'aria-current',
      'page',
    )
    await expect(nav).toBeVisible()
    await userEvent.click(primary)
    await expect(actionClick).toHaveBeenCalledOnce()
  },
})

export const Muted = meta.story({
  args: {
    variant: 'muted',
    primaryAction: { label: 'Book a demo', href: '#demo' },
  },
})

export const WithoutItems = meta.story({
  args: {
    items: [],
    primaryAction: { label: 'Start free trial', href: '#signup' },
  },
})

export const Centered = meta.story({
  args: {
    layout: 'centered',
    primaryAction: { label: 'Get started', href: '#signup' },
    secondaryAction: { label: 'Log in', href: '#login' },
  },
})

export const Floating = meta.story({
  args: {
    variant: 'floating',
    layout: 'centered',
    primaryAction: { label: 'Get started', href: '#signup' },
    secondaryAction: { label: 'Log in', href: '#login' },
  },
})

export const ManyItems = meta.story({
  args: {
    layout: 'centered',
    items: [
      { label: 'Product', href: '#product', active: true },
      { label: 'Solutions', href: '#solutions' },
      { label: 'Customers', href: '#customers' },
      { label: 'Pricing', href: '#pricing' },
      { label: 'Changelog', href: '#changelog' },
      { label: 'Docs', href: '#docs' },
    ],
    primaryAction: { label: 'Get started', href: '#signup' },
    secondaryAction: { label: 'Log in', href: '#login' },
  },
})
