import preview from '../../../../../.storybook/preview'
import { expect, fn } from 'storybook/test'
import { Cta } from './cta'

const primaryClick = fn()

const meta = preview.meta({
  title: 'Blocks/Marketing/CTA/CTA',
  component: Cta,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen' },
  args: {
    eyebrow: 'Get started',
    title: 'Ready to build your next page?',
    description:
      'Start from shared sections, connect your content, and keep every screen consistent.',
    variant: 'default',
  },
})

export const Default = meta.story({
  args: {
    primaryAction: { label: 'Create workspace', href: '#signup' },
    secondaryAction: { label: 'Talk to sales', href: '#contact' },
  },
  render: (args) => (
    <Cta
      {...args}
      primaryAction={
        args.primaryAction
          ? {
              ...args.primaryAction,
              onClick: (event) => {
                event.preventDefault()
                primaryClick(event)
              },
            }
          : undefined
      }
    />
  ),
  play: async ({ canvas, userEvent }) => {
    const primary = canvas.getByRole('link', { name: 'Create workspace' })
    const secondary = canvas.getByRole('link', { name: 'Talk to sales' })

    primaryClick.mockClear()
    await expect(primary).toHaveAttribute('href', '#signup')
    await expect(secondary).toHaveAttribute('href', '#contact')
    await userEvent.click(primary)
    await expect(primaryClick).toHaveBeenCalledOnce()
  },
})

export const Accent = meta.story({
  args: {
    variant: 'accent',
    primaryAction: { label: 'Start free trial', href: '#pricing' },
    secondaryAction: { label: 'Book a demo', href: '#demo' },
  },
})

export const WithoutActions = meta.story({
  args: {
    title: 'Questions before you start?',
    description:
      'Read the documentation or reach out to the team for a walkthrough.',
  },
})
