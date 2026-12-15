import { HugeiconsIcon } from '@hugeicons/react'
import {
  Cancel01Icon,
  Megaphone01Icon,
  SparklesIcon,
} from '@hugeicons/core-free-icons'
import preview from '../../../../../.storybook/preview'
import { expect, fn } from 'storybook/test'
import { Banner } from './banner'

const submitSpy = fn()
const dismissSpy = fn()

const meta = preview.meta({
  title: 'Blocks/Marketing/Banners/Banner',
  component: Banner,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen' },
  args: {
    icon: <HugeiconsIcon icon={Megaphone01Icon} strokeWidth={2} />,
    title: 'New from Acme Inc: AI Productivity Suite',
    description:
      'Plan, write, and organize your work with one shared workspace.',
    layout: 'inline',
    variant: 'default',
  },
})

export const Default = meta.story({
  args: {
    action: { label: 'Explore the update', href: '#updates' },
    secondaryAction: { label: 'Buy now', href: '#pricing' },
    dismiss: {
      label: 'Dismiss announcement',
      icon: <HugeiconsIcon icon={Cancel01Icon} strokeWidth={2} />,
      onClick: dismissSpy,
    },
  },
  play: async ({ canvas, userEvent }) => {
    const link = canvas.getByRole('link', { name: 'Explore the update' })
    const dismiss = canvas.getByRole('button', {
      name: 'Dismiss announcement',
    })
    dismissSpy.mockClear()
    await expect(link).toHaveAttribute('href', '#updates')
    await userEvent.click(dismiss)
    await expect(dismissSpy).toHaveBeenCalledOnce()
  },
})

export const Centered = meta.story({
  args: {
    layout: 'centered',
    title: 'We are hiring across design and engineering',
    description: 'Join a remote team building tools for product teams.',
    action: { label: 'View open roles', href: '#careers' },
  },
})

export const Muted = meta.story({
  args: {
    variant: 'muted',
    title: 'Free shipping on annual plans this week',
    action: { label: 'Claim offer', href: '#offer' },
  },
})

export const Accent = meta.story({
  args: {
    variant: 'accent',
    layout: 'centered',
    title: 'Acme AI is now generally available',
    action: { label: 'Read the launch post', href: '#launch' },
  },
})

export const WithNewsletterForm = meta.story({
  args: {
    icon: <HugeiconsIcon icon={SparklesIcon} strokeWidth={2} />,
    title: 'Stay in the loop',
    description: 'Get insights, product updates, and productivity tips.',
    form: {
      inputLabel: 'Email address',
      placeholder: 'Enter your email',
      submitLabel: 'Subscribe',
      onSubmit: submitSpy,
    },
    dismiss: {
      label: 'Dismiss newsletter banner',
      icon: <HugeiconsIcon icon={Cancel01Icon} strokeWidth={2} />,
      onClick: dismissSpy,
    },
  },
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByLabelText('Email address')
    submitSpy.mockClear()
    await userEvent.type(input, 'maya@northstar.dev')
    await userEvent.click(canvas.getByRole('button', { name: 'Subscribe' }))
    await expect(submitSpy).toHaveBeenCalledWith('maya@northstar.dev')
  },
})

export const WithoutDescription = meta.story({
  args: {
    description: undefined,
    title: 'Cookies help us improve your experience.',
    action: { label: 'Preferences', href: '#preferences' },
    secondaryAction: { label: 'Accept all', href: '#accept' },
  },
})

export const LongContent = meta.story({
  args: {
    layout: 'inline',
    title:
      'Our biggest release of the year is here with shared workspaces, smarter automations, and new review tools',
    description:
      'Everything in the suite is available today for existing teams, with migration guides, live onboarding sessions, and updated documentation for every workflow.',
    action: { label: 'Read the full release notes', href: '#release' },
    secondaryAction: { label: 'Book a walkthrough', href: '#demo' },
    dismiss: {
      label: 'Dismiss release banner',
      icon: <HugeiconsIcon icon={Cancel01Icon} strokeWidth={2} />,
      onClick: dismissSpy,
    },
  },
})
