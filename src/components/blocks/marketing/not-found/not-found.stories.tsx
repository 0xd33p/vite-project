import { HugeiconsIcon } from '@hugeicons/react'
import {
  ArrowLeft01Icon,
  Call02Icon,
  Mail01Icon,
  Message01Icon,
  Search01Icon,
} from '@hugeicons/core-free-icons'
import preview from '../../../../../.storybook/preview'
import { expect, fn } from 'storybook/test'
import { NotFound, type NotFoundChannel } from './not-found'

const primaryClick = fn()

const channels: NotFoundChannel[] = [
  {
    icon: <HugeiconsIcon icon={Mail01Icon} strokeWidth={2} />,
    title: 'Email',
    description: 'Send us an email and we will get back to you.',
    action: { label: 'email@example.com', href: 'mailto:email@example.com' },
  },
  {
    icon: <HugeiconsIcon icon={Call02Icon} strokeWidth={2} />,
    title: 'Phone',
    description: 'Available for calls from 9–5.',
    action: { label: '(123) 456-7890', href: 'tel:+11234567890' },
  },
  {
    icon: <HugeiconsIcon icon={Message01Icon} strokeWidth={2} />,
    title: 'Live chat',
    description: 'Chat with us for assistance.',
    action: { label: 'www.example.com/chat', href: '#chat' },
  },
]

const media = (
  <div className="flex min-h-64 size-full items-center justify-center bg-muted text-muted-foreground">
    <HugeiconsIcon icon={Search01Icon} strokeWidth={1.5} className="size-10" />
  </div>
)

const meta = preview.meta({
  title: 'Blocks/Marketing/404/Not Found',
  component: NotFound,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen' },
  args: {
    title: 'This page doesn’t exist',
    description:
      'Oops... this page seems to have wandered off. It might have been moved, renamed, or decided to take a vacation.',
    primaryAction: { label: 'Back home', href: '#home' },
    secondaryAction: { label: 'Go back', href: '#back' },
    secondaryIcon: <HugeiconsIcon icon={ArrowLeft01Icon} strokeWidth={2} />,
    layout: 'centered',
  },
})

export const Default = meta.story({
  render: (args) => (
    <NotFound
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
    const primary = canvas.getByRole('link', { name: 'Back home' })
    const secondary = canvas.getByRole('link', { name: 'Go back' })
    primaryClick.mockClear()
    await expect(primary).toHaveAttribute('href', '#home')
    await expect(secondary).toHaveAttribute('href', '#back')
    await userEvent.click(primary)
    await expect(primaryClick).toHaveBeenCalledOnce()
  },
})

export const SplitWithMedia = meta.story({
  args: {
    layout: 'split',
    media,
    channels,
  },
})

export const WithIllustration = meta.story({
  args: {
    illustration: (
      <div className="flex size-16 items-center justify-center rounded-2xl bg-muted text-muted-foreground">
        <HugeiconsIcon
          icon={Search01Icon}
          strokeWidth={1.5}
          className="size-8"
        />
      </div>
    ),
  },
})

export const WithChannels = meta.story({
  args: {
    channels,
  },
})

export const Card = meta.story({
  args: {
    layout: 'card',
    media,
  },
})

export const WithoutActions = meta.story({
  args: {
    primaryAction: undefined,
    secondaryAction: undefined,
    secondaryIcon: undefined,
  },
})

export const WithoutDescription = meta.story({
  args: {
    description: undefined,
  },
})

export const LongContent = meta.story({
  args: {
    eyebrow: 'Page not found',
    title: 'We looked everywhere, but this page doesn’t seem to exist anymore',
    description:
      'The link may be outdated, the page may have been renamed, or it could be temporarily unavailable while we update the site. Try returning to the home page or reach out if you need help finding something specific.',
    channels,
  },
})
