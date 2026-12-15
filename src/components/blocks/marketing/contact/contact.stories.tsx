import { HugeiconsIcon } from '@hugeicons/react'
import {
  Call02Icon,
  Mail01Icon,
  Message01Icon,
} from '@hugeicons/core-free-icons'
import preview from '../../../../../.storybook/preview'
import { expect, fn } from 'storybook/test'
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
} from '@/components/ui/empty'
import { Contact, type ContactChannel } from './contact'

const submitSpy = fn()
const channelClick = fn()

const channels: ContactChannel[] = [
  {
    icon: <HugeiconsIcon icon={Mail01Icon} strokeWidth={2} />,
    title: 'Email',
    description: 'Send us an email and we will reply within two days.',
    action: { label: 'hello@acme.com', href: 'mailto:hello@acme.com' },
  },
  {
    icon: <HugeiconsIcon icon={Call02Icon} strokeWidth={2} />,
    title: 'Phone',
    description: 'Available for calls from 9–5 PM on weekdays.',
    action: { label: '(123) 456-7890', href: 'tel:+11234567890' },
  },
  {
    icon: <HugeiconsIcon icon={Message01Icon} strokeWidth={2} />,
    title: 'Live chat',
    description: 'Chat with us for immediate assistance.',
    action: { label: 'www.example.com/chat', href: '#chat' },
  },
]

const media = (
  <div className="flex min-h-80 size-full items-center justify-center bg-muted text-muted-foreground">
    <HugeiconsIcon icon={Mail01Icon} strokeWidth={1.5} className="size-10" />
  </div>
)

const form = {
  fields: [
    {
      name: 'firstName',
      label: 'First name',
      placeholder: 'Maya',
      autoComplete: 'given-name',
      required: true,
      half: true,
    },
    {
      name: 'lastName',
      label: 'Last name',
      placeholder: 'Chen',
      autoComplete: 'family-name',
      required: true,
      half: true,
    },
    {
      name: 'email',
      label: 'Email',
      type: 'email' as const,
      placeholder: 'maya@company.com',
      autoComplete: 'email',
      required: true,
    },
    {
      name: 'phone',
      label: 'Phone',
      type: 'tel' as const,
      placeholder: '(123) 456-7890',
      autoComplete: 'tel',
    },
  ],
  messageLabel: 'Message',
  messagePlaceholder: 'Tell us how we can help',
  messageRequired: true,
  consentLabel: 'I agree to our simple Privacy Policy.',
  consentRequired: true,
  submitLabel: 'Send message',
  onSubmit: submitSpy,
}

const meta = preview.meta({
  title: 'Blocks/Marketing/Contact/Contact',
  component: Contact,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen' },
  args: {
    eyebrow: 'Contact us',
    title: 'Let’s Talk',
    description:
      'Have questions about Acme AI? Our team is here to help you get the answers you need.',
    layout: 'form',
    form,
  },
})

export const Default = meta.story({
  play: async ({ canvas, userEvent }) => {
    submitSpy.mockClear()
    await userEvent.type(canvas.getByLabelText('First name'), 'Maya')
    await userEvent.type(canvas.getByLabelText('Last name'), 'Chen')
    await userEvent.type(canvas.getByLabelText('Email'), 'maya@northstar.dev')
    await userEvent.type(canvas.getByLabelText('Phone'), '555-0134')
    await userEvent.type(
      canvas.getByLabelText('Message'),
      'I would like a walkthrough.',
    )
    await userEvent.click(
      canvas.getByRole('checkbox', { name: /privacy policy/i }),
    )
    await userEvent.click(canvas.getByRole('button', { name: 'Send message' }))
    await expect(submitSpy).toHaveBeenCalledOnce()
    await expect(submitSpy).toHaveBeenCalledWith({
      firstName: 'Maya',
      lastName: 'Chen',
      email: 'maya@northstar.dev',
      phone: '555-0134',
      message: 'I would like a walkthrough.',
      consent: true,
    })
  },
})

export const SplitWithMedia = meta.story({
  args: {
    layout: 'split',
    media,
  },
})

export const Channels = meta.story({
  args: {
    layout: 'channels',
    form: undefined,
    channels,
  },
  render: (args) => (
    <Contact
      {...args}
      channels={args.channels?.map((channel, index) =>
        index === 0
          ? {
              ...channel,
              action: {
                ...channel.action,
                onClick: (event) => {
                  event.preventDefault()
                  channelClick(event)
                },
              },
            }
          : channel,
      )}
    />
  ),
  play: async ({ canvas, userEvent }) => {
    const email = canvas.getByRole('link', { name: 'hello@acme.com' })
    channelClick.mockClear()
    await expect(email).toHaveAttribute('href', 'mailto:hello@acme.com')
    await expect(
      canvas.getByRole('link', { name: '(123) 456-7890' }),
    ).toHaveAttribute('href', 'tel:+11234567890')
    await userEvent.click(email)
    await expect(channelClick).toHaveBeenCalledOnce()
  },
})

export const ChannelsWithMedia = meta.story({
  args: {
    layout: 'channels',
    form: undefined,
    channels,
    media,
  },
})

export const WithoutDescription = meta.story({
  args: {
    description: undefined,
  },
})

export const EmptyState = meta.story({
  name: 'Empty',
  args: {
    layout: 'channels',
    form: undefined,
    channels: [],
  },
  render: (args) => (
    <Contact
      {...args}
      emptyState={
        <Empty>
          <EmptyHeader>
            <EmptyTitle>No contact channels configured</EmptyTitle>
            <EmptyDescription>
              Add email, phone, or chat details to help visitors reach you.
            </EmptyDescription>
          </EmptyHeader>
        </Empty>
      }
    />
  ),
})

export const LongContent = meta.story({
  args: {
    title: 'Need help? We are here to help with any product question.',
    description:
      'Reach out about onboarding, billing, security reviews, accessibility requests, or partnership opportunities. Our support team responds within one business day.',
    form: {
      ...form,
      messageLabel: 'How can our team help your organization?',
      messagePlaceholder:
        'Share the details of your request, including timelines and any tools you already use.',
    },
  },
})
