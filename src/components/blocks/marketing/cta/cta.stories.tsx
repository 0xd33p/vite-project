import { HugeiconsIcon } from '@hugeicons/react'
import { Tick02Icon } from '@hugeicons/core-free-icons'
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

export const Split = meta.story({
  args: {
    layout: 'split',
    primaryAction: { label: 'Learn more', href: '#learn' },
    secondaryAction: { label: 'Book a demo', href: '#demo' },
  },
})

export const SplitWithMedia = meta.story({
  args: {
    layout: 'split',
    variant: 'accent',
    title: 'Ready to work smarter with AI?',
    description:
      'Start today and see how Acme Inc. helps you finish projects faster with clarity and focus at every step.',
    items: ['Shared workspaces', 'Role-specific views', 'Easy collaboration'],
    itemIcon: (
      <HugeiconsIcon icon={Tick02Icon} strokeWidth={2} className="size-4" />
    ),
    primaryAction: { label: 'Learn more', href: '#learn' },
    secondaryAction: { label: 'Book a demo', href: '#demo' },
  },
  render: (args) => (
    <Cta
      {...args}
      media={
        <div className="flex aspect-video w-full items-center justify-center bg-muted text-sm font-medium text-muted-foreground">
          Product preview
        </div>
      }
    />
  ),
})

export const WithoutMedia = meta.story({
  args: {
    layout: 'split',
    variant: 'accent',
    items: ['Shared workspaces', 'Role-specific views'],
    primaryAction: { label: 'Get started', href: '#signup' },
  },
})

export const LongContent = meta.story({
  args: {
    title:
      'Ready to bring every team onto the same page without rebuilding your marketing site?',
    description:
      'Start from shared sections, connect your content, and keep every screen consistent from the first landing page through launch.',
    items: ['Shared workspaces', 'Role-specific views', 'Easy collaboration'],
    primaryAction: { label: 'Create workspace', href: '#signup' },
    secondaryAction: { label: 'Talk to sales', href: '#contact' },
  },
})
